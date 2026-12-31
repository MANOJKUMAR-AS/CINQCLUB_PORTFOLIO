import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ServiceDeckHero from '../components/ServiceDeckHero';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection({ introDone = true, onOpenServices }) {
  const sectionRef = useRef(null);
  const leftColRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.to(leftColRef.current, {
          yPercent: -5,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: 0, y: 0 };
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      data-nav-theme="cream"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[100svh] min-[900px]:min-h-[min(100svh,920px)] w-full bg-[#EDE8D0] text-[#191919] pt-20 md:pt-24 flex flex-col justify-between overflow-x-clip"
    >
      {/* Subtle Architectural Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(25, 25, 25, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(25, 25, 25, 0.05) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      {/* Self-Drawing Thin Burgundy Geometric Lines */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <motion.line
          x1="0"
          y1="136"
          x2="1440"
          y2="136"
          stroke="rgba(143, 0, 27, 0.12)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={introDone ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.0, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M 1080 0 L 1440 0 L 1440 360"
          fill="none"
          stroke="rgba(143, 0, 27, 0.18)"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={introDone ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M 0 740 L 290 900"
          fill="none"
          stroke="rgba(143, 0, 27, 0.16)"
          strokeWidth="1.2"
          initial={{ pathLength: 0 }}
          animate={introDone ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* Main Split Grid: Left Brand Message + Right Studio Deck */}
      <div className="relative z-10 flex-1 mx-auto w-full max-w-[1520px] px-5 sm:px-8 min-[900px]:px-8 lg:px-10 xl:px-14 py-6 sm:py-8 min-[900px]:py-4 lg:py-0 grid grid-cols-1 min-[900px]:grid-cols-12 items-center gap-6 min-[900px]:gap-4 lg:gap-2">
        {/* Left Side — Brand Message */}
        <div ref={leftColRef} className="min-[900px]:col-span-5 flex flex-col justify-center min-[900px]:pr-3 lg:pr-4">
          {/* Small Studio Label */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={introDone ? { opacity: 1, x: 0 } : { opacity: 0, x: -12 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="h-[2px] w-7 bg-[#8F001B]" />
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#8F001B] font-medium">
              CINQ CLUB — CREATIVE STUDIO
            </span>
          </motion.div>

          {/* Main Headline */}
          <h1 className="font-display font-bold uppercase tracking-[-0.015em] leading-[0.98] text-[32px] sm:text-[40px] min-[900px]:text-[38px] lg:text-[44px] xl:text-[52px] text-[#191919]">
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                animate={introDone ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                The world doesn&apos;t
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                animate={introDone ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                transition={{ duration: 0.65, delay: 0.33, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                need more of the same.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                animate={introDone ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                transition={{ duration: 0.68, delay: 0.41, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[#8F001B]"
              >
                It needs something
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ y: '108%', opacity: 0 }}
                animate={introDone ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
                transition={{ duration: 0.68, delay: 0.49, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[#8F001B]"
              >
                worth remembering.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Description */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 font-mono text-xs sm:text-[13px] leading-relaxed text-[#191919]/80 max-w-md border-l-2 border-[#8F001B] pl-3.5"
          >
            We turn ideas into identities, visions into experiences, and creativity into
            something extraordinary.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.74, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="group inline-flex items-center gap-2.5 bg-[#191919] text-[#EDE8D0] border border-[#191919] px-5 sm:px-6 py-3 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-all duration-200 hover:bg-[#8F001B] hover:border-[#8F001B] cursor-pointer"
            >
              <span>EXPLORE OUR WORK</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex items-center gap-2.5 bg-transparent text-[#191919] border border-[#191919]/35 px-5 sm:px-6 py-3 font-mono text-[11px] sm:text-xs tracking-[0.14em] uppercase transition-all duration-200 hover:border-[#8F001B] hover:text-[#8F001B] cursor-pointer"
            >
              <span>LET&apos;S TALK</span>
              <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                ↗
              </span>
            </button>
          </motion.div>
        </div>

        {/* Right Side — Interactive 3D Tactile Studio Card Fan */}
        <div className="min-[900px]:col-span-7 flex items-center justify-center">
          <ServiceDeckHero
            mouseRef={mouseRef}
            introDone={introDone}
            reducedMotion={Boolean(reducedMotion)}
            onOpenServices={onOpenServices}
          />
        </div>
      </div>

      {/* Bottom Studio Bar */}
      <div className="relative z-10 w-full border-t border-[#191919]/15 bg-[#EDE8D0]/90">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3.5 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onOpenServices?.({ serviceIndex: 0, flipped: false })}
            className="font-mono text-[10px] sm:text-xs tracking-[0.16em] uppercase text-[#191919]/75 hover:text-[#8F001B] transition-colors cursor-pointer"
          >
            FIVE MINDS. ONE EXECUTION. — OPEN SERVICES ↗
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('work')}
            className="group inline-flex items-center gap-2 font-mono text-[10px] sm:text-xs tracking-[0.14em] uppercase text-[#8F001B] hover:text-[#191919] transition-colors duration-200 cursor-pointer"
            aria-label="Scroll to selected work"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
          </button>
        </div>
      </div>
    </section>
  );
}
