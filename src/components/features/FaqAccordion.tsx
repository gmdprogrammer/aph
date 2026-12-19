import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, ArrowRight } from 'lucide-react';
import { FAQS } from '../../data/faqs';

interface FaqAccordionProps {
  onNavigate: (path: string) => void;
  showSearch?: boolean;
  limit?: number;
}

export const FaqAccordion: React.FC<FaqAccordionProps> = ({
  onNavigate,
  showSearch = true,
  limit,
}) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0].id);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');

  const categories = ['All', 'Boilers', 'Pricing', 'Coverage', 'Guarantee'];

  const filtered = useMemo(() => {
    let list = FAQS;
    if (category !== 'All') list = list.filter((f) => f.category === category);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
      );
    }
    return limit ? list.slice(0, limit) : list;
  }, [query, category, limit]);

  return (
    <div className="space-y-5">
      {showSearch && (
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#94A3B8]" />
            <input
              id="faq-search"
              name="faqSearch"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search FAQs (e.g. Worcester, VAT, CP12)..."
              className="w-full rounded-xl bg-[#040B14] border border-white/12 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#0EA5E9]"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-[#FF6A00] text-[#040B14]'
                    : 'bg-white/[0.04] text-[#CBD5E1] border border-white/10 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-2xl p-6 text-center text-sm text-[#94A3B8]">
            No matching questions found. Try another keyword or call us on 07346 814212.
          </div>
        ) : (
          filtered.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`glass-panel rounded-2xl overflow-hidden transition-colors ${
                  isOpen ? 'border-[#FF6A00]/45' : ''
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <span className="rounded-md bg-[#0EA5E9]/12 border border-[#0EA5E9]/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#7DD3FC] shrink-0">
                      {item.category}
                    </span>
                    <span className="font-semibold text-white text-sm sm:text-base">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#FF8C3B] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 pt-1 text-sm text-[#CBD5E1] leading-relaxed border-t border-white/[0.06] space-y-3">
                        <p>{item.answer}</p>
                        {item.linkTo && item.linkLabel && (
                          <button
                            onClick={() => onNavigate(item.linkTo!)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] hover:text-[#7DD3FC] cursor-pointer"
                          >
                            {item.linkLabel}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
