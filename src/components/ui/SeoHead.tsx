import { useEffect } from 'react';
import { BUSINESS } from '../../data/business';

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

export const SeoHead: React.FC<SeoHeadProps> = ({ title, description, path, schema }) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        if (selector.includes('property=')) {
          const prop = selector.match(/property="([^"]+)"/)?.[1];
          if (prop) el.setAttribute('property', prop);
        } else {
          const name = selector.match(/name="([^"]+)"/)?.[1];
          if (name) el.setAttribute('name', name);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', `https://activeph.co.uk${path === '/' ? '/' : `/#${path}`}`);

    // Inject structured JSON-LD
    const scriptId = 'activeph-jsonld';
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const baseBusiness = {
      '@context': 'https://schema.org',
      '@type': 'Plumber',
      name: BUSINESS.name,
      url: 'https://activeph.co.uk/',
      telephone: BUSINESS.phoneDisplay,
      email: BUSINESS.email,
      priceRange: '£85–£135 + VAT/hr',
      sameAs: [BUSINESS.facebook, BUSINESS.instagram, BUSINESS.googleMapsCid],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: BUSINESS.rating,
        reviewCount: BUSINESS.reviewCount,
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '08:00',
          closes: '17:00',
        },
      ],
      areaServed: [
        'Guildford', 'Woking', 'Aldershot', 'Farnborough', 'Farnham', 'Godalming',
        'Sutton', 'Cheam', 'Chessington', 'Worcester Park', 'Kingston', 'Surbiton',
        'Wimbledon', 'Putney', 'Wandsworth', 'Raynes Park', 'Clapham', 'Fulham',
      ],
    };

    const payload = schema ? [baseBusiness, ...(Array.isArray(schema) ? schema : [schema])] : baseBusiness;
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(payload);
    document.head.appendChild(script);
  }, [title, description, path, schema]);

  return null;
};
