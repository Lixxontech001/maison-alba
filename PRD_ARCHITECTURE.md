\# MAISON ALBA — Product Requirements \& Technical Architecture Specification



\*\*Brand:\*\* MAISON ALBA (Clean Clinical Skincare \& Botanical Rituals)  

\*\*Target Production URL:\*\* `https://maison-alba.vercel.app`  

\*\*Target Markets:\*\* Qatar (GCC) \& Canada / North America  

\*\*Visual \& Functional Benchmarks:\*\* Allies of Skin (clinical transparency, concentration callouts, structured PDP accordions) × Counter (warm editorial minimalism, deep burgundy luxury accents, Brand/Spa Partner elevation) × Aesop (tactile apothecary restraint).



\---



\## 1. Technology Stack \& Engineering Guardrails



\- \*\*Framework:\*\* Next.js 15+ (App Router, React Server Components by default, `'use client'` strictly at interactive leaf boundaries).

\- \*\*Language:\*\* TypeScript (`"strict": true`, zero `any`, exhaustive discriminated unions).

\- \*\*Styling:\*\* Tailwind CSS + CSS Custom Properties (`DESIGN\_SYSTEM.md` is the single source of truth).

\- \*\*Fonts:\*\* `next/font/google` — `Cormorant\_Garamond` (`400, 500, 600`, normal + italic) and `Plus\_Jakarta\_Sans` (`300, 400, 500, 600`).

\- \*\*Motion:\*\* Framer Motion (`\[0.22, 1, 0.36, 1]` editorial easing, `prefers-reduced-motion` compliant).

\- \*\*Icons:\*\* `lucide-react` exclusively (`strokeWidth={1.25}`). Zero emojis across UI, data, or copy.

\- \*\*Client State \& Persistence:\*\* Zustand (`persist` middleware backed by `localStorage`) for Cart, Wishlist, and Currency; ephemeral Zustand store for Drawers (Cart, Search, Mobile Nav, Mobile Filters).

\- \*\*Data Architecture:\*\* Static, zero-latency TypeScript catalog (`src/data/catalog.ts`) structured to mirror \*\*Shopify Storefront API GraphQL types\*\* (`Product`, `ProductVariant`, `Collection`, `MoneyV2`, `Metafield`), enabling drop-in replacement with a live Shopify Storefront GraphQL client without refactoring UI components.

\- \*\*Images:\*\* 100% local assets inside `/public/images/` rendered via `next/image` with explicit `sizes` and `priority` on above-the-fold hero visuals. Zero external image hotlinks.

\- \*\*SEO \& Social Sharing:\*\* Next.js Metadata API (`generateMetadata` per route) with Open Graph (`/images/og-preview.jpg`, `1200x630`), Twitter Card (`summary\_large\_image`), canonical URLs, JSON-LD `Product` schema on PDPs, `sitemap.ts`, and `robots.ts`.



\---



\## 2. Complete Next.js App Router Folder Tree



```text

maison-alba/

├── PRD\_ARCHITECTURE.md

├── DESIGN\_SYSTEM.md

├── next.config.ts

├── tsconfig.json

├── package.json

├── public/

│   └── images/

│       ├── hero-desktop.jpg

│       ├── hero-mobile.jpg

│       ├── og-preview.jpg

│       ├── editorial-philosophy.jpg

│       ├── editorial-partners.jpg

│       ├── prod-cleanser-bottle.jpg

│       ├── prod-essence-bottle.jpg

│       ├── prod-serum-dropper.jpg

│       ├── prod-serum-peptide.jpg

│       ├── prod-cream-jar.jpg

│       ├── prod-eye-tube.jpg

│       ├── prod-body-oil.jpg

│       ├── prod-hammam-jar.jpg

│       ├── prod-ritual-set.jpg

│       └── swatch-serum-texture.jpg

└── src/

&#x20;   ├── app/

&#x20;   │   ├── layout.tsx                      # Fonts, Metadata, Global Chrome, Drawers

&#x20;   │   ├── globals.css                     # Design tokens, Tailwind directives, hairline utilities

&#x20;   │   ├── page.tsx                        # Editorial Flagship Homepage

&#x20;   │   ├── not-found.tsx                   # Custom editorial 404 page

&#x20;   │   ├── sitemap.ts                      # Dynamic sitemap (collections + 20 products)

&#x20;   │   ├── robots.ts                       # Robots config

&#x20;   │   ├── shop/

&#x20;   │   │   └── page.tsx                    # All-catalog shop with URL-synced multi-facet filters

&#x20;   │   ├── collections/

&#x20;   │   │   └── \[handle]/

&#x20;   │   │       └── page.tsx                # Pre-filtered editorial collection page

&#x20;   │   ├── product/

&#x20;   │   │   └── \[slug]/

&#x20;   │   │       └── page.tsx                # High-converting PDP + JSON-LD + Sticky Mobile ATC

&#x20;   │   ├── checkout/

&#x20;   │   │   └── page.tsx                    # Multi-step luxury checkout + Order Confirmation

&#x20;   │   ├── our-standard/

&#x20;   │   │   └── page.tsx                    # Brand manifesto, clinical standards \& Ingredient Glossary

&#x20;   │   └── partners/

&#x20;   │       └── page.tsx                    # Spa, Salon \& Retail Partner B2B portal + intake form

&#x20;   ├── types/

&#x20;   │   ├── shopify.ts                      # Shopify Storefront API-mirrored catalog types

&#x20;   │   └── commerce.ts                     # Cart, Currency, Promo, Checkout, Filter, Partner types

&#x20;   ├── data/

&#x20;   │   ├── catalog.ts                      # Complete 20-SKU catalog with clinical metafields \& reviews

&#x20;   │   ├── collections.ts                  # Primary Categories, Concerns, Routines \& Curated Collections

&#x20;   │   ├── ingredients.ts                  # Interactive Clinical \& Botanical Ingredient Glossary

&#x20;   │   └── navigation.ts                   # Header links, Mega-Menu config, Announcement slides, Footer

&#x20;   ├── store/

&#x20;   │   ├── useCartStore.ts                 # Variant-aware cart, Auto-Replenish, Promo Engine

&#x20;   │   ├── useWishlistStore.ts             # Persistent Saved Rituals

&#x20;   │   ├── useCurrencyStore.ts             # Live USD / CAD / QAR state

&#x20;   │   └── useUIStore.ts                   # Drawer states (cart, search, mobileNav, mobileFilters, wishlist)

&#x20;   ├── lib/

&#x20;   │   ├── currency.ts                     # Conversion rates, formatting, free-shipping math

&#x20;   │   ├── promo.ts                        # Promo validation (WELCOME15, LUXURY10) \& calculation

&#x20;   │   ├── filters.ts                      # Pure catalog filter/sort + URLSearchParams serializer

&#x20;   │   ├── seo.ts                          # Shared metadata \& JSON-LD builders

&#x20;   │   └── utils.ts                        # cn() class merger, order ref generator

&#x20;   └── components/

&#x20;       ├── ui/

&#x20;       │   ├── Button.tsx                  # Primary Burgundy, Outline, Ghost, Editorial Link

&#x20;       │   ├── Accordion.tsx               # Hairline Framer Motion accordion

&#x20;       │   ├── Drawer.tsx                  # Accessible slide-over shell (scroll-lock, Escape key)

&#x20;       │   ├── Price.tsx                   # Currency-reactive tabular-nums price display

&#x20;       │   ├── RatingStars.tsx             # Minimal star indicator (lucide-react)

&#x20;       │   └── Reveal.tsx                  # Restrained scroll fade-up wrapper

&#x20;       ├── layout/

&#x20;       │   ├── AnnouncementBar.tsx         # Rotating top luxury strip (currency-aware threshold)

&#x20;       │   ├── Header.tsx                  # Sticky editorial header + right utility bar

&#x20;       │   ├── MegaMenu.tsx                # Desktop 4-column dropdown with Featured Product Card

&#x20;       │   ├── MobileNavDrawer.tsx         # 375px thumb-first accordion navigation drawer

&#x20;       │   ├── CurrencySwitcher.tsx        # USD / CAD / QAR compact dropdown

&#x20;       │   ├── WishlistDrawer.tsx          # Saved Rituals quick-access drawer

&#x20;       │   └── Footer.tsx                  # 4-column editorial footer + validated newsletter

&#x20;       ├── search/

&#x20;       │   └── PredictiveSearchDrawer.tsx  # Live search by title, active ingredient, INCI, or concern

&#x20;       ├── cart/

&#x20;       │   ├── CartDrawer.tsx              # Slide-out bag with shipping bar, upsells, promo, subtotal

&#x20;       │   ├── ShippingProgressBar.tsx     # Dynamic $120 USD equivalent free express shipping bar

&#x20;       │   ├── CartLineItem.tsx            # Variant, subscription badge, quantity stepper, remove

&#x20;       │   └── CartUpsellStrip.tsx         # "Complete Your Ritual" 1-click contextual add-ons

&#x20;       ├── home/

&#x20;       │   ├── HeroSection.tsx             # Responsive dual-asset editorial hero (mobile + desktop)

&#x20;       │   ├── TrustStrip.tsx              # 4-pillar clinical \& botanical credentials bar

&#x20;       │   ├── BestsellersSection.tsx      # Curated studio grid/carousel with Quick-Add

&#x20;       │   ├── SkinConcernGrid.tsx         # 4-column editorial concern selector

&#x20;       │   ├── PhilosophySplit.tsx         # Asymmetrical science + botanicals split + stat counters

&#x20;       │   ├── CuratedSetsSection.tsx      # Ritual Sets \& Duos merchandising with savings badge

&#x20;       │   └── PartnerBanner.tsx           # Spa, Salon \& Retail Partner editorial callout

&#x20;       ├── shop/

&#x20;       │   ├── ProductCard.tsx             # Studio card, hover image swap, size quick-add, wishlist

&#x20;       │   ├── ShopClientView.tsx          # URL-synced filter bar, active chips, sort, product grid

&#x20;       │   ├── FilterSidebar.tsx           # Desktop facet rail (Category, Subcategory, Concern, Routine)

&#x20;       │   └── MobileFilterDrawer.tsx      # 375px slide-over filter drawer with Apply/Clear footer

&#x20;       ├── product/

&#x20;       │   ├── ProductDetailClient.tsx     # Main PDP controller (variant, subscribe mode, ATC)

&#x20;       │   ├── ProductGallery.tsx          # Desktop thumbnail rail + mobile swipeable gallery dots

&#x20;       │   ├── PurchaseModeToggle.tsx      # One-Time vs. Auto-Replenish \& Save 15% + cadence

&#x20;       │   ├── ProductAccordions.tsx       # Actives, Full INCI, Ritual, Clinical Results, Shipping

&#x20;       │   ├── PairedRitualSection.tsx     # "Pairs Well With" cross-sell row

&#x20;       │   ├── ReviewsSection.tsx          # Rating breakdown + verified customer review list

&#x20;       │   └── StickyMobileATC.tsx         # IntersectionObserver bottom bar on mobile

&#x20;       ├── checkout/

&#x20;       │   ├── CheckoutClient.tsx          # 3-stage validated flow (Contact/Ship, Delivery, Payment)

&#x20;       │   ├── OrderSummaryPanel.tsx       # Itemized cart, promo code box, dynamic shipping \& tax

&#x20;       │   └── OrderConfirmationView.tsx   # Luxury receipt view with MA-2026-XXXX reference

&#x20;       ├── standard/

&#x20;       │   └── IngredientGlossaryClient.tsx# Interactive filterable clinical \& botanical glossary

&#x20;       └── partners/

&#x20;           └── PartnerInquiryForm.tsx      # Validated B2B Spa/Retail intake + confirmation state

```



\---



\## 3. Shopify-Mirrored TypeScript Interfaces



\### `src/types/shopify.ts`



```typescript

export type CurrencyCode = 'USD' | 'CAD' | 'QAR';



export interface MoneyV2 {

&#x20; /\*\* Base catalog price stored in USD; converted dynamically via lib/currency.ts \*/

&#x20; amount: number;

&#x20; currencyCode: CurrencyCode;

}



export interface ImageNode {

&#x20; url: string; // Always local /images/... path

&#x20; altText: string;

&#x20; width: number;

&#x20; height: number;

}



export interface SEO {

&#x20; title: string;

&#x20; description: string;

}



export type CategoryHandle =

&#x20; | 'cleansers-essences'

&#x20; | 'clinical-serums-actives'

&#x20; | 'moisturizers-barrier-balms'

&#x20; | 'body-hammam-rituals'

&#x20; | 'curated-sets-duos';



export type SubcategoryHandle =

&#x20; | 'gel-cleansers'

&#x20; | 'exfoliating-toners'

&#x20; | 'micellar-oils'

&#x20; | 'vitamin-c-brightening'

&#x20; | 'retinoids-renewal'

&#x20; | 'peptides-barrier'

&#x20; | 'daily-emulsions'

&#x20; | 'night-recovery-creams'

&#x20; | 'eye-lip-care'

&#x20; | 'botanical-exfoliants'

&#x20; | 'nourishing-body-oils'

&#x20; | 'mineral-clays'

&#x20; | 'discovery-kits'

&#x20; | 'am-pm-regimens'

&#x20; | 'gift-editions';



export type SkinConcernHandle =

&#x20; | 'barrier-repair'

&#x20; | 'radiance-uneven-tone'

&#x20; | 'deep-hydration'

&#x20; | 'firming-renewal';



export type RoutineStep = 'am-defense' | 'pm-recovery';



export type SkinType =

&#x20; | 'Dry'

&#x20; | 'Dehydrated'

&#x20; | 'Sensitive'

&#x20; | 'Combination'

&#x20; | 'Oily'

&#x20; | 'Mature'

&#x20; | 'All Skin Types';



export interface ClinicalActive {

&#x20; name: string;

&#x20; concentration: string; // e.g., "20%", "0.1%", "12% Complex"

&#x20; function: string;

&#x20; origin: 'Clinical Bio-Active' | 'Botanical Extract' | 'Mineral Complex';

}



export interface ClinicalStudyStat {

&#x20; percentage: number; // e.g., 94

&#x20; claim: string;      // e.g., "saw visibly brighter, more even-toned skin in 28 days"

&#x20; sampleSize: string; // e.g., "Independent 42-subject clinical panel"

}



export interface ProductReview {

&#x20; id: string;

&#x20; author: string;

&#x20; location: string; // e.g., "Doha, QA", "Toronto, CA", "Vancouver, CA", "New York, US"

&#x20; verifiedBuyer: boolean;

&#x20; rating: 4 | 5;

&#x20; skinType: SkinType;

&#x20; title: string;

&#x20; body: string;

&#x20; date: string; // ISO date string

}



export interface ProductMetafields {

&#x20; clinicalBadge: string; // Short tag on cards, e.g., "20% L-ASCORBIC + FERULIC"

&#x20; keyActives: ClinicalActive\[];

&#x20; inciList: string\[];

&#x20; skinTypes: SkinType\[];

&#x20; skinConcerns: SkinConcernHandle\[];

&#x20; routineSteps: RoutineStep\[];

&#x20; clinicalHeadline: string; // e.g., "94% saw visibly firmer, brighter skin in 28 days"

&#x20; clinicalStats: ClinicalStudyStat\[];

&#x20; applicationRitual: {

&#x20;   timing: 'AM' | 'PM' | 'AM \& PM' | '2-3x Weekly';

&#x20;   stepOrder: string; // e.g., "Step 2 — Treat"

&#x20;   instructions: string;

&#x20; };

&#x20; textureProfile: string;

&#x20; scentProfile: string;

&#x20; pairedProductHandles: string\[]; // 3 complementary SKU handles

&#x20; autoReplenishEligible: boolean;

&#x20; autoReplenishDiscountPercent: number; // 15

&#x20; bundleSavingsUsd?: number; // Populated for Curated Sets \& Duos

&#x20; reviews: ProductReview\[];

}



export interface ProductVariant {

&#x20; id: string; // Shopify GID format: "gid://shopify/ProductVariant/ma-001-30"

&#x20; sku: string;

&#x20; title: string; // e.g., "30ml / 1.0 fl oz"

&#x20; volumeShort: string; // e.g., "30ml"

&#x20; price: MoneyV2;

&#x20; compareAtPrice?: MoneyV2;

&#x20; availableForSale: boolean;

&#x20; quantityAvailable: number;

&#x20; selectedOptions: Array<{ name: 'Size' | 'Edition'; value: string }>;

&#x20; image?: ImageNode;

}



export interface Product {

&#x20; id: string; // Shopify GID format: "gid://shopify/Product/ma-001"

&#x20; handle: string; // URL slug

&#x20; title: string;

&#x20; subtitle: string; // Clinical active descriptor

&#x20; vendor: 'MAISON ALBA';

&#x20; productType: string;

&#x20; categoryHandle: CategoryHandle;

&#x20; subcategoryHandle: SubcategoryHandle;

&#x20; description: string;

&#x20; tags: string\[];

&#x20; featuredImage: ImageNode;

&#x20; hoverImage: ImageNode;

&#x20; images: ImageNode\[];

&#x20; variants: ProductVariant\[];

&#x20; metafields: ProductMetafields;

&#x20; ratingSummary: {

&#x20;   average: number;

&#x20;   count: number;

&#x20; };

&#x20; isBestseller: boolean;

&#x20; bestsellerRank: number;

&#x20; isNewArrival?: boolean;

&#x20; seo: SEO;

}



export interface Collection {

&#x20; id: string; // "gid://shopify/Collection/..."

&#x20; handle: string;

&#x20; title: string;

&#x20; eyebrow: string;

&#x20; description: string;

&#x20; type: 'category' | 'concern' | 'routine' | 'curated';

&#x20; image: ImageNode;

&#x20; subcategories?: Array<{

&#x20;   handle: SubcategoryHandle;

&#x20;   label: string;

&#x20; }>;

&#x20; seo: SEO;

}

```



\### `src/types/commerce.ts`



```typescript

import { CurrencyCode, ImageNode, CategoryHandle, SubcategoryHandle, SkinConcernHandle, RoutineStep } from './shopify';



export type PurchaseMode = 'one-time' | 'subscribe';

export type DeliveryCadenceWeeks = 4 | 6 | 8;



export interface CartItem {

&#x20; /\*\* Composite key: `${variantId}\_\_${purchaseMode}\_\_${deliveryCadenceWeeks ?? 0}` \*/

&#x20; lineId: string;

&#x20; productId: string;

&#x20; productHandle: string;

&#x20; variantId: string;

&#x20; sku: string;

&#x20; title: string;

&#x20; subtitle: string;

&#x20; variantLabel: string;

&#x20; unitPriceUsd: number; // Base variant USD price before subscription discount

&#x20; quantity: number;

&#x20; image: ImageNode;

&#x20; purchaseMode: PurchaseMode;

&#x20; deliveryCadenceWeeks?: DeliveryCadenceWeeks;

&#x20; subscriptionDiscountPercent: number; // 15 when subscribe, 0 when one-time

}



export interface PromoCodeDefinition {

&#x20; code: 'WELCOME15' | 'LUXURY10';

&#x20; discountPercent: number;

&#x20; label: string;

&#x20; description: string;

}



export interface AppliedPromo {

&#x20; code: PromoCodeDefinition\['code'];

&#x20; discountPercent: number;

&#x20; label: string;

}



export type SortOption = 'featured' | 'bestselling' | 'price-asc' | 'price-desc';



export interface FilterState {

&#x20; category?: CategoryHandle;

&#x20; subcategory?: SubcategoryHandle;

&#x20; concern?: SkinConcernHandle;

&#x20; routine?: RoutineStep;

&#x20; sort: SortOption;

}



export interface ShippingAddress {

&#x20; email: string;

&#x20; firstName: string;

&#x20; lastName: string;

&#x20; phone: string;

&#x20; addressLine1: string;

&#x20; addressLine2?: string;

&#x20; city: string;

&#x20; region: string;

&#x20; postalCode: string;

&#x20; country: 'United States' | 'Canada' | 'Qatar' | 'United Arab Emirates' | 'United Kingdom';

}



export type DeliveryMethod = 'standard' | 'express';



export interface OrderRecord {

&#x20; orderReference: string; // e.g., "MA-2026-4918"

&#x20; createdAt: string;

&#x20; currency: CurrencyCode;

&#x20; items: CartItem\[];

&#x20; shippingAddress: ShippingAddress;

&#x20; deliveryMethod: DeliveryMethod;

&#x20; subtotalUsd: number;

&#x20; subscriptionSavingsUsd: number;

&#x20; promoCode: AppliedPromo | null;

&#x20; promoDiscountUsd: number;

&#x20; shippingUsd: number;

&#x20; totalUsd: number;

}



export interface PartnerInquiry {

&#x20; fullName: string;

&#x20; roleTitle: string;

&#x20; businessName: string;

&#x20; businessType:

&#x20;   | 'Luxury Hotel Spa'

&#x20;   | 'Independent Spa / Hammam'

&#x20;   | 'Dermatology / Medspa Clinic'

&#x20;   | 'Department Store / Luxury Retail'

&#x20;   | 'Regional Distributor';

&#x20; region: 'Qatar \& GCC' | 'Canada' | 'United States' | 'Europe / UK' | 'Other International';

&#x20; email: string;

&#x20; phone: string;

&#x20; website?: string;

&#x20; locationsOrRooms: '1-3' | '4-10' | '11-25' | '25+';

&#x20; requestDiscoveryKit: boolean;

&#x20; notes: string;

}

```



\---



\## 4. Complete 20-SKU Product Manifest



Every primary category, subcategory (15 total), skin concern (4 total), and routine step (AM/PM) is populated with realistic clinical-luxury SKUs. Prices listed are base `USD` (auto-converted to `CAD` and `QAR` in UI).



\### Category 1: Cleansers \& Essences (`cleansers-essences`)



| # | Product Name \& Handle | Subcategory | Concerns | Routine | Variants (USD / SKU) | Key Actives | Clinical Result Callout | Images (Primary / Hover) |

|---|---|---|---|---|---|---|---|---|

| 1 | \*\*Micro-Enzyme Purifying Gel Cleanser\*\* (`micro-enzyme-purifying-gel-cleanser`) | Gel Cleansers (`gel-cleansers`) | Radiance \& Uneven Tone, Barrier Repair | AM \& PM | `100ml` $48 (`MA-CLN-01-100`), `200ml` $78 (`MA-CLN-01-200`) | 2% PHA (Gluconolactone), Papain Enzyme, 1% Panthenol | 96% reported refined pores without post-wash tightness | `prod-cleanser-bottle.jpg` / `swatch-serum-texture.jpg` |

| 2 | \*\*Silk Amino Barrier Wash\*\* (`silk-amino-barrier-wash`) | Gel Cleansers (`gel-cleansers`) | Barrier Repair, Deep Hydration | AM \& PM | `100ml` $52 (`MA-CLN-02-100`), `200ml` $84 (`MA-CLN-02-200`) | 5% Silk Amino Acids, 1% Ectoin, Colloidal Oat Lipid | 98% of sensitive-skin subjects maintained intact lipid barrier after 14 days | `prod-cleanser-bottle.jpg` / `editorial-philosophy.jpg` |

| 3 | \*\*7% Glycolic \& PHA Resurfacing Essence\*\* (`glycolic-pha-resurfacing-essence`) | Exfoliating Toners (`exfoliating-toners`) | Radiance \& Uneven Tone, Firming \& Renewal | PM Recovery | `100ml` $64 (`MA-CLN-03-100`), `200ml` $105 (`MA-CLN-03-200`) | 5% Glycolic Acid, 2% Gluconolactone, Centella Asiatica | 91% saw smoother skin texture and visible luminosity in 21 days | `prod-essence-bottle.jpg` / `swatch-serum-texture.jpg` |

| 4 | \*\*Camellia \& Squalane Micellar Melting Oil\*\* (`camellia-squalane-micellar-oil`) | Micellar Oils (`micellar-oils`) | Deep Hydration, Barrier Repair | PM Recovery | `100ml` $58 (`MA-CLN-04-100`), `200ml` $96 (`MA-CLN-04-200`) | 15% Sugarcane Squalane, Japanese Camellia, 0.5% Bisabolol | 99% dissolved mineral SPF and long-wear pigment in a single rinse | `prod-essence-bottle.jpg` / `prod-body-oil.jpg` |



\### Category 2: Clinical Serums \& Actives (`clinical-serums-actives`)



| # | Product Name \& Handle | Subcategory | Concerns | Routine | Variants (USD / SKU) | Key Actives | Clinical Result Callout | Images (Primary / Hover) |

|---|---|---|---|---|---|---|---|---|

| 5 | \*\*20% L-Ascorbic + Ferulic Radiance Concentrate\*\* (`20-vitamin-c-ferulic-radiance-concentrate`) | Vitamin C \& Brightening (`vitamin-c-brightening`) | Radiance \& Uneven Tone, Firming \& Renewal | AM Defense | `30ml` $118 (`MA-SRM-05-30`), `50ml` $168 (`MA-SRM-05-50`) | 20% L-Ascorbic Acid, 0.5% Ferulic Acid, 1% Alpha-Tocopherol | 94% saw visibly firmer, brighter skin in 28 days | `prod-serum-dropper.jpg` / `swatch-serum-texture.jpg` |

| 6 | \*\*10% Tranexamic + Niacinamide Tone Corrector\*\* (`tranexamic-niacinamide-tone-corrector`) | Vitamin C \& Brightening (`vitamin-c-brightening`) | Radiance \& Uneven Tone, Barrier Repair | AM \& PM | `30ml` $98 (`MA-SRM-06-30`), `50ml` $142 (`MA-SRM-06-50`) | 5% Tranexamic Acid, 5% Niacinamide, 2% Alpha Arbutin | 89% showed clinically reduced stubborn dark spots after 6 weeks | `prod-serum-peptide.jpg` / `swatch-serum-texture.jpg` |

| 7 | \*\*0.1% Encapsulated Retinaldehyde Night Serum\*\* (`encapsulated-retinaldehyde-night-serum`) | Retinoids \& Renewal (`retinoids-renewal`) | Firming \& Renewal, Radiance \& Uneven Tone | PM Recovery | `30ml` $126 (`MA-SRM-07-30`), `50ml` $182 (`MA-SRM-07-50`) | 0.1% Encapsulated Retinal, 2% Bakuchiol, Ceramide NP | 92% recorded visibly reduced fine lines with zero flaking at 4 weeks | `prod-serum-dropper.jpg` / `editorial-philosophy.jpg` |

| 8 | \*\*Multi-Peptide \& Copper Tripeptide Firming Serum\*\* (`multi-peptide-copper-firming-serum`) | Peptides \& Barrier (`peptides-barrier`) | Firming \& Renewal, Barrier Repair | AM \& PM | `30ml` $134 (`MA-SRM-08-30`), `50ml` $195 (`MA-SRM-08-50`) | 12% Signal Peptide Complex, 1% Copper Tripeptide-1 (GHK-Cu) | 93% measured improved skin elasticity and dermal bounce in 28 days | `prod-serum-peptide.jpg` / `swatch-serum-texture.jpg` |

| 9 | \*\*5% Panthenol + Triple Molecular Hyaluronic Serum\*\* (`panthenol-triple-hyaluronic-serum`) | Peptides \& Barrier (`peptides-barrier`) | Deep Hydration, Barrier Repair | AM \& PM | `30ml` $88 (`MA-SRM-09-30`), `50ml` $128 (`MA-SRM-09-50`) | 5% D-Panthenol, 2% Triple-Weight HA, 1% Madecassoside | +186% immediate stratum corneum hydration sustained for 24 hours | `prod-serum-peptide.jpg` / `editorial-philosophy.jpg` |



\### Category 3: Moisturizers \& Barrier Balms (`moisturizers-barrier-balms`)



| # | Product Name \& Handle | Subcategory | Concerns | Routine | Variants (USD / SKU) | Key Actives | Clinical Result Callout | Images (Primary / Hover) |

|---|---|---|---|---|---|---|---|---|

| 10 | \*\*Bio-Identical Ceramide Daily Barrier Emulsion\*\* (`bio-identical-ceramide-daily-emulsion`) | Daily Emulsions (`daily-emulsions`) | Barrier Repair, Deep Hydration | AM \& PM | `50ml` $92 (`MA-MST-10-50`), `100ml` $152 (`MA-MST-10-100`) | 3% Ceramides (NP, AP, EOP), 2% Cholesterol, Free Fatty Acids | 97% experienced measurable reduction in transepidermal water loss in 7 days | `prod-cream-jar.jpg` / `swatch-serum-texture.jpg` |

| 11 | \*\*Sheer Mineral Defense Fluid SPF 40\*\* (`sheer-mineral-defense-fluid-spf40`) | Daily Emulsions (`daily-emulsions`) | Radiance \& Uneven Tone, Barrier Repair | AM Defense | `50ml` $74 (`MA-MST-11-50`), `100ml` $124 (`MA-MST-11-100`) | 18% Non-Nano Zinc Oxide, 2% Ectoin, Astaxanthin | 95% confirmed invisible satin finish with zero white cast across skin tones | `prod-cleanser-bottle.jpg` / `swatch-serum-texture.jpg` |

| 12 | \*\*Cellular Lipid Night Recovery Balm\*\* (`cellular-lipid-night-recovery-balm`) | Night Recovery Creams (`night-recovery-creams`) | Barrier Repair, Deep Hydration, Firming \& Renewal | PM Recovery | `50ml` $116 (`MA-MST-12-50`), `100ml` $188 (`MA-MST-12-100`) | 4% Shea Sterols, 2% Niacinamide, Biomimetic Peptides | 95% woke with visibly calmer, plumper skin after a single overnight application | `prod-cream-jar.jpg` / `editorial-philosophy.jpg` |

| 13 | \*\*Peptide \& Caffeine Contour Eye Concentrate\*\* (`peptide-caffeine-contour-eye-concentrate`) | Eye \& Lip Care (`eye-lip-care`) | Firming \& Renewal, Radiance \& Uneven Tone | AM \& PM | `15ml` $86 (`MA-MST-13-15`), `30ml` $144 (`MA-MST-13-30`) | 5% Matrixyl 3000, 2% Liposomal Caffeine, 0.5% Vitamin K1 | 90% saw visibly depuffed contours and softened crow's feet in 14 days | `prod-eye-tube.jpg` / `swatch-serum-texture.jpg` |



\### Category 4: Body \& Hammam Rituals (`body-hammam-rituals`)



| # | Product Name \& Handle | Subcategory | Concerns | Routine | Variants (USD / SKU) | Key Actives | Clinical Result Callout | Images (Primary / Hover) |

|---|---|---|---|---|---|---|---|---|

| 14 | \*\*Atlas Cedar \& Black Soap Polishing Paste\*\* (`atlas-cedar-black-soap-polishing-paste`) | Botanical Exfoliants (`botanical-exfoliants`) | Radiance \& Uneven Tone, Deep Hydration | PM Recovery | `200ml` $68 (`MA-BDY-14-200`), `400ml` $112 (`MA-BDY-14-400`) | Saponified Olive Oil Paste, Atlas Cedarwood, Eucalyptus | 96% noted velvety resurfacing without stripping body moisture | `prod-hammam-jar.jpg` / `editorial-partners.jpg` |

| 15 | \*\*Cold-Pressed Argan \& Neroli Dry Body Oil\*\* (`argan-neroli-dry-body-oil`) | Nourishing Body Oils (`nourishing-body-oils`) | Deep Hydration, Barrier Repair | AM \& PM | `100ml` $84 (`MA-BDY-15-100`), `200ml` $138 (`MA-BDY-15-200`) | 60% Cold-Pressed Moroccan Argan, Bitter Orange Neroli, Tocopherol | 97% observed lasting satin luminosity with zero greasy residue | `prod-body-oil.jpg` / `swatch-serum-texture.jpg` |

| 16 | \*\*10% AHA \& Squalane Resurfacing Body Serum\*\* (`aha-squalane-resurfacing-body-serum`) | Nourishing Body Oils (`nourishing-body-oils`) | Radiance \& Uneven Tone, Firming \& Renewal | PM Recovery | `150ml` $76 (`MA-BDY-16-150`), `300ml` $126 (`MA-BDY-16-300`) | 8% Lactic Acid, 2% Mandelic Acid, 5% Olive Squalane | 91% saw visibly smoother keratosis-prone areas in 21 days | `prod-essence-bottle.jpg` / `swatch-serum-texture.jpg` |

| 17 | \*\*Rhassoul \& Damask Rose Detoxifying Clay Mask\*\* (`rhassoul-damask-rose-clay-mask`) | Mineral Clays (`mineral-clays`) | Barrier Repair, Radiance \& Uneven Tone | PM Recovery | `150ml` $66 (`MA-BDY-17-150`), `300ml` $108 (`MA-BDY-17-300`) | 45% Atlas Mountain Rhassoul Clay, Damask Rose Hydrosol | 93% reported refined texture and calmed redness after one ritual | `prod-hammam-jar.jpg` / `editorial-philosophy.jpg` |



\### Category 5: Curated Sets \& Duos (`curated-sets-duos`)



| # | Product Name \& Handle | Subcategory | Concerns | Routine | Variants (USD / SKU) | Included Formats \& Key Actives | Clinical / Value Callout | Images (Primary / Hover) |

|---|---|---|---|---|---|---|---|---|

| 18 | \*\*The Clinical Discovery Edit\*\* (`clinical-discovery-edit`) | Discovery Kits (`discovery-kits`) | Barrier Repair, Radiance \& Uneven Tone, Deep Hydration | AM \& PM | `4-Piece Travel` $95 (`MA-SET-18-TRV`), `Deluxe Travel + Bag` $145 (`MA-SET-18-DLX`) | Cleanser 30ml, 20% Vit C 10ml, Ceramide Emulsion 15ml, Night Balm 15ml | Complete 14-day clinical introduction — Save 18% vs. single travel units | `prod-ritual-set.jpg` / `editorial-philosophy.jpg` |

| 19 | \*\*The Complete Cellular Renewal Regimen\*\* (`complete-cellular-renewal-regimen`) | AM/PM Regimens (`am-pm-regimens`) | Firming \& Renewal, Radiance \& Uneven Tone, Barrier Repair | AM \& PM | `Full Size Trio` $285 (`MA-SET-19-STD`), `Apothecary Trio` $420 (`MA-SET-19-LRG`) | 20% Vit C + 0.1% Encapsulated Retinal + Bio-Identical Ceramide Emulsion | 96% saw comprehensive transformation in tone and firmness in 28 days — Save $51 | `prod-ritual-set.jpg` / `prod-serum-dropper.jpg` |

| 20 | \*\*The Maison Hammam Sanctuary Coffret\*\* (`maison-hammam-sanctuary-coffret`) | Gift Editions (`gift-editions`) | Deep Hydration, Barrier Repair | PM Recovery | `Collector's Edition` $198 (`MA-SET-20-COL`), `Grand Salon Edition` $320 (`MA-SET-20-GRD`) | Atlas Black Soap + Rhassoul Rose Clay + Argan Neroli Oil + Woven Kessa Linen | Signature spa-at-home gift presentation in burgundy linen box — Save $20 | `prod-ritual-set.jpg` / `editorial-partners.jpg` |



\---



\## 5. State Management, Pricing Math \& URL Sync Rules



\### 5.1 Multi-Currency Engine (`src/store/useCurrencyStore.ts` + `src/lib/currency.ts`)

\- \*\*Supported Currencies \& Fixed Deterministic Conversion Rates (Base = USD):\*\*

&#x20; - `USD`: Rate `1.00`, Symbol `$`, Label `USD $` (e.g., `$118`)

&#x20; - `CAD`: Rate `1.38`, Symbol `CA$`, Label `CAD $` (e.g., `CA$163`)

&#x20; - `QAR`: Rate `3.64`, Symbol `QAR `, Label `QAR` (e.g., `QAR 430`)

\- \*\*Rounding Rule:\*\* Whole-unit rounding (`Math.round(amountUsd \* rate)`) on product cards and PDPs for clean luxury pricing; exact 2-decimal precision only when displaying fractional promo discounts if needed, or clean whole-unit currency formatting consistently across cart and checkout.

\- \*\*Persistence:\*\* `localStorage` key `maison-alba-currency-v1`. Hydration-safe (`mounted` guard to prevent SSR/client mismatch).



\### 5.2 Free Express Shipping Threshold

\- \*\*Base Threshold:\*\* `$120 USD` (automatically translates to `CA$166` / `QAR 437`).

\- \*\*Progress Bar Calculation:\*\* Based on post-subscription, post-promo merchandise subtotal.

\- \*\*Shipping Rates:\*\*

&#x20; - Subtotal greater than or equal to `$120 USD`: \*\*Complimentary Express Shipping (`$0`)\*\* (and complimentary Discovery Kit badge unlocked).

&#x20; - Subtotal below `$120 USD`: Standard Courier `$12 USD` (3–5 business days) or Express Air `$22 USD` (1–2 business days).



\### 5.3 Shopping Cart \& Promo Engine (`src/store/useCartStore.ts` + `src/lib/promo.ts`)

\- \*\*Persistence:\*\* `localStorage` key `maison-alba-cart-v1`.

\- \*\*Line Item Uniqueness:\*\* Items are keyed by `lineId = ${variantId}\_\_${purchaseMode}\_\_${deliveryCadenceWeeks ?? 0}` so the same product in `30ml One-Time` and `50ml Auto-Replenish (6 wks)` coexist cleanly without collision.

\- \*\*Deterministic Discount Math:\*\*

&#x20; 1. `rawSubtotalUsd = sum(item.unitPriceUsd \* item.quantity)`

&#x20; 2. `subscriptionSavingsUsd = sum(item.purchaseMode === 'subscribe' ? item.unitPriceUsd \* 0.15 \* item.quantity : 0)`

&#x20; 3. `merchandiseSubtotalUsd = rawSubtotalUsd - subscriptionSavingsUsd`

&#x20; 4. \*\*Promo Codes:\*\* Case-insensitive, whitespace-trimmed. Only one promo code active at a time:

&#x20;    - `WELCOME15` -> `15%` off `merchandiseSubtotalUsd` ("Welcome 15% Privilege")

&#x20;    - `LUXURY10` -> `10%` off `merchandiseSubtotalUsd` ("Maison 10% Courtesy")

&#x20;    - Invalid codes return calm inline error: `"Code not recognized. Verify spelling or remove spaces."`

&#x20; 5. `totalUsd = Math.max(0, merchandiseSubtotalUsd - promoDiscountUsd) + shippingUsd`

\- \*\*Cart Drawer Contextual Upsell ("Complete Your Ritual"):\*\* Automatically selects 2 complementary SKUs from the `pairedProductHandles` of items currently in the cart (excluding items already in the cart); falls back to top bestsellers (`clinical-discovery-edit`, `peptide-caffeine-contour-eye-concentrate`) if cart is minimal.



\### 5.4 URL-Synced Shop Filters (`src/lib/filters.ts`)

\- Query parameters supported on `/shop`:

&#x20; - `category` (`CategoryHandle`)

&#x20; - `subcategory` (`SubcategoryHandle`)

&#x20; - `concern` (`SkinConcernHandle`)

&#x20; - `routine` (`RoutineStep`)

&#x20; - `sort` (`featured | bestselling | price-asc | price-desc`)

\- Selecting a new `category` automatically clears an incompatible `subcategory`.

\- Filter updates use `router.replace('/shop?' + params.toString(), { scroll: false })` so browser Back/Forward works and shared URLs hydrate identically on hard refresh.

\- `/collections/\[handle]` maps directly to a pre-locked collection view while retaining sort and secondary concern/routine filtering.



\### 5.5 Predictive Search (`PredictiveSearchDrawer.tsx`)

\- Instant client-side scoring across:

&#x20; 1. Product `title` and `subtitle` (weight 3)

&#x20; 2. `metafields.keyActives\[].name` and `metafields.inciList` (weight 2 — e.g., searching `"niacinamide"`, `"retinal"`, `"argan"`, `"ferulic"`, `"rhassoul"` surfaces matching SKUs immediately)

&#x20; 3. `metafields.skinConcerns`, `categoryHandle`, and `tags` (weight 1)

\- Displays popular clinical quick-searches when query is empty (`Vitamin C`, `Retinaldehyde`, `Ceramides`, `Argan`, `Hammam`).



\---



\## 6. Strict `375px` Mobile QA Acceptance Criteria



Every page and interaction MUST pass these checks at `375px x 812px` (iPhone viewport) before Phase completion:



1\. \*\*Zero Horizontal Overflow:\*\* `document.documentElement.scrollWidth` strictly equals `375` across all routes, drawers, and accordions.

2\. \*\*Above-the-Fold Hero Discipline:\*\* On `375px x 812px`, the announcement bar (`32px`), sticky header (`60px`), hero headline, concise subheadline, and primary Burgundy CTA button all fit cleanly within the initial viewport with zero clipping.

3\. \*\*Minimum Touch Targets:\*\* Every interactive control (nav icons, variant pills, quantity `-`/`+`, wishlist heart, accordion triggers, close buttons) is at least `44px x 44px` or carries sufficient padding to meet `44px` hit area.

4\. \*\*Thumb-First Mobile Navigation \& Filter Drawers:\*\* Full-height drawers (`100dvh`) lock background body scroll, support Escape/backdrop dismiss, and keep primary actions (`Apply Filters`, `Proceed to Checkout`) pinned cleanly at the bottom with `env(safe-area-inset-bottom)`.

5\. \*\*PDP Sticky Mobile Add-to-Cart Bar:\*\* Uses `IntersectionObserver` on the primary Buy Box CTA. Remains hidden while the main button is in view, glides up cleanly once scrolled past, showing active variant title, live converted price, and a full-contrast Burgundy `Add to Bag` button.

6\. \*\*2-Column Mobile Product Grid (`grid-cols-2 gap-x-3 gap-y-8`):\*\* Product titles truncate gracefully at 2 lines (`line-clamp-2`), active badges stay crisp at `10px`, and prices remain single-line with `tabular-nums`.

7\. \*\*Checkout Ergonomics:\*\* Single-column stacked flow on mobile with a collapsible `Show Order Summary (N items)` accordion pinned at the top of `/checkout`, matching luxury Shopify Plus checkout conventions.

