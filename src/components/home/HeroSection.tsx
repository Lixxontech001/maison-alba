'use client';

import { useCallback, useEffect, useRef, useState, type TouchEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getProductByHandle } from '@/data/catalog';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

interface CampaignChapter {
  index: string;
  shortLabel: string;
  eyebrow: string;
  titleLines: [string, string];
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  desktopPositionClass: string;
  mobileImage: string;
  mobilePositionClass: string;
  alt: string;
  featuredHandle: string;
  featuredLabel: string;
}

const CHAPTER_DURATION_MS = 7000;
const SWIPE_THRESHOLD_PX = 40;

const CHAPTERS: CampaignChapter[] = [
  {
    index: '01',
    shortLabel: 'Precision',
    eyebrow: 'SIGNATURE FORMULATIONS',
    titleLines: ['Clinical Precision,', 'Elevated.'],
    subtitle:
      'High-potency dermatological actives balanced with cold-pressed botanicals.',
    ctaLabel: 'Explore the Collection',
    ctaHref: '/shop',
    desktopImage: '/images/hero-desktop.jpg',
    desktopPositionClass: 'object-[78%_50%]',
    mobileImage: '/images/hero-mobile.jpg',
    mobilePositionClass: 'object-bottom',
    alt: 'MAISON ALBA serum dropper, frosted ceramide jar, and essence bottle on warm travertine stone',
    featuredHandle: '20-vitamin-c-ferulic-radiance-concentrate',
    featuredLabel: '20% Vitamin C Concentrate',
  },
  {
    index: '02',
    shortLabel: 'Actives',
    eyebrow: 'DISCLOSED CONCENTRATIONS',
    titleLines: ['Pure Actives,', 'Calm Barriers.'],
    subtitle:
      '20% stabilized L-ascorbic acid and encapsulated retinaldehyde with zero synthetic fragrance.',
    ctaLabel: 'View Clinical Serums',
    ctaHref: '/collections/clinical-serums-actives',
    desktopImage: '/images/editorial-philosophy.jpg',
    desktopPositionClass: 'object-center',
    mobileImage: '/images/editorial-philosophy.jpg',
    mobilePositionClass: 'object-center',
    alt: 'Golden clinical serum suspended from a glass pipette above a beaker on warm travertine',
    featuredHandle: 'encapsulated-retinaldehyde-night-serum',
    featuredLabel: '0.1% Encapsulated Retinal',
  },
  {
    index: '03',
    shortLabel: 'Hammam',
    eyebrow: 'BODY & HAMMAM',
    titleLines: ['The Modern', 'Hammam Ritual.'],
    subtitle:
      'Cold-pressed Moroccan argan, Atlas cedarwood, and Damask rose mineral clays.',
    ctaLabel: 'Explore Body & Hammam',
    ctaHref: '/collections/body-hammam-rituals',
    desktopImage: '/images/editorial-partners.jpg',
    desktopPositionClass: 'object-[32%_50%]',
    mobileImage: '/images/editorial-partners.jpg',
    mobilePositionClass: 'object-[22%_50%]',
    alt: 'MAISON ALBA botanical body oils and hammam jars styled inside a sunlit travertine spa suite',
    featuredHandle: 'argan-neroli-dry-body-oil',
    featuredLabel: 'Argan & Neroli Dry Body Oil',
  },
];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const advance = useCallback(() => {
    setActiveIndex((current) => (current + 1) % CHAPTERS.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((current) => (current === 0 ? CHAPTERS.length - 1 : current - 1));
  }, []);

  // Preload secondary chapter photography so transitions are instantaneous
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const urls = Array.from(
      new Set(CHAPTERS.flatMap((c) => [c.desktopImage, c.mobileImage])),
    );
    urls.forEach((src) => {
      const img = new window.Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return;
    }
    const timer = window.setTimeout(advance, CHAPTER_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [activeIndex, isPaused, prefersReducedMotion, advance]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartXRef.current = null;
    if (startX === null || typeof endX !== 'number') {
      return;
    }
    const deltaX = endX - startX;
    if (deltaX <= -SWIPE_THRESHOLD_PX) {
      advance();
    } else if (deltaX >= SWIPE_THRESHOLD_PX) {
      goPrev();
    }
  };

  const activeChapter = CHAPTERS[activeIndex] ?? CHAPTERS[0];
  const featuredProduct = getProductByHandle(activeChapter.featuredHandle);
  const featuredPrice = featuredProduct?.variants[0]?.price.amount;

  return (
    <section
      aria-label="MAISON ALBA campaign showcase"
      className="w-full overflow-hidden border-b border-hairline bg-alabaster"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Mobile Editorial Magazine Hero (< lg) — Unobstructed Top Photo + Sculpted Ivory Panel */}
      <div className="flex min-h-[calc(100svh-88px)] flex-col bg-alabaster lg:hidden">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-[10/9] w-full overflow-hidden bg-sand select-none"
        >
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={`m-img-${activeChapter.index}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: prefersReducedMotion ? 0 : 0.75, ease: EDITORIAL_EASE },
                scale: { duration: prefersReducedMotion ? 0 : 7.5, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <Image
                src={activeChapter.mobileImage}
                alt={activeChapter.alt}
                fill
                priority={activeIndex === 0}
                decoding={activeIndex === 0 ? 'sync' : 'async'}
                draggable={false}
                sizes="100vw"
                className={cn('object-cover', activeChapter.mobilePositionClass)}
              />
            </motion.div>
          </AnimatePresence>

          {/* Sleek 3px Champagne Gold Chapter Progress Strip Along Bottom Edge */}
          <div
            className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 gap-[2px] bg-alabaster/30"
            role="tablist"
            aria-label="Campaign chapters"
          >
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <button
                  key={chapter.index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Chapter ${chapter.index}: ${chapter.shortLabel}`}
                  onClick={() => setActiveIndex(idx)}
                  className="relative h-[3px] w-full overflow-hidden bg-alabaster/45"
                >
                  {isActive && !isPaused && !prefersReducedMotion ? (
                    <motion.span
                      key={`m-bar-${activeIndex}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CHAPTER_DURATION_MS / 1000, ease: 'linear' }}
                      className="block h-full w-full origin-left bg-champagne"
                    />
                  ) : (
                    <span
                      className={cn(
                        'block h-full w-full origin-left bg-champagne transition-transform duration-300',
                        isActive || isPast ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Sculpted Warm Ivory Copy Block (Cross-Layered, Zero Blank Frame or Layout Jump) */}
        <div className="relative flex flex-1 flex-col justify-center px-5 pt-6 pb-8">
          <div className="relative">
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={`m-copy-${chapter.index}`}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={
                    isActive
                      ? { opacity: 1, y: 0, pointerEvents: 'auto' as const }
                      : {
                          opacity: 0,
                          y: prefersReducedMotion ? 0 : 8,
                          pointerEvents: 'none' as const,
                        }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.45,
                    ease: EDITORIAL_EASE,
                  }}
                  className={cn(
                    'w-full',
                    isActive ? 'relative z-10' : 'absolute inset-x-0 top-0 z-0',
                  )}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
                      <span aria-hidden="true" className="block h-[1px] w-5 bg-champagne" />
                      {chapter.eyebrow}
                    </p>
                    <span className="font-mono text-[10px] tabular-nums tracking-[0.12em] text-stone">
                      {chapter.index} / 03
                    </span>
                  </div>

                  {isActive ? (
                    <h1 className="mt-3 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.025em] text-espresso">
                      {chapter.titleLines[0]}{' '}
                      <em className="italic">{chapter.titleLines[1]}</em>
                    </h1>
                  ) : (
                    <p className="mt-3 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.025em] text-espresso">
                      {chapter.titleLines[0]}{' '}
                      <em className="italic">{chapter.titleLines[1]}</em>
                    </p>
                  )}

                  <p className="mt-2.5 line-clamp-2 font-sans text-[13.5px] leading-[1.58] text-stone">
                    {chapter.subtitle}
                  </p>

                  <div className="mt-6 flex flex-col items-start gap-4">
                    <Button
                      href={chapter.ctaHref}
                      variant="primary"
                      fullWidth
                      tabIndex={isActive ? 0 : -1}
                    >
                      {chapter.ctaLabel}
                    </Button>
                    <Button
                      href="/our-standard"
                      variant="editorial"
                      tabIndex={isActive ? 0 : -1}
                    >
                      Our Standard
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Architectural 5/7 Split Campaign Hero (lg+) */}
      <div className="hidden min-h-[640px] max-h-[820px] grid-cols-12 bg-alabaster lg:grid lg:h-[calc(100svh-108px)]">
        {/* Left 5 Columns: Editorial Stage */}
        <div className="col-span-5 flex flex-col justify-between bg-alabaster px-10 py-10 xl:px-16 xl:py-12">
          {/* Top: Champagne Hairline + Counter + Prev/Next Controls */}
          <div className="flex items-center justify-between gap-4 border-b border-hairline pb-4">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="block h-[1px] w-6 bg-champagne" />
              <span className="font-mono text-[11px] tabular-nums tracking-[0.14em] text-champagne">
                {activeChapter.index} / 03
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-4" role="tablist" aria-label="Campaign chapters">
                {CHAPTERS.map((chapter, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={chapter.index}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-[0.14em] transition-colors',
                        isActive ? 'text-burgundy' : 'text-stone hover:text-espresso',
                      )}
                    >
                      {chapter.shortLabel}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 border-l border-hairline pl-3">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous campaign chapter"
                  className="flex h-7 w-7 items-center justify-center text-stone transition-colors hover:text-burgundy"
                >
                  <ArrowLeft size={13} strokeWidth={1.25} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={advance}
                  aria-label="Next campaign chapter"
                  className="flex h-7 w-7 items-center justify-center text-stone transition-colors hover:text-burgundy"
                >
                  <ArrowRight size={13} strokeWidth={1.25} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Center: Cross-Layered Typography Stage (Zero Blank Frames) */}
          <div className="relative flex flex-1 items-center py-8">
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={`d-copy-${chapter.index}`}
                  aria-hidden={!isActive}
                  initial={false}
                  animate={
                    isActive
                      ? { opacity: 1, y: 0, pointerEvents: 'auto' as const }
                      : {
                          opacity: 0,
                          y: prefersReducedMotion ? 0 : 10,
                          pointerEvents: 'none' as const,
                        }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.5,
                    ease: EDITORIAL_EASE,
                  }}
                  className={cn(
                    'w-full',
                    isActive ? 'relative z-10' : 'absolute inset-x-0 z-0',
                  )}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-champagne">
                    {chapter.eyebrow}
                  </p>

                  {isActive ? (
                    <h1 className="mt-4 font-serif text-[48px] font-normal leading-[1.04] tracking-[-0.025em] text-espresso xl:text-[62px]">
                      <span className="block">{chapter.titleLines[0]}</span>
                      <em className="block italic">{chapter.titleLines[1]}</em>
                    </h1>
                  ) : (
                    <p className="mt-4 font-serif text-[48px] font-normal leading-[1.04] tracking-[-0.025em] text-espresso xl:text-[62px]">
                      <span className="block">{chapter.titleLines[0]}</span>
                      <em className="block italic">{chapter.titleLines[1]}</em>
                    </p>
                  )}

                  <p className="mt-5 max-w-md font-sans text-[14px] leading-[1.68] text-stone xl:text-[15px]">
                    {chapter.subtitle}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-7">
                    <Button
                      href={chapter.ctaHref}
                      variant="primary"
                      tabIndex={isActive ? 0 : -1}
                    >
                      {chapter.ctaLabel}
                    </Button>
                    <Button
                      href="/our-standard"
                      variant="editorial"
                      tabIndex={isActive ? 0 : -1}
                    >
                      Our Standard
                    </Button>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Bottom: Animated 3-Track Champagne Gold Chapter Progress Strip */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            {CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              const isPast = idx < activeIndex;
              return (
                <button
                  key={chapter.index}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View chapter ${chapter.index}: ${chapter.shortLabel}`}
                  className="group flex flex-col gap-2 text-left"
                >
                  <span className="relative h-[2px] w-full overflow-hidden bg-hairline">
                    {isActive && !isPaused && !prefersReducedMotion ? (
                      <motion.span
                        key={`d-bar-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: CHAPTER_DURATION_MS / 1000, ease: 'linear' }}
                        className="block h-full w-full origin-left bg-champagne"
                      />
                    ) : (
                      <span
                        className={cn(
                          'block h-full w-full origin-left bg-champagne transition-transform duration-300',
                          isActive || isPast ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50',
                        )}
                      />
                    )}
                  </span>
                  <span
                    className={cn(
                      'font-mono text-[10px] uppercase tracking-[0.12em] transition-colors',
                      isActive ? 'text-espresso' : 'text-stone group-hover:text-espresso',
                    )}
                  >
                    {chapter.index} · {chapter.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 7 Columns: Unobstructed Edge-to-Edge Ken Burns Stage + Campaign Pin */}
        <div className="relative col-span-7 overflow-hidden bg-sand">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={`d-img-${activeChapter.index}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.07 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: prefersReducedMotion ? 0 : 0.85, ease: EDITORIAL_EASE },
                scale: { duration: prefersReducedMotion ? 0 : 7.5, ease: 'easeOut' },
              }}
              className="absolute inset-0"
            >
              <Image
                src={activeChapter.desktopImage}
                alt={activeChapter.alt}
                fill
                priority={activeIndex === 0}
                decoding={activeIndex === 0 ? 'sync' : 'async'}
                sizes="58vw"
                className={cn('object-cover', activeChapter.desktopPositionClass)}
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle Corner Architectural Champagne Brackets */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-6 z-10 h-5 w-5 border-l border-t border-champagne/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-6 top-6 z-10 h-5 w-5 border-r border-t border-champagne/70"
          />

          {/* Quiet Quick-View Campaign Pin */}
          {featuredProduct && typeof featuredPrice === 'number' && (
            <Link
              href={`/product/${featuredProduct.handle}`}
              className="group absolute bottom-7 right-7 z-10 flex items-center gap-5 border border-hairline bg-alabaster px-5 py-3.5 transition-colors hover:border-champagne"
            >
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-champagne">
                  Featured Formula
                </p>
                <p className="mt-0.5 font-serif text-[16px] font-normal leading-tight text-espresso transition-colors group-hover:text-burgundy">
                  {activeChapter.featuredLabel}
                </p>
              </div>
              <div className="flex items-center gap-2 border-l border-hairline pl-4">
                <Price
                  amountUsd={featuredPrice}
                  className="font-mono text-[12px] font-medium text-espresso"
                />
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="text-stone transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-burgundy"
                />
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
