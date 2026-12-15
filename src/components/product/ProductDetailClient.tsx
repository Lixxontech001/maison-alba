'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Heart } from 'lucide-react';
import { ClinicalStatBar, EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import type { Product } from '@/types/shopify';
import type { DeliveryCadenceWeeks, PurchaseMode } from '@/types/commerce';
import { CATEGORY_LABELS } from '@/data/collections';
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { useRecentlyViewedStore } from '@/store/useRecentlyViewedStore';
import { useUIStore } from '@/store/useUIStore';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { RatingStars } from '@/components/ui/RatingStars';
import { ProductGallery } from './ProductGallery';
import { PurchaseModeToggle } from './PurchaseModeToggle';
import { ProductAccordions } from './ProductAccordions';
import { PairedRitualSection } from './PairedRitualSection';
import { ReviewsSection } from './ReviewsSection';
import { RecentlyViewedStrip } from './RecentlyViewedStrip';
import { StickyMobileATC } from './StickyMobileATC';
import { cn } from '@/lib/utils';

export interface ProductDetailClientProps {
  product: Product;
  pairedProducts: Product[];
}

export function ProductDetailClient({
  product,
  pairedProducts,
}: ProductDetailClientProps) {
  const [mounted, setMounted] = useState(false);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>('one-time');
  const [cadenceWeeks, setCadenceWeeks] = useState<DeliveryCadenceWeeks>(6);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const addedTimerRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const primaryCtaRef = useRef<HTMLDivElement>(null);

  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const savedHandles = useWishlistStore((state) => state.savedHandles);
  const toggleWishlist = useWishlistStore((state) => state.toggleWishlist);
  const recordView = useRecentlyViewedStore((state) => state.recordView);

  useEffect(() => {
    setMounted(true);
    recordView(product.handle);
    return () => {
      if (addedTimerRef.current !== null) {
        window.clearTimeout(addedTimerRef.current);
      }
    };
  }, [product.handle, recordView]);

  useEffect(() => {
    const element = primaryCtaRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) {
          return;
        }
        setStickyVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const activeVariant = product.variants[selectedVariantIndex] ?? product.variants[0];
  const isSaved = mounted && savedHandles.includes(product.handle);
  const discountPercent = product.metafields.autoReplenishDiscountPercent;
  const isSubscribeActive =
    product.metafields.autoReplenishEligible && purchaseMode === 'subscribe';

  const effectiveUnitPriceUsd = activeVariant
    ? isSubscribeActive
      ? Number((activeVariant.price.amount * (1 - discountPercent / 100)).toFixed(2))
      : activeVariant.price.amount
    : 0;

  const comparePriceUsd = isSubscribeActive
    ? activeVariant?.price.amount
    : activeVariant?.compareAtPrice?.amount;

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
      purchaseMode: product.metafields.autoReplenishEligible ? purchaseMode : 'one-time',
      deliveryCadenceWeeks: isSubscribeActive ? cadenceWeeks : undefined,
    });

    setJustAdded(true);
    if (addedTimerRef.current !== null) {
      window.clearTimeout(addedTimerRef.current);
    }
    addedTimerRef.current = window.setTimeout(() => {
      setJustAdded(false);
    }, 1500);

    openCart();
  };

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 pt-6 pb-14 sm:px-8 sm:pt-8 sm:pb-20 lg:px-12 lg:pb-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left 7 Columns: Sticky Gallery */}
          <div className="lg:col-span-7 lg:sticky lg:top-[100px] lg:self-start">
            <ProductGallery
              images={product.images}
              productTitle={product.title}
            />
          </div>

          {/* Right 5 Columns: Buy Box & Accordions */}
          <div className="lg:col-span-5">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="mb-5">
              <ol className="flex flex-wrap items-center gap-2 font-sans text-[10px] uppercase tracking-[0.15em] text-stone">
                <li>
                  <Link href="/" className="transition-colors hover:text-espresso">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/shop" className="transition-colors hover:text-espresso">
                    Shop
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href={`/collections/${product.categoryHandle}`}
                    className="transition-colors hover:text-espresso"
                  >
                    {CATEGORY_LABELS[product.categoryHandle]}
                  </Link>
                </li>
              </ol>
            </nav>

            {/* Title & Subtitle */}
            <h1 className="font-serif text-[28px] font-normal leading-[1.15] tracking-[-0.01em] text-espresso sm:text-[36px] lg:text-[40px]">
              {product.title}
            </h1>
            <p className="mt-2 font-sans text-[13px] text-stone sm:text-[14px]">
              {product.subtitle}
            </p>

            {/* Rating & Price Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
              <a href="#reviews" className="transition-opacity hover:opacity-75">
                <RatingStars
                  rating={product.ratingSummary.average}
                  count={product.ratingSummary.count}
                  size={13}
                />
              </a>
              <Price
                amountUsd={effectiveUnitPriceUsd}
                compareAtUsd={comparePriceUsd}
                className="font-sans text-[18px] font-medium text-espresso"
                compareClassName="text-[14px]"
              />
            </div>

            {/* Clinical Headline Callout + Animated Clinical Bar */}
            <div className="mt-5 space-y-3 border-l-2 border-burgundy bg-sand px-4 py-3.5">
              <p className="font-sans text-[12px] font-medium leading-[1.55] text-espresso">
                {product.metafields.clinicalHeadline}
              </p>
              {product.metafields.clinicalStats[0] && (
                <ClinicalStatBar
                  percentage={product.metafields.clinicalStats[0].percentage}
                  label={product.metafields.clinicalStats[0].claim}
                  theme="light"
                />
              )}
            </div>

            {/* Editorial Description */}
            <p className="mt-5 font-sans text-[14px] leading-[1.7] text-stone">
              {product.description}
            </p>

            {/* Variant Selector: Architectural Tabs with layoutId Top Accent */}
            {product.variants.length > 1 && (
              <div className="mt-6">
                <p className="mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-stone">
                  Select {product.variants[0]?.selectedOptions[0]?.name ?? 'Size'}
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {product.variants.map((variant, index) => {
                    const selected = index === selectedVariantIndex;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => setSelectedVariantIndex(index)}
                        aria-pressed={selected}
                        className={cn(
                          'relative flex min-h-[56px] flex-col items-start justify-center rounded-none border px-3.5 py-2.5 text-left transition-colors',
                          selected
                            ? 'border-espresso bg-sand text-espresso'
                            : 'border-hairline bg-transparent text-espresso hover:border-espresso/60',
                        )}
                      >
                        {selected && (
                          <motion.span
                            layoutId="pdp-variant-accent"
                            aria-hidden="true"
                            transition={{
                              duration: prefersReducedMotion ? 0 : 0.28,
                              ease: EDITORIAL_EASE,
                            }}
                            className="absolute inset-x-0 top-0 h-[2px] bg-burgundy"
                          />
                        )}
                        <span className="font-sans text-[12px] font-medium">
                          {variant.title}
                        </span>
                        <Price
                          amountUsd={variant.price.amount}
                          className="mt-0.5 font-mono text-[11px] text-stone"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Purchase Mode Toggle */}
            {activeVariant && (
              <div className="mt-6">
                <PurchaseModeToggle
                  unitPriceUsd={activeVariant.price.amount}
                  eligible={product.metafields.autoReplenishEligible}
                  discountPercent={discountPercent}
                  purchaseMode={purchaseMode}
                  cadenceWeeks={cadenceWeeks}
                  onChangeMode={setPurchaseMode}
                  onChangeCadence={setCadenceWeeks}
                />
              </div>
            )}

            {/* Primary ATC + 48x48 Wishlist Square */}
            <div ref={primaryCtaRef} className="mt-6 flex items-stretch gap-2.5">
              <Button
                variant="primary"
                fullWidth
                onClick={handleAddToBag}
                className="flex-1"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {justAdded ? (
                    <motion.span
                      key="added"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                      className="inline-flex items-center gap-1.5"
                    >
                      Added
                      <Check size={13} strokeWidth={1.5} aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
                    >
                      Add to Bag
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.handle)}
                aria-label={
                  isSaved
                    ? `Remove ${product.title} from saved rituals`
                    : `Save ${product.title} to saved rituals`
                }
                aria-pressed={isSaved}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-none border border-hairline bg-crisp text-espresso transition-colors hover:border-espresso hover:text-burgundy"
              >
                <Heart
                  size={17}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className={cn(isSaved && 'fill-burgundy text-burgundy')}
                />
              </button>
            </div>

            {/* Subtle In-Stock Sage Indicator */}
            <p className="mt-3.5 inline-flex items-center gap-2 font-sans text-[11px] text-sage">
              <span
                aria-hidden="true"
                className="h-[6px] w-[6px] rounded-[2px] bg-sage"
              />
              In Stock. Ships within 24 hours.
            </p>

            {/* 5 Structured Clinical Accordions */}
            <div className="mt-8">
              <ProductAccordions product={product} />
            </div>
          </div>
        </div>
      </section>

      <PairedRitualSection products={pairedProducts} />
      <ReviewsSection product={product} />
      <RecentlyViewedStrip excludeHandle={product.handle} />

      {activeVariant && (
        <StickyMobileATC
          visible={stickyVisible}
          productTitle={product.title}
          volumeShort={activeVariant.volumeShort}
          priceUsd={effectiveUnitPriceUsd}
          purchaseModeLabel={isSubscribeActive ? `Auto -${discountPercent}%` : undefined}
          onAddToBag={handleAddToBag}
        />
      )}
    </>
  );
}
