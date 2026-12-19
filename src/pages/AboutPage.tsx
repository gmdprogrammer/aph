import React from 'react';
import { ShieldCheck, Award, CheckCircle2, ArrowRight, HeartHandshake } from 'lucide-react';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { Tilt3DCard } from '../components/motion/Tilt3DCard';
import { BrandLogo } from '../components/ui/BrandLogo';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => (
  <>
    <SeoHead
      title="About Us & 12-Month Guarantee | Active Plumbing and Heating LTD"
      description="Independent plumbing and heating company with 20+ years' experience serving homeowners, landlords and commercial clients across South West London, Surrey and Hampshire."
      path="/about-us"
    />
    <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
      <AmbientGlow variant="hero" />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 space-y-14">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C3B]">
              About Active Plumbing &amp; Heating
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white leading-tight">
              Built on <span className="text-gradient-brand">Craftsmanship</span> &amp; Personal Service
            </h1>
            <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
              At Active Plumbing &amp; Heating, we are a trusted independent plumbing and heating
              company with over 20 years of industry experience, specialising in professional
              services for homeowners, landlords, businesses and commercial clients throughout South
              West London and the South East.
            </p>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              Our commitment begins with using top-tier materials from trusted manufacturers so
              every installation and repair is long-lasting, efficient and safe — delivered with
              clear communication before and after every appointment.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button onClick={() => onNavigate('/contact-us')} className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm cursor-pointer">
                Request Free Estimate <ArrowRight className="h-4 w-4" />
              </button>
              <button onClick={() => onNavigate('/rates')} className="btn-glass rounded-full px-6 py-3 text-sm font-semibold cursor-pointer">
                View Transparent Rates
              </button>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex justify-center">
            <Tilt3DCard accent="dual" className="glass-panel rounded-3xl p-8 flex flex-col items-center text-center gap-5 w-full max-w-sm">
              <BrandLogo variant="stacked" />
              <div className="text-xs text-[#94A3B8] space-y-1">
                <div className="font-semibold text-white">Active Plumbing and Heating LTD</div>
                <div>Company No: 17331208 &bull; VAT: 524 5301 22</div>
              </div>
            </Tilt3DCard>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: Award,
              title: '20+ Years Experience',
              text: 'Boiler repairs, servicing, Megaflo cylinders, immersions, power flushing, CP12 certificates, heating upgrades and complete bathrooms.',
              color: 'text-[#38BDF8]',
            },
            {
              icon: ShieldCheck,
              title: '12-Month Guarantee',
              text: "We provide a 12-month guarantee on our installation and fittings of materials, including bathroom installation services. If you're not happy, we make it right.",
              color: 'text-[#10B981]',
            },
            {
              icon: HeartHandshake,
              title: 'Word-of-Mouth Standards',
              text: 'Transparent rates published openly online, free no-obligation estimates, honest advice and 5% discount for Blue Light Card holders.',
              color: 'text-[#FF8C3B]',
            },
          ].map((card, i) => (
            <Reveal key={card.title} delay={i * 0.06}>
              <div className="glass-panel rounded-2xl p-6 h-full space-y-3">
                <card.icon className={`h-6 w-6 ${card.color}`} />
                <h2 className="text-lg font-bold text-white">{card.title}</h2>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">{card.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="glass-panel rounded-3xl p-7 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="font-display text-2xl font-bold text-white mb-3">Why Clients Choose Us</h2>
            <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#E2E8F0]">
              {[
                'Gas Safe Registered Engineers',
                'Over 20 Years’ Experience',
                '5.0-Star Google Reviews',
                'Fully Insured Workmanship',
                'Transparent Published Pricing',
                'Friendly & Reliable Service',
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#10B981] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src="./images/unsplash-bathroom-dark.jpg"
            alt="Architectural dark bathroom suite renovation"
            className="h-56 w-full object-cover rounded-2xl border border-white/10"
          />
        </Reveal>
      </div>
    </section>
  </>
);
