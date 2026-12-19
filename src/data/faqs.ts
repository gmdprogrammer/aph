export interface FaqItem {
  id: string;
  category: 'Boilers' | 'Pricing' | 'Coverage' | 'Guarantee';
  question: string;
  answer: string;
  linkLabel?: string;
  linkTo?: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Pricing',
    question: 'How much does a boiler repair cost?',
    answer:
      'The cost depends on the fault and any replacement parts required. Our standard labour rate is £85 + VAT/hr outside the M25 and £95 + VAT/hr within the M25 (minimum 1 hour, then 30-minute increments). We always provide clear, transparent pricing before work begins.',
    linkLabel: 'Open Rate Calculator',
    linkTo: '/rates',
  },
  {
    id: 'faq-2',
    category: 'Boilers',
    question: 'How quickly can you attend a boiler breakdown?',
    answer:
      'We aim to attend as quickly as possible and will advise our earliest availability as soon as you call us on 07346 814212. For urgent out-of-hours issues on evenings or weekends, call directly as we may be able to assist.',
    linkLabel: 'Contact Us',
    linkTo: '/contact-us',
  },
  {
    id: 'faq-3',
    category: 'Boilers',
    question: 'Do you repair all boiler makes and models?',
    answer:
      'Yes, we work on most major boiler manufacturers including Worcester Bosch, Vaillant, Ideal, Baxi and Glow-worm.',
  },
  {
    id: 'faq-4',
    category: 'Boilers',
    question: 'What should I do if my boiler stops working?',
    answer:
      'First check your boiler pressure gauge, thermostat settings and electrical power supply. If the issue persists or you notice a leak or fault code, contact a Gas Safe registered engineer for safe inspection and repair.',
    linkLabel: 'Boiler Fault Guide',
    linkTo: '/services/boiler-repairs',
  },
  {
    id: 'faq-5',
    category: 'Boilers',
    question: 'How often should a boiler be serviced?',
    answer:
      'Your boiler should be serviced once every year by a qualified Gas Safe registered engineer. Annual servicing keeps it safe, efficient and reliable, helps spot wear before it turns into costly repairs, reduces energy bills, and maintains manufacturer warranty cover.',
  },
  {
    id: 'faq-6',
    category: 'Pricing',
    question: 'Do you offer a Blue Light Card discount?',
    answer:
      'Yes — Blue Light Card holders receive a 5% discount on all works. Mention your Blue Light Card when booking or toggle it directly in our Rate Calculator to see the adjusted price.',
    linkLabel: 'Try Discount Toggle',
    linkTo: '/rates',
  },
  {
    id: 'faq-7',
    category: 'Guarantee',
    question: 'What guarantee comes with installations and materials?',
    answer:
      'We provide a 12-month guarantee on our installation and fittings of materials, including bathroom installation services. We also provide free, no-obligation estimates before any installation begins.',
    linkLabel: 'About Our Guarantee',
    linkTo: '/about-us',
  },
  {
    id: 'faq-8',
    category: 'Coverage',
    question: 'Which areas and postcodes do you cover?',
    answer:
      'We cover Surrey, Hampshire and South West London both within the M25 (SW4–SW20, KT1–KT11, KT21, SM1, SM3) and outside the M25 (GU1–GU5, GU7–GU12, GU21–GU24, plus Farnborough and Fleet).',
    linkLabel: 'Check Your Postcode',
    linkTo: '/areas-we-cover',
  },
];
