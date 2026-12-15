'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getProductByHandle } from '@/data/catalog';
import { MEGA_MENU_CONFIG } from '@/data/navigation';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/Reveal';
import { cn } from '@/lib/utils';

export interface MegaMenuProps {
  isOpen: boolean;
  focusSection: 'shop' | 'concerns';
  onClose: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export function MegaMenu({
  isOpen,
  focusSection,
  onClose,
  onMouseEnter,
  onMouseLeave,
}: MegaMenuProps) {
  const prefersReducedMotion = useReducedMotion();
  const featuredProduct = getProductByHandle(MEGA_MENU_CONFIG.featuredProductHandle);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dimmed Scrim Backdrop Preventing Content Collision */}
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-x-0 bottom-0 top-[72px] z-30 hidden cursor-default bg-espresso/25 lg:block"
          />

          {/* Full-Width Dropdown Panel */}
          <motion.div
            role="region"
            aria-label="Shop navigation menu"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            className="absolute inset-x-0 top-full z-40 hidden border-b border-hairline bg-alabaster lg:block"
          >
            <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-10">
              {/* Col 1–3: Category */}
              <div className="col-span-3 border-r border-hairline pr-6">
                <p
                  className={cn(
                    'mb-5 font-mono text-[10px] uppercase tracking-[0.14em]',
                    focusSection === 'shop' ? 'text-burgundy' : 'text-stone',
                  )}
                >
                  Shop by Category
                </p>
                <div className="space-y-4">
                  {MEGA_MENU_CONFIG.categories.map((category) => (
                    <div key={category.handle}>
                      <Link
                        href={`/collections/${category.handle}`}
                        onClick={onClose}
                        className="link-editorial font-serif text-[17px] font-normal leading-snug text-espresso transition-colors hover:text-burgundy"
                      >
                        {category.label}
                      </Link>
                      <ul className="mt-1.5 space-y-1">
                        {category.subcategories.map((sub) => (
                          <li key={sub.handle}>
                            <Link
                              href={`/shop?category=${category.handle}&subcategory=${sub.handle}`}
                              onClick={onClose}
                              className="link-editorial font-sans text-[12px] text-stone transition-colors hover:text-espresso"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Col 4–6: Concerns & Routine */}
              <div className="col-span-3 border-r border-hairline pr-6">
                <p
                  className={cn(
                    'mb-5 font-mono text-[10px] uppercase tracking-[0.14em]',
                    focusSection === 'concerns' ? 'text-burgundy' : 'text-stone',
                  )}
                >
                  Shop by Skin Concern
                </p>
                <ul className="space-y-3">
                  {MEGA_MENU_CONFIG.concerns.map((concern) => (
                    <li key={concern.handle}>
                      <Link
                        href={`/collections/${concern.handle}`}
                        onClick={onClose}
                        className="link-editorial font-serif text-[18px] font-normal leading-snug text-espresso transition-colors hover:text-burgundy"
                      >
                        {concern.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-hairline pt-6">
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                    Shop by Routine
                  </p>
                  <ul className="space-y-3">
                    {MEGA_MENU_CONFIG.routines.map((routine) => (
                      <li key={routine.handle}>
                        <Link
                          href={`/collections/${routine.handle}`}
                          onClick={onClose}
                          className="group flex flex-col"
                        >
                          <span className="link-editorial w-fit font-serif text-[17px] font-normal text-espresso transition-colors group-hover:text-burgundy">
                            {routine.label}
                          </span>
                          <span className="mt-0.5 font-sans text-[11px] text-stone">
                            {routine.timing}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Col 7–9: Quick Links */}
              <div className="col-span-3 border-r border-hairline pr-6">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                  Explore
                </p>
                <ul className="space-y-4">
                  {MEGA_MENU_CONFIG.curated.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="group flex flex-col"
                      >
                        <span className="link-editorial w-fit font-serif text-[17px] font-normal text-espresso transition-colors group-hover:text-burgundy">
                          {item.label}
                        </span>
                        {item.description && (
                          <span className="mt-0.5 font-sans text-[12px] text-stone">
                            {item.description}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Col 10–12: Featured Product */}
              <div className="col-span-3">
                <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                  Featured Formula
                </p>
                {featuredProduct && (
                  <Link
                    href={`/product/${featuredProduct.handle}`}
                    onClick={onClose}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                      <Image
                        src={featuredProduct.featuredImage.url}
                        alt={featuredProduct.featuredImage.altText}
                        fill
                        sizes="(min-width: 1024px) 22vw, 30vw"
                        className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="mt-3.5 space-y-1.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="truncate font-mono text-[10px] uppercase tracking-[0.1em] text-stone">
                          {featuredProduct.metafields.clinicalBadge}
                        </span>
                        <Price
                          amountUsd={featuredProduct.variants[0].price.amount}
                          className="shrink-0 font-sans text-[12px] font-medium text-espresso"
                        />
                      </div>
                      <h3 className="font-serif text-[18px] font-normal leading-snug text-espresso transition-colors group-hover:text-burgundy">
                        {featuredProduct.title}
                      </h3>
                      <span className="link-editorial inline-flex items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso group-hover:text-burgundy">
                        View Formula
                        <ArrowRight size={11} strokeWidth={1.25} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
