'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { getProductByHandle } from '@/data/catalog';
import { MEGA_MENU_CONFIG } from '@/data/navigation';
import { useUIStore } from '@/store/useUIStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { Drawer } from '@/components/ui/Drawer';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { CurrencySwitcher } from './CurrencySwitcher';

type NavPanel = 'root' | 'shop' | 'concerns';

export function MobileNavDrawer() {
  const [mounted, setMounted] = useState(false);
  const [panel, setPanel] = useState<NavPanel>('root');
  const prefersReducedMotion = useReducedMotion();

  const mobileNavOpen = useUIStore((state) => state.mobileNavOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);
  const openWishlist = useUIStore((state) => state.openWishlist);
  const savedHandles = useWishlistStore((state) => state.savedHandles);

  const featuredProduct = getProductByHandle('20-vitamin-c-ferulic-radiance-concentrate');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) {
      const resetTimer = window.setTimeout(() => setPanel('root'), 300);
      return () => window.clearTimeout(resetTimer);
    }
  }, [mobileNavOpen]);

  const close = () => setMobileNavOpen(false);
  const wishlistCount = mounted ? savedHandles.length : 0;

  return (
    <Drawer
      isOpen={mobileNavOpen}
      onClose={close}
      side="left"
      title="MAISON ALBA"
      bodyClassName="overflow-x-hidden py-4"
      footer={
        <div className="flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Currency
          </span>
          <CurrencySwitcher
            variant="inline"
            theme="light"
            layoutId="mobile-nav-currency-underline"
          />
        </div>
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {panel === 'root' && (
          <motion.nav
            key="nav-root"
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            className="flex min-h-full flex-col justify-between gap-8"
          >
            <div>
              {/* Primary Editorial Rows */}
              <div className="border-t border-hairline">
                <button
                  type="button"
                  onClick={() => setPanel('shop')}
                  className="flex w-full items-center justify-between border-b border-hairline py-3.5 text-left font-serif text-[26px] font-normal leading-tight text-espresso transition-colors hover:text-burgundy"
                >
                  <span>Shop</span>
                  <ChevronRight size={18} strokeWidth={1.25} className="text-stone" />
                </button>

                <button
                  type="button"
                  onClick={() => setPanel('concerns')}
                  className="flex w-full items-center justify-between border-b border-hairline py-3.5 text-left font-serif text-[26px] font-normal leading-tight text-espresso transition-colors hover:text-burgundy"
                >
                  <span>By Skin Concern</span>
                  <ChevronRight size={18} strokeWidth={1.25} className="text-stone" />
                </button>

                <Link
                  href="/collections/curated-sets-duos"
                  onClick={close}
                  className="flex w-full items-center justify-between border-b border-hairline py-3.5 font-serif text-[26px] font-normal leading-tight text-espresso transition-colors hover:text-burgundy"
                >
                  <span>Sets &amp; Duos</span>
                </Link>

                <Link
                  href="/our-standard"
                  onClick={close}
                  className="flex w-full items-center justify-between border-b border-hairline py-3.5 font-serif text-[26px] font-normal leading-tight text-espresso transition-colors hover:text-burgundy"
                >
                  <span>Our Standard</span>
                </Link>

                <Link
                  href="/ingredients"
                  onClick={close}
                  className="flex w-full items-center justify-between border-b border-hairline py-3.5 font-serif text-[26px] font-normal leading-tight text-espresso transition-colors hover:text-burgundy"
                >
                  <span>Ingredient Glossary</span>
                </Link>

                <Link
                  href="/partners"
                  onClick={close}
                  className="flex w-full items-center justify-between border-b border-hairline py-3.5 font-serif text-[26px] font-normal leading-tight text-espresso transition-colors hover:text-burgundy"
                >
                  <span>Spa Partners</span>
                </Link>
              </div>

              {/* Quiet Secondary Utility Row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                <Link href="/faq" onClick={close} className="hover:text-espresso">
                  FAQ
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <Link
                  href="/shipping-and-returns"
                  onClick={close}
                  className="hover:text-espresso"
                >
                  Shipping &amp; Returns
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <Link href="/account" onClick={close} className="hover:text-espresso">
                  Account
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <Link href="/track-order" onClick={close} className="hover:text-espresso">
                  Track Order
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <Link href="/boutiques" onClick={close} className="hover:text-espresso">
                  Boutiques
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <Link href="/routine-finder" onClick={close} className="hover:text-espresso">
                  Routine Finder
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <Link href="/contact" onClick={close} className="hover:text-espresso">
                  Contact
                </Link>
                <span aria-hidden="true" className="text-hairline">
                  ·
                </span>
                <button
                  type="button"
                  onClick={openWishlist}
                  className="uppercase hover:text-espresso"
                >
                  Saved ({wishlistCount})
                </button>
              </div>
            </div>

            {/* Compact Flagship Studio Feature */}
            {featuredProduct && (
              <Link
                href={`/product/${featuredProduct.handle}`}
                onClick={close}
                className="flex items-center gap-4 border-t border-hairline pt-5"
              >
                <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-sand">
                  <Image
                    src={featuredProduct.featuredImage.url}
                    alt={featuredProduct.featuredImage.altText}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-burgundy">
                    Featured Formula
                  </p>
                  <p className="mt-1 line-clamp-2 font-serif text-[16px] leading-snug text-espresso">
                    {featuredProduct.title}
                  </p>
                  <Price
                    amountUsd={featuredProduct.variants[0].price.amount}
                    className="mt-1 font-sans text-[12px] font-medium text-stone"
                  />
                </div>
              </Link>
            )}
          </motion.nav>
        )}

        {panel === 'shop' && (
          <motion.div
            key="nav-shop"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
          >
            <button
              type="button"
              onClick={() => setPanel('root')}
              className="mb-4 inline-flex min-h-[44px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone transition-colors hover:text-espresso"
            >
              <ArrowLeft size={14} strokeWidth={1.25} aria-hidden="true" />
              Back
            </button>

            <Link
              href="/shop"
              onClick={close}
              className="flex min-h-[48px] items-center border-b border-hairline font-serif text-[22px] text-burgundy"
            >
              Shop All 20 Formulas
            </Link>

            <div className="mt-5 space-y-6">
              {MEGA_MENU_CONFIG.categories.map((category) => (
                <div key={category.handle}>
                  <Link
                    href={`/collections/${category.handle}`}
                    onClick={close}
                    className="flex min-h-[40px] items-center font-serif text-[19px] text-espresso transition-colors hover:text-burgundy"
                  >
                    {category.label}
                  </Link>
                  <ul className="mt-1 space-y-0.5 border-l border-hairline pl-3.5">
                    {category.subcategories.map((sub) => (
                      <li key={sub.handle}>
                        <Link
                          href={`/shop?category=${category.handle}&subcategory=${sub.handle}`}
                          onClick={close}
                          className="flex min-h-[40px] items-center font-sans text-[13px] text-stone transition-colors hover:text-espresso"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {panel === 'concerns' && (
          <motion.div
            key="nav-concerns"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
          >
            <button
              type="button"
              onClick={() => setPanel('root')}
              className="mb-4 inline-flex min-h-[44px] items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone transition-colors hover:text-espresso"
            >
              <ArrowLeft size={14} strokeWidth={1.25} aria-hidden="true" />
              Back
            </button>

            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              Skin Concerns
            </p>
            <div className="border-t border-hairline">
              {MEGA_MENU_CONFIG.concerns.map((concern) => (
                <Link
                  key={concern.handle}
                  href={`/collections/${concern.handle}`}
                  onClick={close}
                  className="flex min-h-[52px] items-center border-b border-hairline font-serif text-[22px] text-espresso transition-colors hover:text-burgundy"
                >
                  {concern.label}
                </Link>
              ))}
            </div>

            <p className="mb-3 mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              By Routine
            </p>
            <div className="border-t border-hairline">
              {MEGA_MENU_CONFIG.routines.map((routine) => (
                <Link
                  key={routine.handle}
                  href={`/collections/${routine.handle}`}
                  onClick={close}
                  className="flex min-h-[52px] items-center justify-between border-b border-hairline font-serif text-[21px] text-espresso transition-colors hover:text-burgundy"
                >
                  <span>{routine.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
                    {routine.timing}
                  </span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Drawer>
  );
}
