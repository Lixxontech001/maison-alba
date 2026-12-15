'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';
import { getProductsByHandles } from '@/data/catalog';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { formatPrice } from '@/lib/currency';
import { Price } from '@/components/ui/Price';
import { Button } from '@/components/ui/Button';
import {
  EDITORIAL_EASE,
  MaskReveal,
  StaggerGrid,
  StaggerItem,
} from '@/components/ui/MotionPrimitives';
import type { Product } from '@/types/shopify';

const SET_HANDLES = [
  'clinical-discovery-edit',
  'complete-cellular-renewal-regimen',
  'maison-hammam-sanctuary-coffret',
] as const;

const SET_SUMMARIES: Record<string, { label: string; includes: string }> = {
  'clinical-discovery-edit': {
    label: '4-PIECE KIT',
    includes: 'Cleanser, Vitamin C, Ceramide Emulsion & Night Balm',
  },
  'complete-cellular-renewal-regimen': {
    label: '3-PIECE TRIO',
    includes: '20% Vitamin C, 0.1% Retinal & Ceramide Emulsion',
  },
  'maison-hammam-sanctuary-coffret': {
    label: 'GIFT SET',
    includes: 'Black Soap, Rhassoul Clay, Argan Oil & Kessa Linen',
  },
};

export function CuratedSetsSection() {
  const [mounted, setMounted] = useState(false);
  const [addedHandle, setAddedHandle] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const storeCurrency = useCurrencyStore((state) => state.currency);
  const sets = getProductsByHandles(SET_HANDLES);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activeCurrency = mounted ? storeCurrency : 'USD';

  const handleAddSet = (product: Product) => {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) {
      return;
    }

    addItem({
      productId: product.id,
      productHandle: product.handle,
      variantId: defaultVariant.id,
      sku: defaultVariant.sku,
      title: product.title,
      subtitle: product.subtitle,
      variantLabel: defaultVariant.title,
      unitPriceUsd: defaultVariant.price.amount,
      quantity: 1,
      image: defaultVariant.image ?? product.featuredImage,
      purchaseMode: 'one-time',
    });

    setAddedHandle(product.handle);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setAddedHandle(null);
    }, 1500);

    openCart();
  };

  return (
    <section aria-labelledby="sets-heading" className="bg-alabaster">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 sm:justify-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Sets &amp; Duos
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone md:hidden">
                Swipe →
              </span>
            </div>
            <h2
              id="sets-heading"
              className="mt-2 font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[42px]"
            >
              <MaskReveal
                lines={[
                  <>
                    Complete <em className="italic">Routines</em>
                  </>,
                ]}
              />
            </h2>
          </div>

          <Button
            href="/collections/curated-sets-duos"
            variant="editorial"
            className="self-start sm:self-auto"
          >
            View All Sets
          </Button>
        </div>

        {/* Mobile horizontal snap-scroll rail / Desktop 3-column grid */}
        <StaggerGrid className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mt-10 md:mx-0 md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 lg:gap-x-8">
          {sets.map((product) => {
            const defaultVariant = product.variants[0];
            if (!defaultVariant) {
              return null;
            }
            const meta = SET_SUMMARIES[product.handle];
            const savingsUsd =
              defaultVariant.compareAtPrice &&
              defaultVariant.compareAtPrice.amount > defaultVariant.price.amount
                ? defaultVariant.compareAtPrice.amount - defaultVariant.price.amount
                : product.metafields.bundleSavingsUsd ?? 0;
            const isAdded = addedHandle === product.handle;

            return (
              <StaggerItem
                key={product.id}
                className="h-full w-[76vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <article className="group flex h-full flex-col">
                  {/* Pure Unobstructed Studio Photo */}
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                    <Link
                      href={`/product/${product.handle}`}
                      aria-label={`View ${product.title}`}
                      className="relative block h-full w-full"
                    >
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText}
                        fill
                        sizes="(max-width: 767px) 76vw, 33vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                      <Image
                        src={product.hoverImage.url}
                        alt={product.hoverImage.altText}
                        fill
                        sizes="(max-width: 767px) 76vw, 33vw"
                        className="object-cover opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                      />
                    </Link>

                    {/* Desktop Hover Single Add to Bag Action */}
                    <div className="absolute inset-x-0 bottom-0 z-10 hidden translate-y-full border-t border-hairline bg-alabaster/95 p-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 lg:block">
                      <button
                        type="button"
                        onClick={() => handleAddSet(product)}
                        className="flex h-10 w-full items-center justify-center gap-1.5 rounded-none bg-burgundy font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-alabaster transition-colors hover:bg-burgundy-dark active:scale-[0.985]"
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isAdded ? (
                            <motion.span
                              key="added"
                              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                              className="inline-flex items-center gap-1.5"
                            >
                              Added
                              <Check size={12} strokeWidth={1.5} aria-hidden="true" />
                            </motion.span>
                          ) : (
                            <motion.span
                              key="add"
                              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 3 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0 }}
                              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                              className="inline-flex items-center gap-1.5"
                            >
                              <Plus size={12} strokeWidth={1.25} aria-hidden="true" />
                              Add to Bag
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>

                  {/* Collision-Free Open-Canvas Minimal Metadata */}
                  <div className="mt-3.5 flex flex-1 flex-col">
                    <p className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-stone">
                      {meta?.label ?? 'SET'}
                      {savingsUsd > 0
                        ? ` · SAVE ${formatPrice(savingsUsd, activeCurrency)}`
                        : ''}
                    </p>

                    <h3 className="mt-1.5 line-clamp-2 font-serif text-[17px] font-normal leading-[1.25] tracking-[-0.01em] text-espresso sm:text-[19px]">
                      <Link
                        href={`/product/${product.handle}`}
                        className="transition-colors hover:text-burgundy"
                      >
                        {product.title}
                      </Link>
                    </h3>

                    <p className="mt-1 line-clamp-1 font-sans text-[12px] text-stone">
                      {meta?.includes ?? product.subtitle}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
                      <Price
                        amountUsd={defaultVariant.price.amount}
                        compareAtUsd={defaultVariant.compareAtPrice?.amount}
                        className="shrink-0 font-sans text-[13px] font-medium text-espresso sm:text-[14px]"
                        compareClassName="text-[11px]"
                      />

                      <button
                        type="button"
                        onClick={() => handleAddSet(product)}
                        aria-label={`Add ${product.title} to bag`}
                        className="inline-flex shrink-0 items-center gap-1 border-b border-espresso/50 pb-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-espresso transition-opacity active:opacity-60 lg:hidden"
                      >
                        {isAdded ? (
                          <>
                            <span>Added</span>
                            <Check size={10} strokeWidth={1.5} aria-hidden="true" />
                          </>
                        ) : (
                          <span>+ Add</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
