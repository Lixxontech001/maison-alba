'use client';

import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type {
  AppliedPromo,
  CartItem,
  DeliveryCadenceWeeks,
  DeliveryMethod,
  PurchaseMode,
} from '@/types/commerce';
import type { ImageNode } from '@/types/shopify';
import { getFreeShippingProgress, getShippingRateUsd } from '@/lib/currency';
import {
  calculatePromoDiscountUsd,
  validatePromoCode,
  type PromoValidationResult,
} from '@/lib/promo';

const CART_STORAGE_KEY = 'maison-alba-cart-v1';
const SUBSCRIPTION_DISCOUNT_PERCENT = 15;
const DEFAULT_CADENCE_WEEKS: DeliveryCadenceWeeks = 6;

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export interface AddCartItemInput {
  productId: string;
  productHandle: string;
  variantId: string;
  sku: string;
  title: string;
  subtitle: string;
  variantLabel: string;
  unitPriceUsd: number;
  quantity?: number;
  image: ImageNode;
  purchaseMode?: PurchaseMode;
  deliveryCadenceWeeks?: DeliveryCadenceWeeks;
}

export interface CartSummary {
  itemCount: number;
  rawSubtotalUsd: number;
  subscriptionSavingsUsd: number;
  merchandiseSubtotalUsd: number;
  promoDiscountUsd: number;
  netMerchandiseSubtotalUsd: number;
  shippingUsd: number;
  freeShippingQualified: boolean;
  freeShippingRemainingUsd: number;
  freeShippingProgressPercent: number;
  totalUsd: number;
}

export function buildCartLineId(
  variantId: string,
  purchaseMode: PurchaseMode,
  deliveryCadenceWeeks?: DeliveryCadenceWeeks,
): string {
  const cadenceSegment =
    purchaseMode === 'subscribe' ? (deliveryCadenceWeeks ?? DEFAULT_CADENCE_WEEKS) : 0;
  return `${variantId}__${purchaseMode}__${cadenceSegment}`;
}

export function getCartItemCount(items: readonly CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function getCartSummary(
  items: readonly CartItem[],
  appliedPromo: AppliedPromo | null,
  deliveryMethod: DeliveryMethod = 'standard',
): CartSummary {
  const itemCount = getCartItemCount(items);

  const rawSubtotalUsd = Number(
    items.reduce((sum, item) => sum + item.unitPriceUsd * item.quantity, 0).toFixed(2),
  );

  const subscriptionSavingsUsd = Number(
    items
      .reduce((sum, item) => {
        if (item.purchaseMode !== 'subscribe') {
          return sum;
        }
        return (
          sum +
          item.unitPriceUsd * (item.subscriptionDiscountPercent / 100) * item.quantity
        );
      }, 0)
      .toFixed(2),
  );

  const merchandiseSubtotalUsd = Number(
    Math.max(0, rawSubtotalUsd - subscriptionSavingsUsd).toFixed(2),
  );

  const promoDiscountUsd = calculatePromoDiscountUsd(merchandiseSubtotalUsd, appliedPromo);

  const netMerchandiseSubtotalUsd = Number(
    Math.max(0, merchandiseSubtotalUsd - promoDiscountUsd).toFixed(2),
  );

  const shippingProgress = getFreeShippingProgress(netMerchandiseSubtotalUsd);
  const shippingUsd =
    items.length === 0
      ? 0
      : getShippingRateUsd(netMerchandiseSubtotalUsd, deliveryMethod);

  const totalUsd = Number((netMerchandiseSubtotalUsd + shippingUsd).toFixed(2));

  return {
    itemCount,
    rawSubtotalUsd,
    subscriptionSavingsUsd,
    merchandiseSubtotalUsd,
    promoDiscountUsd,
    netMerchandiseSubtotalUsd,
    shippingUsd,
    freeShippingQualified: shippingProgress.qualified,
    freeShippingRemainingUsd: shippingProgress.remainingUsd,
    freeShippingProgressPercent: shippingProgress.progressPercent,
    totalUsd,
  };
}

interface CartStoreState {
  items: CartItem[];
  appliedPromo: AppliedPromo | null;
  giftNote: string;
  addItem: (input: AddCartItemInput) => void;
  removeItem: (lineId: string) => void;
  updateQuantity: (lineId: string, quantity: number) => void;
  togglePurchaseMode: (
    lineId: string,
    purchaseMode: PurchaseMode,
    deliveryCadenceWeeks?: DeliveryCadenceWeeks,
  ) => void;
  updateCadence: (lineId: string, deliveryCadenceWeeks: DeliveryCadenceWeeks) => void;
  setGiftNote: (note: string) => void;
  applyPromoCode: (rawCode: string) => PromoValidationResult;
  clearPromoCode: () => void;
  clearCart: () => void;
  getSummary: (deliveryMethod?: DeliveryMethod) => CartSummary;
}

export const useCartStore = create<CartStoreState>()(
  persist(
    (set, get) => ({
      items: [],
      appliedPromo: null,
      giftNote: '',

      addItem: (input) => {
        const purchaseMode: PurchaseMode = input.purchaseMode ?? 'one-time';
        const cadence: DeliveryCadenceWeeks | undefined =
          purchaseMode === 'subscribe'
            ? (input.deliveryCadenceWeeks ?? DEFAULT_CADENCE_WEEKS)
            : undefined;
        const quantityToAdd = Math.max(1, input.quantity ?? 1);
        const lineId = buildCartLineId(input.variantId, purchaseMode, cadence);

        set((state) => {
          const existingIndex = state.items.findIndex((item) => item.lineId === lineId);
          if (existingIndex >= 0) {
            const nextItems = [...state.items];
            const existing = nextItems[existingIndex];
            nextItems[existingIndex] = {
              ...existing,
              quantity: existing.quantity + quantityToAdd,
            };
            return { items: nextItems };
          }

          const newItem: CartItem = {
            lineId,
            productId: input.productId,
            productHandle: input.productHandle,
            variantId: input.variantId,
            sku: input.sku,
            title: input.title,
            subtitle: input.subtitle,
            variantLabel: input.variantLabel,
            unitPriceUsd: input.unitPriceUsd,
            quantity: quantityToAdd,
            image: input.image,
            purchaseMode,
            deliveryCadenceWeeks: cadence,
            subscriptionDiscountPercent:
              purchaseMode === 'subscribe' ? SUBSCRIPTION_DISCOUNT_PERCENT : 0,
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (lineId) => {
        set((state) => ({
          items: state.items.filter((item) => item.lineId !== lineId),
        }));
      },

      updateQuantity: (lineId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(lineId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.lineId === lineId ? { ...item, quantity } : item,
          ),
        }));
      },

      togglePurchaseMode: (lineId, purchaseMode, deliveryCadenceWeeks) => {
        set((state) => {
          const sourceIndex = state.items.findIndex((item) => item.lineId === lineId);
          if (sourceIndex === -1) {
            return state;
          }

          const source = state.items[sourceIndex];
          const nextCadence: DeliveryCadenceWeeks | undefined =
            purchaseMode === 'subscribe'
              ? (deliveryCadenceWeeks ?? source.deliveryCadenceWeeks ?? DEFAULT_CADENCE_WEEKS)
              : undefined;
          const nextLineId = buildCartLineId(source.variantId, purchaseMode, nextCadence);

          if (nextLineId === lineId) {
            return state;
          }

          const updatedItem: CartItem = {
            ...source,
            lineId: nextLineId,
            purchaseMode,
            deliveryCadenceWeeks: nextCadence,
            subscriptionDiscountPercent:
              purchaseMode === 'subscribe' ? SUBSCRIPTION_DISCOUNT_PERCENT : 0,
          };

          const existingTargetIndex = state.items.findIndex(
            (item) => item.lineId === nextLineId,
          );

          if (existingTargetIndex >= 0) {
            const nextItems = state.items
              .filter((_, index) => index !== sourceIndex)
              .map((item) =>
                item.lineId === nextLineId
                  ? { ...item, quantity: item.quantity + source.quantity }
                  : item,
              );
            return { items: nextItems };
          }

          const nextItems = [...state.items];
          nextItems[sourceIndex] = updatedItem;
          return { items: nextItems };
        });
      },

      updateCadence: (lineId, deliveryCadenceWeeks) => {
        const current = get().items.find((item) => item.lineId === lineId);
        if (!current) {
          return;
        }
        get().togglePurchaseMode(lineId, 'subscribe', deliveryCadenceWeeks);
      },

      setGiftNote: (note) => {
        set({ giftNote: note.slice(0, 180) });
      },

      applyPromoCode: (rawCode) => {
        const result = validatePromoCode(rawCode);
        if (result.valid) {
          set({ appliedPromo: result.promo });
        }
        return result;
      },

      clearPromoCode: () => {
        set({ appliedPromo: null });
      },

      clearCart: () => {
        set({ items: [], appliedPromo: null, giftNote: '' });
      },

      getSummary: (deliveryMethod = 'standard') => {
        const { items, appliedPromo } = get();
        return getCartSummary(items, appliedPromo, deliveryMethod);
      },
    }),
    {
      name: CART_STORAGE_KEY,
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? window.localStorage : noopStorage,
      ),
      partialize: (state) => ({
        items: state.items,
        appliedPromo: state.appliedPromo,
        giftNote: state.giftNote,
      }),
    },
  ),
);
