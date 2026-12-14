export type CurrencyCode = 'USD' | 'CAD' | 'QAR';

export interface MoneyV2 {
  /** Base catalog price stored in USD; converted dynamically via lib/currency.ts */
  amount: number;
  currencyCode: CurrencyCode;
}

export interface ImageNode {
  url: string; // Always local /images/... path
  altText: string;
  width: number;
  height: number;
}

export interface SEO {
  title: string;
  description: string;
}

export type CategoryHandle =
  | 'cleansers-essences'
  | 'clinical-serums-actives'
  | 'moisturizers-barrier-balms'
  | 'body-hammam-rituals'
  | 'curated-sets-duos';

export type SubcategoryHandle =
  | 'gel-cleansers'
  | 'exfoliating-toners'
  | 'micellar-oils'
  | 'vitamin-c-brightening'
  | 'retinoids-renewal'
  | 'peptides-barrier'
  | 'daily-emulsions'
  | 'night-recovery-creams'
  | 'eye-lip-care'
  | 'botanical-exfoliants'
  | 'nourishing-body-oils'
  | 'mineral-clays'
  | 'discovery-kits'
  | 'am-pm-regimens'
  | 'gift-editions';

export type SkinConcernHandle =
  | 'barrier-repair'
  | 'radiance-uneven-tone'
  | 'deep-hydration'
  | 'firming-renewal';

export type RoutineStep = 'am-defense' | 'pm-recovery';

export type SkinType =
  | 'Dry'
  | 'Dehydrated'
  | 'Sensitive'
  | 'Combination'
  | 'Oily'
  | 'Mature'
  | 'All Skin Types';

export interface ClinicalActive {
  name: string;
  concentration: string; // e.g., "20%", "0.1%", "12% Complex"
  function: string;
  origin: 'Clinical Bio-Active' | 'Botanical Extract' | 'Mineral Complex';
}

export interface ClinicalStudyStat {
  percentage: number; // e.g., 94
  claim: string; // e.g., "saw visibly brighter, more even-toned skin in 28 days"
  sampleSize: string; // e.g., "Independent 42-subject clinical panel"
}

export interface ProductReview {
  id: string;
  author: string;
  location: string; // e.g., "Doha, QA", "Toronto, CA", "Vancouver, CA", "New York, US"
  verifiedBuyer: boolean;
  rating: 4 | 5;
  skinType: SkinType;
  title: string;
  body: string;
  date: string; // ISO date string
}

export interface ProductMetafields {
  clinicalBadge: string; // Short tag on cards, e.g., "20% L-ASCORBIC + FERULIC"
  keyActives: ClinicalActive[];
  inciList: string[];
  skinTypes: SkinType[];
  skinConcerns: SkinConcernHandle[];
  routineSteps: RoutineStep[];
  clinicalHeadline: string; // e.g., "94% saw visibly firmer, brighter skin in 28 days"
  clinicalStats: ClinicalStudyStat[];
  applicationRitual: {
    timing: 'AM' | 'PM' | 'AM & PM' | '2-3x Weekly';
    stepOrder: string; // e.g., "Step 2 — Treat"
    instructions: string;
  };
  textureProfile: string;
  scentProfile: string;
  pairedProductHandles: string[]; // 3 complementary SKU handles
  autoReplenishEligible: boolean;
  autoReplenishDiscountPercent: number; // 15
  bundleSavingsUsd?: number; // Populated for Curated Sets & Duos
  reviews: ProductReview[];
}

export interface ProductVariant {
  id: string; // Shopify GID format: "gid://shopify/ProductVariant/ma-001-30"
  sku: string;
  title: string; // e.g., "30ml / 1.0 fl oz"
  volumeShort: string; // e.g., "30ml"
  price: MoneyV2;
  compareAtPrice?: MoneyV2;
  availableForSale: boolean;
  quantityAvailable: number;
  selectedOptions: Array<{ name: 'Size' | 'Edition'; value: string }>;
  image?: ImageNode;
}

export interface Product {
  id: string; // Shopify GID format: "gid://shopify/Product/ma-001"
  handle: string; // URL slug
  title: string;
  subtitle: string; // Clinical active descriptor
  vendor: 'MAISON ALBA';
  productType: string;
  categoryHandle: CategoryHandle;
  subcategoryHandle: SubcategoryHandle;
  description: string;
  tags: string[];
  featuredImage: ImageNode;
  hoverImage: ImageNode;
  images: ImageNode[];
  variants: ProductVariant[];
  metafields: ProductMetafields;
  ratingSummary: {
    average: number;
    count: number;
  };
  isBestseller: boolean;
  bestsellerRank: number;
  isNewArrival?: boolean;
  seo: SEO;
}

export interface Collection {
  id: string; // "gid://shopify/Collection/..."
  handle: string;
  title: string;
  eyebrow: string;
  description: string;
  type: 'category' | 'concern' | 'routine' | 'curated';
  image: ImageNode;
  subcategories?: Array<{
    handle: SubcategoryHandle;
    label: string;
  }>;
  seo: SEO;
}
