import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="work" className="w-full overflow-x-clip">
      <BrandMarquee theme="cream" />
      <div
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] py-16 sm:py-24 lg:py-28 text-center border-t border-[#F0EBD5]/15"
        style={{
          paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
          paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
        }}
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.24em] text-[#D8C96A]"
        >
          03 — Selected Work
        </motion.p>
        <motion.h2
          initial={{ y: 24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="mt-4 font-condensed text-[clamp(3rem,10vw,8.25rem)] leading-[0.92] uppercase"
        >
          Our Work
        </motion.h2>
        <p className="mt-5 mx-auto max-w-xl font-mono text-xs sm:text-sm leading-relaxed text-[#F0EBD5]/75">
          Approved case studies, launches, and creative builds from CINQCLUB.
        </p>
      </div>

      {PROJECTS.map((project, index) => (
        <div
          key={project.id}
          id={`project-${project.id}`}
          data-nav-theme="charcoal"
          className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/15"
        >
          <div
            className="mx-auto max-w-[1440px] py-14 sm:py-20 lg:py-24"
            style={{
              paddingLeft: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-left))',
              paddingRight: 'max(1.25rem, clamp(1.25rem, 4vw, 3.5rem), env(safe-area-inset-right))',
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-7"
              >
                <div className="relative h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[420px] overflow-hidden border border-[#F0EBD5]/20 bg-[#D8D0B8] flex items-center justify-center p-6 sm:p-8">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="relative w-full h-full min-h-[210px] border border-dashed border-[#8F001B]/40 flex flex-col items-center justify-center p-6 text-center">
                      <div aria-hidden="true" className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#8F001B]" />
                      <div aria-hidden="true" className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#8F001B]" />
                      <div aria-hidden="true" className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#8F001B]" />
                      <div aria-hidden="true" className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#8F001B]" />
                      <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#8F001B]">
                        Project preview
                      </p>
                      <p className="mt-2 font-condensed text-[clamp(3.5rem,10vw,6.5rem)] leading-none uppercase text-[#191919]/25">
                        {project.index}
                      </p>
                      <p className="mt-3 font-mono text-[11px] text-[#191919]/65 max-w-xs">
                        Artwork &amp; screenshots will appear here once published.
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>

              <motion.article
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="lg:col-span-5 flex flex-col justify-center"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="text-[#D8C96A]">{project.index} / CINQCLUB</span>
                  <span className="bg-[#8F001B] text-[#F0EBD5] px-2.5 py-1 uppercase tracking-[0.08em] text-[10px] sm:text-[11px]">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-5 font-condensed text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.9] uppercase">
                  {project.title}
                </h3>

                <p className="mt-4 font-condensed text-lg sm:text-2xl uppercase text-[#D8C96A] tracking-[0.02em]">
                  {project.category}
                </p>

                <p className="mt-3 font-mono text-xs sm:text-sm leading-relaxed text-[#F0EBD5]/80">
                  {project.description}
                </p>

                {project.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[#F0EBD5]/25 px-2.5 py-1 font-mono text-[11px] text-[#F0EBD5]/90"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[46px] items-center gap-2 bg-[#F0EBD5] text-[#191919] px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#8F001B] hover:text-[#F0EBD5] transition-colors"
                    >
                      View project <ArrowUpRight size={14} />
                    </a>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[46px] items-center gap-2 border border-[#F0EBD5] px-5 py-3 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors cursor-pointer"
                  >
                    Project details <ArrowUpRight size={14} />
                  </button>
                </div>

                {!project.link && (
                  <p className="mt-3 font-mono text-[11px] text-[#F0EBD5]/55">
                    Live link will appear once approved.
                  </p>
                )}
              </motion.article>
            </div>
          </div>

          <SectionFooter
            leftLabel={`03 — project(${project.index})`}
            rightLabel={`${project.title}  ·  ${project.status}`}
            theme="charcoal"
          />
        </div>
      ))}

      {/* Accessible Responsive Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#191919]/85 backdrop-blur-sm flex items-center justify-center p-4 safe-pt safe-pb"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 20, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 14, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl max-h-[88dvh] overflow-y-auto bg-[#F0EBD5] text-[#191919] border-2 border-[#191919] shadow-[6px_6px_0px_#8F001B] sm:shadow-[12px_12px_0px_#8F001B]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <div className="sticky top-0 z-10 bg-[#D8D0B8] border-b border-[#191919] px-5 py-3 flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.1em]">
                  project.spec — {selectedProject.index}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 items-center justify-center border border-[#191919]/30 hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span className="bg-[#8F001B] text-[#F0EBD5] px-2.5 py-1">
                    {selectedProject.status}
                  </span>
                  <span className="border border-[#191919]/30 px-2.5 py-1">
                    {selectedProject.category}
                  </span>
                  {selectedProject.year && (
                    <span className="border border-[#191919]/30 px-2.5 py-1">
                      {selectedProject.year}
                    </span>
                  )}
                </div>

                <h3
                  id="project-modal-title"
                  className="font-condensed text-[clamp(2.2rem,6vw,3.75rem)] leading-[0.92] uppercase"
                >
                  {selectedProject.title}
                </h3>

                <p className="font-mono text-xs sm:text-sm leading-relaxed text-[#191919]/85">
                  {selectedProject.extendedDescription}
                </p>

                {selectedProject.technologies.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Technologies
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#191919]/25 bg-[#D8D0B8]/50 px-2.5 py-1 font-mono text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedProject.deliverables?.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#8F001B] mb-2">
                      Checklist / Deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                      {selectedProject.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 border border-[#191919]/15 bg-[#D8D0B8]/35 px-3 py-2"
                        >
                          <span className="text-[#8F001B] font-bold">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 flex flex-wrap gap-3">
                  {selectedProject.link && (
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 bg-[#8F001B] text-[#F0EBD5] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#191919] transition-colors"
                    >
                      Open live project <ArrowUpRight size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex min-h-[44px] items-center border border-[#191919] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.1em] hover:bg-[#191919] hover:text-[#F0EBD5] transition-colors cursor-pointer"
                  >
                    Close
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
