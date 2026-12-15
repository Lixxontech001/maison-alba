# MAISON ALBA

Clean clinical skincare and botanical hammam formulas designed for barrier comfort and clarity across Doha, the GCC, Canada, and North America.

**Live Production Deployment:** [https://maison-alba-sooty.vercel.app](https://maison-alba-sooty.vercel.app)

---

## Key Features

- **Shopify Storefront API-Mirrored Data Layer:** Zero-latency static TypeScript catalog (`src/data/catalog.ts`) typed directly against Shopify Storefront GraphQL contracts (`Product`, `ProductVariant`, `Collection`, `MoneyV2`, `Metafield`).
- **20-SKU Boutique Catalog with Real Pexels Skincare Photography:** Every product features its own high-resolution Pexels photograph showcasing labeled luxury bottles, droppers, cream jars, and rich editorial settings, paired with full 12 to 20 ingredient INCI lists, disclosed active percentages, panel statistics, and regional reviews.
- **Live Multi-Currency Commerce Engine:** Hydration-safe conversion and formatting across `USD` (`$`), `CAD` (`CA$`, `1.38x`), and `QAR` (`QAR `, `3.64x`), including a currency-reactive `$120 USD` complimentary Express Air shipping threshold.
- **Full Checkout, Gift Notes, Order History & Tracking:** Variant- and cadence-aware cart (`localStorage`) supporting One-Time vs. Auto-Replenish (-15%, every 4/6/8 weeks), promo codes (`WELCOME15`, `LUXURY10`), a persisted gift card note that carries from bag to checkout receipt, client order history (`/account`), and live order tracking lookup (`/track-order`).
- **Routine Finder, Boutiques & Recently Viewed:** 3-question interactive routine consultation (`/routine-finder`) with 1-click full-routine add-to-bag, global boutique & consultation directory (`/boutiques`), and persistent recently viewed strip on PDPs and inside `/account`.
- **URL-Synced Multi-Facet Filtering & Predictive Search:** Shareable `/shop` query-parameter filters (`q`, `category`, `subcategory`, `concern`, `routine`, `sort`), locked SSG collection views (`/collections/[handle]`), and a top-drop weighted predictive search panel.
- **Standard Storefront Essentials:** Skip-to-content accessibility link, timed welcome newsletter popup, subtle collapsible offers tab, GDPR-style cookie consent banner with persistent footer re-opener (`Cookie Preferences`), payment method indicators, social links, and back-to-top control.
- **Typography & Palette:** Warm ivory alabaster (`#FAF7F2`), travertine sand (`#F1EBE1`), velvet burgundy (`#3E0E18`), and brushed champagne gold (`#B89563`) accents paired with `Newsreader`, `Inter`, and `IBM Plex Mono`, sharp `0px` to `2px` geometry, and reduced-motion-aware Framer Motion transitions.
- **Editorial SEO & Structured Data:** Next.js Metadata API (`generateMetadata` per route), Open Graph & Twitter Cards (`/images/pexels/og-maison-alba.jpg`, `1200x630`), Schema.org `Product` JSON-LD on all 20 PDPs, dynamic `sitemap.xml`, `robots.txt`, and SVG monogram favicon (`src/app/icon.svg`).

---

## Tech Stack

- **Framework:** Next.js 15.5 (App Router, React Server Components, SSG)
- **Language:** TypeScript 5 (`strict: true`, zero `any`)
- **UI & Styling:** React 19, Tailwind CSS v4 (`@theme inline` CSS tokens)
- **Typography:** `Newsreader`, `Inter` & `IBM Plex Mono` via `next/font/google`
- **Motion & Icons:** Framer Motion (reduced-motion aware), `lucide-react` (`strokeWidth={1.25}`)
- **State Management:** Zustand 5 with `persist` middleware (`localStorage`)

---

## Project Structure

```text
maison-alba/
├── public/images/
│   ├── *.jpg                   # Core studio bottle, texture, hero & spa assets
│   ├── editorial/              # Bespoke hero campaign & formulation still life
│   └── studio/                 # Bespoke studio bottles & gift sets completing 20/20 SKUs
├── src/
│   ├── app/                    # App Router pages, SSG routes, metadata, icon, sitemap, robots
│   ├── components/
│   │   ├── account/            # Account hub (orders, saved, recent, preferences) & tracking
│   │   ├── cart/               # Slide-out bag, shipping bar, gift note, line items, upsells
│   │   ├── checkout/           # 3-stage checkout, summary panel, confirmation receipt
│   │   ├── contact/            # Validated client inquiry form
│   │   ├── home/               # Campaign hero, marquee, bestsellers, concerns, philosophy, sets, studios
│   │   ├── layout/             # Announcement bar, header, mega-menu, mobile nav, wishlist, footer
│   │   ├── overlays/           # Newsletter popup, offers tab, cookie banner, back-to-top
│   │   ├── partners/           # Validated spa & retail partner intake form
│   │   ├── product/            # Gallery, purchase toggle, accordions, paired row, recently viewed, reviews
│   │   ├── routine/            # 3-step interactive Routine Finder
│   │   ├── search/             # Weighted predictive search panel
│   │   ├── shop/               # ProductCard, ShopClientView, desktop sidebar & mobile filters
│   │   ├── standard/           # Filterable 16-ingredient glossary
│   │   └── ui/                 # Button, Accordion, Drawer, LuxuryField, PageTransition, Price, MotionPrimitives
│   ├── data/                   # 20-SKU catalog, 11 collections, 16 ingredients, navigation config
│   ├── lib/                    # Currency math, promo validator, URL/search filters, SEO, utils
│   ├── store/                  # Cart, orders, recently viewed, wishlist, currency & UI stores
│   └── types/                  # Shopify-mirrored and commerce TypeScript interfaces
├── DESIGN_SYSTEM.md
├── PRD_ARCHITECTURE.md
└── next.config.ts
```

---

## Routes

52 total routes generated at build time:

| Route | Type | Purpose |
|---|---|---|
| `/` | Static | Flagship storefront homepage |
| `/shop` | Static | All 20 products with URL-synced filtering & sort |
| `/collections/[handle]` | SSG (11) | Category, skin concern, and AM/PM routine views |
| `/product/[slug]` | SSG (20) | Product page with Auto-Replenish, INCI, reviews, recently viewed & JSON-LD |
| `/routine-finder` | Static | 3-question consultation returning a 3-step routine |
| `/boutiques` | Static | Flagship boutiques & spa counters across 5 cities |
| `/account` | Static | Orders, saved wishlist, recently viewed, currency & cookie settings |
| `/track-order` | Static | Order lookup & fulfillment progress timeline |
| `/checkout` | Static (`noindex`) | 3-stage checkout simulation with gift card note & receipt |
| `/our-standard` | Static | Brand philosophy, testing standards & excluded list |
| `/ingredients` | Static | Filterable 16-ingredient glossary |
| `/shipping-and-returns` | Static | Express transit, threshold & 30-day returns |
| `/faq` | Static | Categorized accordion FAQ |
| `/contact` | Static | Regional contact details & validated inquiry form |
| `/partners` | Static | Spa & retail partner portal and inquiry form |
| `/privacy` / `/terms` | Static | Legal policy pages |
| `/icon.svg` / `/robots.txt` / `/sitemap.xml` | Static | Favicon, crawl rules & dynamic sitemap |

---

## Local Development

```bash
npm install
npm run dev
```

Typecheck and production build:

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Notes

Checkout, order tracking, account history, contact, and partner intake run client-side as a demonstration storefront. No payment cards are processed or charged.
