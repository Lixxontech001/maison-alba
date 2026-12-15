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
    text: 'Complimentary Express Shipping on Orders Over',
    includesShippingThreshold: true,
    href: '/shipping-and-returns',
  },
  {
    id: 'welcome-offer',
    text: '15% Off Your First Order — Use Code WELCOME15',
    href: '/shop?sort=bestselling',
  },
  {
    id: 'shipping-regions',
    text: 'Ships Across North America, Qatar & the GCC',
    href: '/shipping-and-returns',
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
  { label: 'Partners', href: '/partners' },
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
    { handle: 'am-defense', label: 'AM Defense', timing: 'Morning Routine' },
    { handle: 'pm-recovery', label: 'PM Recovery', timing: 'Evening Routine' },
  ],
  curated: [
    {
      label: 'Shop All 20 Formulas',
      href: '/shop',
      description: 'Complete clinical skincare line',
    },
    {
      label: 'Bestsellers',
      href: '/shop?sort=bestselling',
      description: 'Highest-rated daily essentials',
    },
    {
      label: 'The Clinical Discovery Edit',
      href: '/product/clinical-discovery-edit',
      description: '4-piece 14-day travel kit',
    },
    {
      label: 'Ingredient Glossary',
      href: '/ingredients',
      description: 'Active percentages & origins',
    },
    {
      label: 'Spa & Retail Partners',
      href: '/partners',
      description: 'Wholesale & hospitality programs',
    },
  ],
  featuredProductHandle: '20-vitamin-c-ferulic-radiance-concentrate',
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Shop',
    links: [
      { label: 'Shop All', href: '/shop' },
      { label: 'Cleansers & Essences', href: '/collections/cleansers-essences' },
      { label: 'Clinical Serums', href: '/collections/clinical-serums-actives' },
      { label: 'Moisturizers & Balms', href: '/collections/moisturizers-barrier-balms' },
      { label: 'Body & Hammam', href: '/collections/body-hammam-rituals' },
      { label: 'Sets & Duos', href: '/collections/curated-sets-duos' },
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'Our Standard', href: '/our-standard' },
      { label: 'Ingredient Glossary', href: '/ingredients' },
      { label: 'Spa & Retail Partners', href: '/partners' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Client Care',
    links: [
      { label: 'Shipping & Returns', href: '/shipping-and-returns' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
];
