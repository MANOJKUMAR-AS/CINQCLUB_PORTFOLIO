import React from 'react';
import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/team';
import MemberPortrait from '../components/MemberPortrait';
import SectionFooter from '../components/SectionFooter';

const THEME_STYLES = {
  cream: {
    wrapper: 'bg-grid-cream text-[#191919]',
    title: 'text-[#191919]',
    detail: 'text-[#191919]/75',
    navTheme: 'cream',
  },
  burgundy: {
    wrapper: 'bg-grid-burgundy text-[#F0EBD5]',
    title: 'text-[#F0EBD5]',
    detail: 'text-[#F0EBD5]/80',
    navTheme: 'burgundy',
  },
  charcoal: {
    wrapper: 'bg-grid-charcoal text-[#F0EBD5]',
    title: 'text-[#F0EBD5]',
    detail: 'text-[#F0EBD5]/80',
    navTheme: 'charcoal',
  },
};

export default function TeamSection() {
  const jumpToMember = (id) => {
    const element = document.getElementById(`team-member-${id}`);
    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section id="team" className="w-full overflow-hidden">
      <div
        data-nav-theme="charcoal"
        className="relative min-h-[65vh] w-full bg-grid-charcoal px-6 py-24 text-center text-[#F0EBD5] flex flex-col items-center justify-center"
      >
        <motion.h2
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="font-condensed text-[clamp(3.5rem,10vw,9rem)] leading-[0.9] tracking-[0.02em]"
        >
          THE PEOPLE BEHIND THE WORK
        </motion.h2>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-[#F0EBD5]/75 sm:text-base">
          Meet the people who bring thoughtful design, clear ideas and careful craft to every project.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {TEAM_MEMBERS.map((member) => (
            <motion.button
              key={member.id}
              type="button"
              onClick={() => jumpToMember(member.id)}
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              whileHover={{ scale: 1.12 }}
              className="h-10 w-10 bg-[#8F001B] transition-colors hover:bg-[#F0EBD5]"
              title={`Meet ${member.title.toLowerCase()}`}
              aria-label={`Go to ${member.title.toLowerCase()} profile`}
            />
          ))}
        </div>
      </div>

      {TEAM_MEMBERS.map((member, idx) => {
        const style = THEME_STYLES[member.theme] || THEME_STYLES.cream;
        const portraitLeft = idx % 2 === 0;

        return (
          <div
            key={member.id}
            id={`team-member-${member.id}`}
            data-nav-theme={style.navTheme}
            className={`w-full border-t border-current/10 ${style.wrapper}`}
          >
            <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-10 sm:py-24 lg:px-14">
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <motion.div
                  initial={{ opacity: 0, x: portraitLeft ? -36 : 36 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${portraitLeft ? 'lg:order-1' : 'lg:order-2'}`}
                >
                  <div className="mx-auto aspect-square max-w-[460px] border border-current/15">
                    <MemberPortrait pattern={member.pattern} />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`lg:col-span-6 ${portraitLeft ? 'lg:order-2' : 'lg:order-1'}`}
                >
                  {member.name && (
                    <p className="text-sm uppercase tracking-[0.14em] opacity-70">{member.name}</p>
                  )}
                  <h3 className={`mt-4 font-condensed text-4xl leading-none tracking-tight sm:text-5xl lg:text-6xl ${style.title}`}>
                    {member.title}
                  </h3>
                  <p className="mt-5 text-lg font-medium sm:text-xl">{member.role}</p>
                  <p className={`mt-3 max-w-md text-sm leading-relaxed sm:text-base ${style.detail}`}>
                    {member.contribution}
                  </p>
                </motion.div>
              </div>
            </div>

            <SectionFooter
              leftLabel={member.title}
              rightLabel={member.role}
              theme={member.theme}
            />
          </div>
        );
      })}

      <div data-nav-theme="cream" className="w-full border-t border-[#191919]/15 bg-grid-cream text-[#191919]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-[repeat(auto-fit,minmax(13rem,1fr))] gap-4 px-5 py-14 sm:px-10 lg:px-14">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.button
              key={member.id}
              type="button"
              onClick={() => jumpToMember(member.id)}
              initial={{ y: 24, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className={`flex min-h-56 flex-col justify-between p-4 text-left text-[#F0EBD5] transition-transform duration-200 hover:-translate-y-1.5 ${
                idx % 2 === 0 ? 'bg-[#191919]' : 'bg-[#8F001B]'
              }`}
            >
              <div className="aspect-square w-full overflow-hidden">
                <MemberPortrait pattern={member.pattern} compact />
              </div>
              <div className="mt-4">
                <p className="font-condensed text-2xl">{member.title}</p>
                <p className="mt-1 text-xs opacity-75">{member.role}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <SectionFooter
          leftLabel="CINQCLUB — Our people"
          rightLabel="A studio shaped by different strengths"
          theme="cream"
        />
      </div>
    </section>
  );
}
