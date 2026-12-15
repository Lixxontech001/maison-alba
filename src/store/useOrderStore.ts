'use client';

import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import type { OrderRecord } from '@/types/commerce';

const STORAGE_KEY = 'maison-alba-orders-v1';

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

interface OrderStoreState {
  orders: OrderRecord[];
  addOrder: (order: OrderRecord) => void;
  findOrder: (reference: string, email?: string) => OrderRecord | undefined;
}

export const useOrderStore = create<OrderStoreState>()(
  persist(
    (set, get) => ({
      orders: [],
      addOrder: (order) => {
        set((state) => ({
          orders: [order, ...state.orders].slice(0, 12),
        }));
      },
      findOrder: (reference, email) => {
        const normalizedRef = reference.trim().toUpperCase();
        const normalizedEmail = email?.trim().toLowerCase();
        return get().orders.find((order) => {
          const refMatch = order.orderReference.toUpperCase() === normalizedRef;
          if (!normalizedEmail) {
            return refMatch;
          }
          return (
            refMatch &&
            order.shippingAddress.email.trim().toLowerCase() === normalizedEmail
          );
        });
      },
    }),
    {
      name: STORAGE_KEY,
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? window.localStorage : noopStorage,
      ),
    },
  ),
);
