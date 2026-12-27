import React from 'react';

const ITEMS_PER_TRACK = 8;

function MarqueeTrack({ hidden = false }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden}>
      {Array.from({ length: ITEMS_PER_TRACK }).map((_, index) => (
        <span
          key={index}
          className="mx-3 sm:mx-4 flex shrink-0 items-center gap-2.5 sm:gap-3 whitespace-nowrap"
        >
          <img
            src="/images/cinqclub-logo.png"
            alt=""
            aria-hidden="true"
            decoding="async"
            className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 object-contain"
          />
          <span>CINQCLUB</span>
          <span aria-hidden="true" className="opacity-50 text-[0.8em]">✦</span>
        </span>
      ))}
    </div>
  );
}

export default function BrandMarquee({ theme = 'cream', className = '' }) {
  const themes = {
    cream: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/15',
    burgundy: 'bg-[#8F001B] text-[#F0EBD5] border-[#F0EBD5]/20',
    charcoal: 'bg-[#191919] text-[#F0EBD5] border-[#F0EBD5]/15',
  };

  return (
    <div
      className={`w-full overflow-hidden border-y py-2 sm:py-2.5 select-none ${themes[theme] || themes.cream} ${className}`}
      aria-label="CINQCLUB creative and technical studio"
    >
      <div className="animate-marquee flex items-center font-condensed text-xs sm:text-sm lg:text-base tracking-[0.09em] uppercase">
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
