import React from 'react';
import { Phone } from 'lucide-react';
import { FAQS } from '../data/faqs';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { FaqAccordion } from '../components/features/FaqAccordion';

interface FaqsPageProps {
  onNavigate: (path: string) => void;
}

export const FaqsPage: React.FC<FaqsPageProps> = ({ onNavigate }) => {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <SeoHead
        title="Boiler Repair & Plumbing FAQs | Active Plumbing and Heating LTD"
        description="Answers to common questions about boiler repairs, servicing intervals, pricing, VAT, Blue Light discounts, guarantees and coverage areas."
        path="/faqs"
        schema={faqSchema}
      />
      <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
        <AmbientGlow variant="hero" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 space-y-10">
          <Reveal className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Help Centre
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
              Frequently Asked <span className="text-gradient-brand">Questions</span>
            </h1>
            <p className="text-base text-[#94A3B8] mt-3 max-w-2xl mx-auto">
              Search or filter by category below for instant clarity on boilers, pricing, coverage
              and our 12-month workmanship guarantee.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <FaqAccordion onNavigate={onNavigate} showSearch />
          </Reveal>

          <Reveal delay={0.1} className="glass-panel rounded-2xl p-6 text-center space-y-3">
            <h2 className="font-bold text-white text-lg">Still Have a Question?</h2>
            <p className="text-xs text-[#94A3B8]">
              Speak directly with our friendly team — Mon–Fri 08:00–17:00.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <a href={BUSINESS.phoneHref} className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm">
                <Phone className="h-4 w-4" /> Call {BUSINESS.phoneDisplay}
              </a>
              <button onClick={() => onNavigate('/contact-us')} className="btn-glass rounded-full px-5 py-2.5 text-sm font-semibold cursor-pointer">
                Send an Enquiry
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
