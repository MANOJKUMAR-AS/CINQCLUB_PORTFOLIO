import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="work" className="w-full overflow-hidden">
      <BrandMarquee theme="cream" />
      <div
        data-nav-theme="charcoal"
        className="w-full bg-grid-charcoal text-[#F0EBD5] px-6 py-24 sm:py-32 text-center border-t border-[#F0EBD5]/15"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-[0.24em] text-[#8F001B]"
        >
          04 — Selected work
        </motion.p>
        <motion.h2
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="mt-4 font-condensed text-[68px] sm:text-[104px] lg:text-[132px] leading-none uppercase"
        >
          Our Work
        </motion.h2>
      </div>

      {PROJECTS.map((project, index) => (
        <div
          key={project.id}
          id={`project-${project.id}`}
          data-nav-theme="charcoal"
          className="w-full bg-grid-charcoal text-[#F0EBD5] border-t border-[#F0EBD5]/15"
        >
          <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
              <motion.div
                initial={{ opacity: 0, x: index % 2 === 0 ? -32 : 32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65 }}
                className="lg:col-span-7"
              >
                <div className="relative h-full min-h-[360px] overflow-hidden border border-[#F0EBD5]/20 bg-[#D8D0B8] flex items-center justify-center p-8">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} project preview`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="relative text-center">
                      <div className="absolute -inset-16 border border-[#8F001B]/20 rotate-12" />
                      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8F001B]">
                        Project preview
                      </p>
                      <p className="mt-3 font-condensed text-5xl sm:text-7xl uppercase text-[#191919]/25">
                        {project.index}
                      </p>
                    </div>
                  )}
                </div>
              </motion.div>

              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.08 }}
                className="lg:col-span-5 flex flex-col justify-center"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-[#8F001B]">{project.index} / CINQCLUB</span>
                  <span className="border border-[#8F001B] px-2 py-1 text-[#8F001B]">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-5 font-condensed text-5xl sm:text-7xl lg:text-8xl leading-[0.88] uppercase">
                  {project.title}
                </h3>
                <p className="mt-5 font-condensed text-xl sm:text-2xl uppercase text-[#8F001B]">
                  {project.category}
                </p>
                <p className="mt-3 font-mono text-sm leading-relaxed text-[#F0EBD5]/75">
                  {project.description}
                </p>
                {project.technologies.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="border border-[#F0EBD5]/25 px-2.5 py-1 font-mono text-[11px]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 bg-[#191919] text-[#F0EBD5] px-4 py-3 font-mono text-xs hover:bg-[#8F001B] transition-colors"
                    >
                      View project <ArrowUpRight size={14} />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#F0EBD5]/55">
                      View link will appear when approved
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="border border-[#F0EBD5] px-4 py-3 font-mono text-xs hover:bg-[#F0EBD5] hover:text-[#191919] transition-colors"
                  >
                    Project details
                  </button>
                </div>
              </motion.article>
            </div>
          </div>
          <SectionFooter
            leftLabel={`04 — project(${project.index})`}
            rightLabel={`${project.title}  ·  ${project.status}`}
            theme="charcoal"
          />
        </div>
      ))}

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-[#191919]/85 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 24, scale: 0.96 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 16, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-2xl bg-[#F0EBD5] text-[#191919] border-2 border-[#191919] shadow-[12px_12px_0px_#8F001B]"
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedProject.title} details`}
            >
              <div className="bg-[#D8D0B8] border-b border-[#191919] px-5 py-3 flex items-center justify-between">
                <span className="font-mono text-xs font-bold">project.spec</span>
                <button type="button" onClick={() => setSelectedProject(null)} aria-label="Close project details">
                  <X size={18} />
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="font-condensed text-5xl sm:text-6xl uppercase">
                  {selectedProject.title}
                </h3>
                <p className="mt-5 font-mono text-sm leading-relaxed">
                  {selectedProject.extendedDescription}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
