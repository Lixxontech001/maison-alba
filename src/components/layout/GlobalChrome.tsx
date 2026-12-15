'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { MobileNavDrawer } from './MobileNavDrawer';
import { WishlistDrawer } from './WishlistDrawer';
import { Footer } from './Footer';
import { PredictiveSearchDrawer } from '@/components/search/PredictiveSearchDrawer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { PageTransition } from '@/components/ui/PageTransition';
import { NewsletterPopup } from '@/components/overlays/NewsletterPopup';
import { PromoOfferPopup } from '@/components/overlays/PromoOfferPopup';
import { CookieConsentBanner } from '@/components/overlays/CookieConsentBanner';
import { BackToTopButton } from '@/components/overlays/BackToTopButton';

export interface GlobalChromeProps {
  children: ReactNode;
}

export function GlobalChrome({ children }: GlobalChromeProps) {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:bg-burgundy focus:px-4 focus:py-2.5 focus:font-sans focus:text-[11px] focus:uppercase focus:tracking-[0.14em] focus:text-alabaster"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header />
      <PageTransition>{children}</PageTransition>
      <Footer />

      <MobileNavDrawer />
      <PredictiveSearchDrawer />
      <WishlistDrawer />
      <CartDrawer />

      <NewsletterPopup />
      <PromoOfferPopup />
      <CookieConsentBanner />
      <BackToTopButton />
    </MotionConfig>
  );
}
