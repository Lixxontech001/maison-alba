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
  'cleansers-essences': 'Cleansers & Essences',
  'clinical-serums-actives': 'Clinical Serums & Actives',
  'moisturizers-barrier-balms': 'Moisturizers & Barrier Balms',
  'body-hammam-rituals': 'Body & Hammam Rituals',
  'curated-sets-duos': 'Curated Sets & Duos',
};

export const SUBCATEGORY_LABELS: Record<SubcategoryHandle, string> = {
  'gel-cleansers': 'Gel Cleansers',
  'exfoliating-toners': 'Exfoliating Toners',
  'micellar-oils': 'Micellar Oils',
  'vitamin-c-brightening': 'Vitamin C & Brightening',
  'retinoids-renewal': 'Retinoids & Renewal',
  'peptides-barrier': 'Peptides & Barrier',
  'daily-emulsions': 'Daily Emulsions',
  'night-recovery-creams': 'Night Recovery Creams',
  'eye-lip-care': 'Eye & Lip Care',
  'botanical-exfoliants': 'Botanical Exfoliants',
  'nourishing-body-oils': 'Nourishing Body Oils',
  'mineral-clays': 'Mineral Clays',
  'discovery-kits': 'Discovery Kits',
  'am-pm-regimens': 'AM / PM Regimens',
  'gift-editions': 'Gift Editions',
};

export const CONCERN_LABELS: Record<SkinConcernHandle, string> = {
  'barrier-repair': 'Barrier Repair',
  'radiance-uneven-tone': 'Radiance & Uneven Tone',
  'deep-hydration': 'Deep Hydration',
  'firming-renewal': 'Firming & Renewal',
};

export const ROUTINE_LABELS: Record<RoutineStep, string> = {
  'am-defense': 'AM Defense',
  'pm-recovery': 'PM Recovery',
};

export const CATEGORY_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/cat-cleansers-essences',
    handle: 'cleansers-essences',
    title: 'Cleansers & Essences',
    eyebrow: 'Step 01 — Purify & Prepare',
    description:
      'pH-calibrated amino washes, enzymatic resurfacing toners, and lipid-respecting micellar oils engineered to clear particulate buildup and mineral SPF while preserving the acid mantle.',
    type: 'category',
    image: {
      url: '/images/prod-cleanser-bottle.jpg',
      altText: 'MAISON ALBA cleanser bottle on warm travertine stone',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'gel-cleansers', label: 'Gel Cleansers' },
      { handle: 'exfoliating-toners', label: 'Exfoliating Toners' },
      { handle: 'micellar-oils', label: 'Micellar Oils' },
    ],
    seo: {
      title: 'Cleansers & Essences',
      description:
        'Explore pH-balanced gel cleansers, glycolic-PHA resurfacing essences, and camellia micellar melting oils designed for barrier integrity.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-clinical-serums-actives',
    handle: 'clinical-serums-actives',
    title: 'Clinical Serums & Actives',
    eyebrow: 'Step 02 — Correct & Fortify',
    description:
      'High-concentration, stabilization-verified treatments combining pharmaceutical-grade L-ascorbic acid, encapsulated retinaldehyde, tranexamic acid, and signal peptides for measurable dermal change.',
    type: 'category',
    image: {
      url: '/images/prod-serum-dropper.jpg',
      altText: 'MAISON ALBA amber clinical serum dropper bottle',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'vitamin-c-brightening', label: 'Vitamin C & Brightening' },
      { handle: 'retinoids-renewal', label: 'Retinoids & Renewal' },
      { handle: 'peptides-barrier', label: 'Peptides & Barrier' },
    ],
    seo: {
      title: 'Clinical Serums & Actives',
      description:
        'High-potency vitamin C, encapsulated retinaldehyde, tranexamic acid, copper tripeptides, and triple-weight hyaluronic serums.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-moisturizers-barrier-balms',
    handle: 'moisturizers-barrier-balms',
    title: 'Moisturizers & Barrier Balms',
    eyebrow: 'Step 03 — Seal & Defend',
    description:
      'Biomimetic ceramide emulsions, sheer non-nano mineral UV shields, nocturnal lipid balms, and targeted eye concentrates calibrated for arid climates and sensitized barriers alike.',
    type: 'category',
    image: {
      url: '/images/prod-cream-jar.jpg',
      altText: 'MAISON ALBA matte glass barrier moisturizer jar',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'daily-emulsions', label: 'Daily Emulsions' },
      { handle: 'night-recovery-creams', label: 'Night Recovery Creams' },
      { handle: 'eye-lip-care', label: 'Eye & Lip Care' },
    ],
    seo: {
      title: 'Moisturizers & Barrier Balms',
      description:
        'Shop bio-identical ceramide emulsions, sheer SPF 40 mineral defense fluid, night recovery balms, and peptide eye concentrates.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-body-hammam-rituals',
    handle: 'body-hammam-rituals',
    title: 'Body & Hammam Rituals',
    eyebrow: 'Atelier Corps — Sensorial Restoration',
    description:
      'Modernized Maghrebi hammam apothecary meets clinical body resurfacing. Cold-pressed Atlas argan, mineral-rich rhassoul clays, olive black soap, and acid-buffered body serums.',
    type: 'category',
    image: {
      url: '/images/prod-hammam-jar.jpg',
      altText: 'MAISON ALBA ceramic hammam ritual jar',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'botanical-exfoliants', label: 'Botanical Exfoliants' },
      { handle: 'nourishing-body-oils', label: 'Nourishing Body Oils' },
      { handle: 'mineral-clays', label: 'Mineral Clays' },
    ],
    seo: {
      title: 'Body & Hammam Rituals',
      description:
        'Discover Atlas cedar black soap, rhassoul rose clay masks, cold-pressed argan dry body oil, and AHA resurfacing body serums.',
    },
  },
  {
    id: 'gid://shopify/Collection/cat-curated-sets-duos',
    handle: 'curated-sets-duos',
    title: 'Curated Sets & Duos',
    eyebrow: 'Regimens & Gift Coffrets',
    description:
      'Cohesive dermatological routines and collector gift editions housed in reusable burgundy linen coffrets, pairing complementary actives for superior value and clinical synergy.',
    type: 'curated',
    image: {
      url: '/images/prod-ritual-set.jpg',
      altText: 'MAISON ALBA curated skincare ritual set arranged in editorial lighting',
      width: 1817,
      height: 2272,
    },
    subcategories: [
      { handle: 'discovery-kits', label: 'Discovery Kits' },
      { handle: 'am-pm-regimens', label: 'AM / PM Regimens' },
      { handle: 'gift-editions', label: 'Gift Editions' },
    ],
    seo: {
      title: 'Curated Sets & Duos',
      description:
        'Save on complete AM/PM clinical regimens, travel discovery kits, and luxury hammam gift coffrets from MAISON ALBA.',
    },
  },
];

export const CONCERN_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/concern-barrier-repair',
    handle: 'barrier-repair',
    title: 'Barrier Repair',
    eyebrow: 'Concern 01 — Lipid Architecture',
    description:
      'Restore compromised stratum corneum cohesion, reduce transepidermal water loss, and calm visible reactivity with physiological ceramides, cholesterol, ectoin, and D-panthenol.',
    type: 'concern',
    image: {
      url: '/images/prod-cream-jar.jpg',
      altText: 'Barrier-repairing ceramide formulation jar in studio lighting',
      width: 1817,
      height: 2272,
    },
    seo: {
      title: 'Barrier Repair Skincare',
      description:
        'Ceramides, ectoin, panthenol, and calming botanical lipids formulated to rebuild and protect fragile skin barriers.',
    },
  },
  {
    id: 'gid://shopify/Collection/concern-radiance-uneven-tone',
    handle: 'radiance-uneven-tone',
    title: 'Radiance & Uneven Tone',
    eyebrow: 'Concern 02 — Luminosity & Clarity',
    description:
      'Target stubborn hyperpigmentation, post-blemish marks, and dull surface texture with synergistic L-ascorbic acid, ferulic acid, tranexamic acid, and gentle chemical resurfacing.',
    type: 'concern',
    image: {
      url: '/images/prod-serum-dropper.jpg',
      altText: 'Brightening vitamin C dropper concentrate on warm stone',
      width: 1817,
      height: 2272,
    },
    seo: {
      title: 'Radiance & Uneven Tone',
      description:
        'Brightening vitamin C, tranexamic acid, niacinamide, and resurfacing treatments for luminous, visibly even skin.',
    },
  },
  {
    id: 'gid://shopify/Collection/concern-deep-hydration',
    handle: 'deep-hydration',
    title: 'Deep Hydration',
    eyebrow: 'Concern 03 — Multi-Depth Moisture',
    description:
      'Quench dehydrated skin exposed to dry GCC air-conditioning and harsh Canadian winters with multi-molecular hyaluronic acid, sugarcane squalane, and cold-pressed argan lipids.',
    type: 'concern',
    image: {
      url: '/images/prod-serum-peptide.jpg',
      altText: 'Hydrating clinical serum bottle against neutral backdrop',
      width: 1817,
      height: 2272,
    },
    seo: {
      title: 'Deep Hydration Formulations',
      description:
        'Triple-molecular hyaluronic serums, panthenol concentrates, and lipid-rich creams engineered for 24-hour moisture retention.',
    },
  },
  {
    id: 'gid://shopify/Collection/concern-firming-renewal',
    handle: 'firming-renewal',
    title: 'Firming & Renewal',
    eyebrow: 'Concern 04 — Dermal Elasticity',
    description:
      'Reinforce collagen architecture, soften fine expression lines, and accelerate nocturnal cell turnover through encapsulated retinaldehyde, signal peptides, and copper tripeptide-1.',
    type: 'concern',
    image: {
      url: '/images/prod-eye-tube.jpg',
      altText: 'Precision aluminum eye contour concentrate tube',
      width: 1817,
      height: 2272,
    },
    seo: {
      title: 'Firming & Renewal Treatments',
      description:
        'Clinical retinaldehyde, copper peptides, Matrixyl 3000, and bakuchiol formulas to support dermal density and elasticity.',
    },
  },
];

export const ROUTINE_COLLECTIONS: Collection[] = [
  {
    id: 'gid://shopify/Collection/routine-am-defense',
    handle: 'am-defense',
    title: 'AM Defense',
    eyebrow: 'Morning Protocol — Antioxidant & UV Shield',
    description:
      'Formulations designed to neutralize daytime oxidative stress, brighten surface tone, fortify lipid balance beneath makeup, and protect against broad-spectrum solar exposure.',
    type: 'routine',
    image: {
      url: '/images/prod-essence-bottle.jpg',
      altText: 'Morning skincare essence bottle in soft natural light',
      width: 1817,
      height: 2272,
    },
    seo: {
      title: 'AM Defense Routine',
      description:
        'Morning cleansers, antioxidant vitamin C serums, hydrating peptides, and sheer mineral SPF 40 protection.',
    },
  },
  {
    id: 'gid://shopify/Collection/routine-pm-recovery',
    handle: 'pm-recovery',
    title: 'PM Recovery',
    eyebrow: 'Evening Protocol — Cellular Repair & Ritual',
    description:
      'Nocturnal treatments calibrated for circadian skin repair, combining melting cleansers, encapsulated retinaldehyde, gentle resurfacing acids, lipid balms, and restorative hammam rituals.',
    type: 'routine',
    image: {
      url: '/images/editorial-philosophy.jpg',
      altText: 'Evening botanical and clinical apothecary composition',
      width: 1817,
      height: 2272,
    },
    seo: {
      title: 'PM Recovery Routine',
      description:
        'Evening cleansing oils, encapsulated retinaldehyde, glycolic resurfacing essence, and lipid recovery balms.',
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
