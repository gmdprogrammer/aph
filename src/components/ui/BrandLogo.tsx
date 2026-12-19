import React from 'react';

interface BrandLogoProps {
  variant?: 'compact' | 'stacked';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'compact', className = '' }) => {
  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center ${className}`}>
        <div className="relative overflow-hidden rounded-2xl bg-[#040B14] ring-1 ring-white/10 shadow-[0_12px_36px_-12px_rgba(255,106,0,0.35)]">
          <img
            src="./images/logo-active-redesigned.jpg"
            alt="Active Plumbing and Heating LTD logo"
            className="h-36 w-36 object-cover mix-blend-lighten"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 group ${className}`}>
      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#040B14] ring-1 ring-white/15 shadow-[0_0_18px_-4px_rgba(14,165,233,0.45)] transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
        <img
          src="./images/logo-active-redesigned.jpg"
          alt="Active Plumbing and Heating emblem"
          className="h-[168%] w-[168%] max-w-none object-cover object-top -ml-[34%] -mt-[2%] mix-blend-lighten"
        />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-extrabold tracking-[0.06em] text-white">
          ACTIVE
        </span>
        <span className="text-[9px] font-bold tracking-[0.18em] uppercase mt-0.5 flex items-center gap-1">
          <span className="text-[#38BDF8]">Plumbing</span>
          <span className="text-white/70">&amp;</span>
          <span className="text-[#FF7A1A]">Heating</span>
        </span>
      </div>
    </div>
  );
};
