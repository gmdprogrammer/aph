import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, ExternalLink, Quote } from 'lucide-react';
import { REVIEWS } from '../../data/reviews';
import { BUSINESS } from '../../data/business';

export const ReviewsCarousel: React.FC = () => {
  const perSlide = 3;
  const totalSlides = Math.ceil(REVIEWS.length / perSlide);
  const [slide, setSlide] = useState(0);

  const prev = () => setSlide((s) => (s - 1 + totalSlides) % totalSlides);
  const next = () => setSlide((s) => (s + 1) % totalSlides);

  const visible = REVIEWS.slice(slide * perSlide, slide * perSlide + perSlide);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <a
          href={BUSINESS.googleMapsCid}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-3 group"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FBBF24]/15 border border-[#FBBF24]/30 font-display text-xl font-extrabold text-[#FBBF24]">
            5.0
          </div>
          <div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#FBBF24] text-[#FBBF24]" />
              ))}
            </div>
            <div className="text-xs text-[#CBD5E1] group-hover:text-white inline-flex items-center gap-1 mt-0.5">
              Based on <strong className="text-white">{BUSINESS.reviewCount} verified Google Reviews</strong>
              <ExternalLink className="h-3 w-3 text-[#94A3B8]" />
            </div>
          </div>
        </a>

        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            aria-label="Previous reviews"
            className="btn-glass flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-1.5 px-2">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  slide === idx ? 'w-7 bg-[#FF6A00]' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            aria-label="Next reviews"
            className="btn-glass flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={slide}
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-5 md:grid-cols-3"
        >
          {visible.map((rev) => (
            <div
              key={rev.id}
              className="glass-panel rounded-2xl p-6 flex flex-col justify-between min-h-[235px] hover:border-[#FF6A00]/35 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                    ))}
                  </div>
                  {rev.tag && (
                    <span className="rounded-full bg-[#0EA5E9]/12 border border-[#0EA5E9]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#7DD3FC]">
                      {rev.tag}
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#E2E8F0] leading-relaxed relative">
                  <Quote className="inline h-3.5 w-3.5 text-[#FF6A00]/70 mr-1 -mt-1" />
                  {rev.text}
                </p>
                {rev.excerptOnly && (
                  <a
                    href={BUSINESS.googleMapsCid}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block text-[11px] font-medium text-[#38BDF8] hover:underline"
                  >
                    Read full review on Google Maps ↗
                  </a>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-white/[0.08] flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#0EA5E9]/30 to-[#FF6A00]/30 border border-white/15 font-display text-xs font-bold text-white">
                    {rev.author
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">{rev.author}</div>
                    <div className="text-[11px] text-[#94A3B8]">
                      {rev.location ? `${rev.location} • ` : ''}
                      {rev.date}
                    </div>
                  </div>
                </div>
                <a
                  href={BUSINESS.googleMapsCid}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-semibold text-[#FF8C3B] hover:underline shrink-0"
                >
                  Google ↗
                </a>
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
