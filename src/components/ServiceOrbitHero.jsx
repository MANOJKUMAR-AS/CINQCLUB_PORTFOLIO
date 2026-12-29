import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { CARD_PALETTES, ServiceCardGraphic } from '../sections/ServicesSection';

const ORBIT_NODES = [
  { id: 'n1', offset: Math.PI * 0.25 },
  { id: 'n2', offset: Math.PI * 0.95 },
  { id: 'n3', offset: Math.PI * 1.65 },
];

export default function ServiceOrbitHero({
  mouseRef,
  introDone = true,
  reducedMotion = false,
  onOpenServices,
}) {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef({});
  const nodeRefs = useRef({});
  const hoveredIdxRef = useRef(null);
  const alignStateRef = useRef({ active: false, startTime: 0, targetIdx: 0 });
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [logoHovered, setLogoHovered] = useState(false);
  const [isAligning, setIsAligning] = useState(false);
  const [dims, setDims] = useState({ w: 640, h: 540 });

  // Measure full available space so cards spread cleanly without overlapping the center logo
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      setDims({ w: el.clientWidth || 640, h: el.clientHeight || 540 });
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Spacious ellipse radii calculated from available container dimensions
  const rx = Math.max(132, Math.min(dims.w * 0.355, 278));
  const ry = Math.max(122, Math.min(dims.h * 0.335, 198));
  const logoRadius = dims.w < 460 ? 64 : 84;
  const safeRx = Math.max(rx, logoRadius + 72);
  const safeRy = Math.max(ry, logoRadius + 62);

  const triggerAlignToDeck = (targetIdx, flipped) => {
    if (alignStateRef.current.active) return;

    if (reducedMotion) {
      onOpenServices?.({ serviceIndex: targetIdx, flipped });
      return;
    }

    alignStateRef.current = {
      active: true,
      startTime: performance.now(),
      targetIdx,
    };
    setIsAligning(true);

    // Cards perform a brisk Doctor Strange vortex spin and align into fanned deck spacing,
    // then seamlessly hand off to the Services deck view.
    window.setTimeout(() => {
      alignStateRef.current.active = false;
      setIsAligning(false);
      onOpenServices?.({ serviceIndex: targetIdx, flipped });
    }, 580);
  };

  // 60fps smooth 3D orbit + collision-free spacing + spin-to-deck alignment
  useEffect(() => {
    let rafId;
    let last = performance.now();
    let baseAngle = 0.42;
    let smoothMx = 0;
    let smoothMy = 0;

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      const mx = mouseRef.current?.x || 0;
      const my = mouseRef.current?.y || 0;
      smoothMx += (mx - smoothMx) * Math.min(1, dt * 6);
      smoothMy += (my - smoothMy) * Math.min(1, dt * 6);

      if (stageRef.current && !reducedMotion) {
        stageRef.current.style.transform = `rotateX(${(-smoothMy * 5).toFixed(2)}deg) rotateY(${(smoothMx * 6).toFixed(2)}deg)`;
      }

      const align = alignStateRef.current;
      let alignT = 0;
      if (align.active) {
        alignT = Math.min(1, (now - align.startTime) / 560);
      }

      // Smooth cubic ease-out for spin-to-deck alignment
      const easeOut = 1 - Math.pow(1 - alignT, 3);
      const speedMult = reducedMotion
        ? 0
        : align.active
          ? 7.5
          : hoveredIdxRef.current !== null
            ? 0.14
            : 1;
      baseAngle += dt * 0.22 * speedMult;

      const t = now / 1000;
      const fanStep = Math.min(dims.w * 0.15, 96);

      SERVICES.forEach((service, idx) => {
        const el = cardRefs.current[service.id];
        if (!el) return;

        // Even 90-degree spacing on a unified orbit guarantees zero card-to-card overlap
        const angle = baseAngle + idx * (Math.PI / 2);
        const orbitX = Math.cos(angle) * safeRx;
        const orbitY = Math.sin(angle) * safeRy;
        const bob = reducedMotion || align.active ? 0 : Math.sin(t * 1.35 + idx * 1.6) * 5;

        // Target fanned deck alignment coordinates relative to center
        const relSlot = (idx - align.targetIdx + 1 + SERVICES.length) % SERVICES.length;
        const deckOffsetIndex = relSlot - 1; // -1, 0 (center), +1, +2
        const deckX = deckOffsetIndex * fanStep;
        const deckY = deckOffsetIndex === 0 ? -12 : Math.abs(deckOffsetIndex) * 8;
        const deckRot = deckOffsetIndex * 6;

        const x = orbitX * (1 - easeOut) + deckX * easeOut;
        const y = (orbitY + bob) * (1 - easeOut) + deckY * easeOut;
        const rot = easeOut * deckRot;

        const depthNorm = Math.sin(angle); // -1 (back) to +1 (front)
        const baseScale = 0.88 + (depthNorm + 1) * 0.08;
        const isHovered = hoveredIdxRef.current === idx;
        const alignScale = deckOffsetIndex === 0 ? 1.12 : 0.94;
        const scale = align.active
          ? baseScale * (1 - easeOut) + alignScale * easeOut
          : isHovered
            ? Math.max(1.06, baseScale * 1.09)
            : baseScale;

        const zIndex = align.active
          ? deckOffsetIndex === 0
            ? 50
            : 35 - Math.abs(deckOffsetIndex)
          : isHovered
            ? 60
            : depthNorm >= 0
              ? 30 + idx
              : 10 + idx;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = align.active ? '1' : (isHovered ? 1 : 0.86 + (depthNorm + 1) * 0.07).toFixed(3);
        el.style.zIndex = String(zIndex);
      });

      ORBIT_NODES.forEach((node, idx) => {
        const el = nodeRefs.current[node.id];
        if (!el) return;
        const angle = baseAngle + node.offset;
        const x = Math.cos(angle) * (safeRx * 1.03);
        const y = Math.sin(angle) * (safeRy * 1.03);
        const depthNorm = Math.sin(angle);
        const s = (0.8 + (depthNorm + 1) * 0.16) * (1 - easeOut);
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${s.toFixed(3)})`;
        el.style.opacity = String(1 - easeOut);
        el.style.zIndex = String(depthNorm >= 0 ? 25 + idx : 8 + idx);
      });

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [dims.w, mouseRef, reducedMotion, safeRx, safeRy]);

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.94 }}
      animate={introDone ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      style={{ perspective: 1200 }}
      className="relative w-full h-[430px] sm:h-[520px] lg:h-[590px] flex items-center justify-center select-none"
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            'radial-gradient(circle, rgba(143,0,27,0.18) 0%, rgba(216,208,184,0.22) 48%, transparent 74%)',
        }}
      />

      {/* In-place Doctor Strange Sacred Geometry Ring Flare During Deck Alignment */}
      {isAligning && (
        <motion.svg
          viewBox="0 0 420 420"
          initial={{ scale: 0.45, rotate: 0, opacity: 0 }}
          animate={{ scale: 1.25, rotate: 220, opacity: [0, 0.95, 0.2] }}
          transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[480px] sm:h-[480px] z-10"
          aria-hidden="true"
        >
          <circle
            cx="210"
            cy="210"
            r="192"
            fill="none"
            stroke="#8F001B"
            strokeWidth="2"
            strokeDasharray="10 6"
          />
          <circle cx="210" cy="210" r="168" fill="none" stroke="#D8C96A" strokeWidth="1.8" />
          <rect
            x="92"
            y="92"
            width="236"
            height="236"
            fill="none"
            stroke="#8F001B"
            strokeWidth="1.6"
          />
          <rect
            x="92"
            y="92"
            width="236"
            height="236"
            fill="none"
            stroke="#D8C96A"
            strokeWidth="1.5"
            transform="rotate(45 210 210)"
          />
        </motion.svg>
      )}

      {/* Parallax 3D Stage */}
      <div
        ref={stageRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative w-full h-full flex items-center justify-center"
      >
        {/* Spacious Orbital Ring Guides matching the actual ellipse */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="serviceOrbitGradMain" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#8F001B" stopOpacity="0.42" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#8F001B" stopOpacity="0.16" />
            </linearGradient>
          </defs>

          <ellipse
            cx="50%"
            cy="50%"
            rx={safeRx}
            ry={safeRy}
            fill="none"
            stroke="url(#serviceOrbitGradMain)"
            strokeWidth="1.25"
            className="transition-opacity duration-300"
            style={{ opacity: isAligning ? 0.15 : 1 }}
          />
          <ellipse
            cx="50%"
            cy="50%"
            rx={safeRx * 1.1}
            ry={safeRy * 1.1}
            fill="none"
            stroke="rgba(143, 0, 27, 0.14)"
            strokeWidth="1"
            strokeDasharray="4 8"
            className="transition-opacity duration-300"
            style={{ opacity: isAligning ? 0.1 : 1 }}
          />
        </svg>

        {/* Central Clickable 3D CINQCLUB Logo Block */}
        <motion.button
          type="button"
          onClick={() => triggerAlignToDeck(0, false)}
          onMouseEnter={() => setLogoHovered(true)}
          onMouseLeave={() => setLogoHovered(false)}
          animate={
            isAligning
              ? { scale: 0.72, opacity: 0.15 }
              : reducedMotion
                ? {}
                : { y: [0, -5, 0], scale: 1, opacity: 1 }
          }
          transition={
            isAligning
              ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
              : { duration: 5.2, repeat: Infinity, ease: 'easeInOut' }
          }
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{ zIndex: 20 }}
          aria-label="Open CINQCLUB Services Deck"
          className="relative z-20 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#8F001B] focus-visible:outline-offset-4 rounded-[28px]"
        >
          <div
            className="relative w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-[24px] sm:rounded-[30px] p-3.5 sm:p-4.5 flex items-center justify-center transition-shadow duration-300"
            style={{
              background: 'linear-gradient(145deg, #FFFDF5 0%, #EFE8D0 52%, #DFD1B0 100%)',
              boxShadow: logoHovered
                ? '9px 13px 0px #8F001B, 16px 22px 40px rgba(143, 0, 27, 0.32), inset 0 2px 3px rgba(255,255,255,0.9)'
                : '9px 13px 0px #C8B48E, 14px 20px 34px rgba(95, 10, 24, 0.2), 0 0 42px rgba(143, 0, 27, 0.14), inset 0 2px 3px rgba(255,255,255,0.9)',
              border: '1px solid rgba(255, 255, 255, 0.78)',
              transform: 'rotateY(-8deg) rotateX(6deg)',
            }}
          >
            <img
              src="/images/cinqclub-logo.png"
              alt="CINQCLUB official logo"
              className="relative z-10 w-[86%] h-[86%] object-contain mix-blend-multiply drop-shadow-[0_2px_4px_rgba(143,0,27,0.18)]"
              draggable={false}
            />
          </div>

          <span
            className={`pointer-events-none absolute left-1/2 -translate-x-1/2 -bottom-8 whitespace-nowrap rounded-full bg-[#191919] text-[#F0EBD5] border border-[#8F001B] px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase shadow-md transition-all duration-200 ${
              logoHovered && !isAligning ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-1'
            }`}
          >
            Align Services Deck ↗
          </span>
        </motion.button>

        {/* Orbiting Glossy Burgundy Nodes */}
        {ORBIT_NODES.map((node) => (
          <div
            key={node.id}
            ref={(el) => {
              nodeRefs.current[node.id] = el;
            }}
            className="pointer-events-none absolute top-1/2 left-1/2 -ml-1.5 -mt-1.5 w-3.5 h-3.5 rounded-full"
            style={{
              background: 'radial-gradient(circle at 32% 30%, #D9485F 0%, #8F001B 55%, #4A000D 100%)',
              boxShadow: '0 4px 12px rgba(143, 0, 27, 0.45), inset 0 1px 2px rgba(255,255,255,0.55)',
            }}
          />
        ))}

        {/* Four Spaciously Orbiting Service Cards */}
        {SERVICES.map((service, idx) => {
          const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
          const isHovered = hoveredIdx === idx;
          return (
            <button
              key={service.id}
              type="button"
              ref={(el) => {
                cardRefs.current[service.id] = el;
              }}
              onClick={() => triggerAlignToDeck(idx, true)}
              onMouseEnter={() => {
                hoveredIdxRef.current = idx;
                setHoveredIdx(idx);
              }}
              onMouseLeave={() => {
                hoveredIdxRef.current = null;
                setHoveredIdx(null);
              }}
              onFocus={() => {
                hoveredIdxRef.current = idx;
                setHoveredIdx(idx);
              }}
              onBlur={() => {
                hoveredIdxRef.current = null;
                setHoveredIdx(null);
              }}
              aria-label={`Open ${service.fullTitle} service card`}
              style={{ willChange: 'transform, opacity' }}
              className="absolute top-1/2 left-1/2 -ml-[62px] -mt-[78px] sm:-ml-[70px] sm:-mt-[86px] w-[124px] h-[156px] sm:w-[140px] sm:h-[172px] text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#8F001B] rounded-[20px]"
            >
              <div
                className={`relative w-full h-full rounded-[20px] border p-2.5 sm:p-3 flex flex-col justify-between transition-shadow duration-300 ${
                  palette.bg
                } ${
                  isHovered
                    ? 'shadow-[0_22px_40px_rgba(25,25,25,0.34),0_0_24px_rgba(143,0,27,0.32)] ring-2 ring-[#8F001B]'
                    : 'shadow-[0_14px_28px_rgba(25,25,25,0.22)]'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`rounded-full border px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-[0.08em] ${palette.badge}`}
                  >
                    {service.number}
                  </span>
                  <span
                    className={`inline-flex h-5 w-5 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110 ${palette.arrow}`}
                  >
                    <ArrowUpRight size={11} />
                  </span>
                </div>

                <div
                  className={`my-1.5 h-14 sm:h-16 w-full rounded-[12px] border p-1.5 flex items-center justify-center ${palette.artBg}`}
                >
                  <ServiceCardGraphic
                    id={service.id}
                    accentHex={palette.accentHex}
                    inkHex={palette.inkHex}
                  />
                </div>

                <div>
                  <p className="font-condensed text-[14px] sm:text-[16px] leading-[0.95] uppercase tracking-[0.01em] line-clamp-2">
                    {service.fullTitle}
                  </p>
                  <p className={`mt-1 font-mono text-[8.5px] uppercase tracking-[0.1em] ${palette.sub}`}>
                    {isHovered ? 'Open card →' : `${service.deliverables.length} deliverables`}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Bottom Prompt */}
      <div className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.16em] uppercase text-[#191919]/55 whitespace-nowrap">
        TAP CARD OR LOGO TO ALIGN DECK
      </div>
    </motion.div>
  );
}
