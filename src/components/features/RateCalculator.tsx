import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BadgePercent, Calculator, ArrowRight, CheckCircle2, Clock, Shield } from 'lucide-react';
import { RATE_ITEMS, RATE_TERMS } from '../../data/rates';
import { BUSINESS } from '../../data/business';

interface RateCalculatorProps {
  compact?: boolean;
  onSelectService?: (label: string, summary: string) => void;
}

export const RateCalculator: React.FC<RateCalculatorProps> = ({
  compact = false,
  onSelectService,
}) => {
  const [zone, setZone] = useState<'outside' | 'within'>('outside');
  const [includeVat, setIncludeVat] = useState(true);
  const [blueLight, setBlueLight] = useState(false);

  const calc = (base: number) => {
    const discounted = blueLight ? base * (1 - BUSINESS.blueLightDiscountPercent / 100) : base;
    return includeVat ? discounted * 1.2 : discounted;
  };

  const formatGBP = (n: number) =>
    `£${n.toFixed(n % 1 === 0 ? 0 : 2)}`;

  const items = compact ? RATE_ITEMS.slice(0, 4) : RATE_ITEMS;

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-8">
      {/* Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FF6A00]/15 text-[#FF8C3B] border border-[#FF6A00]/30">
            <Calculator className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Live Rate &amp; VAT Calculator</h3>
            <p className="text-xs text-[#94A3B8]">
              Compare transparent pricing before we arrive — zero hidden charges.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* M25 Zone Toggle */}
          <div className="inline-flex rounded-full bg-[#040B14]/80 p-1 border border-white/10">
            {[
              { id: 'outside' as const, label: 'Outside M25 (GU)' },
              { id: 'within' as const, label: 'Within M25 (SW/KT/SM)' },
            ].map((opt) => (
              <button
                key={opt.id}
                onClick={() => setZone(opt.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  zone === opt.id ? 'text-[#040B14]' : 'text-[#CBD5E1] hover:text-white'
                }`}
              >
                {zone === opt.id && (
                  <motion.span
                    layoutId={`zone-pill-${compact ? 'c' : 'f'}`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#0EA5E9]"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            ))}
          </div>

          {/* VAT Toggle */}
          <button
            onClick={() => setIncludeVat((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
              includeVat
                ? 'bg-white text-[#040B14] border-white'
                : 'bg-white/[0.04] text-[#CBD5E1] border-white/15 hover:border-white/30'
            }`}
          >
            <Shield className="h-3.5 w-3.5" />
            {includeVat ? 'Inc. VAT (20%)' : 'Excl. VAT'}
          </button>

          {/* Blue Light Discount Toggle */}
          <button
            onClick={() => setBlueLight((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold border transition-all cursor-pointer ${
              blueLight
                ? 'bg-[#FF6A00] text-[#040B14] border-[#FF6A00] shadow-[0_0_20px_-4px_rgba(255,106,0,0.65)]'
                : 'bg-[#FF6A00]/10 text-[#FF9A4D] border-[#FF6A00]/35 hover:bg-[#FF6A00]/20'
            }`}
          >
            <BadgePercent className="h-3.5 w-3.5" />
            Blue Light -5%
          </button>
        </div>
      </div>

      {/* Pricing Rows */}
      <div className="divide-y divide-white/[0.07]">
        {items.map((item) => {
          const base = zone === 'within' ? item.priceWithinM25 : item.priceOutsideM25;
          const finalPrice = calc(base);
          const suffix = item.category === 'hourly' || item.category === 'out-of-hours' ? '/hr' : '';
          const summary = `${item.label} (${zone === 'within' ? 'Within M25' : 'Outside M25'}) — ${formatGBP(finalPrice)}${suffix} ${includeVat ? 'inc. VAT' : '+ VAT'}${blueLight ? ' (Blue Light -5% applied)' : ''}`;

          return (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 group"
            >
              <div className="space-y-1 max-w-xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-white group-hover:text-[#FF9A4D] transition-colors">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                        item.category === 'out-of-hours'
                          ? 'bg-[#FF6A00]/15 text-[#FF9A4D] border border-[#FF6A00]/30'
                          : 'bg-[#0EA5E9]/15 text-[#7DD3FC] border border-[#0EA5E9]/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{item.description}</p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                <div className="text-left sm:text-right">
                  <motion.div
                    key={`${item.id}-${zone}-${includeVat}-${blueLight}`}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="font-display text-2xl font-extrabold text-white tabular-nums"
                  >
                    {formatGBP(finalPrice)}
                    <span className="text-xs font-medium text-[#94A3B8] ml-0.5">{suffix}</span>
                  </motion.div>
                  <div className="text-[10.5px] text-[#94A3B8] flex items-center sm:justify-end gap-1">
                    <span>{includeVat ? 'inc. 20% VAT' : '+ VAT'}</span>
                    {blueLight && (
                      <span className="text-[#10B981] font-semibold">&bull; 5% saved</span>
                    )}
                  </div>
                </div>

                {onSelectService && (
                  <button
                    onClick={() => onSelectService(item.label, summary)}
                    className="btn-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold cursor-pointer hover:border-[#FF6A00]/60"
                  >
                    Book
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Terms */}
      {!compact && (
        <div className="mt-6 pt-5 border-t border-white/10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-3">
            <Clock className="h-3.5 w-3.5 text-[#0EA5E9]" />
            Key Billing &amp; Guarantee Terms
          </div>
          <ul className="grid sm:grid-cols-2 gap-2.5 text-xs text-[#CBD5E1]">
            {RATE_TERMS.map((term) => (
              <li key={term} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>{term}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
