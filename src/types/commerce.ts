import type {
  CurrencyCode,
  ImageNode,
  CategoryHandle,
  SubcategoryHandle,
  SkinConcernHandle,
  RoutineStep,
} from './shopify';

export type PurchaseMode = 'one-time' | 'subscribe';
export type DeliveryCadenceWeeks = 4 | 6 | 8;

export interface CartItem {
  /** Composite key: `${variantId}__${purchaseMode}__${deliveryCadenceWeeks ?? 0}` */
  lineId: string;
  productId: string;
  productHandle: string;
  variantId: string;
  sku: string;
  title: string;
  subtitle: string;
  variantLabel: string;
  unitPriceUsd: number; // Base variant USD price before subscription discount
  quantity: number;
  image: ImageNode;
  purchaseMode: PurchaseMode;
  deliveryCadenceWeeks?: DeliveryCadenceWeeks;
  subscriptionDiscountPercent: number; // 15 when subscribe, 0 when one-time
}

export interface PromoCodeDefinition {
  code: 'WELCOME15' | 'LUXURY10';
  discountPercent: number;
  label: string;
  description: string;
}

export interface AppliedPromo {
  code: PromoCodeDefinition['code'];
  discountPercent: number;
  label: string;
}

export type SortOption = 'featured' | 'bestselling' | 'price-asc' | 'price-desc';

export interface FilterState {
  q?: string;
  category?: CategoryHandle;
  subcategory?: SubcategoryHandle;
  concern?: SkinConcernHandle;
  routine?: RoutineStep;
  sort: SortOption;
}

export interface ShippingAddress {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  region: string;
  postalCode: string;
  country: 'United States' | 'Canada' | 'Qatar' | 'United Arab Emirates' | 'United Kingdom';
}

export type DeliveryMethod = 'standard' | 'express';

export interface OrderRecord {
  orderReference: string; // e.g., "MA-2026-4918"
  createdAt: string;
  currency: CurrencyCode;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  deliveryMethod: DeliveryMethod;
  giftNote?: string;
  subtotalUsd: number;
  subscriptionSavingsUsd: number;
  promoCode: AppliedPromo | null;
  promoDiscountUsd: number;
  shippingUsd: number;
  totalUsd: number;
}

export interface PartnerInquiry {
  fullName: string;
  roleTitle: string;
  businessName: string;
  businessType:
    | 'Luxury Hotel Spa'
    | 'Independent Spa / Hammam'
    | 'Dermatology / Medspa Clinic'
    | 'Department Store / Luxury Retail'
    | 'Regional Distributor';
  region: 'Qatar & GCC' | 'Canada' | 'United States' | 'Europe / UK' | 'Other International';
  email: string;
  phone: string;
  website?: string;
  locationsOrRooms: '1-3' | '4-10' | '11-25' | '25+';
  requestDiscoveryKit: boolean;
  notes: string;
}
