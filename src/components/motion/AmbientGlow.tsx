import React from 'react';

interface AmbientGlowProps {
  variant?: 'hero' | 'section';
}

export const AmbientGlow: React.FC<AmbientGlowProps> = ({ variant = 'section' }) => {
  if (variant === 'hero') {
    return (
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute -top-36 -left-32 h-[460px] w-[460px] rounded-full opacity-25 animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(14,165,233,0.7) 0%, transparent 70%)',
            filter: 'blur(90px)',
          }}
        />
        <div
          className="absolute top-12 -right-32 h-[480px] w-[480px] rounded-full opacity-22 animate-float-slow"
          style={{
            background: 'radial-gradient(circle, rgba(255,106,0,0.65) 0%, transparent 70%)',
            filter: 'blur(100px)',
            animationDelay: '-3s',
          }}
        />
        <div className="absolute inset-0 bg-engineering-grid opacity-60" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute -left-40 top-1/3 h-[340px] w-[340px] rounded-full opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(14,165,233,0.6) 0%, transparent 70%)',
          filter: 'blur(95px)',
        }}
      />
      <div
        className="absolute -right-40 bottom-10 h-[340px] w-[340px] rounded-full opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(255,106,0,0.6) 0%, transparent 70%)',
          filter: 'blur(95px)',
        }}
      />
    </div>
  );
};
