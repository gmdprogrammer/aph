import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin, CheckCircle2, Phone, ArrowRight, HelpCircle } from 'lucide-react';
import { POSTCODE_INDEX } from '../../data/areas';
import { BUSINESS } from '../../data/business';

interface PostcodeCheckerProps {
  onNavigate: (path: string) => void;
  onSelectQuote?: (context: string) => void;
}

export const PostcodeChecker: React.FC<PostcodeCheckerProps> = ({
  onNavigate,
  onSelectQuote,
}) => {
  const [query, setQuery] = useState('');

  const result = useMemo(() => {
    const clean = query.trim().toUpperCase().replace(/\s+/g, '');
    if (!clean) return null;

    // Sort longest prefix first so GU21/GU22/GU23/GU24 match before GU2, SW15 before SW1, etc.
    const sorted = [...POSTCODE_INDEX].sort((a, b) => b.code.length - a.code.length);
    const exactCode = sorted.find(
      (e) => e.code === clean || clean.startsWith(e.code)
    );
    if (exactCode) return { status: 'found' as const, entry: exactCode };

    const byName = POSTCODE_INDEX.find((e) =>
      e.area.toUpperCase().includes(query.trim().toUpperCase())
    );
    if (byName) return { status: 'found' as const, entry: byName };

    return { status: 'unknown' as const, input: query.trim() };
  }, [query]);

  const quickExamples = ['GU21', 'SW15', 'KT4', 'SM1', 'GU12', 'SW19'];

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-7">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#38BDF8] mb-1">
            <MapPin className="h-3.5 w-3.5" />
            Instant Coverage Lookup
          </div>
          <h3 className="text-xl font-bold text-white">Do We Cover Your Postcode?</h3>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {quickExamples.map((ex) => (
            <button
              key={ex}
              onClick={() => setQuery(ex)}
              className="rounded-full bg-white/[0.05] border border-white/10 px-2.5 py-1 text-[11px] font-mono text-[#CBD5E1] hover:border-[#0EA5E9] hover:text-white transition-colors cursor-pointer"
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
        <input
          id="postcode-lookup"
          name="postcode"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter postcode or town (e.g. GU1, SW15, Woking, Sutton)..."
          aria-label="Postcode or town lookup"
          className="w-full rounded-xl bg-[#040B14] border border-white/15 pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/25 transition-all"
        />
      </div>

      <AnimatePresence mode="wait">
        {result?.status === 'found' && (
          <motion.div
            key={result.entry.code}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-4 rounded-2xl bg-[#10B981]/10 border border-[#10B981]/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="h-5 w-5 text-[#10B981] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white text-sm">
                  Yes! We cover <span className="text-[#34D399]">{result.entry.code}</span> &mdash;{' '}
                  {result.entry.area}
                </div>
                <div className="text-xs text-[#CBD5E1] mt-0.5">
                  Zone:{' '}
                  <strong className={result.entry.zone === 'outside' ? 'text-[#7DD3FC]' : 'text-[#FF9A4D]'}>
                    {result.entry.zone === 'outside' ? 'Outside M25' : 'Within M25'}
                  </strong>{' '}
                  &bull; Standard rate:{' '}
                  <strong className="text-white">
                    {result.entry.zone === 'outside' ? '£85 + VAT/hr' : '£95 + VAT/hr'}
                  </strong>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {result.entry.townSlug && (
                <button
                  onClick={() => onNavigate(`/areas-we-cover/${result.entry.townSlug}`)}
                  className="btn-glass rounded-full px-3.5 py-2 text-xs font-semibold cursor-pointer"
                >
                  Local Page
                </button>
              )}
              {onSelectQuote && (
                <button
                  onClick={() =>
                    onSelectQuote(
                      `Enquiry in ${result.entry.code} (${result.entry.area}) — ${
                        result.entry.zone === 'outside' ? 'Outside M25' : 'Within M25'
                      }`
                    )
                  }
                  className="btn-primary-glow inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs cursor-pointer"
                >
                  Request Quote
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </motion.div>
        )}

        {result?.status === 'unknown' && (
          <motion.div
            key="unknown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-4 rounded-2xl bg-[#FF6A00]/10 border border-[#FF6A00]/30 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="flex items-start gap-3">
              <HelpCircle className="h-5 w-5 text-[#FF8C3B] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-white text-sm">
                  &ldquo;{result.input}&rdquo; isn&apos;t in our main listed prefixes — we may still cover you!
                </div>
                <div className="text-xs text-[#CBD5E1] mt-0.5">
                  We cover all surrounding areas across Surrey, Hampshire and SW London. Call our office to confirm availability.
                </div>
              </div>
            </div>
            <a
              href={BUSINESS.phoneHref}
              className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs shrink-0"
            >
              <Phone className="h-3.5 w-3.5" />
              Call {BUSINESS.phoneDisplay}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
