'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { INGREDIENT_GLOSSARY, type IngredientOrigin } from '@/data/ingredients';
import { getProductsByHandles } from '@/data/catalog';
import {
  SlidingTabUnderline,
  StaggerGrid,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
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
      {/* Sliding-Underline Origin Tabs + Bottom-Border Search Input */}
      <div className="flex flex-col gap-5 border-b border-hairline pb-3 lg:flex-row lg:items-end lg:justify-between">
        <div
          className="no-scrollbar -mx-5 flex items-center gap-6 overflow-x-auto px-5 sm:mx-0 sm:px-0"
          role="tablist"
          aria-label="Filter glossary by origin"
        >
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
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedOrigin(origin)}
                className={cn(
                  'relative min-h-[40px] shrink-0 whitespace-nowrap pb-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors',
                  active ? 'text-espresso' : 'text-stone hover:text-espresso',
                )}
              >
                <span>
                  {origin}{' '}
                  <span className="font-mono text-[10px] font-normal text-stone">
                    ({count})
                  </span>
                </span>
                {active && <SlidingTabUnderline layoutId="active-tab-indicator" />}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-[260px]">
          <label htmlFor="glossary-search" className="sr-only">
            Search ingredient glossary
          </label>
          <Search
            size={14}
            strokeWidth={1.25}
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone"
          />
          <input
            id="glossary-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search molecule or INCI"
            className="input-luxury h-11 pl-9 [&::-webkit-search-cancel-button]:hidden"
          />
        </div>
      </div>

      {/* Swiss Clinical Ledger Rows */}
      {filteredIngredients.length === 0 ? (
        <div className="border-b border-hairline py-12">
          <p className="font-serif text-[22px] text-espresso">
            No ingredients matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedOrigin('All');
              setQuery('');
            }}
            className="mt-4 border-b border-espresso pb-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy"
          >
            Reset Glossary
          </button>
        </div>
      ) : (
        <StaggerGrid
          key={`${selectedOrigin}-${query}`}
          className="border-b border-hairline"
        >
          {filteredIngredients.map((ingredient) => {
            const globalIndex =
              INGREDIENT_GLOSSARY.findIndex((i) => i.id === ingredient.id) + 1;
            const indexLabel = String(globalIndex).padStart(2, '0');
            const linkedProducts = getProductsByHandles(ingredient.featuredProductHandles);

            return (
              <StaggerItem key={ingredient.id}>
                <article className="grid grid-cols-1 items-baseline gap-3 border-t border-hairline py-6 first:border-t-0 sm:py-7 lg:grid-cols-12 lg:gap-6">
                  {/* Mobile Top Row: Index + Name + Concentration */}
                  <div className="flex items-baseline justify-between gap-3 lg:hidden">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-stone">
                        {indexLabel}
                      </span>
                      <div>
                        <h3 className="font-serif text-[20px] font-normal leading-snug text-espresso">
                          {ingredient.name}
                        </h3>
                        <p className="font-serif text-[12px] italic text-stone">
                          {ingredient.inciName}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[12px] font-medium tabular-nums text-burgundy">
                      {ingredient.typicalConcentration}
                    </span>
                  </div>

                  {/* Desktop Col 1: Mono Index */}
                  <div className="hidden lg:col-span-1 lg:block">
                    <span className="font-mono text-[11px] text-stone">{indexLabel}</span>
                  </div>

                  {/* Desktop Col 2–4: Ingredient Name + Italic INCI */}
                  <div className="hidden lg:col-span-3 lg:block">
                    <h3 className="font-serif text-[22px] font-normal leading-snug text-espresso">
                      {ingredient.name}
                    </h3>
                    <p className="mt-0.5 font-serif text-[13px] italic text-stone">
                      {ingredient.inciName}
                    </p>
                  </div>

                  {/* Desktop Col 5–6: Concentration + Provenance */}
                  <div className="hidden lg:col-span-2 lg:block">
                    <p className="font-mono text-[12px] font-medium tabular-nums text-burgundy">
                      {ingredient.typicalConcentration}
                    </p>
                    <p className="mt-1 font-sans text-[11px] text-stone">
                      {ingredient.sourceRegion}
                    </p>
                  </div>

                  {/* Col 7–10: Mechanism */}
                  <div className="lg:col-span-4">
                    <p className="font-sans text-[13px] leading-[1.65] text-stone">
                      {ingredient.summary}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-stone/80 lg:hidden">
                      Origin: {ingredient.sourceRegion}
                    </p>
                  </div>

                  {/* Col 11–12: Right-Aligned Underlined Product Links */}
                  <div className="flex flex-wrap items-start gap-x-4 gap-y-2 pt-1 lg:col-span-2 lg:flex-col lg:items-end lg:pt-0 lg:text-right">
                    {linkedProducts.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.handle}`}
                        className="link-editorial inline-flex items-center gap-1 font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-espresso hover:text-burgundy"
                      >
                        <span>{product.title.split(' ').slice(0, 3).join(' ')}</span>
                        <ArrowRight size={10} strokeWidth={1.25} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      )}
    </div>
  );
}
