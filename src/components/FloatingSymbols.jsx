import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function FloatingSymbols() {
  const panelRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });

  const handleMouseMove = (event) => {
    if (!panelRef.current) return;
    if (!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches) return;
    const rect = panelRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    setTilt({
      rx: (py - 0.5) * -9,
      ry: (px - 0.5) * 9,
      mx: px * 100,
      my: py * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  };

  return (
    <div
      ref={panelRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[260px] sm:min-h-[320px] lg:min-h-full overflow-hidden select-none bg-[#8F001B] flex items-center justify-center p-6 sm:p-10 lg:p-12"
      style={{ perspective: '1200px' }}
    >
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

      {/* Pointer-following radial spotlight glare */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle 280px at ${tilt.mx}% ${tilt.my}%, rgba(240,235,213,0.16) 0%, transparent 70%)`,
        }}
      />

      {/* Editorial corner registration marks */}
      <div aria-hidden="true" className="absolute top-4 left-4 w-5 h-5 border-t border-l border-[#F0EBD5]/40" />
      <div aria-hidden="true" className="absolute top-4 right-4 w-5 h-5 border-t border-r border-[#F0EBD5]/40" />
      <div aria-hidden="true" className="absolute bottom-4 left-4 w-5 h-5 border-b border-l border-[#F0EBD5]/40" />
      <div aria-hidden="true" className="absolute bottom-4 right-4 w-5 h-5 border-b border-r border-[#F0EBD5]/40" />

      {/* Top poster captions */}
      <div
        aria-hidden="true"
        className="absolute top-4 inset-x-10 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] uppercase text-[#F0EBD5]/70"
      >
        <span>studio.mark</span>
        <span>01</span>
      </div>

      {/* Tilting 3D emblem stage */}
      <div
        className="relative flex items-center justify-center w-full h-full max-w-[380px] max-h-[380px]"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.14s ease-out'
            : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        <div
          aria-hidden="true"
          className="absolute w-[76%] aspect-square rounded-full border border-[#F0EBD5]/25 pointer-events-none"
          style={{ transform: 'translateZ(12px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute w-[92%] aspect-square rounded-full border border-dashed border-[#F0EBD5]/18 pointer-events-none"
          style={{ transform: 'translateZ(6px)' }}
        />

        <motion.svg
          viewBox="0 0 260 260"
          role="img"
          aria-label="CINQCLUB creative star mark"
          initial={{ scale: 0.84, opacity: 0, rotate: -18 }}
          animate={{ scale: 1, opacity: 1, rotate: [0, 360] }}
          transition={{
            scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
            opacity: { duration: 0.65 },
            rotate: { duration: 28, repeat: Infinity, ease: 'linear' },
          }}
          style={{ transform: 'translateZ(42px)' }}
          className="relative z-10 w-[min(62%,280px)] lg:w-[min(70%,320px)] aspect-square drop-shadow-[0_18px_36px_rgba(25,25,25,0.34)]"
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
      </div>

      {/* Bottom poster captions */}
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
