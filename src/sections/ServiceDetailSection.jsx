import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import BrandMarquee from '../components/BrandMarquee';
import SectionFooter from '../components/SectionFooter';

export default function ServiceDetailSection({ serviceId, onRequestService }) {
  const serviceIndex = SERVICES.findIndex((item) => item.id === serviceId);
  const service = serviceIndex >= 0 ? SERVICES[serviceIndex] : null;
  const prevService = service ? SERVICES[(serviceIndex - 1 + SERVICES.length) % SERVICES.length] : null;
  const nextService = service ? SERVICES[(serviceIndex + 1) % SERVICES.length] : null;

  // Hook must always run before any conditional return (Rules of Hooks)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [serviceId]);

  const goBack = () => {
    window.location.hash = '#services';
  };

  if (!service) {
    return (
      <main className="min-h-[100svh] bg-grid-burgundy text-[#F0EBD5] flex flex-col justify-between safe-pt">
        <div
          className="mx-auto w-full max-w-[1440px] py-14 sm:py-20"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F0EBD5]/85 hover:text-[#D8C96A] transition-colors cursor-pointer"
          >
            <ArrowLeft size={16} />
            Back to services
          </button>

          <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-[#D8C96A]">
            404 — Route not found
          </p>
          <h1 className="mt-4 font-condensed text-[clamp(2.5rem,8vw,5.5rem)] leading-[0.92] uppercase">
            Service not found
          </h1>
          <p className="mt-4 max-w-lg font-mono text-sm leading-relaxed text-[#F0EBD5]/80">
            That service link doesn&apos;t match an active CINQCLUB capability. Pick one below:
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
            {SERVICES.map((item) => (
              <a
                key={item.id}
                href={`#services/${encodeURIComponent(item.id)}`}
                className="flex min-h-[56px] items-center justify-between border border-[#F0EBD5]/25 bg-[#7B0314] px-5 py-4 hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors"
              >
                <span className="font-condensed text-xl uppercase">{item.fullTitle}</span>
                <ArrowUpRight size={18} />
              </a>
            ))}
          </div>
        </div>
        <SectionFooter leftLabel="services — not found" theme="burgundy" />
      </main>
    );
  }

  return (
    <div className="min-h-[100svh] bg-grid-burgundy text-[#F0EBD5] flex flex-col justify-between overflow-x-clip">
      {/* Persistent Subpage Header */}
      <header className="sticky top-0 z-40 border-b border-[#F0EBD5]/20 bg-[#8F001B]/95 backdrop-blur-md safe-pt">
        <div
          className="mx-auto flex h-14 sm:h-16 max-w-[1440px] items-center justify-between gap-4"
          style={{
            paddingLeft: 'max(1rem, env(safe-area-inset-left))',
            paddingRight: 'max(1rem, env(safe-area-inset-right))',
          }}
        >
          <button
            type="button"
            onClick={goBack}
            className="inline-flex min-h-[44px] items-center gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] text-[#F0EBD5]/85 hover:text-[#D8C96A] transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft size={16} />
            <span>Back to services</span>
          </button>

          <a
            href="#home"
            className="flex items-center gap-2 shrink-0"
            aria-label="CINQCLUB Home"
          >
            <span className="flex h-8 w-8 items-center justify-center bg-[#F0EBD5] p-0.5 border border-[#F0EBD5]/30">
              <img
                src="/images/cinqclub-logo.png"
                alt="CINQCLUB official logo"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="hidden sm:inline font-condensed text-lg tracking-[0.04em] uppercase">
              CINQCLUB
            </span>
          </a>
        </div>
      </header>

      <main className="flex-1">
        <div
          className="mx-auto max-w-[1440px] py-12 sm:py-16 lg:py-20"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="border-t border-[#F0EBD5]/20 pt-7 sm:pt-9"
          >
            <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#D8C96A]">
              {service.number} / Capabilities
            </p>
            <h1 className="mt-5 font-condensed text-[clamp(2.8rem,9vw,6.75rem)] leading-[0.9] uppercase text-[#F0EBD5]">
              {service.fullTitle}
            </h1>
          </motion.div>

          <div className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <motion.div
              key={`${service.id}-list`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-7"
            >
              <p className="max-w-3xl font-mono text-sm sm:text-base lg:text-lg leading-relaxed text-[#F0EBD5]/85">
                {service.summary}
              </p>

              <p className="mt-10 mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#D8C96A]">
                Included deliverables
              </p>
              <div className="border-b border-[#F0EBD5]/20">
                {service.deliverables.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center justify-between gap-4 border-t border-[#F0EBD5]/20 py-4 sm:py-5"
                  >
                    <div className="flex items-center gap-4 sm:gap-7 min-w-0">
                      <span className="font-mono text-xs text-[#D8C96A] shrink-0">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-lg sm:text-2xl tracking-[0.01em] uppercase">
                        {item}
                      </span>
                    </div>
                    <ArrowUpRight size={20} className="text-[#F0EBD5]/55 shrink-0" aria-hidden="true" />
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.aside
              key={`${service.id}-card`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="lg:col-span-5 lg:sticky lg:top-24"
            >
              <div className="border border-[#F0EBD5]/25 bg-[#7B0314] p-6 sm:p-8 shadow-[6px_6px_0px_#F0EBD5] sm:shadow-[10px_10px_0px_#F0EBD5]">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D8C96A]">
                  CINQCLUB Service
                </p>
                <p className="mt-5 font-condensed text-2xl sm:text-3xl lg:text-4xl leading-[1.05] uppercase text-[#F0EBD5]">
                  Built to give your brand a clear, distinctive, and effective digital presence.
                </p>
                <p className="mt-4 font-mono text-xs sm:text-sm leading-relaxed text-[#F0EBD5]/80">
                  Have an idea that needs {service.fullTitle.toLowerCase()}? Start a conversation
                  with the scope pre-filled in our contact form.
                </p>
                <button
                  type="button"
                  onClick={() => onRequestService?.(service.fullTitle)}
                  className="mt-7 w-full inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#F0EBD5] text-[#191919] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                >
                  <span>Request this service</span>
                  <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.aside>
          </div>

          {/* Previous / Next Service Navigation */}
          <nav
            aria-label="Browse other services"
            className="mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-[#F0EBD5]/20 pt-8"
          >
            {prevService && (
              <a
                href={`#services/${encodeURIComponent(prevService.id)}`}
                className="group flex flex-col justify-between border border-[#F0EBD5]/20 bg-[#7B0314]/60 p-5 hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8C96A] group-hover:text-[#8F001B]">
                  <ArrowLeft size={14} /> Previous service
                </span>
                <span className="mt-3 font-condensed text-2xl sm:text-3xl uppercase">
                  {prevService.fullTitle}
                </span>
              </a>
            )}
            {nextService && (
              <a
                href={`#services/${encodeURIComponent(nextService.id)}`}
                className="group flex flex-col justify-between sm:items-end sm:text-right border border-[#F0EBD5]/20 bg-[#7B0314]/60 p-5 hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#D8C96A] group-hover:text-[#8F001B]">
                  Next service <ArrowRight size={14} />
                </span>
                <span className="mt-3 font-condensed text-2xl sm:text-3xl uppercase">
                  {nextService.fullTitle}
                </span>
              </a>
            )}
          </nav>
        </div>
      </main>

      <div>
        <BrandMarquee theme="cream" />
        <SectionFooter
          leftLabel={`services / ${service.number} — ${service.id}`}
          rightLabel="many minds  ·  one goal"
          theme="burgundy"
        />
      </div>
    </div>
  );
}
