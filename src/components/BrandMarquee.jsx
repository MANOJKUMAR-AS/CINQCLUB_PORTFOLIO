import React from 'react';

export default function BrandMarquee({ theme = 'cream', className = '' }) {
  const themes = {
    cream: 'bg-[#F0EBD5] text-[#191919] border-[#191919]/15',
    burgundy: 'bg-[#8F001B] text-[#F0EBD5] border-[#F0EBD5]/15',
    charcoal: 'bg-[#191919] text-[#F0EBD5] border-[#F0EBD5]/15',
  };

  return (
    <div
      className={`w-full overflow-hidden border-y py-2.5 ${themes[theme] || themes.cream} ${className}`}
      aria-label="CINQCLUB creative and technical club"
    >
      <div className="animate-marquee flex items-center font-condensed text-sm sm:text-base tracking-[0.08em] uppercase">
        {Array.from({ length: 16 }).map((_, index) => (
          <span key={index} className="mx-4 flex shrink-0 items-center gap-3 whitespace-nowrap">
            <img
              src="/images/cinqclub-logo.png"
              alt=""
              aria-hidden="true"
              className="h-7 w-7 object-contain"
            />
            <span>CINQCLUB</span>
            <span aria-hidden="true" className="opacity-50">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
