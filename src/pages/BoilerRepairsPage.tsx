import React from 'react';
import { Flame, Phone, ArrowRight, Wrench } from 'lucide-react';
import { BOILER_FAULTS } from '../data/services';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { Tilt3DCard } from '../components/motion/Tilt3DCard';

interface BoilerRepairsPageProps {
  onNavigate: (path: string) => void;
  onRequestQuote: (context: string) => void;
}

export const BoilerRepairsPage: React.FC<BoilerRepairsPageProps> = ({
  onNavigate,
  onRequestQuote,
}) => (
  <>
    <SeoHead
      title="Boiler Repairs & Breakdown Diagnostics | Active Plumbing and Heating LTD"
      description="Fast, reliable boiler repairs across Surrey, Hampshire and South West London. Worcester Bosch, Vaillant, Ideal, Baxi and Glow-worm specialists. Call 07346 814212."
      path="/services/boiler-repairs"
    />
    <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
      <AmbientGlow variant="hero" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 space-y-14">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FF6A00]/15 border border-[#FF6A00]/35 px-3 py-1 text-xs font-semibold text-[#FF9A4D]">
              <Flame className="h-3.5 w-3.5" /> Surrey, Hampshire &amp; SW London
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Boiler Repairs &amp; <span className="text-gradient-fire">Breakdown Diagnostics</span>
            </h1>
            <p className="text-base text-[#94A3B8] leading-relaxed">
              Our Gas Safe registered engineers have over 20 years&apos; experience diagnosing and
              repairing all major boiler brands — including <strong className="text-white">Worcester Bosch, Vaillant, Ideal, Baxi and Glow-worm</strong>.
              Whether your heating has stopped completely, pressure keeps dropping, or a fault code
              appears, we provide an honest, cost-effective solution before work begins.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => onRequestQuote('Boiler Repair / Breakdown Enquiry')}
                className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm cursor-pointer"
              >
                Book a Boiler Repair <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={BUSINESS.phoneHref}
                className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Phone className="h-4 w-4 text-[#0EA5E9]" /> {BUSINESS.phoneDisplay}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <Tilt3DCard accent="orange" className="glass-panel rounded-3xl overflow-hidden">
              <img
                src="./images/unsplash-boiler.jpg"
                alt="Heating engineer inspecting modern boiler copper manifold"
                className="h-[340px] w-full object-cover"
              />
            </Tilt3DCard>
          </Reveal>
        </div>

        <div>
          <Reveal className="mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
              Common Boiler Problems We Repair
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BOILER_FAULTS.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.04}>
                <div className="glass-panel rounded-2xl p-5 h-full hover:border-[#FF6A00]/40 transition-colors">
                  <Wrench className="h-4 w-4 text-[#FF8C3B] mb-2.5" />
                  <h3 className="font-bold text-white text-sm">{f.title}</h3>
                  <p className="text-xs text-[#94A3B8] mt-1.5 leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 justify-center pt-4">
          <button onClick={() => onNavigate('/rates')} className="btn-glass rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer">
            Check Hourly &amp; Service Rates →
          </button>
          <button onClick={() => onNavigate('/faqs')} className="btn-glass rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer">
            Read Boiler FAQs →
          </button>
        </div>
      </div>
    </section>
  </>
);
