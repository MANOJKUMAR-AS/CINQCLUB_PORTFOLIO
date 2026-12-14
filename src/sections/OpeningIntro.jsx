import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TypedLine from '../components/TypedLine';

const PILLAR_HEIGHTS = ['66%', '78%', '88%', '95%', '100%'];

export default function OpeningIntro({ onComplete }) {
  const [phase, setPhase] = useState('pillars'); // pillars -> logo -> wipe -> done
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('logo'), 1000);
    const t2 = setTimeout(() => setPhase('wipe'), 3700);
    const t3 = setTimeout(() => {
      setPhase('done');
      onCompleteRef.current?.();
    }, 4300);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="opening-intro"
        className="fixed inset-0 z-[100] bg-grid-cream flex flex-col items-center justify-center overflow-hidden px-6"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35 }}
      >
        {/* Phase 1: Five staggered burgundy pillars rising/dropping like frame 00:00 - 00:01 */}
        {phase === 'pillars' && (
          <div className="absolute inset-x-0 top-0 bottom-0 flex items-end justify-center gap-2 sm:gap-3 px-6 pointer-events-none">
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
                className="w-10 sm:w-14 md:w-16 bg-[#8F001B]"
              />
            ))}
          </div>
        )}

        {/* Phase 2: Logo + Oversized Curly Brackets + Slogan + Typed declaration */}
        {phase !== 'pillars' && (
          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
            <div className="relative flex items-center justify-center gap-4 sm:gap-10">
              {/* Left curly bracket */}
              <motion.span
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono font-normal text-[105px] sm:text-[150px] md:text-[180px] leading-none text-[#8F001B] select-none"
              >
                {'{'}
              </motion.span>

              {/* Original Official CINQCLUB Logo */}
              <motion.div
                initial={{ scale: 0.72, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-36 h-36 sm:w-48 sm:h-48 md:w-56 md:h-56 flex items-center justify-center"
              >
                <img
                  src="/images/cinqclub-logo.png"
                  alt="CINQCLUB official logo"
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Right curly bracket */}
              <motion.span
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono font-normal text-[105px] sm:text-[150px] md:text-[180px] leading-none text-[#8F001B] select-none"
              >
                {'}'}
              </motion.span>
            </div>

            {/* Slogan reveal */}
            <motion.h1
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 font-condensed text-2xl sm:text-4xl md:text-[42px] tracking-[0.03em] uppercase leading-none"
            >
              <span className="text-[#191919]">FIVE MINDS. </span>
              <span className="text-[#8F001B]">ONE EXECUTION.</span>
            </motion.h1>

            {/* Thin burgundy rule */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-4 h-[2px] w-48 sm:w-64 bg-[#8F001B] origin-center"
            />

            {/* Typed code line */}
            <div className="mt-4 text-xs sm:text-sm text-[#191919]/80">
              <TypedLine
                text="const club = new Collective(5);"
                speed={32}
                delay={750}
                triggerOnView={false}
                cursorClassName="bg-[#191919]"
              />
            </div>
          </div>
        )}

        {/* Phase 3: Full-bleed Burgundy Wipe Transition into Hero */}
        {phase === 'wipe' && (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-20 bg-[#8F001B] origin-left"
          />
        )}

        {/* Skip Intro Button */}
        <button
          type="button"
          onClick={() => {
            setPhase('done');
            onComplete();
          }}
          className="fixed bottom-6 right-6 z-30 border border-[#191919]/30 bg-[#F0EBD5]/90 px-3.5 py-1.5 font-mono text-xs text-[#191919] hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
        >
          skip_intro() →
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
