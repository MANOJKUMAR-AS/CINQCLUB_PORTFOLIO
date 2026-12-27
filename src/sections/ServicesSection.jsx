import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

export default function ServicesSection() {
  return (
    <section id="services" className="w-full overflow-x-clip">
      <BrandMarquee theme="burgundy" />
      <div
        data-nav-theme="burgundy"
        className="w-full bg-grid-burgundy text-[#F0EBD5] border-t border-[#F0EBD5]/15"
      >
        <div
          className="mx-auto flex max-w-[1440px] flex-col justify-center py-16 sm:py-24 lg:py-28"
          style={{
            paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
            paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
          }}
        >
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#D8C96A]">
                02 — Capabilities
              </p>
              <h2 className="mt-3 font-condensed text-[clamp(2.8rem,8.5vw,6.25rem)] leading-[0.9] uppercase">
                What we build
              </h2>
            </div>
            <p className="max-w-md font-mono text-xs sm:text-sm leading-relaxed text-[#F0EBD5]/80">
              Select any capability to explore deliverables, process focus, and request
              a tailored scope for your project.
            </p>
          </motion.div>

          {/* Editorial Services Index */}
          <div className="border-b border-[#F0EBD5]/25">
            {SERVICES.map((service, index) => (
              <motion.a
                key={service.id}
                href={`#services/${encodeURIComponent(service.id)}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="group relative flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-8 border-t border-[#F0EBD5]/25 py-7 sm:py-9 px-3 sm:px-5 -mx-3 sm:-mx-5 text-left transition-colors duration-200 hover:bg-[#F0EBD5] hover:text-[#191919] focus-visible:bg-[#F0EBD5] focus-visible:text-[#191919]"
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-8 min-w-0">
                  <span className="font-mono text-xs sm:text-sm text-[#D8C96A] group-hover:text-[#8F001B] group-focus-visible:text-[#8F001B] shrink-0 pt-1 sm:pt-0 transition-colors">
                    {service.number}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-condensed text-[clamp(1.65rem,4.5vw,3.25rem)] leading-[0.98] uppercase">
                      {service.fullTitle}
                    </span>
                    <p className="mt-2 font-mono text-xs sm:text-[13px] leading-relaxed text-[#F0EBD5]/75 group-hover:text-[#191919]/80 group-focus-visible:text-[#191919]/80 max-w-2xl transition-colors">
                      {service.summary}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-6 shrink-0 pl-8 sm:pl-14 md:pl-0">
                  <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] border border-[#F0EBD5]/30 px-2.5 py-1 text-[#F0EBD5]/85 group-hover:border-[#8F001B] group-hover:text-[#8F001B] group-focus-visible:border-[#8F001B] group-focus-visible:text-[#8F001B] transition-colors whitespace-nowrap">
                    {service.deliverables.length} deliverables
                  </span>
                  <ArrowUpRight
                    size={28}
                    className="shrink-0 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#8F001B]"
                    aria-hidden="true"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        <SectionFooter
          leftLabel="02 — services"
          rightLabel="web · seo & marketing · editing · design"
          theme="burgundy"
        />
      </div>
    </section>
  );
}
