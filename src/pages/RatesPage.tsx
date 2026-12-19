import React from 'react';
import { BadgePercent, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { RateCalculator } from '../components/features/RateCalculator';

interface RatesPageProps {
  onRequestQuote: (context: string) => void;
}

export const RatesPage: React.FC<RatesPageProps> = ({ onRequestQuote }) => (
  <>
    <SeoHead
      title="Plumbing Rates, Boiler Service & CP12 Prices | Active Plumbing and Heating LTD"
      description="Clear UK plumbing hourly rates (£85–£95 + VAT), fixed boiler servicing, landlord CP12 certificates (£90–£110 + VAT) and out-of-hours pricing. 5% Blue Light discount."
      path="/rates"
    />
    <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
      <AmbientGlow variant="hero" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6A00]/15 border border-[#FF6A00]/35 px-3 py-1 text-xs font-semibold text-[#FF9A4D]">
            <BadgePercent className="h-3.5 w-3.5" /> Blue Light Card Holders Save 5%
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-3">
            Transparent Rates &amp; <span className="text-gradient-brand">VAT Calculator</span>
          </h1>
          <p className="text-base text-[#94A3B8] mt-3 leading-relaxed">
            No hidden call-out surprises. Toggle your M25 coverage zone, VAT display, and Blue Light
            Card discount to see exact prices upfront.
          </p>
        </Reveal>

        <Reveal delay={0.06}>
          <RateCalculator
            onSelectService={(_, summary) => onRequestQuote(`Booking enquiry: ${summary}`)}
          />
        </Reveal>

        <Reveal delay={0.1} className="glass-panel rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-bold text-white">Need a Larger Installation Quote?</h3>
            <p className="text-xs text-[#94A3B8]">
              We provide free, no-obligation site estimates for new boilers, Megaflo systems &amp; complete bathroom renovations.
            </p>
          </div>
          <a href={BUSINESS.phoneHref} className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs shrink-0">
            <Phone className="h-3.5 w-3.5" /> Call {BUSINESS.phoneDisplay}
          </a>
        </Reveal>
      </div>
    </section>
  </>
);
