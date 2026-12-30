import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { CARD_PALETTES, ServiceCardGraphic } from '../sections/ServicesSection';

/**
 * 5-card tactile 3D fan slots:
 * 01 Web Dev (-2), 02 SEO (-1), CINQCLUB Crest (0 center anchor), 03 Editing (+1), 04 Designing (+2)
 */
const FAN_ITEMS = [
  { kind: 'service', serviceIndex: 0, slot: -2 },
  { kind: 'service', serviceIndex: 1, slot: -1 },
  { kind: 'crest', serviceIndex: 0, slot: 0 },
  { kind: 'service', serviceIndex: 2, slot: 1 },
  { kind: 'service', serviceIndex: 3, slot: 2 },
];

export default function ServiceDeckHero({
  mouseRef,
  introDone = true,
  reducedMotion = false,
  onOpenServices,
}) {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const [dims, setDims] = useState({ w: 680, h: 560 });
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [isDealing, setIsDealing] = useState(false);
  const [dealTargetIdx, setDealTargetIdx] = useState(0);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      setDims({ w: el.clientWidth || 680, h: el.clientHeight || 560 });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Gentle 60fps 3D stage tilt driven by cursor movement
  useEffect(() => {
    if (reducedMotion) return;
    let rafId;
    let smoothMx = 0;
    let smoothMy = 0;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const mx = mouseRef.current?.x || 0;
      const my = mouseRef.current?.y || 0;
      smoothMx += (mx - smoothMx) * Math.min(1, dt * 6);
      smoothMy += (my - smoothMy) * Math.min(1, dt * 6);

      if (stageRef.current) {
        stageRef.current.style.transform = `rotateX(${(-smoothMy * 5.5).toFixed(2)}deg) rotateY(${(smoothMx * 6.5).toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [mouseRef, reducedMotion]);

  const handleSelect = (serviceIndex, flipped) => {
    if (isDealing) return;
    if (reducedMotion) {
      onOpenServices?.({ serviceIndex, flipped });
      return;
    }

    setDealTargetIdx(serviceIndex);
    setIsDealing(true);
    window.setTimeout(() => {
      setIsDealing(false);
      onOpenServices?.({ serviceIndex, flipped });
    }, 560);
  };

  // Responsive spacing & card geometry scaled to container width
  const spreadScale = Math.max(0.54, Math.min(1.12, dims.w / 660));
  const xStep = Math.round(104 * spreadScale);
  const yArc = Math.round(15 * spreadScale);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1350 }}
      className="relative w-full h-[420px] sm:h-[500px] lg:h-[580px] flex items-center justify-center select-none"
    >
      {/* Subtle Architectural Corner Registration Marks & Stage Metadata */}
      <div className="pointer-events-none absolute top-3 left-3 sm:top-5 sm:left-6 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#191919]/45">
        <span className="w-3 h-3 border-t border-l border-[#8F001B]/50" />
        <span>FIG. 02 // STUDIO DECK</span>
      </div>
      <div className="pointer-events-none absolute top-3 right-3 sm:top-5 sm:right-6 flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#191919]/45">
        <span>01 — 04</span>
        <span className="w-3 h-3 border-t border-r border-[#8F001B]/50" />
      </div>

      {/* Soft Ambient Warm Radial Glow Behind Deck Pivot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl opacity-45"
        style={{
          background:
            'radial-gradient(circle, rgba(143,0,27,0.16) 0%, rgba(216,208,184,0.24) 48%, transparent 74%)',
        }}
      />

      {/* Restrained Doctor Strange Geometric Astrolabe Ring Behind the Fan */}
      <motion.svg
        viewBox="0 0 440 440"
        animate={
          isDealing
            ? { rotate: 240, scale: 1.18, opacity: 0.95 }
            : reducedMotion
              ? {}
              : { rotate: 360, scale: 1, opacity: 0.55 }
        }
        transition={
          isDealing
            ? { duration: 0.56, ease: [0.22, 1, 0.36, 1] }
            : { duration: 72, repeat: Infinity, ease: 'linear' }
        }
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[430px] sm:h-[430px] lg:w-[470px] lg:h-[470px]"
        aria-hidden="true"
      >
        <circle
          cx="220"
          cy="220"
          r="204"
          fill="none"
          stroke={isDealing ? '#8F001B' : 'rgba(143, 0, 27, 0.28)'}
          strokeWidth={isDealing ? '2' : '1.1'}
          strokeDasharray="8 6"
        />
        <circle
          cx="220"
          cy="220"
          r="176"
          fill="none"
          stroke={isDealing ? '#D8C96A' : 'rgba(25, 25, 25, 0.14)'}
          strokeWidth={isDealing ? '1.8' : '1'}
        />
        <rect
          x="96"
          y="96"
          width="248"
          height="248"
          fill="none"
          stroke={isDealing ? '#8F001B' : 'rgba(143, 0, 27, 0.14)'}
          strokeWidth="1.1"
        />
        <rect
          x="96"
          y="96"
          width="248"
          height="248"
          fill="none"
          stroke={isDealing ? '#D8C96A' : 'rgba(25, 25, 25, 0.12)'}
          strokeWidth="1.1"
          transform="rotate(45 220 220)"
        />
      </motion.svg>

      {/* Parallax 3D Fan Stage */}
      <div
        ref={stageRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {FAN_ITEMS.map((item, renderIdx) => {
          const isCrest = item.kind === 'crest';
          const isHovered = hoveredSlot === item.slot;
          const anyHovered = hoveredSlot !== null;

          // Gently part neighbors when a card is drawn/hovered
          let neighborPush = 0;
          if (anyHovered && !isHovered) {
            neighborPush = item.slot < hoveredSlot ? -16 * spreadScale : 16 * spreadScale;
          }

          // Fanned coordinates
          const restX = item.slot * xStep + neighborPush;
          const restY = Math.abs(item.slot) * yArc + (isCrest ? -8 : 6);
          const restRotate = item.slot * 9.5;
          const restZ = -Math.abs(item.slot) * 34 + (isCrest ? 36 : 0);

          // Hover "draw card from hand" motion
          const targetX = isDealing
            ? (item.kind === 'service' && item.serviceIndex === dealTargetIdx ? 0 : item.slot * 26)
            : isHovered
              ? item.slot * xStep * 0.94
              : restX;
          const targetY = isDealing
            ? (item.kind === 'service' && item.serviceIndex === dealTargetIdx ? -18 : 0)
            : isHovered
              ? -36
              : restY;
          const targetRotate = isDealing
            ? (isCrest ? 180 : item.slot * 14 + 360)
            : isHovered
              ? 0
              : restRotate;
          const targetZ = isDealing ? (isCrest ? -80 : 60) : isHovered ? 95 : restZ;
          const targetScale = isDealing
            ? isCrest
              ? 0.72
              : item.serviceIndex === dealTargetIdx
                ? 1.08
                : 0.88
            : isHovered
              ? 1.06
              : 1;

          const baseZIndex = isCrest ? 30 : 24 - Math.abs(item.slot) * 4;
          const zIndex = isHovered ? 60 : baseZIndex;

          if (isCrest) {
            return (
              <motion.button
                key="crest-card"
                type="button"
                initial={{ opacity: 0, y: 40, scale: 0.86 }}
                animate={
                  introDone
                    ? {
                        x: targetX,
                        y: targetY,
                        rotateZ: targetRotate,
                        z: targetZ,
                        scale: targetScale,
                        opacity: isDealing ? 0.15 : 1,
                      }
                    : { opacity: 0, y: 40, scale: 0.86 }
                }
                transition={{
                  duration: isDealing ? 0.52 : 0.55,
                  delay: introDone && !isDealing && hoveredSlot === null ? 0.16 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => handleSelect(0, false)}
                onMouseEnter={() => setHoveredSlot(item.slot)}
                onMouseLeave={() => setHoveredSlot(null)}
                onFocus={() => setHoveredSlot(item.slot)}
                onBlur={() => setHoveredSlot(null)}
                aria-label="Open CINQCLUB Services Deck"
                style={{ zIndex, transformStyle: 'preserve-3d' }}
                className="absolute w-[144px] h-[206px] sm:w-[176px] sm:h-[250px] lg:w-[192px] lg:h-[272px] rounded-[24px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#8F001B] focus-visible:outline-offset-4"
              >
                <div
                  className={`relative w-full h-full rounded-[24px] border-2 bg-[#F0EBD5] p-4 sm:p-5 flex flex-col justify-between transition-shadow duration-300 ${
                    isHovered
                      ? 'border-[#8F001B] shadow-[0_28px_52px_rgba(25,25,25,0.28),0_0_0_1px_#8F001B]'
                      : 'border-[#191919]/85 shadow-[0_24px_48px_rgba(25,25,25,0.22)]'
                  }`}
                >
                  {/* Inner hairline frame */}
                  <div className="pointer-events-none absolute inset-2.5 rounded-[16px] border border-[#8F001B]/20" />

                  <div className="relative z-10 flex items-center justify-between font-mono text-[9px] sm:text-[10px] tracking-[0.14em] uppercase">
                    <span className="text-[#8F001B] font-bold">00 // CORE</span>
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#8F001B] text-[#F0EBD5]">
                      <ArrowUpRight size={12} />
                    </span>
                  </div>

                  {/* Original CINQCLUB Logo Centerpiece */}
                  <div className="relative z-10 flex-1 flex items-center justify-center p-2 sm:p-3">
                    <img
                      src="/images/cinqclub-logo.png"
                      alt="CINQCLUB official logo"
                      className="w-[88%] h-[88%] object-contain mix-blend-multiply"
                      draggable={false}
                    />
                  </div>

                  <div className="relative z-10 border-t border-[#191919]/15 pt-2.5 flex items-center justify-between font-mono text-[9px] tracking-[0.12em] uppercase">
                    <span className="text-[#191919]/75">4 SERVICES</span>
                    <span className="text-[#8F001B] font-semibold">
                      {isHovered ? 'DEAL DECK →' : 'CINQCLUB'}
                    </span>
                  </div>
                </div>
              </motion.button>
            );
          }

          const service = SERVICES[item.serviceIndex];
          const palette = CARD_PALETTES[item.serviceIndex % CARD_PALETTES.length];

          return (
            <motion.button
              key={service.id}
              type="button"
              initial={{ opacity: 0, y: 45, rotateZ: 0, scale: 0.85 }}
              animate={
                introDone
                  ? {
                      x: targetX,
                      y: targetY,
                      rotateZ: targetRotate,
                      z: targetZ,
                      scale: targetScale,
                      opacity: 1,
                    }
                  : { opacity: 0, y: 45, rotateZ: 0, scale: 0.85 }
              }
              transition={{
                duration: isDealing ? 0.54 : 0.55,
                delay: introDone && !isDealing && hoveredSlot === null ? 0.1 + renderIdx * 0.05 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={() => handleSelect(item.serviceIndex, true)}
              onMouseEnter={() => setHoveredSlot(item.slot)}
              onMouseLeave={() => setHoveredSlot(null)}
              onFocus={() => setHoveredSlot(item.slot)}
              onBlur={() => setHoveredSlot(null)}
              aria-label={`Open ${service.fullTitle} service card`}
              style={{ zIndex, transformStyle: 'preserve-3d' }}
              className="absolute w-[136px] h-[196px] sm:w-[168px] sm:h-[238px] lg:w-[184px] lg:h-[262px] rounded-[22px] cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#8F001B] focus-visible:outline-offset-4"
            >
              <div
                className={`relative w-full h-full rounded-[22px] border p-3.5 sm:p-4 flex flex-col justify-between transition-shadow duration-300 ${
                  palette.bg
                } ${
                  isHovered
                    ? 'shadow-[0_28px_52px_rgba(25,25,25,0.34)] ring-2 ring-[#8F001B]'
                    : 'shadow-[0_18px_36px_rgba(25,25,25,0.22)]'
                }`}
              >
                {/* Header */}
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.08em] ${palette.badge}`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`inline-flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full transition-transform duration-200 ${
                      isHovered ? 'scale-110' : ''
                    } ${palette.arrow}`}
                  >
                    <ArrowUpRight size={13} />
                  </span>
                </div>

                {/* Card Graphic Box */}
                <div
                  className={`my-2 h-[72px] sm:h-[94px] lg:h-[104px] w-full rounded-[14px] border p-2 flex items-center justify-center ${palette.artBg}`}
                >
                  <ServiceCardGraphic
                    id={service.id}
                    accentHex={palette.accentHex}
                    inkHex={palette.inkHex}
                  />
                </div>

                {/* Title & Action Hint */}
                <div>
                  <h3 className="font-condensed text-[17px] sm:text-[21px] lg:text-[23px] leading-[0.94] uppercase">
                    {service.fullTitle}
                  </h3>
                  <div className={`mt-2 h-px w-full ${palette.divider}`} />
                  <p className={`mt-2 font-mono text-[9px] uppercase tracking-[0.12em] ${palette.sub}`}>
                    {isHovered ? 'Inspect details →' : `${service.deliverables.length} deliverables`}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Bottom Caption */}
      <div className="pointer-events-none absolute bottom-1 sm:bottom-2 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#191919]/55 whitespace-nowrap">
        HOVER TO DRAW · CLICK CARD OR LOGO TO OPEN
      </div>
    </motion.div>
  );
}
