'use client';

import { create } from 'zustand';

interface UIStoreState {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileNavOpen: boolean;
  mobileFiltersOpen: boolean;
  wishlistOpen: boolean;
  megaMenuOpen: boolean;
  openCart: () => void;
  openSearch: () => void;
  openMobileNav: () => void;
  openMobileFilters: () => void;
  openWishlist: () => void;
  openMegaMenu: () => void;
  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setMobileNavOpen: (open: boolean) => void;
  setMobileFiltersOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setMegaMenuOpen: (open: boolean) => void;
  closeAll: () => void;
}

const CLOSED_STATE = {
  cartOpen: false,
  searchOpen: false,
  mobileNavOpen: false,
  mobileFiltersOpen: false,
  wishlistOpen: false,
  megaMenuOpen: false,
};

export const useUIStore = create<UIStoreState>()((set) => ({
  ...CLOSED_STATE,

  openCart: () => set({ ...CLOSED_STATE, cartOpen: true }),
  openSearch: () => set({ ...CLOSED_STATE, searchOpen: true }),
  openMobileNav: () => set({ ...CLOSED_STATE, mobileNavOpen: true }),
  openMobileFilters: () => set({ ...CLOSED_STATE, mobileFiltersOpen: true }),
  openWishlist: () => set({ ...CLOSED_STATE, wishlistOpen: true }),
  openMegaMenu: () => set({ ...CLOSED_STATE, megaMenuOpen: true }),

  setCartOpen: (open) => set(open ? { ...CLOSED_STATE, cartOpen: true } : { cartOpen: false }),
  setSearchOpen: (open) =>
    set(open ? { ...CLOSED_STATE, searchOpen: true } : { searchOpen: false }),
  setMobileNavOpen: (open) =>
    set(open ? { ...CLOSED_STATE, mobileNavOpen: true } : { mobileNavOpen: false }),
  setMobileFiltersOpen: (open) =>
    set(open ? { ...CLOSED_STATE, mobileFiltersOpen: true } : { mobileFiltersOpen: false }),
  setWishlistOpen: (open) =>
    set(open ? { ...CLOSED_STATE, wishlistOpen: true } : { wishlistOpen: false }),
  setMegaMenuOpen: (open) =>
    set(open ? { ...CLOSED_STATE, megaMenuOpen: true } : { megaMenuOpen: false }),

  closeAll: () => set({ ...CLOSED_STATE }),
}));
