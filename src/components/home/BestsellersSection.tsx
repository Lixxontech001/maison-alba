import { getBestsellers } from '@/data/catalog';
import { ProductCard } from '@/components/shop/ProductCard';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function BestsellersSection() {
  const bestsellers = getBestsellers(4);

  return (
    <section
      aria-labelledby="bestsellers-heading"
      className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-22 lg:px-12 lg:py-28"
    >
      <Reveal className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-stone">
            Index 01–04 · Most Requested
          </p>
          <h2
            id="bestsellers-heading"
            className="mt-2 font-serif text-[32px] font-normal leading-[1.1] tracking-[-0.02em] text-espresso sm:text-[42px]"
          >
            Signature <em className="italic">Formulations</em>
          </h2>
        </div>

        <Button href="/shop" variant="editorial" className="self-start sm:self-auto">
          View All 20 Formulations
        </Button>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:mt-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
        {bestsellers.map((product, index) => (
          <Reveal key={product.id} delay={index * 0.05} className="h-full">
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
