import React from 'react';
import { motion } from 'framer-motion';
import { BUSINESS } from '../../data/business';

export const WhatsAppFloat: React.FC = () => {
  return (
    <motion.a
      href={BUSINESS.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.7, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.07, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 hidden sm:flex items-center group focus:outline-none rounded-full"
    >
      {/* Hover Tooltip Pill — positioned outside the 56x56 click hitbox so it never blocks footer links */}
      <span
        aria-hidden="true"
        className="absolute right-full mr-3 rounded-full bg-[#0A1525]/98 border border-white/15 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shadow-xl opacity-0 translate-x-2 pointer-events-none transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0"
      >
        Chat on WhatsApp
      </span>

      {/* Floating Circular WhatsApp Button */}
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_-4px_rgba(37,211,102,0.65),inset_0_1px_0_rgba(255,255,255,0.35)]">
        {/* Subtle Pulse Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-pulse-ring pointer-events-none"
        />
        <svg
          viewBox="0 0 32 32"
          className="relative h-7 w-7 fill-current"
          aria-hidden="true"
        >
          <path d="M16.004 2.667C8.64 2.667 2.667 8.64 2.667 16.004c0 2.348.614 4.64 1.781 6.661L2.667 29.333l6.835-1.792a13.28 13.28 0 0 0 6.502 1.696c7.364 0 13.337-5.973 13.337-13.337 0-7.364-5.973-13.233-13.337-13.233Zm0 24.33a11.08 11.08 0 0 1-5.65-1.547l-.405-.24-4.057 1.064 1.082-3.954-.264-.42a11.057 11.057 0 0 1-1.698-5.896c0-6.115 4.976-11.091 11.092-11.091 6.115 0 11.091 4.976 11.091 11.091 0 6.116-4.976 10.993-11.191 10.993Zm6.085-8.299c-.333-.167-1.97-.972-2.275-1.083-.305-.111-.528-.167-.75.167-.222.333-.861 1.083-1.055 1.305-.194.222-.389.25-.722.083-.333-.167-1.406-.518-2.678-1.652-.99-.883-1.658-1.973-1.852-2.306-.194-.333-.021-.513.146-.679.15-.149.333-.389.5-.583.167-.194.222-.333.333-.555.111-.222.056-.417-.028-.583-.083-.167-.75-1.805-1.028-2.472-.27-.649-.545-.561-.75-.572-.194-.01-.417-.012-.639-.012-.222 0-.583.083-.889.417-.305.333-1.166 1.139-1.166 2.777 0 1.639 1.194 3.222 1.361 3.444.167.222 2.35 3.588 5.693 5.032.795.343 1.416.548 1.9.702.798.254 1.525.218 2.099.132.64-.096 1.97-.805 2.248-1.583.278-.778.278-1.444.194-1.583-.083-.139-.305-.222-.638-.389Z" />
        </svg>
      </span>
    </motion.a>
  );
};
