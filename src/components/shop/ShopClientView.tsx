'use client';

import { useMemo } from 'react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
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
    // Preserve subcategory on locked category collections since cleaned.category is omitted
    if (isCategoryLocked && next.subcategory) {
      params.set('subcategory', next.subcategory);
    }
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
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
      category: isCategoryLocked ? effectiveFilters.category : undefined,
      subcategory: undefined,
      concern: isConcernLocked ? effectiveFilters.concern : undefined,
      routine: isRoutineLocked ? effectiveFilters.routine : undefined,
      sort: 'featured',
    });
  };

  const activeChips: ActiveChip[] = [];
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
    <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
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

        {/* Main Column: Utility Bar + Chips + Grid */}
        <div className="min-w-0 flex-1">
          {/* Top Utility Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-stone tabular-nums">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Formulation' : 'Formulations'}
            </p>

            <div className="flex items-center gap-3">
              {/* Mobile Filter & Sort Trigger */}
              <button
                type="button"
                onClick={openMobileFilters}
                className="inline-flex h-11 items-center gap-2 rounded-none border border-hairline bg-crisp px-4 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors hover:border-espresso lg:hidden"
              >
                <SlidersHorizontal size={14} strokeWidth={1.25} aria-hidden="true" />
                <span>
                  Filter &amp; Sort
                  {activeChips.length > 0 ? ` (${activeChips.length})` : ''}
                </span>
              </button>

              {/* Desktop Sort Select */}
              <div className="relative hidden items-center lg:flex">
                <label
                  htmlFor="shop-sort-select"
                  className="mr-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
                >
                  Sort
                </label>
                <select
                  id="shop-sort-select"
                  value={effectiveFilters.sort}
                  onChange={(event) => handleSelectSort(event.target.value as SortOption)}
                  className="h-11 appearance-none rounded-none border border-hairline bg-crisp pl-4 pr-10 font-sans text-[12px] text-espresso transition-colors focus:border-espresso focus:outline-none"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  size={14}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-stone"
                />
              </div>
            </div>
          </div>

          {/* Removable Active Filter Chips */}
          {activeChips.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex min-h-[36px] items-center gap-2 rounded-none border border-hairline bg-crisp px-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-espresso"
                >
                  <span>{chip.label}</span>
                  <X size={12} strokeWidth={1.25} aria-hidden="true" className="text-stone" />
                </button>
              ))}
              <button
                type="button"
                onClick={handleClearAll}
                className="ml-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-burgundy underline underline-offset-4 transition-opacity hover:opacity-75"
              >
                Reset All
              </button>
            </div>
          )}

          {/* Product Grid or Empty Filter State */}
          {filteredProducts.length === 0 ? (
            <div className="mt-10 flex flex-col items-start border border-hairline bg-sand/50 px-6 py-12 sm:px-10">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
                No Exact Matches
              </p>
              <h2 className="mt-3 font-serif text-[28px] font-normal leading-snug text-espresso">
                No formulations match that exact combination.
              </h2>
              <p className="mt-2 max-w-md font-sans text-[13px] leading-[1.65] text-stone">
                Broaden your skin concern or routine selection to explore complementary
                formulations across the apothecary catalog.
              </p>
              <Button variant="secondary" className="mt-7" onClick={handleClearAll}>
                Reset All Filters
              </Button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-12 md:grid-cols-3">
              {filteredProducts.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 3}
                />
              ))}
            </div>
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
