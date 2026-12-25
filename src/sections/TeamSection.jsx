import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/team';
import MemberPortrait from '../components/MemberPortrait';
import TypedLine from '../components/TypedLine';
import SectionFooter from '../components/SectionFooter';
import BrandMarquee from '../components/BrandMarquee';

export default function TeamSection() {
  const [selectedSummary, setSelectedSummary] = useState(null);

  return (
    <section id="about" className="w-full overflow-hidden">
      <BrandMarquee theme="charcoal" />
      {/* 1. About CINQCLUB intro */}
      <div
        data-nav-theme="charcoal"
        className="relative min-h-[72vh] w-full bg-grid-charcoal text-[#F0EBD5] flex flex-col items-center justify-center px-6 py-24 text-center"
      >
        <motion.h2
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-condensed text-[72px] sm:text-[112px] md:text-[148px] leading-[0.9] tracking-[0.02em] uppercase"
        >
          ABOUT CINQCLUB
        </motion.h2>

        <p className="mt-6 max-w-3xl font-mono text-sm sm:text-base leading-relaxed text-[#F0EBD5]/90">
          CINQCLUB is a student creative and technical club built around curiosity,
          collaboration and purposeful execution. We combine creativity, technology
          and teamwork to learn, create and share work that strengthens every member.
        </p>
        <div className="mt-6 text-xs sm:text-sm md:text-base text-[#F0EBD5]/90">
          <TypedLine
            text="vision: create together  ·  mission: learn by building"
            speed={24}
            cursorClassName="bg-[#F0EBD5]"
          />
        </div>

        <p className="mt-2 font-mono text-[11px] sm:text-xs text-[#F0EBD5]/50">
          # for member in CINQCLUB.team: member.execute()
        </p>

      </div>

      {/* 3. Team index */}
      <div id="team-summary" data-nav-theme="cream" className="w-full bg-grid-cream text-[#191919] border-t border-[#191919]/15">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 pt-16 pb-12">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {TEAM_MEMBERS.map((member, idx) => {
              const isBurgundyCard = idx % 2 === 1;
              const isSelected = selectedSummary === idx;
              return (
                <motion.button
                  key={member.number}
                  type="button"
                  onClick={() => setSelectedSummary(isSelected ? null : idx)}
                  initial={{ y: 30, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className={`group text-left flex flex-col justify-between p-3 sm:p-4 aspect-[3/4] transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer ${
                    isBurgundyCard ? 'bg-[#8F001B] text-[#F0EBD5]' : 'bg-[#191919] text-[#F0EBD5]'
                  } ${isSelected ? 'ring-4 ring-[#8F001B] ring-offset-2 ring-offset-[#F0EBD5]' : ''}`}
                >
                  <div className="flex items-center justify-between font-mono text-xs opacity-85">
                    <span>[{idx}]</span>
                    <span className="text-[10px] opacity-60 group-hover:opacity-100">
                      {member.number}
                    </span>
                  </div>

                  <div className="my-2 w-full aspect-square overflow-hidden">
                    <MemberPortrait pattern={member.pattern} compact />
                  </div>

                  <div className="font-mono text-[11px] truncate opacity-85">
                    {member.title}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {selectedSummary !== null && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 border border-[#191919]/20 bg-[#D8D0B8]/55 px-5 py-4 flex flex-wrap items-center justify-between gap-4 font-mono text-xs sm:text-sm"
            >
              <div>
                <span className="font-bold text-[#8F001B]">
                  {TEAM_MEMBERS[selectedSummary].number} · {TEAM_MEMBERS[selectedSummary].title}
                </span>
                <span className="mx-3 opacity-40">|</span>
                <span>{TEAM_MEMBERS[selectedSummary].focus}</span>
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-10 sm:mt-12 text-center"
          >
            <p className="font-condensed text-4xl sm:text-6xl md:text-7xl tracking-tight text-[#191919]">
              Many minds. One team.
            </p>
          </motion.div>
        </div>

        <SectionFooter
          leftLabel="02 — loop complete"
          rightLabel="for member in CINQCLUB.team: member.execute()"
          theme="cream"
        />
      </div>
    </section>
  );
}
