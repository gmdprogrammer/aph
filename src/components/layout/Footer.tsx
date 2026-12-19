import React from 'react';
import { Phone, Mail, MessageCircle, MapPin, Star, ShieldCheck, ExternalLink } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { BUSINESS } from '../../data/business';
import { AREAS } from '../../data/areas';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookiePrefs: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCookiePrefs }) => (
  <footer className="relative bg-[#03070D] border-t border-white/[0.08] pt-16 pb-24">
    <div className="mx-auto max-w-7xl px-4 sm:px-6">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 pb-12 border-b border-white/[0.08]">
        {/* Brand Column */}
        <div className="space-y-4">
          <button onClick={() => onNavigate('/')} className="cursor-pointer block">
            <BrandLogo variant="stacked" />
          </button>
          <p className="text-xs text-[#94A3B8] leading-relaxed max-w-xs">
            Trusted independent plumbing and heating specialists with over {BUSINESS.experienceYears} years&apos;
            experience across Surrey, Hampshire and South West London.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#CBD5E1]">
            <ShieldCheck className="h-4 w-4 text-[#10B981]" />
            <span>Gas Safe Registered Engineers</span>
          </div>
          <a
            href={BUSINESS.googleMapsCid}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.04] border border-white/10 px-3 py-1.5 text-xs text-white hover:border-[#FF6A00]/50 transition-colors"
          >
            <Star className="h-3.5 w-3.5 fill-[#FBBF24] text-[#FBBF24]" />
            <span className="font-bold">5.0</span>
            <span className="text-[#94A3B8]">({BUSINESS.reviewCount} Google Reviews)</span>
            <ExternalLink className="h-3 w-3 text-[#94A3B8]" />
          </a>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm text-[#94A3B8]">
            {[
              { label: 'Home', path: '/' },
              { label: 'About Us & Guarantee', path: '/about-us' },
              { label: 'All Services', path: '/services' },
              { label: 'Boiler Repairs Guide', path: '/services/boiler-repairs' },
              { label: 'Rates & VAT Calculator', path: '/rates' },
              { label: 'Customer Testimonials', path: '/testimonials' },
              { label: 'FAQs', path: '/faqs' },
              { label: 'Contact & Estimate', path: '/contact-us' },
            ].map((item) => (
              <li key={item.path}>
                <button
                  onClick={() => onNavigate(item.path)}
                  className="hover:text-[#FF8C3B] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Areas Column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Areas Covered</h4>
          <ul className="grid grid-cols-2 gap-x-2 gap-y-2.5 text-sm text-[#94A3B8]">
            {AREAS.map((area) => (
              <li key={area.slug}>
                <button
                  onClick={() => onNavigate(`/areas-we-cover/${area.slug}`)}
                  className="inline-flex items-center gap-1.5 hover:text-[#38BDF8] transition-colors cursor-pointer"
                >
                  <MapPin className="h-3 w-3 shrink-0 text-[#0EA5E9]" />
                  <span>{area.name}</span>
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => onNavigate('/areas-we-cover')}
            className="mt-4 text-xs font-semibold text-[#38BDF8] hover:underline cursor-pointer"
          >
            Check your postcode →
          </button>
        </div>

        {/* Contact Column */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Direct Contact</h4>
          <div className="space-y-3 text-sm">
            <a href={BUSINESS.phoneHref} className="flex items-center gap-2.5 text-white font-semibold hover:text-[#FF8C3B] transition-colors">
              <Phone className="h-4 w-4 text-[#FF6A00]" />
              <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
            </a>
            <a href={BUSINESS.emailHref} className="flex items-center gap-2.5 text-[#CBD5E1] hover:text-white transition-colors break-all">
              <Mail className="h-4 w-4 text-[#0EA5E9] shrink-0" />
              <span>{BUSINESS.email}</span>
            </a>
            <a
              href={BUSINESS.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2.5 text-[#10B981] hover:text-[#34D399] font-medium transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>Message us on WhatsApp</span>
            </a>
          </div>
          <div className="mt-4 rounded-xl bg-white/[0.03] border border-white/[0.08] p-3 text-xs text-[#94A3B8] space-y-1">
            <div className="font-semibold text-white">{BUSINESS.hoursSummary}</div>
            <div>Closed weekends &amp; bank holidays (emergency calls considered).</div>
          </div>
          <div className="mt-4 flex items-center gap-2.5">
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] border border-white/10 text-xs font-bold text-[#CBD5E1] hover:border-[#0EA5E9] hover:text-white transition-colors"
            >
              f
            </a>
            <a
              href={BUSINESS.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.05] border border-white/10 text-xs font-bold text-[#CBD5E1] hover:border-[#FF6A00] hover:text-white transition-colors"
            >
              ig
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Row */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
        <div className="text-center sm:text-left space-y-1">
          <div>
            &copy; {new Date().getFullYear()} {BUSINESS.name} &mdash; All Rights Reserved.
          </div>
          <div className="text-[#94A3B8]">
            Company No: <span className="font-mono text-white/80">{BUSINESS.companyNo}</span>
            <span className="mx-2">&bull;</span>
            VAT No: <span className="font-mono text-white/80">{BUSINESS.vatNo}</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => onNavigate('/privacy-policy')} className="hover:text-white transition-colors cursor-pointer">
            Privacy Policy
          </button>
          <button onClick={() => onNavigate('/cookie-policy')} className="hover:text-white transition-colors cursor-pointer">
            Cookie Policy
          </button>
          <button onClick={() => onNavigate('/terms-and-conditions')} className="hover:text-white transition-colors cursor-pointer">
            Terms
          </button>
          <button onClick={onOpenCookiePrefs} className="hover:text-[#FF8C3B] transition-colors cursor-pointer">
            Cookie Preferences
          </button>
        </div>
      </div>
    </div>
  </footer>
);
