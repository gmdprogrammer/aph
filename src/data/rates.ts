export interface RateItem {
  id: string;
  label: string;
  category: 'hourly' | 'fixed' | 'certificate' | 'out-of-hours';
  priceOutsideM25: number;
  priceWithinM25: number;
  description: string;
  badge?: string;
}

export const RATE_ITEMS: RateItem[] = [
  {
    id: 'hourly-standard',
    label: 'Standard Hourly Rate (Mon–Fri, 08:00–17:00)',
    category: 'hourly',
    priceOutsideM25: 85,
    priceWithinM25: 95,
    description: 'Minimum 1-hour charge. After the first hour, billed fairly in 30-minute increments.',
    badge: 'Most Common',
  },
  {
    id: 'boiler-service',
    label: 'Annual Boiler Service (Fixed Charge)',
    category: 'fixed',
    priceOutsideM25: 85,
    priceWithinM25: 95,
    description: 'Full Gas Safe inspection, safety tests, flue & ventilation check, and cleaning where needed.',
    badge: 'Fixed Price',
  },
  {
    id: 'cp12-1-2',
    label: 'Landlord Gas Safety Certificate (CP12) — 1–2 Appliances',
    category: 'certificate',
    priceOutsideM25: 90,
    priceWithinM25: 90,
    description: 'Official annual Gas Safety Inspection and digital CP12 certificate for up to 2 gas appliances.',
  },
  {
    id: 'cp12-3',
    label: 'Landlord Gas Safety Certificate (CP12) — 3 Appliances',
    category: 'certificate',
    priceOutsideM25: 110,
    priceWithinM25: 110,
    description: 'Comprehensive inspection and CP12 certification covering 3 gas appliances in one visit.',
  },
  {
    id: 'ooh-hourly',
    label: 'Out-of-Hours / Emergency Rate (Evenings & Weekends)',
    category: 'out-of-hours',
    priceOutsideM25: 125,
    priceWithinM25: 135,
    description: 'Minimum 1-hour charge. Please call 07346 814212 directly to check engineer availability outside standard Mon–Fri hours.',
    badge: 'Subject to Availability',
  },
];

export const RATE_TERMS = [
  'All base prices listed are exclusive of VAT (20%) — use the toggle above to view exact VAT-inclusive totals.',
  'After the first hour, labour is charged in transparent 30-minute increments.',
  'Blue Light Card holders receive a 5% discount on all works.',
  'All payments are due on receipt of invoice.',
  'Parking charges (where applicable) will be added to the final invoice.',
  'Free, no-obligation estimates are provided for boiler & bathroom installations and larger upgrades.',
];
