'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { getProductsByHandles } from '@/data/catalog';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import type { Product } from '@/types/shopify';

export function WishlistDrawer() {
  const [mounted, setMounted] = useState(false);

  const wishlistOpen = useUIStore((state) => state.wishlistOpen);
  const setWishlistOpen = useUIStore((state) => state.setWishlistOpen);
  const openCart = useUIStore((state) => state.openCart);

  const savedHandles = useWishlistStore((state) => state.savedHandles);
  const removeWishlist = useWishlistStore((state) => state.removeWishlist);
  const addItem = useCartStore((state) => state.addItem);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => setWishlistOpen(false);
  const savedProducts = mounted ? getProductsByHandles(savedHandles) : [];

  const handleAddToBag = (product: Product) => {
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

    openCart();
  };

  return (
    <Drawer
      isOpen={wishlistOpen}
      onClose={close}
      side="right"
      eyebrow={`Saved Rituals (${savedProducts.length})`}
      title="Your Archive"
      footer={
        savedProducts.length > 0 ? (
          <Button href="/shop" variant="secondary" fullWidth onClick={close}>
            Continue Exploring
          </Button>
        ) : undefined
      }
    >
      {savedProducts.length === 0 ? (
        <div className="flex flex-col items-start py-10">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Archive Empty
          </p>
          <p className="mt-3 font-serif text-[26px] font-normal leading-snug text-espresso">
            Save formulations to curate your daily protocol.
          </p>
          <p className="mt-3 font-sans text-[13px] leading-[1.65] text-stone">
            Tap the heart icon on any clinical serum, barrier balm, or hammam ritual to keep
            it close for future replenishment.
          </p>
          <Button href="/shop" className="mt-8" onClick={close}>
            Explore Formulations
          </Button>
        </div>
      ) : (
        <ul className="divide-y divide-hairline">
          {savedProducts.map((product) => {
            const defaultVariant = product.variants[0];
            return (
              <li key={product.id} className="flex gap-4 py-5 first:pt-0">
                <Link
                  href={`/product/${product.handle}`}
                  onClick={close}
                  className="relative aspect-[4/5] w-[72px] shrink-0 overflow-hidden bg-sand"
                >
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/product/${product.handle}`}
                        onClick={close}
                        className="line-clamp-2 font-serif text-[17px] font-medium leading-snug text-espresso transition-colors hover:text-burgundy"
                      >
                        {product.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeWishlist(product.handle)}
                        aria-label={`Remove ${product.title} from saved rituals`}
                        className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-stone transition-colors hover:text-error"
                      >
                        <Trash2 size={15} strokeWidth={1.25} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-0.5 line-clamp-1 font-sans text-[12px] text-stone">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-3">
                    {defaultVariant && (
                      <Price
                        amountUsd={defaultVariant.price.amount}
                        compareAtUsd={defaultVariant.compareAtPrice?.amount}
                        className="font-sans text-[13px] font-medium text-espresso"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleAddToBag(product)}
                      className="min-h-[44px] border border-espresso bg-transparent px-3.5 font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors hover:bg-espresso hover:text-alabaster sm:min-h-[36px]"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Drawer>
  );
}
