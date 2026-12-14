# MAISON ALBA

Clean clinical skincare and botanical hammam rituals engineered for barrier integrity, luminosity, and dermal longevity across Doha, the GCC, Canada, and North America.

**Live Production Deployment:** [https://maison-alba-sooty.vercel.app](https://maison-alba-sooty.vercel.app)

---

## Architectural Highlights

- **Shopify Storefront API-Mirrored Data Layer:** Zero-latency static TypeScript catalog (`src/data/catalog.ts`) typed directly against Shopify Storefront GraphQL contracts (`Product`, `ProductVariant`, `Collection`, `MoneyV2`, `Metafield`), enabling direct client replacement without refactoring UI components.
- **Complete 20-SKU Clinical Catalog:** Five primary categories, fifteen subcategories, four skin concerns, two circadian routines (`AM Defense` / `PM Recovery`), full 12–20 ingredient INCI ledgers, disclosed active concentrations, independent panel statistics, and verified buyer reviews across Doha, Dubai, Toronto, Montreal, Vancouver, and New York.
- **Live Multi-Currency Commerce Engine:** Hydration-safe conversion and formatting across `USD` (`$`), `CAD` (`CA$`, `1.38x`), and `QAR` (`QAR `, `3.64x`), including a currency-reactive `$120 USD` equivalent complimentary Express Air shipping threshold.
- **Auto-Replenish & Promo Code Engine:** Variant- and cadence-aware cart persistence (`localStorage` composite `lineId`) supporting One-Time vs. Auto-Replenish (-15%, every 4/6/8 weeks), contextual paired-product upsells, and validated privilege codes (`WELCOME15`, `LUXURY10`).
- **URL-Synced Multi-Facet Filtering & Predictive Search:** Shareable `/shop` query-parameter filters (`category`, `subcategory`, `concern`, `routine`, `sort`), locked SSG collection views (`/collections/[handle]`), and weighted client search scoring titles/subtitles, active molecules, full INCI lists, and skin concerns.
- **375px Mobile-First Ergonomics:** Dual-asset responsive hero (`hero-mobile.jpg` / `hero-desktop.jpg`), `IntersectionObserver` sticky mobile Add-to-Bag bar on PDPs, swipeable mobile gallery with pagination dots, full-height `100dvh` safe-area slide-over drawers, and collapsible mobile checkout order summary.
- **Editorial SEO & Structured Data:** Next.js Metadata API (`generateMetadata` per route), Open Graph & Twitter Cards (`/images/og-preview.jpg`), escaped Schema.org `Product` JSON-LD on all 20 PDPs, dynamic `sitemap.xml` (35 public URLs), `robots.txt` disallowing `/checkout`, and SVG monogram favicon (`src/app/icon.svg`).

---

## Tech Stack

- **Framework:** Next.js 15.5 (App Router, React Server Components, SSG)
- **Language:** TypeScript 5 (`strict: true`, zero `any`)
- **UI & Styling:** React 19, Tailwind CSS v4 (`@theme inline` CSS tokens), sharp `0px–2px` geometry
- **Typography:** `Newsreader`, `Inter` & `IBM Plex Mono` via `next/font/google`
- **Motion & Icons:** Framer Motion (`[0.22, 1, 0.36, 1]` editorial easing, reduced-motion aware), `lucide-react` (`strokeWidth={1.25}`)
- **State Management:** Zustand 5 with `persist` middleware (`localStorage`)

---

## Project Structure

```text
maison-alba/
├── public/images/              # 15 local editorial & studio photography assets
├── src/
│   ├── app/                    # App Router pages, SSG routes, metadata, icon, sitemap, robots
│   ├── components/
│   │   ├── cart/               # Slide-out bag, shipping bar, line items, upsells
│   │   ├── checkout/           # 3-stage checkout, summary panel, receipt view
│   │   ├── home/               # Hero, trust strip, bestsellers, concerns, philosophy, sets, partners
│   │   ├── layout/             # Announcement bar, header, mega-menu, mobile nav, wishlist, footer
│   │   ├── partners/           # Validated B2B spa & retail intake form
│   │   ├── product/            # Gallery, purchase toggle, accordions, paired row, reviews, sticky ATC
│   │   ├── search/             # Weighted predictive search drawer
│   │   ├── shop/               # ProductCard, URL-synced ShopClientView, sidebar & mobile filter drawer
│   │   ├── standard/           # Filterable 16-molecule clinical & botanical glossary
│   │   └── ui/                 # Button, Accordion, Drawer, Price, RatingStars, Reveal
│   ├── data/                   # 20-SKU catalog, 11 collections, 16 ingredients, navigation config
│   ├── lib/                    # Currency math, promo validator, URL/search filters, SEO, utils
│   ├── store/                  # Cart, Wishlist, Currency, and ephemeral UI drawer stores
│   └── types/                  # Shopify-mirrored and commerce TypeScript interfaces
├── DESIGN_SYSTEM.md
├── PRD_ARCHITECTURE.md
└── next.config.ts
```

---

## Routes

| Route | Type | Purpose |
|---|---|---|
| `/` | Static | Flagship editorial homepage |
| `/shop` | Static | All 20 formulations with URL-synced multi-facet filtering & sort |
| `/collections/[handle]` | SSG (11) | Category, skin concern, and AM/PM routine collection views |
| `/product/[slug]` | SSG (20) | High-converting PDP with Auto-Replenish, INCI ledger, reviews & JSON-LD |
| `/checkout` | Static (`noindex`) | 3-stage validated luxury checkout simulation + `MA-2026-XXXX` receipt |
| `/our-standard` | Static | Brand manifesto, testing standards, excluded ledger & 16-molecule glossary |
| `/partners` | Static | Hospitality, spa & retail B2B portal and validated inquiry form |
| `/sitemap.xml` / `/robots.txt` | Static | Dynamic sitemap & crawl rules |

---

## Local Development

```bash
npm install
npm run dev
```

Production build and type verification:

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Notes

Checkout and partner intake submissions run entirely client-side as a demonstration experience; no real payment cards are processed or charged.
