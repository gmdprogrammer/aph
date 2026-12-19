import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Phone,
  ArrowRight,
  Star,
  ShieldCheck,
  Award,
  BadgePercent,
  CheckCircle2,
  MapPin,
  Clock,
  MessageCircle,
  Mail,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SERVICES, type ServiceItem } from '../data/services';
import { AREAS } from '../data/areas';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Tilt3DCard } from '../components/motion/Tilt3DCard';
import { Reveal } from '../components/motion/Reveal';
import { AnimatedCounter } from '../components/motion/AnimatedCounter';
import { RateCalculator } from '../components/features/RateCalculator';
import { PostcodeChecker } from '../components/features/PostcodeChecker';
import { ReviewsCarousel } from '../components/features/ReviewsCarousel';
import { ContactForm } from '../components/features/ContactForm';
import { FaqAccordion } from '../components/features/FaqAccordion';
import { ServiceModal } from '../components/ui/ServiceModal';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onRequestQuote: (context: string) => void;
  prefillMessage: string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onRequestQuote,
  prefillMessage,
}) => {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [heroTilt, setHeroTilt] = useState({ rx: 2, ry: -6 });
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const heroBadgeParallaxY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  const handleHeroMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setHeroTilt({ rx: (0.5 - py) * 10, ry: (px - 0.5) * 12 });
  };

  const scrollToContact = (context?: string) => {
    if (context) onRequestQuote(context);
    document.getElementById('estimate-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Active Plumbing and Heating LTD | Surrey & SW London Specialists"
        description="Gas Safe registered plumbers and heating engineers serving Aldershot, Farnham, Farnborough, Guildford, Woking, Sutton, Wimbledon and Putney. 5.0-star rated. Call 07346 814212."
        path="/"
      />

      {/* ==================== HERO (3D STAGE + PARALLAX) ==================== */}
      <section
        ref={heroRef}
        className="relative min-h-[92vh] flex items-center overflow-hidden bg-[#040B14] pt-36 sm:pt-40 pb-16"
      >
        <AmbientGlow variant="hero" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48 }}
                className="inline-flex items-center gap-2.5 rounded-full bg-white/[0.05] border border-white/12 px-3.5 py-1.5 backdrop-blur-md"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#10B981] animate-pulse-ring" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10B981]" />
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
                  <Star className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                  5.0 Google Rated
                </span>
                <span className="text-white/30">&bull;</span>
                <span className="text-xs text-[#CBD5E1]">Gas Safe Registered</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.08 }}
                className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-white"
              >
                Precision <span className="text-gradient-brand">Plumbing &amp; Heating</span> Across
                Surrey &amp; SW London
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.16 }}
                className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl"
              >
                Boiler repairs, annual servicing, CP12 gas safety certificates, unvented cylinders
                and luxury bathroom installations — delivered by trusted engineers with over{' '}
                <strong className="text-white">20 years&apos; experience</strong>.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.56, delay: 0.24 }}
                className="flex flex-wrap items-center gap-3 pt-2"
              >
                <button
                  onClick={() => scrollToContact()}
                  className="btn-primary-glow inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm cursor-pointer"
                >
                  Get a Free Estimate
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href={BUSINESS.phoneHref}
                  className="btn-glass inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#0EA5E9]" />
                  <span className="font-phone tracking-wide text-white">{BUSINESS.phoneDisplay}</span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.34 }}
                className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-3 text-xs text-[#94A3B8]"
              >
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> Transparent M25 Rates
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> 12-Month Guarantee
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#10B981]" /> 5% Blue Light Discount
                </span>
              </motion.div>
            </div>

            {/* Right Interactive 3D Hero Stage */}
            <motion.div
              style={{ y: heroParallaxY }}
              onMouseMove={handleHeroMouse}
              onMouseLeave={() => setHeroTilt({ rx: 2, ry: -6 })}
              className="lg:col-span-6 perspective-1200 relative flex justify-center"
            >
              <motion.div
                animate={{ rotateX: heroTilt.rx, rotateY: heroTilt.ry }}
                transition={{ type: 'spring', stiffness: 180, damping: 20, mass: 0.8 }}
                className="relative w-full max-w-[560px] preserve-3d"
              >
                {/* Dual Water & Fire Rim Glow */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-2 rounded-[26px] opacity-60 blur-xl -z-10"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(14,165,233,0.55) 0%, rgba(4,11,20,0) 48%, rgba(255,106,0,0.6) 100%)',
                  }}
                />

                {/* Main Bathroom Showcase Card */}
                <div className="relative overflow-hidden rounded-[22px] border border-white/15 bg-[#07111F] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.85)]">
                  <img
                    src="./images/hero-bathroom.jpg"
                    alt="Luxury modern bathroom installation by Active Plumbing and Heating LTD"
                    className="h-[340px] sm:h-[400px] w-full object-cover object-right"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#040B14]/85 via-transparent to-[#040B14]/10" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-widest text-[#FF8C3B]">
                        Featured Workmanship
                      </div>
                      <div className="text-sm font-bold text-white">
                        Boiler &amp; Bathroom Installations
                      </div>
                    </div>
                    <button
                      onClick={() => onNavigate('/services')}
                      className="btn-glass rounded-full px-3.5 py-1.5 text-xs font-semibold cursor-pointer shrink-0"
                    >
                      Explore →
                    </button>
                  </div>
                </div>

                {/* Floating 3D Trust Badge — Left Top */}
                <motion.div
                  style={{ y: heroBadgeParallaxY, transform: 'translateZ(48px)' }}
                  className="hidden sm:flex items-center gap-2.5 glass-nav rounded-2xl px-3.5 py-2.5 absolute -left-7 top-9 animate-float-slow"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-[#38BDF8]">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">20+ Years Exp</div>
                    <div className="text-[10px] text-[#94A3B8]">Independent Engineers</div>
                  </div>
                </motion.div>

                {/* Floating 3D Trust Badge — Right Top */}
                <motion.div
                  style={{ transform: 'translateZ(56px)' }}
                  className="hidden sm:flex items-center gap-2.5 glass-nav rounded-2xl px-3.5 py-2.5 absolute -right-6 top-16 animate-float-slow"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF6A00]/20 text-[#FF8C3B]">
                    <BadgePercent className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Blue Light 5% Off</div>
                    <div className="text-[10px] text-[#94A3B8]">Discount on all works</div>
                  </div>
                </motion.div>

                {/* Floating 3D Trust Badge — Right Bottom */}
                <motion.div
                  style={{ transform: 'translateZ(40px)' }}
                  className="hidden sm:flex items-center gap-2 glass-nav rounded-full px-3.5 py-2 absolute -right-4 bottom-20"
                >
                  <ShieldCheck className="h-4 w-4 text-[#10B981]" />
                  <span className="text-xs font-semibold text-white">12-Month Guarantee</span>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== KPI TRUST STRIP ==================== */}
      <section className="relative bg-[#07111F] border-y border-white/[0.07] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: 20, suffix: '+', label: 'Years Experience', sub: 'Domestic & commercial', color: 'text-[#38BDF8]' },
            { value: 5.0, decimals: 1, suffix: '★', label: 'Google Rating', sub: '9 verified reviews', color: 'text-[#FBBF24]' },
            { value: 12, suffix: ' mo', label: 'Work Guarantee', sub: 'Installations & fittings', color: 'text-[#10B981]' },
            { value: 5, suffix: '%', label: 'Blue Light Saving', sub: 'All qualifying works', color: 'text-[#FF8C3B]' },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 0.06} className="text-center lg:text-left">
              <div className={`font-display text-3xl sm:text-4xl font-extrabold ${stat.color}`}>
                <AnimatedCounter
                  target={stat.value}
                  decimals={stat.decimals || 0}
                  suffix={stat.suffix}
                />
              </div>
              <div className="text-sm font-bold text-white mt-1">{stat.label}</div>
              <div className="text-xs text-[#94A3B8]">{stat.sub}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ==================== 3D SERVICES SHOWCASE ==================== */}
      <section className="relative py-20 bg-[#040B14] overflow-hidden">
        <AmbientGlow />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C3B]">
                Expert Plumbing &amp; Heating
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
                Core Services Built Around Reliability
              </h2>
            </div>
            <button
              onClick={() => onNavigate('/services')}
              className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer self-start md:self-auto"
            >
              View All Services
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc, idx) => (
              <Reveal key={svc.id} delay={idx * 0.06}>
                <Tilt3DCard
                  accent={svc.accent}
                  className="glass-panel rounded-2xl overflow-hidden h-full flex flex-col cursor-pointer group"
                >
                  <div
                    onClick={() => setActiveService(svc)}
                    className="flex flex-col h-full"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => e.key === 'Enter' && setActiveService(svc)}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={svc.image}
                        alt={svc.imageAlt}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1322] via-transparent to-transparent" />
                      <span
                        className={`absolute top-3.5 right-3.5 rounded-full px-2.5 py-1 text-[10.5px] font-bold backdrop-blur-md ${
                          svc.accent === 'orange'
                            ? 'bg-[#FF6A00]/85 text-[#040B14]'
                            : 'bg-[#0EA5E9]/85 text-[#040B14]'
                        }`}
                      >
                        {svc.startingPriceLabel}
                      </span>
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-[#FF9A4D] transition-colors">
                          {svc.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#94A3B8] mt-1.5 leading-relaxed">
                          {svc.shortDesc}
                        </p>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/[0.07] text-xs font-semibold">
                        <span className="text-[#38BDF8] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                          Inspect Details <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                        {svc.route && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              onNavigate(svc.route!);
                            }}
                            className="text-[#94A3B8] hover:text-white cursor-pointer"
                          >
                            Fault Guide
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== INTERACTIVE RATES CALCULATOR PREVIEW ==================== */}
      <section className="relative py-20 bg-[#0A1322] border-y border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Transparent Pricing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
              Know Your Rate Before We Arrive
            </h2>
            <p className="text-sm text-[#94A3B8] mt-2">
              Toggle your M25 zone, 20% VAT, and Blue Light Card discount for instant upfront totals.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <RateCalculator
              compact
              onSelectService={(_, summary) => scrollToContact(`Booking enquiry: ${summary}`)}
            />
          </Reveal>
          <div className="text-center mt-6">
            <button
              onClick={() => onNavigate('/rates')}
              className="text-xs font-semibold text-[#38BDF8] hover:text-[#7DD3FC] inline-flex items-center gap-1.5 cursor-pointer"
            >
              View full rate card including Out-of-Hours &amp; billing terms <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== AREAS + POSTCODE CHECKER ==================== */}
      <section className="relative py-20 bg-[#040B14] overflow-hidden">
        <AmbientGlow />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
          <Reveal className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C3B]">
              Local Coverage
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
              Serving Surrey, Hampshire &amp; South West London
            </h2>
            <p className="text-sm text-[#94A3B8] mt-2">
              Enter any GU, KT, SM or SW postcode to confirm your zone and standard rate instantly.
            </p>
          </Reveal>

          <Reveal delay={0.06}>
            <PostcodeChecker
              onNavigate={onNavigate}
              onSelectQuote={(ctx) => scrollToContact(ctx)}
            />
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {AREAS.map((area, idx) => (
              <Reveal key={area.slug} delay={idx * 0.04}>
                <button
                  onClick={() => onNavigate(`/areas-we-cover/${area.slug}`)}
                  className="glass-panel w-full rounded-2xl p-4 text-left hover:border-[#0EA5E9]/50 transition-all group cursor-pointer"
                >
                  <div className="flex items-center justify-between mb-2">
                    <MapPin
                      className={`h-4 w-4 ${
                        area.zone === 'outside' ? 'text-[#0EA5E9]' : 'text-[#FF6A00]'
                      }`}
                    />
                    <span className="text-[10px] font-mono text-[#94A3B8]">
                      {area.zone === 'outside' ? 'Outside M25' : 'Within M25'}
                    </span>
                  </div>
                  <div className="font-bold text-white group-hover:text-[#38BDF8] transition-colors">
                    {area.name}
                  </div>
                  <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                    {area.postcodes.join(', ')}
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== REVIEWS CAROUSEL ==================== */}
      <section className="relative py-20 bg-[#0A1322] border-y border-white/[0.06]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
              Verified Reputation
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
              Rated 5.0 Stars by Homeowners &amp; Landlords
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <ReviewsCarousel />
          </Reveal>
        </div>
      </section>

      {/* ==================== FAQ PREVIEW ==================== */}
      <section className="relative py-20 bg-[#040B14]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Reveal className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              Quick Answers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.06}>
            <FaqAccordion onNavigate={onNavigate} showSearch={false} limit={4} />
          </Reveal>
          <div className="text-center mt-6">
            <button
              onClick={() => onNavigate('/faqs')}
              className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer"
            >
              Browse All Searchable FAQs <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* ==================== CONTACT / ESTIMATE HUB ==================== */}
      <section
        id="estimate-section"
        className="relative py-20 bg-[#07111F] border-t border-white/[0.07] overflow-hidden"
      >
        <AmbientGlow />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C3B]">
                Get In Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1.5">
                Ready to Book or Need Advice?
              </h2>
              <p className="text-sm text-[#94A3B8] mt-3 leading-relaxed">
                Send photos of your boiler, leak or bathroom idea using the form — or reach Stacey
                and the team directly by phone, email, or WhatsApp.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={BUSINESS.phoneHref}
                className="glass-panel flex items-center gap-4 rounded-2xl p-4 hover:border-[#FF6A00]/45 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FF6A00]/15 text-[#FF8C3B]">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">Call Direct</div>
                  <div className="font-phone text-lg text-white">{BUSINESS.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={BUSINESS.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="glass-panel flex items-center gap-4 rounded-2xl p-4 hover:border-[#10B981]/50 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#10B981]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">Fastest Chat</div>
                  <div className="text-sm font-bold text-white">Message us on WhatsApp ↗</div>
                </div>
              </a>

              <a
                href={BUSINESS.emailHref}
                className="glass-panel flex items-center gap-4 rounded-2xl p-4 hover:border-[#0EA5E9]/50 transition-colors"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#38BDF8]">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#94A3B8]">Email</div>
                  <div className="text-sm font-bold text-white break-all">{BUSINESS.email}</div>
                </div>
              </a>
            </div>

            <div className="glass-panel rounded-2xl p-5 space-y-2.5 text-xs">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <Clock className="h-4 w-4 text-[#0EA5E9]" /> Opening Hours
              </div>
              <div className="flex justify-between text-[#CBD5E1]">
                <span>Monday – Friday</span>
                <span className="font-semibold text-white">08:00 – 17:00</span>
              </div>
              <div className="flex justify-between text-[#94A3B8]">
                <span>Saturday &amp; Sunday</span>
                <span>Closed</span>
              </div>
              <p className="pt-2 border-t border-white/10 text-[#94A3B8] leading-relaxed">
                {BUSINESS.hoursNote}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm prefillMessage={prefillMessage} />
          </Reveal>
        </div>
      </section>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
        onRequestQuote={(title) =>
          scrollToContact(`Hello, I'd like a free estimate for: ${title}`)
        }
        onNavigate={onNavigate}
      />
    </>
  );
};
