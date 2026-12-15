'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Heart, Plus } from 'lucide-react';
import type { Product } from '@/types/shopify';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useUIStore } from '@/store/useUIStore';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);
  const timerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const savedHandles = useWishlistStore((state) => state.savedHandles);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  useEffect(() => {
    setMounted(true);
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const activeVariant = product.variants[selectedVariantIndex] ?? product.variants[0];
  const isSaved = mounted && savedHandles.includes(product.handle);

  const handleAddToBag = () => {
    if (!activeVariant) {
      return;
    }

    addItem({
      productId: product.id,
      productHandle: product.handle,
      variantId: activeVariant.id,
      sku: activeVariant.sku,
      title: product.title,
      subtitle: product.subtitle,
      variantLabel: activeVariant.title,
      unitPriceUsd: activeVariant.price.amount,
      quantity: 1,
      image: activeVariant.image ?? product.featuredImage,
      purchaseMode: 'one-time',
    });

    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);

    openCart();
  };

  return (
    <article className={cn('group flex h-full flex-col', className)}>
      {/* Unobstructed 4:5 Studio Image Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-sand">
        <Link
          href={`/product/${product.handle}`}
          aria-label={`View ${product.title}`}
          className="relative block h-full w-full"
        >
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText}
            fill
            priority={priority}
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
          <Image
            src={product.hoverImage.url}
            alt={product.hoverImage.altText}
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
          />
        </Link>

        {/* Subtle Hover-Only Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.handle)}
          aria-label={
            isSaved
              ? `Remove ${product.title} from saved items`
              : `Save ${product.title}`
          }
          aria-pressed={isSaved}
          className={cn(
            'absolute right-0 top-0 z-10 flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-opacity duration-300 hover:text-burgundy focus-visible:opacity-100',
            isSaved ? 'opacity-100' : 'opacity-100 lg:opacity-0 lg:group-hover:opacity-100',
          )}
        >
          <Heart
            size={15}
            strokeWidth={1.25}
            aria-hidden="true"
            className={cn(
              'transition-colors duration-200',
              isSaved ? 'fill-burgundy text-burgundy' : 'fill-transparent text-espresso',
            )}
          />
        </button>

        {/* Desktop Hover Quick-Add Tray */}
        {activeVariant && (
          <div className="absolute inset-x-0 bottom-0 z-10 hidden translate-y-full items-center justify-between gap-2 border-t border-hairline bg-alabaster/95 px-3 py-2.5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:translate-y-0 group-hover:translate-y-0 lg:flex">
            <div className="flex min-w-0 items-center gap-1" role="group" aria-label="Select size">
              {product.variants.map((variant, index) => {
                const selected = index === selectedVariantIndex;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    onClick={() => setSelectedVariantIndex(index)}
                    aria-pressed={selected}
                    className={cn(
                      'min-h-[30px] whitespace-nowrap rounded-none border px-2 font-mono text-[10px] uppercase tracking-[0.08em] transition-colors',
                      selected
                        ? 'border-espresso bg-espresso text-alabaster'
                        : 'border-hairline bg-transparent text-stone hover:border-espresso hover:text-espresso',
                    )}
                  >
                    {variant.volumeShort}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="inline-flex min-h-[30px] min-w-[66px] shrink-0 items-center justify-center gap-1 rounded-none border border-burgundy bg-burgundy px-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-alabaster transition-colors hover:border-burgundy-dark hover:bg-burgundy-dark"
            >
              <AnimatePresence mode="wait" initial={false}>
                {justAdded ? (
                  <motion.span
                    key="added"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                    className="inline-flex items-center gap-1"
                  >
                    Added
                    <Check size={10} strokeWidth={1.5} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="add"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                    className="inline-flex items-center gap-1"
                  >
                    <Plus size={10} strokeWidth={1.25} aria-hidden="true" />
                    Add
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        )}
      </div>

      {/* Editorial Metadata Stack */}
      <div className="mt-3 flex flex-1 flex-col sm:mt-3.5">
        <div className="flex items-baseline justify-between gap-2">
          <span className="truncate font-mono text-[9px] uppercase tracking-[0.09em] text-stone sm:text-[10px] sm:tracking-[0.1em]">
            {product.metafields.clinicalBadge}
          </span>
          {activeVariant && (
            <Price
              amountUsd={activeVariant.price.amount}
              compareAtUsd={activeVariant.compareAtPrice?.amount}
              className="shrink-0 whitespace-nowrap font-sans text-[12px] font-medium text-espresso sm:text-[13px]"
              compareClassName="text-[11px]"
            />
          )}
        </div>

        <h3 className="mt-1.5 line-clamp-2 font-serif text-[15px] font-normal leading-[1.25] tracking-[-0.01em] text-espresso sm:text-[18px]">
          <Link
            href={`/product/${product.handle}`}
            className="transition-colors hover:text-burgundy"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 font-sans text-[11px] text-stone sm:text-[12px]">
          {product.subtitle}
        </p>

        {/* Mobile Quick-Add (h-9 balanced touch strip) */}
        {activeVariant && (
          <div className="mt-auto pt-3 lg:hidden">
            <button
              type="button"
              onClick={handleAddToBag}
              className="flex h-9 w-full items-center justify-center gap-1.5 rounded-none border border-hairline bg-transparent px-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:border-espresso"
            >
              {justAdded ? (
                <>
                  Added
                  <Check size={11} strokeWidth={1.5} aria-hidden="true" />
                </>
              ) : (
                <>
                  <Plus size={11} strokeWidth={1.25} aria-hidden="true" />
                  <span>Add · {activeVariant.volumeShort}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
