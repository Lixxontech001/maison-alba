# MAISON ALBA

Clean clinical skincare and botanical hammam formulas engineered for barrier integrity and clarity across Doha, the GCC, Canada, and North America.

**Live Production Deployment:** [https://maison-alba-sooty.vercel.app](https://maison-alba-sooty.vercel.app)

---

## Architectural Highlights

- **Shopify Storefront API-Mirrored Data Layer:** Zero-latency static TypeScript catalog (`src/data/catalog.ts`) typed directly against Shopify Storefront GraphQL contracts (`Product`, `ProductVariant`, `Collection`, `MoneyV2`, `Metafield`), enabling direct client replacement without refactoring UI components.
- **Complete 20-SKU Clinical Catalog:** Five primary categories, fifteen subcategories, four skin concerns, two daily routines (`AM Defense` / `PM Recovery`), full 12–20 ingredient INCI lists, disclosed active concentrations, independent panel statistics, and verified buyer reviews across Doha, Dubai, Toronto, Montreal, Vancouver, and New York.
- **Live Multi-Currency Commerce Engine:** Hydration-safe conversion and formatting across `USD` (`$`), `CAD` (`CA$`, `1.38x`), and `QAR` (`QAR `, `3.64x`), including a currency-reactive `$120 USD` equivalent complimentary Express Air shipping threshold.
- **Auto-Replenish & Promo Code Engine:** Variant- and cadence-aware cart persistence (`localStorage` composite `lineId`) supporting One-Time vs. Auto-Replenish (-15%, every 4/6/8 weeks), contextual paired-product upsells, and validated promo codes (`WELCOME15`, `LUXURY10`).
- **URL-Synced Multi-Facet Filtering & Predictive Search:** Shareable `/shop` query-parameter filters (`q`, `category`, `subcategory`, `concern`, `routine`, `sort`), locked SSG collection views (`/collections/[handle]`), and a full-width top-drop predictive search panel (`Enter` submit, arrow-key navigation, `/shop?q=...` full results) scoring titles/subtitles, active molecules, full INCI lists, and skin concerns.
- **Haute Parfumerie & Clinical Luxury Palette & Motion:** Warm ivory alabaster (`#FAF7F2`), honed travertine sand (`#F1EBE1`), deep velvet burgundy (`#3E0E18`), and brushed champagne gold (`#B89563`) accents paired with `Newsreader` / `Inter` / `IBM Plex Mono` typography, sharp `0px–2px` geometry, and reduced-motion-aware Framer Motion choreography (header scroll progress bar, `PageTransition`, `MaskReveal`, `ParallaxFrame`, `ClinicalStatBar`, `SlidingTabUnderline`, `layout` grid reordering).
- **375px Mobile-First Ergonomics:** Interactive 3-chapter campaign hero with touch-swipe, Ken Burns drift, and champagne gold chapter timers; balanced 2-column vertical grids on mobile (zero side-scrolling product carousels); 2-tier sliding mobile navigation menu; open-canvas mobile filter sheet; floating-label `LuxuryField` inputs across checkout, contact, and partners; swipeable PDP gallery with directional slide transitions; `IntersectionObserver` sticky mobile Add-to-Bag bar; and always-open categorized footer links.
- **Editorial SEO & Structured Data:** Next.js Metadata API (`generateMetadata` per route), Open Graph & Twitter Cards (`/images/og-preview.jpg`), escaped Schema.org `Product` JSON-LD on all 20 PDPs, dynamic `sitemap.xml` (41 public URLs), `robots.txt` disallowing `/checkout`, and SVG monogram favicon (`src/app/icon.svg`).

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
│   │   ├── checkout/           # 3-stage checkout, animated progress bar, summary panel, receipt view
│   │   ├── contact/            # Validated client inquiry form
│   │   ├── home/               # 3-chapter campaign hero, diamond marquee, bestsellers, concerns, velvet burgundy philosophy + ritual strip, sets, Doha & Toronto experience stage
│   │   ├── layout/             # Announcement bar, opaque header + gold scroll bar, mega-menu, 2-tier mobile nav, wishlist, velvet burgundy footer
│   │   ├── partners/           # Validated B2B spa & retail intake form
│   │   ├── product/            # Swipeable gallery, purchase toggle, accordions with clinical bars, paired row, reviews, sticky ATC
│   │   ├── search/             # Full-width top-drop weighted predictive search panel
│   │   ├── shop/               # ProductCard, URL-synced ShopClientView, sidebar & open-canvas mobile filter sheet
│   │   ├── standard/           # Filterable 16-molecule clinical & botanical ingredient glossary
│   │   └── ui/                 # Button, Accordion, Drawer, LuxuryField, PageTransition, Price, RatingStars, Reveal, MotionPrimitives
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

48 total routes generated at build time (41 indexed URLs in `sitemap.xml`):

| Route | Type | Purpose |
|---|---|---|
| `/` | Static | Flagship editorial homepage |
| `/shop` | Static | All 20 formulas with URL-synced multi-facet filtering & sort |
| `/collections/[handle]` | SSG (11) | Category, skin concern, and AM/PM routine collection views |
| `/product/[slug]` | SSG (20) | High-converting PDP with Auto-Replenish, clinical bars, INCI list, reviews & JSON-LD |
| `/checkout` | Static (`noindex`) | 3-stage validated checkout simulation + `MA-2026-XXXX` receipt |
| `/our-standard` | Static | Brand philosophy, testing standards & excluded ingredients |
| `/ingredients` | Static | Filterable 16-molecule clinical & botanical ingredient glossary |
| `/shipping-and-returns` | Static | North America & Qatar/GCC transit, threshold & 30-day returns |
| `/faq` | Static | Categorized hairline accordion FAQ |
| `/contact` | Static | Regional contact details & validated client inquiry form |
| `/partners` | Static | Hospitality, spa & retail B2B portal and validated inquiry form |
| `/privacy` | Static | Privacy policy |
| `/terms` | Static | Terms of service |
| `/icon.svg` / `/robots.txt` / `/sitemap.xml` | Static | Favicon, crawl rules & dynamic sitemap |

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

Checkout, contact, and partner intake submissions run entirely client-side as a demonstration experience; no real payment cards are processed or charged.
