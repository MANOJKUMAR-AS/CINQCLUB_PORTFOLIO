import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown } from 'lucide-react';
import FloatingSymbols from '../components/FloatingSymbols';
import TypedLine from '../components/TypedLine';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.to(headlineRef.current, {
        yPercent: -5,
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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      data-nav-theme="cream"
      className="relative min-h-[100svh] w-full bg-grid-cream pt-14 sm:pt-16 flex flex-col justify-between overflow-x-clip"
    >
      <BrandMarquee theme="cream" />

      {/* Main Split Grid: Left Editorial Headline + Right Burgundy Brand Mark */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Cream Editorial Composition */}
        <div
          ref={headlineRef}
          className="lg:col-span-8 flex flex-col justify-center py-8 sm:py-10 lg:py-10 xl:py-12"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4.5vw, 4.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4.5vw, 4rem), env(safe-area-inset-right))',
          }}
        >
          <div className="w-full max-w-[1040px] lg:ml-auto xl:mr-auto">
            <div className="mb-4 sm:mb-5 flex items-center gap-4">
              <motion.div
                initial={{ scale: 0.84, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 shrink-0"
              >
                <img
                  src="/images/cinqclub-logo.png"
                  alt="CINQCLUB official logo"
                  className="w-full h-full object-contain"
                />
              </motion.div>
              <div className="border-l border-[#191919]/25 pl-4 font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#191919]/70 leading-relaxed">
                <p className="text-[#8F001B] font-semibold">01 — Studio</p>
                <p>Many Minds. One Goal.</p>
              </div>
            </div>

            <div className="space-y-1 sm:space-y-2 select-none">
              {/* Line 1: CINQCLUB => */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-x-3 sm:gap-x-5 overflow-hidden">
                <motion.h1
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold text-[clamp(2.5rem,7.2vw,5.75rem)] leading-[0.96] tracking-[-0.015em] text-[#191919]"
                >
                  CINQCLUB
                </motion.h1>
                <motion.span
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: [0, 8, 0], opacity: 1 }}
                  transition={{
                    opacity: { duration: 0.5, delay: 0.35 },
                    x: { duration: 3.5, delay: 0.4, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="font-mono font-bold text-[clamp(1.65rem,4.4vw,3.75rem)] text-[#8F001B] leading-none shrink-0"
                  aria-hidden="true"
                >
                  =&gt;
                </motion.span>
              </div>

              {/* Line 2: WE CHANGE SPEECHES */}
              <div className="overflow-hidden">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold text-[clamp(1.9rem,4.8vw,4.4rem)] leading-[1.02] tracking-[-0.015em] text-[#191919] block"
                >
                  WE CHANGE SPEECHES
                </motion.span>
              </div>

              {/* Line 3: [TO SITES] */}
              <div className="flex items-center pt-1">
                <div className="relative inline-block overflow-hidden max-w-full">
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
                    className="relative z-10 inline-block px-3 sm:px-5 pt-1 pb-1.5 sm:pt-1.5 sm:pb-2.5 font-display font-bold text-[clamp(2.3rem,6.8vw,5.4rem)] leading-[0.94] tracking-[-0.015em] text-[#F0EBD5]"
                  >
                    TO SITES
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Description, Code line & CTAs */}
            <div className="mt-5 sm:mt-7 lg:mt-8 space-y-4 sm:space-y-5">
              <p className="max-w-xl font-display font-medium text-base sm:text-lg leading-relaxed text-[#191919]/85 tracking-[0.01em]">
                A creative and technical collective where web development, SEO, editing,
                and visual design come together to turn raw ideas into memorable digital experiences.
              </p>

              <div className="text-xs sm:text-sm text-[#191919]/85 min-h-[1.5em]">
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
                transition={{ duration: 0.45, delay: 0.8 }}
                className="flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-3 bg-[#191919] text-[#F0EBD5] px-6 py-2.5 font-mono text-xs sm:text-sm tracking-[0.12em] uppercase hover:bg-[#8F001B] transition-colors duration-200 cursor-pointer"
                >
                  <span>RUN PROJECT</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">▸</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#191919] text-[#191919] px-6 py-2.5 font-mono text-xs sm:text-sm tracking-[0.12em] uppercase hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors duration-200 cursor-pointer"
                >
                  <span>VIEW SERVICES</span>
                  <ArrowDown size={14} />
                </button>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Burgundy Mark Panel */}
        <div className="lg:col-span-4 min-h-[260px] sm:min-h-[340px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-[#191919]/15">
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
