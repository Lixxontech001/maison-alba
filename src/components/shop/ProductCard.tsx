'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Heart, Plus } from 'lucide-react';
import type { Product } from '@/types/shopify';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useUIStore } from '@/store/useUIStore';
import { Price } from '@/components/ui/Price';
import { RatingStars } from '@/components/ui/RatingStars';
import { cn } from '@/lib/utils';

function formatRoutineTiming(timing: Product['metafields']['applicationRitual']['timing']): string {
  switch (timing) {
    case 'AM':
      return 'AM Defense';
    case 'PM':
      return 'PM Recovery';
    case 'AM & PM':
      return 'AM & PM Ritual';
    case '2-3x Weekly':
      return '2–3× Weekly';
  }
}

export interface ProductCardProps {
  product: Product;
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const savedHandles = useWishlistStore((state) => state.savedHandles);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);

  useEffect(() => {
    setMounted(true);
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

    openCart();
  };

  return (
    <article className={cn('group flex h-full flex-col', className)}>
      {/* 4:5 Studio Image Frame */}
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

        {/* Top-left Clinical Badge */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 max-w-[75%] truncate bg-alabaster/95 px-2.5 py-1 font-sans text-[9px] font-medium uppercase leading-none tracking-[0.14em] text-sage sm:left-3 sm:top-3 sm:text-[10px]">
          {product.metafields.clinicalBadge}
        </span>

        {/* Top-right 44x44 Wishlist Heart Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.handle)}
          aria-label={
            isSaved
              ? `Remove ${product.title} from saved rituals`
              : `Save ${product.title} to saved rituals`
          }
          aria-pressed={isSaved}
          className="absolute right-0 top-0 z-10 flex h-11 w-11 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
        >
          <Heart
            size={16}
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
                      'min-h-[32px] whitespace-nowrap rounded-none border px-2 font-sans text-[10px] font-medium uppercase tracking-[0.1em] transition-colors',
                      selected
                        ? 'border-espresso bg-espresso text-alabaster'
                        : 'border-hairline bg-crisp text-stone hover:border-espresso hover:text-espresso',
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
              className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-none border border-burgundy bg-burgundy px-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-alabaster transition-colors hover:border-burgundy-dark hover:bg-burgundy-dark"
            >
              <Plus size={11} strokeWidth={1.25} aria-hidden="true" />
              Add
            </button>
          </div>
        )}
      </div>

      {/* Metadata Stack */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <p className="truncate font-sans text-[10px] uppercase tracking-[0.15em] text-stone">
          {formatRoutineTiming(product.metafields.applicationRitual.timing)}
        </p>

        <h3 className="mt-1.5 line-clamp-2 font-serif text-[17px] font-medium leading-[1.22] tracking-[-0.005em] text-espresso sm:text-[20px]">
          <Link
            href={`/product/${product.handle}`}
            className="transition-colors hover:text-burgundy"
          >
            {product.title}
          </Link>
        </h3>

        <p className="mt-1 line-clamp-1 font-sans text-[12px] text-stone">
          {product.subtitle}
        </p>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          <div className="min-w-0">
            <RatingStars
              rating={product.ratingSummary.average}
              count={product.ratingSummary.count}
              size={11}
              className="hidden sm:inline-flex"
            />
            <span className="inline-flex items-center gap-1 font-sans text-[11px] font-medium tabular-nums text-espresso sm:hidden">
              {product.ratingSummary.average.toFixed(1)}
              <span className="font-normal text-stone">({product.ratingSummary.count})</span>
            </span>
          </div>

          {activeVariant && (
            <Price
              amountUsd={activeVariant.price.amount}
              compareAtUsd={activeVariant.compareAtPrice?.amount}
              className="shrink-0 font-sans text-[13px] font-medium text-espresso sm:text-[14px]"
              compareClassName="text-[11px]"
            />
          )}
        </div>

        {/* Mobile / Tablet Quick-Add */}
        {activeVariant && (
          <button
            type="button"
            onClick={handleAddToBag}
            className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-none border border-hairline bg-crisp px-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:border-espresso lg:hidden"
          >
            <Plus size={12} strokeWidth={1.25} aria-hidden="true" />
            <span>Add · {activeVariant.volumeShort}</span>
          </button>
        )}
      </div>
    </article>
  );
}
