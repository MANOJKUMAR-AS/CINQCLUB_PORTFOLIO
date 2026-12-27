import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_LINKS = [
  { label: 'HOME', target: 'home', key: 'home', num: '01' },
  { label: 'SERVICES', target: 'services', key: 'services', num: '02' },
  { label: 'WORK', target: 'work', key: 'work', num: '03' },
  { label: 'FEEDBACK', target: 'feedback', key: 'feedback', num: '04' },
  { label: 'CONTACT', target: 'contact', key: 'contact', num: '05' },
];

const THEME_CLASSES = {
  cream: {
    bar: 'bg-[#F0EBD5]/95 text-[#191919] border-[#191919]/20',
    link: 'text-[#191919]/75 hover:text-[#8F001B]',
    active: 'text-[#8F001B]',
    indicator: 'bg-[#8F001B]',
    mobileBg: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/20',
    mobileItem: 'border-[#191919]/12 hover:bg-[#191919] hover:text-[#F0EBD5]',
    mobileActive: 'bg-[#8F001B] text-[#F0EBD5]',
    logoBorder: 'border-[#191919]/25 bg-[#F0EBD5]',
  },
  burgundy: {
    bar: 'bg-[#8F001B]/95 text-[#F0EBD5] border-[#F0EBD5]/20',
    link: 'text-[#F0EBD5]/80 hover:text-white',
    active: 'text-white',
    indicator: 'bg-[#F0EBD5]',
    mobileBg: 'bg-[#8F001B] text-[#F0EBD5] border-[#F0EBD5]/20',
    mobileItem: 'border-[#F0EBD5]/15 hover:bg-[#F0EBD5] hover:text-[#8F001B]',
    mobileActive: 'bg-[#F0EBD5] text-[#8F001B]',
    logoBorder: 'border-[#F0EBD5]/30 bg-[#F0EBD5]',
  },
  charcoal: {
    bar: 'bg-[#191919]/95 text-[#F0EBD5] border-[#F0EBD5]/15',
    link: 'text-[#F0EBD5]/75 hover:text-white',
    active: 'text-white',
    indicator: 'bg-[#F0EBD5]',
    mobileBg: 'bg-[#191919] text-[#F0EBD5] border-[#F0EBD5]/15',
    mobileItem: 'border-[#F0EBD5]/12 hover:bg-[#F0EBD5] hover:text-[#191919]',
    mobileActive: 'bg-[#8F001B] text-[#F0EBD5]',
    logoBorder: 'border-[#F0EBD5]/25 bg-[#F0EBD5]',
  },
};

export default function Navbar({ activeTheme = 'cream', visible = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => item.target);
    let ticking = false;

    const updateActive = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      // If near the very bottom of the page, highlight Contact
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        current = 'contact';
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
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const scrollToSection = useCallback((id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    if (window.location.hash && window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', id === 'home' ? window.location.pathname : `#${id}`);
    }
  }, []);

  const theme = THEME_CLASSES[activeTheme] || THEME_CLASSES.cream;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-md transition-all duration-300 safe-pt ${
          theme.bar
        } ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
      >
        <div
          className="mx-auto flex h-14 sm:h-16 max-w-[1600px] items-center justify-between gap-4"
          style={{
            paddingLeft: 'max(1rem, env(safe-area-inset-left))',
            paddingRight: 'max(1rem, env(safe-area-inset-right))',
          }}
        >
          <button
            type="button"
            onClick={() => scrollToSection('home')}
            className="group flex shrink-0 items-center gap-2.5 text-left cursor-pointer min-h-[44px] pr-2"
            aria-label="CINQCLUB Home"
          >
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center p-0.5 border transition-transform duration-200 group-hover:scale-105 ${theme.logoBorder}`}>
              <img
                src="/images/cinqclub-logo.png"
                alt="CINQCLUB official logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-condensed text-lg sm:text-xl tracking-[0.04em] uppercase leading-none whitespace-nowrap">
              CINQCLUB<sup className="text-[10px] ml-0.5">®</sup>
            </span>
          </button>

          {/* Desktop & Tablet-Landscape / Mobile-Desktop-Mode Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 lg:gap-9 xl:gap-11 font-mono text-[11px] lg:text-xs tracking-[0.08em]"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.target;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => scrollToSection(item.target)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative py-2.5 whitespace-nowrap cursor-pointer transition-colors duration-200 ${
                    isActive ? theme.active : theme.link
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`absolute left-0 right-0 bottom-1 h-[2px] ${theme.indicator}`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile menu toggle (44x44 touch target) */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center h-11 w-11 -mr-1.5 cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Animated Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className={`md:hidden overflow-hidden border-t ${theme.mobileBg}`}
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
                        <span className="tracking-[0.08em]">{item.label}</span>
                      </span>
                      <ArrowUpRight size={16} className="opacity-75" />
                    </button>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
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
