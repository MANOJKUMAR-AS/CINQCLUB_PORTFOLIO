import React, { useState, useRef, useLayoutEffect, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  RotateCcw,
  RotateCw,
  X,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import SectionFooter from '../components/SectionFooter';

// Distinct card finishes strictly using the CINQCLUB palette
export const CARD_PALETTES = [
  {
    bg: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/15',
    sub: 'text-[#191919]/68',
    badge: 'bg-[#191919]/8 text-[#191919] border-[#191919]/15',
    arrow: 'bg-[#8F001B] text-[#F0EBD5]',
    artBg: 'bg-[#D8D0B8]/55 border-[#191919]/12',
    divider: 'bg-[#191919]/15',
    rowBg: 'border-[#191919]/12 hover:bg-[#191919]/6',
    rowActive: 'bg-[#191919]/8 border-[#8F001B]/45',
    accentText: 'text-[#8F001B]',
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
    rowBg: 'border-[#F0EBD5]/12 hover:bg-[#F0EBD5]/7',
    rowActive: 'bg-[#F0EBD5]/10 border-[#D8C96A]/55',
    accentText: 'text-[#D8C96A]',
    accentHex: '#D8C96A',
    inkHex: '#F0EBD5',
  },
  {
    bg: 'bg-[#D8D0B8] text-[#191919] border-[#191919]/18',
    sub: 'text-[#191919]/72',
    badge: 'bg-[#8F001B]/12 text-[#8F001B] border-[#8F001B]/25',
    arrow: 'bg-[#191919] text-[#F0EBD5]',
    artBg: 'bg-[#F0EBD5]/65 border-[#191919]/12',
    divider: 'bg-[#191919]/15',
    rowBg: 'border-[#191919]/14 hover:bg-[#191919]/6',
    rowActive: 'bg-[#F0EBD5]/55 border-[#8F001B]/45',
    accentText: 'text-[#8F001B]',
    accentHex: '#8F001B',
    inkHex: '#191919',
  },
  {
    bg: 'bg-[#7B0314] text-[#F0EBD5] border-[#F0EBD5]/22',
    sub: 'text-[#F0EBD5]/80',
    badge: 'bg-[#F0EBD5]/14 text-[#F0EBD5] border-[#F0EBD5]/25',
    arrow: 'bg-[#D8C96A] text-[#191919]',
    artBg: 'bg-[#8F001B]/80 border-[#F0EBD5]/18',
    divider: 'bg-[#F0EBD5]/22',
    rowBg: 'border-[#F0EBD5]/16 hover:bg-[#F0EBD5]/8',
    rowActive: 'bg-[#F0EBD5]/12 border-[#D8C96A]/65',
    accentText: 'text-[#D8C96A]',
    accentHex: '#D8C96A',
    inkHex: '#F0EBD5',
  },
];

export function ServiceCardGraphic({ id, accentHex, inkHex }) {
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

// Reusable back face displaying full description + interactive deliverable details
function ServiceCardBack({
  service,
  palette,
  isFlipped,
  expandedIdx,
  onToggleDeliverable,
  onFlipBack,
}) {
  const details =
    service.deliverableDetails ||
    service.deliverables.map((title) => ({ title, detail: service.summary }));

  return (
    <div
      className={`service-card-face service-card-back rounded-[26px] border p-5 sm:p-6 flex flex-col shadow-[0_24px_56px_-18px_rgba(25,25,25,0.55)] ${
        palette.bg
      } ${isFlipped ? 'pointer-events-auto' : 'pointer-events-none'}`}
      aria-hidden={!isFlipped}
    >
      {/* Back Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-[0.1em] ${palette.badge}`}
            >
              {service.number}
            </span>
            <span className={`font-mono text-[10px] uppercase tracking-[0.16em] ${palette.sub}`}>
              Overview &amp; details
            </span>
          </div>
          <h3 className="mt-2 font-condensed text-2xl sm:text-[28px] leading-[0.96] uppercase">
            {service.fullTitle}
          </h3>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onFlipBack();
          }}
          aria-label={`Flip ${service.fullTitle} back to front`}
          className={`shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-full shadow-sm transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer ${palette.arrow}`}
        >
          <X size={16} />
        </button>
      </div>

      {/* Full Feature Description */}
      <p className={`mt-2.5 font-mono text-[11px] sm:text-xs leading-relaxed ${palette.sub}`}>
        {service.description || service.summary}
      </p>

      <div className={`my-3 h-px w-full ${palette.divider}`} />

      {/* Interactive Requirements / Deliverables List */}
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className={`font-mono text-[10px] uppercase tracking-[0.14em] font-semibold ${palette.accentText}`}>
          Requirements ({details.length})
        </span>
        <span className={`font-mono text-[9.5px] tracking-[0.06em] ${palette.sub}`}>
          Tap to inspect
        </span>
      </div>

      <div className="service-back-scroll flex-1 min-h-0 overflow-y-auto pr-1 space-y-1.5">
        {details.map((item, i) => {
          const isOpen = expandedIdx === i;
          return (
            <button
              key={item.title}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleDeliverable(i);
              }}
              aria-expanded={isOpen}
              className={`w-full text-left rounded-xl border px-3 py-2 transition-colors duration-200 cursor-pointer ${
                isOpen ? palette.rowActive : palette.rowBg
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 min-w-0">
                  <span className={`font-mono text-[10px] font-semibold shrink-0 ${palette.accentText}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-mono text-[11px] font-medium leading-tight">
                    {item.title}
                  </span>
                </span>
                <ChevronDown
                  size={13}
                  className={`shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : 'rotate-0'
                  } ${palette.sub}`}
                />
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className={`overflow-hidden pt-1.5 font-mono text-[10.5px] leading-relaxed ${palette.sub}`}
                  >
                    {item.detail}
                  </motion.p>
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </div>

      {/* Back Footer */}
      <div className="mt-auto pt-3">
        <div className={`h-px w-full ${palette.divider}`} />
        <div className="mt-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onFlipBack();
            }}
            className="inline-flex items-center gap-1.5 font-semibold hover:opacity-75 transition-opacity cursor-pointer"
          >
            <RotateCcw size={12} /> Flip back
          </button>

          <a
            href={`#services/${encodeURIComponent(service.id)}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
          >
            Full page <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}

// Reusable front face preserving the exact original editorial aesthetic
function ServiceCardFront({
  service,
  palette,
  isCenter,
  isFlipped,
  tilt,
  sweepKey,
  onFlip,
}) {
  return (
    <div
      className={`service-card-face service-card-front rounded-[26px] border p-5 sm:p-6 flex flex-col shadow-[0_24px_56px_-18px_rgba(25,25,25,0.52)] ${
        palette.bg
      } ${isFlipped ? 'pointer-events-none' : 'pointer-events-auto'}`}
      aria-hidden={isFlipped}
    >
      {/* Glare & radial mouse highlight clipped to card corners */}
      <div className="absolute inset-0 overflow-hidden rounded-[25px] pointer-events-none">
        {isCenter && !isFlipped && (
          <div key={sweepKey} className="card-glare-sweep is-sweeping" />
        )}
        <div
          className="absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: isCenter && tilt?.active && !isFlipped ? 1 : 0,
            background: `radial-gradient(circle 220px at ${tilt?.mx ?? 50}% ${tilt?.my ?? 50}%, rgba(255,255,255,0.2) 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Layered Card Content */}
      <div className="relative z-10 flex h-full flex-col">
        {/* Top Art Box */}
        <div
          className={`relative h-[160px] sm:h-[176px] w-full rounded-[16px] border p-4 flex items-center justify-center ${palette.artBg}`}
        >
          <div className="w-full h-full">
            <ServiceCardGraphic
              id={service.id}
              accentHex={palette.accentHex}
              inkHex={palette.inkHex}
            />
          </div>

          {/* Floating Flip / Details Button */}
          <button
            type="button"
            aria-label={`Flip ${service.fullTitle} to view details`}
            onClick={(e) => {
              e.stopPropagation();
              onFlip();
            }}
            className={`absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full shadow-md transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer ${palette.arrow}`}
          >
            <RotateCw size={16} />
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
                onFlip();
              }}
              className="inline-flex items-center gap-1.5 font-semibold underline-offset-4 hover:underline cursor-pointer"
            >
              Details <RotateCw size={12} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Slot mapping for 4-card tactile fanned deck
function getSlotTransform(relativeSlot, isFlipped, isSummoning, idx) {
  if (isSummoning) {
    const angle = (idx * Math.PI) / 2 - 0.6;
    const tx = Math.round(Math.cos(angle) * 210);
    const ty = Math.round(Math.sin(angle) * 145);
    return {
      transform: `translate3d(${tx}px, ${ty}px, -120px) rotateZ(${idx * 90 - 160}deg) rotateY(48deg) scale(0.68)`,
      opacity: 0.45,
      zIndex: 4 - idx,
    };
  }

  if (relativeSlot === 1 && isFlipped) {
    return {
      transform: 'translate3d(0px, -18px, 145px) rotateZ(0deg) rotateY(0deg) scale(1.04)',
      opacity: 1,
      zIndex: 20,
    };
  }

  // relativeSlot: 0 = far left, 1 = active center, 2 = right, 3 = far right
  const slots = {
    0: {
      transform: 'translate3d(calc(var(--fan-x-1) * -1.05), 8px, -10px) rotateZ(-6.5deg) rotateY(7deg) scale(0.94)',
      opacity: isFlipped ? 0.55 : 0.88,
      zIndex: 3,
    },
    1: {
      transform: 'translate3d(0px, -14px, 110px) rotateZ(0deg) rotateY(0deg) scale(1.02)',
      opacity: 1,
      zIndex: 10,
    },
    2: {
      transform: 'translate3d(var(--fan-x-1), 8px, -10px) rotateZ(6.5deg) rotateY(-7deg) scale(0.94)',
      opacity: isFlipped ? 0.55 : 0.9,
      zIndex: 4,
    },
    3: {
      transform: 'translate3d(var(--fan-x-2), 20px, -55px) rotateZ(12deg) rotateY(-11deg) scale(0.86)',
      opacity: isFlipped ? 0.42 : 0.72,
      zIndex: 2,
    },
  };
  return slots[relativeSlot] || slots[1];
}

export default function ServicesSection({
  initialIndex = 0,
  initialFlipped = false,
  onBackHome = null,
}) {
  const safeInitial =
    initialIndex >= 0 && initialIndex < SERVICES.length ? initialIndex : 0;
  const [viewMode, setViewMode] = useState('deck'); // 'deck' | 'index'
  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [flippedDeckId, setFlippedDeckId] = useState(null);
  const [expandedDeckDeliverable, setExpandedDeckDeliverable] = useState(null);
  const [isSummoning, setIsSummoning] = useState(Boolean(onBackHome));
  const [showMandala, setShowMandala] = useState(Boolean(onBackHome));

  useEffect(() => {
    const idx = initialIndex >= 0 && initialIndex < SERVICES.length ? initialIndex : 0;
    setViewMode('deck');
    setActiveIndex(idx);
    setSweepKey((k) => k + 1);

    if (!onBackHome) {
      setFlippedDeckId(initialFlipped ? SERVICES[idx].id : null);
      setExpandedDeckDeliverable(initialFlipped ? 0 : null);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setIsSummoning(false);
      setShowMandala(false);
      setFlippedDeckId(initialFlipped ? SERVICES[idx].id : null);
      setExpandedDeckDeliverable(initialFlipped ? 0 : null);
      return;
    }

    setIsSummoning(true);
    setShowMandala(true);
    setFlippedDeckId(null);
    setExpandedDeckDeliverable(null);

    const alignTimer = window.setTimeout(() => {
      setIsSummoning(false);
    }, 55);

    const flipTimer = initialFlipped
      ? window.setTimeout(() => {
          setFlippedDeckId(SERVICES[idx].id);
          setExpandedDeckDeliverable(0);
        }, 560)
      : null;

    const mandalaTimer = window.setTimeout(() => {
      setShowMandala(false);
    }, 1150);

    return () => {
      window.clearTimeout(alignTimer);
      if (flipTimer) window.clearTimeout(flipTimer);
      window.clearTimeout(mandalaTimer);
    };
  }, [initialIndex, initialFlipped, onBackHome]);

  // Independent flip & expanded-requirement state for Index View (2x2 grid)
  const [indexFlipped, setIndexFlipped] = useState({});
  const [indexExpanded, setIndexExpanded] = useState({});

  const [sweepKey, setSweepKey] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  // Sliding pill measurement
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

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const selectService = (idx, autoFlip = false) => {
    setActiveIndex(idx);
    setSweepKey((k) => k + 1);
    resetTilt();
    if (autoFlip) {
      setFlippedDeckId(SERVICES[idx].id);
      setExpandedDeckDeliverable(0);
    } else {
      setFlippedDeckId(null);
      setExpandedDeckDeliverable(null);
    }
  };

  const toggleDeckFlip = (serviceId) => {
    resetTilt();
    setFlippedDeckId((prev) => {
      const next = prev === serviceId ? null : serviceId;
      setExpandedDeckDeliverable(next ? 0 : null);
      return next;
    });
  };

  const stepService = (dir) => {
    const next = (activeIndex + dir + SERVICES.length) % SERVICES.length;
    selectService(next, false);
  };

  const handleCardMove = (event, isCenter, isFlipped) => {
    if (!isCenter || isFlipped) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    setTilt({
      rx: ((y - rect.height / 2) / (rect.height / 2)) * -9,
      ry: ((x - rect.width / 2) / (rect.width / 2)) * 9,
      mx: (x / rect.width) * 100,
      my: (y / rect.height) * 100,
      active: true,
    });
  };

  const activeService = SERVICES[activeIndex];
  const isActiveFlipped = flippedDeckId === activeService.id;

  return (
    <section
      id="services"
      className={`w-full overflow-x-clip ${onBackHome ? 'min-h-[100svh] flex flex-col' : ''}`}
    >
      <div
        data-nav-theme="burgundy"
        className={`relative w-full bg-grid-burgundy text-[#F0EBD5] border-t border-[#F0EBD5]/15 ${
          onBackHome ? 'flex-1 flex flex-col justify-between' : ''
        }`}
      >
        <div
          className="mx-auto w-full max-w-[1440px] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          {onBackHome && (
            <div className="mb-6">
              <button
                type="button"
                onClick={onBackHome}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F0EBD5]/25 bg-[#7B0314]/80 px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-[#F0EBD5] hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} />
                <span>Back to Home</span>
              </button>
            </div>
          )}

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
                  ? 'Click any card to bring forward · click center card to flip for details'
                  : 'Click any card to flip and explore its requirements'}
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
                {/* 3D Fanned Tactile Flippable Card Stack */}
                <div className="service-deck relative mx-auto my-4 sm:my-6 w-[min(332px,calc(100vw-40px))] sm:w-[360px] h-[465px] sm:h-[490px]">
                  {/* Doctor Strange rotating mandala behind the deck during alignment */}
                  <AnimatePresence>
                    {showMandala && (
                      <motion.svg
                        key="deck-mandala"
                        viewBox="0 0 420 420"
                        initial={{ scale: 0.45, rotate: 0, opacity: 0 }}
                        animate={{ scale: 1.25, rotate: 240, opacity: [0, 0.85, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] sm:w-[540px] sm:h-[540px]"
                        style={{ zIndex: 0 }}
                        aria-hidden="true"
                      >
                        <circle
                          cx="210"
                          cy="210"
                          r="192"
                          fill="none"
                          stroke="#D8C96A"
                          strokeWidth="1.8"
                          strokeDasharray="10 6"
                        />
                        <circle cx="210" cy="210" r="164" fill="none" stroke="#F0EBD5" strokeWidth="1" opacity="0.55" />
                        <rect
                          x="92"
                          y="92"
                          width="236"
                          height="236"
                          fill="none"
                          stroke="#D8C96A"
                          strokeWidth="1.5"
                        />
                        <rect
                          x="92"
                          y="92"
                          width="236"
                          height="236"
                          fill="none"
                          stroke="#F0EBD5"
                          strokeWidth="1.2"
                          opacity="0.7"
                          transform="rotate(45 210 210)"
                        />
                      </motion.svg>
                    )}
                  </AnimatePresence>

                  {SERVICES.map((service, idx) => {
                    const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
                    const relativeSlot = (idx - activeIndex + 1 + SERVICES.length) % SERVICES.length;
                    const isCenter = relativeSlot === 1;
                    const isFlipped = isCenter && flippedDeckId === service.id;
                    const slotStyle = getSlotTransform(relativeSlot, isFlipped, isSummoning, idx);

                    const transformValue =
                      isCenter && !isFlipped && tilt.active
                        ? `translate3d(0px, -16px, 120px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.03)`
                        : slotStyle.transform;

                    return (
                      <div
                        key={service.id}
                        role="button"
                        tabIndex={0}
                        aria-label={`${service.fullTitle} — ${
                          isCenter
                            ? isFlipped
                              ? 'click to flip back'
                              : 'click to flip and view details'
                            : 'click to bring to front'
                        }`}
                        aria-pressed={isCenter ? isFlipped : undefined}
                        onClick={() => {
                          if (isCenter) {
                            toggleDeckFlip(service.id);
                          } else {
                            selectService(idx, false);
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            if (isCenter) toggleDeckFlip(service.id);
                            else selectService(idx, false);
                          } else if (e.key === 'Escape' && isFlipped) {
                            e.preventDefault();
                            setFlippedDeckId(null);
                            setExpandedDeckDeliverable(null);
                          } else if (e.key === 'ArrowRight') {
                            e.preventDefault();
                            stepService(1);
                          } else if (e.key === 'ArrowLeft') {
                            e.preventDefault();
                            stepService(-1);
                          }
                        }}
                        onMouseMove={(e) => handleCardMove(e, isCenter, isFlipped)}
                        onMouseLeave={() => isCenter && resetTilt()}
                        style={{
                          transform: transformValue,
                          opacity: slotStyle.opacity,
                          zIndex: slotStyle.zIndex,
                        }}
                        className={`service-card-3d absolute inset-0 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#F0EBD5] focus-visible:outline-offset-4 rounded-[26px] ${
                          isCenter && tilt.active && !isFlipped ? 'is-interacting' : ''
                        }`}
                      >
                        <div className={`service-card-flipper${isFlipped ? ' is-flipped' : ''}`}>
                          <ServiceCardFront
                            service={service}
                            palette={palette}
                            isCenter={isCenter}
                            isFlipped={isFlipped}
                            tilt={tilt}
                            sweepKey={sweepKey}
                            onFlip={() => {
                              if (isCenter) toggleDeckFlip(service.id);
                              else selectService(idx, true);
                            }}
                          />
                          <ServiceCardBack
                            service={service}
                            palette={palette}
                            isFlipped={isFlipped}
                            expandedIdx={expandedDeckDeliverable}
                            onToggleDeliverable={(i) =>
                              setExpandedDeckDeliverable((prev) => (prev === i ? null : i))
                            }
                            onFlipBack={() => {
                              setFlippedDeckId(null);
                              setExpandedDeckDeliverable(null);
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Card-Deck Control Bar */}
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
                          onClick={() => selectService(i, false)}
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
                    <button
                      type="button"
                      onClick={() => toggleDeckFlip(activeService.id)}
                      className="ml-2 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#F0EBD5] text-[#191919] px-4 py-1.5 text-[11px] uppercase tracking-[0.08em] hover:bg-[#D8C96A] transition-colors cursor-pointer"
                    >
                      {isActiveFlipped ? (
                        <>
                          Flip front <RotateCcw size={13} />
                        </>
                      ) : (
                        <>
                          Flip details <RotateCw size={13} />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Flippable 2×2 Grid Index View (all 4 capabilities accessible at once) */
              <motion.div
                key="index-view"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6"
              >
                {SERVICES.map((service, index) => {
                  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
                  const isFlipped = Boolean(indexFlipped[service.id]);
                  const expandedIdx =
                    indexExpanded[service.id] !== undefined ? indexExpanded[service.id] : null;

                  const toggleCard = () => {
                    setIndexFlipped((prev) => {
                      const nextFlipped = !prev[service.id];
                      setIndexExpanded((exp) => ({
                        ...exp,
                        [service.id]: nextFlipped ? 0 : null,
                      }));
                      return { ...prev, [service.id]: nextFlipped };
                    });
                  };

                  return (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: index * 0.05 }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${service.fullTitle} — ${isFlipped ? 'click to flip back' : 'click to flip for details'}`}
                      aria-pressed={isFlipped}
                      onClick={toggleCard}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          toggleCard();
                        } else if (e.key === 'Escape' && isFlipped) {
                          e.preventDefault();
                          setIndexFlipped((prev) => ({ ...prev, [service.id]: false }));
                          setIndexExpanded((exp) => ({ ...exp, [service.id]: null }));
                        }
                      }}
                      style={{ perspective: '1400px' }}
                      className="relative h-[465px] sm:h-[475px] w-full cursor-pointer select-none rounded-[26px] focus-visible:outline-2 focus-visible:outline-[#F0EBD5] focus-visible:outline-offset-4"
                    >
                      <div className={`service-card-flipper${isFlipped ? ' is-flipped' : ''}`}>
                        <ServiceCardFront
                          service={service}
                          palette={palette}
                          isCenter={false}
                          isFlipped={isFlipped}
                          tilt={null}
                          sweepKey={0}
                          onFlip={toggleCard}
                        />
                        <ServiceCardBack
                          service={service}
                          palette={palette}
                          isFlipped={isFlipped}
                          expandedIdx={expandedIdx}
                          onToggleDeliverable={(i) =>
                            setIndexExpanded((exp) => ({
                              ...exp,
                              [service.id]: exp[service.id] === i ? null : i,
                            }))
                          }
                          onFlipBack={() => {
                            setIndexFlipped((prev) => ({ ...prev, [service.id]: false }));
                            setIndexExpanded((exp) => ({ ...exp, [service.id]: null }));
                          }}
                        />
                      </div>
                    </motion.div>
                  );
                })}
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
