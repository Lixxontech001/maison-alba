'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { getProductsByHandles } from '@/data/catalog';
import { useCartStore } from '@/store/useCartStore';
import { useUIStore } from '@/store/useUIStore';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { cn } from '@/lib/utils';

type SkinType = 'dry' | 'balanced' | 'combination' | 'sensitive';
type SkinGoal = 'glow' | 'barrier' | 'firming' | 'texture';
type Climate = 'warm-dry' | 'humid' | 'cold';

const SKIN_TYPES: Array<{ id: SkinType; label: string; note: string }> = [
  { id: 'dry', label: 'Dry or Tight', note: 'Often feels parched after cleansing.' },
  { id: 'balanced', label: 'Balanced', note: 'Comfortable most of the day.' },
  { id: 'combination', label: 'Combination', note: 'Oily center, normal or dry cheeks.' },
  { id: 'sensitive', label: 'Sensitive', note: 'Reacts quickly to fragrance or acids.' },
];

const GOALS: Array<{ id: SkinGoal; label: string; note: string }> = [
  { id: 'glow', label: 'Brightness & Tone', note: 'Fade dullness and uneven marks.' },
  { id: 'barrier', label: 'Calm & Repair', note: 'Soothe redness and strengthen moisture.' },
  { id: 'firming', label: 'Smoothing & Firming', note: 'Soften fine lines and boost bounce.' },
  { id: 'texture', label: 'Clarity & Texture', note: 'Refine pores and uneven surface.' },
];

const CLIMATES: Array<{ id: Climate; label: string; note: string }> = [
  { id: 'warm-dry', label: 'Warm & Air-Conditioned', note: 'Doha, Dubai, desert sun & AC.' },
  { id: 'humid', label: 'Coastal & Humid', note: 'High moisture, lighter layers needed.' },
  { id: 'cold', label: 'Cold & Dry Winters', note: 'Toronto, Montreal, New York winters.' },
];

function recommendHandles(skin: SkinType, goal: SkinGoal, climate: Climate): [string, string, string] {
  const cleanser =
    skin === 'dry' || skin === 'sensitive'
      ? 'silk-amino-barrier-wash'
      : 'micro-enzyme-purifying-gel-cleanser';

  const serum =
    goal === 'glow'
      ? '20-vitamin-c-ferulic-radiance-concentrate'
      : goal === 'barrier'
        ? 'panthenol-triple-hyaluronic-serum'
        : goal === 'firming'
          ? 'multi-peptide-copper-firming-serum'
          : 'tranexamic-niacinamide-tone-corrector';

  const moisturizer =
    climate === 'cold' || skin === 'dry'
      ? 'cellular-lipid-night-recovery-balm'
      : climate === 'humid'
        ? 'sheer-mineral-defense-fluid-spf40'
        : 'bio-identical-ceramide-daily-emulsion';

  return [cleanser, serum, moisturizer];
}

export function RoutineFinderClient() {
  const [skin, setSkin] = useState<SkinType | null>(null);
  const [goal, setGoal] = useState<SkinGoal | null>(null);
  const [climate, setClimate] = useState<Climate | null>(null);

  const addItem = useCartStore((state) => state.addItem);
  const setCartOpen = useUIStore((state) => state.setCartOpen);

  const complete = skin !== null && goal !== null && climate !== null;
  const recommended = complete ? getProductsByHandles(recommendHandles(skin, goal, climate)) : [];
  const totalUsd = recommended.reduce((sum, p) => sum + (p.variants[0]?.price.amount ?? 0), 0);

  const handleAddAll = () => {
    for (const product of recommended) {
      const variant = product.variants[0];
      if (!variant) continue;
      addItem({
        productId: product.id,
        productHandle: product.handle,
        variantId: variant.id,
        sku: variant.sku,
        title: product.title,
        subtitle: product.subtitle,
        variantLabel: variant.title,
        unitPriceUsd: variant.price.amount,
        quantity: 1,
        image: product.featuredImage,
        purchaseMode: 'one-time',
      });
    }
    setCartOpen(true);
  };

  const reset = () => {
    setSkin(null);
    setGoal(null);
    setClimate(null);
  };

  return (
    <section className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <header className="border-b border-hairline pb-8">
        <h1 className="font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[48px]">
          Routine Finder
        </h1>
        <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.65] text-stone">
          Answer three quick questions and we will pair a simple three-step cleanser, treatment,
          and barrier layer suited to your skin and climate.
        </p>
      </header>

      <div className="mt-10 space-y-12">
        <fieldset>
          <legend className="font-serif text-[22px] font-normal text-espresso">
            1. How does your skin usually feel?
          </legend>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SKIN_TYPES.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setSkin(option.id)}
                className={cn(
                  'border p-5 text-left transition-colors',
                  skin === option.id
                    ? 'border-burgundy bg-burgundy-tint'
                    : 'border-hairline bg-crisp hover:border-espresso/50',
                )}
              >
                <p className="font-sans text-[13.5px] font-medium text-espresso">{option.label}</p>
                <p className="mt-1 font-sans text-[12px] leading-[1.5] text-stone">{option.note}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-[22px] font-normal text-espresso">
            2. What matters most right now?
          </legend>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {GOALS.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setGoal(option.id)}
                className={cn(
                  'border p-5 text-left transition-colors',
                  goal === option.id
                    ? 'border-burgundy bg-burgundy-tint'
                    : 'border-hairline bg-crisp hover:border-espresso/50',
                )}
              >
                <p className="font-sans text-[13.5px] font-medium text-espresso">{option.label}</p>
                <p className="mt-1 font-sans text-[12px] leading-[1.5] text-stone">{option.note}</p>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-serif text-[22px] font-normal text-espresso">
            3. Where do you live or travel most?
          </legend>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {CLIMATES.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setClimate(option.id)}
                className={cn(
                  'border p-5 text-left transition-colors',
                  climate === option.id
                    ? 'border-burgundy bg-burgundy-tint'
                    : 'border-hairline bg-crisp hover:border-espresso/50',
                )}
              >
                <p className="font-sans text-[13.5px] font-medium text-espresso">{option.label}</p>
                <p className="mt-1 font-sans text-[12px] leading-[1.5] text-stone">{option.note}</p>
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      {complete && recommended.length > 0 && (
        <div className="mt-14 border-t border-hairline pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-[30px] font-normal text-espresso">
                Your three-step routine
              </h2>
              <p className="mt-1.5 font-sans text-[13.5px] text-stone">
                Apply in order from thinnest to richest. Full sizes ship with two mini samples.
              </p>
            </div>
            <button
              type="button"
              onClick={reset}
              className="self-start font-sans text-[12px] text-stone underline underline-offset-4 hover:text-burgundy sm:self-auto"
            >
              Start over
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {recommended.map((product, idx) => (
              <article key={product.id} className="flex flex-col">
                <Link
                  href={`/product/${product.handle}`}
                  className="relative aspect-[4/5] overflow-hidden bg-sand"
                >
                  <Image
                    src={product.featuredImage.url}
                    alt={product.featuredImage.altText}
                    fill
                    sizes="(max-width: 639px) 100vw, 33vw"
                    className="object-cover"
                  />
                </Link>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                  Step {idx + 1} · {idx === 0 ? 'Cleanse' : idx === 1 ? 'Treat' : 'Seal'}
                </p>
                <h3 className="mt-1 font-serif text-[20px] font-normal leading-snug text-espresso">
                  <Link href={`/product/${product.handle}`} className="hover:text-burgundy">
                    {product.title}
                  </Link>
                </h3>
                <p className="mt-1 font-sans text-[12.5px] text-stone">{product.subtitle}</p>
                <Price
                  amountUsd={product.variants[0]?.price.amount ?? 0}
                  className="mt-2 text-[13.5px] font-medium text-espresso"
                />
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center">
            <p className="font-sans text-[14px] text-espresso">
              Complete three-step total:{' '}
              <Price amountUsd={totalUsd} className="font-medium" />
            </p>
            <Button variant="primary" onClick={handleAddAll}>
              Add Full Routine to Bag
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
