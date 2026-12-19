import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { AREAS, POSTCODE_INDEX } from '../data/areas';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { Tilt3DCard } from '../components/motion/Tilt3DCard';
import { PostcodeChecker } from '../components/features/PostcodeChecker';

interface AreasPageProps {
  onNavigate: (path: string) => void;
  onRequestQuote: (context: string) => void;
}

export const AreasPage: React.FC<AreasPageProps> = ({ onNavigate, onRequestQuote }) => {
  const within = POSTCODE_INDEX.filter((p) => p.zone === 'within');
  const outside = POSTCODE_INDEX.filter((p) => p.zone === 'outside');

  return (
    <>
      <SeoHead
        title="Areas We Cover | Surrey, Hampshire & SW London | Active Plumbing"
        description="Check if your GU, KT, SM or SW postcode is covered by Active Plumbing and Heating LTD. Serving Guildford, Woking, Aldershot, Sutton, Wimbledon, Putney and more."
        path="/areas-we-cover"
      />
      <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
        <AmbientGlow variant="hero" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
          <Reveal className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Service Coverage
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
              Areas Covered Across <span className="text-gradient-brand">Surrey &amp; SW London</span>
            </h1>
            <p className="text-base text-[#94A3B8] mt-3">
              Use the instant lookup below to check your postcode, see whether M25 or Outside-M25
              rates apply, and explore dedicated local town pages.
            </p>
          </Reveal>

          <Reveal delay={0.05}>
            <PostcodeChecker onNavigate={onNavigate} onSelectQuote={onRequestQuote} />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {AREAS.map((area, i) => (
              <Reveal key={area.slug} delay={i * 0.04}>
                <Tilt3DCard accent={area.zone === 'outside' ? 'blue' : 'orange'} className="glass-panel rounded-2xl overflow-hidden h-full">
                  <button
                    onClick={() => onNavigate(`/areas-we-cover/${area.slug}`)}
                    className="w-full h-full text-left flex flex-col cursor-pointer group"
                  >
                    <div className="relative h-36 overflow-hidden">
                      <img src={area.image} alt={`${area.name} local plumbing services`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1322] via-transparent to-transparent" />
                      <span
                        className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          area.zone === 'outside' ? 'bg-[#0EA5E9] text-[#040B14]' : 'bg-[#FF6A00] text-[#040B14]'
                        }`}
                      >
                        {area.zone === 'outside' ? '£85 + VAT/hr' : '£95 + VAT/hr'}
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5 text-white font-bold">
                          <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                          {area.name}
                        </div>
                        <div className="text-[11px] text-[#94A3B8] mt-1">{area.region}</div>
                        <div className="text-[11px] font-mono text-[#CBD5E1] mt-2">
                          {area.postcodes.join(' • ')}
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-[#FF8C3B] inline-flex items-center gap-1">
                        View local page <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>

          {/* Complete Postcode Directory */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Within M25 Postcodes</h2>
                <span className="rounded-full bg-[#FF6A00]/15 px-3 py-1 text-xs font-bold text-[#FF9A4D]">
                  £95 + VAT/hr
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {within.map((p) => (
                  <span
                    key={p.code}
                    className="rounded-lg bg-white/[0.04] border border-white/10 px-2.5 py-1 text-xs text-[#CBD5E1]"
                  >
                    <strong className="font-mono text-white">{p.code}</strong> {p.area}
                  </span>
                ))}
              </div>
            </div>

            <div className="glass-panel rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Outside M25 Postcodes</h2>
                <span className="rounded-full bg-[#0EA5E9]/15 px-3 py-1 text-xs font-bold text-[#7DD3FC]">
                  £85 + VAT/hr
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {outside.map((p) => (
                  <span
                    key={p.code}
                    className="rounded-lg bg-white/[0.04] border border-white/10 px-2.5 py-1 text-xs text-[#CBD5E1]"
                  >
                    <strong className="font-mono text-white">{p.code}</strong> {p.area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
