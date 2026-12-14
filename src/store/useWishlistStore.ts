'use client';

import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

const WISHLIST_STORAGE_KEY = 'maison-alba-wishlist-v1';

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

interface WishlistStoreState {
  savedHandles: string[];
  toggleWishlist: (handle: string) => void;
  addWishlist: (handle: string) => void;
  removeWishlist: (handle: string) => void;
  isSaved: (handle: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistStoreState>()(
  persist(
    (set, get) => ({
      savedHandles: [],

      toggleWishlist: (handle) => {
        set((state) => {
          const exists = state.savedHandles.includes(handle);
          return {
            savedHandles: exists
              ? state.savedHandles.filter((item) => item !== handle)
              : [...state.savedHandles, handle],
          };
        });
      },

      addWishlist: (handle) => {
        set((state) =>
          state.savedHandles.includes(handle)
            ? state
            : { savedHandles: [...state.savedHandles, handle] },
        );
      },

      removeWishlist: (handle) => {
        set((state) => ({
          savedHandles: state.savedHandles.filter((item) => item !== handle),
        }));
      },

      isSaved: (handle) => get().savedHandles.includes(handle),

      clearWishlist: () => set({ savedHandles: [] }),
    }),
    {
      name: WISHLIST_STORAGE_KEY,
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? window.localStorage : noopStorage,
      ),
      partialize: (state) => ({ savedHandles: state.savedHandles }),
    },
  ),
);
