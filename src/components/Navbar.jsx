import React, { useState, useEffect, useCallback, useRef, useLayoutEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import ScrollProgress from './ScrollProgress';

const NAV_LINKS = [
  { label: 'Home', target: 'home', key: 'home', num: '01' },
  { label: 'Services', target: 'services', key: 'services', num: '02' },
  { label: 'Work', target: 'work', key: 'work', num: '03' },
  { label: 'Contact', target: 'contact', key: 'contact', num: '04' },
  { label: 'Feedback', target: 'feedback', key: 'feedback', num: '05' },
];

// Preserves exact CINQCLUB palette across all 3 section moods
const THEME_CLASSES = {
  cream: {
    pillFrame:
      'bg-[#F0EBD5]/88 text-[#191919] border-[#191919]/15 shadow-[0_14px_34px_-18px_rgba(25,25,25,0.28),inset_0_1px_0_rgba(255,255,255,0.65)]',
    brandText: 'text-[#191919]',
    mutedLink: 'text-[#191919]/65 hover:text-[#191919]',
    capsule: 'bg-[#191919]',
    activeInk: 'text-[#F0EBD5]',
    cta: 'bg-[#8F001B] text-[#F0EBD5] hover:bg-[#191919]',
    logoWrap: 'bg-[#F0EBD5] border-[#191919]/20',
    mobileBar: 'bg-[#F0EBD5]/95 text-[#191919] border-[#191919]/15',
    mobileBg: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/15',
    mobileItem: 'border-[#191919]/12 hover:bg-[#191919] hover:text-[#F0EBD5]',
    mobileActive: 'bg-[#8F001B] text-[#F0EBD5]',
  },
  burgundy: {
    pillFrame:
      'bg-[#7B0314]/86 text-[#F0EBD5] border-[#F0EBD5]/20 shadow-[0_16px_38px_-18px_rgba(25,25,25,0.55),inset_0_1px_0_rgba(240,235,213,0.16)]',
    brandText: 'text-[#F0EBD5]',
    mutedLink: 'text-[#F0EBD5]/72 hover:text-[#F0EBD5]',
    capsule: 'bg-[#F0EBD5]',
    activeInk: 'text-[#8F001B]',
    cta: 'bg-[#F0EBD5] text-[#191919] hover:bg-[#D8C96A]',
    logoWrap: 'bg-[#F0EBD5] border-[#F0EBD5]/30',
    mobileBar: 'bg-[#8F001B]/95 text-[#F0EBD5] border-[#F0EBD5]/20',
    mobileBg: 'bg-[#7B0314] text-[#F0EBD5] border-[#F0EBD5]/20',
    mobileItem: 'border-[#F0EBD5]/15 hover:bg-[#F0EBD5] hover:text-[#8F001B]',
    mobileActive: 'bg-[#F0EBD5] text-[#8F001B]',
  },
  charcoal: {
    pillFrame:
      'bg-[#191919]/88 text-[#F0EBD5] border-[#F0EBD5]/16 shadow-[0_16px_38px_-18px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(240,235,213,0.1)]',
    brandText: 'text-[#F0EBD5]',
    mutedLink: 'text-[#F0EBD5]/68 hover:text-[#F0EBD5]',
    capsule: 'bg-[#F0EBD5]',
    activeInk: 'text-[#191919]',
    cta: 'bg-[#8F001B] text-[#F0EBD5] hover:bg-[#F0EBD5] hover:text-[#191919]',
    logoWrap: 'bg-[#F0EBD5] border-[#F0EBD5]/25',
    mobileBar: 'bg-[#191919]/95 text-[#F0EBD5] border-[#F0EBD5]/15',
    mobileBg: 'bg-[#191919] text-[#F0EBD5] border-[#F0EBD5]/15',
    mobileItem: 'border-[#F0EBD5]/12 hover:bg-[#F0EBD5] hover:text-[#191919]',
    mobileActive: 'bg-[#8F001B] text-[#F0EBD5]',
  },
};

export default function Navbar({
  activeTheme = 'cream',
  visible = true,
  servicesOpen = false,
  onOpenServices = null,
  onNavigateHomeSection = null,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [pillRect, setPillRect] = useState({ left: 0, width: 0, right: 0, ready: false });

  const stageRef = useRef(null);
  const itemRefs = useRef([]);

  const activeIdx = Math.max(
    0,
    NAV_LINKS.findIndex((item) => item.target === activeSection)
  );

  // Measure active link inside floating pill for crisp capsule + clip-path text inversion
  const measurePill = useCallback(() => {
    const stageEl = stageRef.current;
    const targetEl = itemRefs.current[activeIdx];
    if (!stageEl || !targetEl) return;

    const stageW = stageEl.offsetWidth;
    const left = targetEl.offsetLeft;
    const width = targetEl.offsetWidth;
    const right = Math.max(0, stageW - (left + width));

    // Subtle magnetic lean toward hovered neighbor (desktop fine pointer only)
    let magnetOffset = 0;
    if (hoveredIdx !== null && hoveredIdx !== activeIdx) {
      const hoverEl = itemRefs.current[hoveredIdx];
      if (hoverEl) {
        const activeCenter = left + width / 2;
        const hoverCenter = hoverEl.offsetLeft + hoverEl.offsetWidth / 2;
        magnetOffset = Math.max(-7, Math.min(7, (hoverCenter - activeCenter) * 0.08));
      }
    }

    setPillRect({
      left: Math.max(0, left + magnetOffset),
      width,
      right: Math.max(0, right - magnetOffset),
      ready: true,
    });
  }, [activeIdx, hoveredIdx]);

  useLayoutEffect(() => {
    measurePill();
  }, [measurePill, visible]);

  useEffect(() => {
    window.addEventListener('resize', measurePill);
    document.fonts?.ready?.then(measurePill);

    let ro;
    if (typeof ResizeObserver !== 'undefined' && stageRef.current) {
      ro = new ResizeObserver(measurePill);
      ro.observe(stageRef.current);
    }

    return () => {
      window.removeEventListener('resize', measurePill);
      ro?.disconnect();
    };
  }, [measurePill]);

  // Track active section and scrolled elevation
  useEffect(() => {
    if (servicesOpen) {
      setActiveSection('services');
      return;
    }
    const sections = NAV_LINKS.map((item) => item.target);
    let ticking = false;

    const updateActive = () => {
      setScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 150;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = 'feedback';
      }
      setActiveSection(current);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateActive();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [servicesOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const scrollToSection = useCallback(
    (id) => {
      setMobileOpen(false);
      if (id === 'services' && onOpenServices) {
        setActiveSection('services');
        if (!servicesOpen) {
          onOpenServices({ serviceIndex: 0, flipped: false });
        }
        return;
      }
      if (servicesOpen && onNavigateHomeSection) {
        onNavigateHomeSection(id);
        return;
      }
      setActiveSection(id);
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (id === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (window.location.hash && window.location.hash !== `#${id}`) {
        window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`);
      }
    },
    [onOpenServices, onNavigateHomeSection, servicesOpen]
  );

  // Keyboard arrow navigation inside the pill bar (Navigation-Bar-8 inspired)
  const handleNavKeyDown = (event, idx) => {
    let nextIdx = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % NAV_LINKS.length;
    if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + NAV_LINKS.length) % NAV_LINKS.length;
    if (event.key === 'Home') nextIdx = 0;
    if (event.key === 'End') nextIdx = NAV_LINKS.length - 1;
    if (nextIdx !== null) {
      event.preventDefault();
      itemRefs.current[nextIdx]?.focus();
      scrollToSection(NAV_LINKS[nextIdx].target);
    }
  };

  const theme = THEME_CLASSES[activeTheme] || THEME_CLASSES.cream;

  return (
    <>
      <ScrollProgress theme={activeTheme} />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 safe-pt ${
          visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        {/* Desktop / Tablet-Landscape Floating Pill Navigation */}
        <div
          className={`hidden md:flex mx-auto max-w-[1600px] items-center justify-between gap-4 transition-all duration-300 ${
            scrolled ? 'py-2.5' : 'py-3.5'
          }`}
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 3vw, 2.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 3vw, 2.5rem), env(safe-area-inset-right))',
          }}
        >
          {/* Left brand badge */}
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className={`group flex shrink-0 items-center gap-3 rounded-full border pl-2 pr-5 py-2 backdrop-blur-xl transition-all duration-300 cursor-pointer ${theme.pillFrame}`}
            aria-label="CINQCLUB Home"
          >
            <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border p-1.5 transition-transform duration-300 group-hover:rotate-6 ${theme.logoWrap}`}>
              <img
                src="/images/cinqclub-logo.png"
                alt="CINQCLUB official logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className={`font-condensed text-xl lg:text-[22px] tracking-[0.04em] uppercase leading-none whitespace-nowrap ${theme.brandText}`}>
              CINQCLUB
            </span>
          </button>

          {/* Center Floating Magnetic Pill with clip-path text inversion */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredIdx(null)}
            className={`relative inline-flex items-center rounded-full border p-2 backdrop-blur-xl transition-all duration-300 ${theme.pillFrame}`}
          >
            <div ref={stageRef} className="relative inline-flex items-center">
              {/* Sliding spring pill capsule */}
              {pillRect.ready && (
                <motion.span
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    x: pillRect.left,
                    width: pillRect.width,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 430,
                    damping: 33,
                    mass: 0.7,
                  }}
                  className={`absolute top-0 bottom-0 left-0 rounded-full pointer-events-none ${theme.capsule}`}
                />
              )}

              {/* Base muted link layer */}
              <ul className="relative flex items-center gap-1 lg:gap-1.5 font-mono text-xs lg:text-[13.5px] tracking-[0.04em]">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.key} className="flex">
                    <button
                      ref={(el) => {
                        itemRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => scrollToSection(item.target)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onKeyDown={(e) => handleNavKeyDown(e, idx)}
                      aria-current={activeSection === item.target ? 'location' : undefined}
                      className={`relative z-10 inline-flex min-h-[42px] items-center rounded-full px-4 lg:px-5 whitespace-nowrap transition-colors duration-200 cursor-pointer ${theme.mutedLink}`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Inverted high-contrast text layer clipped cleanly to the moving pill */}
              {pillRect.ready && (
                <motion.ul
                  aria-hidden="true"
                  initial={false}
                  animate={{
                    clipPath: `inset(0 ${pillRect.right}px 0 ${pillRect.left}px round 999px)`,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 430,
                    damping: 33,
                    mass: 0.7,
                  }}
                  className={`pointer-events-none absolute inset-0 z-20 flex items-center gap-1 lg:gap-1.5 font-mono text-xs lg:text-[13.5px] tracking-[0.04em] ${theme.activeInk}`}
                >
                  {NAV_LINKS.map((item) => (
                    <li key={item.key} className="flex">
                      <span className="inline-flex min-h-[42px] items-center px-4 lg:px-5 whitespace-nowrap">
                        {item.label}
                      </span>
                    </li>
                  ))}
                </motion.ul>
              )}
            </div>
          </nav>

          {/* Right compact studio CTA */}
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className={`hidden md:inline-flex shrink-0 min-h-[44px] lg:min-h-[48px] items-center gap-2 lg:gap-2.5 rounded-full px-4 lg:px-6 py-2 lg:py-2.5 font-mono text-[11px] lg:text-[13px] uppercase tracking-[0.08em] lg:tracking-[0.1em] transition-all duration-200 active:scale-[0.97] cursor-pointer whitespace-nowrap ${theme.cta}`}
          >
            <span>Start Project</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Mobile Header (<768px) */}
        <div
          className={`md:hidden border-b backdrop-blur-xl transition-all duration-300 ${theme.mobileBar}`}
        >
          <div
            className="flex h-16 items-center justify-between gap-3"
            style={{
              paddingLeft: 'max(1rem, env(safe-area-inset-left))',
              paddingRight: 'max(1rem, env(safe-area-inset-right))',
            }}
          >
            <button
              type="button"
              onClick={() => scrollToSection('home')}
              className="flex min-h-[44px] items-center gap-3 cursor-pointer"
              aria-label="CINQCLUB Home"
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border p-1 ${theme.logoWrap}`}>
                <img
                  src="/images/cinqclub-logo.png"
                  alt="CINQCLUB official logo"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-condensed text-xl tracking-[0.04em] uppercase leading-none">
                CINQCLUB
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 -mr-1.5 items-center justify-center rounded-full cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>

          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className={`overflow-hidden border-t ${theme.mobileBg}`}
              >
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col font-mono text-sm safe-pb"
                  style={{
                    paddingLeft: 'max(1rem, env(safe-area-inset-left))',
                    paddingRight: 'max(1rem, env(safe-area-inset-right))',
                  }}
                >
                  {NAV_LINKS.map((item) => {
                    const isActive = activeSection === item.target;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => scrollToSection(item.target)}
                        aria-current={isActive ? 'location' : undefined}
                        className={`flex min-h-[52px] items-center justify-between border-b px-3 text-left transition-colors cursor-pointer ${
                          isActive ? theme.mobileActive : theme.mobileItem
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[11px] opacity-65">{item.num}</span>
                          <span className="uppercase tracking-[0.08em]">{item.label}</span>
                        </span>
                        <ArrowUpRight size={16} className="opacity-75" />
                      </button>
                    );
                  })}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Backdrop overlay when mobile menu is open */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[#191919]/50 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>
    </>
  );
}
