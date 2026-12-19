import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  accent?: 'orange' | 'blue' | 'dual';
  maxTilt?: number;
  glare?: boolean;
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  accent = 'dual',
  maxTilt = 6,
  glare = true,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const spotlightColor =
    accent === 'orange'
      ? 'rgba(255, 106, 0, 0.22)'
      : accent === 'blue'
      ? 'rgba(14, 165, 233, 0.22)'
      : 'rgba(255, 106, 0, 0.16)';

  return (
    <div
      className="perspective-1200"
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
    >
      <motion.div
        animate={{
          rotateX: tilt.rx,
          rotateY: tilt.ry,
          scale: tilt.active ? 1.015 : 1,
        }}
        transition={{ type: 'spring', stiffness: 260, damping: 22, mass: 0.6 }}
        className={`relative preserve-3d ${className}`}
      >
        {glare && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, ${spotlightColor}, transparent 70%)`,
            }}
          />
        )}
        {children}
      </motion.div>
    </div>
  );
};
