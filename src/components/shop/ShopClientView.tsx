'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import type {
  CategoryHandle,
  Collection,
  RoutineStep,
  SkinConcernHandle,
  SubcategoryHandle,
} from '@/types/shopify';
import type { FilterState, SortOption } from '@/types/commerce';
import { CATALOG } from '@/data/catalog';
import {
  CATEGORY_LABELS,
  CONCERN_LABELS,
  ROUTINE_LABELS,
  SUBCATEGORY_LABELS,
} from '@/data/collections';
import {
  SORT_OPTIONS,
  filterAndSortProducts,
  parseFilterParams,
  serializeFilterParams,
  withCategoryFilter,
} from '@/lib/filters';
import { useUIStore } from '@/store/useUIStore';
import { Button } from '@/components/ui/Button';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { ProductCard } from './ProductCard';
import { FilterSidebar } from './FilterSidebar';
import { MobileFilterDrawer } from './MobileFilterDrawer';

export interface ShopClientViewProps {
  lockedCollection?: Collection;
}

interface ActiveChip {
  key: string;
  label: string;
  onRemove: () => void;
}

export function ShopClientView({ lockedCollection }: ShopClientViewProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const prefersReducedMotion = useReducedMotion();
  const openMobileFilters = useUIStore((state) => state.openMobileFilters);

  const isCategoryLocked =
    lockedCollection?.type === 'category' || lockedCollection?.type === 'curated';
  const isConcernLocked = lockedCollection?.type === 'concern';
  const isRoutineLocked = lockedCollection?.type === 'routine';

  const parsedFilters = useMemo(
    () => parseFilterParams(new URLSearchParams(searchParams.toString())),
    [searchParams],
  );

  const effectiveFilters: FilterState = useMemo(
    () => ({
      q: parsedFilters.q,
      category: isCategoryLocked
        ? (lockedCollection.handle as CategoryHandle)
        : parsedFilters.category,
      subcategory: parsedFilters.subcategory,
      concern: isConcernLocked
        ? (lockedCollection.handle as SkinConcernHandle)
        : parsedFilters.concern,
      routine: isRoutineLocked
        ? (lockedCollection.handle as RoutineStep)
        : parsedFilters.routine,
      sort: parsedFilters.sort,
    }),
    [isCategoryLocked, isConcernLocked, isRoutineLocked, lockedCollection, parsedFilters],
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(CATALOG, effectiveFilters),
    [effectiveFilters],
  );

  const pushFilters = (next: FilterState) => {
    const cleaned: FilterState = {
      ...next,
      category: isCategoryLocked ? undefined : next.category,
      concern: isConcernLocked ? undefined : next.concern,
      routine: isRoutineLocked ? undefined : next.routine,
    };
    const params = serializeFilterParams(cleaned);
    if (isCategoryLocked && next.subcategory) {
      params.set('subcategory', next.subcategory);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const handleClearQuery = () => {
    pushFilters({ ...effectiveFilters, q: undefined });
  };

  const handleSelectCategory = (category: CategoryHandle | undefined) => {
    pushFilters(withCategoryFilter(effectiveFilters, category));
  };

  const handleSelectSubcategory = (subcategory: SubcategoryHandle | undefined) => {
    pushFilters({ ...effectiveFilters, subcategory });
  };

  const handleSelectConcern = (concern: SkinConcernHandle | undefined) => {
    pushFilters({ ...effectiveFilters, concern });
  };

  const handleSelectRoutine = (routine: RoutineStep | undefined) => {
    pushFilters({ ...effectiveFilters, routine });
  };

  const handleSelectSort = (sort: SortOption) => {
    pushFilters({ ...effectiveFilters, sort });
  };

  const handleClearAll = () => {
    pushFilters({
      q: undefined,
      category: isCategoryLocked ? effectiveFilters.category : undefined,
      subcategory: undefined,
      concern: isConcernLocked ? effectiveFilters.concern : undefined,
      routine: isRoutineLocked ? effectiveFilters.routine : undefined,
      sort: 'featured',
    });
  };

  const activeChips: ActiveChip[] = [];
  if (effectiveFilters.q) {
    activeChips.push({
      key: `q-${effectiveFilters.q}`,
      label: `Search: "${effectiveFilters.q}"`,
      onRemove: handleClearQuery,
    });
  }
  if (!isCategoryLocked && effectiveFilters.category) {
    activeChips.push({
      key: `cat-${effectiveFilters.category}`,
      label: CATEGORY_LABELS[effectiveFilters.category],
      onRemove: () => handleSelectCategory(undefined),
    });
  }
  if (effectiveFilters.subcategory) {
    activeChips.push({
      key: `sub-${effectiveFilters.subcategory}`,
      label: SUBCATEGORY_LABELS[effectiveFilters.subcategory],
      onRemove: () => handleSelectSubcategory(undefined),
    });
  }
  if (!isConcernLocked && effectiveFilters.concern) {
    activeChips.push({
      key: `concern-${effectiveFilters.concern}`,
      label: CONCERN_LABELS[effectiveFilters.concern],
      onRemove: () => handleSelectConcern(undefined),
    });
  }
  if (!isRoutineLocked && effectiveFilters.routine) {
    activeChips.push({
      key: `routine-${effectiveFilters.routine}`,
      label: ROUTINE_LABELS[effectiveFilters.routine],
      onRemove: () => handleSelectRoutine(undefined),
    });
  }

  const hasActiveMutableFilters =
    activeChips.length > 0 || effectiveFilters.sort !== 'featured';

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-14">
        {/* Desktop Sticky Left Filter Rail */}
        <FilterSidebar
          filters={effectiveFilters}
          lockedCollection={lockedCollection}
          onSelectCategory={handleSelectCategory}
          onSelectSubcategory={handleSelectSubcategory}
          onSelectConcern={handleSelectConcern}
          onSelectRoutine={handleSelectRoutine}
          onClearAll={handleClearAll}
          hasActiveMutableFilters={hasActiveMutableFilters}
        />

        {/* Main Column */}
        <div className="min-w-0 flex-1">
          {/* Search Results Editorial Banner when ?q= is active */}
          {effectiveFilters.q && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-l-2 border-champagne bg-sand/70 px-5 py-4">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
                  Search Results
                </p>
                <p className="mt-1 font-serif text-[22px] font-normal leading-snug text-espresso">
                  Showing {filteredProducts.length}{' '}
                  {filteredProducts.length === 1 ? 'formula' : 'formulas'} for &ldquo;
                  {effectiveFilters.q}&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={handleClearQuery}
                className="inline-flex min-h-[36px] items-center gap-1.5 border-b border-espresso/40 pb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy"
              >
                <span>Clear search</span>
                <X size={12} strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>
          )}

          {/* Top Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone tabular-nums">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Formula' : 'Formulas'}
            </p>

            <div className="flex items-center gap-4">
              {/* Mobile Filter & Sort Trigger */}
              <button
                type="button"
                onClick={openMobileFilters}
                className="inline-flex h-11 items-center gap-2 rounded-none border-b border-espresso/30 bg-transparent px-1 font-mono text-[10px] uppercase tracking-[0.14em] text-espresso transition-colors hover:border-espresso lg:hidden"
              >
                <SlidersHorizontal size={13} strokeWidth={1.25} aria-hidden="true" />
                <span>
                  Filter &amp; Sort
                  {activeChips.length > 0 ? ` (${activeChips.length})` : ''}
                </span>
              </button>

              {/* Desktop Sort Select */}
              <div className="relative hidden items-center lg:flex">
                <label
                  htmlFor="shop-sort-select"
                  className="mr-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone"
                >
                  Sort
                </label>
                <div className="relative">
                  <select
                    id="shop-sort-select"
                    value={effectiveFilters.sort}
                    onChange={(event) => handleSelectSort(event.target.value as SortOption)}
                    className="input-luxury h-10 min-w-[172px] cursor-pointer appearance-none pr-9 font-sans text-[12px]"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={13}
                    strokeWidth={1.25}
                    aria-hidden="true"
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Whisper-Quiet Underlined Active Filter Chips */}
          {activeChips.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex min-h-[32px] items-center gap-1.5 border-b border-champagne pb-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy focus:outline-none"
                >
                  <span>{chip.label}</span>
                  <X size={11} strokeWidth={1.25} aria-hidden="true" className="text-stone" />
                </button>
              ))}
              <button
                type="button"
                onClick={handleClearAll}
                className="font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy underline underline-offset-4 transition-opacity hover:opacity-75 focus:outline-none"
              >
                Reset All
              </button>
            </div>
          )}

          {/* Product Grid with Framer Motion Layout Transitions */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 border-t border-hairline py-14">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
                No Exact Matches
              </p>
              <h2 className="mt-3 font-serif text-[28px] font-normal leading-snug text-espresso">
                {effectiveFilters.q
                  ? `No formulas matched "${effectiveFilters.q}".`
                  : 'No formulas match that exact combination.'}
              </h2>
              <p className="mt-2 max-w-md font-sans text-[13px] leading-[1.65] text-stone">
                Broaden your search or filter selection to explore complementary formulas
                across the collection.
              </p>
              <Button variant="secondary" className="mt-7" onClick={handleClearAll}>
                Reset All Filters
              </Button>
            </div>
          ) : (
            <motion.div
              layout={!prefersReducedMotion}
              className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-10 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3 lg:gap-x-8"
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  layout={!prefersReducedMotion}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: EDITORIAL_EASE }}
                  className="h-full"
                >
                  <ProductCard product={product} priority={index < 3} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Drawer */}
      <MobileFilterDrawer
        filters={effectiveFilters}
        resultCount={filteredProducts.length}
        lockedCollection={lockedCollection}
        onSelectCategory={handleSelectCategory}
        onSelectSubcategory={handleSelectSubcategory}
        onSelectConcern={handleSelectConcern}
        onSelectRoutine={handleSelectRoutine}
        onSelectSort={handleSelectSort}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
