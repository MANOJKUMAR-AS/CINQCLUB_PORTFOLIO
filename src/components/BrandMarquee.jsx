import React from 'react';

const REPEAT_COUNT = 10;

function LogoDivider() {
  return (
    <img
      src="/images/cinqclub-logo.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className="h-5 w-5 sm:h-6 sm:w-6 shrink-0 object-contain mix-blend-multiply"
    />
  );
}

function MarqueeTrack({ hidden = false }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-7 sm:gap-9 pr-7 sm:pr-9"
    >
      {Array.from({ length: REPEAT_COUNT }).map((_, i) => (
        <span key={i} className="inline-flex items-center gap-7 sm:gap-9 shrink-0">
          <span className="font-condensed text-[clamp(1.05rem,1.9vw,1.35rem)] uppercase leading-none tracking-[0.06em] text-[#8F001B] whitespace-nowrap">
            CINQCLUB
          </span>
          <LogoDivider />
        </span>
      ))}
    </div>
  );
}

export default function BrandMarquee({ reverse = false }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden bg-[#F0EBD5] border-y border-[#8F001B]/18 py-2.5 sm:py-3 select-none"
    >
      <div
        className={`brand-marquee-track flex w-max items-center ${
          reverse ? 'is-reverse' : ''
        }`}
      >
        <MarqueeTrack />
        <MarqueeTrack hidden />
      </div>
    </div>
  );
}
