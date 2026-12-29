import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FloatingSymbols from '../components/FloatingSymbols';
import SectionFooter from '../components/SectionFooter';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to(headlineRef.current, {
        yPercent: -4,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      data-nav-theme="cream"
      className="relative min-h-[100svh] w-full bg-grid-cream pt-16 md:pt-20 flex flex-col justify-between overflow-x-clip"
    >
      {/* Main Split Grid: Editorial Headline + Interactive 3D Brand Mark */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full border-t border-[#191919]/10">
        {/* Left Cream Editorial Composition */}
        <div
          ref={headlineRef}
          className="lg:col-span-8 flex flex-col justify-center py-8 sm:py-10 lg:py-8 xl:py-12"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4.5vw, 4.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4.5vw, 4rem), env(safe-area-inset-right))',
          }}
        >
          <div className="w-full max-w-[1000px] lg:ml-auto xl:mr-auto">
            {/* Eyebrow logo mark */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 sm:mb-5 flex items-center"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 border border-[#191919]/15 bg-[#F0EBD5] p-1">
                <img
                  src="/images/cinqclub-logo.png"
                  alt="CINQCLUB official logo"
                  className="w-full h-full object-contain"
                />
              </div>
            </motion.div>

            {/* Headline */}
            <div className="space-y-1 select-none">
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3 sm:gap-x-5 overflow-hidden">
                <motion.h1
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold text-[clamp(2.4rem,6.6vw,5.25rem)] leading-[0.95] tracking-[-0.02em] text-[#191919]"
                >
                  CINQCLUB
                </motion.h1>
                <motion.span
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: [0, 6, 0], opacity: 1 }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.3 },
                    x: { duration: 3.4, delay: 0.45, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="font-mono font-bold text-[clamp(1.6rem,4vw,3.4rem)] text-[#8F001B] leading-none shrink-0"
                  aria-hidden="true"
                >
                  =&gt;
                </motion.span>
              </div>

              <div className="overflow-hidden">
                <motion.span
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.68, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display font-bold text-[clamp(1.85rem,4.4vw,4rem)] leading-[1.02] tracking-[-0.015em] text-[#191919] block"
                >
                  WE CHANGE SPEECHES
                </motion.span>
              </div>

              <div className="flex items-center pt-1">
                <div className="relative inline-block overflow-hidden max-w-full">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 bg-[#8F001B] origin-left"
                  />
                  <motion.span
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 inline-block px-3 sm:px-5 pt-1 pb-1.5 sm:pt-1.5 sm:pb-2 font-display font-bold text-[clamp(2.2rem,6vw,4.9rem)] leading-[0.94] tracking-[-0.015em] text-[#F0EBD5]"
                  >
                    TO SITES
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Description copy */}
            <div className="mt-5 sm:mt-6">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl font-display font-medium text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#191919]/82"
              >
                Web development, SEO &amp; marketing, video editing, and visual design —
                crafted under one roof to turn ideas into crisp, modern digital experiences.
              </motion.p>
            </div>
          </div>
        </div>

        {/* Right Interactive 3D Burgundy Brand Mark Panel */}
        <div className="lg:col-span-4 min-h-[260px] sm:min-h-[320px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#191919]/15">
          <FloatingSymbols />
        </div>
      </div>

      {/* Section Status Footer */}
      <SectionFooter
        leftLabel="01 — studio.overview"
        rightLabel="cinqclub  ·  digital studio"
        theme="cream"
      />
    </section>
  );
}
