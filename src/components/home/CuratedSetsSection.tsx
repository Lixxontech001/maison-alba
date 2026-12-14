'use client';

import Image from 'next/image';
import Link from 'next/link';
import { getProductsByHandles } from '@/data/catalog';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { Reveal } from '@/components/ui/Reveal';
import type { Product } from '@/types/shopify';

const SET_HANDLES = [
  'clinical-discovery-edit',
  'complete-cellular-renewal-regimen',
  'maison-hammam-sanctuary-coffret',
] as const;

const SET_MEDIA_AND_CONTENTS: Record<
  string,
  { primary: string; secondary: string; alt: string; contents: string[] }
> = {
  'clinical-discovery-edit': {
    primary: '/images/prod-ritual-set.jpg',
    secondary: '/images/editorial-philosophy.jpg',
    alt: 'Burgundy linen coffret presenting The Clinical Discovery Edit',
    contents: [
      'Micro-Enzyme Cleanser 30ml',
      '20% L-Ascorbic + Ferulic 10ml',
      'Ceramide Emulsion 15ml & Night Balm 15ml',
    ],
  },
  'complete-cellular-renewal-regimen': {
    primary: '/images/prod-serum-dropper.jpg',
    secondary: '/images/prod-ritual-set.jpg',
    alt: '20% Vitamin C amber dropper from The Complete Cellular Renewal Regimen',
    contents: [
      '20% L-Ascorbic + Ferulic 30ml',
      '0.1% Encapsulated Retinal 30ml',
      'Bio-Identical Ceramide Emulsion 50ml',
    ],
  },
  'maison-hammam-sanctuary-coffret': {
    primary: '/images/prod-hammam-jar.jpg',
    secondary: '/images/editorial-partners.jpg',
    alt: 'Stone-capped apothecary vessel from The Maison Hammam Sanctuary Coffret',
    contents: [
      'Atlas Cedar Black Soap 200ml',
      'Rhassoul & Damask Rose Clay 150ml',
      'Argan Neroli Oil 100ml & Kessa Linen',
    ],
  },
};

export function CuratedSetsSection() {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useUIStore((state) => state.openCart);
  const sets = getProductsByHandles(SET_HANDLES);

  const handleAddSet = (product: Product) => {
    const defaultVariant = product.variants[0];
    if (!defaultVariant) {
      return;
    }

    addItem({
      productId: product.id,
      productHandle: product.handle,
      variantId: defaultVariant.id,
      sku: defaultVariant.sku,
      title: product.title,
      subtitle: product.subtitle,
      variantLabel: defaultVariant.title,
      unitPriceUsd: defaultVariant.price.amount,
      quantity: 1,
      image: defaultVariant.image ?? product.featuredImage,
      purchaseMode: 'one-time',
    });

    openCart();
  };

  return (
    <section
      aria-labelledby="sets-heading"
      className="bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <Reveal className="flex flex-col gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy sm:text-[11px]">
              Curated Sets &amp; Duos
            </p>
            <h2
              id="sets-heading"
              className="mt-2.5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-espresso sm:text-[40px] lg:text-[44px]"
            >
              Synergistic <em className="italic">Regimens</em>
            </h2>
          </div>

          <Button
            href="/collections/curated-sets-duos"
            variant="editorial"
            className="self-start sm:self-auto"
          >
            View All Sets
          </Button>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {sets.map((product, index) => {
            const defaultVariant = product.variants[0];
            if (!defaultVariant) {
              return null;
            }
            const meta = SET_MEDIA_AND_CONTENTS[product.handle];
            const savingsUsd =
              product.metafields.bundleSavingsUsd ??
              (defaultVariant.compareAtPrice
                ? defaultVariant.compareAtPrice.amount - defaultVariant.price.amount
                : 0);

            return (
              <Reveal key={product.id} delay={index * 0.06} className="h-full">
                <article className="group flex h-full flex-col border border-hairline bg-crisp">
                  <Link
                    href={`/product/${product.handle}`}
                    className="relative block aspect-[4/5] w-full overflow-hidden bg-sand"
                  >
                    <Image
                      src={meta?.primary ?? product.featuredImage.url}
                      alt={meta?.alt ?? product.featuredImage.altText}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    />
                    <Image
                      src={meta?.secondary ?? product.hoverImage.url}
                      alt={product.hoverImage.altText}
                      fill
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="object-cover opacity-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
                    />
                    {savingsUsd > 0 && (
                      <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1 bg-burgundy px-2.5 py-1 font-sans text-[10px] font-medium uppercase leading-none tracking-[0.14em] text-alabaster">
                        <span>Save</span>
                        <Price amountUsd={savingsUsd} />
                      </span>
                    )}
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                      {defaultVariant.title}
                    </p>
                    <h3 className="mt-2 font-serif text-[22px] font-medium leading-[1.2] text-espresso">
                      <Link
                        href={`/product/${product.handle}`}
                        className="transition-colors hover:text-burgundy"
                      >
                        {product.title}
                      </Link>
                    </h3>

                    {meta?.contents && (
                      <div className="mt-4 border-t border-hairline pt-4">
                        <p className="mb-2 font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-sage">
                          What&apos;s Inside
                        </p>
                        <ul className="space-y-1 font-sans text-[12px] leading-[1.5] text-stone">
                          {meta.contents.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="mt-auto pt-6">
                      <div className="mb-4 flex items-center justify-between border-t border-hairline pt-4">
                        <span className="font-sans text-[10px] uppercase tracking-[0.15em] text-stone">
                          Set Price
                        </span>
                        <Price
                          amountUsd={defaultVariant.price.amount}
                          compareAtUsd={defaultVariant.compareAtPrice?.amount}
                          className="font-sans text-[15px] font-medium text-espresso"
                          compareClassName="text-[12px]"
                        />
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <Button
                          variant="primary"
                          fullWidth
                          onClick={() => handleAddSet(product)}
                        >
                          Add Set to Bag
                        </Button>
                        <Button
                          href={`/product/${product.handle}`}
                          variant="editorial"
                          className="mt-1 self-center"
                        >
                          Explore Regimen
                        </Button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
