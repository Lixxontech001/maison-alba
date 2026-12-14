import type { Product } from '@/types/shopify';
import { ProductCard } from '@/components/shop/ProductCard';
import { Reveal } from '@/components/ui/Reveal';

export interface PairedRitualSectionProps {
  products: Product[];
}

export function PairedRitualSection({ products }: PairedRitualSectionProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="paired-ritual-heading"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <Reveal className="border-b border-hairline pb-5">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone sm:text-[11px]">
            Synergistic Layering
          </p>
          <h2
            id="paired-ritual-heading"
            className="mt-2 font-serif text-[28px] font-normal leading-[1.14] text-espresso sm:text-[38px]"
          >
            Pairs Well With
          </h2>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
