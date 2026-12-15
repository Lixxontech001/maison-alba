'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductsByHandles } from '@/data/catalog';
import { useOrderStore } from '@/store/useOrderStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useRecentlyViewedStore } from '@/store/useRecentlyViewedStore';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { formatPrice } from '@/lib/currency';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { cn } from '@/lib/utils';
import type { CurrencyCode } from '@/types/shopify';

const CURRENCIES: CurrencyCode[] = ['USD', 'CAD', 'QAR'];

export function AccountClient() {
  const [mounted, setMounted] = useState(false);
  const [tab, setTab] = useState<'orders' | 'saved' | 'recent' | 'preferences'>('orders');

  const orders = useOrderStore((state) => state.orders);
  const wishlistHandles = useWishlistStore((state) => state.savedHandles);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const recentHandles = useRecentlyViewedStore((state) => state.handles);
  const addItem = useCartStore((state) => state.addItem);
  const setCartOpen = useUIStore((state) => state.setCartOpen);
  const currency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);

  useEffect(() => {
    setMounted(true);
  }, []);

  const safeOrders = mounted ? orders : [];
  const savedProducts = mounted ? getProductsByHandles(wishlistHandles) : [];
  const recentProducts = mounted ? getProductsByHandles(recentHandles) : [];
  const activeCurrency = mounted ? currency : 'USD';

  const tabs: Array<{ id: typeof tab; label: string; count?: number }> = [
    { id: 'orders', label: 'Orders', count: safeOrders.length },
    { id: 'saved', label: 'Saved', count: savedProducts.length },
    { id: 'recent', label: 'Recently Viewed', count: recentProducts.length },
    { id: 'preferences', label: 'Preferences' },
  ];

  const handleQuickAdd = (handle: string) => {
    const [product] = getProductsByHandles([handle]);
    const variant = product?.variants[0];
    if (!product || !variant) return;
    addItem({
      productId: product.id,
      productHandle: product.handle,
      variantId: variant.id,
      sku: variant.sku,
      title: product.title,
      subtitle: product.subtitle,
      variantLabel: variant.title,
      unitPriceUsd: variant.price.amount,
      quantity: 1,
      image: product.featuredImage,
      purchaseMode: 'one-time',
    });
    setCartOpen(true);
  };

  return (
    <section className="mx-auto max-w-[1200px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <header className="border-b border-hairline pb-8">
        <h1 className="font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[48px]">
          Account
        </h1>
        <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.65] text-stone">
          Review recent orders, saved products, browsing history, and display currency. Data is
          stored privately in this browser for your visit.
        </p>
      </header>

      <div
        role="tablist"
        aria-label="Account sections"
        className="mt-8 flex flex-wrap gap-x-7 gap-y-3 border-b border-hairline"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                '-mb-px border-b pb-3.5 font-sans text-[12px] tracking-[0.04em] transition-colors',
                active
                  ? 'border-burgundy font-medium text-espresso'
                  : 'border-transparent text-stone hover:text-espresso',
              )}
            >
              {item.label}
              {item.count !== undefined && (
                <span className="ml-1.5 font-mono text-[10px] text-stone">{item.count}</span>
              )}
            </button>
          );
        })}
      </div>

      <div className="pt-10">
        {tab === 'orders' && (
          <div>
            {safeOrders.length === 0 ? (
              <div className="max-w-md py-6">
                <p className="font-serif text-[24px] font-normal text-espresso">
                  No orders yet.
                </p>
                <p className="mt-2 font-sans text-[13.5px] leading-[1.65] text-stone">
                  Once you complete checkout, your order reference, gift card note, and delivery
                  status appear here automatically.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <Button href="/shop" variant="primary">
                    Shop All
                  </Button>
                  <Button href="/track-order" variant="secondary">
                    Track an Order
                  </Button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-hairline border-y border-hairline">
                {safeOrders.map((order) => (
                  <div
                    key={order.orderReference}
                    className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div>
                      <p className="font-mono text-[12px] font-medium tracking-[0.08em] text-burgundy">
                        {order.orderReference}
                      </p>
                      <p className="mt-1 font-sans text-[13px] text-espresso">
                        {order.items.reduce((sum, i) => sum + i.quantity, 0)} items ·{' '}
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </p>
                      <p className="mt-0.5 font-sans text-[12px] text-stone">
                        Shipping to {order.shippingAddress.city}, {order.shippingAddress.country}
                      </p>
                    </div>
                    <div className="flex items-center gap-5">
                      <span className="font-sans text-[14px] font-medium tabular-nums text-espresso">
                        {formatPrice(order.totalUsd, order.currency)}
                      </span>
                      <Button
                        href={`/track-order?ref=${encodeURIComponent(order.orderReference)}`}
                        variant="secondary"
                        size="sm"
                      >
                        Track
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'saved' && (
          <div>
            {savedProducts.length === 0 ? (
              <div className="max-w-md py-6">
                <p className="font-serif text-[24px] font-normal text-espresso">
                  Nothing saved yet.
                </p>
                <p className="mt-2 font-sans text-[13.5px] leading-[1.65] text-stone">
                  Save products from any collection or product page to compare them later.
                </p>
                <Button href="/shop" variant="primary" className="mt-7">
                  Browse Formulas
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
                {savedProducts.map((product) => (
                  <article key={product.id} className="flex flex-col">
                    <Link
                      href={`/product/${product.handle}`}
                      className="relative aspect-[4/5] overflow-hidden bg-sand"
                    >
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText}
                        fill
                        sizes="(max-width: 767px) 46vw, 24vw"
                        className="object-cover"
                      />
                    </Link>
                    <h2 className="mt-3 font-serif text-[17px] leading-snug text-espresso">
                      <Link href={`/product/${product.handle}`} className="hover:text-burgundy">
                        {product.title}
                      </Link>
                    </h2>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <Price
                        amountUsd={product.variants[0]?.price.amount ?? 0}
                        className="text-[13px] font-medium text-espresso"
                      />
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.handle)}
                        className="font-sans text-[11px] text-stone underline underline-offset-4 hover:text-burgundy"
                      >
                        Remove
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleQuickAdd(product.handle)}
                      className="mt-3 h-10 w-full border border-hairline text-[11px] uppercase tracking-[0.14em] text-espresso transition-colors hover:border-espresso"
                    >
                      Add to Bag
                    </button>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'recent' && (
          <div>
            {recentProducts.length === 0 ? (
              <div className="max-w-md py-6">
                <p className="font-serif text-[24px] font-normal text-espresso">
                  No recently viewed items.
                </p>
                <p className="mt-2 font-sans text-[13.5px] leading-[1.65] text-stone">
                  Products you explore appear here so you can return to them quickly.
                </p>
                <Button href="/shop" variant="primary" className="mt-7">
                  Shop All
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 lg:grid-cols-4 lg:gap-x-7">
                {recentProducts.map((product) => (
                  <article key={product.id} className="flex flex-col">
                    <Link
                      href={`/product/${product.handle}`}
                      className="relative aspect-[4/5] overflow-hidden bg-sand"
                    >
                      <Image
                        src={product.featuredImage.url}
                        alt={product.featuredImage.altText}
                        fill
                        sizes="(max-width: 767px) 46vw, 24vw"
                        className="object-cover"
                      />
                    </Link>
                    <h2 className="mt-3 font-serif text-[17px] leading-snug text-espresso">
                      <Link href={`/product/${product.handle}`} className="hover:text-burgundy">
                        {product.title}
                      </Link>
                    </h2>
                    <Price
                      amountUsd={product.variants[0]?.price.amount ?? 0}
                      className="mt-1 text-[13px] font-medium text-espresso"
                    />
                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === 'preferences' && (
          <div className="max-w-lg space-y-8">
            <div className="border-b border-hairline pb-7">
              <p className="font-serif text-[22px] font-normal text-espresso">Display Currency</p>
              <p className="mt-1.5 font-sans text-[13px] text-stone">
                Prices, free shipping thresholds, and checkout totals update immediately.
              </p>
              <div className="mt-5 flex gap-3">
                {CURRENCIES.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setCurrency(code)}
                    className={cn(
                      'h-11 border px-5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors',
                      activeCurrency === code
                        ? 'border-burgundy bg-burgundy text-alabaster'
                        : 'border-hairline text-espresso hover:border-espresso',
                    )}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="font-serif text-[22px] font-normal text-espresso">
                Cookie Settings
              </p>
              <p className="mt-1.5 font-sans text-[13px] text-stone">
                Review or update analytics and personalization cookies saved on this browser.
              </p>
              <Button
                variant="secondary"
                className="mt-5"
                onClick={() => window.dispatchEvent(new CustomEvent('maison-alba:open-cookie-prefs'))}
              >
                Manage Cookie Preferences
              </Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
