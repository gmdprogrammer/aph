import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronDown, Phone, MessageCircle, ArrowRight, MapPin } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { BUSINESS } from '../../data/business';
import { AREAS } from '../../data/areas';

interface MobileDrawerProps {
  open: boolean;
  currentPath: string;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  open,
  currentPath,
  onClose,
  onNavigate,
}) => {
  const [areasExpanded, setAreasExpanded] = useState(false);

  const go = (path: string) => {
    onNavigate(path);
    onClose();
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#040B14]/98 backdrop-blur-xl flex flex-col lg:hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <button onClick={() => go('/')} className="cursor-pointer">
                <BrandLogo variant="compact" />
              </button>
              <button
                onClick={onClose}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.08] border border-white/15 text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 space-y-2">
              {[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/services' },
                { label: 'Boiler Repairs & Faults', path: '/services/boiler-repairs' },
                { label: 'Rates & Calculator', path: '/rates' },
                { label: 'Testimonials (5.0★)', path: '/testimonials' },
                { label: 'FAQs', path: '/faqs' },
                { label: 'About Us', path: '/about-us' },
                { label: 'Contact / Get Estimate', path: '/contact-us' },
              ].map((item) => (
                <button
                  key={item.path}
                  onClick={() => go(item.path)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-semibold transition-colors cursor-pointer ${
                    currentPath === item.path
                      ? 'bg-[#FF6A00]/15 text-[#FF8C3B] border border-[#FF6A00]/30'
                      : 'text-white hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 opacity-50" />
                </button>
              ))}

              {/* Collapsible Areas Group */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] overflow-hidden">
                <button
                  onClick={() => setAreasExpanded((v) => !v)}
                  className="flex w-full items-center justify-between px-4 py-3.5 text-base font-semibold text-white cursor-pointer"
                >
                  <span>Areas We Cover (8 Towns)</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${areasExpanded ? 'rotate-180 text-[#FF6A00]' : ''}`}
                  />
                </button>
                <AnimatePresence>
                  {areasExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-3 pb-3 grid grid-cols-2 gap-1.5 border-t border-white/10 pt-2.5">
                        <button
                          onClick={() => go('/areas-we-cover')}
                          className="col-span-2 rounded-lg bg-[#0EA5E9]/15 px-3 py-2 text-xs font-semibold text-[#7DD3FC] text-left cursor-pointer"
                        >
                          Open Postcode Coverage Checker →
                        </button>
                        {AREAS.map((a) => (
                          <button
                            key={a.slug}
                            onClick={() => go(`/areas-we-cover/${a.slug}`)}
                            className="flex items-center gap-1.5 rounded-lg bg-white/[0.04] px-3 py-2 text-xs text-[#E2E8F0] cursor-pointer"
                          >
                            <MapPin className="h-3 w-3 text-[#FF6A00] shrink-0" />
                            <span>{a.name}</span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="p-4 border-t border-white/10 grid grid-cols-2 gap-3 bg-[#060E1A]">
              <a
                href={BUSINESS.phoneHref}
                className="btn-glass flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-[#0EA5E9]" />
                Call Now
              </a>
              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="btn-primary-glow flex items-center justify-center gap-2 rounded-full py-3 text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Sticky Mobile Quick-Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 flex sm:hidden items-center gap-2 px-3 py-2.5 bg-[#040B14]/92 backdrop-blur-xl border-t border-white/10">
        <a
          href={BUSINESS.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-white/[0.08] border border-white/15 py-2.5 text-xs font-semibold text-white"
        >
          <Phone className="h-3.5 w-3.5 text-[#0EA5E9]" />
          {BUSINESS.phoneDisplay}
        </a>
        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#10B981] py-2.5 text-xs font-bold text-[#040B14]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
        <button
          onClick={() => onNavigate('/contact-us')}
          className="btn-primary-glow rounded-full px-3.5 py-2.5 text-xs cursor-pointer"
        >
          Quote
        </button>
      </div>
    </>
  );
};
