'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';
import { MEGA_MENU_CONFIG } from '@/data/navigation';
import { useUIStore } from '@/store/useUIStore';
import { useWishlistStore } from '@/store/useWishlistStore';
import { Drawer } from '@/components/ui/Drawer';
import { AccordionItem } from '@/components/ui/Accordion';
import { CurrencySwitcher } from './CurrencySwitcher';

export function MobileNavDrawer() {
  const [mounted, setMounted] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>('categories');

  const mobileNavOpen = useUIStore((state) => state.mobileNavOpen);
  const setMobileNavOpen = useUIStore((state) => state.setMobileNavOpen);
  const openWishlist = useUIStore((state) => state.openWishlist);
  const savedHandles = useWishlistStore((state) => state.savedHandles);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => setMobileNavOpen(false);
  const wishlistCount = mounted ? savedHandles.length : 0;

  const toggleSection = (id: string) => {
    setOpenSection((current) => (current === id ? null : id));
  };

  return (
    <Drawer
      isOpen={mobileNavOpen}
      onClose={close}
      side="left"
      eyebrow="Navigation"
      title="MAISON ALBA"
      bodyClassName="py-3"
      footer={
        <div className="space-y-3">
          <button
            type="button"
            onClick={openWishlist}
            className="flex min-h-[44px] w-full items-center justify-between border border-hairline bg-crisp px-4 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:border-espresso"
          >
            <span className="inline-flex items-center gap-2.5">
              <Heart size={15} strokeWidth={1.25} aria-hidden="true" />
              Saved Rituals
            </span>
            <span className="tabular-nums text-stone">({wishlistCount})</span>
          </button>
          <CurrencySwitcher variant="inline" />
        </div>
      }
    >
      <nav aria-label="Mobile navigation">
        <div className="pb-2">
          <Link
            href="/shop"
            onClick={close}
            className="flex min-h-[48px] items-center font-serif text-[20px] font-normal text-espresso transition-colors hover:text-burgundy"
          >
            Shop All 20 Formulations
          </Link>
        </div>

        <AccordionItem
          id="mobile-categories"
          title="Shop by Category"
          isOpen={openSection === 'categories'}
          onToggle={() => toggleSection('categories')}
          contentClassName="space-y-5 pb-5"
        >
          {MEGA_MENU_CONFIG.categories.map((category) => (
            <div key={category.handle} className="space-y-2">
              <Link
                href={`/collections/${category.handle}`}
                onClick={close}
                className="block font-serif text-[18px] font-medium text-espresso transition-colors hover:text-burgundy"
              >
                {category.label}
              </Link>
              <ul className="space-y-1 pl-3 border-l border-hairline">
                {category.subcategories.map((sub) => (
                  <li key={sub.handle}>
                    <Link
                      href={`/shop?category=${category.handle}&subcategory=${sub.handle}`}
                      onClick={close}
                      className="flex min-h-[40px] items-center font-sans text-[13px] text-stone transition-colors hover:text-espresso"
                    >
                      {sub.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </AccordionItem>

        <AccordionItem
          id="mobile-concerns"
          title="Shop by Skin Concern"
          isOpen={openSection === 'concerns'}
          onToggle={() => toggleSection('concerns')}
          contentClassName="space-y-1 pb-4"
        >
          {MEGA_MENU_CONFIG.concerns.map((concern) => (
            <Link
              key={concern.handle}
              href={`/collections/${concern.handle}`}
              onClick={close}
              className="flex min-h-[44px] items-center font-serif text-[18px] text-espresso transition-colors hover:text-burgundy"
            >
              {concern.label}
            </Link>
          ))}
        </AccordionItem>

        <AccordionItem
          id="mobile-routines"
          title="Shop by Routine"
          isOpen={openSection === 'routines'}
          onToggle={() => toggleSection('routines')}
          contentClassName="space-y-1 pb-4"
        >
          {MEGA_MENU_CONFIG.routines.map((routine) => (
            <Link
              key={routine.handle}
              href={`/collections/${routine.handle}`}
              onClick={close}
              className="flex min-h-[44px] items-center justify-between font-serif text-[18px] text-espresso transition-colors hover:text-burgundy"
            >
              <span>{routine.label}</span>
              <span className="font-sans text-[10px] uppercase tracking-[0.14em] text-stone">
                {routine.timing}
              </span>
            </Link>
          ))}
        </AccordionItem>

        <div className="divide-y divide-hairline border-b border-hairline">
          <Link
            href="/collections/curated-sets-duos"
            onClick={close}
            className="flex min-h-[52px] items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            Sets &amp; Duos
          </Link>
          <Link
            href="/our-standard"
            onClick={close}
            className="flex min-h-[52px] items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            Our Standard
          </Link>
          <Link
            href="/ingredients"
            onClick={close}
            className="flex min-h-[52px] items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            Ingredient Glossary
          </Link>
          <Link
            href="/partners"
            onClick={close}
            className="flex min-h-[52px] items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            Partners
          </Link>
          <Link
            href="/faq"
            onClick={close}
            className="flex min-h-[52px] items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            FAQ &amp; Care
          </Link>
          <Link
            href="/contact"
            onClick={close}
            className="flex min-h-[52px] items-center font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-espresso transition-colors hover:text-burgundy"
          >
            Contact
          </Link>
        </div>
      </nav>
    </Drawer>
  );
}
