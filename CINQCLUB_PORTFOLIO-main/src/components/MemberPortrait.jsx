import React from 'react';
import { motion } from 'framer-motion';

export default function MemberPortrait({ pattern = 'checkerboard', compact = false }) {
  // Determine backdrop, pattern color, silhouette color, visor color matching video frames 00:16 - 00:25
  const config = {
    checkerboard: {
      bg: '#D8D0B8',
      silhouette: '#191919',
      visor: '#8F001B',
    },
    arch: {
      bg: '#F0EBD5',
      silhouette: '#191919',
      visor: '#8F001B',
    },
    stripes: {
      bg: '#8F001B',
      silhouette: '#F0EBD5',
      visor: '#191919',
    },
    diamond: {
      bg: '#D8D0B8',
      silhouette: '#191919',
      visor: '#8F001B',
    },
    sunburst: {
      bg: '#191919',
      silhouette: '#F0EBD5',
      visor: '#191919',
    },
  }[pattern] || { bg: '#D8D0B8', silhouette: '#191919', visor: '#8F001B' };

  return (
    <div
      className="relative w-full h-full overflow-hidden select-none"
      style={{ backgroundColor: config.bg }}
    >
      {/* Geometric Background Pattern */}
      {pattern === 'checkerboard' && (
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4">
          {Array.from({ length: 16 }).map((_, idx) => {
            const row = Math.floor(idx / 4);
            const col = idx % 4;
            const isBurgundy = (row + col) % 2 === 0;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.02 }}
                style={{ backgroundColor: isBurgundy ? '#8F001B' : 'transparent' }}
              />
            );
          })}
        </div>
      )}

      {pattern === 'arch' && (
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-1/2 top-[16%] -translate-x-1/2 w-[82%] aspect-[2/1] rounded-t-full bg-[#8F001B]"
        />
      )}

      {pattern === 'stripes' && (
        <div className="absolute inset-0 flex flex-col justify-between py-[6%]">
          {Array.from({ length: 11 }).map((_, idx) => (
            <motion.div
              key={idx}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.03 }}
              className="w-full h-[4.5%] bg-[#191919] origin-left"
            />
          ))}
        </div>
      )}

      {pattern === 'diamond' && (
        <motion.div
          initial={{ scale: 0.6, rotate: 0, opacity: 0 }}
          whileInView={{ scale: 1, rotate: 45, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[66%] aspect-square bg-[#8F001B]"
        />
      )}

      {pattern === 'sunburst' && (
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full"
          initial={{ rotate: -20, opacity: 0 }}
          whileInView={{ rotate: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <g transform="translate(100 100)">
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={i}
                x="-12"
                y="-115"
                width="24"
                height="115"
                fill="#8F001B"
                transform={`rotate(${i * 36})`}
              />
            ))}
          </g>
        </motion.svg>
      )}

      {/* Geometric Member Silhouette + Signature Horizontal Visor */}
      <svg
        viewBox="0 0 200 200"
        className="relative z-10 w-full h-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {/* Shoulders / Torso */}
        <path
          d={
            compact
              ? 'M 32 200 C 32 152, 62 138, 100 138 C 138 138, 168 152, 168 200 Z'
              : 'M 24 200 C 24 148, 58 132, 100 132 C 142 132, 176 148, 176 200 Z'
          }
          fill={config.silhouette}
        />
        {/* Head */}
        <circle cx="100" cy="96" r={compact ? 31 : 34} fill={config.silhouette} />
        {/* Signature Horizontal Visor */}
        <rect
          x={compact ? 81 : 79}
          y={compact ? 91 : 90}
          width={compact ? 38 : 42}
          height={compact ? 9 : 10}
          fill={config.visor}
        />
      </svg>
    </div>
  );
}
