'use client';

import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

const STORAGE_KEY = 'maison-alba-recent-v1';
const MAX_RECENT = 6;

const noopStorage: StateStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

interface RecentlyViewedState {
  handles: string[];
  recordView: (handle: string) => void;
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set) => ({
      handles: [],
      recordView: (handle) => {
        set((state) => {
          const filtered = state.handles.filter((item) => item !== handle);
          return { handles: [handle, ...filtered].slice(0, MAX_RECENT) };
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
