import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import SectionFooter from '../components/SectionFooter';

// Distinct card finishes strictly using the CINQCLUB palette
const CARD_PALETTES = [
  {
    bg: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/15',
    sub: 'text-[#191919]/65',
    badge: 'bg-[#191919]/8 text-[#191919] border-[#191919]/15',
    arrow: 'bg-[#8F001B] text-[#F0EBD5]',
    artBg: 'bg-[#D8D0B8]/55 border-[#191919]/12',
    divider: 'bg-[#191919]/15',
    accentHex: '#8F001B',
    inkHex: '#191919',
  },
  {
    bg: 'bg-[#191919] text-[#F0EBD5] border-[#F0EBD5]/15',
    sub: 'text-[#D8D0B8]',
    badge: 'bg-[#F0EBD5]/10 text-[#D8C96A] border-[#F0EBD5]/20',
    arrow: 'bg-[#F0EBD5] text-[#191919]',
    artBg: 'bg-[#242424] border-[#F0EBD5]/12',
    divider: 'bg-[#F0EBD5]/18',
    accentHex: '#D8C96A',
    inkHex: '#F0EBD5',
  },
  {
    bg: 'bg-[#D8D0B8] text-[#191919] border-[#191919]/18',
    sub: 'text-[#191919]/70',
    badge: 'bg-[#8F001B]/12 text-[#8F001B] border-[#8F001B]/25',
    arrow: 'bg-[#191919] text-[#F0EBD5]',
    artBg: 'bg-[#F0EBD5]/65 border-[#191919]/12',
    divider: 'bg-[#191919]/15',
    accentHex: '#8F001B',
    inkHex: '#191919',
  },
  {
    bg: 'bg-[#7B0314] text-[#F0EBD5] border-[#F0EBD5]/22',
    sub: 'text-[#F0EBD5]/78',
    badge: 'bg-[#F0EBD5]/14 text-[#F0EBD5] border-[#F0EBD5]/25',
    arrow: 'bg-[#D8C96A] text-[#191919]',
    artBg: 'bg-[#8F001B]/80 border-[#F0EBD5]/18',
    divider: 'bg-[#F0EBD5]/22',
    accentHex: '#D8C96A',
    inkHex: '#F0EBD5',
  },
];

function ServiceCardGraphic({ id, accentHex, inkHex }) {
  if (id === 'web-development') {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-full" aria-hidden="true">
        <rect x="20" y="16" width="132" height="84" rx="8" fill="none" stroke={inkHex} strokeWidth="2" opacity="0.65" />
        <line x1="20" y1="36" x2="152" y2="36" stroke={inkHex} strokeWidth="1.5" opacity="0.45" />
        <circle cx="34" cy="26" r="3" fill={accentHex} />
        <circle cx="46" cy="26" r="3" fill={inkHex} opacity="0.4" />
        <rect x="68" y="34" width="132" height="72" rx="8" fill={accentHex} opacity="0.18" stroke={accentHex} strokeWidth="2" />
        <line x1="84" y1="58" x2="158" y2="58" stroke={inkHex} strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <line x1="84" y1="74" x2="136" y2="74" stroke={accentHex} strokeWidth="3" strokeLinecap="round" />
        <line x1="84" y1="90" x2="178" y2="90" stroke={inkHex} strokeWidth="2" strokeLinecap="round" opacity="0.45" />
      </svg>
    );
  }
  if (id === 'seo-analysis') {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-full" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => {
          const heights = [28, 46, 38, 66, 86];
          const x = 36 + i * 32;
          const h = heights[i];
          return (
            <rect
              key={i}
              x={x}
              y={104 - h}
              width="20"
              height={h}
              rx="3"
              fill={i === 4 ? accentHex : inkHex}
              opacity={i === 4 ? 1 : 0.25 + i * 0.14}
            />
          );
        })}
        <path
          d="M36 74 L74 56 L108 62 L140 34 L176 16"
          fill="none"
          stroke={accentHex}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="176" cy="16" r="5" fill={accentHex} />
      </svg>
    );
  }
  if (id === 'editing') {
    return (
      <svg viewBox="0 0 220 120" className="w-full h-full" aria-hidden="true">
        <rect x="24" y="24" width="172" height="22" rx="4" fill={inkHex} opacity="0.16" />
        <rect x="46" y="24" width="84" height="22" rx="4" fill={accentHex} opacity="0.85" />
        <rect x="24" y="54" width="172" height="20" rx="4" fill={inkHex} opacity="0.12" />
        <rect x="86" y="54" width="90" height="20" rx="4" fill={inkHex} opacity="0.45" />
        <rect x="24" y="82" width="172" height="16" rx="4" fill={inkHex} opacity="0.1" />
        <rect x="28" y="82" width="120" height="16" rx="4" fill={accentHex} opacity="0.38" />
        <line x1="112" y1="12" x2="112" y2="108" stroke={accentHex} strokeWidth="2.5" />
        <polygon points="106,12 118,12 112,21" fill={accentHex} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 120" className="w-full h-full" aria-hidden="true">
      <g transform="translate(110 60)">
        {Array.from({ length: 8 }).map((_, i) => (
          <rect
            key={i}
            x="-7"
            y="-46"
            width="14"
            height="46"
            rx="2"
            fill={i % 2 === 0 ? accentHex : inkHex}
            opacity={i % 2 === 0 ? 0.95 : 0.3}
            transform={`rotate(${i * 45 + 12})`}
          />
        ))}
        <circle r="19" fill={inkHex} />
        <circle r="10" fill={accentHex} />
      </g>
    </svg>
  );
}

// Slot mapping for 4-card tactile fanned deck
function getSlotTransform(relativeSlot, isCollapsed) {
  if (isCollapsed) {
    // Active center card (relativeSlot === 1) must always sit on top (depth 0)
    const stackDepth = [1, 0, 2, 3][relativeSlot] ?? relativeSlot;
    return {
      transform: `translate3d(0px, ${stackDepth * -10}px, ${24 - stackDepth * 28}px) scale(${1 - stackDepth * 0.035})`,
      opacity: Math.max(0.55, 1 - stackDepth * 0.14),
      zIndex: 10 - stackDepth,
      pointerEvents: stackDepth === 0 ? 'auto' : 'none',
    };
  }

  // relativeSlot: 0 = far left, 1 = active center, 2 = right, 3 = far right
  const slots = {
    0: {
      transform: 'translate3d(calc(var(--fan-x-1) * -1.05), 8px, -10px) rotateZ(-6.5deg) rotateY(7deg) scale(0.94)',
      opacity: 0.88,
      zIndex: 3,
    },
    1: {
      transform: 'translate3d(0px, -14px, 110px) rotateZ(0deg) rotateY(0deg) scale(1.02)',
      opacity: 1,
      zIndex: 10,
    },
    2: {
      transform: 'translate3d(var(--fan-x-1), 8px, -10px) rotateZ(6.5deg) rotateY(-7deg) scale(0.94)',
      opacity: 0.9,
      zIndex: 4,
    },
    3: {
      transform: 'translate3d(var(--fan-x-2), 20px, -55px) rotateZ(12deg) rotateY(-11deg) scale(0.86)',
      opacity: 0.72,
      zIndex: 2,
    },
  };
  return slots[relativeSlot] || slots[1];
}

export default function ServicesSection() {
  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'index'
  const [activeIndex, setActiveIndex] = useState(0);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [sweepKey, setSweepKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  // Sliding pill measurement (Card-design-02 inspired)
  const tabRefs = useRef([]);
  const [tabIndicator, setTabIndicator] = useState({ left: 0, width: 0 });

  useLayoutEffect(() => {
    const idx = viewMode === 'deck' ? 0 : 1;
    const btn = tabRefs.current[idx];
    if (btn) {
      setTabIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [viewMode]);

  useEffect(() => {
    const onResize = () => {
      const idx = viewMode === 'deck' ? 0 : 1;
      const btn = tabRefs.current[idx];
      if (btn) setTabIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [viewMode]);

  const selectService = (idx) => {
    if (isCollapsed) setIsCollapsed(false);
    setActiveIndex(idx);
    setSweepKey((k) => k + 1);
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  const stepService = (dir) => {
    const next = (activeIndex + dir + SERVICES.length) % SERVICES.length;
    selectService(next);
  };

  const handleCardMove = (event, isCenter) => {
    if (!isCenter || isCollapsed) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setTilt({
      rx: ((y - rect.height / 2) / (rect.height / 2)) * -10,
      ry: ((x - rect.width / 2) / (rect.width / 2)) * 10,
      mx: (x / rect.width) * 100,
      my: (y / rect.height) * 100,
      active: true,
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const openServiceDetail = (serviceId) => {
    window.location.hash = `#services/${encodeURIComponent(serviceId)}`;
  };

  const activeService = SERVICES[activeIndex];

  return (
    <section id="services" className="w-full overflow-x-clip">
      <div
        data-nav-theme="burgundy"
        className="relative w-full bg-grid-burgundy text-[#F0EBD5] border-t border-[#F0EBD5]/15"
      >
        <div
          className="mx-auto max-w-[1440px] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          {/* Header Row + Sliding Pill Mode Switcher */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D8C96A]">
                02 — Capabilities
              </p>
              <h2 className="mt-3 font-condensed text-[clamp(2.8rem,8.5vw,6rem)] leading-[0.9] uppercase">
                What we build
              </h2>
            </motion.div>

            <div className="flex flex-col sm:items-end gap-3">
              {/* Sliding Pill Switch: Deck / Index (Card-design-02 inspired) */}
              <div
                role="tablist"
                aria-label="Services view mode"
                className="relative inline-flex w-fit items-center rounded-full border border-[#F0EBD5]/22 bg-[#7B0314] p-1"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1 bottom-1 left-0 rounded-full bg-[#F0EBD5] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    width: `${tabIndicator.width}px`,
                    transform: `translateX(${tabIndicator.left}px)`,
                  }}
                />
                {[
                  { id: 'deck', label: 'Card Deck' },
                  { id: 'index', label: 'Index View' },
                ].map((tab, i) => {
                  const selected = viewMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        tabRefs.current[i] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setViewMode(tab.id)}
                      className={`relative z-10 min-h-[34px] rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
                        selected ? 'text-[#191919]' : 'text-[#F0EBD5]/80 hover:text-[#F0EBD5]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <p className="font-mono text-[11px] text-[#F0EBD5]/75">
                {viewMode === 'deck'
                  ? 'Click side cards to rotate · click center to stack/fan'
                  : 'Select any capability for full deliverables'}
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {viewMode === 'deck' ? (
              <motion.div
                key="deck-view"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                {/* 3D Fanned Tactile Card Stack */}
                <div
                  className={`service-deck relative mx-auto my-4 sm:my-6 w-[min(320px,calc(100vw-48px))] sm:w-[340px] h-[440px] sm:h-[470px] ${
                    isCollapsed ? 'is-collapsed' : 'is-fanned'
                  }`}
                >
                  {SERVICES.map((service, idx) => {
                    const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
                    // Map activeIndex always to slot 1 (center focus)
                    const relativeSlot = (idx - activeIndex + 1 + SERVICES.length) % SERVICES.length;
                    const isCenter = relativeSlot === 1;
                    const slotStyle = getSlotTransform(relativeSlot, isCollapsed);

                    const transformValue =
                      isCenter && !isCollapsed && tilt.active
                        ? `translate3d(0px, -16px, 120px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.03)`
                        : slotStyle.transform;

                    return (
                      <div
                        key={service.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${service.fullTitle} — ${isCenter ? 'click to toggle stack' : 'bring to front'}`}
                        onClick={() => {
                          if (isCollapsed) {
                            setIsCollapsed(false);
                            setActiveIndex(idx);
                            setSweepKey((k) => k + 1);
                          } else if (isCenter) {
                            resetTilt();
                            setIsCollapsed(true);
                          } else {
                            selectService(idx);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (isCenter) openServiceDetail(service.id);
                            else selectService(idx);
                          } else if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            stepService(1);
                          } else if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            stepService(-1);
                          }
                        }}
                        onMouseMove={(e) => handleCardMove(e, isCenter)}
                        onMouseLeave={() => isCenter && resetTilt()}
                        style={{
                          transform: transformValue,
                          opacity: slotStyle.opacity,
                          zIndex: slotStyle.zIndex,
                          pointerEvents: slotStyle.pointerEvents || 'auto',
                        }}
                        className={`service-card-3d absolute inset-0 rounded-[26px] border p-5 sm:p-6 flex flex-col cursor-pointer select-none shadow-[0_24px_56px_-18px_rgba(25,25,25,0.52)] ${
                          palette.bg
                        } ${isCenter && tilt.active ? 'is-interacting' : ''}`}
                      >
                        {/* Glare & radial mouse highlight clipped to card corners */}
                        <div className="absolute inset-0 overflow-hidden rounded-[25px] pointer-events-none">
                          {isCenter && !isCollapsed && (
                            <div
                              key={sweepKey}
                              className="card-glare-sweep is-sweeping"
                            />
                          )}
                          <div
                            className="absolute inset-0 transition-opacity duration-200"
                            style={{
                              opacity: isCenter && tilt.active ? 1 : 0,
                              background: `radial-gradient(circle 220px at ${tilt.mx}% ${tilt.my}%, rgba(255,255,255,0.2) 0%, transparent 70%)`,
                            }}
                          />
                        </div>

                        {/* Layered Card Content with 3D Z-Depth */}
                        <div
                          className="relative z-10 flex h-full flex-col"
                          style={{
                            transform: isCenter && !isCollapsed ? 'translateZ(24px)' : 'translateZ(0px)',
                            transformStyle: 'preserve-3d',
                            transition: 'transform 0.5s cubic-bezier(0.34, 1.42, 0.64, 1)',
                          }}
                        >
                          {/* Top Art Box */}
                          <div
                            className={`relative h-[160px] sm:h-[176px] w-full rounded-[16px] border p-4 flex items-center justify-center ${palette.artBg}`}
                          >
                            <div
                              className="w-full h-full"
                              style={{
                                transform: isCenter && tilt.active ? 'translateZ(26px)' : 'translateZ(0px)',
                                transition: 'transform 0.35s ease-out',
                              }}
                            >
                              <ServiceCardGraphic
                                id={service.id}
                                accentHex={palette.accentHex}
                                inkHex={palette.inkHex}
                              />
                            </div>

                            {/* Floating Arrow Button */}
                            <button
                              type="button"
                              aria-label={`Open ${service.fullTitle} details`}
                              onClick={(e) => {
                                e.stopPropagation();
                                openServiceDetail(service.id);
                              }}
                              className={`absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer ${palette.arrow}`}
                              style={{
                                transform: isCenter && !isCollapsed ? 'translateZ(34px)' : 'translateZ(0px)',
                              }}
                            >
                              <ArrowUpRight size={17} />
                            </button>

                            <span
                              className={`absolute bottom-3 right-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] ${palette.badge}`}
                            >
                              {service.number}
                            </span>
                          </div>

                          {/* Card Info */}
                          <div className="mt-5 flex-1">
                            <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${palette.sub}`}>
                              {service.deliverables.length} Deliverables
                            </p>
                            <h3 className="mt-1.5 font-condensed text-3xl sm:text-[34px] leading-[0.95] uppercase">
                              {service.fullTitle}
                            </h3>
                            <p className={`mt-3 font-mono text-xs leading-relaxed ${palette.sub}`}>
                              {service.summary}
                            </p>
                          </div>

                          {/* Card Footer */}
                          <div className="mt-auto pt-3">
                            <div className={`h-px w-full ${palette.divider}`} />
                            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em]">
                              <span className={palette.sub}>CINQCLUB</span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openServiceDetail(service.id);
                                }}
                                className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline cursor-pointer"
                              >
                                Details <ArrowUpRight size={12} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Card-Deck Control Bar (Card-design-01 inspired) */}
                <div className="mt-8 sm:mt-10 w-full max-w-xl border-t border-[#F0EBD5]/20 pt-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <div className="flex items-center gap-3">
                    <span className="tabular-nums text-[#D8C96A]">
                      {activeService.number} / {String(SERVICES.length).padStart(2, '0')}
                    </span>

                    <div className="flex items-center gap-1.5" role="tablist" aria-label="Select service card">
                      {SERVICES.map((item, i) => (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={i === activeIndex}
                          aria-label={`Show ${item.fullTitle}`}
                          onClick={() => selectService(i)}
                          className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            i === activeIndex
                              ? 'w-7 bg-[#F0EBD5]'
                              : 'w-2 bg-[#F0EBD5]/35 hover:bg-[#F0EBD5]/65'
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepService(-1)}
                      aria-label="Previous service"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F0EBD5]/25 hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors cursor-pointer"
                    >
                      <ArrowLeft size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepService(1)}
                      aria-label="Next service"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F0EBD5]/25 hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors cursor-pointer"
                    >
                      <ArrowRight size={15} />
                    </button>
                    <a
                      href={`#services/${encodeURIComponent(activeService.id)}`}
                      className="ml-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#F0EBD5] text-[#191919] px-4 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:bg-[#D8C96A] transition-colors"
                    >
                      Explore <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Clean Editorial Index View */
              <motion.div
                key="index-view"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-[#F0EBD5]/25"
              >
                {SERVICES.map((service, index) => (
                  <motion.a
                    key={service.id}
                    href={`#services/${encodeURIComponent(service.id)}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, delay: index * 0.05 }}
                    className="group relative flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 border-t border-[#F0EBD5]/25 py-7 sm:py-8 px-3 sm:px-5 -mx-3 sm:-mx-5 text-left transition-colors duration-200 hover:bg-[#F0EBD5] hover:text-[#191919] focus-visible:bg-[#F0EBD5] focus-visible:text-[#191919]"
                  >
                    <div className="flex items-start sm:items-center gap-4 sm:gap-8 min-w-0">
                      <span className="font-mono text-xs sm:text-sm text-[#D8C96A] group-hover:text-[#8F001B] shrink-0 pt-1 sm:pt-0 transition-colors">
                        {service.number}
                      </span>
                      <div className="min-w-0">
                        <span className="block font-condensed text-[clamp(1.65rem,4.5vw,3.1rem)] leading-[0.98] uppercase">
                          {service.fullTitle}
                        </span>
                        <p className="mt-2 font-mono text-xs sm:text-[13px] leading-relaxed text-[#F0EBD5]/75 group-hover:text-[#191919]/80 max-w-2xl transition-colors">
                          {service.summary}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 pl-8 sm:pl-14 md:pl-0">
                      <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.12em] rounded-full border border-[#F0EBD5]/30 px-3 py-1 text-[#F0EBD5]/85 group-hover:border-[#8F001B] group-hover:text-[#8F001B] transition-colors whitespace-nowrap">
                        {service.deliverables.length} deliverables
                      </span>
                      <ArrowUpRight
                        size={26}
                        className="shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#8F001B]"
                        aria-hidden="true"
                      />
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <SectionFooter
          leftLabel="02 — services"
          rightLabel="web · seo & marketing · editing · design"
          theme="burgundy"
        />
      </div>
    </section>
  );
}
