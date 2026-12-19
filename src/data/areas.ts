export type M25Zone = 'within' | 'outside';

export interface AreaTown {
  slug: string;
  name: string;
  zone: M25Zone;
  region: string;
  postcodes: string[];
  headline: string;
  intro: string;
  highlights: string[];
  nearby: string[];
  image: string;
}

export const AREAS: AreaTown[] = [
  {
    slug: 'guildford',
    name: 'Guildford',
    zone: 'outside',
    region: 'Surrey',
    postcodes: ['GU1', 'GU2', 'GU3', 'GU4', 'GU5'],
    headline: 'Trusted Plumbing & Heating Engineers in Guildford',
    intro:
      'Serving homeowners, landlords and businesses across Guildford (GU1–GU5) with prompt boiler repairs, annual servicing, CP12 certificates, power flushing and complete bathroom installations.',
    highlights: ['Outside M25 value rate (£85 + VAT/hr)', 'Boiler servicing & fault diagnostics', 'Full bathroom & central heating upgrades'],
    nearby: ['Woking', 'Godalming', 'Aldershot', 'Farnham'],
    image: './images/unsplash-uk-homes.jpg',
  },
  {
    slug: 'woking',
    name: 'Woking',
    zone: 'outside',
    region: 'Surrey',
    postcodes: ['GU21', 'GU22', 'GU23', 'GU24'],
    headline: 'Fast Boiler Repairs & Plumbing Services in Woking',
    intro:
      'Reliable Gas Safe registered heating engineers covering Woking and surrounding villages (GU21–GU24). Backed by 20+ years’ experience and a 12-month guarantee on installations.',
    highlights: ['Outside M25 value rate (£85 + VAT/hr)', 'Covers GU21, GU22, GU23 & GU24', 'Unvented hot water cylinders & Megaflo'],
    nearby: ['Guildford', 'Aldershot', 'Farnborough', 'Cobham'],
    image: './images/unsplash-uk-homes.jpg',
  },
  {
    slug: 'aldershot',
    name: 'Aldershot',
    zone: 'outside',
    region: 'Hampshire',
    postcodes: ['GU11', 'GU12'],
    headline: 'Local Plumbers & Boiler Specialists in Aldershot',
    intro:
      '5-star rated by local Aldershot customers for neat pipework, honest advice and dependable boiler installations. Serving GU11, GU12, Farnborough, Farnham and Fleet.',
    highlights: ['Outside M25 value rate (£85 + VAT/hr)', '5-star reviewed locally in GU12', 'Boiler replacements & breakdown callouts'],
    nearby: ['Farnborough', 'Farnham', 'Fleet', 'Guildford'],
    image: './images/unsplash-uk-homes.jpg',
  },
  {
    slug: 'chessington',
    name: 'Chessington',
    zone: 'within',
    region: 'South West London / Surrey Border',
    postcodes: ['KT9'],
    headline: 'Reliable Plumber & Heating Engineer in Chessington',
    intro:
      'Fast, friendly plumbing, heating maintenance, leak detection and boiler services throughout Chessington (KT9) and neighbouring KT postcodes.',
    highlights: ['Within M25 rate (£95 + VAT/hr)', 'Emergency leak & pipe repairs', 'Annual boiler servicing & landlord CP12s'],
    nearby: ['Worcester Park', 'Surbiton', 'Kingston', 'Esher'],
    image: './images/unsplash-bathroom-dark.jpg',
  },
  {
    slug: 'worcester-park',
    name: 'Worcester Park',
    zone: 'within',
    region: 'South West London / Surrey Border',
    postcodes: ['KT4'],
    headline: 'Expert Plumbing & Heating in Worcester Park',
    intro:
      'Recommended by local Worcester Park homeowners for prompt responses and fair pricing. Full domestic & landlord plumbing, boiler servicing and bathroom renovations.',
    highlights: ['Within M25 rate (£95 + VAT/hr)', '5-star reviewed in Worcester Park', 'Gas Safe registered engineers'],
    nearby: ['Sutton', 'Cheam', 'Chessington', 'New Malden'],
    image: './images/unsplash-bathroom-dark.jpg',
  },
  {
    slug: 'sutton',
    name: 'Sutton',
    zone: 'within',
    region: 'South London / Surrey',
    postcodes: ['SM1', 'SM3'],
    headline: 'Gas Safe Plumbers & Heating Engineers in Sutton',
    intro:
      'Covering Sutton (SM1) and Cheam (SM3) with transparent hourly rates, fixed boiler servicing, landlord gas safety inspections and general plumbing repairs.',
    highlights: ['Within M25 rate (£95 + VAT/hr)', 'Landlord CP12 checks (£90 + VAT)', 'Power flushing & radiator balancing'],
    nearby: ['Worcester Park', 'Chessington', 'Wimbledon', 'Raynes Park'],
    image: './images/unsplash-bathroom-dark.jpg',
  },
  {
    slug: 'wimbledon',
    name: 'Wimbledon',
    zone: 'within',
    region: 'South West London',
    postcodes: ['SW19', 'SW20'],
    headline: 'Boiler Repairs & Plumbing Specialists in Wimbledon',
    intro:
      'Providing crisp workmanship and clear communication for Wimbledon (SW19) and Raynes Park (SW20) homeowners, landlords and commercial properties.',
    highlights: ['Within M25 rate (£95 + VAT/hr)', 'Boiler repairs & Megaflo servicing', '12-month installation guarantee'],
    nearby: ['Putney', 'Wandsworth', 'New Malden', 'Worcester Park'],
    image: './images/unsplash-bathroom-dark.jpg',
  },
  {
    slug: 'putney',
    name: 'Putney',
    zone: 'within',
    region: 'South West London',
    postcodes: ['SW15'],
    headline: '5-Star Rated Plumbers & Heating Engineers in Putney',
    intro:
      'Trusted by SW15 residents for clear pre-visit updates, polite engineers and reliable boiler servicing, CP12 certificates and general plumbing solutions.',
    highlights: ['Within M25 rate (£95 + VAT/hr)', '5-star reviewed locally in SW15', 'Residential & landlord support'],
    nearby: ['Wandsworth', 'Wimbledon', 'Barnes', 'Fulham'],
    image: './images/unsplash-bathroom-dark.jpg',
  },
];

// Full verified postcode index from /areas-we-cover + homepage
export interface PostcodeEntry {
  code: string;
  area: string;
  zone: M25Zone;
  townSlug?: string;
}

export const POSTCODE_INDEX: PostcodeEntry[] = [
  // Within M25 — SW London
  { code: 'SW4', area: 'Clapham', zone: 'within' },
  { code: 'SW6', area: 'Fulham', zone: 'within' },
  { code: 'SW11', area: 'Battersea', zone: 'within' },
  { code: 'SW12', area: 'Balham', zone: 'within' },
  { code: 'SW13', area: 'Barnes', zone: 'within' },
  { code: 'SW14', area: 'East Sheen', zone: 'within' },
  { code: 'SW15', area: 'Putney', zone: 'within', townSlug: 'putney' },
  { code: 'SW18', area: 'Wandsworth', zone: 'within' },
  { code: 'SW19', area: 'Wimbledon', zone: 'within', townSlug: 'wimbledon' },
  { code: 'SW20', area: 'Raynes Park', zone: 'within', townSlug: 'wimbledon' },
  // Within M25 — KT & SM
  { code: 'KT1', area: 'Kingston upon Thames', zone: 'within' },
  { code: 'KT2', area: 'Kingston upon Thames', zone: 'within' },
  { code: 'KT3', area: 'New Malden / Kingston', zone: 'within' },
  { code: 'KT4', area: 'Worcester Park', zone: 'within', townSlug: 'worcester-park' },
  { code: 'KT5', area: 'Surbiton', zone: 'within' },
  { code: 'KT6', area: 'Surbiton', zone: 'within' },
  { code: 'KT8', area: 'East / West Molesey', zone: 'within' },
  { code: 'KT9', area: 'Chessington', zone: 'within', townSlug: 'chessington' },
  { code: 'KT10', area: 'Esher', zone: 'within' },
  { code: 'KT11', area: 'Cobham', zone: 'within' },
  { code: 'KT21', area: 'Ashtead / Leatherhead Area', zone: 'within' },
  { code: 'SM1', area: 'Sutton', zone: 'within', townSlug: 'sutton' },
  { code: 'SM3', area: 'Cheam', zone: 'within', townSlug: 'sutton' },
  // Outside M25 — GU
  { code: 'GU1', area: 'Guildford', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU2', area: 'Guildford', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU3', area: 'Guildford', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU4', area: 'Guildford', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU5', area: 'Guildford', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU7', area: 'Godalming', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU8', area: 'Godalming', zone: 'outside', townSlug: 'guildford' },
  { code: 'GU9', area: 'Farnham', zone: 'outside', townSlug: 'aldershot' },
  { code: 'GU10', area: 'Farnham', zone: 'outside', townSlug: 'aldershot' },
  { code: 'GU11', area: 'Aldershot', zone: 'outside', townSlug: 'aldershot' },
  { code: 'GU12', area: 'Aldershot', zone: 'outside', townSlug: 'aldershot' },
  { code: 'GU14', area: 'Farnborough', zone: 'outside', townSlug: 'aldershot' },
  { code: 'GU21', area: 'Woking', zone: 'outside', townSlug: 'woking' },
  { code: 'GU22', area: 'Woking', zone: 'outside', townSlug: 'woking' },
  { code: 'GU23', area: 'Woking', zone: 'outside', townSlug: 'woking' },
  { code: 'GU24', area: 'Woking', zone: 'outside', townSlug: 'woking' },
  { code: 'GU51', area: 'Fleet', zone: 'outside', townSlug: 'aldershot' },
];
