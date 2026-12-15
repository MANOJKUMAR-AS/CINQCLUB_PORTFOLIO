import React from 'react';

export default function SectionFooter({
  leftLabel,
  rightLabel = 'Thoughtful digital work, made together',
  theme = 'cream',
}) {
  const borderClass =
    theme === 'cream'
      ? 'border-[#191919]/15 text-[#191919]/65'
      : 'border-[#F0EBD5]/20 text-[#F0EBD5]/65';

  return (
    <div
      className={`w-full border-t ${borderClass} px-5 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs tracking-wide`}
    >
      <span>{leftLabel}</span>
      <span className="hidden sm:inline">{rightLabel}</span>
    </div>
  );
}
