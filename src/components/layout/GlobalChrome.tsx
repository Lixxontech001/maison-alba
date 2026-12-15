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
