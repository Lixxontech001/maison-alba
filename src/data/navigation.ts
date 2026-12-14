import type { CategoryHandle, RoutineStep, SkinConcernHandle, SubcategoryHandle } from '@/types/shopify';

export interface AnnouncementSlide {
  id: string;
  text: string;
  /** When true, the component renders the live converted $120 USD threshold. */
  includesShippingThreshold?: boolean;
  href?: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  hasMegaMenu?: boolean;
  megaMenuFocus?: 'shop' | 'concerns';
}

export interface MegaMenuCategoryGroup {
  handle: CategoryHandle;
  label: string;
  subcategories: Array<{
    handle: SubcategoryHandle;
    label: string;
  }>;
}

export interface MegaMenuLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface MegaMenuConfig {
  categories: MegaMenuCategoryGroup[];
  concerns: Array<{ handle: SkinConcernHandle; label: string }>;
  routines: Array<{ handle: RoutineStep; label: string; timing: string }>;
  curated: MegaMenuLinkItem[];
  featuredProductHandle: string;
}

export interface FooterColumn {
  heading: string;
  links: Array<{ label: string; href: string }>;
}

export const ANNOUNCEMENT_SLIDES: AnnouncementSlide[] = [
  {
    id: 'shipping-threshold',
    text: 'Complimentary Express Air Shipping & Discovery Kit on orders above',
    includesShippingThreshold: true,
    href: '/shop',
  },
  {
    id: 'welcome-privilege',
    text: 'First Order Privilege: Enter code WELCOME15 at checkout for 15% courtesy',
    href: '/shop?sort=bestselling',
  },
  {
    id: 'climate-dispatch',
    text: 'Climate-controlled dispatch across Doha, the GCC, Canada, and the United States',
    href: '/our-standard',
  },
];

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: 'Shop', href: '/shop', hasMegaMenu: true, megaMenuFocus: 'shop' },
  {
    label: 'By Concern',
    href: '/collections/barrier-repair',
    hasMegaMenu: true,
    megaMenuFocus: 'concerns',
  },
  { label: 'Ritual Sets', href: '/collections/curated-sets-duos' },
  { label: 'Our Standard', href: '/our-standard' },
  { label: 'Spa Partners', href: '/partners' },
];

export const MEGA_MENU_CONFIG: MegaMenuConfig = {
  categories: [
    {
      handle: 'cleansers-essences',
      label: 'Cleansers & Essences',
      subcategories: [
        { handle: 'gel-cleansers', label: 'Gel Cleansers' },
        { handle: 'exfoliating-toners', label: 'Exfoliating Toners' },
        { handle: 'micellar-oils', label: 'Micellar Oils' },
      ],
    },
    {
      handle: 'clinical-serums-actives',
      label: 'Clinical Serums & Actives',
      subcategories: [
        { handle: 'vitamin-c-brightening', label: 'Vitamin C & Brightening' },
        { handle: 'retinoids-renewal', label: 'Retinoids & Renewal' },
        { handle: 'peptides-barrier', label: 'Peptides & Barrier' },
      ],
    },
    {
      handle: 'moisturizers-barrier-balms',
      label: 'Moisturizers & Barrier Balms',
      subcategories: [
        { handle: 'daily-emulsions', label: 'Daily Emulsions' },
        { handle: 'night-recovery-creams', label: 'Night Recovery Creams' },
        { handle: 'eye-lip-care', label: 'Eye & Lip Care' },
      ],
    },
    {
      handle: 'body-hammam-rituals',
      label: 'Body & Hammam Rituals',
      subcategories: [
        { handle: 'botanical-exfoliants', label: 'Botanical Exfoliants' },
        { handle: 'nourishing-body-oils', label: 'Nourishing Body Oils' },
        { handle: 'mineral-clays', label: 'Mineral Clays' },
      ],
    },
    {
      handle: 'curated-sets-duos',
      label: 'Curated Sets & Duos',
      subcategories: [
        { handle: 'discovery-kits', label: 'Discovery Kits' },
        { handle: 'am-pm-regimens', label: 'AM / PM Regimens' },
        { handle: 'gift-editions', label: 'Gift Editions' },
      ],
    },
  ],
  concerns: [
    { handle: 'barrier-repair', label: 'Barrier Repair' },
    { handle: 'radiance-uneven-tone', label: 'Radiance & Uneven Tone' },
    { handle: 'deep-hydration', label: 'Deep Hydration' },
    { handle: 'firming-renewal', label: 'Firming & Renewal' },
  ],
  routines: [
    { handle: 'am-defense', label: 'AM Defense', timing: 'Morning Protocol' },
    { handle: 'pm-recovery', label: 'PM Recovery', timing: 'Evening Protocol' },
  ],
  curated: [
    {
      label: 'Shop All 20 Formulations',
      href: '/shop',
      description: 'Complete apothecary & clinical line',
    },
    {
      label: 'Bestsellers',
      href: '/shop?sort=bestselling',
      description: 'Highest-rated dermatological icons',
    },
    {
      label: 'The Clinical Discovery Edit',
      href: '/product/clinical-discovery-edit',
      description: '4-piece 14-day travel introduction',
    },
    {
      label: 'Ingredient Glossary',
      href: '/our-standard#glossary',
      description: 'Transparent concentrations & origins',
    },
    {
      label: 'Spa & Retail Partners',
      href: '/partners',
      description: 'Back-bar & luxury retail programs',
    },
  ],
  featuredProductHandle: '20-vitamin-c-ferulic-radiance-concentrate',
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Formulations',
    links: [
      { label: 'Shop All', href: '/shop' },
      { label: 'Cleansers & Essences', href: '/collections/cleansers-essences' },
      { label: 'Clinical Serums & Actives', href: '/collections/clinical-serums-actives' },
      { label: 'Moisturizers & Balms', href: '/collections/moisturizers-barrier-balms' },
      { label: 'Body & Hammam Rituals', href: '/collections/body-hammam-rituals' },
      { label: 'Curated Sets & Duos', href: '/collections/curated-sets-duos' },
    ],
  },
  {
    heading: 'Skin Concerns',
    links: [
      { label: 'Barrier Repair', href: '/collections/barrier-repair' },
      { label: 'Radiance & Uneven Tone', href: '/collections/radiance-uneven-tone' },
      { label: 'Deep Hydration', href: '/collections/deep-hydration' },
      { label: 'Firming & Renewal', href: '/collections/firming-renewal' },
      { label: 'AM Defense Protocol', href: '/collections/am-defense' },
      { label: 'PM Recovery Protocol', href: '/collections/pm-recovery' },
    ],
  },
  {
    heading: 'The Maison',
    links: [
      { label: 'Our Standard', href: '/our-standard' },
      { label: 'Ingredient Glossary', href: '/our-standard#glossary' },
      { label: 'Clinical Testing', href: '/our-standard#testing' },
      { label: 'Spa & Retail Partners', href: '/partners' },
      { label: 'Discovery Edit', href: '/product/clinical-discovery-edit' },
    ],
  },
  {
    heading: 'Client Care',
    links: [
      { label: 'Shipping & Cold-Chain', href: '/our-standard#shipping' },
      { label: 'Auto-Replenish Program', href: '/shop?sort=bestselling' },
      { label: 'Checkout', href: '/checkout' },
      { label: 'Doha — Msheireb Atelier', href: '/partners' },
      { label: 'Toronto — Yorkville Office', href: '/partners' },
    ],
  },
];
