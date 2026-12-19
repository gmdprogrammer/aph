import React from 'react';
import { BUSINESS } from '../data/business';
import { SeoHead } from '../components/ui/SeoHead';
import { AmbientGlow } from '../components/motion/AmbientGlow';
import { Reveal } from '../components/motion/Reveal';

interface LegalPageProps {
  type: 'privacy' | 'cookies' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ type }) => {
  const content = {
    privacy: {
      title: 'Privacy Policy',
      path: '/privacy-policy',
      sections: [
        {
          h: 'Who We Are',
          p: `${BUSINESS.name} (Company No: ${BUSINESS.companyNo}, VAT No: ${BUSINESS.vatNo}). Contact: ${BUSINESS.email} or ${BUSINESS.phoneDisplay}.`,
        },
        {
          h: 'Information You Provide',
          p: 'When you request an estimate, email us, or message us via WhatsApp, we collect your name, phone number, email address, postcode/enquiry details and any optional images you share in order to respond to your service request.',
        },
        {
          h: 'How We Use Your Data',
          p: 'We use your enquiry details strictly to provide estimates, schedule engineering visits, issue invoices or Gas Safety Certificates (CP12), and send optional updates if you explicitly opt in.',
        },
        {
          h: 'Your UK GDPR Rights',
          p: `You have the right to request access, correction or deletion of your personal data at any time by emailing ${BUSINESS.email}.`,
        },
      ],
    },
    cookies: {
      title: 'Cookie Policy',
      path: '/cookie-policy',
      sections: [
        {
          h: 'How We Use Cookies & Local Storage',
          p: 'This website uses essential browser storage solely to remember your cookie consent preference and ensure smooth interface state.',
        },
        {
          h: 'Optional Analytics',
          p: 'Optional analytics cookies are disabled unless you choose "Accept All" on the cookie preferences banner. You can change your choice at any time from the footer.',
        },
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      path: '/terms-and-conditions',
      sections: [
        {
          h: 'Rates & VAT',
          p: 'Published hourly rates (£85/hr outside M25, £95/hr within M25) and fixed service/CP12 prices are exclusive of VAT (20%). Minimum 1-hour charge applies; subsequent time is billed in 30-minute increments.',
        },
        {
          h: 'Payments & Parking',
          p: 'All payments are due on receipt of invoice. Applicable parking charges will be added to the invoice where required.',
        },
        {
          h: '12-Month Guarantee',
          p: 'We provide a 12-month guarantee on our installation and fittings of materials, including bathroom installation services.',
        },
        {
          h: 'Blue Light Card Discount',
          p: 'Valid Blue Light Card holders receive a 5% discount on all qualifying works when presented upon booking/completion.',
        },
      ],
    },
  }[type];

  return (
    <>
      <SeoHead
        title={`${content.title} | ${BUSINESS.name}`}
        description={`${content.title} for ${BUSINESS.name} (Company No: ${BUSINESS.companyNo}).`}
        path={content.path}
      />
      <section className="relative pt-32 pb-20 bg-[#040B14] overflow-hidden">
        <AmbientGlow />
        <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="glass-panel rounded-3xl p-7 sm:p-10 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
                Legal Information
              </span>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                {content.title}
              </h1>
              <p className="text-xs text-[#94A3B8] mt-1">Last updated: December 2026</p>
            </div>
            <div className="space-y-5 text-sm text-[#CBD5E1] leading-relaxed">
              {content.sections.map((s) => (
                <div key={s.h} className="space-y-1.5">
                  <h2 className="text-base font-bold text-white">{s.h}</h2>
                  <p>{s.p}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
};
