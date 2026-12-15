'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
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

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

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
    }, 140);
  };

  const openMegaWithFocus = (focus: 'shop' | 'concerns') => {
    clearCloseTimer();
    setMegaMenuFocus(focus);
    setMegaMenuOpen(true);
  };

  const cartCount = mounted ? getCartItemCount(items) : 0;
  const wishlistCount = mounted ? savedHandles.length : 0;

  const navLinkClass = (active: boolean) =>
    cn(
      'relative inline-flex h-10 items-center whitespace-nowrap font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:bottom-2 after:left-0 after:h-[1px] after:w-full after:origin-left after:transition-transform after:duration-300',
      active
        ? 'text-burgundy after:scale-x-100 after:bg-champagne'
        : 'text-espresso after:scale-x-0 after:bg-champagne hover:text-burgundy hover:after:scale-x-100',
    );

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-hairline bg-alabaster"
      onMouseLeave={scheduleMegaClose}
    >
      {/* Mobile Header (< lg) */}
      <div className="mx-auto grid h-[56px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-8 lg:hidden">
        <div className="flex items-center justify-start">
          <button
            type="button"
            onClick={openMobileNav}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <Menu size={19} strokeWidth={1.25} aria-hidden="true" />
          </button>
        </div>

        <Link
          href="/"
          className="whitespace-nowrap font-serif text-[18px] font-normal uppercase leading-none tracking-[0.22em] text-espresso outline-none transition-colors hover:text-burgundy focus:outline-none focus-visible:text-burgundy focus-visible:outline-none focus-visible:ring-0 sm:text-[21px] sm:tracking-[0.24em]"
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
            <Search size={18} strokeWidth={1.25} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
            className="relative flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
          >
            <ShoppingBag size={18} strokeWidth={1.25} aria-hidden="true" />
            {cartCount > 0 && (
              <motion.span
                key={`m-${cartCount}`}
                initial={{ scale: 0.85 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
                className="absolute right-1.5 top-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-[2px] bg-burgundy px-1 font-mono text-[9px] font-medium leading-none tabular-nums text-alabaster"
              >
                {cartCount}
              </motion.span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop 3-Zone Symmetric Luxury Header (lg+) */}
      <div className="mx-auto hidden h-[72px] max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-6 px-10 lg:grid xl:px-12">
        {/* Left Zone */}
        <nav
          aria-label="Primary shop navigation"
          className="flex items-center justify-start gap-6 xl:gap-8"
        >
          <button
            type="button"
            aria-expanded={megaMenuOpen && megaMenuFocus === 'shop'}
            onMouseEnter={() => openMegaWithFocus('shop')}
            onClick={() => {
              if (megaMenuOpen && megaMenuFocus === 'shop') {
                setMegaMenuOpen(false);
              } else {
                openMegaWithFocus('shop');
              }
            }}
            className={navLinkClass(
              (megaMenuOpen && megaMenuFocus === 'shop') ||
                pathname.startsWith('/shop') ||
                pathname.startsWith('/product'),
            )}
          >
            Shop
          </button>

          <button
            type="button"
            aria-expanded={megaMenuOpen && megaMenuFocus === 'concerns'}
            onMouseEnter={() => openMegaWithFocus('concerns')}
            onClick={() => {
              if (megaMenuOpen && megaMenuFocus === 'concerns') {
                setMegaMenuOpen(false);
              } else {
                openMegaWithFocus('concerns');
              }
            }}
            className={navLinkClass(megaMenuOpen && megaMenuFocus === 'concerns')}
          >
            By Concern
          </button>

          <Link
            href="/collections/curated-sets-duos"
            onMouseEnter={() => setMegaMenuOpen(false)}
            className={navLinkClass(pathname === '/collections/curated-sets-duos')}
          >
            Ritual Sets
          </Link>
        </nav>

        {/* Center Zone: Wordmark (Zero Focus Box) */}
        <Link
          href="/"
          className="whitespace-nowrap font-serif text-[22px] font-normal uppercase leading-none tracking-[0.26em] text-espresso outline-none transition-colors hover:text-burgundy focus:outline-none focus-visible:text-burgundy focus-visible:outline-none focus-visible:ring-0 lg:text-[25px]"
        >
          MAISON ALBA
        </Link>

        {/* Right Zone: Maison Links + Currency + Utility Icons */}
        <div className="flex items-center justify-end gap-5 xl:gap-6">
          <Link
            href="/our-standard"
            onMouseEnter={() => setMegaMenuOpen(false)}
            className={navLinkClass(pathname === '/our-standard')}
          >
            Our Standard
          </Link>
          <Link
            href="/partners"
            onMouseEnter={() => setMegaMenuOpen(false)}
            className={navLinkClass(pathname === '/partners')}
          >
            Partners
          </Link>

          <div className="h-3.5 w-[1px] bg-hairline" aria-hidden="true" />

          <div className="flex items-center gap-0.5">
            <CurrencySwitcher variant="dropdown" />

            <button
              type="button"
              onClick={openSearch}
              aria-label="Open predictive search"
              className="flex h-10 w-10 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
            >
              <Search size={17} strokeWidth={1.25} aria-hidden="true" />
            </button>

            <Link
              href="/account"
              aria-label="Account and orders"
              className="flex h-10 w-10 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
            >
              <User size={17} strokeWidth={1.25} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openWishlist}
              aria-label={`Open saved items${wishlistCount > 0 ? `, ${wishlistCount} saved` : ''}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
            >
              <Heart size={17} strokeWidth={1.25} aria-hidden="true" />
              {wishlistCount > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-1.5 flex h-[14px] min-w-[14px] items-center justify-center rounded-[2px] border border-hairline bg-crisp px-0.5 font-mono text-[8px] font-medium leading-none tabular-nums text-burgundy"
                >
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag${cartCount > 0 ? `, ${cartCount} items` : ''}`}
              className="relative flex h-10 w-10 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
            >
              <ShoppingBag size={17} strokeWidth={1.25} aria-hidden="true" />
              {cartCount > 0 && (
                <motion.span
                  key={`d-${cartCount}`}
                  initial={{ scale: 0.85 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  aria-hidden="true"
                  className="absolute right-1 top-1.5 flex h-[14px] min-w-[14px] items-center justify-center rounded-[2px] bg-burgundy px-0.5 font-mono text-[8px] font-medium leading-none tabular-nums text-alabaster"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Ultra-Thin Champagne Gold Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progressScale }}
        className="pointer-events-none absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-champagne"
      />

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
