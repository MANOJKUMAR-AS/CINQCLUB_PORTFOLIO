import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../data/services';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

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
  return (
    <section id="services" className="w-full overflow-hidden">
      <BrandMarquee theme="burgundy" />
      <div className="w-full bg-grid-burgundy text-[#F0EBD5] border-t border-current/10">
        <div className="mx-auto flex min-h-[calc(100vh-88px)] max-w-[1440px] flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 lg:px-14">
          <div className="grid grid-cols-1">
            {SERVICES.map((service, index) => {
              return (
                <motion.button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    window.location.hash = `#services/${service.id}`;
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group min-h-28 sm:min-h-32 flex items-center justify-between border-t border-[#F0EBD5]/25 text-left"
                >
                  <div className="flex items-center gap-5 sm:gap-10">
                    <span className="font-mono text-xs sm:text-sm text-[#D8C96A]">{service.number}</span>
                    <span className="block font-condensed text-2xl sm:text-4xl lg:text-5xl leading-none uppercase">
                      {service.fullTitle}
                    </span>
                  </div>
                  <span className="text-3xl sm:text-4xl font-light transition-transform group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
                </motion.button>
              );
            })}
          </div>
        </div>
        <SectionFooter
          leftLabel="03 - services"
          rightLabel="Web, marketing, editing and design"
          theme="cream"
        />
      </div>
    </section>
  );
}
