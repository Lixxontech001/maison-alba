import Image from 'next/image';
import { IngredientGlossaryClient } from '@/components/standard/IngredientGlossaryClient';
import { Button } from '@/components/ui/Button';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Our Standard & Ingredient Glossary',
  description:
    'Discover MAISON ALBA formulation ethics, independent clinical testing panels, excluded ingredients ledger, and our interactive 16-molecule clinical & botanical glossary.',
  path: '/our-standard',
  image: '/images/editorial-philosophy.jpg',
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
      {/* Full-Bleed 50/50 Editorial Split Hero */}
      <section className="grid grid-cols-1 border-b border-hairline bg-sand lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-20 lg:py-24">
          <p className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-burgundy">
            Dossier · The Maison Standard
          </p>
          <h1 className="mt-3 max-w-lg font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Radical clarity in every <em className="italic">clinical measure.</em>
          </h1>
          <p className="mt-5 max-w-lg font-sans text-[14px] leading-[1.7] text-stone">
            Every formulation discloses its exact active percentage, optimal pH architecture,
            and botanical provenance—calibrated for desert humidity shifts and northern
            winters without taxing sensitive barriers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Button href="#glossary" variant="primary">
              Explore Glossary
            </Button>
            <Button href="/shop" variant="editorial">
              Shop All Formulations
            </Button>
          </div>
        </div>

        <div className="relative min-h-[420px] w-full overflow-hidden bg-alabaster lg:min-h-[620px]">
          <Image
            src="/images/editorial-philosophy.jpg"
            alt="Golden clinical oil suspended from a glass pipette above a beaker and eucalyptus sprig"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Clinical Testing & Excluded Ledger */}
      <section
        id="testing"
        className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-22 lg:px-12 lg:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-stone">
              01 · Independent Validation
            </p>
            <h2 className="mt-2.5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.02em] text-espresso sm:text-[40px]">
              Clinical Rigor &amp; Zero-Filler Restraint
            </h2>
            <p className="mt-4 font-sans text-[14px] leading-[1.7] text-stone">
              Active claims are evaluated across independent 34- to 50-subject dermatologist
              and ophthalmologist panels using spectrophotometer tone analysis, corneometer
              hydration reads, and transepidermal water loss grading.
            </p>
          </div>

          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-burgundy">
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

      {/* Swiss Clinical Apothecary Glossary */}
      <section id="glossary" className="border-t border-hairline bg-alabaster">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-22 lg:px-12 lg:py-24">
          <div className="mb-8">
            <p className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-burgundy">
              02 · 16 Core Molecules &amp; Botanicals
            </p>
            <h2 className="mt-2.5 font-serif text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-espresso sm:text-[42px]">
              Ingredient Glossary
            </h2>
          </div>

          <IngredientGlossaryClient />
        </div>
      </section>

      {/* Cold-Chain Shipping & Packaging */}
      <section id="shipping" className="border-t border-hairline bg-sand/60">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                01 / Protection
              </p>
              <h3 className="mt-2 font-serif text-[22px] font-normal text-espresso">
                UV-Shielded Vessels
              </h3>
              <p className="mt-2 font-sans text-[13px] leading-[1.65] text-stone">
                Volatile antioxidants including L-ascorbic acid and retinaldehyde are filled
                under nitrogen inside dark amber glass to deter light and oxygen degradation.
              </p>
            </div>
            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                02 / Cold-Chain Dispatch
              </p>
              <h3 className="mt-2 font-serif text-[22px] font-normal text-espresso">
                Climate-Buffered Transit
              </h3>
              <p className="mt-2 font-sans text-[13px] leading-[1.65] text-stone">
                Orders shipped to Doha, the GCC, Canada, and the United States travel in
                insulated recyclable pulp liners to stabilize formulas against summer heat or
                freezing tarmac conditions.
              </p>
            </div>
            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                03 / Returns
              </p>
              <h3 className="mt-2 font-serif text-[22px] font-normal text-espresso">
                30-Day Policy
              </h3>
              <p className="mt-2 font-sans text-[13px] leading-[1.65] text-stone">
                Unopened vessels in original seals may be returned within 30 days of arrival.
                Orders over $120 USD equivalent (CA$166 / QAR 437) receive complimentary
                Express Air dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
