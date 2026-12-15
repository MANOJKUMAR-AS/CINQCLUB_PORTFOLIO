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
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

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
      id="hero"
      ref={sectionRef}
      data-nav-theme="cream"
      className="relative min-h-screen w-full bg-grid-cream pt-14 flex flex-col justify-between overflow-hidden"
    >
      {/* Main split layout pairs the studio message with an abstract visual. */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 w-full">
        {/* Left Cream Editorial Composition */}
        <div
          ref={headlineRef}
          className="lg:col-span-8 flex flex-col justify-center px-5 sm:px-10 lg:px-14 xl:px-16 py-12 lg:py-16"
        >
          <div className="select-none">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <h1 className="max-w-4xl font-display text-[clamp(2.75rem,8vw,7rem)] font-bold leading-[0.98] tracking-[-0.02em] text-[#191919]">
                We turn ideas into
                <span className="mt-2 block w-fit bg-[#8F001B] px-3 pb-2 text-[#F0EBD5] sm:px-5 sm:pb-3">
                  digital experiences.
                </span>
              </h1>
            </motion.div>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-[#191919]/80 sm:mt-9 sm:text-lg">
              CINQCLUB is a creative digital studio. We design and build websites, products and visual experiences that help good ideas stand out.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <button
                type="button"
                onClick={scrollToWork}
                className="group inline-flex items-center gap-3 bg-[#191919] px-6 py-3.5 text-xs uppercase tracking-[0.12em] text-[#F0EBD5] transition-colors duration-200 hover:bg-[#8F001B] sm:text-sm"
              >
                Explore our work <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center border border-[#191919]/30 px-6 py-3.5 text-xs uppercase tracking-[0.12em] transition-colors hover:border-[#8F001B] hover:text-[#8F001B] sm:text-sm"
              >
                Start a conversation
              </a>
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
        leftLabel="CINQCLUB — Creative Digital Studio"
        rightLabel="Thoughtful ideas, made real"
        theme="cream"
      />
    </section>
  );
}
