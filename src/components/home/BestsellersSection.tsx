import { getBestsellers } from '@/data/catalog';
import { ProductCard } from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function BestsellersSection() {
  const bestsellers = getBestsellers(4);

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <Reveal className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone sm:text-[11px]">
            Curated Formulations
          </p>
          <h2
            id="bestsellers-heading"
            className="mt-2.5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-espresso sm:text-[40px] lg:text-[44px]"
          >
            Signature <em className="italic">Bestsellers</em>
          </h2>
        </div>

        <Button href="/shop" variant="editorial" className="self-start sm:self-auto">
          Shop All 20 Formulations
        </Button>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {bestsellers.map((product, index) => (
          <Reveal key={product.id} delay={index * 0.05} className="h-full">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
