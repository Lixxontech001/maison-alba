import { getBestsellers } from '@/data/catalog';
import { ProductCard } from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/Button';
import { MaskReveal, StaggerGrid, StaggerItem } from '@/components/ui/MotionPrimitives';

export function BestsellersSection() {
  const bestsellers = getBestsellers(4);

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
            01–04 · Bestsellers
          </p>
          <h2
            id="bestsellers-heading"
            className="mt-2 font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[42px]"
          >
            <MaskReveal
              lines={[
                <>
                  Most Requested <em className="italic">Formulas</em>
                </>,
              ]}
            />
          </h2>
        </div>

        <Button href="/shop" variant="editorial" className="self-start sm:self-auto">
          Shop All 20
        </Button>
      </div>

      {/* Balanced 2-Column Mobile Grid / 4-Column Desktop Grid */}
      <StaggerGrid className="mt-8 grid grid-cols-2 gap-x-3.5 gap-y-9 sm:mt-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
        {bestsellers.map((product) => (
          <StaggerItem key={product.id} className="h-full">
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
