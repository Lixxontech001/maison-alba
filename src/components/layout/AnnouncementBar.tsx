'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ANNOUNCEMENT_SLIDES } from '@/data/navigation';
import { FREE_SHIPPING_THRESHOLD_USD, formatPrice } from '@/lib/currency';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { EDITORIAL_EASE } from '@/components/ui/Reveal';

const SLIDE_INTERVAL_MS = 5200;

export function AnnouncementBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const storeCurrency = useCurrencyStore((state) => state.currency);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isPaused || prefersReducedMotion) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % ANNOUNCEMENT_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const activeCurrency = mounted ? storeCurrency : 'USD';
  const thresholdLabel = formatPrice(FREE_SHIPPING_THRESHOLD_USD, activeCurrency);
  const currentSlide = ANNOUNCEMENT_SLIDES[activeIndex];

  const renderDesktopText = () => {
    if (currentSlide.includesShippingThreshold) {
      return `${currentSlide.text} ${thresholdLabel}`;
    }
    return currentSlide.text;
  };

  const renderMobileText = () => {
    if (currentSlide.id === 'shipping-threshold') {
      return `Free Express Shipping Over ${thresholdLabel}`;
    }
    if (currentSlide.id === 'welcome-offer') {
      return '15% Off + Free Mini — WELCOME15';
    }
    return 'Fast Delivery: Doha, GCC & North America';
  };

  return (
    <div
      className="relative z-50 flex h-8 w-full items-center justify-center overflow-hidden border-b border-burgundy-border/70 bg-burgundy px-4 text-champagne-sheen sm:h-9"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-label="Store announcements"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={currentSlide.id}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EDITORIAL_EASE }}
          className="flex min-w-0 items-center justify-center text-center"
        >
          {currentSlide.href ? (
            <Link
              href={currentSlide.href}
              className="truncate font-sans text-[10px] font-medium uppercase leading-none tracking-[0.15em] text-champagne-sheen transition-opacity hover:opacity-80 sm:text-[11px] sm:tracking-[0.17em]"
            >
              <span className="sm:hidden">{renderMobileText()}</span>
              <span className="hidden sm:inline">{renderDesktopText()}</span>
            </Link>
          ) : (
            <p className="truncate font-sans text-[10px] font-medium uppercase leading-none tracking-[0.15em] text-champagne-sheen sm:text-[11px] sm:tracking-[0.17em]">
              <span className="sm:hidden">{renderMobileText()}</span>
              <span className="hidden sm:inline">{renderDesktopText()}</span>
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
