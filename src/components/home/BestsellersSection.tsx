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
          <div className="flex items-center justify-between gap-4 sm:justify-start">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              01–04 · Bestsellers
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone md:hidden">
              Swipe →
            </span>
          </div>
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

      {/* Mobile horizontal snap-scroll rail / Desktop 4-column grid */}
      <StaggerGrid className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mt-10 md:mx-0 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-x-8">
        {bestsellers.map((product) => (
          <StaggerItem
            key={product.id}
            className="h-full w-[76vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <ProductCard product={product} />
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
