import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms of Service',
  description:
    'Terms governing purchases, pricing, multi-currency display, promo codes, and returns on the MAISON ALBA online storefront.',
  path: '/terms',
});

const SECTIONS = [
  {
    num: '01',
    title: 'Overview',
    body: 'This website operates as a demonstration luxury skincare storefront for MAISON ALBA. Checkout submissions, promo validations, and inquiry forms run client-side without charging payment cards or initiating physical shipments.',
  },
  {
    num: '02',
    title: 'Pricing & Currency',
    body: 'Base catalog prices are denominated in USD and displayed in CAD (1.38x) or QAR (3.64x) when selected. Whole-unit rounding is applied cleanly across product listings, bag totals, and checkout summaries.',
  },
  {
    num: '03',
    title: 'Promo Codes & Subscriptions',
    body: 'Promo codes WELCOME15 (15% off) and LUXURY10 (10% off) apply to the post-subscription merchandise subtotal. One promo code may be active per order. Eligible individual items may be selected for Auto-Replenish (-15%) on 4-, 6-, or 8-week schedules.',
  },
  {
    num: '04',
    title: 'Product Information',
    body: 'Active percentages, INCI lists, and independent panel summaries are presented for informational transparency. Skincare results vary by individual skin type; always patch-test potent actives prior to full use.',
  },
] as const;

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-[920px] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
          <li>
            <Link href="/" className="transition-colors hover:text-espresso">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-espresso">Terms of Service</li>
        </ol>
      </nav>

      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
        Updated December 2026
      </p>
      <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[50px]">
        Terms of Service
      </h1>

      <div className="mt-10 divide-y divide-hairline border-y border-hairline">
        {SECTIONS.map((sec) => (
          <div key={sec.num} className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6">
            <span className="font-mono text-[11px] text-burgundy sm:col-span-1">
              {sec.num}
            </span>
            <h2 className="font-serif text-[22px] font-normal text-espresso sm:col-span-4">
              {sec.title}
            </h2>
            <p className="font-sans text-[14px] leading-[1.7] text-stone sm:col-span-7">
              {sec.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
