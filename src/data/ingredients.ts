import type { SkinConcernHandle } from '@/types/shopify';

export type IngredientOrigin = 'Clinical Bio-Active' | 'Botanical Extract' | 'Mineral Complex';

export interface GlossaryIngredient {
  id: string;
  name: string;
  inciName: string;
  origin: IngredientOrigin;
  typicalConcentration: string;
  sourceRegion: string;
  summary: string;
  clinicalNote: string;
  concerns: SkinConcernHandle[];
  featuredProductHandles: string[];
}

export const INGREDIENT_GLOSSARY: GlossaryIngredient[] = [
  {
    id: 'l-ascorbic-acid',
    name: 'L-Ascorbic Acid',
    inciName: 'Ascorbic Acid',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '20%',
    sourceRegion: 'Basel, Switzerland',
    summary:
      'The biologically active benchmark form of vitamin C. Directly neutralizes UV-induced free radicals, interrupts tyrosinase signaling, and acts as an essential cofactor in dermal collagen synthesis.',
    clinicalNote:
      'Stabilized at pH 3.2 in UV-shielded amber glass alongside ferulic acid and alpha-tocopherol to preserve potency and minimize oxidation.',
    concerns: ['radiance-uneven-tone', 'firming-renewal'],
    featuredProductHandles: [
      '20-vitamin-c-ferulic-radiance-concentrate',
      'complete-cellular-renewal-regimen',
    ],
  },
  {
    id: 'ferulic-acid',
    name: 'Ferulic Acid',
    inciName: 'Ferulic Acid',
    origin: 'Botanical Extract',
    typicalConcentration: '0.5%',
    sourceRegion: 'Northern Italy',
    summary:
      'A rice-bran derived phenolic antioxidant that stabilizes volatile vitamin C and vitamin E while doubling their photoprotective defense against environmental oxidative stress.',
    clinicalNote:
      'Synergistic pairing extends antioxidant half-life and helps suppress solar-triggered hyperpigmentation pathways in high-UV climates.',
    concerns: ['radiance-uneven-tone', 'barrier-repair'],
    featuredProductHandles: ['20-vitamin-c-ferulic-radiance-concentrate'],
  },
  {
    id: 'encapsulated-retinaldehyde',
    name: 'Encapsulated Retinaldehyde',
    inciName: 'Retinal',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '0.1%',
    sourceRegion: 'Zurich, Switzerland',
    summary:
      'The direct metabolic precursor to retinoic acid, converting in a single enzymatic step (up to 11 times faster than traditional retinol) for visible firming and pore refinement.',
    clinicalNote:
      'Housed in cyclodextrin micro-capsules for gradual nocturnal release, maintaining cellular turnover efficacy without typical retinoid peeling.',
    concerns: ['firming-renewal', 'radiance-uneven-tone'],
    featuredProductHandles: [
      'encapsulated-retinaldehyde-night-serum',
      'complete-cellular-renewal-regimen',
    ],
  },
  {
    id: 'tranexamic-acid',
    name: 'Tranexamic Acid',
    inciName: 'Tranexamic Acid',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '5%',
    sourceRegion: 'Kyoto, Japan',
    summary:
      'A dermatologist-favored brightening amino acid derivative that disrupts plasmin-mediated melanocyte activation to diminish stubborn dark spots, melasma appearance, and post-blemish marks.',
    clinicalNote:
      'Non-photosensitizing and well-tolerated on reactive and melanin-rich skin tones across both morning and evening routines.',
    concerns: ['radiance-uneven-tone', 'barrier-repair'],
    featuredProductHandles: ['tranexamic-niacinamide-tone-corrector'],
  },
  {
    id: 'niacinamide',
    name: 'Niacinamide',
    inciName: 'Niacinamide',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '2% – 5%',
    sourceRegion: 'Geneva, Switzerland',
    summary:
      'Pharmaceutical-grade vitamin B3 purified to minimize residual nicotinic acid flushing. Stimulates endogenous ceramide synthesis, refines pore wall elasticity, and curbs melanosome transfer.',
    clinicalNote:
      'Formulated at clinically proven 2%–5% thresholds rather than excessive concentrations that can provoke unnecessary redness.',
    concerns: ['barrier-repair', 'radiance-uneven-tone'],
    featuredProductHandles: [
      'tranexamic-niacinamide-tone-corrector',
      'cellular-lipid-night-recovery-balm',
    ],
  },
  {
    id: 'copper-tripeptide-1',
    name: 'Copper Tripeptide-1',
    inciName: 'Copper Tripeptide-1',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '1%',
    sourceRegion: 'Lyon, France',
    summary:
      'Naturally occurring GHK-Cu biomimetic peptide complex recognized for supporting extracellular matrix remodeling, calm tissue recovery, and visibly firmer facial contours.',
    clinicalNote:
      'Delivered alongside a 12% signal peptide complex at skin-compatible neutral pH to protect delicate copper chelation bonds.',
    concerns: ['firming-renewal', 'barrier-repair'],
    featuredProductHandles: ['multi-peptide-copper-firming-serum'],
  },
  {
    id: 'bio-identical-ceramides',
    name: 'Bio-Identical Ceramides',
    inciName: 'Ceramide NP, Ceramide AP, Ceramide EOP',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '3%',
    sourceRegion: 'Dusseldorf, Germany',
    summary:
      'Skin-identical lamellar lipids blended in the physiological molar ratio with cholesterol and free fatty acids to patch micro-fissures in the stratum corneum mortar.',
    clinicalNote:
      'Independently measured to reduce transepidermal water loss within seven days of twice-daily application.',
    concerns: ['barrier-repair', 'deep-hydration'],
    featuredProductHandles: [
      'bio-identical-ceramide-daily-emulsion',
      'clinical-discovery-edit',
    ],
  },
  {
    id: 'gluconolactone-pha',
    name: 'Gluconolactone PHA',
    inciName: 'Gluconolactone',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '2%',
    sourceRegion: 'Lyon, France',
    summary:
      'A next-generation polyhydroxy acid whose larger molecular weight ensures slow, surface-level exfoliation while binding atmospheric water molecules as an antioxidant humectant.',
    clinicalNote:
      'Ideal for sensitive barriers seeking smoother surface texture and cleared congestion without AHA sting or barrier compromise.',
    concerns: ['radiance-uneven-tone', 'barrier-repair'],
    featuredProductHandles: [
      'micro-enzyme-purifying-gel-cleanser',
      'glycolic-pha-resurfacing-essence',
    ],
  },
  {
    id: 'ectoin',
    name: 'Ectoin',
    inciName: 'Ectoin',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '1% – 2%',
    sourceRegion: 'Darmstadt, Germany',
    summary:
      'An extremolyte molecule first observed in desert halophilic microorganisms. Binds water into protective hydro-complex shells around vulnerable epidermal cell membranes.',
    clinicalNote:
      'Engineered specifically for harsh climate extremes, shielding skin against dry desert heat, intense UV, and sub-zero indoor heating.',
    concerns: ['barrier-repair', 'deep-hydration'],
    featuredProductHandles: [
      'silk-amino-barrier-wash',
      'sheer-mineral-defense-fluid-spf40',
    ],
  },
  {
    id: 'd-panthenol',
    name: 'D-Panthenol',
    inciName: 'Panthenol',
    origin: 'Clinical Bio-Active',
    typicalConcentration: '1% – 5%',
    sourceRegion: 'Basel, Switzerland',
    summary:
      'Biologically active provitamin B5 that converts directly to pantothenic acid inside the epidermis, accelerating visible soothing, barrier lipid recovery, and deep water retention.',
    clinicalNote:
      'Paired with triple-molecular hyaluronic acid and madecassoside to relieve tight, post-procedure, or wind-chapped skin immediately.',
    concerns: ['deep-hydration', 'barrier-repair'],
    featuredProductHandles: [
      'panthenol-triple-hyaluronic-serum',
      'micro-enzyme-purifying-gel-cleanser',
    ],
  },
  {
    id: 'bakuchiol',
    name: 'Bakuchiol',
    inciName: 'Bakuchiol',
    origin: 'Botanical Extract',
    typicalConcentration: '2%',
    sourceRegion: 'Rajasthan, India',
    summary:
      'A high-purity meroterpene isolated from Psoralea corylifolia seeds. Modulates retinoid-like gene expression pathways to refine fine lines and calm inflammation simultaneously.',
    clinicalNote:
      'Used at 2% purity to stabilize and buffer 0.1% encapsulated retinaldehyde, delivering smoother tolerance during nightly renewal.',
    concerns: ['firming-renewal', 'barrier-repair'],
    featuredProductHandles: ['encapsulated-retinaldehyde-night-serum'],
  },
  {
    id: 'non-nano-zinc-oxide',
    name: 'Non-Nano Zinc Oxide',
    inciName: 'Zinc Oxide',
    origin: 'Mineral Complex',
    typicalConcentration: '18%',
    sourceRegion: 'Toronto, Canada',
    summary:
      'Broad-spectrum mineral photoprotection that reflects and absorbs both UVA1/UVA2 and UVB rays immediately upon application with minimal risk of ocular sting or irritation.',
    clinicalNote:
      'Dispersed in an ultra-fluid squalane-ester emulsion refined to leave a soft satin veil with zero chalky cast across diverse undertones.',
    concerns: ['radiance-uneven-tone', 'barrier-repair'],
    featuredProductHandles: ['sheer-mineral-defense-fluid-spf40'],
  },
  {
    id: 'cold-pressed-moroccan-argan',
    name: 'Cold-Pressed Moroccan Argan',
    inciName: 'Argania Spinosa Kernel Oil',
    origin: 'Botanical Extract',
    typicalConcentration: '60%',
    sourceRegion: 'Essaouira, Morocco',
    summary:
      'First cold-pressed from wild-harvested kernels within women-led cooperatives. Naturally rich in oleic and linoleic fatty acids, plant squalene, and gamma-tocopherol.',
    clinicalNote:
      'Filtered at low temperature to preserve lipid freshness and fast dry-oil absorption with zero synthetic silicones or mineral oil.',
    concerns: ['deep-hydration', 'barrier-repair'],
    featuredProductHandles: [
      'argan-neroli-dry-body-oil',
      'maison-hammam-sanctuary-coffret',
    ],
  },
  {
    id: 'atlas-rhassoul-clay',
    name: 'Atlas Rhassoul Clay',
    inciName: 'Moroccan Lava Clay',
    origin: 'Mineral Complex',
    typicalConcentration: '45%',
    sourceRegion: 'Middle Atlas Mountains, Morocco',
    summary:
      'Ancient magnesium- and silica-rich stevensite mineral clay mined from single-origin deposits. Binds excess sebum and urban particulates through natural negative ionic charge.',
    clinicalNote:
      'Suspended in organic Damask rose hydrosol and humectant glycerin so the mask detoxifies thoroughly without drying rigid or cracking.',
    concerns: ['barrier-repair', 'radiance-uneven-tone'],
    featuredProductHandles: [
      'rhassoul-damask-rose-clay-mask',
      'maison-hammam-sanctuary-coffret',
    ],
  },
  {
    id: 'sugarcane-squalane',
    name: 'Sugarcane Squalane',
    inciName: 'Squalane',
    origin: 'Botanical Extract',
    typicalConcentration: '5% – 15%',
    sourceRegion: 'Sao Paulo, Brazil',
    summary:
      'A bio-fermented, fully saturated hydrocarbon replicating human sebum squalene. Dissolves stubborn pigments effortlessly and cushions skin elasticity without clogging pores.',
    clinicalNote:
      '100% plant-derived and non-comedogenic, resisting oxidation far better than unrefined botanical oils or squalene.',
    concerns: ['deep-hydration', 'barrier-repair'],
    featuredProductHandles: [
      'camellia-squalane-micellar-oil',
      'aha-squalane-resurfacing-body-serum',
    ],
  },
  {
    id: 'damask-rose-hydrosol',
    name: 'Damask Rose Hydrosol',
    inciName: 'Rosa Damascena Flower Water',
    origin: 'Botanical Extract',
    typicalConcentration: '38%',
    sourceRegion: 'Kelaat M’Gouna, Morocco',
    summary:
      'First-run steam distillate captured from dawn-harvested Rosa damascena petals. Delivers polyphenols, subtle aromatic restraint, and immediate cooling relief for stressed skin.',
    clinicalNote:
      'Unadulterated whole-flower hydrosol containing zero synthetic parfum, phthalates, or denaturing alcohols.',
    concerns: ['barrier-repair', 'deep-hydration'],
    featuredProductHandles: ['rhassoul-damask-rose-clay-mask'],
  },
];
