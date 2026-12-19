export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string[];
  highlights: string[];
  startingPriceLabel: string;
  accent: 'orange' | 'blue';
  image: string;
  imageAlt: string;
  route?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'boiler-repairs',
    title: 'Boiler Breakdowns & Repairs',
    shortDesc: 'Accurate fault-finding and lasting repairs across all major boiler brands.',
    fullDesc: [
      'When your boiler stops working, displays a fault code, loses pressure, or starts leaking, our Gas Safe registered engineers diagnose the root cause methodically using modern diagnostic equipment.',
      'We repair all major manufacturers including Worcester Bosch, Vaillant, Ideal, Baxi and Glow-worm — giving you clear, honest pricing before any work begins.',
    ],
    highlights: [
      'No heating or hot water diagnostics',
      'Pressure loss, leaks & noisy boilers',
      'Fault codes & thermostat issues',
      'Frozen condensate pipes & radiator balancing',
    ],
    startingPriceLabel: 'From £85 + VAT/hr',
    accent: 'orange',
    image: './images/unsplash-boiler.jpg',
    imageAlt: 'Heating engineer inspecting copper pipework and domestic boiler components',
    route: '/services/boiler-repairs',
  },
  {
    id: 'boiler-servicing',
    title: 'Annual Boiler Servicing',
    shortDesc: 'Thorough safety inspections, flue checks and efficiency tuning to protect warranties.',
    fullDesc: [
      'Annual servicing keeps your heating system safe, efficient and reliable throughout the year. Every service covers safety checks, key component testing, flue and ventilation inspection, and cleaning where required.',
      'Regular servicing reduces the risk of unexpected winter breakdowns, extends appliance lifespan and helps maintain your manufacturer’s warranty.',
    ],
    highlights: [
      'Full flue, ventilation & combustion safety checks',
      'Component inspection & internal cleaning',
      'Helps maintain manufacturer warranty',
      'Fixed transparent pricing within & outside M25',
    ],
    startingPriceLabel: 'From £85 + VAT',
    accent: 'blue',
    image: './images/service-boiler-service.jpg',
    imageAlt: 'Gas Safe engineer carrying out annual boiler service with inspection clipboard',
  },
  {
    id: 'cp12-certificates',
    title: 'Landlord Gas Safety (CP12)',
    shortDesc: 'Certified annual inspections helping landlords meet UK legal obligations.',
    fullDesc: [
      'We carry out comprehensive Gas Safety Inspections for landlords and letting agents across Surrey, Hampshire and South West London, issuing official Landlord Gas Safety Certificates (CP12).',
      'Transparent tiered pricing covers 1–2 appliances or 3 appliances — with optional combined boiler servicing discounts.',
    ],
    highlights: [
      '1–2 appliances: £90 + VAT',
      '3 appliances: £110 + VAT',
      'Clear communication before & after visit',
      'Fast digital documentation for landlords',
    ],
    startingPriceLabel: '£90 + VAT',
    accent: 'orange',
    image: './images/unsplash-thermostat.jpg',
    imageAlt: 'Sleek matte-black smart heating thermostat mounted on stone wall displaying 21 degrees',
  },
  {
    id: 'unvented-cylinders',
    title: 'Unvented Hot Water Cylinders',
    shortDesc: 'Installation, Megaflo servicing, repairs and mains-pressure upgrades.',
    fullDesc: [
      'Our certified engineers install, service, repair and replace unvented hot water cylinders including Megaflo units, domestic cylinders and immersion heaters.',
      'Enjoy reliable, balanced mains-pressure hot water across every shower and tap in your property with safe discharge and pressure-relief compliance.',
    ],
    highlights: [
      'Megaflo & unvented cylinder servicing',
      'Immersion heater & valve replacements',
      'New cylinder upgrades for higher flow',
      'Full safety & expansion vessel checks',
    ],
    startingPriceLabel: 'Request Free Estimate',
    accent: 'blue',
    image: './images/service-unvented-cylinder.jpg',
    imageAlt: 'Engineer installing unvented hot water cylinder with precision copper pipework',
  },
  {
    id: 'general-plumbing',
    title: 'General Plumbing & Maintenance',
    shortDesc: 'Domestic & commercial repairs for leaks, burst pipes, taps, toilets and showers.',
    fullDesc: [
      'From dripping taps and blocked sinks to burst pipes, power flushing, radiator upgrades and commercial plumbing maintenance, we deliver neat, reliable workmanship backed by our 12-month guarantee.',
      'We use dependable parts from trusted manufacturers to ensure every repair lasts.',
    ],
    highlights: [
      'Leak detection & burst pipe repairs',
      'Taps, toilets, sinks & shower repairs',
      'Central heating repairs & power flushing',
      'Domestic, landlord & commercial clients',
    ],
    startingPriceLabel: 'From £85 + VAT/hr',
    accent: 'blue',
    image: './images/service-general-plumbing.jpg',
    imageAlt: 'Plumber tightening chrome sink waste pipework with professional wrench',
  },
  {
    id: 'installations',
    title: 'Boiler & Bathroom Installations',
    shortDesc: 'Energy-efficient new boilers and complete start-to-finish bathroom renovations.',
    fullDesc: [
      'Whether upgrading an ageing boiler for a modern, energy-efficient system or transforming an entire bathroom from strip-out to final finish, we manage every detail with minimal disruption.',
      'All installation work and fittings of materials carry our 12-month workmanship guarantee.',
    ],
    highlights: [
      'Full boiler replacements & neat copper pipework',
      'Complete bathroom strip-out & installation',
      'Top-tier materials from trusted manufacturers',
      '12-month guarantee & free no-obligation quote',
    ],
    startingPriceLabel: 'Free Site Estimate',
    accent: 'orange',
    image: './images/service-boiler-bathroom-install.jpg',
    imageAlt: 'Modern renovated bathroom suite alongside a neatly installed boiler with copper pipework',
  },
];

export const BOILER_FAULTS = [
  { title: 'No Heating or Hot Water', desc: 'Faulty diverter valves, airlocks, pumps, motorised valves or PCB failures diagnosed accurately.' },
  { title: 'Low Boiler Pressure', desc: 'System leaks, faulty pressure relief valves (PRV) or expansion vessel recharge checks.' },
  { title: 'Boiler Leaks & Drips', desc: 'Safe inspection of internal seals, heat exchangers, pipe joints and condensate traps.' },
  { title: 'Digital Fault Codes', desc: 'Fast fault code decoding for Worcester Bosch, Vaillant, Ideal, Baxi and Glow-worm boilers.' },
  { title: 'Noisy or Banging Boilers', desc: 'Diagnosing kettling, trapped air, sludge build-up and failing circulation pumps.' },
  { title: 'Frozen Condensate Pipes', desc: 'Safe thawing and protective pipe insulation to prevent repeat winter lockouts.' },
  { title: 'Pilot Light & Ignition Issues', desc: 'Electrode, gas valve, flame sensor and flue safety troubleshooting.' },
  { title: 'Thermostat & Control Faults', desc: 'Wireless thermostat pairing, programmer resets and smart heating upgrades.' },
  { title: 'Cold Radiators', desc: 'System balancing, TRV replacements, bleeding and full power flushing.' },
];
