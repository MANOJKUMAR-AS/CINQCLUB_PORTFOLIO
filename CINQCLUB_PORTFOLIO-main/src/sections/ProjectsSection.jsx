import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SectionFooter from '../components/SectionFooter';

function SolsticeVisual() {
  return (
    <div className="relative w-full aspect-square bg-[#8F001B] overflow-hidden flex flex-col justify-between p-5 sm:p-8 select-none">
      {/* Giant SOLSTICE across top */}
      <motion.div
        initial={{ y: -24, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-condensed text-[64px] sm:text-[96px] xl:text-[118px] leading-[0.82] tracking-tight text-[#F0EBD5] text-center"
      >
        SOLSTICE
      </motion.div>

      {/* Cream Segmented Sun Graphic matching frame 00:39 - 00:41 */}
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative mx-auto w-[78%] aspect-square translate-y-[16%]"
      >
        <div className="w-full h-full rounded-full bg-[#F0EBD5] relative overflow-hidden">
          {/* Horizontal scanlines slicing bottom half */}
          <div className="absolute inset-x-0 bottom-[10%] h-[42%] flex flex-col justify-between">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="w-full bg-[#8F001B]"
                style={{ height: `${6 + i * 2.2}%` }}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function OffbeatVisual() {
  const volumes = [
    { label: 'VOL.1', rot: -4, burgundy: true, bars: [45, 72, 92, 60, 82, 48, 65] },
    { label: 'VOL.2', rot: 3, burgundy: false, bars: [65, 90, 52, 85, 48, 76, 58] },
    { label: 'VOL.3', rot: 0, burgundy: false, bars: [50, 68, 95, 78, 56, 88, 62] },
    { label: 'VOL.4', rot: -3, burgundy: true, bars: [78, 52, 86, 62, 94, 44, 70] },
    { label: 'VOL.5', rot: 3.5, burgundy: false, bars: [55, 84, 62, 92, 70, 50, 80] },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 py-4">
      {volumes.map((vol, idx) => (
        <motion.div
          key={vol.label}
          initial={{ y: 40, opacity: 0, rotate: vol.rot * 2 }}
          whileInView={{ y: 0, opacity: 1, rotate: vol.rot }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, delay: idx * 0.08 }}
          whileHover={{ rotate: 0, y: -8 }}
          className={`aspect-[3/4] p-4 sm:p-5 flex flex-col justify-between border border-white/10 ${
            vol.burgundy ? 'bg-[#8F001B] text-[#F0EBD5]' : 'bg-[#F0EBD5] text-[#8F001B]'
          }`}
        >
          {/* Equalizer Bars */}
          <div className="flex-1 flex items-end justify-between gap-1.5 pb-4">
            {vol.bars.map((h, barIdx) => (
              <motion.div
                key={barIdx}
                animate={{ height: [`${h * 0.55}%`, `${h}%`, `${h * 0.65}%`] }}
                transition={{
                  duration: 1.4 + (barIdx % 3) * 0.35,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: barIdx * 0.1 + idx * 0.12,
                }}
                className="flex-1"
                style={{
                  backgroundColor: vol.burgundy ? '#F0EBD5' : '#8F001B',
                }}
              />
            ))}
          </div>

          <div className="font-condensed text-2xl sm:text-3xl tracking-tight leading-none">
            {vol.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function AtlasWindowVisual({ onInspect }) {
  return (
    <motion.div
      initial={{ y: 32, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto max-w-3xl bg-[#F0EBD5] text-[#191919] shadow-[10px_10px_0px_#191919] border border-[#191919]"
    >
      {/* Window Titlebar */}
      <div className="h-9 bg-[#D8D0B8] border-b border-[#191919]/25 px-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-[#191919]" />
          <span className="w-2.5 h-2.5 bg-[#191919]/45" />
          <span className="w-2.5 h-2.5 bg-[#191919]/25" />
        </div>
        <span className="text-[11px] text-[#191919]/70">Atlas — route planning concept</span>
      </div>

      {/* Window Body */}
      <div className="p-6 sm:p-10">
        <h3 className="font-display font-bold text-4xl sm:text-6xl tracking-tight leading-none text-[#191919]">
          Find your way.
        </h3>
        <p className="mt-2 text-sm text-[#191919]/70">
          A clearer way to plan and follow a route.
        </p>

        {/* Animated Wayfinding Route SVG matching frame 00:47 - 00:48 */}
        <div className="mt-6 mb-4 w-full">
          <svg viewBox="0 0 600 180" className="w-full h-36 sm:h-44 overflow-visible">
            <motion.polyline
              fill="none"
              stroke="#8F001B"
              strokeWidth="4"
              points="30,145 140,145 140,55 280,55 340,115 445,115 445,145 535,145 560,72"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            />

            {[
              [30, 145],
              [140, 145],
              [140, 55],
              [280, 55],
              [340, 115],
              [445, 115],
              [445, 145],
              [535, 145],
            ].map(([cx, cy], idx) => (
              <motion.rect
                key={idx}
                x={cx - 5}
                y={cy - 5}
                width="10"
                height="10"
                fill="#191919"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.09, duration: 0.22 }}
              />
            ))}

            {/* Destination Asterisk */}
            <motion.text
              x="560"
              y="76"
              textAnchor="middle"
              fill="#8F001B"
              className="font-bold text-4xl"
              initial={{ scale: 0, rotate: -90 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.85, duration: 0.35 }}
            >
              *
            </motion.text>
          </svg>
        </div>

        <div className="pt-4 border-t border-[#191919]/15 flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onInspect}
            className="inline-flex items-center gap-1.5 bg-[#191919] px-3.5 py-2 text-xs text-[#F0EBD5] transition-colors hover:bg-[#8F001B]"
          >
            <span>View project</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(null);

  const selectedProject =
    selectedProjectIdx !== null ? PROJECTS[selectedProjectIdx] : null;

  useEffect(() => {
    if (!selectedProject) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProjectIdx(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const jumpToProject = (id) => {
    const el = document.getElementById(`project-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="work" className="w-full overflow-hidden">
      {/* Selected work introduction */}
      <div
        data-nav-theme="cream"
        className="w-full bg-grid-cream text-[#191919] py-24 sm:py-32 px-6 text-center border-t border-[#191919]/15"
      >
        <motion.h2
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="font-display font-bold text-[64px] sm:text-[104px] lg:text-[132px] leading-none text-[#8F001B] tracking-tight"
        >
          SELECTED WORK
        </motion.h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#191919]/75 sm:text-base">
          A selection of ideas brought to life through thoughtful design and clear digital experiences.
        </p>

        {/* Interactive Project Quick Index */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {PROJECTS.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => jumpToProject(project.id)}
              className="border border-[#191919] bg-[#F0EBD5] px-4 py-2 text-xs transition-colors hover:border-[#8F001B] hover:bg-[#8F001B] hover:text-[#F0EBD5]"
            >
              {project.title}
            </button>
          ))}
        </div>
      </div>

      {/* Solstice project */}
      <div
        id="project-solstice"
        data-nav-theme="cream"
        className="w-full bg-grid-cream text-[#191919] border-t border-[#191919]/15"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <SolsticeVisual />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <h3 className="font-condensed text-[64px] uppercase leading-[0.86] text-[#191919] sm:text-[88px] lg:text-[104px]">
                {PROJECTS[0].title}
              </h3>

              <p className="mt-6 font-condensed text-xl sm:text-2xl tracking-wide text-[#8F001B] uppercase">
                {PROJECTS[0].category}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-[#191919]/75">
                {PROJECTS[0].subtitle}
                <br />
                {PROJECTS[0].description}
              </p>

              <div className="mt-8 pt-5 border-t border-[#191919]/15 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProjectIdx(0)}
                  className="inline-flex items-center gap-1.5 bg-[#191919] px-4 py-2 text-xs text-[#F0EBD5] transition-colors hover:bg-[#8F001B]"
                >
                  <span>View project</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <SectionFooter
          leftLabel="Selected work"
          rightLabel={PROJECTS[0].category}
          theme="cream"
        />
      </div>

      {/* Offbeat project */}
      <div
        id="project-offbeat"
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/10"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
          <motion.h3
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center font-condensed text-[72px] sm:text-[116px] lg:text-[148px] leading-[0.85] tracking-tight text-[#F0EBD5] mb-10"
          >
            OFFBEAT
          </motion.h3>

          <OffbeatVisual />

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="bg-[#8F001B] px-4 py-2 text-xs text-[#F0EBD5] sm:text-sm">
                {PROJECTS[1].category}
              </span>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-[#F0EBD5]/75 sm:text-base">
              {PROJECTS[1].description}
            </p>

            <button
              type="button"
              onClick={() => setSelectedProjectIdx(1)}
              className="inline-flex items-center gap-1.5 bg-[#F0EBD5] px-4 py-2 text-xs text-[#191919] transition-colors hover:bg-[#8F001B] hover:text-[#F0EBD5]"
            >
              <span>View project</span>
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>

        <SectionFooter
          leftLabel="Selected work"
          rightLabel={PROJECTS[1].category}
          theme="charcoal"
        />
      </div>

      {/* Atlas project */}
      <div
        id="project-atlas"
        data-nav-theme="burgundy"
        className="relative w-full bg-[#8F001B] text-[#F0EBD5] overflow-hidden border-t border-[#F0EBD5]/15"
      >
        {/* Repeated Background ATLAS Watermark Typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 flex flex-col justify-between pointer-events-none select-none opacity-15 overflow-hidden"
        >
          {Array.from({ length: 4 }).map((_, row) => (
            <div
              key={row}
              className="font-condensed text-[110px] sm:text-[150px] leading-[0.82] whitespace-nowrap text-[#191919] tracking-tight"
            >
              ATLAS ATLAS ATLAS ATLAS ATLAS
            </div>
          ))}
        </div>

        <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-20 sm:py-28">
          <AtlasWindowVisual onInspect={() => setSelectedProjectIdx(2)} />
        </div>

        <SectionFooter
          leftLabel="Selected work"
          rightLabel={PROJECTS[2].category}
          theme="burgundy"
        />
      </div>

      {/* Project Details Inspection Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="presentation"
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#191919]/85 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setSelectedProjectIdx(null)}
          >
            <motion.div
              initial={{ y: 24, scale: 0.96, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: 16, scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-dialog-title"
              className="max-h-[calc(100vh-2rem)] w-full max-w-2xl overflow-y-auto border-2 border-[#191919] bg-[#F0EBD5] text-[#191919] shadow-[12px_12px_0px_#8F001B]"
            >
              {/* Modal Titlebar */}
              <div className="bg-[#D8D0B8] border-b border-[#191919] px-5 py-3 flex items-center justify-between">
                <span className="text-xs font-semibold">
                  Project details — {selectedProject.title}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProjectIdx(null)}
                  className="p-1 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                  aria-label="Close project details"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h4 id="project-dialog-title" className="font-condensed text-5xl uppercase leading-none sm:text-6xl">
                    {selectedProject.title}
                  </h4>
                  <span className="bg-[#8F001B] px-3 py-1 text-xs text-[#F0EBD5]">
                    {selectedProject.category}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-[#191919]/85">
                  {selectedProject.extendedDescription}
                </p>

                <div className="grid grid-cols-1 gap-5 border-t border-[#191919]/15 pt-2">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#8F001B]">
                      What CINQCLUB created
                    </p>
                    <ul className="flex flex-wrap gap-2 text-xs sm:text-sm">
                      {selectedProject.deliverables.map((d) => (
                        <li key={d} className="border border-[#191919]/25 px-3 py-2">{d}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#191919]/20 pt-4 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProjectIdx(
                        (selectedProjectIdx - 1 + PROJECTS.length) % PROJECTS.length
                      )
                    }
                    className="inline-flex items-center gap-1.5 border border-[#191919] px-3 py-1.5 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={14} />
                    <span>Previous project</span>
                  </button>

                  <span className="opacity-60">
                    {selectedProject.title}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedProjectIdx((selectedProjectIdx + 1) % PROJECTS.length)
                    }
                    className="inline-flex items-center gap-1.5 border border-[#191919] px-3 py-1.5 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                  >
                    <span>Next project</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
