import Link from 'next/link';
import { IngredientGlossaryClient } from '@/components/standard/IngredientGlossaryClient';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Ingredient Glossary',
  description:
    'Search and filter all 16 core clinical actives, botanical oils, and mineral complexes used across MAISON ALBA formulas, with disclosed concentrations and origins.',
  path: '/ingredients',
});

export default function IngredientsPage() {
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
              <li className="text-espresso">Ingredients</li>
            </ol>
          </nav>

          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
            16 Core Molecules &amp; Botanicals
          </p>
          <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Ingredient Glossary
          </h1>
          <p className="mt-4 max-w-xl font-sans text-[14px] leading-[1.7] text-stone">
            Every key active, concentration range, INCI listing, and sourcing region across
            our 20 formulas.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <IngredientGlossaryClient />
      </section>
    </>
  );
}
