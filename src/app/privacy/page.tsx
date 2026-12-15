import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How MAISON ALBA handles client information, local storage preferences, newsletter subscriptions, and data privacy.',
  path: '/privacy',
});

const SECTIONS = [
  {
    num: '01',
    title: 'Information We Store',
    body: 'On this storefront, your shopping bag, saved items, and preferred display currency (USD, CAD, or QAR) are stored locally in your browser via localStorage so your session persists across visits. No payment card numbers are transmitted or stored on external servers.',
  },
  {
    num: '02',
    title: 'Newsletter & Inquiries',
    body: 'When you submit an email through our newsletter signup, Contact form, or Wholesale & Spa inquiry form, the details are processed purely for demonstration feedback within the browser session.',
  },
  {
    num: '03',
    title: 'Cookies & Analytics',
    body: 'We do not deploy third-party behavioral advertising trackers or cross-site retargeting pixels on this storefront. Essential browser storage is strictly limited to cart, wishlist, and currency preferences.',
  },
  {
    num: '04',
    title: 'Your Choices',
    body: 'You can clear your saved cart, wishlist, and currency settings at any time by clearing site data in your browser preferences. For questions regarding privacy practices, reach out via our Contact page.',
  },
] as const;

export default function PrivacyPage() {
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
          <li className="text-espresso">Privacy Policy</li>
        </ol>
      </nav>

      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
        Updated December 2026
      </p>
      <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[50px]">
        Privacy Policy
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
