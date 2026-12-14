'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { CATALOG } from '@/data/catalog';
import { POPULAR_SEARCH_TERMS, searchProducts } from '@/lib/filters';
import { useUIStore } from '@/store/useUIStore';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/Reveal';

export function PredictiveSearchDrawer() {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const searchOpen = useUIStore((state) => state.searchOpen);
  const setSearchOpen = useUIStore((state) => state.setSearchOpen);

  useEffect(() => {
    if (!searchOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [searchOpen, setSearchOpen]);

  const close = () => setSearchOpen(false);
  const trimmedQuery = query.trim();

  const results = useMemo(
    () => (trimmedQuery ? searchProducts(CATALOG, trimmedQuery, 4) : []),
    [trimmedQuery],
  );

  const totalMatchCount = useMemo(
    () => (trimmedQuery ? searchProducts(CATALOG, trimmedQuery, 20).length : 0),
    [trimmedQuery],
  );

  return (
    <AnimatePresence>
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search formulations"
          className="fixed inset-0 z-50"
        >
          {/* Scrim */}
          <motion.button
            type="button"
            aria-label="Close search"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 h-full w-full cursor-default bg-espresso/35"
          />

          {/* Full-Width Top Architectural Panel */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0.95 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: '-100%', opacity: 0.95 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 top-0 z-10 max-h-[90dvh] overflow-y-auto border-b border-hairline bg-alabaster"
          >
            <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-10 lg:px-12">
              {/* Top Label + Close Row */}
              <div className="mb-4 flex items-center justify-between">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                  Archive Search
                </p>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close search panel"
                  className="-mr-2 flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
                >
                  <X size={20} strokeWidth={1.25} aria-hidden="true" />
                </button>
              </div>

              {/* Large Editorial Bottom-Bordered Search Input */}
              <div className="relative">
                <label htmlFor="predictive-search-input" className="sr-only">
                  Search formulations by title, active molecule, INCI, or concern
                </label>
                <input
                  ref={inputRef}
                  id="predictive-search-input"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search by molecule, INCI, or concern…"
                  autoComplete="off"
                  className="w-full rounded-none border-0 border-b border-espresso/30 bg-transparent pb-3 pr-10 font-serif text-[24px] font-normal leading-tight text-espresso placeholder:text-stone/50 transition-colors focus:border-espresso focus:outline-none sm:text-[32px] [&::-webkit-search-cancel-button]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search query"
                    className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center text-stone transition-colors hover:text-espresso"
                  >
                    <X size={16} strokeWidth={1.25} aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Quiet Inline Quick-Queries */}
              <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 font-sans text-[12px] text-stone">
                <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                  Popular:
                </span>
                {POPULAR_SEARCH_TERMS.map((term, index) => (
                  <span key={term} className="inline-flex items-center gap-2">
                    {index > 0 && (
                      <span aria-hidden="true" className="text-hairline">
                        /
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(term);
                        inputRef.current?.focus();
                      }}
                      className="text-espresso underline-offset-4 transition-colors hover:text-burgundy hover:underline"
                    >
                      {term}
                    </button>
                  </span>
                ))}
              </div>

              {/* 4-Column Horizontal Studio Results Grid */}
              {trimmedQuery && results.length > 0 && (
                <div className="mt-8 border-t border-hairline pt-7">
                  <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
                    {results.map((product) => {
                      const startingPrice = product.variants[0]?.price.amount ?? 0;
                      return (
                        <Link
                          key={product.id}
                          href={`/product/${product.handle}`}
                          onClick={close}
                          className="group flex flex-col"
                        >
                          <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                            <Image
                              src={product.featuredImage.url}
                              alt={product.featuredImage.altText}
                              fill
                              sizes="(max-width: 1023px) 50vw, 22vw"
                              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                            />
                          </div>
                          <div className="mt-3 flex items-baseline justify-between gap-2">
                            <span className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-stone">
                              {product.metafields.clinicalBadge}
                            </span>
                            <Price
                              amountUsd={startingPrice}
                              className="shrink-0 font-sans text-[12px] font-medium text-espresso"
                            />
                          </div>
                          <h3 className="mt-1 line-clamp-2 font-serif text-[17px] font-normal leading-snug text-espresso transition-colors group-hover:text-burgundy">
                            {product.title}
                          </h3>
                        </Link>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex items-center justify-between border-t border-hairline pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                      {totalMatchCount} {totalMatchCount === 1 ? 'Match' : 'Matches'} for
                      &ldquo;{trimmedQuery}&rdquo;
                    </span>
                    <Link
                      href="/shop"
                      onClick={close}
                      className="inline-flex items-center gap-1.5 border-b border-espresso pb-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy"
                    >
                      <span>View all matching formulations</span>
                      <ArrowRight size={12} strokeWidth={1.25} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Zero Results */}
              {trimmedQuery && results.length === 0 && (
                <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center">
                  <p className="font-serif text-[20px] text-espresso">
                    No formulations matched &ldquo;{trimmedQuery}&rdquo;.
                  </p>
                  <Link
                    href="/shop"
                    onClick={close}
                    className="inline-flex items-center gap-1.5 border-b border-espresso pb-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy"
                  >
                    <span>Browse All 20 Formulations</span>
                    <ArrowRight size={12} strokeWidth={1.25} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
