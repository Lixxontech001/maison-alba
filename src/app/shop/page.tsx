import { Suspense } from 'react';
import { ShopClientView } from '@/components/shop/ShopClientView';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Shop All Formulations',
  description:
    'Explore all 20 clean clinical skincare and botanical hammam formulations. Filter by category, active treatment, skin concern, and AM/PM routine.',
  path: '/shop',
});

function ShopGridFallback() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
      <div className="flex gap-12">
        <div className="hidden h-96 w-[240px] shrink-0 bg-sand lg:block" />
        <div className="grid flex-1 grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <div className="aspect-[4/5] w-full bg-sand" />
              <div className="h-3 w-20 bg-sand" />
              <div className="h-5 w-4/5 bg-sand" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <>
      <section className="border-b border-hairline bg-sand/45">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12">
          <h1 className="font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[48px]">
            Shop All
          </h1>
          <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.65] text-stone">
            Twenty daily essentials: gentle cleansers, fresh Vitamin C, overnight retinal,
            barrier creams, and spa-worthy Moroccan hammam formulas.
          </p>
        </div>
      </section>

      <Suspense fallback={<ShopGridFallback />}>
        <ShopClientView />
      </Suspense>
    </>
  );
}
