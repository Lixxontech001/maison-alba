import type {
  CategoryHandle,
  Product,
  RoutineStep,
  SkinConcernHandle,
  SubcategoryHandle,
} from '@/types/shopify';
import type { FilterState, SortOption } from '@/types/commerce';
import { CATEGORY_SUBCATEGORY_MAP } from '@/data/collections';

export const POPULAR_SEARCH_TERMS = [
  'Vitamin C',
  'Retinaldehyde',
  'Niacinamide',
  'Ceramides',
  'Argan',
  'Hammam',
] as const;

export const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'bestselling', label: 'Bestselling' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

const VALID_CATEGORIES = new Set<string>([
  'cleansers-essences',
  'clinical-serums-actives',
  'moisturizers-barrier-balms',
  'body-hammam-rituals',
  'curated-sets-duos',
]);

const VALID_SUBCATEGORIES = new Set<string>([
  'gel-cleansers',
  'exfoliating-toners',
  'micellar-oils',
  'vitamin-c-brightening',
  'retinoids-renewal',
  'peptides-barrier',
  'daily-emulsions',
  'night-recovery-creams',
  'eye-lip-care',
  'botanical-exfoliants',
  'nourishing-body-oils',
  'mineral-clays',
  'discovery-kits',
  'am-pm-regimens',
  'gift-editions',
]);

const VALID_CONCERNS = new Set<string>([
  'barrier-repair',
  'radiance-uneven-tone',
  'deep-hydration',
  'firming-renewal',
]);

const VALID_ROUTINES = new Set<string>(['am-defense', 'pm-recovery']);

const VALID_SORTS = new Set<string>(['featured', 'bestselling', 'price-asc', 'price-desc']);

function readParam(
  source: URLSearchParams | Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  if (source instanceof URLSearchParams) {
    return source.get(key) ?? undefined;
  }
  const value = source[key];
  if (Array.isArray(value)) {
    return value[0];
  }
  return value;
}

export function isSubcategoryCompatibleWithCategory(
  category: CategoryHandle | undefined,
  subcategory: SubcategoryHandle | undefined,
): boolean {
  if (!category || !subcategory) {
    return true;
  }
  return CATEGORY_SUBCATEGORY_MAP[category].includes(subcategory);
}

export function parseFilterParams(
  source: URLSearchParams | Record<string, string | string[] | undefined>,
): FilterState {
  const rawQuery = readParam(source, 'q');
  const rawCategory = readParam(source, 'category');
  const rawSubcategory = readParam(source, 'subcategory');
  const rawConcern = readParam(source, 'concern');
  const rawRoutine = readParam(source, 'routine');
  const rawSort = readParam(source, 'sort');

  const q = rawQuery && rawQuery.trim().length > 0 ? rawQuery.trim() : undefined;

  const category =
    rawCategory && VALID_CATEGORIES.has(rawCategory)
      ? (rawCategory as CategoryHandle)
      : undefined;

  const parsedSubcategory =
    rawSubcategory && VALID_SUBCATEGORIES.has(rawSubcategory)
      ? (rawSubcategory as SubcategoryHandle)
      : undefined;

  const subcategory =
    parsedSubcategory && isSubcategoryCompatibleWithCategory(category, parsedSubcategory)
      ? parsedSubcategory
      : undefined;

  const concern =
    rawConcern && VALID_CONCERNS.has(rawConcern)
      ? (rawConcern as SkinConcernHandle)
      : undefined;

  const routine =
    rawRoutine && VALID_ROUTINES.has(rawRoutine) ? (rawRoutine as RoutineStep) : undefined;

  const sort: SortOption =
    rawSort && VALID_SORTS.has(rawSort) ? (rawSort as SortOption) : 'featured';

  return {
    q,
    category,
    subcategory,
    concern,
    routine,
    sort,
  };
}

export function serializeFilterParams(filters: FilterState): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.q && filters.q.trim().length > 0) {
    params.set('q', filters.q.trim());
  }
  if (filters.category) {
    params.set('category', filters.category);
  }
  if (
    filters.subcategory &&
    isSubcategoryCompatibleWithCategory(filters.category, filters.subcategory)
  ) {
    params.set('subcategory', filters.subcategory);
  }
  if (filters.concern) {
    params.set('concern', filters.concern);
  }
  if (filters.routine) {
    params.set('routine', filters.routine);
  }
  if (filters.sort && filters.sort !== 'featured') {
    params.set('sort', filters.sort);
  }

  return params;
}

export function withCategoryFilter(
  current: FilterState,
  category: CategoryHandle | undefined,
): FilterState {
  const subcategory =
    current.subcategory && isSubcategoryCompatibleWithCategory(category, current.subcategory)
      ? current.subcategory
      : undefined;
  return {
    ...current,
    category,
    subcategory,
  };
}

function getStartingPriceUsd(product: Product): number {
  return product.variants.reduce(
    (min, variant) => (variant.price.amount < min ? variant.price.amount : min),
    product.variants[0]?.price.amount ?? 0,
  );
}

export function filterAndSortProducts(
  products: readonly Product[],
  filters: FilterState,
): Product[] {
  const trimmedQuery = filters.q?.trim() ?? '';
  const searchScores = new Map<string, number>();

  const filtered = products.filter((product) => {
    if (trimmedQuery) {
      const score = scoreProductSearch(product, trimmedQuery);
      if (score <= 0) {
        return false;
      }
      searchScores.set(product.id, score);
    }
    if (filters.category && product.categoryHandle !== filters.category) {
      return false;
    }
    if (filters.subcategory && product.subcategoryHandle !== filters.subcategory) {
      return false;
    }
    if (filters.concern && !product.metafields.skinConcerns.includes(filters.concern)) {
      return false;
    }
    if (filters.routine && !product.metafields.routineSteps.includes(filters.routine)) {
      return false;
    }
    return true;
  });

  const sorted = [...filtered];

  switch (filters.sort) {
    case 'bestselling':
      sorted.sort((a, b) => {
        if (a.isBestseller !== b.isBestseller) {
          return a.isBestseller ? -1 : 1;
        }
        return a.bestsellerRank - b.bestsellerRank;
      });
      break;
    case 'price-asc':
      sorted.sort((a, b) => getStartingPriceUsd(a) - getStartingPriceUsd(b));
      break;
    case 'price-desc':
      sorted.sort((a, b) => getStartingPriceUsd(b) - getStartingPriceUsd(a));
      break;
    case 'featured':
    default:
      if (trimmedQuery) {
        sorted.sort((a, b) => {
          const diff = (searchScores.get(b.id) ?? 0) - (searchScores.get(a.id) ?? 0);
          return diff !== 0 ? diff : a.bestsellerRank - b.bestsellerRank;
        });
      } else {
        sorted.sort((a, b) => a.bestsellerRank - b.bestsellerRank);
      }
      break;
  }

  return sorted;
}

/**
 * Predictive search scoring (PRD Section 5.5):
 * - Weight 3: title & subtitle
 * - Weight 2: keyActives[].name & inciList
 * - Weight 1: skinConcerns, categoryHandle, subcategoryHandle, and tags
 */
export function scoreProductSearch(product: Product, rawQuery: string): number {
  const normalizedQuery = rawQuery.trim().toLowerCase();
  if (!normalizedQuery) {
    return 0;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) {
    return 0;
  }

  const primaryText = `${product.title} ${product.subtitle}`.toLowerCase();
  const secondaryText = [
    ...product.metafields.keyActives.map((active) => active.name),
    ...product.metafields.inciList,
  ]
    .join(' ')
    .toLowerCase();
  const tertiaryText = [
    ...product.metafields.skinConcerns,
    product.categoryHandle.replace(/-/g, ' '),
    product.subcategoryHandle.replace(/-/g, ' '),
    ...product.tags,
  ]
    .join(' ')
    .toLowerCase();

  let totalScore = 0;

  // Full phrase bonus maintains precise ranking for multi-word queries like "vitamin c"
  if (primaryText.includes(normalizedQuery)) {
    totalScore += 6;
  } else if (secondaryText.includes(normalizedQuery)) {
    totalScore += 4;
  } else if (tertiaryText.includes(normalizedQuery)) {
    totalScore += 2;
  }

  for (const token of tokens) {
    let tokenMatched = false;
    if (primaryText.includes(token)) {
      totalScore += 3;
      tokenMatched = true;
    }
    if (secondaryText.includes(token)) {
      totalScore += 2;
      tokenMatched = true;
    }
    if (tertiaryText.includes(token)) {
      totalScore += 1;
      tokenMatched = true;
    }
    if (!tokenMatched) {
      return 0;
    }
  }

  return totalScore;
}

export function searchProducts(
  products: readonly Product[],
  rawQuery: string,
  limit = 8,
): Product[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) {
    return [];
  }

  return products
    .map((product) => ({ product, score: scoreProductSearch(product, trimmed) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => {
      if (b.score !== a.score) {
        return b.score - a.score;
      }
      return a.product.bestsellerRank - b.product.bestsellerRank;
    })
    .slice(0, limit)
    .map((entry) => entry.product);
}
