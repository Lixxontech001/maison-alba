import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ImageReveal } from '@/components/ui/MotionPrimitives';
import { Button } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Our Standard',
  description:
    'Why MAISON ALBA formulates this way: independent clinical testing standards, full concentration transparency, and our permanently excluded ingredients list.',
  path: '/our-standard',
  image: '/images/editorial/our-standard-bespoke.jpg',
});

const EXCLUDED_LIST = [
  'Synthetic Fragrance & Parfum',
  'Cyclic & Occlusive Silicones',
  'Denatured Drying Alcohols',
  'Parabens & Formaldehyde Donors',
  'Phthalates & Mineral Oils',
  'Harsh Sulfates (SLS / SLES)',
  'Essential Oil Allergen Spikes',
  'Proprietary Blend Masks',
] as const;

export default function OurStandardPage() {
  return (
    <>
      {/* Full-Bleed 50/50 Brand Philosophy Hero */}
      <section className="grid grid-cols-1 border-b border-hairline bg-sand lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-20 lg:py-24">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
            Our Standard
          </p>
          <h1 className="mt-3 max-w-lg font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Why We Formulate <em className="italic">This Way.</em>
          </h1>
          <p className="mt-5 max-w-lg font-sans text-[14px] leading-[1.7] text-stone">
            Every formula discloses its exact active percentage, optimal pH range, and raw
            ingredient origin—built to perform reliably in desert heat shifts and northern
            winters without irritating sensitive skin barriers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href="/ingredients" variant="primary">
              Ingredient Glossary
            </Button>
            <Button href="/shop" variant="editorial">
              Shop All
            </Button>
          </div>
        </div>

        <ImageReveal className="relative min-h-[400px] w-full overflow-hidden bg-alabaster lg:min-h-[620px]">
          <Image
            src="/images/editorial/our-standard-bespoke.jpg"
            alt="Golden clinical oil suspended from a glass pipette above a beaker and eucalyptus sprig"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </ImageReveal>
      </section>

      {/* Clinical Testing & Excluded Ingredients */}
      <section className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              01 · Independent Testing
            </p>
            <h2 className="mt-2.5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.02em] text-espresso sm:text-[40px]">
              Clinical Rigor &amp; Zero-Filler Restraint
            </h2>
            <p className="mt-4 font-sans text-[14px] leading-[1.7] text-stone">
              Performance claims are measured across independent 34- to 50-subject
              dermatologist and ophthalmologist panels using spectrophotometer tone analysis,
              corneometer hydration reads, and transepidermal water loss testing.
            </p>
            <p className="mt-3.5 font-sans text-[14px] leading-[1.7] text-stone">
              Volatile actives including L-ascorbic acid and retinaldehyde are filled under
              nitrogen inside dark amber glass to keep every bottle stable from first drop to
              last.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
              Permanently Excluded
            </p>
            <ul className="grid grid-cols-1 border-t border-hairline sm:grid-cols-2">
              {EXCLUDED_LIST.map((item) => (
                <li
                  key={item}
                  className="border-b border-hairline py-4 pr-4 font-serif text-[18px] font-normal text-espresso sm:odd:border-r sm:even:pl-6"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Clean Editorial Link Banner to Dedicated Glossary */}
      <section className="border-t border-hairline bg-sand/60">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 py-14 sm:flex-row sm:items-center sm:px-8 sm:py-16 lg:px-12">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              Full Transparency · 16 Core Ingredients
            </p>
            <h2 className="mt-2 font-serif text-[28px] font-normal leading-tight text-espresso sm:text-[36px]">
              Read every percentage, INCI name, and origin.
            </h2>
          </div>
          <Link
            href="/ingredients"
            className="link-editorial shrink-0 gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            <span>Explore the Ingredient Glossary</span>
            <ArrowRight size={13} strokeWidth={1.25} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
