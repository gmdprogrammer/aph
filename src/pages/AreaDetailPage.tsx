import React from 'react';
import { MapPin, Phone, ArrowRight, CheckCircle2, ArrowLeft } from 'lucide-react';
import { AREAS, type AreaTown } from '../data/areas';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { Tilt3DCard } from '../components/motion/Tilt3DCard';

interface AreaDetailPageProps {
  area: AreaTown;
  onNavigate: (path: string) => void;
  onRequestQuote: (context: string) => void;
}

export const AreaDetailPage: React.FC<AreaDetailPageProps> = ({
  area,
  onNavigate,
  onRequestQuote,
}) => (
  <>
    <SeoHead
      title={`Plumbing & Heating in ${area.name} | Active Plumbing & Heating LTD`}
      description={area.intro}
      path={`/areas-we-cover/${area.slug}`}
    />
    <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
      <AmbientGlow variant="hero" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
        <button
          onClick={() => onNavigate('/areas-we-cover')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#94A3B8] hover:text-white cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to all areas &amp; postcode checker
        </button>

        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.06] border border-white/12 px-3 py-1 text-xs font-semibold text-white">
                <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" /> {area.name} &bull; {area.region}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  area.zone === 'outside'
                    ? 'bg-[#0EA5E9]/15 text-[#7DD3FC] border border-[#0EA5E9]/35'
                    : 'bg-[#FF6A00]/15 text-[#FF9A4D] border border-[#FF6A00]/35'
                }`}
              >
                {area.zone === 'outside' ? 'Outside M25 — £85 + VAT/hr' : 'Within M25 — £95 + VAT/hr'}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              {area.headline}
            </h1>
            <p className="text-base text-[#CBD5E1] leading-relaxed">{area.intro}</p>

            <div className="flex flex-wrap gap-2">
              {area.postcodes.map((pc) => (
                <span
                  key={pc}
                  className="rounded-lg bg-[#07111F] border border-white/12 px-3 py-1 font-mono text-xs font-semibold text-white"
                >
                  {pc}
                </span>
              ))}
            </div>

            <ul className="space-y-2 pt-1">
              {area.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2 text-sm text-[#E2E8F0]">
                  <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onRequestQuote(`Local enquiry in ${area.name} (${area.postcodes.join(', ')})`)}
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm cursor-pointer"
              >
                Get Free Estimate in {area.name} <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-[#0EA5E9]" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <Tilt3DCard accent={area.zone === 'outside' ? 'blue' : 'orange'} className="glass-panel rounded-3xl overflow-hidden">
              <img src={area.image} alt={`Plumbing services in ${area.name}`} className="h-72 w-full object-cover" />
              <div className="p-5 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">
                  Nearby Areas Also Covered
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {area.nearby.map((n) => (
                    <span key={n} className="rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-[#CBD5E1]">
                      {n}
                    </span>
                  ))}
                </div>
              </div>
            </Tilt3DCard>
          </Reveal>
        </div>

        <div className="pt-6 border-t border-white/[0.08]">
          <div className="text-xs font-bold uppercase tracking-wider text-[#94A3B8] mb-3">
            Explore Other Towns
          </div>
          <div className="flex flex-wrap gap-2">
            {AREAS.filter((a) => a.slug !== area.slug).map((other) => (
              <button
                key={other.slug}
                onClick={() => onNavigate(`/areas-we-cover/${other.slug}`)}
                className="btn-glass rounded-full px-4 py-1.5 text-xs font-medium cursor-pointer"
              >
                {other.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  </>
);
