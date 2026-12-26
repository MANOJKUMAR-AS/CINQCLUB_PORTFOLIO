import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/services';

export default function ServiceDetailSection({ serviceId }) {
  const service = SERVICES.find((item) => item.id === serviceId);

  if (!service) {
    return (
      <main className="min-h-screen bg-[#8F001B] text-[#F5F1E7] px-5 py-16 sm:px-10 sm:py-20 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <button
            type="button"
            onClick={() => { window.location.hash = '#services'; }}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em]"
          >
            <ArrowLeft size={16} />
            Back to services
          </button>
          <h1 className="mt-10 text-4xl">Service not found</h1>
        </div>
      </main>
    );
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [serviceId]);

  const goBack = () => {
    window.location.hash = '#services';
  };

  return (
    <main className="min-h-screen bg-[#8F001B] text-[#F5F1E7] px-5 py-16 sm:px-10 sm:py-20 lg:px-14">
      <div className="mx-auto max-w-[1440px]">
        <button
          type="button"
          onClick={goBack}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F1E7]/70 hover:text-[#F5F1E7] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to services
        </button>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10 border-t border-[#F5F1E7]/15 pt-7"
        >
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.18em] text-[#D8C96A]">
            {service.number} / CAPABILITIES
          </p>
          <h1 className="mt-7 font-serif text-[54px] sm:text-[78px] lg:text-[108px] leading-[0.92] text-[#D8C96A]">
            {service.fullTitle}
          </h1>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="lg:col-span-7"
          >
            <p className="max-w-3xl font-mono text-base sm:text-lg leading-relaxed text-[#F5F1E7]/80">
              {service.summary}
            </p>

            <div className="mt-10">
              {service.deliverables.map((item, index) => (
                <div
                  key={item}
                  className="flex items-center justify-between border-t border-[#F5F1E7]/15 py-5"
                >
                  <div className="flex items-center gap-5 sm:gap-8">
                    <span className="font-mono text-xs text-[#D8C96A]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-xl sm:text-2xl">{item}</span>
                  </div>
                  <ArrowUpRight size={22} className="text-[#F5F1E7]/60" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="border border-[#F5F1E7]/15 bg-[#7B0314] p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D8C96A]">
                CINQCLUB SERVICE
              </p>
              <p className="mt-6 text-2xl sm:text-3xl leading-tight">
                Built to give your brand a clear, distinctive and effective digital presence.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
