# Active Plumbing and Heating LTD — Redesigned Website

Modern, responsive website redesign for **Active Plumbing and Heating LTD** (`https://activeph.co.uk/`) built with **React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion, and Lucide Icons**.

## Features

- **Unified Design System:** Deep obsidian-navy (`#040B14`) aesthetic with signature water-blue (`#0EA5E9`) and flame-orange (`#FF6A00`) accents, frosted glass panels, and consistent rounded geometry.
- **Redesigned Brand Logo:** Clean, non-seasonal evolution of the original pipe-"A" / water droplet / flame emblem.
- **Balanced Scroll & 3D Motion:** Spring scroll-progress rail, mouse-tracking 3D hero stage with floating trust badges, 3D tilt spotlight service/area cards, parallax depth, animated KPI counters, and full `prefers-reduced-motion` support.
- **Workable Interactive Tools:**
  - Live **Rate & VAT Calculator** (Within/Outside M25, Excl./Inc. 20% VAT, Blue Light Card `-5%` toggle)
  - Instant **Postcode Coverage Checker** (longest-prefix-first lookup across GU, KT, SM, and SW postcodes)
  - Unified **Estimate / Contact Form** with inline validation, drag-and-drop photo previews, and URL-encoded WhatsApp & Email handoff (ready for an optional Formspree/Web3Forms endpoint in `src/data/business.ts`)
  - **Floating WhatsApp Button** (fixed bottom-right on desktop/tablet; sticky bottom bar on mobile)
  - **9-Review Google Carousel** with direct Maps CID links
  - **Searchable FAQ Accordion** with category filters and `FAQPage` JSON-LD schema
  - **Cookie Preferences Manager** persisted in `localStorage`
- **Multi-Page Architecture (21 Routes):** Home, About, Services, Boiler Repairs Fault Guide, Rates, Areas We Cover + 8 town pages (Guildford, Woking, Aldershot, Chessington, Worcester Park, Sutton, Wimbledon, Putney), Testimonials, FAQs, Contact, Privacy Policy, Cookie Policy, and Terms & Conditions.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` folder directly to **Netlify**, **Vercel**, **Cloudflare Pages**, or **GitHub Pages**.

## Configuration

Update business contact details, hours, or an optional form backend URL (`formEndpoint`) in [`src/data/business.ts`](src/data/business.ts).
