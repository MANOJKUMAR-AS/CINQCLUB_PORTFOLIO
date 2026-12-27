import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import FloatingSymbols from '../components/FloatingSymbols';
import TypedLine from '../components/TypedLine';
import SectionFooter from '../components/SectionFooter';

gsap.registerPlugin(ScrollTrigger);

const STUDIO_PILLARS = [
  { value: '04', label: 'Core capabilities' },
  { value: 'Custom', label: 'Built from scratch' },
  { value: 'Direct', label: 'Studio workflow' },
  { value: 'End-to-end', label: 'Design to launch' },
];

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

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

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
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 sm:mb-5 flex items-center gap-3.5"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 border border-[#191919]/15 bg-[#F0EBD5] p-1">
                <img
                  src="/images/cinqclub-logo.png"
                  alt="CINQCLUB official logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#191919]/70 leading-snug">
                <p className="text-[#8F001B] font-semibold">01 — Creative &amp; Tech Studio</p>
                <p>Many Minds. One Goal.</p>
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

            {/* Copy, typed statement & CTAs */}
            <div className="mt-5 sm:mt-6 space-y-4">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-xl font-display font-medium text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#191919]/82"
              >
                Web development, SEO &amp; marketing, video editing, and visual design —
                crafted under one roof to turn ideas into crisp, modern digital experiences.
              </motion.p>

              <div className="text-[11px] sm:text-xs text-[#191919]/75 min-h-[1.4em]">
                <TypedLine
                  text="while (curious) { design(); build(); ship(); }"
                  speed={26}
                  delay={600}
                  cursorClassName="bg-[#8F001B]"
                />
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#191919] text-[#F0EBD5] px-6 py-2.5 font-mono text-xs tracking-[0.1em] uppercase hover:bg-[#8F001B] transition-all duration-200 active:scale-[0.97] cursor-pointer"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('work')}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#191919]/35 text-[#191919] px-6 py-2.5 font-mono text-xs tracking-[0.1em] uppercase hover:border-[#191919] hover:bg-[#191919]/5 transition-all duration-200 active:scale-[0.97] cursor-pointer"
                >
                  <span>View Work</span>
                  <ArrowDown size={14} />
                </button>
              </motion.div>
            </div>

            {/* Clean minimal capability summary strip (inspired by Stackside/GringX proof cards — honest studio facts only) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 sm:mt-8 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3"
            >
              {STUDIO_PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  className="border border-[#191919]/12 bg-[#F0EBD5]/75 px-3.5 py-2.5 transition-colors duration-200 hover:border-[#8F001B]/45 hover:bg-[#FFFFFF]/55"
                >
                  <p className="font-condensed text-lg sm:text-xl leading-none text-[#191919] uppercase tracking-[0.02em]">
                    {pillar.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#191919]/65">
                    {pillar.label}
                  </p>
                </div>
              ))}
            </motion.div>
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
