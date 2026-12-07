import React from 'react';

interface BrandMarkProps {
  variant?: 'header' | 'footer';
  subtitle?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'header',
  subtitle = 'FARMÁCIA · CAMAMA',
}) => {
  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-2.5 select-none">
        <span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/15 border border-white/25"
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white" role="img" aria-label="">
            <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z" />
          </svg>
        </span>
        <div className="leading-tight">
          <div className="text-[18px] font-bold tracking-tight text-white">JOYFARMA</div>
          <div className="text-[12px] font-medium text-white/90">{subtitle}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <span
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#073763]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-white" role="img" aria-label="">
          <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3z" />
        </svg>
      </span>
      <div className="leading-none">
        <div className="text-[22px] sm:text-[24px] font-bold tracking-tight text-[#073763]">
          JOYFARMA<span className="text-[#079B4B]">.</span>
        </div>
        <div className="mt-1 text-[11px] sm:text-[12px] font-semibold tracking-[0.08em] text-[#64748B]">
          {subtitle}
        </div>
      </div>
    </div>
  );
};
