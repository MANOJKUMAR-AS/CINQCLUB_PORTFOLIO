import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/services';
import SectionFooter from '../components/SectionFooter';

const THEME_CONFIG = {
  burgundy: {
    bg: 'bg-grid-burgundy text-[#F0EBD5]',
    marqueeBg: 'bg-[#F0EBD5] text-[#8F001B]',
    condText: 'text-[#F0EBD5]/75',
    toggleTrack: 'bg-[#191919]',
    toggleKnob: 'bg-[#F0EBD5]',
  },
  cream: {
    bg: 'bg-grid-cream text-[#191919]',
    marqueeBg: 'bg-[#8F001B] text-[#F0EBD5]',
    condText: 'text-[#191919]/75',
    toggleTrack: 'bg-[#8F001B]',
    toggleKnob: 'bg-[#F0EBD5]',
  },
  charcoal: {
    bg: 'bg-grid-charcoal text-[#F0EBD5]',
    marqueeBg: 'bg-[#F0EBD5] text-[#191919]',
    condText: 'text-[#F0EBD5]/75',
    toggleTrack: 'bg-[#8F001B]',
    toggleKnob: 'bg-[#F0EBD5]',
  },
};

function ServiceVisual({ type }) {
  const [activeCell, setActiveCell] = useState(3);
  const [matrixStep, setMatrixStep] = useState(0);

  useEffect(() => {
    if (type === 'grid3x3') {
      const id = setInterval(() => {
        setActiveCell((prev) => (prev + 2) % 9);
      }, 900);
      return () => clearInterval(id);
    }
    if (type === 'matrix') {
      const id = setInterval(() => {
        setMatrixStep((prev) => (prev + 1) % 4);
      }, 850);
      return () => clearInterval(id);
    }
  }, [type]);

  if (type === 'windows') {
    const offsets = [0, 26, 52, 78];
    const colors = ['#D8D0B8', '#F0EBD5', '#D8D0B8', '#191919'];
    return (
      <div className="relative w-full max-w-[420px] h-[270px] sm:h-[320px] mx-auto">
        {offsets.map((offset, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -24, y: -24 }}
            whileInView={{ opacity: 1, x: offset, y: offset * 0.65 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-0 left-0 w-[68%] h-[68%] border border-[#191919]/25"
            style={{ backgroundColor: colors[idx] }}
          >
            <div className="h-5 w-full bg-[#191919]/15 border-b border-[#191919]/20 flex items-center gap-1 px-2">
              <span className="w-1.5 h-1.5 bg-[#8F001B]" />
              <span className="w-1.5 h-1.5 bg-[#191919]/50" />
            </div>
          </motion.div>
        ))}
      </div>
    );
  }

  if (type === 'starburst') {
    return (
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto flex items-center justify-center">
        <motion.svg
          viewBox="0 0 240 240"
          className="w-full h-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        >
          <g transform="translate(120 120)">
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x="-17"
                y="-112"
                width="34"
                height="112"
                fill="#8F001B"
                transform={`rotate(${i * 45})`}
              />
            ))}
          </g>
        </motion.svg>
        <div className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#191919]" />
      </div>
    );
  }

  if (type === 'grid3x3') {
    const tiles = [
      '#D8D0B8', '#F0EBD5', '#D8D0B8',
      '#F0EBD5', '#F0EBD5', '#D8D0B8',
      '#D8D0B8', '#F0EBD5', '#D8D0B8',
    ];
    return (
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 w-64 h-64 sm:w-80 sm:h-80 mx-auto">
        {tiles.map((bg, idx) => (
          <motion.div
            key={idx}
            animate={{
              backgroundColor: idx === activeCell ? '#8F001B' : bg,
              scale: idx === activeCell ? 0.96 : 1,
            }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          />
        ))}
      </div>
    );
  }

  if (type === 'matrix') {
    return (
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto border border-[#191919]/20 bg-[#D8D0B8]/40 p-5 grid grid-cols-4 grid-rows-4 gap-3">
        {Array.from({ length: 16 }).map((_, idx) => {
          const row = Math.floor(idx / 4);
          const col = idx % 4;
          const isActive = (row + col) % 4 === matrixStep;
          return (
            <motion.div
              key={idx}
              animate={{
                backgroundColor: isActive ? '#8F001B' : '#191919',
                scale: isActive ? 1.08 : 0.92,
                opacity: isActive ? 1 : 0.22,
              }}
              transition={{ duration: 0.35 }}
              className="w-full h-full flex items-center justify-center font-mono text-[10px] text-[#F0EBD5]"
            >
              {isActive ? '1' : '0'}
            </motion.div>
          );
        })}
      </div>
    );
  }

  // Concentric rotating sharp squares matching frame 00:34
  const layers = [
    { size: '100%', bg: '#191919', rot: 12 },
    { size: '82%', bg: '#F0EBD5', rot: 26 },
    { size: '64%', bg: '#191919', rot: 40 },
    { size: '46%', bg: '#F0EBD5', rot: 54 },
    { size: '28%', bg: '#8F001B', rot: 68 },
  ];

  return (
    <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto flex items-center justify-center">
      {layers.map((layer, idx) => (
        <motion.div
          key={idx}
          animate={{ rotate: [layer.rot, layer.rot + 360] }}
          transition={{
            duration: 24 + idx * 4,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute border-2 border-[#191919]"
          style={{
            width: layer.size,
            height: layer.size,
            backgroundColor: layer.bg,
          }}
        />
      ))}
    </div>
  );
}

export default function ServicesSection() {
  const [expandedService, setExpandedService] = useState(null);
  const [toggles, setToggles] = useState(() =>
    Object.fromEntries(SERVICES.map((s) => [s.id, true]))
  );

  const toggleBranch = (id) => {
    setToggles((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="services" className="w-full overflow-hidden">
      {/* 1. Diagonal IF / ELSE? Split Intro (Frames 00:27 - 00:28) */}
      <div
        data-nav-theme="burgundy"
        className="relative min-h-[75vh] w-full bg-[#F0EBD5] overflow-hidden flex items-center justify-center"
      >
        {/* Left Burgundy Diagonal Polygon */}
        <motion.div
          initial={{ x: '-20%', opacity: 0 }}
          whileInView={{ x: '0%', opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-[#8F001B]"
          style={{ clipPath: 'polygon(0 0, 56% 0, 42% 100%, 0 100%)' }}
        />

        <div className="relative z-10 w-full max-w-[1440px] px-6 sm:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="text-left md:pl-8"
          >
            <span className="font-condensed text-[96px] sm:text-[140px] lg:text-[180px] leading-none text-[#F0EBD5] select-none">
              IF
            </span>
          </motion.div>

          <motion.div
            initial={{ y: -30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-right md:pr-8"
          >
            <span className="font-condensed text-[96px] sm:text-[140px] lg:text-[180px] leading-none text-[#191919] select-none">
              ELSE?
            </span>
          </motion.div>
        </div>

        {/* Center Comment Tag */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.25 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 bg-[#191919] text-[#F0EBD5] px-5 py-2 font-mono text-xs sm:text-sm tracking-wide"
        >
          // what do you need?
        </motion.div>
      </div>

      {/* 2. Conditional Service Panels */}
      {SERVICES.map((service) => {
        const theme = THEME_CONFIG[service.theme];
        const isOn = toggles[service.id];

        return (
          <div
            key={service.id}
            id={`service-${service.id}`}
            data-nav-theme={service.theme}
            className={`w-full ${theme.bg} border-t border-current/10`}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Conditional Code & Headline */}
                <motion.div
                  initial={{ opacity: 0, x: -28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7"
                >
                  <p className={`font-mono text-sm sm:text-base md:text-lg ${theme.condText}`}>
                    {service.condition}
                  </p>

                  <h3 className="mt-4 font-condensed text-[56px] sm:text-[84px] lg:text-[106px] leading-[0.88] uppercase tracking-[-0.01em]">
                    {service.lines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </h3>

                  {/* Closing brace + interactive boolean toggle */}
                  <div className="mt-8 flex flex-wrap items-center gap-4 font-mono text-sm sm:text-base">
                    <span className="text-xl sm:text-2xl">{'}'}</span>

                    <button
                      type="button"
                      onClick={() => toggleBranch(service.id)}
                      aria-label={`Toggle ${service.fullTitle} details`}
                      className={`relative w-14 h-7 p-1 flex items-center transition-colors cursor-pointer ${theme.toggleTrack}`}
                    >
                      <motion.span
                        animate={{ x: isOn ? 28 : 0 }}
                        transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                        className={`w-5 h-5 ${theme.toggleKnob}`}
                      />
                    </button>

                    <span className="font-bold">{isOn ? 'true' : 'false'}</span>
                  </div>

                  {/* Expanded summary when toggle is true */}
                  {isOn && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className="mt-6 max-w-xl space-y-3"
                    >
                      <p className="font-mono text-xs sm:text-sm opacity-85 leading-relaxed">
                        {service.summary}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((item) => (
                          <span
                            key={item}
                            className="border border-current/25 px-2.5 py-1 font-mono text-[11px]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                {/* Right Geometric Illustration */}
                <div className="lg:col-span-5">
                  <ServiceVisual type={service.visual} />
                </div>
              </div>
            </div>

            {/* Repeated Marquee Strip */}
            <div className={`w-full overflow-hidden py-2.5 ${theme.marqueeBg} border-y border-current/15`}>
              <div className="animate-marquee font-condensed text-sm sm:text-base tracking-[0.08em] uppercase">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <span key={idx} className="mx-3 whitespace-nowrap">
                    × {service.fullTitle}
                  </span>
                ))}
              </div>
            </div>

            <SectionFooter
              leftLabel="03 — services.evaluate()"
              rightLabel={service.condition.replace(' {', '')}
              theme={service.theme}
            />
          </div>
        );
      })}

      {/* 3. Services Return Stack (Frames 00:35 - 00:36) */}
      <div data-nav-theme="cream" className="w-full bg-grid-cream text-[#191919] border-t border-[#191919]/15">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-14 sm:py-20 space-y-3 sm:space-y-4">
          {SERVICES.map((service, idx) => {
            const isBurgundy = idx % 2 === 0;
            const isExpanded = expandedService === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ x: -30, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedService(isExpanded ? null : service.id)}
                  className={`w-full flex items-center justify-between px-6 sm:px-8 py-5 sm:py-6 text-left transition-transform duration-200 hover:translate-x-1 cursor-pointer ${
                    isBurgundy
                      ? 'bg-[#8F001B] text-[#F0EBD5]'
                      : 'bg-[#191919] text-[#F0EBD5]'
                  }`}
                >
                  <span className="font-condensed text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-none">
                    {service.fullTitle}
                  </span>
                  <span
                    className={`font-mono text-2xl sm:text-3xl transition-transform duration-200 ${
                      isExpanded ? 'rotate-90' : ''
                    }`}
                  >
                    →
                  </span>
                </button>

                {isExpanded && (
                  <div className="border-x border-b border-[#191919]/20 bg-[#D8D0B8]/50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs sm:text-sm">
                    <span className="max-w-2xl">{service.summary}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const el = document.getElementById(`service-${service.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="bg-[#191919] text-[#F0EBD5] px-3 py-1.5 text-xs hover:bg-[#8F001B] transition-colors cursor-pointer"
                    >
                      jump_to_branch() ↑
                    </button>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        <SectionFooter
          leftLabel="03 — return services;"
          rightLabel="5 capabilities  ·  click row to inspect"
          theme="cream"
        />
      </div>
    </section>
  );
}
