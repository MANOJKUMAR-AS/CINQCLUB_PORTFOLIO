import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import OpeningIntro from './sections/OpeningIntro';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import FeedbackSection from './sections/FeedbackSection';
import ContactSection from './sections/ContactSection';
import ClosingSection from './sections/ClosingSection';
import ServiceDetailSection from './sections/ServiceDetailSection';

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [introKey, setIntroKey] = useState(0);
  const [navTheme, setNavTheme] = useState('cream');
  const [route, setRoute] = useState(window.location.hash);
  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  useEffect(() => {
    const handleHashChange = () => setRoute(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Lock body scroll briefly while Opening Intro plays, unless skipped/finished
  useEffect(() => {
    if (!introDone) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone]);

  // Dynamically match navbar color theme to whichever section is at the top of viewport
  useEffect(() => {
    const updateThemeFromScroll = () => {
      const themedBlocks = document.querySelectorAll('[data-nav-theme]');
      let currentTheme = 'cream';
      const triggerY = 72;

      themedBlocks.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          currentTheme = el.getAttribute('data-nav-theme') || 'cream';
        }
      });

      setNavTheme(currentTheme);
    };

    window.addEventListener('scroll', updateThemeFromScroll, { passive: true });
    updateThemeFromScroll();
    return () => window.removeEventListener('scroll', updateThemeFromScroll);
  }, [introDone]);

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIntroKey((k) => k + 1);
    setIntroDone(false);
  };

  const serviceRoute = route.startsWith('#services/');
  const serviceId = serviceRoute
    ? decodeURIComponent(route.slice('#services/'.length)).trim()
    : null;

  if (serviceRoute) {
    return <ServiceDetailSection serviceId={serviceId} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#F0EBD5] text-[#191919] relative">
      {!introDone && (
        <OpeningIntro key={introKey} onComplete={handleIntroComplete} />
      )}

      <Navbar activeTheme={navTheme} visible={introDone} />

      <main>
        <HeroSection />
        <ServicesSection />
        <ProjectsSection />
        <FeedbackSection />
        <ContactSection />
      </main>

      <ClosingSection onReplayIntro={handleReplayIntro} />
    </div>
  );
}
