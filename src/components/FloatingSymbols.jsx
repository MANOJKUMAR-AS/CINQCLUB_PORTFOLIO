import React from 'react';
import { motion } from 'framer-motion';

const SYMBOLS = [
  { text: '!=', x: '16%', y: '10%', size: 'text-2xl', speed: 7 },
  { text: '&&', x: '28%', y: '17%', size: 'text-xl', speed: 9 },
  { text: '</>', x: '78%', y: '14%', size: 'text-xl', speed: 6.5 },
  { text: '{ }', x: '12%', y: '27%', size: 'text-3xl', speed: 8 },
  { text: '++', x: '68%', y: '31%', size: 'text-2xl', speed: 7.5 },
  { text: '=>', x: '42%', y: '67%', size: 'text-2xl', speed: 6 },
  { text: '||', x: '48%', y: '75%', size: 'text-xl', speed: 8.5 },
  { text: '++', x: '78%', y: '79%', size: 'text-xl', speed: 7 },
  { text: '</>', x: '82%', y: '86%', size: 'text-xl', speed: 9 },
  { text: '!=', x: '52%', y: '88%', size: 'text-2xl', speed: 6.5 },
  { text: '&&', x: '14%', y: '92%', size: 'text-xl', speed: 8 },
  { text: '{ }', x: '24%', y: '74%', size: 'text-2xl', speed: 7.2 },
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

      {/* Ambient drifting programming symbols */}
      {SYMBOLS.map((sym, idx) => (
        <motion.span
          key={idx}
          className={`absolute font-mono font-bold text-[#F0EBD5]/20 ${sym.size} pointer-events-none`}
          style={{ left: sym.x, top: sym.y }}
          animate={{
            y: [-10, 14, -10],
            x: [-6, 6, -6],
            opacity: [0.16, 0.34, 0.16],
          }}
          transition={{
            duration: sym.speed,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: idx * 0.25,
          }}
        >
          {sym.text}
        </motion.span>
      ))}

      {/* Oversized central { * } composition from reference video 00:07-00:12 */}
      <div className="relative z-10 flex items-center justify-center w-full h-full px-6">
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-[#F0EBD5] leading-none">
          <motion.span
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: [0, -8, 0], opacity: 1 }}
            transition={{
              opacity: { duration: 0.7 },
              x: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="font-mono font-bold text-[120px] sm:text-[170px] lg:text-[210px] select-none"
          >
            {'{'}
          </motion.span>

          <motion.span
            initial={{ scale: 0, rotate: -90, opacity: 0 }}
            animate={{ scale: 1, rotate: [0, 360], opacity: 1 }}
            transition={{
              scale: { duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
              opacity: { duration: 0.5, delay: 0.25 },
              rotate: { duration: 24, repeat: Infinity, ease: 'linear' },
            }}
            className="font-mono font-bold text-[90px] sm:text-[125px] lg:text-[155px] select-none inline-block pt-4"
          >
            *
          </motion.span>

          <motion.span
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: [0, 8, 0], opacity: 1 }}
            transition={{
              opacity: { duration: 0.7 },
              x: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="font-mono font-bold text-[120px] sm:text-[170px] lg:text-[210px] select-none"
          >
            {'}'}
          </motion.span>
        </div>
      </div>
    </div>
  );
}
