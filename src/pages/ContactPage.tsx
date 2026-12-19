import React from 'react';
import { Phone, Mail, MessageCircle, Clock } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';
import { ContactForm } from '../components/features/ContactForm';

interface ContactPageProps {
  prefillMessage: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ prefillMessage }) => (
  <>
    <SeoHead
      title="Contact Us & Free Estimate | Active Plumbing and Heating LTD"
      description="Contact Active Plumbing and Heating LTD on 07346 814212, Stacey@activeph.co.uk or WhatsApp. Free no-obligation estimates and response within 48 hours."
      path="/contact-us"
    />
    <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
      <AmbientGlow variant="hero" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6">
        <Reveal className="max-w-3xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#FF8C3B]">
            Direct Enquiry Hub
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-white mt-2">
            Contact <span className="text-gradient-brand">Active Plumbing &amp; Heating</span>
          </h1>
          <p className="text-base text-[#94A3B8] mt-3">
            Fill in the form below and we will get back to you within {BUSINESS.responseSla}. Alternatively, call us directly on {BUSINESS.phoneDisplay}.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7">
            <ContactForm prefillMessage={prefillMessage} />
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 space-y-4">
            <a href={BUSINESS.phoneHref} className="glass-panel flex items-center gap-4 rounded-2xl p-5 hover:border-[#FF6A00]/45 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FF6A00]/15 text-[#FF8C3B]">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-[#94A3B8]">Telephone</div>
                <div className="font-phone text-xl text-white">{BUSINESS.phoneDisplay}</div>
              </div>
            </a>

            <a href={BUSINESS.emailHref} className="glass-panel flex items-center gap-4 rounded-2xl p-5 hover:border-[#0EA5E9]/45 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0EA5E9]/15 text-[#38BDF8]">
                <Mail className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-[#94A3B8]">Direct Email</div>
                <div className="text-base font-bold text-white break-all">{BUSINESS.email}</div>
              </div>
            </a>

            <a href={BUSINESS.whatsappHref} target="_blank" rel="noreferrer" className="glass-panel flex items-center gap-4 rounded-2xl p-5 hover:border-[#10B981]/50 transition-colors">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#10B981]/15 text-[#10B981]">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <div className="text-xs text-[#94A3B8]">WhatsApp</div>
                <div className="text-base font-bold text-white">Message us on WhatsApp ↗</div>
              </div>
            </a>

            <div className="glass-panel rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 font-bold text-white">
                <Clock className="h-4 w-4 text-[#0EA5E9]" /> Working Hours
              </div>
              <div className="space-y-1.5 text-xs">
                {BUSINESS.hoursDetail.map((row) => (
                  <div key={row.day} className="flex justify-between gap-2">
                    <span className="text-[#CBD5E1]">{row.day}</span>
                    <span className={row.open ? 'text-white font-semibold' : 'text-[#64748B]'}>
                      {row.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="pt-2 border-t border-white/10 text-[11px] text-[#94A3B8] leading-relaxed">
                {BUSINESS.hoursNote}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  </>
);
