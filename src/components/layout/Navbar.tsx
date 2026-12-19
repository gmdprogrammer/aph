import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, ChevronDown, Menu, Flame, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { BUSINESS } from '../../data/business';
import { AREAS } from '../../data/areas';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenMobile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, onOpenMobile }) => {
  const [scrolled, setScrolled] = useState(false);
  const [areasOpen, setAreasOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinkClass = (active: boolean) =>
    `relative text-[13.5px] font-medium transition-colors cursor-pointer py-1 ${
      active ? 'text-white' : 'text-[#CBD5E1] hover:text-white'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Subtle Top Announcement Strip */}
      <div
        className={`w-full overflow-hidden transition-all duration-300 bg-[#07111F]/95 border-b border-white/[0.06] ${
          scrolled ? 'max-h-0 opacity-0 border-b-0' : 'max-h-10 opacity-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 text-[11px] text-[#CBD5E1]">
          <div className="flex items-center gap-2 truncate">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            <span className="font-semibold text-white">5.0 ★ Google Rated</span>
            <span className="hidden sm:inline text-white/40">&bull;</span>
            <span className="hidden sm:inline">Gas Safe Registered Engineers</span>
            <span className="text-white/40">&bull;</span>
            <button
              onClick={() => onNavigate('/rates')}
              className="text-[#FF8C3B] hover:text-[#FFB37B] font-semibold transition-colors cursor-pointer"
            >
              Blue Light Card: 5% Off All Works
            </button>
          </div>
          <a
            href={BUSINESS.emailHref}
            className="hidden md:inline text-[#94A3B8] hover:text-white transition-colors"
          >
            {BUSINESS.email}
          </a>
        </div>
      </div>

      {/* Floating Glass Pill Navigation Bar */}
      <div className={`mx-auto max-w-7xl px-3 sm:px-6 transition-all duration-300 ${scrolled ? 'pt-2.5' : 'pt-3.5'}`}>
        <nav
          aria-label="Primary navigation"
          className={`glass-nav flex items-center justify-between rounded-full transition-all duration-300 ${
            scrolled ? 'px-4 py-2 shadow-2xl' : 'px-5 py-2.5'
          }`}
        >
          {/* Logo */}
          <button
            onClick={() => onNavigate('/')}
            aria-label="Active Plumbing and Heating Home"
            className="cursor-pointer focus:outline-none"
          >
            <BrandLogo variant="compact" />
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-6">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                onClick={() => onNavigate('/services')}
                className={`${navLinkClass(currentPath.startsWith('/services'))} inline-flex items-center gap-1`}
              >
                Services
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                {currentPath.startsWith('/services') && (
                  <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
                )}
              </button>
              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-72"
                  >
                    <div className="rounded-2xl bg-[#0A1525]/98 backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] p-2 space-y-1">
                      <button
                        onClick={() => { onNavigate('/services'); setServicesOpen(false); }}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/[0.06] transition-colors cursor-pointer"
                      >
                        <ShieldCheck className="h-4 w-4 text-[#0EA5E9] shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-white">All 6 Services</div>
                          <div className="text-[11px] text-[#94A3B8]">Boilers, CP12, cylinders &amp; bathrooms</div>
                        </div>
                      </button>
                      <button
                        onClick={() => { onNavigate('/services/boiler-repairs'); setServicesOpen(false); }}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-white/[0.06] transition-colors cursor-pointer"
                      >
                        <Flame className="h-4 w-4 text-[#FF6A00] shrink-0" />
                        <div>
                          <div className="text-sm font-semibold text-white">Boiler Fault Guide</div>
                          <div className="text-[11px] text-[#94A3B8]">Common breakdowns &amp; diagnostics</div>
                        </div>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => onNavigate('/rates')} className={navLinkClass(currentPath === '/rates')}>
              Rates
              {currentPath === '/rates' && (
                <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </button>

            {/* Areas Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setAreasOpen(true)}
              onMouseLeave={() => setAreasOpen(false)}
            >
              <button
                onClick={() => onNavigate('/areas-we-cover')}
                className={`${navLinkClass(currentPath.startsWith('/areas-we-cover'))} inline-flex items-center gap-1`}
              >
                Areas
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${areasOpen ? 'rotate-180' : ''}`} />
                {currentPath.startsWith('/areas-we-cover') && (
                  <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
                )}
              </button>
              <AnimatePresence>
                {areasOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[360px]"
                  >
                    <div className="rounded-2xl bg-[#0A1525]/98 backdrop-blur-xl border border-white/15 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.9)] p-3">
                      <div className="flex items-center justify-between px-2 pb-2 mb-2 border-b border-white/10">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8]">
                          Coverage Areas (8 Towns)
                        </span>
                        <button
                          onClick={() => { onNavigate('/areas-we-cover'); setAreasOpen(false); }}
                          className="text-[11px] font-semibold text-[#38BDF8] hover:underline cursor-pointer"
                        >
                          Postcode Checker →
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-1">
                        {AREAS.map((area) => (
                          <button
                            key={area.slug}
                            onClick={() => {
                              onNavigate(`/areas-we-cover/${area.slug}`);
                              setAreasOpen(false);
                            }}
                            className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-[#E2E8F0] hover:bg-white/[0.07] transition-colors cursor-pointer"
                          >
                            <MapPin
                              className={`h-3.5 w-3.5 shrink-0 ${
                                area.zone === 'outside' ? 'text-[#0EA5E9]' : 'text-[#FF6A00]'
                              }`}
                            />
                            <span className="font-medium">{area.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button onClick={() => onNavigate('/testimonials')} className={navLinkClass(currentPath === '/testimonials')}>
              Reviews
              {currentPath === '/testimonials' && (
                <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </button>

            <button onClick={() => onNavigate('/faqs')} className={navLinkClass(currentPath === '/faqs')}>
              FAQs
              {currentPath === '/faqs' && (
                <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </button>

            <button onClick={() => onNavigate('/about-us')} className={navLinkClass(currentPath === '/about-us')}>
              About
              {currentPath === '/about-us' && (
                <motion.span layoutId="nav-active" className="absolute -bottom-0.5 left-0 right-0 h-[2px] rounded-full bg-[#FF6A00]" />
              )}
            </button>
          </div>

          {/* Right CTA Cluster */}
          <div className="flex items-center gap-2.5">
            <a
              href={BUSINESS.phoneHref}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold text-[#E2E8F0] hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#0EA5E9]" />
              <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
            </a>

            <button
              onClick={() => onNavigate('/contact-us')}
              className="btn-primary-glow hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] cursor-pointer"
            >
              Get Estimate
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              onClick={onOpenMobile}
              aria-label="Open menu"
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full bg-white/[0.06] border border-white/12 text-white hover:bg-white/12 transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
