'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { INGREDIENT_GLOSSARY, type IngredientOrigin } from '@/data/ingredients';
import { getProductsByHandles } from '@/data/catalog';
import { cn } from '@/lib/utils';

type OriginFilter = 'All' | IngredientOrigin;

const FILTER_OPTIONS: OriginFilter[] = [
  'All',
  'Clinical Bio-Active',
  'Botanical Extract',
  'Mineral Complex',
];

export function IngredientGlossaryClient() {
  const [selectedOrigin, setSelectedOrigin] = useState<OriginFilter>('All');
  const [query, setQuery] = useState('');

  const filteredIngredients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return INGREDIENT_GLOSSARY.filter((ingredient) => {
      if (selectedOrigin !== 'All' && ingredient.origin !== selectedOrigin) {
        return false;
      }
      if (!normalized) {
        return true;
      }
      return (
        ingredient.name.toLowerCase().includes(normalized) ||
        ingredient.inciName.toLowerCase().includes(normalized) ||
        ingredient.summary.toLowerCase().includes(normalized) ||
        ingredient.sourceRegion.toLowerCase().includes(normalized)
      );
    });
  }, [query, selectedOrigin]);

  return (
    <div>
      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-4 border-y border-hairline py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by origin">
          {FILTER_OPTIONS.map((origin) => {
            const active = selectedOrigin === origin;
            const count =
              origin === 'All'
                ? INGREDIENT_GLOSSARY.length
                : INGREDIENT_GLOSSARY.filter((i) => i.origin === origin).length;
            return (
              <button
                key={origin}
                type="button"
                onClick={() => setSelectedOrigin(origin)}
                aria-pressed={active}
                className={cn(
                  'min-h-[44px] rounded-none border px-4 font-sans text-[10px] font-medium uppercase tracking-[0.14em] transition-colors sm:min-h-[40px]',
                  active
                    ? 'border-burgundy bg-burgundy text-alabaster'
                    : 'border-hairline bg-crisp text-espresso hover:border-espresso',
                )}
              >
                {origin} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-[300px]">
          <label htmlFor="glossary-search" className="sr-only">
            Search ingredient glossary
          </label>
          <Search
            size={15}
            strokeWidth={1.25}
            aria-hidden="true"
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-stone"
          />
          <input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search molecule or INCI..."
            className="h-11 w-full rounded-none border border-hairline bg-crisp pl-10 pr-4 font-sans text-[13px] text-espresso placeholder:text-stone/60 focus:border-espresso focus:outline-none"
          />
        </div>
      </div>

      {/* Glossary Cards Grid */}
      {filteredIngredients.length === 0 ? (
        <div className="mt-8 border border-hairline bg-sand/50 p-8">
          <p className="font-serif text-[22px] text-espresso">
            No ingredients matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedOrigin('All');
              setQuery('');
            }}
            className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-burgundy underline underline-offset-4"
          >
            Reset Glossary
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredIngredients.map((ingredient) => {
            const linkedProducts = getProductsByHandles(ingredient.featuredProductHandles);
            return (
              <article
                key={ingredient.id}
                className="flex h-full flex-col border border-hairline bg-crisp p-6 sm:p-7"
              >
                <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
                  <div>
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-sage">
                      {ingredient.origin}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[24px] font-normal leading-tight text-espresso">
                      {ingredient.name}
                    </h3>
                    <p className="mt-1 font-sans text-[11px] italic text-stone">
                      INCI: {ingredient.inciName}
                    </p>
                  </div>
                  <span className="shrink-0 bg-sand px-2.5 py-1 font-sans text-[11px] font-medium tabular-nums text-burgundy">
                    {ingredient.typicalConcentration}
                  </span>
                </div>

                <p className="mt-4 font-sans text-[13px] leading-[1.68] text-stone">
                  {ingredient.summary}
                </p>

                <p className="mt-3 font-sans text-[12px] leading-[1.6] text-espresso">
                  {ingredient.clinicalNote}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                    <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-stone">
                      Origin: {ingredient.sourceRegion}
                    </span>

                    {linkedProducts.length > 0 && (
                      <div className="flex flex-wrap gap-3">
                        {linkedProducts.map((product) => (
                          <Link
                            key={product.id}
                            href={`/product/${product.handle}`}
                            className="inline-flex items-center gap-1 font-sans text-[10px] font-medium uppercase tracking-[0.13em] text-espresso underline underline-offset-4 transition-colors hover:text-burgundy"
                          >
                            {product.title.split(' ').slice(0, 3).join(' ')}
                            <ArrowRight size={11} strokeWidth={1.25} aria-hidden="true" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
