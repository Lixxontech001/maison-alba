import { Suspense } from 'react';
import { buildMetadata } from '@/lib/seo';
import { TrackOrderClient } from '@/components/account/TrackOrderClient';

export const metadata = buildMetadata({
  title: 'Track Your Order',
  description: 'Check dispatch and Express Air courier progress using your Maison Alba order reference.',
  path: '/track-order',
});

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[960px] px-5 py-20 font-sans text-[13px] text-stone">
          Loading order tracking...
        </div>
      }
    >
      <TrackOrderClient />
    </Suspense>
  );
}
