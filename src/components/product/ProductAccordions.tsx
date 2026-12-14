'use client';

import { useEffect, useState } from 'react';
import type { Product } from '@/types/shopify';
import {
  FREE_SHIPPING_THRESHOLD_USD,
  SHIPPING_RATES_USD,
  formatPrice,
} from '@/lib/currency';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { Accordion, type AccordionItemData } from '@/components/ui/Accordion';

export interface ProductAccordionsProps {
  product: Product;
}

export function ProductAccordions({ product }: ProductAccordionsProps) {
  const [mounted, setMounted] = useState(false);
  const storeCurrency = useCurrencyStore((state) => state.currency);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeCurrency = mounted ? storeCurrency : 'USD';
  const thresholdFormatted = formatPrice(FREE_SHIPPING_THRESHOLD_USD, activeCurrency);
  const standardFormatted = formatPrice(SHIPPING_RATES_USD.standard, activeCurrency);
  const expressFormatted = formatPrice(SHIPPING_RATES_USD.express, activeCurrency);

  const items: AccordionItemData[] = [
    {
      id: 'actives',
      title: 'Key Clinical Actives',
      meta: `${product.metafields.keyActives.length} disclosed bio-active molecules`,
      content: (
        <ul className="divide-y divide-hairline">
          {product.metafields.keyActives.map((active) => (
            <li key={active.name} className="py-3.5 first:pt-1 last:pb-1">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-[17px] font-medium text-espresso">
                  {active.name}
                </span>
                <span className="shrink-0 font-sans text-[12px] font-medium tabular-nums text-burgundy">
                  {active.concentration}
                </span>
              </div>
              <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-sage">
                {active.origin}
              </p>
              <p className="mt-1.5 font-sans text-[13px] leading-[1.6] text-stone">
                {active.function}
              </p>
            </li>
          ))}
        </ul>
      ),
    },
    {
      id: 'inci',
      title: 'Full INCI Ingredient List',
      meta: `${product.metafields.inciList.length} disclosed ingredients`,
      content: (
        <div className="space-y-3">
          <p className="font-sans text-[12px] leading-[1.7] text-stone sm:text-[13px]">
            {product.metafields.inciList.join(', ')}.
          </p>
          <p className="border-t border-hairline pt-3 font-sans text-[11px] leading-[1.6] text-espresso">
            Free from synthetic fragrance, silicones, parabens, and drying alcohols.
          </p>
        </div>
      ),
    },
    {
      id: 'apply',
      title: 'How to Apply (AM / PM)',
      meta: `${product.metafields.applicationRitual.stepOrder} · ${product.metafields.applicationRitual.timing}`,
      content: (
        <div className="space-y-4">
          <p className="font-sans text-[13px] leading-[1.7] text-stone">
            {product.metafields.applicationRitual.instructions}
          </p>
          <dl className="grid grid-cols-1 gap-3 border-t border-hairline pt-4 sm:grid-cols-2">
            <div>
              <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-stone">
                Texture
              </dt>
              <dd className="mt-1 font-sans text-[12px] leading-[1.55] text-espresso">
                {product.metafields.textureProfile}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-stone">
                Scent
              </dt>
              <dd className="mt-1 font-sans text-[12px] leading-[1.55] text-espresso">
                {product.metafields.scentProfile}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-stone">
                Suited Skin Types
              </dt>
              <dd className="mt-1 font-sans text-[12px] leading-[1.55] text-espresso">
                {product.metafields.skinTypes.join(' · ')}
              </dd>
            </div>
          </dl>
        </div>
      ),
    },
    {
      id: 'clinical',
      title: 'Clinical Results',
      meta: 'Independent evaluation panel data',
      content: (
        <div className="space-y-4">
          <p className="font-serif text-[19px] leading-snug text-espresso">
            {product.metafields.clinicalHeadline}
          </p>
          <ul className="divide-y divide-hairline border-t border-hairline">
            {product.metafields.clinicalStats.map((stat) => (
              <li key={stat.claim} className="flex items-start gap-4 py-3.5 last:pb-1">
                <span className="w-16 shrink-0 font-serif text-[34px] font-normal leading-none tabular-nums text-burgundy">
                  {stat.percentage}%
                </span>
                <div>
                  <p className="font-sans text-[13px] leading-[1.55] text-espresso">
                    {stat.claim}
                  </p>
                  <p className="mt-1 font-sans text-[11px] text-stone">{stat.sampleSize}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & Complimentary Samples',
      meta: `Complimentary Express over ${thresholdFormatted}`,
      content: (
        <div className="space-y-3 font-sans text-[13px] leading-[1.65] text-stone">
          <p>
            Complimentary Express Air dispatch (1–2 business days) unlocks on orders above{' '}
            <span className="font-medium text-espresso">{thresholdFormatted}</span>, and
            first-time orders above threshold receive our complimentary seasonal Discovery
            Kit.
          </p>
          <p>
            Below that threshold, Standard Courier is{' '}
            <span className="font-medium text-espresso">{standardFormatted}</span> (3–5
            business days) and Express Air Dispatch is{' '}
            <span className="font-medium text-espresso">{expressFormatted}</span> (1–2
            business days).
          </p>
          <p>
            Climate-protected parcels ship daily across North America, Qatar, and the GCC.
          </p>
        </div>
      ),
    },
  ];

  return <Accordion items={items} defaultOpenId="actives" />;
}
