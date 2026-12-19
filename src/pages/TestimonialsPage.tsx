import React from 'react';
import { Star, ExternalLink, Quote } from 'lucide-react';
import { REVIEWS } from '../data/reviews';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';

interface TestimonialsPageProps {
  onNavigate: (path: string) => void;
}

export const TestimonialsPage: React.FC<TestimonialsPageProps> = ({ onNavigate }) => (
  <>
    <SeoHead
      title="5.0-Star Google Reviews | Active Plumbing and Heating LTD"
      description="Read verified 5-star reviews from homeowners and landlords across Putney, Aldershot, Worcester Park and Surrey."
      path="/testimonials"
    />
    <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
      <AmbientGlow variant="hero" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FBBF24]/15 border border-[#FBBF24]/30 px-3.5 py-1 text-xs font-bold text-[#FBBF24] mb-3">
              <Star className="h-3.5 w-3.5 fill-[#FBBF24]" /> 5.0 Average &bull; {BUSINESS.reviewCount} Verified Reviews
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white">
              Trusted by Local <span className="text-gradient-brand">Homeowners &amp; Landlords</span>
            </h1>
          </div>
          <a
            href={BUSINESS.googleMapsCid}
            target="_blank"
            rel="noreferrer"
            className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm shrink-0"
          >
            View All on Google Maps <ExternalLink className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((rev, i) => (
            <Reveal key={rev.id} delay={i * 0.04}>
              <div className="glass-panel rounded-2xl p-6 h-full flex flex-col justify-between hover:border-[#FF6A00]/35 transition-colors">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5">
                      {[...Array(rev.rating)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                      ))}
                    </div>
                    {rev.tag && (
                      <span className="rounded-full bg-[#0EA5E9]/12 border border-[#0EA5E9]/25 px-2.5 py-0.5 text-[10px] font-semibold text-[#7DD3FC]">
                        {rev.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#E2E8F0] leading-relaxed">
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
                <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold text-white">{rev.author}</div>
                    <div className="text-[11px] text-[#94A3B8]">
                      {rev.location ? `${rev.location} • ` : ''}{rev.date}
                    </div>
                  </div>
                  <a href={BUSINESS.googleMapsCid} target="_blank" rel="noreferrer" className="text-xs font-semibold text-[#FF8C3B] hover:underline">
                    Google ↗
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center pt-4">
          <button onClick={() => onNavigate('/contact-us')} className="btn-glass rounded-full px-6 py-3 text-sm font-semibold cursor-pointer">
            Ready to experience 5-star service? Request a free estimate →
          </button>
        </Reveal>
      </div>
    </section>
  </>
);
