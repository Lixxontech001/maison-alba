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
        <motion.div
          role="region"
          aria-label="Shop navigation menu"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EDITORIAL_EASE }}
          className="absolute inset-x-0 top-full z-40 hidden border-b border-hairline bg-alabaster lg:block"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-10">
            {/* Col 1-3: Shop by Category */}
            <div className="col-span-3 border-r border-hairline pr-6">
              <p
                className={cn(
                  'mb-5 font-sans text-[10px] font-medium uppercase tracking-[0.16em]',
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
                      className="font-serif text-[17px] font-medium leading-snug text-espresso transition-colors hover:text-burgundy"
                    >
                      {category.label}
                    </Link>
                    <ul className="mt-1 space-y-1">
                      {category.subcategories.map((sub) => (
                        <li key={sub.handle}>
                          <Link
                            href={`/shop?category=${category.handle}&subcategory=${sub.handle}`}
                            onClick={onClose}
                            className="font-sans text-[12px] text-stone transition-colors hover:text-espresso"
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

            {/* Col 4-6: Concerns + Routine */}
            <div className="col-span-3 border-r border-hairline pr-6">
              <p
                className={cn(
                  'mb-5 font-sans text-[10px] font-medium uppercase tracking-[0.16em]',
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
                      className="font-serif text-[18px] font-normal leading-snug text-espresso transition-colors hover:text-burgundy"
                    >
                      {concern.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-hairline pt-6">
                <p className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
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
                        <span className="font-serif text-[17px] font-normal text-espresso transition-colors group-hover:text-burgundy">
                          {routine.label}
                        </span>
                        <span className="font-sans text-[11px] text-stone">
                          {routine.timing}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Col 7-9: Curated Rituals & Maison */}
            <div className="col-span-3 border-r border-hairline pr-6">
              <p className="mb-5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                Curated Rituals &amp; Discovery
              </p>
              <ul className="space-y-4">
                {MEGA_MENU_CONFIG.curated.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="group flex flex-col"
                    >
                      <span className="font-serif text-[17px] font-normal text-espresso transition-colors group-hover:text-burgundy">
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

            {/* Col 10-12: Featured Editorial Product Card */}
            <div className="col-span-3">
              <p className="mb-5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                Featured Formulation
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
                    <span className="absolute left-3 top-3 bg-alabaster/95 px-2.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-sage">
                      {featuredProduct.metafields.clinicalBadge}
                    </span>
                  </div>
                  <div className="mt-3.5 space-y-1.5">
                    <h3 className="font-serif text-[19px] font-medium leading-snug text-espresso transition-colors group-hover:text-burgundy">
                      {featuredProduct.title}
                    </h3>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <Price
                        amountUsd={featuredProduct.variants[0].price.amount}
                        className="font-sans text-[13px] font-medium text-espresso"
                      />
                      <span className="inline-flex items-center gap-1.5 border-b border-espresso pb-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors group-hover:border-burgundy group-hover:text-burgundy">
                        View
                        <ArrowRight size={12} strokeWidth={1.25} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
