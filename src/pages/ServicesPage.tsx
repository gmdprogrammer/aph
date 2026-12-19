import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/services';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { Tilt3DCard } from '../components/motion/Tilt3DCard';
import { ServiceModal } from '../components/ui/ServiceModal';

interface ServicesPageProps {
  onNavigate: (path: string) => void;
  onRequestQuote: (context: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate, onRequestQuote }) => {
  const [selected, setSelected] = useState<ServiceItem | null>(null);

  return (
    <>
      <SeoHead
        title="Plumbing & Heating Services | Active Plumbing and Heating LTD"
        description="Boiler breakdowns, annual servicing, landlord CP12 gas safety certificates, unvented hot water cylinders, general plumbing and complete bathroom installations."
        path="/services"
      />
      <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
        <AmbientGlow variant="hero" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="max-w-3xl mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C3B]">
              Full Service Catalogue
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
              Plumbing &amp; Heating <span className="text-gradient-brand">Done Properly</span>
            </h1>
            <p className="text-base text-[#94A3B8] mt-3 leading-relaxed">
              Every job is delivered by Gas Safe registered engineers with 20+ years&apos; experience,
              trusted manufacturer parts, transparent pricing and a 12-month installation guarantee.
            </p>
          </Reveal>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, i) => (
              <Reveal key={svc.id} delay={i * 0.05}>
                <Tilt3DCard accent={svc.accent} className="glass-panel rounded-2xl overflow-hidden h-full flex flex-col">
                  <div className="relative h-52 overflow-hidden">
                    <img src={svc.image} alt={svc.imageAlt} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1322] via-transparent to-transparent" />
                    <span
                      className={`absolute top-3.5 right-3.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                        svc.accent === 'orange' ? 'bg-[#FF6A00] text-[#040B14]' : 'bg-[#0EA5E9] text-[#040B14]'
                      }`}
                    >
                      {svc.startingPriceLabel}
                    </span>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <h2 className="text-xl font-bold text-white">{svc.title}</h2>
                      <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">{svc.shortDesc}</p>
                      <ul className="space-y-1.5 pt-1">
                        {svc.highlights.map((h) => (
                          <li key={h} className="flex items-start gap-2 text-xs text-[#E2E8F0]">
                            <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0 mt-0.5" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center gap-2.5 pt-4 border-t border-white/[0.08]">
                      <button
                        onClick={() => onRequestQuote(`Enquiry for: ${svc.title}`)}
                        className="btn-primary-glow flex-1 rounded-full py-2.5 text-xs cursor-pointer"
                      >
                        Request Estimate
                      </button>
                      <button
                        onClick={() => setSelected(svc)}
                        className="btn-glass rounded-full px-4 py-2.5 text-xs font-semibold cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-14 glass-panel rounded-3xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FF6A00]/15 text-[#FF8C3B]">
                <Flame className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Experiencing a Boiler Breakdown?</h3>
                <p className="text-sm text-[#94A3B8] mt-1">
                  Explore our diagnostic guide covering common fault codes, pressure loss, leaks and noisy boilers.
                </p>
              </div>
            </div>
            <button
              onClick={() => onNavigate('/services/boiler-repairs')}
              className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold shrink-0 cursor-pointer"
            >
              Open Boiler Fault Guide <ArrowRight className="h-4 w-4" />
            </button>
          </Reveal>
        </div>
      </section>

      <ServiceModal
        service={selected}
        onClose={() => setSelected(null)}
        onRequestQuote={onRequestQuote}
        onNavigate={onNavigate}
      />
    </>
  );
};
