'use client';

import { Check } from 'lucide-react';
import type {
  CategoryHandle,
  Collection,
  RoutineStep,
  SkinConcernHandle,
  SubcategoryHandle,
} from '@/types/shopify';
import type { FilterState, SortOption } from '@/types/commerce';
import {
  CATEGORY_COLLECTIONS,
  CATEGORY_SUBCATEGORY_MAP,
  CONCERN_COLLECTIONS,
  ROUTINE_COLLECTIONS,
  SUBCATEGORY_LABELS,
} from '@/data/collections';
import { useUIStore } from '@/store/useUIStore';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { SlidingTabUnderline } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

export interface MobileFilterDrawerProps {
  filters: FilterState;
  resultCount: number;
  lockedCollection?: Collection;
  onSelectCategory: (category: CategoryHandle | undefined) => void;
  onSelectSubcategory: (subcategory: SubcategoryHandle | undefined) => void;
  onSelectConcern: (concern: SkinConcernHandle | undefined) => void;
  onSelectRoutine: (routine: RoutineStep | undefined) => void;
  onSelectSort: (sort: SortOption) => void;
  onClearAll: () => void;
}

const COMPACT_SORT_TABS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'bestselling', label: 'Bestselling' },
  { value: 'price-asc', label: 'Low–High' },
  { value: 'price-desc', label: 'High–Low' },
];

function CheckSquare({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-[14px] w-[14px] shrink-0 items-center justify-center rounded-none border transition-colors',
        checked
          ? 'border-burgundy bg-burgundy text-alabaster'
          : 'border-espresso/30 bg-transparent',
      )}
    >
      {checked && <Check size={10} strokeWidth={1.5} />}
    </span>
  );
}

export function MobileFilterDrawer({
  filters,
  resultCount,
  lockedCollection,
  onSelectCategory,
  onSelectSubcategory,
  onSelectConcern,
  onSelectRoutine,
  onSelectSort,
  onClearAll,
}: MobileFilterDrawerProps) {
  const mobileFiltersOpen = useUIStore((state) => state.mobileFiltersOpen);
  const setMobileFiltersOpen = useUIStore((state) => state.setMobileFiltersOpen);

  const isCategoryLocked =
    lockedCollection?.type === 'category' || lockedCollection?.type === 'curated';
  const isConcernLocked = lockedCollection?.type === 'concern';
  const isRoutineLocked = lockedCollection?.type === 'routine';

  const activeCategoryForSubs = isCategoryLocked
    ? (lockedCollection.handle as CategoryHandle)
    : filters.category;

  const close = () => setMobileFiltersOpen(false);

  return (
    <Drawer
      isOpen={mobileFiltersOpen}
      onClose={close}
      side="right"
      eyebrow="Refine Catalog"
      title="Filter & Sort"
      footer={
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onClearAll}
            className="shrink-0 border-b border-espresso/40 pb-0.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy"
          >
            Clear All
          </button>
          <Button variant="primary" onClick={close} className="min-w-[180px]">
            Show {resultCount} {resultCount === 1 ? 'Result' : 'Results'}
          </Button>
        </div>
      }
    >
      {/* Sort — Single Horizontal Underlined Tab Row */}
      <div className="border-b border-hairline pb-5">
        <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
          Sort By
        </p>
        <div
          role="tablist"
          aria-label="Sort formulas"
          className="no-scrollbar flex items-center gap-5 overflow-x-auto pb-1"
        >
          {COMPACT_SORT_TABS.map((option) => {
            const active = filters.sort === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectSort(option.value)}
                className={cn(
                  'relative shrink-0 whitespace-nowrap pb-2 font-sans text-[12px] transition-colors',
                  active ? 'font-medium text-espresso' : 'text-stone hover:text-espresso',
                )}
              >
                {option.label}
                {active && <SlidingTabUnderline layoutId="mobile-filter-sort" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category & Subcategory — Open-Canvas Hairline Rows */}
      {isCategoryLocked &&
      lockedCollection.subcategories &&
      lockedCollection.subcategories.length > 0 ? (
        <div className="pt-6">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Subcategory
          </p>
          <div>
            <button
              type="button"
              onClick={() => onSelectSubcategory(undefined)}
              aria-pressed={!filters.subcategory}
              className="flex min-h-[48px] w-full items-center justify-between border-b border-hairline py-3.5 text-left font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
            >
              <span className={cn(!filters.subcategory && 'font-medium')}>All</span>
              <CheckSquare checked={!filters.subcategory} />
            </button>
            {lockedCollection.subcategories.map((sub) => {
              const active = filters.subcategory === sub.handle;
              return (
                <button
                  key={sub.handle}
                  type="button"
                  onClick={() => onSelectSubcategory(active ? undefined : sub.handle)}
                  aria-pressed={active}
                  className="flex min-h-[48px] w-full items-center justify-between border-b border-hairline py-3.5 text-left font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                >
                  <span className={cn(active && 'font-medium')}>{sub.label}</span>
                  <CheckSquare checked={active} />
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="pt-6">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Category
          </p>
          <div>
            <button
              type="button"
              onClick={() => onSelectCategory(undefined)}
              aria-pressed={!filters.category}
              className="flex min-h-[48px] w-full items-center justify-between border-b border-hairline py-3.5 text-left font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
            >
              <span className={cn(!filters.category && 'font-medium')}>All Formulas</span>
              <CheckSquare checked={!filters.category} />
            </button>

            {CATEGORY_COLLECTIONS.map((cat) => {
              const catHandle = cat.handle as CategoryHandle;
              const active = activeCategoryForSubs === catHandle;
              const subcategories = CATEGORY_SUBCATEGORY_MAP[catHandle];

              return (
                <div key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(active ? undefined : catHandle)}
                    aria-pressed={active}
                    className="flex min-h-[48px] w-full items-center justify-between border-b border-hairline py-3.5 text-left font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                  >
                    <span className={cn(active && 'font-medium')}>{cat.title}</span>
                    <CheckSquare checked={active} />
                  </button>

                  {active && subcategories.length > 0 && (
                    <div className="pl-4">
                      {subcategories.map((subHandle) => {
                        const subActive = filters.subcategory === subHandle;
                        return (
                          <button
                            key={subHandle}
                            type="button"
                            onClick={() =>
                              onSelectSubcategory(subActive ? undefined : subHandle)
                            }
                            aria-pressed={subActive}
                            className="flex min-h-[44px] w-full items-center justify-between border-b border-hairline/70 py-3 text-left font-sans text-[12px] text-stone transition-colors hover:text-espresso"
                          >
                            <span className={cn(subActive && 'font-medium text-espresso')}>
                              {SUBCATEGORY_LABELS[subHandle]}
                            </span>
                            <CheckSquare checked={subActive} />
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Concern */}
      {!isConcernLocked && (
        <div className="pt-7">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Skin Concern
          </p>
          <div>
            {CONCERN_COLLECTIONS.map((concern) => {
              const handle = concern.handle as SkinConcernHandle;
              const active = filters.concern === handle;
              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => onSelectConcern(active ? undefined : handle)}
                  aria-pressed={active}
                  className="flex min-h-[48px] w-full items-center justify-between border-b border-hairline py-3.5 text-left font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                >
                  <span className={cn(active && 'font-medium')}>{concern.title}</span>
                  <CheckSquare checked={active} />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Routine */}
      {!isRoutineLocked && (
        <div className="pt-7 pb-2">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Routine
          </p>
          <div>
            {ROUTINE_COLLECTIONS.map((routine) => {
              const handle = routine.handle as RoutineStep;
              const active = filters.routine === handle;
              return (
                <button
                  key={routine.id}
                  type="button"
                  onClick={() => onSelectRoutine(active ? undefined : handle)}
                  aria-pressed={active}
                  className="flex min-h-[48px] w-full items-center justify-between border-b border-hairline py-3.5 text-left font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                >
                  <span className={cn(active && 'font-medium')}>{routine.title}</span>
                  <CheckSquare checked={active} />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </Drawer>
  );
}
