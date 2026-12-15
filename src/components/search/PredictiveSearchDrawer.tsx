'use client';

import { useEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { CATALOG } from '@/data/catalog';
import { POPULAR_SEARCH_TERMS, searchProducts } from '@/lib/filters';
import { useUIStore } from '@/store/useUIStore';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

export function PredictiveSearchDrawer() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const searchOpen = useUIStore((state) => state.searchOpen);
  const setSearchOpen = useUIStore((state) => state.setSearchOpen);

  useEffect(() => {
    if (!searchOpen) {
      setHighlightedIndex(-1);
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

  useEffect(() => {
    setHighlightedIndex(-1);
  }, [trimmedQuery]);

  const navigateToSearch = (term: string) => {
    const clean = term.trim();
    close();
    if (clean) {
      router.push(`/shop?q=${encodeURIComponent(clean)}`);
    } else {
      router.push('/shop');
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (highlightedIndex >= 0 && results[highlightedIndex]) {
      const target = results[highlightedIndex];
      close();
      router.push(`/product/${target.handle}`);
      return;
    }
    navigateToSearch(query);
  };

  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) {
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1 >= results.length ? 0 : prev + 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev <= 0 ? results.length - 1 : prev - 1));
    }
  };

  const viewAllHref = trimmedQuery
    ? `/shop?q=${encodeURIComponent(trimmedQuery)}`
    : '/shop';

  return (
    <AnimatePresence>
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search formulas"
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
            className="fixed inset-0 h-full w-full cursor-default bg-espresso/30"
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
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
                  Search Formulas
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

              {/* Form with Enter Submit + Explicit Search Button */}
              <form
                onSubmit={handleSubmit}
                role="search"
                className="relative flex items-end gap-3 border-b border-espresso/30 pb-3 transition-colors focus-within:border-burgundy"
              >
                <label htmlFor="predictive-search-input" className="sr-only">
                  Search formulas by title, active molecule, INCI, or concern
                </label>
                <input
                  ref={inputRef}
                  id="predictive-search-input"
                  type="search"
                  enterKeyHint="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  onKeyDown={handleInputKeyDown}
                  placeholder="Search by molecule, INCI, or concern…"
                  autoComplete="off"
                  className="min-w-0 flex-1 rounded-none border-0 bg-transparent font-serif text-[22px] font-normal leading-tight text-espresso placeholder:text-stone/50 focus:outline-none sm:text-[32px] [&::-webkit-search-cancel-button]:hidden"
                />

                {query && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear search query"
                    className="flex h-10 w-10 shrink-0 items-center justify-center text-stone transition-colors hover:text-espresso"
                  >
                    <X size={16} strokeWidth={1.25} aria-hidden="true" />
                  </button>
                )}

                <button
                  type="submit"
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-none bg-burgundy px-4 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-alabaster transition-colors hover:bg-burgundy-dark active:scale-[0.98] sm:px-5"
                >
                  <span>Search</span>
                  <ArrowRight size={12} strokeWidth={1.25} aria-hidden="true" className="hidden sm:inline" />
                </button>
              </form>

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
                    {results.map((product, index) => {
                      const startingPrice = product.variants[0]?.price.amount ?? 0;
                      const isHighlighted = index === highlightedIndex;
                      return (
                        <Link
                          key={product.id}
                          href={`/product/${product.handle}`}
                          onClick={close}
                          className={cn(
                            'group flex flex-col outline-none transition-opacity',
                            isHighlighted && 'ring-1 ring-champagne ring-offset-4 ring-offset-alabaster',
                          )}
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

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                      {totalMatchCount} {totalMatchCount === 1 ? 'Match' : 'Matches'} for
                      &ldquo;{trimmedQuery}&rdquo;
                    </span>
                    <Link
                      href={viewAllHref}
                      onClick={close}
                      className="link-editorial inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso hover:text-burgundy"
                    >
                      <span>View all matching formulas</span>
                      <ArrowRight size={12} strokeWidth={1.25} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}

              {/* Zero Results */}
              {trimmedQuery && results.length === 0 && (
                <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center">
                  <p className="font-serif text-[20px] text-espresso">
                    No formulas matched &ldquo;{trimmedQuery}&rdquo;.
                  </p>
                  <Link
                    href="/shop"
                    onClick={close}
                    className="link-editorial inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso hover:text-burgundy"
                  >
                    <span>Browse All 20 Formulas</span>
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
