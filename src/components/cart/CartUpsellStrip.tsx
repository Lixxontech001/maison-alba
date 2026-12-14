'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getContextualUpsells } from '@/data/catalog';
import { useCartStore } from '@/store/useCartStore';
import { Price } from '@/components/ui/Price';
import type { Product } from '@/types/shopify';

export interface CartUpsellStripProps {
  cartProductHandles: readonly string[];
  onNavigate?: () => void;
}

export function CartUpsellStrip({ cartProductHandles, onNavigate }: CartUpsellStripProps) {
  const addItem = useCartStore((state) => state.addItem);
  const upsells = getContextualUpsells(cartProductHandles, 2);

  if (upsells.length === 0) {
    return null;
  }

  const handleQuickAdd = (product: Product) => {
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
  };

  return (
    <section
      aria-label="Complete your ritual recommendations"
      className="mt-6 border-t border-hairline pt-6"
    >
      <p className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
        Complete Your Ritual
      </p>

      <div className="space-y-3">
        {upsells.map((product) => {
          const defaultVariant = product.variants[0];
          if (!defaultVariant) {
            return null;
          }

          return (
            <div
              key={product.id}
              className="flex items-center gap-3.5 border border-hairline bg-crisp p-3"
            >
              <Link
                href={`/product/${product.handle}`}
                onClick={onNavigate}
                className="relative aspect-[4/5] w-14 shrink-0 overflow-hidden bg-sand"
              >
                <Image
                  src={product.featuredImage.url}
                  alt={product.featuredImage.altText}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </Link>

              <div className="min-w-0 flex-1">
                <Link
                  href={`/product/${product.handle}`}
                  onClick={onNavigate}
                  className="line-clamp-1 font-serif text-[15px] font-medium leading-snug text-espresso transition-colors hover:text-burgundy"
                >
                  {product.title}
                </Link>
                <p className="mt-0.5 line-clamp-1 font-sans text-[11px] text-stone">
                  {defaultVariant.volumeShort}
                </p>
                <Price
                  amountUsd={defaultVariant.price.amount}
                  className="mt-1 font-sans text-[12px] font-medium text-espresso"
                />
              </div>

              <button
                type="button"
                onClick={() => handleQuickAdd(product)}
                className="min-h-[44px] shrink-0 rounded-none border border-espresso bg-transparent px-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:bg-espresso hover:text-alabaster sm:min-h-[36px]"
              >
                + Add
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
