'use client';

import { useEffect, useRef, useState, type TouchEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ImageNode } from '@/types/shopify';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

export interface ProductGalleryProps {
  images: ImageNode[];
  productTitle: string;
}

const SWIPE_THRESHOLD_PX = 40;

export function ProductGallery({ images, productTitle }: ProductGalleryProps) {
  const [[activeIndex, direction], setSlide] = useState<[number, 1 | -1]>([0, 1]);
  const touchStartXRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setSlide([0, 1]);
  }, [productTitle]);

  const total = images.length;
  const activeImage = images[activeIndex] ?? images[0];

  if (!activeImage) {
    return null;
  }

  const selectIndex = (nextIndex: number) => {
    if (nextIndex === activeIndex) {
      return;
    }
    setSlide([nextIndex, nextIndex > activeIndex ? 1 : -1]);
  };

  const goPrev = () => {
    setSlide(([current]) => [current === 0 ? total - 1 : current - 1, -1]);
  };

  const goNext = () => {
    setSlide(([current]) => [current === total - 1 ? 0 : current + 1, 1]);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartXRef.current = null;

    if (startX === null || typeof endX !== 'number' || total <= 1) {
      return;
    }

    const deltaX = endX - startX;
    if (deltaX <= -SWIPE_THRESHOLD_PX) {
      goNext();
    } else if (deltaX >= SWIPE_THRESHOLD_PX) {
      goPrev();
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-col gap-4 lg:flex-row">
        {/* Desktop Vertical Thumbnail Strip */}
        {total > 1 && (
          <div
            className="hidden w-20 shrink-0 flex-col gap-3 lg:flex"
            role="tablist"
            aria-label="Product thumbnails"
          >
            {images.map((image, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={`${image.url}-thumb-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`View image ${index + 1} of ${total}`}
                  onClick={() => selectIndex(index)}
                  className={cn(
                    'relative aspect-[4/5] w-full overflow-hidden rounded-none border bg-sand transition-colors',
                    selected
                      ? 'border-espresso'
                      : 'border-hairline opacity-70 hover:border-stone hover:opacity-100',
                  )}
                >
                  <Image
                    src={image.url}
                    alt={image.altText}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Pure Unobstructed Touch-Swipeable 4:5 Main Stage */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-[4/5] w-full flex-1 overflow-hidden rounded-none bg-sand select-none"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${activeImage.url}-${activeIndex}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: direction * 28 }
              }
              animate={{ opacity: 1, x: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: direction * -28 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
              className="relative h-full w-full"
            >
              <Image
                src={activeImage.url}
                alt={activeImage.altText}
                fill
                priority
                draggable={false}
                sizes="(min-width: 1024px) 48vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>

          {/* Mobile Prev/Next Touch Controls */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous product image"
                className="absolute left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-none bg-alabaster/80 text-espresso transition-colors hover:bg-alabaster lg:hidden"
              >
                <ChevronLeft size={18} strokeWidth={1.25} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next product image"
                className="absolute right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-none bg-alabaster/80 text-espresso transition-colors hover:bg-alabaster lg:hidden"
              >
                <ChevronRight size={18} strokeWidth={1.25} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile Pagination Dots + Counter */}
      {total > 1 && (
        <div className="mt-3.5 flex items-center justify-between px-1 lg:hidden">
          <div
            className="flex items-center gap-2"
            role="tablist"
            aria-label="Product gallery pagination"
          >
            {images.map((image, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={`${image.url}-dot-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-label={`Select image ${index + 1} of ${total}`}
                  onClick={() => selectIndex(index)}
                  className="flex h-6 w-6 items-center justify-center"
                >
                  <span
                    className={cn(
                      'block h-[6px] w-[6px] rounded-full transition-colors',
                      selected ? 'bg-burgundy' : 'bg-hairline',
                    )}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] tabular-nums tracking-[0.12em] text-stone">
            {activeIndex + 1} / {total}
          </span>
        </div>
      )}
    </div>
  );
}
