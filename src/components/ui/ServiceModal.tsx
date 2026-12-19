import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import type { ServiceItem } from '../../data/services';
import { BUSINESS } from '../../data/business';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestQuote: (serviceTitle: string) => void;
  onNavigate: (path: string) => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({
  service,
  onClose,
  onRequestQuote,
  onNavigate,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.addEventListener('keydown', onKey);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-2xl overflow-hidden rounded-2xl max-h-[90vh] flex flex-col"
          >
            <div className="relative h-52 w-full shrink-0 overflow-hidden">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#040B14] via-[#040B14]/45 to-transparent" />
              <button
                onClick={onClose}
                aria-label="Close service details"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-black/55 text-white border border-white/15 hover:bg-[#FF6A00] hover:text-[#040B14] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold mb-2 ${
                    service.accent === 'orange'
                      ? 'bg-[#FF6A00]/20 text-[#FF9A4D] border border-[#FF6A00]/40'
                      : 'bg-[#0EA5E9]/20 text-[#7DD3FC] border border-[#0EA5E9]/40'
                  }`}
                >
                  {service.startingPriceLabel}
                </span>
                <h3 className="text-2xl font-bold text-white">{service.title}</h3>
              </div>
            </div>

            <div className="overflow-y-auto p-6 space-y-5">
              <div className="space-y-3 text-sm text-[#CBD5E1] leading-relaxed">
                {service.fullDesc.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-[#94A3B8] mb-3">
                  What&apos;s Included
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 rounded-xl bg-white/[0.03] border border-white/[0.07] px-3 py-2 text-xs text-[#E2E8F0]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                <button
                  onClick={() => {
                    onRequestQuote(service.title);
                    onClose();
                  }}
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm cursor-pointer"
                >
                  Get Estimate for This Service
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium"
                >
                  <Phone className="h-4 w-4 text-[#0EA5E9]" />
                  {BUSINESS.phoneDisplay}
                </a>
                {service.route && (
                  <button
                    onClick={() => {
                      onNavigate(service.route!);
                      onClose();
                    }}
                    className="text-xs font-semibold text-[#38BDF8] hover:text-[#7DD3FC] ml-auto cursor-pointer"
                  >
                    Open Full Fault Guide →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
