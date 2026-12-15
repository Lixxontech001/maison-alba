import type { CategoryHandle, RoutineStep, SkinConcernHandle, SubcategoryHandle } from '@/types/shopify';

export interface AnnouncementSlide {
  id: string;
  text: string;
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
    text: 'Free Express Shipping on Orders Over',
    includesShippingThreshold: true,
    href: '/shipping-and-returns',
  },
  {
    id: 'welcome-offer',
    text: '15% Off + Free Mini Serum with Code WELCOME15',
    href: '/shop?sort=bestselling',
  },
  {
    id: 'shipping-regions',
    text: 'Express Delivery Across Doha, GCC & North America',
    href: '/shipping-and-returns',
  },
];

export const HEADER_NAV_LINKS: NavLinkItem[] = [
  { label: 'Shop', href: '/shop', hasMegaMenu: true, megaMenuFocus: 'shop' },
  {
    label: 'Shop by Goal',
    href: '/collections/barrier-repair',
    hasMegaMenu: true,
    megaMenuFocus: 'concerns',
  },
  { label: 'Gift Sets', href: '/collections/curated-sets-duos' },
  { label: 'Our Story', href: '/our-standard' },
  { label: 'Partners', href: '/partners' },
];

export const MEGA_MENU_CONFIG: MegaMenuConfig = {
  categories: [
    {
      handle: 'cleansers-essences',
      label: 'Cleansers & Toners',
      subcategories: [
        { handle: 'gel-cleansers', label: 'Gel & Cream Cleansers' },
        { handle: 'exfoliating-toners', label: 'Exfoliating Toners' },
        { handle: 'micellar-oils', label: 'Cleansing Oils' },
      ],
    },
    {
      handle: 'clinical-serums-actives',
      label: 'Face Serums',
      subcategories: [
        { handle: 'vitamin-c-brightening', label: 'Vitamin C & Brightening' },
        { handle: 'retinoids-renewal', label: 'Overnight Retinal' },
        { handle: 'peptides-barrier', label: 'Peptides & Hydration' },
      ],
    },
    {
      handle: 'moisturizers-barrier-balms',
      label: 'Moisturizers & Eye Care',
      subcategories: [
        { handle: 'daily-emulsions', label: 'Daily Moisturizers & SPF' },
        { handle: 'night-recovery-creams', label: 'Night Creams' },
        { handle: 'eye-lip-care', label: 'Eye Care' },
      ],
    },
    {
      handle: 'body-hammam-rituals',
      label: 'Body & Hammam',
      subcategories: [
        { handle: 'botanical-exfoliants', label: 'Body Scrubs' },
        { handle: 'nourishing-body-oils', label: 'Body Oils & Serums' },
        { handle: 'mineral-clays', label: 'Clay Masks' },
      ],
    },
    {
      handle: 'curated-sets-duos',
      label: 'Gift Sets & Kits',
      subcategories: [
        { handle: 'discovery-kits', label: 'Discovery Kits' },
        { handle: 'am-pm-regimens', label: 'Day & Night Sets' },
        { handle: 'gift-editions', label: 'Gift Editions' },
      ],
    },
  ],
  concerns: [
    { handle: 'barrier-repair', label: 'Calm & Repair' },
    { handle: 'radiance-uneven-tone', label: 'Glow & Even Tone' },
    { handle: 'deep-hydration', label: 'Deep Moisture' },
    { handle: 'firming-renewal', label: 'Smooth & Firm' },
  ],
  routines: [
    { handle: 'am-defense', label: 'Morning Routine', timing: 'Brighten & Protect' },
    { handle: 'pm-recovery', label: 'Night Routine', timing: 'Rest & Renew' },
  ],
  curated: [
    {
      label: 'Shop All 20 Products',
      href: '/shop',
      description: 'Browse the full collection',
    },
    {
      label: 'Bestsellers',
      href: '/shop?sort=bestselling',
      description: 'Our most-loved daily picks',
    },
    {
      label: 'The Starter Discovery Kit',
      href: '/product/clinical-discovery-edit',
      description: '4-piece travel starter set',
    },
    {
      label: 'Routine Finder',
      href: '/routine-finder',
      description: '3-question skin pairing guide',
    },
    {
      label: 'Boutiques',
      href: '/boutiques',
      description: 'Doha, Dubai, Toronto & New York',
    },
    {
      label: 'Ingredient Guide',
      href: '/ingredients',
      description: 'Plain-English ingredient lookup',
    },
    {
      label: 'Spa & Retail Partners',
      href: '/partners',
      description: 'Hotels, hammams & boutiques',
    },
  ],
  featuredProductHandle: '20-vitamin-c-ferulic-radiance-concentrate',
};

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Shop',
    links: [
      { label: 'Shop All', href: '/shop' },
      { label: 'Cleansers & Toners', href: '/collections/cleansers-essences' },
      { label: 'Face Serums', href: '/collections/clinical-serums-actives' },
      { label: 'Moisturizers & Eye Care', href: '/collections/moisturizers-barrier-balms' },
      { label: 'Body & Hammam', href: '/collections/body-hammam-rituals' },
      { label: 'Gift Sets & Kits', href: '/collections/curated-sets-duos' },
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'Our Story & Standards', href: '/our-standard' },
      { label: 'Ingredient Guide', href: '/ingredients' },
      { label: 'Boutiques', href: '/boutiques' },
      { label: 'Routine Finder', href: '/routine-finder' },
      { label: 'Spa & Retail Partners', href: '/partners' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Client Care',
    links: [
      { label: 'Account', href: '/account' },
      { label: 'Track Your Order', href: '/track-order' },
      { label: 'Shipping & Returns', href: '/shipping-and-returns' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
];
