import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TOOL_ICONS = [
  {
    id: 'python',
    label: 'Python',
    src: '/images/tools/python.png?v=3',
    neonPrimary: 'rgba(55, 118, 171, 0.92)',
    neonSecondary: 'rgba(255, 212, 59, 0.62)',
  },
  {
    id: 'powerbi',
    label: 'Power BI',
    src: '/images/tools/powerbi.png?v=3',
    neonPrimary: 'rgba(242, 200, 17, 0.9)',
    neonSecondary: 'rgba(245, 158, 11, 0.55)',
  },
  {
    id: 'camera',
    label: 'Camera',
    src: '/images/tools/camera.png?v=3',
    neonPrimary: 'rgba(229, 231, 235, 0.85)',
    neonSecondary: 'rgba(250, 204, 21, 0.42)',
  },
  {
    id: 'canva',
    label: 'Canva',
    src: '/images/tools/canva.png?v=3',
    neonPrimary: 'rgba(0, 196, 204, 0.9)',
    neonSecondary: 'rgba(125, 42, 232, 0.72)',
  },
  {
    id: 'photoshop',
    label: 'Photoshop',
    src: '/images/tools/photoshop.png?v=3',
    neonPrimary: 'rgba(49, 168, 255, 0.92)',
    neonSecondary: 'rgba(49, 168, 255, 0.5)',
  },
  {
    id: 'davinci',
    label: 'DaVinci',
    src: '/images/tools/davinci.png?v=3',
    neonPrimary: 'rgba(56, 189, 248, 0.82)',
    neonSecondary: 'rgba(244, 63, 94, 0.58)',
  },
  {
    id: 'capcut',
    label: 'CapCut',
    src: '/images/tools/capcut.png?v=3',
    neonPrimary: 'rgba(255, 255, 255, 0.9)',
    neonSecondary: 'rgba(255, 255, 255, 0.42)',
  },
  {
    id: 'lightroom',
    label: 'Lightroom',
    src: '/images/tools/lightroom.png?v=3',
    neonPrimary: 'rgba(49, 168, 255, 0.92)',
    neonSecondary: 'rgba(49, 168, 255, 0.5)',
  },
];

const ORBIT_RADIUS_PCT = 37;

export default function FloatingSymbols() {
  const panelRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, active: false });
  const [hoveredTool, setHoveredTool] = useState(null);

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
    setHoveredTool(null);
  };

  return (
    <div
      ref={panelRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full min-h-[290px] sm:min-h-[340px] lg:min-h-full overflow-hidden select-none bg-[#0A0A0A] flex items-center justify-center p-6 sm:p-10 lg:p-10"
      style={{ perspective: '1200px' }}
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-12 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240,235,213,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,235,213,0.4) 1px, transparent 1px)',
          backgroundSize: 'clamp(44px, 4.5vw, 64px) clamp(44px, 4.5vw, 64px)',
        }}
      />

      {/* Ambient radial neon backdrop behind the wheel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle 220px at 50% 50%, rgba(240,235,213,0.08) 0%, rgba(143,0,27,0.14) 48%, transparent 75%)',
        }}
      />

      {/* Pointer-following radial spotlight glare */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: tilt.active ? 1 : 0,
          background: `radial-gradient(circle 280px at ${tilt.mx}% ${tilt.my}%, rgba(240,235,213,0.12) 0%, transparent 70%)`,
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

      {/* Tilting 3D spinning tool orbit stage */}
      <div
        className={`tool-orbit-stage relative flex items-center justify-center w-full max-w-[360px] aspect-square${
          hoveredTool ? ' is-paused' : ''
        }`}
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
          transition: tilt.active
            ? 'transform 0.14s ease-out'
            : 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Concentric orbital guide rings */}
        <div
          aria-hidden="true"
          className="absolute w-[92%] aspect-square rounded-full border border-dashed border-[#F0EBD5]/22 pointer-events-none"
          style={{ transform: 'translateZ(6px)' }}
        />
        <div
          aria-hidden="true"
          className="absolute w-[74%] aspect-square rounded-full border border-[#F0EBD5]/32 pointer-events-none"
          style={{
            transform: 'translateZ(12px)',
            boxShadow: '0 0 18px rgba(240,235,213,0.12), inset 0 0 18px rgba(240,235,213,0.08)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute w-[34%] aspect-square rounded-full border border-[#F0EBD5]/22 pointer-events-none"
          style={{ transform: 'translateZ(16px)' }}
        />

        {/* Rotating ring of 8 tool icons */}
        <motion.div
          role="list"
          aria-label="Tools and software used by CINQCLUB"
          initial={{ scale: 0.86, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-10 pointer-events-none"
          style={{ transform: 'translateZ(42px)' }}
        >
          <div className="tool-orbit-ring relative w-full h-full">
            {TOOL_ICONS.map((tool, index) => {
              const angleRad = ((index * 360) / TOOL_ICONS.length) * (Math.PI / 180);
              const leftPct = 50 + ORBIT_RADIUS_PCT * Math.sin(angleRad);
              const topPct = 50 - ORBIT_RADIUS_PCT * Math.cos(angleRad);
              const isHovered = hoveredTool?.id === tool.id;

              return (
                <div
                  key={tool.id}
                  role="listitem"
                  style={{
                    left: `${leftPct}%`,
                    top: `${topPct}%`,
                  }}
                  className="absolute w-[17.5%] aspect-square -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="tool-orbit-item w-full h-full">
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredTool(tool)}
                      onMouseLeave={() => setHoveredTool(null)}
                      onFocus={() => setHoveredTool(tool)}
                      onBlur={() => setHoveredTool(null)}
                      aria-label={tool.label}
                      style={{
                        '--neon-primary': tool.neonPrimary,
                        '--neon-secondary': tool.neonSecondary,
                      }}
                      className={`pointer-events-auto group relative w-full h-full flex items-center justify-center rounded-[22%] transition-transform duration-200 focus-visible:outline-2 focus-visible:outline-[#F0EBD5] focus-visible:outline-offset-2 cursor-pointer ${
                        isHovered ? 'scale-115 z-20' : 'scale-100'
                      }`}
                    >
                      <img
                        src={tool.src}
                        alt={tool.label}
                        draggable={false}
                        className="tool-neon-logo w-full h-full object-contain"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Center hub badge matching the dark neon stage */}
        <div
          aria-hidden="true"
          style={{
            transform: 'translateZ(30px)',
            boxShadow: '0 0 28px rgba(0,0,0,0.8), 0 0 18px rgba(240,235,213,0.1)',
          }}
          className="relative z-0 flex items-center justify-center w-[30%] aspect-square rounded-full bg-[#121212] border border-[#F0EBD5]/22"
        >
          <div
            className="absolute inset-[7%] rounded-full border-[2.5px] border-[#B8142E]"
            style={{
              boxShadow: '0 0 12px rgba(225,29,72,0.55), inset 0 0 10px rgba(225,29,72,0.28)',
            }}
          />
          <AnimatePresence mode="wait">
            {hoveredTool ? (
              <motion.span
                key={hoveredTool.id}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.16 }}
                style={{ textShadow: '0 0 8px rgba(240,235,213,0.85)' }}
                className="px-1.5 text-center font-mono text-[clamp(7.5px,2.2vw,9.5px)] font-semibold uppercase tracking-[0.06em] text-[#F0EBD5] leading-tight whitespace-nowrap"
              >
                {hoveredTool.label}
              </motion.span>
            ) : (
              <motion.div
                key="default-hub"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.16 }}
                className="flex flex-col items-center justify-center gap-0.5 text-center"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full bg-[#F0EBD5]"
                  style={{ boxShadow: '0 0 8px rgba(255,252,240,0.95), 0 0 16px rgba(240,235,213,0.6)' }}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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
