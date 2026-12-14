import React from 'react';
import { motion } from 'framer-motion';
import TypedLine from '../components/TypedLine';

export default function ClosingSection({ onReplayIntro }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-nav-theme="cream"
      className="relative w-full min-h-[75vh] bg-grid-cream text-[#191919] flex flex-col items-center justify-center px-6 py-24 overflow-hidden border-t border-[#191919]/15"
    >
      {/* Top-Left 3 Vertical Burgundy Geometric Bars (matching frames 00:59 - 01:03) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex items-start gap-3 md:gap-4 absolute top-0 left-8 md:left-16 pointer-events-none"
      >
        {[210, 175, 130].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: h }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-3 md:w-4 bg-[#8F001B]"
          />
        ))}
      </div>

      {/* Bottom-Right 3 Vertical Burgundy Geometric Bars (matching frames 00:59 - 01:03) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex items-end gap-3 md:gap-4 absolute bottom-0 right-8 md:right-16 pointer-events-none"
      >
        {[130, 175, 210].map((h, i) => (
          <motion.div
            key={i}
            initial={{ height: 0 }}
            whileInView={{ height: h }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="w-3 md:w-4 bg-[#8F001B]"
          />
        ))}
      </div>

      {/* Center Official Logo + Slogan + Final Commit */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-xl">
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-36 h-36 sm:w-48 sm:h-48"
        >
          <img
            src="/images/cinqclub-logo.png"
            alt="CINQCLUB official logo"
            className="w-full h-full object-contain"
          />
        </motion.div>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-8 font-condensed text-3xl sm:text-5xl tracking-[0.02em] uppercase leading-none"
        >
          <span className="text-[#191919]">FIVE MINDS. </span>
          <span className="text-[#8F001B]">ONE EXECUTION.</span>
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="mt-4 h-[2px] w-48 sm:w-72 bg-[#8F001B] origin-center"
        />

        <div className="mt-5 text-xs sm:text-sm text-[#191919]/80">
          <TypedLine
            text='git commit -m "begin."'
            speed={30}
            delay={400}
            cursorClassName="bg-[#191919]"
          />
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-4 font-mono text-xs">
          <button
            type="button"
            onClick={scrollToTop}
            className="border border-[#191919]/30 px-4 py-2 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
          >
            return_to_top() ↑
          </button>

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="border border-[#8F001B]/40 text-[#8F001B] px-4 py-2 hover:bg-[#8F001B] hover:text-[#F0EBD5] transition-colors cursor-pointer"
            >
              replay_intro() ↻
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}
