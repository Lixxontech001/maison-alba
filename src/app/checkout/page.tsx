import type { Metadata } from 'next';
import { CheckoutClient } from '@/components/checkout/CheckoutClient';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = {
  ...buildMetadata({
    title: 'Checkout',
    description:
      'Complete your MAISON ALBA order with multi-currency pricing, promo codes, and Express Air shipping.',
    path: '/checkout',
  }),
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return <CheckoutClient />;
}
