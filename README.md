# White Smile Jerusalem — Local SEO + AI Visibility Engine

Production-ready Next.js 14 website for a teeth whitening clinic in Jerusalem.

## Stack

- Next.js 14 (App Router, SSG)
- TypeScript
- TailwindCSS
- next-intl (French `/fr` + Hebrew `/he` with RTL)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000/fr](http://localhost:3000/fr) or [http://localhost:3000/he](http://localhost:3000/he)

## Deploy

### Vercel

```bash
npx vercel
```

### Cloudflare Pages

Build command: `npm run build`  
Output directory: `.next` (use `@cloudflare/next-on-pages` adapter) or deploy via Vercel for zero-config.

## SEO & AI Files

| File | Purpose |
|------|---------|
| `/public/llms.txt` | AI-readable business summary for LLM crawlers |
| `/public/structured-data.json` | Machine-readable business JSON |
| `/app/sitemap.ts` | Auto-generated multilingual sitemap |
| `/app/robots.ts` | Robots.txt with sitemap reference |
| JSON-LD in layout | LocalBusiness + DentalClinic schema on every page |

## Business Config (NAP)

Edit `lib/business.ts` to update name, address, phone, hours — changes propagate to schema, footer, llms.txt references, and all pages.

## Pages

- `/fr` — Home
- `/fr/services` — Services
- `/fr/pricing` — Pricing
- `/fr/contact` — Contact
- `/fr/about-business` — About (local authority page)
- `/he/*` — Hebrew equivalents (RTL)

## Before Production

1. Update phone, address or hours in `lib/business.ts` if they change
2. Sync NAP with Google Business Profile
3. Add real before/after photos
4. Add `/public/og-image.jpg` (1200×630)
5. Update `BUSINESS.url` to your live domain
