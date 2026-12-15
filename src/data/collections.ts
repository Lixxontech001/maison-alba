import type {
  CategoryHandle,
  Collection,
  RoutineStep,
  SkinConcernHandle,
  SubcategoryHandle,
} from '@/types/shopify';

export const CATEGORY_SUBCATEGORY_MAP: Record<CategoryHandle, SubcategoryHandle[]> = {
  'cleansers-essences': ['gel-cleansers', 'exfoliating-toners', 'micellar-oils'],
  'clinical-serums-actives': ['vitamin-c-brightening', 'retinoids-renewal', 'peptides-barrier'],
  'moisturizers-barrier-balms': ['daily-emulsions', 'night-recovery-creams', 'eye-lip-care'],
  'body-hammam-rituals': ['botanical-exfoliants', 'nourishing-body-oils', 'mineral-clays'],
  'curated-sets-duos': ['discovery-kits', 'am-pm-regimens', 'gift-editions'],
};

export const CATEGORY_LABELS: Record<CategoryHandle, string> = {
  'cleansers-essences': 'Cleansers & Toners',
  'clinical-serums-actives': 'Face Serums',
  'moisturizers-barrier-balms': 'Moisturizers & Eye Care',
  'body-hammam-rituals': 'Body & Hammam',
  'curated-sets-duos': 'Gift Sets & Kits',
};

export const SUBCATEGORY_LABELS: Record<SubcategoryHandle, string> = {
  'gel-cleansers': 'Gel & Cream Cleansers',
  'exfoliating-toners': 'Exfoliating Toners',
  'micellar-oils': 'Cleansing Oils',
  'vitamin-c-brightening': 'Vitamin C & Brightening',
  'retinoids-renewal': 'Overnight Retinal',
  'peptides-barrier': 'Peptides & Hydration',
  'daily-emulsions': 'Daily Moisturizers & SPF',
  'night-recovery-creams': 'Night Creams',
  'eye-lip-care': 'Eye Care',
  'botanical-exfoliants': 'Body Scrubs',
  'nourishing-body-oils': 'Body Oils & Serums',
  'mineral-clays': 'Clay Masks',
  'discovery-kits': 'Discovery Kits',
  'am-pm-regimens': 'Day & Night Sets',
  'gift-editions': 'Gift Editions',
};

export const CONCERN_LABELS: Record<SkinConcernHandle, string> = {
  'barrier-repair': 'Calm & Repair',
  'radiance-uneven-tone': 'Glow & Even Tone',
  'deep-hydration': 'Deep Moisture',
  'firming-renewal': 'Smooth & Firm',
};

export const ROUTINE_LABELS: Record<RoutineStep, string> = {
  'am-defense': 'Morning Routine',
  'pm-recovery': 'Night Routine',
};

export const CATEGORY_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/cat-cleansers-essences',
    handle: 'cleansers-essences',
    title: 'Cleansers & Toners',
    eyebrow: 'Step 01: Cleanse',
    description:
      'Gentle everyday cleansers, smoothing toners, and makeup-melting oils that leave skin clean and soft, never tight or stripped.',
    type: 'category',
    image: {
      url: '/images/prod-cleanser-bottle.jpg',
      altText: 'Frosted glass gel cleanser pump bottle on travertine plinth',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'gel-cleansers', label: 'Gel & Cream Cleansers' },
      { handle: 'exfoliating-toners', label: 'Exfoliating Toners' },
      { handle: 'micellar-oils', label: 'Cleansing Oils' },
    ],
    seo: {
      title: 'Cleansers & Toners',
      description:
        'Explore gentle everyday cleansers, glow-boosting toners, and camellia cleansing oils designed to protect your skin barrier.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-clinical-serums-actives',
    handle: 'clinical-serums-actives',
    title: 'Face Serums',
    eyebrow: 'Step 02: Treat',
    description:
      'Fresh Vitamin C, gentle overnight retinal, brightening serums, and hydrating peptides with every percentage listed right on the front.',
    type: 'category',
    image: {
      url: '/images/prod-serum-dropper.jpg',
      altText: 'Dark amber Vitamin C serum dropper bottle with burgundy cap',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'vitamin-c-brightening', label: 'Vitamin C & Brightening' },
      { handle: 'retinoids-renewal', label: 'Overnight Retinal' },
      { handle: 'peptides-barrier', label: 'Peptides & Hydration' },
    ],
    seo: {
      title: 'Face Serums',
      description:
        'Shop brightening Vitamin C, gentle retinal, dark spot serums, copper peptides, and deep hydration hyaluronic serums.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-moisturizers-barrier-balms',
    handle: 'moisturizers-barrier-balms',
    title: 'Moisturizers & Eye Care',
    eyebrow: 'Step 03: Moisturize',
    description:
      'Lightweight everyday creams, invisible daily SPF 40, rich night balms, and brightening eye care that lock in lasting comfort.',
    type: 'category',
    image: {
      url: '/images/prod-cream-jar.jpg',
      altText: 'Frosted glass daily ceramide moisturizer jar with burgundy lid',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'daily-emulsions', label: 'Daily Moisturizers & SPF' },
      { handle: 'night-recovery-creams', label: 'Night Creams' },
      { handle: 'eye-lip-care', label: 'Eye Care' },
    ],
    seo: {
      title: 'Moisturizers & Eye Care',
      description:
        'Shop everyday ceramide moisturizers, invisible mineral SPF 40, rich night creams, and brightening peptide eye cream.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-body-hammam-rituals',
    handle: 'body-hammam-rituals',
    title: 'Body & Hammam',
    eyebrow: 'Bath & Body',
    description:
      'Modern spa favorites inspired by traditional Moroccan hammams: cold-pressed argan oil, rose clay masks, olive black soap, and smoothing body serums.',
    type: 'category',
    image: {
      url: '/images/prod-body-oil.jpg',
      altText: 'Tall clear glass golden Moroccan argan body oil bottle with burgundy cap',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'botanical-exfoliants', label: 'Body Scrubs' },
      { handle: 'nourishing-body-oils', label: 'Body Oils & Serums' },
      { handle: 'mineral-clays', label: 'Clay Masks' },
    ],
    seo: {
      title: 'Body & Hammam',
      description:
        'Discover cedar black soap scrubs, rose clay masks, Moroccan argan body oil, and smoothing body serums.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-curated-sets-duos',
    handle: 'curated-sets-duos',
    title: 'Gift Sets & Kits',
    eyebrow: 'Ready to Gift',
    description:
      'Complete morning-to-night routines and spa gift boxes wrapped to impress, ideal for trying the collection or treating someone special.',
    type: 'curated',
    image: {
      url: '/images/prod-ritual-set.jpg',
      altText: 'Open deep burgundy rigid gift box holding three travel skincare essentials',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'discovery-kits', label: 'Discovery Kits' },
      { handle: 'am-pm-regimens', label: 'Day & Night Sets' },
      { handle: 'gift-editions', label: 'Gift Editions' },
    ],
    seo: {
      title: 'Gift Sets & Kits',
      description:
        'Save on complete day and night skincare sets, starter discovery kits, and home hammam gift boxes from MAISON ALBA.',
    },
  },
];

export const CONCERN_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/concern-barrier-repair',
    handle: 'barrier-repair',
    title: 'Calm & Repair',
    eyebrow: 'Sensitive Skin',
    description:
      'Soothe dryness, redness, and irritation with gentle ceramides, soothing panthenol, and nourishing plant oils.',
    type: 'concern',
    image: {
      url: '/images/studio/prod-amino-wash.jpg',
      altText: 'Frosted ivory cream wash bottle with burgundy pump on travertine',
      width: 896,
      height: 1152,
    },
    seo: {
      title: 'Calm & Repair Skincare',
      description:
        'Gentle ceramides, panthenol, and calming botanical oils crafted to comfort dry and sensitive skin.',
    },
  },
  {
    id: 'gid://shopify/Collection/concern-radiance-uneven-tone',
    handle: 'radiance-uneven-tone',
    title: 'Glow & Even Tone',
    eyebrow: 'Brightness',
    description:
      'Fade dark spots and wake up dull skin with fresh Vitamin C, tranexamic acid, niacinamide, and gentle exfoliating toners.',
    type: 'concern',
    image: {
      url: '/images/studio/prod-tranexamic-serum.jpg',
      altText: 'Smoked bronze brightening serum dropper bottle on travertine',
      width: 896,
      height: 1152,
    },
    seo: {
      title: 'Glow & Even Tone',
      description:
        'Brightening Vitamin C, dark spot serums, and gentle exfoliating toners for clear, radiant skin.',
    },
  },
  {
    id: 'gid://shopify/Collection/concern-deep-hydration',
    handle: 'deep-hydration',
    title: 'Deep Moisture',
    eyebrow: 'Hydration',
    description:
      'Quench thirsty skin through dry air-conditioning and winter cold with hyaluronic acid, squalane, and rich Moroccan argan oil.',
    type: 'concern',
    image: {
      url: '/images/studio/prod-hyaluronic-serum.jpg',
      altText: 'Clear apothecary hyaluronic acid dropper bottle on travertine',
      width: 896,
      height: 1152,
    },
    seo: {
      title: 'Deep Moisture Skincare',
      description:
        'Hydrating hyaluronic serums, squalane oils, and lasting creams built for arid heat and winter dryness.',
    },
  },
  {
    id: 'gid://shopify/Collection/concern-firming-renewal',
    handle: 'firming-renewal',
    title: 'Smooth & Firm',
    eyebrow: 'Renewal',
    description:
      'Soften fine lines and support firmer, smoother skin with gentle overnight retinal, copper peptides, and nourishing eye care.',
    type: 'concern',
    image: {
      url: '/images/studio/prod-retinal-serum.jpg',
      altText: 'Matte deep burgundy retinal serum bottle with champagne gold collar',
      width: 896,
      height: 1152,
    },
    seo: {
      title: 'Smooth & Firm Treatments',
      description:
        'Overnight retinal, firming peptide serums, and brightening eye cream for smoother, firmer-looking skin.',
    },
  },
];

export const ROUTINE_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/routine-am-defense',
    handle: 'am-defense',
    title: 'Morning Routine',
    eyebrow: 'AM: Brighten & Protect',
    description:
      'Fresh morning essentials that brighten your complexion, sit smoothly under makeup, and shield skin from daily UV rays.',
    type: 'routine',
    image: {
      url: '/images/studio/prod-mineral-spf.jpg',
      altText: 'Matte ivory daily mineral sunscreen bottle with deep burgundy cap',
      width: 896,
      height: 1152,
    },
    seo: {
      title: 'Morning Skincare Routine',
      description:
        'Morning cleansers, brightening Vitamin C serums, hydrating peptides, and invisible daily SPF 40.',
    },
  },
  {
    id: 'gid://shopify/Collection/routine-pm-recovery',
    handle: 'pm-recovery',
    title: 'Night Routine',
    eyebrow: 'PM: Rest & Renew',
    description:
      'Calming evening favorites that melt away the day, gently renew texture overnight, and restore softness while you sleep.',
    type: 'routine',
    image: {
      url: '/images/studio/prod-night-balm.jpg',
      altText: 'Heavy dark amber glass night balm jar with brushed champagne gold lid',
      width: 896,
      height: 1152,
    },
    seo: {
      title: 'Night Skincare Routine',
      description:
        'Evening cleansing oils, overnight retinal serum, rich barrier night cream, and spa body rituals.',
    },
  },
];

export const ALL_COLLECTIONS: Collection[] = [
  ...CATEGORY_COLLECTIONS,
  ...CONCERN_COLLECTIONS,
  ...ROUTINE_COLLECTIONS,
];

export function getCollectionByHandle(handle: string): Collection | undefined {
  return ALL_COLLECTIONS.find((collection) => collection.handle === handle);
}
