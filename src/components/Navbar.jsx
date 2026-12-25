import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'HOME', target: 'home', key: 'home' },
  { label: 'ABOUT', target: 'about', key: 'about' },
  { label: 'SERVICES', target: 'services', key: 'services' },
  { label: 'WORK', target: 'work', key: 'work' },
  { label: 'FEEDBACK', target: 'feedback', key: 'feedback' },
  { label: 'CONTACT', target: 'contact', key: 'contact' },
];

const THEME_CLASSES = {
  cream: {
    bar: 'bg-[#F0EBD5]/95 text-[#191919] border-[#191919]/25',
    link: 'text-[#191919]/80 hover:text-[#8F001B]',
    active: 'text-[#8F001B] underline underline-offset-4 decoration-2',
    mobileBg: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/25',
  },
  burgundy: {
    bar: 'bg-[#8F001B]/95 text-[#F0EBD5] border-[#F0EBD5]/25',
    link: 'text-[#F0EBD5]/85 hover:text-white',
    active: 'text-white underline underline-offset-4 decoration-2',
    mobileBg: 'bg-[#8F001B] text-[#F0EBD5] border-[#F0EBD5]/25',
  },
  charcoal: {
    bar: 'bg-[#191919]/95 text-[#F0EBD5] border-[#F0EBD5]/20',
    link: 'text-[#F0EBD5]/80 hover:text-white',
    active: 'text-white underline underline-offset-4 decoration-2',
    mobileBg: 'bg-[#191919] text-[#F0EBD5] border-[#F0EBD5]/20',
  },
};

export default function Navbar({ activeTheme = 'cream', visible = true }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const sections = ['home', 'about', 'services', 'work', 'feedback', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const theme = THEME_CLASSES[activeTheme] || THEME_CLASSES.cream;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-sm transition-all duration-300 ${
        theme.bar
      } ${visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'}`}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => scrollToSection('hero')}
          className="group flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          aria-label="CINQCLUB Home"
        >
          <span className="flex h-7 w-7 items-center justify-center bg-[#F0EBD5] p-0.5 border border-[#191919]/20">
            <img
              src="/images/cinqclub-logo.png"
              alt="CINQCLUB official logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-condensed text-lg sm:text-xl tracking-[0.04em] uppercase leading-none">
            CINQCLUB<sup className="text-[10px] ml-0.5">®</sup>
          </span>
        </button>

        {/* Desktop navigation matching reference video */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-12 font-mono text-xs lg:text-[13px] tracking-wide">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.target;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollToSection(item.target)}
                className={`cursor-pointer transition-colors duration-200 ${
                  isActive ? theme.active : theme.link
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-1.5 cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className={`md:hidden border-t px-6 py-5 ${theme.mobileBg}`}>
          <nav className="flex flex-col gap-4 font-mono text-sm">
            {NAV_LINKS.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => scrollToSection(item.target)}
                className="flex items-center justify-between py-1 text-left cursor-pointer"
              >
                <span>{item.label}</span>
                <span className="opacity-60">→</span>
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
