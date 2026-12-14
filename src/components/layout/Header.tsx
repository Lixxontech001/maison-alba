'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { HEADER_NAV_LINKS } from '@/data/navigation';
import { getCartItemCount, useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useUIStore } from '@/store/useUIStore';
import { CurrencySwitcher } from './CurrencySwitcher';
import { MegaMenu } from './MegaMenu';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [megaMenuFocus, setMegaMenuFocus] = useState<'shop' | 'concerns'>('shop');
  const closeTimerRef = useRef<number | null>(null);

  const items = useCartStore((state) => state.items);
  const savedHandles = useWishlistStore((state) => state.savedHandles);

  const megaMenuOpen = useUIStore((state) => state.megaMenuOpen);
  const setMegaMenuOpen = useUIStore((state) => state.setMegaMenuOpen);
  const openCart = useUIStore((state) => state.openCart);
  const openSearch = useUIStore((state) => state.openSearch);
  const openMobileNav = useUIStore((state) => state.openMobileNav);
  const openWishlist = useUIStore((state) => state.openWishlist);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
  }, [pathname, setMegaMenuOpen]);

  useEffect(() => {
    if (!megaMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMegaMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [megaMenuOpen, setMegaMenuOpen]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleMegaClose = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 120);
  };

  const openMegaWithFocus = (focus: 'shop' | 'concerns') => {
    clearCloseTimer();
    setMegaMenuFocus(focus);
    setMegaMenuOpen(true);
  };

  const cartCount = mounted ? getCartItemCount(items) : 0;
  const wishlistCount = mounted ? savedHandles.length : 0;

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-hairline bg-alabaster"
      onMouseLeave={scheduleMegaClose}
    >
      {/* Mobile Header (< lg) */}
      <div className="mx-auto grid h-[60px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-8 lg:hidden">
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={openMobileNav}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <Menu size={20} strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>

        <Link
          href="/"
          className="whitespace-nowrap font-serif text-[17px] font-medium uppercase leading-none tracking-[0.18em] text-espresso sm:text-[20px] sm:tracking-[0.22em]"
        >
          MAISON ALBA
        </Link>

        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Open search"
            className="flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <Search size={19} strokeWidth={1.25} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <ShoppingBag size={19} strokeWidth={1.25} aria-hidden="true" />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-2 flex h-[16px] min-w-[16px] items-center justify-center rounded-[2px] bg-burgundy px-1 font-sans text-[9px] font-medium leading-none tabular-nums text-alabaster"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Header (lg+) */}
      <div className="mx-auto hidden h-[72px] max-w-[1440px] items-center justify-between gap-6 px-12 lg:flex">
        <Link
          href="/"
          className="shrink-0 whitespace-nowrap font-serif text-[22px] font-medium uppercase leading-none tracking-[0.22em] text-espresso transition-colors hover:text-burgundy xl:text-[24px]"
        >
          MAISON ALBA
        </Link>

        <nav aria-label="Primary navigation" className="flex items-center gap-7 xl:gap-9">
          {HEADER_NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.megaMenuFocus === 'shop' &&
                (pathname.startsWith('/shop') || pathname.startsWith('/product')));

            if (link.hasMegaMenu && link.megaMenuFocus) {
              const focus = link.megaMenuFocus;
              const isExpanded = megaMenuOpen && megaMenuFocus === focus;
              return (
                <button
                  key={link.label}
                  type="button"
                  aria-expanded={isExpanded}
                  onMouseEnter={() => openMegaWithFocus(focus)}
                  onClick={() => {
                    if (isExpanded) {
                      setMegaMenuOpen(false);
                    } else {
                      openMegaWithFocus(focus);
                    }
                  }}
                  className={cn(
                    'inline-flex h-[72px] items-center gap-1 whitespace-nowrap font-sans text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                    isExpanded || isActive
                      ? 'text-burgundy'
                      : 'text-espresso hover:text-burgundy',
                  )}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    size={12}
                    strokeWidth={1.25}
                    aria-hidden="true"
                    className={cn(
                      'transition-transform duration-200',
                      isExpanded && 'rotate-180',
                    )}
                  />
                </button>
              );
            }

            return (
              <Link
                key={link.label}
                href={link.href}
                onMouseEnter={() => setMegaMenuOpen(false)}
                className={cn(
                  'inline-flex h-[72px] items-center whitespace-nowrap font-sans text-[11px] font-medium uppercase tracking-[0.16em] transition-colors',
                  isActive ? 'text-burgundy' : 'text-espresso hover:text-burgundy',
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <CurrencySwitcher variant="dropdown" className="mr-1" />

          <button
            type="button"
            onClick={openSearch}
            aria-label="Open predictive search"
            className="flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <Search size={18} strokeWidth={1.25} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={openWishlist}
            aria-label={`Open saved rituals${wishlistCount > 0 ? `, ${wishlistCount} saved` : ''}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <Heart size={18} strokeWidth={1.25} aria-hidden="true" />
            {wishlistCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-[2px] border border-hairline bg-crisp px-0.5 font-sans text-[9px] font-medium leading-none tabular-nums text-burgundy"
              >
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <ShoppingBag size={18} strokeWidth={1.25} aria-hidden="true" />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute right-1.5 top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-[2px] bg-burgundy px-0.5 font-sans text-[9px] font-medium leading-none tabular-nums text-alabaster"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop 4-Column Mega-Menu */}
      <MegaMenu
        isOpen={megaMenuOpen}
        focusSection={megaMenuFocus}
        onClose={() => setMegaMenuOpen(false)}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleMegaClose}
      />
    </header>
  );
}
