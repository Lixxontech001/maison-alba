import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Shipping & Returns',
  description:
    'Express shipping rates, complimentary threshold ($120 USD / CA$166 / QAR 437), temperature-protected packaging, and 30-day return policy for MAISON ALBA.',
  path: '/shipping-and-returns',
});

const SHIPPING_TIERS = [
  {
    region: 'United States & Canada',
    standard: '3–5 business days · $12 USD / CA$17',
    express: '1–2 business days · $22 USD / CA$30',
    threshold: 'Free Express over $120 USD / CA$166',
  },
  {
    region: 'Qatar & GCC',
    standard: '3–5 business days · $12 USD / QAR 44',
    express: '1–2 business days · $22 USD / QAR 80',
    threshold: 'Free Express over $120 USD / QAR 437',
  },
  {
    region: 'United Kingdom & Europe',
    standard: '4–6 business days · $12 USD',
    express: '2–3 business days · $22 USD',
    threshold: 'Free Express over $120 USD equivalent',
  },
] as const;

export default function ShippingAndReturnsPage() {
  return (
    <>
      <section className="border-b border-hairline bg-sand/50">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              <li>
                <Link href="/" className="transition-colors hover:text-espresso">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-espresso">Shipping &amp; Returns</li>
            </ol>
          </nav>

          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
            Client Care
          </p>
          <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Shipping &amp; Returns
          </h1>
          <p className="mt-4 max-w-xl font-sans text-[14px] leading-[1.7] text-stone">
            Orders placed before 2:00 PM local hub time ship within 24 hours in
            temperature-protected packaging across North America, Qatar, and the GCC.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        {/* Rates Ledger */}
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            01 · Transit &amp; Thresholds
          </p>
          <h2 className="mt-2 font-serif text-[28px] font-normal text-espresso sm:text-[36px]">
            Express Delivery Rates
          </h2>

          <div className="mt-8 border-t border-hairline">
            {SHIPPING_TIERS.map((tier) => (
              <div
                key={tier.region}
                className="grid grid-cols-1 gap-3 border-b border-hairline py-6 md:grid-cols-12 md:items-baseline md:gap-6"
              >
                <p className="font-serif text-[20px] font-normal text-espresso md:col-span-3">
                  {tier.region}
                </p>
                <p className="font-sans text-[13px] text-stone md:col-span-3">
                  {tier.standard}
                </p>
                <p className="font-sans text-[13px] text-espresso md:col-span-3">
                  {tier.express}
                </p>
                <p className="font-mono text-[11px] text-sage md:col-span-3 md:text-right">
                  {tier.threshold}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Packaging & Returns */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-hairline pt-12 md:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
              02 · Climate Protection
            </p>
            <h2 className="mt-2 font-serif text-[26px] font-normal text-espresso sm:text-[32px]">
              Temperature-Protected Packaging
            </h2>
            <p className="mt-4 font-sans text-[14px] leading-[1.7] text-stone">
              Active formulas like 20% L-Ascorbic Acid and 0.1% Encapsulated Retinaldehyde
              are sensitive to extreme heat and freezing air cargo. Every parcel ships inside
              insulated, curbside-recyclable pulp liners designed to stabilize internal
              temperatures throughout transit.
            </p>
          </div>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
              03 · 30-Day Returns
            </p>
            <h2 className="mt-2 font-serif text-[26px] font-normal text-espresso sm:text-[32px]">
              Returns &amp; Exchanges
            </h2>
            <p className="mt-4 font-sans text-[14px] leading-[1.7] text-stone">
              Unopened bottles in original seals may be returned or exchanged within 30 days
              of delivery for a full refund to your original payment method. If an item
              arrives damaged, contact our team within 7 days for an immediate replacement.
            </p>
            <div className="mt-6">
              <Button href="/contact" variant="editorial">
                Contact Support
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
