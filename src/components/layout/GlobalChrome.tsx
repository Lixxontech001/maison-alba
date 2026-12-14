'use client';

import type { ReactNode } from 'react';
import { AnnouncementBar } from './AnnouncementBar';
import { Header } from './Header';
import { MobileNavDrawer } from './MobileNavDrawer';
import { WishlistDrawer } from './WishlistDrawer';
import { Footer } from './Footer';
import { PredictiveSearchDrawer } from '@/components/search/PredictiveSearchDrawer';
import { CartDrawer } from '@/components/cart/CartDrawer';

export interface GlobalChromeProps {
  children: ReactNode;
}

export function GlobalChrome({ children }: GlobalChromeProps) {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="min-h-[60vh]">{children}</main>
      <Footer />

      <MobileNavDrawer />
      <PredictiveSearchDrawer />
      <WishlistDrawer />
      <CartDrawer />
    </>
  );
}
