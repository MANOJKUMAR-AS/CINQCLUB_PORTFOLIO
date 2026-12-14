import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/team';
import MemberPortrait from '../components/MemberPortrait';
import TypedLine from '../components/TypedLine';
import SectionFooter from '../components/SectionFooter';

const THEME_STYLES = {
  cream: {
    wrapper: 'bg-grid-cream text-[#191919]',
    number: 'text-[#8F001B]',
    title: 'text-[#191919]',
    code: 'text-[#191919]/80',
    track: 'bg-[#191919]/15',
    activeSegment: 'bg-[#191919]',
    navTheme: 'cream',
  },
  burgundy: {
    wrapper: 'bg-grid-burgundy text-[#F0EBD5]',
    number: 'text-[#F0EBD5]',
    title: 'text-[#F0EBD5]',
    code: 'text-[#F0EBD5]/85',
    track: 'bg-[#F0EBD5]/25',
    activeSegment: 'bg-[#F0EBD5]',
    navTheme: 'burgundy',
  },
  charcoal: {
    wrapper: 'bg-grid-charcoal text-[#F0EBD5]',
    number: 'text-[#8F001B]',
    title: 'text-[#F0EBD5]',
    code: 'text-[#F0EBD5]/80',
    track: 'bg-[#F0EBD5]/20',
    activeSegment: 'bg-[#F0EBD5]',
    navTheme: 'charcoal',
  },
};

export default function TeamSection() {
  const [selectedSummary, setSelectedSummary] = useState(null);

  const jumpToMember = (idx) => {
    const el = document.getElementById(`team-member-${idx}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="team" className="w-full overflow-hidden">
      {/* 1. THE LOOP — Intro Banner (Charcoal) */}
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
          THE LOOP
        </motion.h2>

        <div className="mt-6 text-xs sm:text-sm md:text-base text-[#F0EBD5]/90">
          <TypedLine
            text="for (let i = 0; i < team.length; i++) { meet(team[i]) }"
            speed={24}
            cursorClassName="bg-[#F0EBD5]"
          />
        </div>

        <p className="mt-2 font-mono text-[11px] sm:text-xs text-[#F0EBD5]/50">
          # for member in CINQCLUB.team: member.execute()
        </p>

        {/* Five sequential burgundy squares */}
        <div className="mt-10 flex items-center justify-center gap-3 sm:gap-5">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.button
              key={member.index}
              type="button"
              onClick={() => jumpToMember(idx)}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.2 + idx * 0.1 }}
              whileHover={{ scale: 1.15 }}
              className="w-9 h-9 sm:w-12 sm:h-12 bg-[#8F001B] hover:bg-[#F0EBD5] hover:text-[#191919] text-[#F0EBD5] font-mono text-xs font-bold flex items-center justify-center transition-colors cursor-pointer"
              title={`Jump to ${member.title}`}
            >
              {member.number}
            </motion.button>
          ))}
        </div>
      </div>

      {/* 2. FIVE SEQUENTIAL TEAM MEMBER SLIDES */}
      {TEAM_MEMBERS.map((member, idx) => {
        const style = THEME_STYLES[member.theme];
        const portraitLeft = idx % 2 === 0;

        return (
          <div
            key={member.number}
            id={`team-member-${idx}`}
            data-nav-theme={style.navTheme}
            className={`w-full ${style.wrapper} border-t border-current/10`}
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 py-16 sm:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
                {/* Geometric Portrait Square */}
                <motion.div
                  initial={{ opacity: 0, x: portraitLeft ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${portraitLeft ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="mx-auto max-w-[460px] aspect-square border border-current/15">
                    <MemberPortrait pattern={member.pattern} />
                  </div>
                </motion.div>

                {/* Member Index, Role Title & Programming Description */}
                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${portraitLeft ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  <div
                    className={`font-condensed text-[96px] sm:text-[132px] lg:text-[156px] leading-[0.82] ${style.number} select-none`}
                  >
                    {member.number}
                  </div>

                  <h3
                    className={`mt-4 font-condensed text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-none ${style.title}`}
                  >
                    {member.title}
                  </h3>

                  <div className={`mt-6 font-mono text-xs sm:text-sm md:text-base leading-relaxed ${style.code}`}>
                    <p>{`${member.handle} = {`}</p>
                    <p className="pl-5">{`name: "${member.placeholderName}",`}</p>
                    <p className="pl-5">{`role: "${member.role}",`}</p>
                    <p className="pl-5">{`brings: "${member.brings}"`}</p>
                    <p>{`};`}</p>
                  </div>

                  <p className="mt-5 max-w-md font-mono text-xs sm:text-sm opacity-70 leading-relaxed">
                    // {member.focus}
                  </p>
                </motion.div>
              </div>

              {/* Loop 5-segment progress track matching frames 00:16-00:24 */}
              <div className="mt-14 grid grid-cols-5 gap-2 sm:gap-3">
                {TEAM_MEMBERS.map((seg, segIdx) => (
                  <button
                    key={seg.number}
                    type="button"
                    onClick={() => jumpToMember(segIdx)}
                    aria-label={`Jump to member ${seg.number}`}
                    className={`h-1.5 transition-all cursor-pointer ${
                      segIdx <= idx ? style.activeSegment : style.track
                    }`}
                  />
                ))}
              </div>
            </div>

            <SectionFooter
              leftLabel={`02 — for (i = 0; i < 5; i++)  ~  i = ${idx}`}
              rightLabel={`${member.handle}.execute()`}
              theme={member.theme}
            />
          </div>
        );
      })}

      {/* 3. LOOP COMPLETE SUMMARY — team.length === 5 */}
      <div data-nav-theme="cream" className="w-full bg-grid-cream text-[#191919] border-t border-[#191919]/15">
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
              <button
                type="button"
                onClick={() => jumpToMember(selectedSummary)}
                className="bg-[#191919] text-[#F0EBD5] px-3 py-1.5 text-xs hover:bg-[#8F001B] transition-colors cursor-pointer"
              >
                inspect_profile() →
              </button>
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
              team.length === 5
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
