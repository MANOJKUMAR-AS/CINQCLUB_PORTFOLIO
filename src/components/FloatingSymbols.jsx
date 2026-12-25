import React from 'react';
import { motion } from 'framer-motion';

export default function FloatingSymbols() {
  return (
    <div className="relative w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-full overflow-hidden select-none bg-[#8F001B] flex items-center justify-center p-8 sm:p-12">
      <div
        className="absolute inset-0 opacity-15"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(240,235,213,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(240,235,213,0.4) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />
      <motion.img
        src="/images/cinqclub-creative-mark.png"
        alt="CINQCLUB creative star mark"
        initial={{ scale: 0.82, opacity: 0, rotate: -18 }}
        animate={{ scale: 1, opacity: 1, rotate: [0, 360] }}
        transition={{
          scale: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
          opacity: { duration: 0.65 },
          rotate: { duration: 18, repeat: Infinity, ease: 'linear' },
        }}
        className="relative z-10 w-[72%] max-w-[420px] aspect-square object-contain"
      />
    </div>
  );
}
