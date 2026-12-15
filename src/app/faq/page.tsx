import Link from 'next/link';
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion';
import { Button } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'FAQ',
  description:
    'Answers on layering MAISON ALBA actives, shipping across North America and Qatar/GCC, Auto-Replenish subscriptions, and 30-day returns.',
  path: '/faq',
});

interface FaqGroup {
  id: string;
  heading: string;
  items: AccordionItemData[];
}

const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'formulas',
    heading: 'Formulas & Layering',
    items: [
      {
        id: 'f-1',
        title: 'Can I pair 20% Vitamin C with 0.1% Retinaldehyde?',
        content:
          'Yes—keep them in separate parts of the day. Apply the 20% L-Ascorbic + Ferulic Concentrate every morning beneath moisturizer and SPF 40, and use the 0.1% Encapsulated Retinaldehyde Night Serum in the evening.',
      },
      {
        id: 'f-2',
        title: 'Can Copper Tripeptide-1 be layered directly with Vitamin C or acids?',
        content:
          'Low-pH L-ascorbic acid and exfoliating acids can destabilize copper peptide bonds when layered immediately together. Use Copper Tripeptide-1 on opposite evenings or in the morning on days you skip direct Vitamin C.',
      },
      {
        id: 'f-3',
        title: 'Are your formulas fragrance-free and safe for sensitive skin?',
        content:
          'All facial serums, cleansers, and barrier moisturizers contain zero synthetic fragrance, zero cyclic silicones, and zero drying alcohols. Our hammam body paste and dry oil include restrained natural steam distillates.',
      },
    ],
  },
  {
    id: 'shipping',
    heading: 'Orders & Shipping',
    items: [
      {
        id: 's-1',
        title: 'How do I qualify for complimentary Express Shipping?',
        content:
          'Orders with a net subtotal of $120 USD or more (CA$166 / QAR 437) after any subscription or promo discounts automatically unlock complimentary Express Air shipping and a seasonal Discovery Kit.',
      },
      {
        id: 's-2',
        title: 'Which currencies and regions do you ship to?',
        content:
          'Display prices seamlessly in USD, CAD, or QAR. We ship daily via tracked courier to the United States, Canada, Qatar, the UAE, the GCC, and the United Kingdom.',
      },
      {
        id: 's-3',
        title: 'How do I apply a promo code?',
        content:
          'Enter WELCOME15 (15% off) or LUXURY10 (10% off) inside the Shopping Bag drawer or during checkout inside the Order Summary panel. One promo code may be applied per order.',
      },
    ],
  },
  {
    id: 'subscription',
    heading: 'Auto-Replenish',
    items: [
      {
        id: 'a-1',
        title: 'How much do I save with Auto-Replenish?',
        content:
          'Individual skincare and body formulas qualify for 15% off on every recurring order. Select a 4-, 6-, or 8-week delivery schedule directly on the product page.',
      },
      {
        id: 'a-2',
        title: 'Can I pause, skip, or cancel a recurring order?',
        content:
          'Yes. Every Auto-Replenish order carries zero minimum commitment and can be paused, rescheduled, or canceled with one click prior to dispatch.',
      },
    ],
  },
  {
    id: 'returns',
    heading: 'Returns & Exchanges',
    items: [
      {
        id: 'r-1',
        title: 'What is your return window?',
        content:
          'Unopened bottles in original seals may be returned or exchanged within 30 days of delivery. Reach out through our Contact page with your order reference (MA-2026-XXXX).',
      },
      {
        id: 'r-2',
        title: 'What if a bottle arrives damaged?',
        content:
          'Send a quick note via Contact within 7 days of receipt with a photo of the outer carton and bottle, and we will dispatch a replacement via Express Air at no charge.',
      },
    ],
  },
];

export default function FaqPage() {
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
              <li className="text-espresso">FAQ</li>
            </ol>
          </nav>

          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
            Client Care
          </p>
          <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Frequently Asked Questions
          </h1>
          <p className="mt-4 max-w-xl font-sans text-[14px] leading-[1.7] text-stone">
            Practical answers on active layering, express transit, Auto-Replenish savings,
            and returns.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="space-y-14">
          {FAQ_GROUPS.map((group, index) => (
            <div
              key={group.id}
              className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-12"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                  0{index + 1}
                </p>
                <h2 className="mt-2 font-serif text-[26px] font-normal text-espresso sm:text-[30px]">
                  {group.heading}
                </h2>
              </div>
              <div className="lg:col-span-8">
                <Accordion items={group.items} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-10 sm:flex-row sm:items-center">
          <p className="font-serif text-[24px] font-normal text-espresso">
            Need help choosing a routine?
          </p>
          <Button href="/contact" variant="secondary">
            Contact Us
          </Button>
        </div>
      </section>
    </>
  );
}
