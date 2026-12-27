import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TypedLine from '../components/TypedLine';

const PILLAR_HEIGHTS = ['64%', '76%', '86%', '94%', '100%'];

export default function OpeningIntro({ onComplete }) {
  const [phase, setPhase] = useState('pillars'); // pillars -> logo -> wipe -> done
  const completedRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finishIntro = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    setPhase('done');
    onCompleteRef.current?.();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      finishIntro();
      return;
    }

    const t1 = setTimeout(() => setPhase('logo'), 950);
    const t2 = setTimeout(() => setPhase('wipe'), 3550);
    const t3 = setTimeout(() => finishIntro(), 4150);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [finishIntro]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        finishIntro();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishIntro]);

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          key="opening-intro"
          role="presentation"
          className="fixed inset-0 z-[100] h-[100dvh] w-full bg-grid-cream flex flex-col items-center justify-center overflow-hidden px-4 sm:px-6 safe-pt safe-pb"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {/* Phase 1: Staggered burgundy pillars */}
          {phase === 'pillars' && (
            <div className="absolute inset-x-0 top-0 bottom-0 flex items-end justify-center gap-1.5 sm:gap-3 px-4 pointer-events-none">
              {PILLAR_HEIGHTS.map((height, idx) => (
                <motion.div
                  key={idx}
                  initial={{ height: 0 }}
                  animate={{ height }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="w-[clamp(2rem,11vw,4.25rem)] bg-[#8F001B]"
                />
              ))}
            </div>
          )}

          {/* Phase 2: Logo + Curly Brackets + Slogan + Typed declaration */}
          {phase !== 'pillars' && (
            <div className="relative z-10 flex flex-col items-center text-center max-w-2xl w-full">
              <div className="relative flex items-center justify-center gap-[clamp(0.5rem,3vw,2.5rem)]">
                <motion.span
                  initial={{ x: 40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="font-mono font-normal text-[clamp(4.5rem,20vw,11rem)] leading-none text-[#8F001B] select-none"
                >
                  {'{'}
                </motion.span>

                <motion.div
                  initial={{ scale: 0.72, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="w-[clamp(7rem,30vw,14rem)] h-[clamp(7rem,30vw,14rem)] flex items-center justify-center shrink-0"
                >
                  <img
                    src="/images/cinqclub-logo.png"
                    alt="CINQCLUB official logo"
                    className="w-full h-full object-contain"
                  />
                </motion.div>

                <motion.span
                  initial={{ x: -40, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                  aria-hidden="true"
                  className="font-mono font-normal text-[clamp(4.5rem,20vw,11rem)] leading-none text-[#8F001B] select-none"
                >
                  {'}'}
                </motion.span>
              </div>

              <motion.p
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 sm:mt-7 font-condensed text-[clamp(1.5rem,6.5vw,2.75rem)] tracking-[0.03em] uppercase leading-none"
              >
                <span className="text-[#191919] whitespace-nowrap">MANY MINDS. </span>
                <span className="text-[#8F001B] whitespace-nowrap">ONE GOAL.</span>
              </motion.p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.5, delay: 0.65 }}
                className="mt-4 h-[2px] w-40 sm:w-64 bg-[#8F001B] origin-center"
              />

              <div className="mt-4 text-xs sm:text-sm text-[#191919]/80 min-h-[1.5em]">
                <TypedLine
                  text='cinqclub.init("many minds, one goal");'
                  speed={28}
                  delay={700}
                  triggerOnView={false}
                  cursorClassName="bg-[#191919]"
                />
              </div>
            </div>
          )}

          {/* Phase 3: Full-bleed Burgundy Wipe Transition */}
          {phase === 'wipe' && (
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.52, ease: [0.77, 0, 0.175, 1] }}
              className="fixed inset-0 z-20 bg-[#8F001B] origin-left"
            />
          )}

          {/* Skip Intro Button */}
          <button
            type="button"
            onClick={finishIntro}
            className="fixed z-30 min-h-[44px] border border-[#191919]/30 bg-[#F0EBD5]/95 px-4 py-2 font-mono text-xs text-[#191919] hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
            style={{
              bottom: 'max(1.25rem, env(safe-area-inset-bottom))',
              right: 'max(1.25rem, env(safe-area-inset-right))',
            }}
          >
            skip_intro() →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
