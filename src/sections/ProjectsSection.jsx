import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SectionFooter from '../components/SectionFooter';

const MODE_TABS = [
  { id: 'preview', label: 'Preview' },
  { id: 'specs', label: 'Specs' },
  { id: 'finish', label: 'Finish' },
];

// Finish swatches strictly from the CINQCLUB palette
const FINISH_SWATCHES = [
  { id: 'beige', label: 'Warm Beige', bg: '#D8D0B8', ink: '#191919', muted: 'rgba(25,25,25,0.68)', line: 'rgba(25,25,25,0.16)', accent: '#8F001B' },
  { id: 'cream', label: 'Cream Paper', bg: '#F0EBD5', ink: '#191919', muted: 'rgba(25,25,25,0.68)', line: 'rgba(25,25,25,0.16)', accent: '#8F001B' },
  { id: 'burgundy', label: 'Deep Burgundy', bg: '#7B0314', ink: '#F0EBD5', muted: 'rgba(240,235,213,0.78)', line: 'rgba(240,235,213,0.2)', accent: '#D8C96A' },
  { id: 'charcoal', label: 'Charcoal', bg: '#222222', ink: '#F0EBD5', muted: 'rgba(240,235,213,0.72)', line: 'rgba(240,235,213,0.16)', accent: '#D8C96A' },
];

export default function ProjectsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mode, setMode] = useState('preview'); // 'preview' | 'specs' | 'finish'
  const [swatchIndex, setSwatchIndex] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isVideoPaused, setIsVideoPaused] = useState(true);
  const [videoError, setVideoError] = useState('');
  const [videoTime, setVideoTime] = useState({ current: 0, duration: 0 });
  const [videoSrcIndex, setVideoSrcIndex] = useState(0);
  const [blobVideoUrl, setBlobVideoUrl] = useState('');
  const [isHoverPaused, setIsHoverPaused] = useState(false);

  const sectionRef = useRef(null);
  const isWorkInView = useInView(sectionRef, { amount: 0.2 });
  const reducedMotion = useReducedMotion();

  const formatVideoTime = (sec) => {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const whole = Math.floor(sec);
    const m = Math.floor(whole / 60);
    const s = whole % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const previewVideoRef = useRef(null);
  const userPausedRef = useRef(false);
  const blobUrlRef = useRef('');
  const tabRefs = useRef([]);
  const [tabIndicator, setTabIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const idx = MODE_TABS.findIndex((t) => t.id === mode);
    const btn = tabRefs.current[idx];
    if (btn) {
      setTabIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [mode]);

  useEffect(() => {
    const onResize = () => {
      const idx = MODE_TABS.findIndex((t) => t.id === mode);
      const btn = tabRefs.current[idx];
      if (btn) setTabIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [mode]);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const currentProject = PROJECTS[activeIndex] || PROJECTS[0];
  const currentFinish = FINISH_SWATCHES[swatchIndex] || FINISH_SWATCHES[0];
  const cardSurface = mode === 'finish' ? currentFinish : FINISH_SWATCHES[0];

  const videoSources = [currentProject.videoWebm, currentProject.video].filter(Boolean);
  const activeVideoSrc = blobVideoUrl || videoSources[videoSrcIndex] || '';

  useEffect(() => {
    userPausedRef.current = false;
    setVideoError('');
    setIsVideoPaused(true);
    setVideoTime({ current: 0, duration: 0 });
    setVideoSrcIndex(0);
    if (blobUrlRef.current) {
      URL.revokeObjectURL(blobUrlRef.current);
      blobUrlRef.current = '';
    }
    setBlobVideoUrl('');
  }, [activeIndex, mode, currentProject.video, currentProject.videoWebm]);

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = '';
      }
    };
  }, []);

  useEffect(() => {
    if (mode !== 'preview' || !activeVideoSrc) return;
    const videoEl = previewVideoRef.current;
    if (!videoEl || userPausedRef.current) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;
    videoEl.playsInline = true;
    const p = videoEl.play();
    if (p && typeof p.then === 'function') {
      p.catch(() => {
        if (!videoEl.paused) return;
        setIsVideoPaused(true);
      });
    }
  }, [mode, activeVideoSrc]);

  const handlePreviewVideoError = async (e) => {
    const el = e.currentTarget;
    const err = el.error;

    // 1. Try next direct format (.webm -> .mp4)
    if (!blobVideoUrl && videoSrcIndex + 1 < videoSources.length) {
      setVideoSrcIndex((prev) => prev + 1);
      return;
    }

    // 2. Fallback: fetch the MP4/WebM directly as a same-origin Blob URL (bypasses Range/206 quirks)
    if (!blobVideoUrl) {
      for (const candidate of videoSources) {
        try {
          const res = await fetch(candidate);
          if (!res.ok) continue;
          const blob = await res.blob();
          const url = URL.createObjectURL(blob);
          blobUrlRef.current = url;
          setBlobVideoUrl(url);
          setVideoError('');
          return;
        } catch {
          // try next candidate
        }
      }
    }

    const mp4Support = el.canPlayType('video/mp4; codecs="avc1.42E01E"') || 'no';
    const webmSupport = el.canPlayType('video/webm; codecs="vp9"') || 'no';
    setVideoError(
      `code=${err?.code ?? 'none'} ns=${el.networkState} rs=${el.readyState} mp4=${mp4Support} webm=${webmSupport}`
    );
    setIsVideoPaused(true);
  };

  const togglePreviewVideo = (e) => {
    e.stopPropagation();
    const videoEl = previewVideoRef.current;
    if (!videoEl) return;
    if (videoEl.paused || videoEl.ended) {
      userPausedRef.current = false;
      videoEl.defaultMuted = true;
      videoEl.muted = true;
      const p = videoEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          setIsVideoPaused(true);
        });
      }
    } else {
      userPausedRef.current = true;
      videoEl.pause();
    }
  };

  const cycleProject = (dir) => {
    if (PROJECTS.length <= 1) return;
    setActiveIndex((prev) => (prev + dir + PROJECTS.length) % PROJECTS.length);
  };

  // Automatically slide work cards every 2s while visible in viewport
  useEffect(() => {
    if (
      PROJECTS.length <= 1 ||
      !isWorkInView ||
      isHoverPaused ||
      selectedProject ||
      mode !== 'preview' ||
      reducedMotion
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 2000);

    return () => window.clearInterval(timer);
  }, [isWorkInView, isHoverPaused, selectedProject, mode, reducedMotion]);

  return (
    <section id="work" ref={sectionRef} className="w-full overflow-x-clip">
      <div
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/15"
      >
        <div
          className="mx-auto max-w-[1440px] py-16 sm:py-24 lg:py-28"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#D8C96A]">
                03 — Selected Work
              </p>
              <h2 className="mt-3 font-condensed text-[clamp(3rem,9vw,6.75rem)] leading-[0.9] uppercase">
                Our Work
              </h2>
            </motion.div>

            {/* Sliding Pill Mode Switcher (Card-design-02 inspired) */}
            <div className="flex flex-col sm:items-end gap-2.5">
              <div
                role="tablist"
                aria-label="Project card display mode"
                className="relative inline-flex w-fit items-center rounded-full border border-[#F0EBD5]/20 bg-[#242424] p-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-0 rounded-full bg-[#F0EBD5] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${tabIndicator.width}px`,
                    transform: `translateX(${tabIndicator.left}px)`,
                  }}
                />
                {MODE_TABS.map((tab, i) => {
                  const selected = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setMode(tab.id)}
                      className={`relative z-10 min-h-[34px] rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                        selected ? 'text-[#191919]' : 'text-[#F0EBD5]/75 hover:text-[#F0EBD5]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
              <p className="font-mono text-[11px] text-[#F0EBD5]/60">
                Drag card gently or switch modes to inspect specs
              </p>
            </div>
          </div>

          {/* Interactive Layered Catalogue Grid */}
          <div
            onMouseEnter={() => setIsHoverPaused(true)}
            onMouseLeave={() => setIsHoverPaused(false)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            {/* Left: Draggable Layered Deck (Card-design-02 inspired) */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div className="relative w-full max-w-[440px] min-h-[420px] sm:min-h-[460px] flex items-center justify-center">
                {/* Subtle back stacked layers for tactile depth */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 sm:inset-x-4 inset-y-2 rounded-[26px] border border-[#F0EBD5]/12 bg-[#252525]"
                  style={{ transform: 'rotate(4.5deg) translate(10px, -6px) scale(0.95)' }}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-2 inset-y-1 rounded-[26px] border border-[#F0EBD5]/14 bg-[#2d2d2d]"
                  style={{ transform: 'rotate(-3.5deg) translate(-8px, -4px) scale(0.97)' }}
                />

                {/* Draggable front catalogue card */}
                <motion.article
                  key={currentProject.id}
                  drag
                  dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                  dragElastic={0.28}
                  whileDrag={{ scale: 1.02, rotate: -1.5, cursor: 'grabbing' }}
                  onDragEnd={(_, info) => {
                    if (Math.abs(info.offset.x) > 90) {
                      cycleProject(info.offset.x < 0 ? 1 : -1);
                    }
                  }}
                  initial={{ opacity: 0, x: 26, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="relative z-10 w-full min-h-[400px] sm:min-h-[440px] rounded-[26px] p-5 sm:p-6 flex flex-col gap-4 border cursor-grab select-none shadow-[0_26px_60px_-20px_rgba(0,0,0,0.72)] transition-colors duration-300"
                  style={{
                    backgroundColor: cardSurface.bg,
                    color: cardSurface.ink,
                    borderColor: cardSurface.line,
                  }}
                >
                  {/* Top meta row */}
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] tabular-nums">
                    <span style={{ color: cardSurface.muted }}>
                      {currentProject.category}
                    </span>
                    <span style={{ color: cardSurface.accent }} className="font-semibold">
                      {currentProject.index}
                    </span>
                  </div>

                  {/* Animated inner stage switching smoothly between Preview / Specs / Finish */}
                  <div className="relative flex-1 min-h-[240px]">
                    <AnimatePresence mode="wait">
                      {mode === 'preview' && (
                        <motion.div
                          key="stage-preview"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className={`absolute inset-0 rounded-[16px] overflow-hidden border flex flex-col items-center justify-center text-center ${
                            currentProject.video || currentProject.image ? 'p-0' : 'p-6'
                          }`}
                          style={{
                            borderColor: cardSurface.line,
                            backgroundColor:
                              cardSurface.id === 'charcoal' || cardSurface.id === 'burgundy'
                                ? 'rgba(255,255,255,0.06)'
                                : 'rgba(25,25,25,0.04)',
                          }}
                        >
                          {currentProject.video ? (
                            <div className="flex flex-col w-full h-full bg-[#191919]">
                              <div className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-[#191919]">
                                <video
                                  key={`${currentProject.id}-${activeVideoSrc}`}
                                  ref={previewVideoRef}
                                  src={activeVideoSrc}
                                  autoPlay
                                  muted
                                  loop
                                  playsInline
                                  preload="auto"
                                  style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
                                  onLoadedMetadata={(e) => {
                                    setVideoTime({
                                      current: e.currentTarget.currentTime || 0,
                                      duration: e.currentTarget.duration || 0,
                                    });
                                  }}
                                  onTimeUpdate={(e) => {
                                    setVideoTime({
                                      current: e.currentTarget.currentTime || 0,
                                      duration: e.currentTarget.duration || 0,
                                    });
                                  }}
                                  onCanPlay={(e) => {
                                    const el = e.currentTarget;
                                    setVideoError('');
                                    if (!userPausedRef.current && el.paused) {
                                      el.defaultMuted = true;
                                      el.muted = true;
                                      el.play().catch(() => {});
                                    }
                                  }}
                                  onPlay={() => {
                                    setVideoError('');
                                    setIsVideoPaused(false);
                                  }}
                                  onPlaying={() => {
                                    setVideoError('');
                                    setIsVideoPaused(false);
                                  }}
                                  onPause={() => setIsVideoPaused(true)}
                                  onError={handlePreviewVideoError}
                                  aria-label={`${currentProject.title} montage preview`}
                                  className="relative z-10 block w-full h-full object-contain object-center pointer-events-none"
                                />
                                {videoError && (
                                  <p className="absolute inset-0 z-20 flex items-center justify-center bg-[#191919]/92 px-4 font-mono text-[10px] leading-relaxed text-[#F0EBD5]/85 text-center break-all">
                                    Unable to play preview video ({videoError}).
                                  </p>
                                )}
                              </div>
                              <div className="shrink-0 flex items-center justify-between gap-2 border-t border-[#F0EBD5]/12 bg-[#191919] px-3.5 py-2 font-mono text-[10px] sm:text-[11px] text-[#F0EBD5]">
                                <span className="inline-flex items-center gap-1.5 truncate text-[#F0EBD5]/85 tabular-nums">
                                  <span
                                    aria-hidden="true"
                                    className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                      isVideoPaused || videoError ? 'bg-[#F0EBD5]/40' : 'bg-[#D8C96A] animate-pulse'
                                    }`}
                                  />
                                  {videoTime.duration > 0
                                    ? `Montage · ${formatVideoTime(videoTime.current)} / ${formatVideoTime(videoTime.duration)}`
                                    : 'Montage Reel · 5 Clips'}
                                </span>
                                <button
                                  type="button"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={togglePreviewVideo}
                                  aria-label={isVideoPaused ? 'Play montage preview' : 'Pause montage preview'}
                                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F0EBD5] text-[#191919] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] hover:bg-[#8F001B] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                                >
                                  {isVideoPaused ? (
                                    <>
                                      <Play size={10} /> Play
                                    </>
                                  ) : (
                                    <>
                                      <Pause size={10} /> Pause
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          ) : currentProject.image ? (
                            <div className="flex flex-col w-full h-full bg-[#191919]">
                              <div className="relative flex-1 min-h-0 w-full flex items-center justify-center p-2">
                                <img
                                  src={currentProject.image}
                                  alt={`${currentProject.title} preview`}
                                  draggable={false}
                                  className="w-full h-full object-contain object-center"
                                />
                              </div>
                              {currentProject.link && (
                                <a
                                  href={currentProject.link}
                                  target="_blank"
                                  rel="noreferrer"
                                  onPointerDown={(e) => e.stopPropagation()}
                                  onClick={(e) => e.stopPropagation()}
                                  className="shrink-0 flex items-center justify-between gap-2 border-t border-[#F0EBD5]/12 bg-[#191919] px-3.5 py-2.5 font-mono text-[10px] sm:text-[11px] text-[#F0EBD5] hover:text-[#D8C96A] transition-colors"
                                >
                                  <span className="truncate">
                                    {currentProject.link.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                                  </span>
                                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F0EBD5] text-[#191919] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.08em] hover:bg-[#8F001B] hover:text-[#F0EBD5] transition-colors">
                                    Live <ArrowUpRight size={11} />
                                  </span>
                                </a>
                              )}
                            </div>
                          ) : (
                            <div className="relative w-full h-full border border-dashed flex flex-col items-center justify-center p-5" style={{ borderColor: cardSurface.accent }}>
                              <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: cardSurface.accent }}>
                                Case Study Slot
                              </p>
                              <p className="mt-2 font-condensed text-[clamp(3.2rem,9vw,5.5rem)] leading-none opacity-25">
                                {currentProject.index}
                              </p>
                              <p className="mt-2 font-mono text-[11px] max-w-[220px]" style={{ color: cardSurface.muted }}>
                                {currentProject.subtitle || 'Screenshots & live preview will appear once approved.'}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )}

                      {mode === 'specs' && (
                        <motion.div
                          key="stage-specs"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 flex flex-col justify-center gap-3 font-mono text-xs"
                        >
                          {[
                            ['Status', currentProject.status],
                            ['Category', currentProject.shortCategory || currentProject.category],
                            currentProject.service
                              ? ['Service', currentProject.service]
                              : ['Command', currentProject.command || '—'],
                            currentProject.year ? ['Year', currentProject.year] : null,
                          ]
                            .filter(Boolean)
                            .map(([label, value]) => (
                            <div
                              key={label}
                              className="flex items-center justify-between gap-3 pb-2.5 border-b"
                              style={{ borderColor: cardSurface.line }}
                            >
                              <span style={{ color: cardSurface.muted }}>{label}</span>
                              <span className="font-semibold text-right">{value}</span>
                            </div>
                          ))}
                          <p className="pt-1 text-[11px] leading-relaxed" style={{ color: cardSurface.muted }}>
                            {currentProject.description}
                          </p>
                        </motion.div>
                      )}

                      {mode === 'finish' && (
                        <motion.div
                          key="stage-finish"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                          className="absolute inset-0 flex flex-col items-center justify-center text-center gap-4 p-4"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: cardSurface.accent }}>
                            Surface Finish Preview
                          </p>
                          <p className="font-condensed text-3xl sm:text-4xl uppercase leading-none">
                            {currentFinish.label}
                          </p>
                          <div className="flex items-center gap-3 pt-1">
                            {FINISH_SWATCHES.map((swatch, idx) => (
                              <button
                                key={swatch.id}
                                type="button"
                                aria-label={`Preview ${swatch.label} finish`}
                                aria-pressed={idx === swatchIndex}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSwatchIndex(idx);
                                }}
                                className={`h-8 w-8 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                                  idx === swatchIndex ? 'scale-110' : ''
                                }`}
                                style={{
                                  backgroundColor: swatch.bg,
                                  borderColor: 'rgba(128,128,128,0.45)',
                                  outline: idx === swatchIndex ? `2px solid ${currentFinish.ink}` : 'none',
                                  outlineOffset: '3px',
                                }}
                              />
                            ))}
                          </div>
                          <p className="font-mono text-[11px]" style={{ color: cardSurface.muted }}>
                            Tap any CINQCLUB palette finish above.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom card title row */}
                  <div className="flex items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: cardSurface.line }}>
                    <h3 className="font-condensed text-xl sm:text-2xl uppercase leading-none truncate">
                      {currentProject.title}
                    </h3>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(currentProject);
                      }}
                      aria-label={`Inspect ${currentProject.title}`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform hover:scale-110 cursor-pointer"
                      style={{ backgroundColor: cardSurface.accent, color: cardSurface.bg }}
                    >
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </motion.article>
              </div>

              {/* Deck Navigation Row */}
              <div className="mt-6 flex items-center gap-3 rounded-full border border-[#F0EBD5]/20 bg-[#242424] px-3 py-1.5 font-mono text-xs">
                <button
                  type="button"
                  disabled={PROJECTS.length <= 1}
                  onClick={() => cycleProject(-1)}
                  aria-label="Previous project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <ArrowLeft size={14} />
                </button>
                <span className="tabular-nums text-[#F0EBD5]/85 px-1">
                  {currentProject.index} / {String(PROJECTS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  disabled={PROJECTS.length <= 1}
                  onClick={() => cycleProject(1)}
                  aria-label="Next project"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors disabled:opacity-35 cursor-pointer disabled:cursor-default"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right: Project Editorial Details */}
            <motion.div
              key={`${currentProject.id}-meta`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#D8C96A]">{currentProject.index} / CINQCLUB</span>
                <span className="rounded-full bg-[#8F001B] text-[#F0EBD5] px-3 py-1 uppercase tracking-[0.08em] text-[10px]">
                  {currentProject.status}
                </span>
                {currentProject.year && (
                  <span className="rounded-full border border-[#F0EBD5]/25 px-3 py-1 text-[10px] tracking-[0.08em] text-[#F0EBD5]/85">
                    {currentProject.year}
                  </span>
                )}
              </div>

              <h3 className="font-condensed text-[clamp(2.6rem,6.5vw,5rem)] leading-[0.9] uppercase">
                {currentProject.title}
              </h3>

              <p className="font-condensed text-xl sm:text-2xl uppercase text-[#D8C96A] tracking-[0.02em]">
                {currentProject.category}
              </p>

              <p className="max-w-xl font-mono text-xs sm:text-sm leading-relaxed text-[#F0EBD5]/80">
                {currentProject.description}
              </p>

              {currentProject.technologies.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {currentProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#F0EBD5]/22 px-3 py-1 font-mono text-[11px] text-[#F0EBD5]/90"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-3">
                {currentProject.link && (
                  <a
                    href={currentProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F0EBD5] text-[#191919] px-6 py-2.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#8F001B] hover:text-[#F0EBD5] transition-colors"
                  >
                    View Live <ArrowUpRight size={14} />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(currentProject)}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#F0EBD5]/40 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#F0EBD5] hover:text-[#191919] transition-all active:scale-[0.97] cursor-pointer"
                >
                  Project Details <ArrowUpRight size={14} />
                </button>
              </div>

              {!currentProject.link && currentProject.status === 'Ongoing' && (
                <p className="font-mono text-[11px] text-[#F0EBD5]/55">
                  Live link will appear once approved and published.
                </p>
              )}
            </motion.div>
          </div>
        </div>

        <SectionFooter
          leftLabel="03 — selected.work"
          rightLabel={`${currentProject.title}  ·  ${currentProject.status}`}
          theme="charcoal"
        />
      </div>

      {/* Accessible Responsive Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#191919]/85 backdrop-blur-sm flex items-center justify-center p-4 safe-pt safe-pb"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 20, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 14, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto rounded-[24px] bg-[#F0EBD5] text-[#191919] border border-[#191919]/20 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.65)]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div className="sticky top-0 z-10 bg-[#D8D0B8] border-b border-[#191919]/15 px-6 py-4 flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.12em]">
                  project.spec — {selectedProject.index}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#191919]/25 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span className="rounded-full bg-[#8F001B] text-[#F0EBD5] px-3 py-1">
                    {selectedProject.status}
                  </span>
                  <span className="rounded-full border border-[#191919]/25 px-3 py-1">
                    {selectedProject.category}
                  </span>
                  {selectedProject.year && (
                    <span className="rounded-full border border-[#191919]/25 px-3 py-1">
                      {selectedProject.year}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-condensed text-[clamp(2.2rem,6vw,3.75rem)] leading-[0.92] uppercase"
                >
                  {selectedProject.title}
                </h3>

                {selectedProject.subtitle && (
                  <p className="font-mono text-xs sm:text-sm font-bold text-[#191919]">
                    {selectedProject.subtitle}
                  </p>
                )}

                {selectedProject.video && (
                  <div className="overflow-hidden rounded-2xl border border-[#191919]/15 bg-[#191919] aspect-video">
                    <video
                      key={`modal-${selectedProject.video}`}
                      controls
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label={`${selectedProject.title} montage video`}
                      className="w-full h-full object-contain object-center"
                    >
                      {selectedProject.videoWebm && (
                        <source src={selectedProject.videoWebm} type="video/webm" />
                      )}
                      <source src={selectedProject.video} type="video/mp4" />
                    </video>
                  </div>
                )}

                <div>
                  {selectedProject.overviewHeading && (
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      {selectedProject.overviewHeading}
                    </p>
                  )}
                  <div className="space-y-3 font-mono text-xs sm:text-sm leading-relaxed text-[#191919]/85">
                    {selectedProject.extendedDescription
                      .split(/\n\n+/)
                      .filter(Boolean)
                      .map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                    Project Details
                  </p>
                  <div className="overflow-hidden rounded-xl border border-[#191919]/15 bg-[#D8D0B8]/35 font-mono text-xs">
                    <table className="w-full border-collapse">
                      <tbody>
                        {[
                          { label: 'Project', value: selectedProject.displayTitle || selectedProject.title },
                          selectedProject.client ? { label: 'Client', value: selectedProject.client } : null,
                          {
                            label: 'Category',
                            value: selectedProject.fullCategory || selectedProject.shortCategory || selectedProject.category,
                          },
                          selectedProject.service ? { label: 'Service', value: selectedProject.service } : null,
                          { label: 'Status', value: selectedProject.status },
                          selectedProject.year ? { label: 'Year', value: selectedProject.year } : null,
                        ]
                          .filter(Boolean)
                          .map((row) => (
                            <tr
                              key={row.label}
                              className="border-b border-[#191919]/12 last:border-b-0"
                            >
                              <th
                                scope="row"
                                className="w-28 sm:w-32 px-3.5 py-2.5 text-left font-bold uppercase tracking-[0.08em] text-[#8F001B] text-[10px] sm:text-[11px] align-top"
                              >
                                {row.label}
                              </th>
                              <td className="px-3.5 py-2.5 text-[#191919] align-top">
                                {row.value}
                              </td>
                            </tr>
                          ))}
                        {selectedProject.link && (
                          <tr>
                            <th
                              scope="row"
                              className="w-28 sm:w-32 px-3.5 py-2.5 text-left font-bold uppercase tracking-[0.08em] text-[#8F001B] text-[10px] sm:text-[11px] align-top"
                            >
                              Website
                            </th>
                            <td className="px-3.5 py-2.5 align-top">
                              <a
                                href={selectedProject.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 hover:text-[#8F001B] transition-colors"
                              >
                                Visit live project <ArrowUpRight size={13} />
                              </a>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {selectedProject.contributions?.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Our Contribution
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                      {selectedProject.contributions.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-xl border border-[#191919]/12 bg-[#D8D0B8]/40 px-3.5 py-2.5"
                        >
                          <span className="text-[#8F001B] font-bold shrink-0">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.outcome && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Project Outcome
                    </p>
                    <p className="rounded-xl border border-[#191919]/12 bg-[#D8D0B8]/40 px-4 py-3 font-mono text-xs sm:text-sm leading-relaxed text-[#191919]/85">
                      {selectedProject.outcome}
                    </p>
                  </div>
                )}

                {selectedProject.deliverables?.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                      {selectedProject.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-xl border border-[#191919]/12 bg-[#D8D0B8]/40 px-3.5 py-2.5"
                        >
                          <span className="text-[#8F001B] font-bold shrink-0">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.objectives?.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Project Objectives
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                      {selectedProject.objectives.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 rounded-xl border border-[#191919]/12 bg-[#D8D0B8]/40 px-3.5 py-2.5"
                        >
                          <span className="text-[#8F001B] font-bold shrink-0">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.technologies.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[#191919]/25 bg-[#D8D0B8]/50 px-3 py-1 font-mono text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8F001B] text-[#F0EBD5] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#191919] transition-colors"
                    >
                      Open live project <ArrowUpRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-[#191919] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
