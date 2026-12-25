import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import FloatingSymbols from '../components/FloatingSymbols';
import TypedLine from '../components/TypedLine';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(headlineRef.current, {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      data-nav-theme="cream"
      className="relative min-h-screen w-full bg-grid-cream pt-14 flex flex-col justify-between overflow-hidden"
    >
      <BrandMarquee theme="cream" />
      {/* Main Split Grid: Left Editorial Headline + Right Burgundy { * } */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Cream Editorial Composition */}
        <div
          ref={headlineRef}
          className="lg:col-span-8 flex flex-col justify-center px-5 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16"
        >
          <motion.div
            initial={{ scale: 0.82, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 w-20 h-20 sm:w-24 sm:h-24"
          >
            <img
              src="/images/cinqclub-logo.png"
              alt="CINQCLUB official logo"
              className="w-full h-full object-contain"
            />
          </motion.div>
          <div className="space-y-1.5 sm:space-y-2.5 select-none">
            {/* Line 1: We turn ideas => */}
            <div className="flex flex-nowrap items-center gap-x-3 sm:gap-x-6 overflow-hidden">
              <motion.h1
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[42px] sm:text-[74px] md:text-[88px] xl:text-[106px] leading-[1.02] tracking-[-0.015em] text-[#191919] whitespace-nowrap"
              >
                CINQCLUB
              </motion.h1>
              <motion.span
                initial={{ x: -28, opacity: 0 }}
                animate={{ x: [0, 8, 0], opacity: 1 }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.35 },
                  x: { duration: 3.5, delay: 0.4, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="font-mono font-bold text-[28px] sm:text-[54px] xl:text-[68px] text-[#8F001B] leading-none shrink-0"
                aria-hidden="true"
              >
                =&gt;
              </motion.span>
            </div>

            {/* Line 2: into digital (   ) */}
            <div className="flex flex-nowrap items-center gap-x-3 sm:gap-x-8 overflow-hidden">
              <motion.span
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="font-display font-bold text-[42px] sm:text-[74px] md:text-[88px] xl:text-[106px] leading-[1.05] tracking-[-0.015em] text-[#191919] inline-block whitespace-nowrap"
              >
                MANY MINDS.
              </motion.span>
              <motion.span
                initial={{ scaleX: 0.5, opacity: 0 }}
                animate={{ scaleX: [1, 1.12, 1], opacity: 1 }}
                transition={{
                  opacity: { duration: 0.5, delay: 0.45 },
                  scaleX: { duration: 4, delay: 0.5, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="font-mono font-semibold text-[28px] sm:text-[60px] xl:text-[72px] text-[#8F001B] tracking-[0.12em] sm:tracking-[0.22em] leading-none inline-block shrink-0"
                aria-hidden="true"
              >
                (&nbsp;&nbsp;)
              </motion.span>
            </div>

            {/* Line 3: [experiences.] ; */}
            <div className="flex flex-nowrap items-center gap-x-3 sm:gap-x-4 pt-1">
              <div className="relative inline-block overflow-hidden">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.65, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 bg-[#8F001B] origin-left"
                />
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
                  className="relative z-10 inline-block px-3 sm:px-5 pt-0.5 pb-2.5 sm:pt-1 sm:pb-3.5 font-display font-bold text-[42px] sm:text-[72px] md:text-[86px] xl:text-[104px] leading-[0.98] tracking-[-0.015em] text-[#F0EBD5] whitespace-nowrap"
                >
                  ONE GOAL.
                </motion.span>
              </div>

              <motion.span
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.6 }}
                className="font-mono font-bold text-[38px] sm:text-[68px] xl:text-[84px] text-[#8F001B] leading-none shrink-0"
                aria-hidden="true"
              >
                ;
              </motion.span>
            </div>
          </div>

          {/* Code line & CTA */}
          <div className="mt-9 sm:mt-12 space-y-5">
            <div className="max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-[#191919]/85">
              <p>
                A student creative and technical club where design, development, analytics
                and visual storytelling come together.
              </p>
            </div>
            <div className="text-xs sm:text-sm md:text-base text-[#191919]/85">
              <TypedLine
                text="while (curious) { design(); build(); ship(); }"
                speed={26}
                delay={650}
                cursorClassName="bg-[#191919]"
              />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.85 }}
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-3 bg-[#191919] text-[#F0EBD5] px-6 py-3.5 font-mono text-xs sm:text-sm tracking-[0.12em] uppercase hover:bg-[#8F001B] transition-colors duration-200 cursor-pointer"
              >
                <span>RUN PROJECT</span>
                <span className="transition-transform duration-200 group-hover:translate-x-1">▸</span>
              </button>
            </motion.div>
          </div>
        </div>

        {/* Right Burgundy Programming Symbols Panel */}
        <div className="lg:col-span-4 min-h-[300px] sm:min-h-[380px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#191919]/15">
          <FloatingSymbols />
        </div>
      </div>

      {/* Section Status Footer */}
      <SectionFooter
        leftLabel="01 — hero.render()"
        rightLabel="cinqclub collective  ·  studio build"
        theme="cream"
      />
    </section>
  );
}
