import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import TypedLine from '../components/TypedLine';

export default function ClosingSection({ onReplayIntro }) {
  const [showQr, setShowQr] = useState(false);
  const logoBlockRef = useRef(null);
  const manualOverrideRef = useRef(false);
  const isInView = useInView(logoBlockRef, { amount: 0.45 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isInView) {
      manualOverrideRef.current = false;
      setShowQr(false);
      return;
    }

    if (manualOverrideRef.current) return;

    if (reducedMotion) {
      setShowQr(true);
      return;
    }

    const timer = window.setTimeout(() => {
      if (!manualOverrideRef.current) {
        setShowQr(true);
      }
    }, 450);

    return () => window.clearTimeout(timer);
  }, [isInView, reducedMotion]);

  const handleManualToggle = () => {
    manualOverrideRef.current = true;
    setShowQr((current) => !current);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      data-nav-theme="cream"
      className="relative w-full min-h-[min(65svh,620px)] sm:min-h-[min(75svh,700px)] bg-grid-cream text-[#191919] flex flex-col justify-between overflow-hidden border-t border-[#191919]/15"
    >
      {/* Top-Left Vertical Burgundy Geometric Bars */}
      <div
        aria-hidden="true"
        className="hidden sm:flex items-start gap-3 md:gap-4 absolute top-0 left-6 md:left-14 pointer-events-none"
      >
        {[180, 145, 108].map((h, i) => (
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

      {/* Bottom-Right Vertical Burgundy Geometric Bars */}
      <div
        aria-hidden="true"
        className="hidden sm:flex items-end gap-3 md:gap-4 absolute bottom-12 right-6 md:right-14 pointer-events-none"
      >
        {[108, 145, 180].map((h, i) => (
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

      {/* Center Interactive Logo / QR Code + Slogan */}
      <div
        ref={logoBlockRef}
        className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-20 sm:py-24 text-center max-w-xl mx-auto w-full"
      >
        <motion.button
          type="button"
          onClick={handleManualToggle}
          aria-label={showQr ? 'Show CINQCLUB logo' : 'Show CINQCLUB QR code'}
          aria-pressed={showQr}
          initial={{ scale: 0.85, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-36 w-36 sm:h-44 sm:w-44 lg:h-48 lg:w-48 cursor-pointer focus-visible:outline-offset-4"
          style={{ perspective: '800px' }}
        >
          <motion.span
            animate={{ rotateY: showQr ? 180 : 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 block"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span
              className="absolute inset-0 flex items-center justify-center"
              style={{ backfaceVisibility: 'hidden' }}
            >
              <img
                src="/images/cinqclub-logo.png"
                alt="CINQCLUB official logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span
              className="absolute inset-0 flex items-center justify-center border-2 border-[#191919] bg-[#F0EBD5] p-2.5 shadow-[5px_5px_0px_#8F001B]"
              style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
            >
              <img
                src="/images/cinqclub-qr.png"
                alt="CINQCLUB website QR code"
                className="w-full h-full object-contain mix-blend-multiply"
                draggable={false}
              />
            </span>
          </motion.span>
        </motion.button>

        <button
          type="button"
          onClick={handleManualToggle}
          className="mt-4 font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] text-[#191919]/65 hover:text-[#8F001B] transition-colors cursor-pointer"
        >
          {showQr ? 'show_logo() ⇄' : 'tap_logo_for_qr() ⇄'}
        </button>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-6 font-condensed text-[clamp(2rem,6.5vw,3.5rem)] tracking-[0.02em] uppercase leading-none"
        >
          <span className="text-[#191919] whitespace-nowrap">MANY MINDS. </span>
          <span className="text-[#8F001B] whitespace-nowrap">ONE GOAL.</span>
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="mt-4 h-[2px] w-44 sm:w-72 bg-[#8F001B] origin-center"
        />

        <div className="mt-5 text-xs sm:text-sm text-[#191919]/80">
          <TypedLine
            text='git commit -m "begin."'
            speed={30}
            delay={400}
            cursorClassName="bg-[#191919]"
          />
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4 font-mono text-xs">
          <button
            type="button"
            onClick={scrollToTop}
            className="min-h-[44px] border border-[#191919]/30 px-4 py-2.5 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
          >
            return_to_top() ↑
          </button>

          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="min-h-[44px] border border-[#8F001B]/45 text-[#8F001B] px-4 py-2.5 hover:bg-[#8F001B] hover:text-[#F0EBD5] transition-colors cursor-pointer"
            >
              replay_intro() ↻
            </button>
          )}
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div
        className="relative z-10 w-full border-t border-[#191919]/15 py-3.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-xs text-[#191919]/65 safe-pb"
        style={{
          paddingLeft: 'max(1rem, env(safe-area-inset-left))',
          paddingRight: 'max(1rem, env(safe-area-inset-right))',
        }}
      >
        <span>© {new Date().getFullYear()} CINQCLUB</span>
        <span>many minds · one goal</span>
      </div>
    </footer>
  );
}
