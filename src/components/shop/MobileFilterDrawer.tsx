'use client';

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
import { SORT_OPTIONS } from '@/lib/filters';
import { useUIStore } from '@/store/useUIStore';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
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
        <div className="grid grid-cols-[auto_1fr] gap-3">
          <Button variant="secondary" onClick={onClearAll}>
            Clear All
          </Button>
          <Button variant="primary" fullWidth onClick={close}>
            View {resultCount} {resultCount === 1 ? 'Formulation' : 'Formulations'}
          </Button>
        </div>
      }
    >
      {/* Sort */}
      <div className="border-b border-hairline pb-6">
        <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
          Sort By
        </p>
        <div className="grid grid-cols-2 gap-2">
          {SORT_OPTIONS.map((option) => {
            const active = filters.sort === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => onSelectSort(option.value)}
                aria-pressed={active}
                className={cn(
                  'flex min-h-[44px] items-center justify-center rounded-none border px-3 text-center font-sans text-[11px] font-medium transition-colors',
                  active
                    ? 'border-burgundy bg-burgundy-tint text-burgundy'
                    : 'border-hairline bg-crisp text-espresso hover:border-espresso',
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category & Subcategory */}
      {isCategoryLocked && lockedCollection.subcategories && lockedCollection.subcategories.length > 0 ? (
        <div className="border-b border-hairline py-6">
          <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Subcategory
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSelectSubcategory(undefined)}
              aria-pressed={!filters.subcategory}
              className={cn(
                'min-h-[44px] rounded-none border px-3.5 font-sans text-[11px] font-medium uppercase tracking-[0.12em] transition-colors',
                !filters.subcategory
                  ? 'border-burgundy bg-burgundy-tint text-burgundy'
                  : 'border-hairline bg-crisp text-espresso',
              )}
            >
              All
            </button>
            {lockedCollection.subcategories.map((sub) => {
              const active = filters.subcategory === sub.handle;
              return (
                <button
                  key={sub.handle}
                  type="button"
                  onClick={() => onSelectSubcategory(active ? undefined : sub.handle)}
                  aria-pressed={active}
                  className={cn(
                    'min-h-[44px] rounded-none border px-3.5 font-sans text-[11px] font-medium transition-colors',
                    active
                      ? 'border-burgundy bg-burgundy-tint text-burgundy'
                      : 'border-hairline bg-crisp text-espresso',
                  )}
                >
                  {sub.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="border-b border-hairline py-6">
          <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Category
          </p>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onSelectCategory(undefined)}
              aria-pressed={!filters.category}
              className={cn(
                'flex min-h-[44px] w-full items-center justify-between rounded-none border px-4 font-sans text-[12px] transition-colors',
                !filters.category
                  ? 'border-burgundy bg-burgundy-tint font-medium text-burgundy'
                  : 'border-hairline bg-crisp text-espresso',
              )}
            >
              <span>All Formulations</span>
            </button>
            {CATEGORY_COLLECTIONS.map((cat) => {
              const catHandle = cat.handle as CategoryHandle;
              const active = activeCategoryForSubs === catHandle;
              const subcategories = CATEGORY_SUBCATEGORY_MAP[catHandle];

              return (
                <div key={cat.id} className="space-y-2">
                  <button
                    type="button"
                    onClick={() => onSelectCategory(active ? undefined : catHandle)}
                    aria-pressed={active}
                    className={cn(
                      'flex min-h-[44px] w-full items-center justify-between rounded-none border px-4 text-left font-sans text-[12px] transition-colors',
                      active
                        ? 'border-burgundy bg-burgundy-tint font-medium text-burgundy'
                        : 'border-hairline bg-crisp text-espresso',
                    )}
                  >
                    <span>{cat.title}</span>
                  </button>

                  {active && subcategories.length > 0 && (
                    <div className="flex flex-wrap gap-2 pl-2">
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
                            className={cn(
                              'min-h-[40px] rounded-none border px-3 font-sans text-[11px] transition-colors',
                              subActive
                                ? 'border-espresso bg-espresso text-alabaster'
                                : 'border-hairline bg-alabaster text-stone',
                            )}
                          >
                            {SUBCATEGORY_LABELS[subHandle]}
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
        <div className="border-b border-hairline py-6">
          <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Skin Concern
          </p>
          <div className="grid grid-cols-1 gap-2">
            {CONCERN_COLLECTIONS.map((concern) => {
              const handle = concern.handle as SkinConcernHandle;
              const active = filters.concern === handle;
              return (
                <button
                  key={concern.id}
                  type="button"
                  onClick={() => onSelectConcern(active ? undefined : handle)}
                  aria-pressed={active}
                  className={cn(
                    'flex min-h-[44px] items-center justify-between rounded-none border px-4 text-left font-sans text-[12px] transition-colors',
                    active
                      ? 'border-burgundy bg-burgundy-tint font-medium text-burgundy'
                      : 'border-hairline bg-crisp text-espresso',
                  )}
                >
                  <span>{concern.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Routine */}
      {!isRoutineLocked && (
        <div className="pt-6">
          <p className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Routine
          </p>
          <div className="grid grid-cols-2 gap-2">
            {ROUTINE_COLLECTIONS.map((routine) => {
              const handle = routine.handle as RoutineStep;
              const active = filters.routine === handle;
              return (
                <button
                  key={routine.id}
                  type="button"
                  onClick={() => onSelectRoutine(active ? undefined : handle)}
                  aria-pressed={active}
                  className={cn(
                    'flex min-h-[44px] items-center justify-center rounded-none border px-3 font-sans text-[11px] font-medium uppercase tracking-[0.12em] transition-colors',
                    active
                      ? 'border-burgundy bg-burgundy-tint text-burgundy'
                      : 'border-hairline bg-crisp text-espresso',
                  )}
                >
                  {routine.title}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </Drawer>
  );
}
