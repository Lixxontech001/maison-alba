\# MAISON ALBA — Luxury Design System \& UI Governance



\*\*Aesthetic North Star:\*\* Expensive, calm, tactile, clinical yet sensorial (\*Aesop × Allies of Skin × Counter\*). Every line, ratio, and transition must communicate apothecary discipline and dermatological authority.



\---



\## 1. Color Palette Tokens



\### 1.1 Core Palette



| Role | Token Name | Hex | Usage |

|---|---|---|---|

| \*\*Primary Canvas\*\* | `--color-alabaster` | `#FAF8F5` | Global page background, mega-menu canvas, drawer surface |

| \*\*Surface Elevated\*\* | `--color-white` | `#FFFFFF` | Form inputs, checkout cards, summary boxes, modal highlights |

| \*\*Surface Studio\*\* | `--color-sand` | `#F3EFEA` | Product image frames, secondary editorial strips, trust bar |

| \*\*Primary Luxury Accent\*\* | `--color-burgundy` | `#4A121C` | Primary CTAs, active shipping progress fill, brand highlights, partner accents |

| \*\*Primary Accent Hover\*\* | `--color-burgundy-hover` | `#340B13` | Hover/active state for primary buttons |

| \*\*Subtle Burgundy Tint\*\* | `--color-burgundy-tint` | `#F6EEF0` | Selected subscription box background, subtle active chip fill |

| \*\*Primary Ink\*\* | `--color-espresso` | `#1A1716` | Headlines, body copy, prices, active borders, icons |

| \*\*Secondary Ink\*\* | `--color-stone` | `#736B63` | Metadata, clinical subtitles, INCI body text, inactive nav |

| \*\*Hairline Border\*\* | `--color-hairline` | `#E6E0D8` | All `1px` dividers, card outlines, table rows, accordion borders |

| \*\*Clinical / In-Stock Status\*\* | `--color-sage` | `#3D5A47` | In-stock indicator, clinical badge text, promo applied confirmation |

| \*\*Validation Error\*\* | `--color-error` | `#8B2635` | Form validation errors, invalid promo feedback (derived from burgundy family) |



\### 1.2 CSS Custom Properties (`src/app/globals.css`)



```css

@import "tailwindcss";



:root {

&#x20; --bg-canvas: #FAF8F5;

&#x20; --bg-white: #FFFFFF;

&#x20; --bg-sand: #F3EFEA;

&#x20; --accent-burgundy: #4A121C;

&#x20; --accent-burgundy-hover: #340B13;

&#x20; --accent-burgundy-tint: #F6EEF0;

&#x20; --ink-primary: #1A1716;

&#x20; --ink-secondary: #736B63;

&#x20; --border-hairline: #E6E0D8;

&#x20; --status-sage: #3D5A47;

&#x20; --status-error: #8B2635;

}



@theme inline {

&#x20; --color-alabaster: var(--bg-canvas);

&#x20; --color-crisp: var(--bg-white);

&#x20; --color-sand: var(--bg-sand);

&#x20; --color-burgundy: var(--accent-burgundy);

&#x20; --color-burgundy-dark: var(--accent-burgundy-hover);

&#x20; --color-burgundy-tint: var(--accent-burgundy-tint);

&#x20; --color-espresso: var(--ink-primary);

&#x20; --color-stone: var(--ink-secondary);

&#x20; --color-hairline: var(--border-hairline);

&#x20; --color-sage: var(--status-sage);

&#x20; --color-error: var(--status-error);



&#x20; --font-serif: var(--font-newsreader), "Newsreader", Georgia, serif;

&#x20; --font-sans: var(--font-inter), "Inter", -apple-system, sans-serif;

&#x20; --font-mono: var(--font-ibm-plex-mono), "IBM Plex Mono", ui-monospace, monospace;



&#x20; --radius-none: 0px;

&#x20; --radius-sharp: 2px;

}



html {

&#x20; background-color: var(--bg-canvas);

&#x20; color: var(--ink-primary);

&#x20; -webkit-font-smoothing: antialiased;

&#x20; -moz-osx-font-smoothing: grayscale;

}



::selection {

&#x20; background-color: #4A121C;

&#x20; color: #FAF8F5;

}

```



\*(Note: If initializing Tailwind CSS v3 instead of v4, mirror the exact same color tokens and font families under `theme.extend` inside `tailwind.config.ts`.)\*



\---



\## 2. Typography Scale \& Hierarchy



\### 2.1 `next/font/google` Configuration (`src/app/layout.tsx`)



```typescript

import { IBM\_Plex\_Mono, Inter, Newsreader } from 'next/font/google';



const newsreader = Newsreader({

&#x20; subsets: \['latin'],

&#x20; weight: \['300', '400', '500'],

&#x20; style: \['normal', 'italic'],

&#x20; variable: '--font-newsreader',

&#x20; display: 'swap',

});



const inter = Inter({

&#x20; subsets: \['latin'],

&#x20; weight: \['300', '400', '500', '600'],

&#x20; variable: '--font-inter',

&#x20; display: 'swap',

});



const ibmPlexMono = IBM\_Plex\_Mono({

&#x20; subsets: \['latin'],

&#x20; weight: \['400', '500'],

&#x20; variable: '--font-ibm-plex-mono',

&#x20; display: 'swap',

});

```



\### 2.2 Editorial \& Functional Type Ramp



| Role | Font Family | Mobile (`375px`) | Desktop (`1440px`) | Weight / Style | Tracking \& Leading |

|---|---|---|---|---|---|

| \*\*Brand Wordmark\*\* | Newsreader | `20px` | `24px` | `500` Uppercase | `tracking-\[0.22em] leading-none` |

| \*\*Hero Display (`h1`)\*\* | Newsreader | `38px` (`2.375rem`) | `64px` (`4rem`) | `400` (with \*italic\* accent words) | `tracking-\[-0.02em] leading-\[1.06]` |

| \*\*Section Heading (`h2`)\*\* | Newsreader | `30px` (`1.875rem`) | `44px` (`2.75rem`) | `400` | `tracking-\[-0.015em] leading-\[1.12]` |

| \*\*PDP Product Title\*\* | Newsreader | `28px` (`1.75rem`) | `40px` (`2.5rem`) | `400` | `tracking-\[-0.01em] leading-\[1.15]` |

| \*\*Card Title (`h3`)\*\* | Newsreader | `18px` | `21px` | `500` | `tracking-\[-0.005em] leading-\[1.25]` |

| \*\*Body Editorial\*\* | Inter | `14px` | `15px` | `400` | `leading-\[1.65]` |

| \*\*Body Compact / INCI\*\* | Inter | `12px` | `13px` | `400` | `leading-\[1.6] text-stone` |

| \*\*Micro-Label / Eyebrow\*\* | Inter | `10px` | `11px` | `500` Uppercase | `tracking-\[0.16em] leading-none` |

| \*\*Clinical Stat Number\*\* | Newsreader | `40px` | `56px` | `400` `tabular-nums` | `tracking-\[-0.02em] leading-none` |

| \*\*Prices \& Percentages\*\* | Inter | `13px`–`15px` | `14px`–`16px` | `500` `tabular-nums` | `tracking-\[0.01em]` |



\---



\## 3. Spacing, Grid \& Architectural Geometry



\- \*\*Max Container Width:\*\* `max-w-\[1440px] mx-auto`

\- \*\*Horizontal Page Gutters:\*\* `px-5 sm:px-8 lg:px-12`

\- \*\*Vertical Section Cadence:\*\* `py-14 sm:py-20 lg:py-28`

\- \*\*Border Radius Policy:\*\* Strictly `rounded-none` (`0px`) on cards, buttons, drawers, banners, and images. Maximum `rounded-\[2px]` permitted only on tiny status indicators or checkbox frames. Zero rounded pills (`rounded-full` is forbidden on buttons and badges; permitted only on minimal `6px` gallery pagination dots).

\- \*\*Elevation Policy:\*\* Zero drop shadows on cards or buttons. Hierarchy is established via surface contrast (`#FAF8F5` vs `#F3EFEA` vs `#FFFFFF`) and `1px solid #E6E0D8` hairline dividers. Subtle scrim (`bg-\[#1A1716]/40`) used only behind slide-over drawers.



\---



\## 4. Component Anatomy Specifications



\### 4.1 Buttons (`src/components/ui/Button.tsx`)

\- \*\*Primary (Burgundy CTA):\*\* `bg-burgundy text-alabaster hover:bg-burgundy-dark border border-burgundy h-12 px-7 text-\[11px] font-medium uppercase tracking-\[0.16em] rounded-none transition-colors duration-300`

\- \*\*Secondary (Architectural Outline):\*\* `bg-transparent text-espresso border border-espresso hover:bg-espresso hover:text-alabaster h-12 px-7 text-\[11px] font-medium uppercase tracking-\[0.16em] rounded-none transition-colors duration-300`

\- \*\*Tertiary (Light Hairline):\*\* `bg-crisp text-espresso border border-hairline hover:border-espresso h-11 px-5 text-\[11px] font-medium uppercase tracking-\[0.16em] rounded-none`

\- \*\*Editorial Inline Link:\*\* `text-\[11px] font-medium uppercase tracking-\[0.16em] text-espresso border-b border-espresso pb-1 hover:text-burgundy hover:border-burgundy transition-colors`

\- \*\*Disabled State:\*\* `opacity-45 cursor-not-allowed`



\### 4.2 Product Card (`src/components/shop/ProductCard.tsx`)

\- \*\*Aspect Ratio:\*\* `aspect-\[4/5]` studio container on `bg-sand` (`#F3EFEA`) with `overflow-hidden relative`.

\- \*\*Image Transition:\*\* Primary image scales subtly (`group-hover:scale-\[1.03] transition-transform duration-500 ease-\[cubic-bezier(0.22,1,0.36,1)]`); secondary hover image crossfades (`opacity-0 group-hover:opacity-100 duration-500`).

\- \*\*Top Overlays:\*\*

&#x20; - Top-left: Minimal clinical badge (`bg-alabaster/90 px-2.5 py-1 text-\[10px] tracking-\[0.14em] uppercase text-sage font-medium`).

&#x20; - Top-right: `44px x 44px` hit-area Wishlist heart toggle (`lucide-react` `Heart`, fills `#4A121C` when saved).

\- \*\*Quick-Add Tray:\*\*

&#x20; - Desktop: Slides gently up along the bottom edge of the image frame on hover (`bg-alabaster/95 border-t border-hairline px-3 py-2.5`) showing compact size selectors (`30ml` | `50ml`) + `+ Add`.

&#x20; - Mobile (`375px`): Clean full-width `h-10 border border-hairline hover:border-espresso` Quick-Add button tucked directly below price so touch users never rely on hover states.

\- \*\*Metadata Stack (Below Image):\*\*

&#x20; 1. Category / Routine micro-label (`text-\[10px] uppercase tracking-\[0.15em] text-stone`)

&#x20; 2. Serif Title (`font-serif text-\[18px] md:text-\[20px] text-espresso line-clamp-2`)

&#x20; 3. Clinical Active Subtitle (`text-\[12px] text-stone line-clamp-1`)

&#x20; 4. Bottom row: Star rating (`4.9 (128)`) left + Converted Price (`tabular-nums font-medium`) right.



\### 4.3 Accordions (`src/components/ui/Accordion.tsx`)

\- Border structure: `border-t border-hairline last:border-b`.

\- Header trigger: Full-width flex row (`py-5 min-h-\[56px]`), `text-\[11px] uppercase tracking-\[0.16em] font-medium text-espresso`, paired with `Plus` icon that rotates `45deg` into a crisp close cross (`transition-transform duration-300`).

\- Content body: Framer Motion `AnimatePresence` height/opacity reveal (`0.35s`, `\[0.22, 1, 0.36, 1]`).



\### 4.4 Slide-Over Drawers (`src/components/ui/Drawer.tsx`)

\- Used for: Shopping Bag (right), Mobile Filters (right), Predictive Search (top/right), Mobile Navigation (left), Wishlist (right).

\- Width: `w-full max-w-\[440px]` (`100vw` on 375px screens).

\- Anatomy: Sticky `64px` header (`border-b border-hairline px-6`), scrollable body (`flex-1 overflow-y-auto px-6 py-5`), sticky footer (`border-t border-hairline bg-alabaster px-6 py-5`).



\### 4.5 Form Inputs \& Selectors

\- Height `h-12` (`48px`), `bg-crisp border border-hairline px-4 text-\[14px] text-espresso placeholder:text-stone/60 rounded-none`.

\- Focus state: `focus:outline-none focus:border-espresso transition-colors`.

\- Error state: `border-error` with `text-\[11px] text-error mt-1.5`.

\- Labels: Static micro-labels above inputs (`text-\[10px] uppercase tracking-\[0.16em] text-stone mb-2 block`).



\### 4.6 Desktop Mega-Menu (`src/components/layout/MegaMenu.tsx`)

\- Spans full viewport width beneath sticky header (`bg-alabaster border-b border-hairline py-10`).

\- 4-column layout (`grid-cols-12 gap-8`):

&#x20; - Col 1–3: Shop by Category (5 primary categories + top subcategories)

&#x20; - Col 4–6: Shop by Skin Concern (4 concerns) + Routine (AM Defense / PM Recovery)

&#x20; - Col 7–9: Curated Rituals \& Discovery

&#x20; - Col 10–12: Featured Editorial Product Card (live image, active tag, direct link to PDP)



\---



\## 5. Motion Rules (Framer Motion)



\- \*\*Signature Easing Curve:\*\* `export const EDITORIAL\_EASE = \[0.22, 1, 0.36, 1] as const;`

\- \*\*Durations:\*\*

&#x20; - Micro interactions (hovers, border shifts, icon toggles): `0.25s – 0.30s`

&#x20; - Drawers, accordions, mega-menu reveal: `0.38s – 0.42s`

&#x20; - Image zoom, crossfade, scroll section reveal: `0.45s – 0.50s`

\- \*\*Scroll Reveal:\*\* Subtle `y: 16 -> 0`, `opacity: 0 -> 1`, `viewport={{ once: true, amount: 0.15 }}`. Never animate more than `20px` vertically.

\- \*\*Forbidden Motion:\*\* No spring physics with bounce (`stiffness`/`damping` overshoot), no spinning icons, no marquee tickers that jar the eye, no parallax scroll-jacking.



\---



\## 6. Hard Banned Patterns (QA Rejection Gate)



Any PR or build containing any of the following fails inspection immediately:

1\. Purple, blue, pink, or neon gradients; mesh gradients; glassmorphism blurs (`backdrop-blur` blobs).

2\. Any emoji character anywhere in JSX, data files, buttons, or notifications.

3\. Rounded pill buttons (`rounded-full`) or bubbly SaaS cards (`rounded-xl`, `rounded-2xl`, `shadow-lg`).

4\. Countdown timers, fake scarcity alerts ("Only 2 left! 14 people viewing!"), spin-to-win modals, or aggressive newsletter popups on page load.

5\. Lorem Ipsum, placeholder product descriptions, or external Unsplash/Pexels URLs.

6\. Unstyled browser scrollbars or unaligned decimals in pricing (always use `tabular-nums`).

7\. Icons with thick strokes (`strokeWidth` greater than `1.5`). Always standardize on `lucide-react` at `strokeWidth={1.25}`.

