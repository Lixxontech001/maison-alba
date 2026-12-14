'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { CATALOG } from '@/data/catalog';
import { CONCERN_LABELS } from '@/data/collections';
import { POPULAR_SEARCH_TERMS, searchProducts } from '@/lib/filters';
import { useUIStore } from '@/store/useUIStore';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import type { Product } from '@/types/shopify';

function getMatchCue(product: Product, query: string): string {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return product.subtitle;
  }

  const matchedActive = product.metafields.keyActives.find((active) =>
    active.name.toLowerCase().includes(normalized),
  );
  if (matchedActive) {
    return `Active: ${matchedActive.concentration} ${matchedActive.name}`;
  }

  const matchedInci = product.metafields.inciList.find((ingredient) =>
    ingredient.toLowerCase().includes(normalized),
  );
  if (matchedInci) {
    return `Contains: ${matchedInci}`;
  }

  const matchedConcern = product.metafields.skinConcerns.find(
    (concern) =>
      concern.replace(/-/g, ' ').includes(normalized) ||
      CONCERN_LABELS[concern].toLowerCase().includes(normalized),
  );
  if (matchedConcern) {
    return `Concern: ${CONCERN_LABELS[matchedConcern]}`;
  }

  return product.subtitle;
}

export function PredictiveSearchDrawer() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const searchOpen = useUIStore((state) => state.searchOpen);
  const setSearchOpen = useUIStore((state) => state.setSearchOpen);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    return () => window.clearTimeout(focusTimer);
  }, [searchOpen]);

  const close = () => {
    setSearchOpen(false);
  };

  const trimmedQuery = query.trim();

  const results = useMemo(
    () => (trimmedQuery ? searchProducts(CATALOG, trimmedQuery, 8) : []),
    [trimmedQuery],
  );

  return (
    <Drawer
      isOpen={searchOpen}
      onClose={close}
      side="right"
      eyebrow="Catalog Index"
      title="Search Formulations"
      footer={
        <Button href="/shop" variant="secondary" fullWidth onClick={close}>
          Browse All 20 Formulations
        </Button>
      }
    >
      {/* Search Input */}
      <div className="relative">
        <label htmlFor="predictive-search-input" className="sr-only">
          Search by product name, active ingredient, INCI, or skin concern
        </label>
        <Search
          size={16}
          strokeWidth={1.25}
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone"
        />
        <input
          ref={inputRef}
          id="predictive-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search actives, INCI, or concerns..."
          autoComplete="off"
          className="h-12 w-full rounded-none border border-hairline bg-crisp pl-11 pr-12 font-sans text-[14px] text-espresso placeholder:text-stone/60 transition-colors focus:border-espresso focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
            aria-label="Clear search query"
            className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-stone transition-colors hover:text-espresso"
          >
            <X size={15} strokeWidth={1.25} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Empty Query State: Quick Searches */}
      {!trimmedQuery && (
        <div className="mt-8">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Popular Clinical Searches
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {POPULAR_SEARCH_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => {
                  setQuery(term);
                  inputRef.current?.focus();
                }}
                className="min-h-[44px] rounded-none border border-hairline bg-crisp px-4 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-espresso hover:bg-sand sm:min-h-[38px]"
              >
                {term}
              </button>
            ))}
          </div>

          <div className="mt-10 border-t border-hairline pt-6">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              Search Guidance
            </p>
            <p className="mt-2 font-sans text-[13px] leading-[1.65] text-stone">
              Query any clinical concentration or INCI ingredient—such as tranexamic acid,
              retinaldehyde, ghk-cu, rhassoul clay, or ectoin—to surface matching
              formulations immediately.
            </p>
          </div>
        </div>
      )}

      {/* Results State */}
      {trimmedQuery && results.length > 0 && (
        <div className="mt-6">
          <p className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            {results.length} {results.length === 1 ? 'Result' : 'Results'} for &ldquo;{trimmedQuery}&rdquo;
          </p>
          <ul className="divide-y divide-hairline">
            {results.map((product) => {
              const startingPrice = product.variants[0]?.price.amount ?? 0;
              return (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.handle}`}
                    onClick={close}
                    className="group flex gap-4 py-4 transition-colors hover:bg-sand/50"
                  >
                    <div className="relative aspect-[4/5] w-[68px] shrink-0 overflow-hidden bg-sand">
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText}
                        fill
                        sizes="68px"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                      <div>
                        <span className="inline-block bg-sand px-2 py-0.5 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-sage">
                          {product.metafields.clinicalBadge}
                        </span>
                        <h3 className="mt-1.5 line-clamp-2 font-serif text-[17px] font-medium leading-snug text-espresso transition-colors group-hover:text-burgundy">
                          {product.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 font-sans text-[12px] text-stone">
                          {getMatchCue(product, trimmedQuery)}
                        </p>
                      </div>
                      <Price
                        amountUsd={startingPrice}
                        className="mt-2 font-sans text-[13px] font-medium text-espresso"
                      />
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Zero Results State */}
      {trimmedQuery && results.length === 0 && (
        <div className="mt-10 border-t border-hairline pt-8">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            No Direct Matches
          </p>
          <p className="mt-3 font-serif text-[24px] font-normal leading-snug text-espresso">
            We found no formulations matching &ldquo;{trimmedQuery}&rdquo;.
          </p>
          <p className="mt-2 font-sans text-[13px] leading-[1.65] text-stone">
            Try searching by active molecule (Vitamin C, Niacinamide, Ceramides) or explore
            the complete apothecary collection.
          </p>
          <Button
            href="/shop"
            variant="editorial"
            className="mt-6"
            onClick={close}
          >
            View All Formulations
          </Button>
        </div>
      )}
    </Drawer>
  );
}
