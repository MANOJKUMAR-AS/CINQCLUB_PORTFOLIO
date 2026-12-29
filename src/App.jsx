import React, { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import BrandMarquee from './components/BrandMarquee';
import OpeningIntro from './sections/OpeningIntro';
import HeroSection from './sections/HeroSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import FeedbackSection from './sections/FeedbackSection';
import ContactSection from './sections/ContactSection';
import ClosingSection from './sections/ClosingSection';
import ServiceDetailSection from './sections/ServiceDetailSection';

export default function App() {
  const initialHash = typeof window !== 'undefined' ? window.location.hash : '';
  // Skip blocking intro when landing directly on a deep link (e.g. #services/..., #contact)
  const [introDone, setIntroDone] = useState(
    () => Boolean(initialHash && initialHash !== '#home')
  );
  const [introKey, setIntroKey] = useState(0);
  const [navTheme, setNavTheme] = useState('cream');
  const [route, setRoute] = useState(initialHash);
  const [prefillSubject, setPrefillSubject] = useState('');
  const [servicesView, setServicesView] = useState(() => ({
    open: initialHash === '#services',
    index: 0,
    flipped: false,
  }));
  const pendingScrollIdRef = useRef(null);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  const handlePrefillConsumed = useCallback(() => {
    setPrefillSubject('');
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash;
      setRoute(nextHash);
      if (nextHash === '#services') {
        setServicesView((prev) => ({ ...prev, open: true }));
        window.scrollTo({ top: 0, behavior: 'auto' });
      } else if (!nextHash.startsWith('#services/')) {
        setServicesView((prev) => ({ ...prev, open: false }));
        if (nextHash) {
          pendingScrollIdRef.current = nextHash.slice(1);
        }
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const serviceRoute = route.startsWith('#services/');
  const serviceId = serviceRoute
    ? decodeURIComponent(route.slice('#services/'.length)).trim()
    : null;

  // Scroll cleanly to target section when returning from Services page or Service detail route
  useEffect(() => {
    if (serviceRoute || servicesView.open) return;
    const targetId = pendingScrollIdRef.current;
    if (!targetId) return;
    pendingScrollIdRef.current = null;

    if (targetId === 'home') {
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [serviceRoute, servicesView.open, route]);

  // Lock body scroll only while Opening Intro is actively playing on main view
  useEffect(() => {
    if (!introDone && !serviceRoute) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introDone, serviceRoute]);

  // Match navbar theme dynamically to whichever section sits behind the header
  useEffect(() => {
    if (serviceRoute) return;
    if (servicesView.open) {
      setNavTheme('burgundy');
      return;
    }
    let ticking = false;

    const updateThemeFromScroll = () => {
      const themedBlocks = document.querySelectorAll('[data-nav-theme]');
      let currentTheme = 'cream';
      const triggerY = 76;

      themedBlocks.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          currentTheme = el.getAttribute('data-nav-theme') || 'cream';
        }
      });

      setNavTheme(currentTheme);
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateThemeFromScroll);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateThemeFromScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [introDone, serviceRoute, servicesView.open]);

  const handleOpenServices = useCallback(({ serviceIndex = 0, flipped = false } = {}) => {
    setServicesView({
      open: true,
      index: serviceIndex,
      flipped,
    });
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (window.location.hash !== '#services') {
      window.history.replaceState(null, '', '#services');
    }
    setRoute('#services');
  }, []);

  const handleNavigateHomeSection = useCallback((sectionId = 'home') => {
    setServicesView((prev) => ({ ...prev, open: false }));
    pendingScrollIdRef.current = sectionId;
    const nextHash = sectionId === 'home' ? window.location.pathname : `#${sectionId}`;
    window.history.replaceState(null, '', nextHash);
    setRoute(sectionId === 'home' ? '' : `#${sectionId}`);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setServicesView({ open: false, index: 0, flipped: false });
    setIntroKey((k) => k + 1);
    setIntroDone(false);
  }, []);

  const handleRequestService = useCallback((serviceTitle) => {
    setPrefillSubject(`Inquiry: ${serviceTitle}`);
    setServicesView((prev) => ({ ...prev, open: false }));
    setIntroDone(true);
    pendingScrollIdRef.current = 'contact';
    window.location.hash = '#contact';
  }, []);

  if (serviceRoute) {
    return (
      <ServiceDetailSection
        serviceId={serviceId}
        onRequestService={handleRequestService}
      />
    );
  }

  return (
    <div className="min-h-[100svh] w-full bg-[#F0EBD5] text-[#191919] relative">
      {!introDone && (
        <OpeningIntro key={introKey} onComplete={handleIntroComplete} />
      )}

      <Navbar
        activeTheme={navTheme}
        visible={introDone}
        servicesOpen={servicesView.open}
        onOpenServices={handleOpenServices}
        onNavigateHomeSection={handleNavigateHomeSection}
      />

      {servicesView.open ? (
        <main>
          <ServicesSection
            initialIndex={servicesView.index}
            initialFlipped={servicesView.flipped}
            onBackHome={() => handleNavigateHomeSection('home')}
          />
        </main>
      ) : (
        <>
          <main>
            <HeroSection introDone={introDone} onOpenServices={handleOpenServices} />
            <BrandMarquee />
            <ProjectsSection />
            <BrandMarquee reverse />
            <ContactSection
              prefillSubject={prefillSubject}
              onPrefillConsumed={handlePrefillConsumed}
            />
            <BrandMarquee />
            <FeedbackSection />
          </main>

          <ClosingSection onReplayIntro={handleReplayIntro} />
        </>
      )}
    </div>
  );
}
