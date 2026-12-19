import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie } from 'lucide-react';

interface CookieBannerProps {
  visible: boolean;
  onChoice: (choice: 'accepted' | 'declined') => void;
  onOpenPolicy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({ visible, onChoice, onOpenPolicy }) => (
  <AnimatePresence>
    {visible && (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ duration: 0.25 }}
        className="fixed bottom-16 sm:bottom-5 left-3 right-3 sm:right-auto sm:left-5 z-40 sm:max-w-sm rounded-2xl bg-[#0A1525]/98 backdrop-blur-xl border border-white/15 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.85)] p-4"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FF6A00]/15 text-[#FF8C3B]">
            <Cookie className="h-4 w-4" />
          </div>
          <div className="space-y-2.5 text-xs">
            <div className="font-semibold text-white">Cookie Preferences</div>
            <p className="text-[#94A3B8] leading-relaxed">
              We use essential storage to remember your preferences and optional analytics cookies.{' '}
              <button
                onClick={onOpenPolicy}
                className="text-[#38BDF8] hover:underline cursor-pointer"
              >
                Read policy
              </button>
              .
            </p>
            <div className="flex items-center gap-2 pt-0.5">
              <button
                onClick={() => onChoice('accepted')}
                className="btn-primary-glow rounded-full px-3.5 py-1.5 text-xs cursor-pointer"
              >
                Accept All
              </button>
              <button
                onClick={() => onChoice('declined')}
                className="btn-glass rounded-full px-3.5 py-1.5 text-xs font-medium cursor-pointer"
              >
                Essential Only
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
