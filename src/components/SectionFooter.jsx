import React from 'react';

const THEME_STYLES = {
  cream: 'border-[#191919]/15 text-[#191919]/70 bg-transparent',
  burgundy: 'border-[#F0EBD5]/20 text-[#F0EBD5]/80 bg-transparent',
  charcoal: 'border-[#F0EBD5]/20 text-[#F0EBD5]/70 bg-transparent',
};

export default function SectionFooter({
  leftLabel,
  rightLabel = 'many minds  ·  one goal',
  theme = 'cream',
}) {
  const styleClass = THEME_STYLES[theme] || THEME_STYLES.cream;

  return (
    <div
      className={`w-full border-t ${styleClass} px-4 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] sm:text-xs tracking-wide`}
      style={{
        paddingLeft: 'max(1rem, env(safe-area-inset-left))',
        paddingRight: 'max(1rem, env(safe-area-inset-right))',
      }}
    >
      <span className="truncate">{leftLabel}</span>
      <span className="hidden sm:inline truncate">{rightLabel}</span>
    </div>
  );
}
