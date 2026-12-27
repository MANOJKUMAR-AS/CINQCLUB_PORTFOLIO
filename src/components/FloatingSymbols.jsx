import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingSymbols() {
  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[320px] lg:min-h-full overflow-hidden select-none bg-[#8F001B] flex items-center justify-center p-6 sm:p-10 lg:p-12">
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-15 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240,235,213,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,235,213,0.45) 1px, transparent 1px)',
          backgroundSize: 'clamp(44px, 4.5vw, 64px) clamp(44px, 4.5vw, 64px)',
        }}
      />

      {/* Editorial corner registration marks */}
      <div aria-hidden="true" className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#F0EBD5]/40" />
      <div aria-hidden="true" className="absolute top-4 right-4 w-5 h-5 border-t border-r border-[#F0EBD5]/40" />
      <div aria-hidden="true" className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#F0EBD5]/40" />
      <div aria-hidden="true" className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#F0EBD5]/40" />

      {/* Top/Bottom subtle poster captions */}
      <div
        aria-hidden="true"
        className="absolute top-4 inset-x-10 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#F0EBD5]/70"
      >
        <span>studio.mark</span>
        <span>01</span>
      </div>

      {/* Concentric framing rings */}
      <div
        aria-hidden="true"
        className="absolute w-[min(74%,360px)] aspect-square rounded-full border border-[#F0EBD5]/25 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute w-[min(86%,420px)] aspect-square rounded-full border border-dashed border-[#F0EBD5]/18 pointer-events-none"
      />

      {/* Crisp transparent vector starburst matching CINQCLUB brand mark */}
      <motion.svg
        viewBox="0 0 260 260"
        role="img"
        aria-label="CINQCLUB creative star mark"
        initial={{ scale: 0.84, opacity: 0, rotate: -18 }}
        animate={{ scale: 1, opacity: 1, rotate: [0, 360] }}
        transition={{
          scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.65 },
          rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
        }}
        className="relative z-10 w-[min(60%,300px)] lg:w-[min(68%,340px)] aspect-square drop-shadow-[0_12px_28px_rgba(25,25,25,0.28)]"
      >
        <g transform="translate(130 130)">
          {Array.from({ length: 8 }).map((_, i) => (
            <rect
              key={i}
              x="-18"
              y="-118"
              width="36"
              height="118"
              fill="#F0EBD5"
              transform={`rotate(${i * 45 + 12})`}
            />
          ))}
          <circle r="48" fill="#191919" />
          <circle r="42" fill="none" stroke="#8F001B" strokeWidth="3" />
          <circle r="10" fill="#F0EBD5" />
        </g>
      </motion.svg>

      <div
        aria-hidden="true"
        className="absolute bottom-4 inset-x-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] uppercase text-[#F0EBD5]/70"
      >
        <span>web · seo · edit · design</span>
        <span>®</span>
      </div>
    </div>
  );
}
