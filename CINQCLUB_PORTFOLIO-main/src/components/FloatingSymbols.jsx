import React from 'react';
import { motion } from 'framer-motion';

const SHAPES = [
  { x: '16%', y: '12%', size: 12, speed: 7 },
  { x: '28%', y: '22%', size: 8, speed: 9 },
  { x: '78%', y: '14%', size: 10, speed: 6.5 },
  { x: '12%', y: '35%', size: 16, speed: 8 },
  { x: '68%', y: '31%', size: 9, speed: 7.5 },
  { x: '42%', y: '67%', size: 11, speed: 6 },
  { x: '48%', y: '75%', size: 7, speed: 8.5 },
  { x: '78%', y: '79%', size: 13, speed: 7 },
  { x: '82%', y: '86%', size: 8, speed: 9 },
  { x: '52%', y: '88%', size: 12, speed: 6.5 },
  { x: '14%', y: '92%', size: 9, speed: 8 },
  { x: '24%', y: '74%', size: 14, speed: 7.2 },
];

export default function FloatingSymbols() {
  return (
    <div className="relative w-full h-full overflow-hidden select-none bg-[#8F001B]">
      {/* Subtle vertical grid lines */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240,235,213,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,235,213,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Ambient drifting geometric details */}
      {SHAPES.map((shape, idx) => (
        <motion.span
          key={idx}
          aria-hidden="true"
          className="absolute rounded-full border border-[#F0EBD5]/25 pointer-events-none"
          style={{
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            y: [-10, 14, -10],
            x: [-6, 6, -6],
            opacity: [0.16, 0.34, 0.16],
          }}
          transition={{
            duration: shape.speed,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.25,
          }}
        />
      ))}

      {/* Oversized abstract emblem */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-6">
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.7, opacity: 0, rotate: -12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative flex h-48 w-48 items-center justify-center rounded-full border border-[#F0EBD5]/50 sm:h-64 sm:w-64 lg:h-80 lg:w-80"
        >
          <span className="absolute inset-[12%] rounded-full border border-[#F0EBD5]/35" />
          <span className="h-20 w-20 rotate-45 border border-[#F0EBD5] sm:h-28 sm:w-28 lg:h-36 lg:w-36" />
          <span className="absolute h-3 w-3 rounded-full bg-[#F0EBD5] sm:h-4 sm:w-4" />
        </motion.div>
      </div>
    </div>
  );
}
