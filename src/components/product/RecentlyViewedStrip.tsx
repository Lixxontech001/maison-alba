'use client';

import { useEffect, useState } from 'react';
import { getProductsByHandles } from '@/data/catalog';
import { useRecentlyViewedStore } from '@/store/useRecentlyViewedStore';
import { ProductCard } from '@/components/shop/ProductCard';

export function RecentlyViewedStrip({ excludeHandle }: { excludeHandle: string }) {
  const [mounted, setMounted] = useState(false);
  const handles = useRecentlyViewedStore((state) => state.handles);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  const filteredHandles = handles.filter((h) => h !== excludeHandle).slice(0, 4);
  const products = getProductsByHandles(filteredHandles);

  if (products.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="recently-viewed-heading"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <h2
          id="recently-viewed-heading"
          className="font-serif text-[26px] font-normal text-espresso sm:text-[32px]"
        >
          Recently Viewed
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
