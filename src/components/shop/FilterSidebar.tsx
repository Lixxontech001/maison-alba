'use client';

import type {
  CategoryHandle,
  Collection,
  RoutineStep,
  SkinConcernHandle,
  SubcategoryHandle,
} from '@/types/shopify';
import type { FilterState } from '@/types/commerce';
import {
  CATEGORY_COLLECTIONS,
  CATEGORY_SUBCATEGORY_MAP,
  CONCERN_COLLECTIONS,
  ROUTINE_COLLECTIONS,
  SUBCATEGORY_LABELS,
} from '@/data/collections';
import { cn } from '@/lib/utils';

export interface FilterSidebarProps {
  filters: FilterState;
  lockedCollection?: Collection;
  onSelectCategory: (category: CategoryHandle | undefined) => void;
  onSelectSubcategory: (subcategory: SubcategoryHandle | undefined) => void;
  onSelectConcern: (concern: SkinConcernHandle | undefined) => void;
  onSelectRoutine: (routine: RoutineStep | undefined) => void;
  onClearAll: () => void;
  hasActiveMutableFilters: boolean;
}

export function FilterSidebar({
  filters,
  lockedCollection,
  onSelectCategory,
  onSelectSubcategory,
  onSelectConcern,
  onSelectRoutine,
  onClearAll,
  hasActiveMutableFilters,
}: FilterSidebarProps) {
  const isCategoryLocked =
    lockedCollection?.type === 'category' || lockedCollection?.type === 'curated';
  const isConcernLocked = lockedCollection?.type === 'concern';
  const isRoutineLocked = lockedCollection?.type === 'routine';

  const activeCategoryForSubcategories = isCategoryLocked
    ? (lockedCollection.handle as CategoryHandle)
    : filters.category;

  return (
    <aside
      aria-label="Catalog filters"
      className="sticky top-[96px] hidden w-[240px] shrink-0 self-start lg:block"
    >
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-espresso">
          Filter By
        </span>
        {hasActiveMutableFilters && (
          <button
            type="button"
            onClick={onClearAll}
            className="font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-burgundy underline underline-offset-4 transition-opacity hover:opacity-75"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Category / Subcategories */}
      {isCategoryLocked && lockedCollection.subcategories && lockedCollection.subcategories.length > 0 ? (
        <div className="border-b border-hairline py-6">
          <h3 className="mb-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Subcategory
          </h3>
          <ul className="space-y-2.5">
            <li>
              <button
                type="button"
                onClick={() => onSelectSubcategory(undefined)}
                aria-pressed={!filters.subcategory}
                className={cn(
                  'flex w-full items-center gap-2.5 text-left font-sans text-[13px] transition-colors',
                  !filters.subcategory
                    ? 'font-medium text-burgundy'
                    : 'text-espresso hover:text-burgundy',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-[7px] w-[7px] shrink-0 rounded-none border',
                    !filters.subcategory
                      ? 'border-burgundy bg-burgundy'
                      : 'border-hairline bg-transparent',
                  )}
                />
                All {lockedCollection.title}
              </button>
            </li>
            {lockedCollection.subcategories.map((sub) => {
              const active = filters.subcategory === sub.handle;
              return (
                <li key={sub.handle}>
                  <button
                    type="button"
                    onClick={() => onSelectSubcategory(active ? undefined : sub.handle)}
                    aria-pressed={active}
                    className={cn(
                      'flex w-full items-center gap-2.5 text-left font-sans text-[13px] transition-colors',
                      active
                        ? 'font-medium text-burgundy'
                        : 'text-stone hover:text-espresso',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-[7px] w-[7px] shrink-0 rounded-none border',
                        active
                          ? 'border-burgundy bg-burgundy'
                          : 'border-hairline bg-transparent',
                      )}
                    />
                    {sub.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : (
        <div className="border-b border-hairline py-6">
          <h3 className="mb-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Category
          </h3>
          <ul className="space-y-2.5">
            <li>
              <button
                type="button"
                onClick={() => onSelectCategory(undefined)}
                aria-pressed={!filters.category}
                className={cn(
                  'flex w-full items-center gap-2.5 text-left font-sans text-[13px] transition-colors',
                  !filters.category
                    ? 'font-medium text-burgundy'
                    : 'text-espresso hover:text-burgundy',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'h-[7px] w-[7px] shrink-0 rounded-none border',
                    !filters.category
                      ? 'border-burgundy bg-burgundy'
                      : 'border-hairline bg-transparent',
                  )}
                />
                All Formulations
              </button>
            </li>
            {CATEGORY_COLLECTIONS.map((cat) => {
              const catHandle = cat.handle as CategoryHandle;
              const isSelected = activeCategoryForSubcategories === catHandle;
              const subcategories = CATEGORY_SUBCATEGORY_MAP[catHandle];

              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(isSelected ? undefined : catHandle)}
                    aria-pressed={isSelected}
                    className={cn(
                      'flex w-full items-start gap-2.5 text-left font-sans text-[13px] leading-snug transition-colors',
                      isSelected
                        ? 'font-medium text-burgundy'
                        : 'text-stone hover:text-espresso',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-1.5 h-[7px] w-[7px] shrink-0 rounded-none border',
                        isSelected
                          ? 'border-burgundy bg-burgundy'
                          : 'border-hairline bg-transparent',
                      )}
                    />
                    <span>{cat.title}</span>
                  </button>

                  {isSelected && subcategories.length > 0 && (
                    <ul className="ml-1.5 mt-2 space-y-1.5 border-l border-hairline pl-3.5">
                      {subcategories.map((subHandle) => {
                        const subActive = filters.subcategory === subHandle;
                        return (
                          <li key={subHandle}>
                            <button
                              type="button"
                              onClick={() =>
                                onSelectSubcategory(subActive ? undefined : subHandle)
                              }
                              aria-pressed={subActive}
                              className={cn(
                                'text-left font-sans text-[12px] transition-colors',
                                subActive
                                  ? 'font-medium text-espresso underline underline-offset-4'
                                  : 'text-stone hover:text-espresso',
                              )}
                            >
                              {SUBCATEGORY_LABELS[subHandle]}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Skin Concern */}
      {!isConcernLocked && (
        <div className="border-b border-hairline py-6">
          <h3 className="mb-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Skin Concern
          </h3>
          <ul className="space-y-2.5">
            {CONCERN_COLLECTIONS.map((concern) => {
              const handle = concern.handle as SkinConcernHandle;
              const active = filters.concern === handle;
              return (
                <li key={concern.id}>
                  <button
                    type="button"
                    onClick={() => onSelectConcern(active ? undefined : handle)}
                    aria-pressed={active}
                    className={cn(
                      'flex w-full items-start gap-2.5 text-left font-sans text-[13px] leading-snug transition-colors',
                      active
                        ? 'font-medium text-burgundy'
                        : 'text-stone hover:text-espresso',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mt-1.5 h-[7px] w-[7px] shrink-0 rounded-none border',
                        active
                          ? 'border-burgundy bg-burgundy'
                          : 'border-hairline bg-transparent',
                      )}
                    />
                    <span>{concern.title}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Routine */}
      {!isRoutineLocked && (
        <div className="py-6">
          <h3 className="mb-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Routine
          </h3>
          <ul className="space-y-2.5">
            {ROUTINE_COLLECTIONS.map((routine) => {
              const handle = routine.handle as RoutineStep;
              const active = filters.routine === handle;
              return (
                <li key={routine.id}>
                  <button
                    type="button"
                    onClick={() => onSelectRoutine(active ? undefined : handle)}
                    aria-pressed={active}
                    className={cn(
                      'flex w-full items-center gap-2.5 text-left font-sans text-[13px] transition-colors',
                      active
                        ? 'font-medium text-burgundy'
                        : 'text-stone hover:text-espresso',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'h-[7px] w-[7px] shrink-0 rounded-none border',
                        active
                          ? 'border-burgundy bg-burgundy'
                          : 'border-hairline bg-transparent',
                      )}
                    />
                    {routine.title}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </aside>
  );
}
