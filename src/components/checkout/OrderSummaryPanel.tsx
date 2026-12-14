'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { ChevronDown, ShoppingBag, X } from 'lucide-react';
import type { AppliedPromo, CartItem } from '@/types/commerce';
import type { CartSummary } from '@/store/useCartStore';
import type { PromoValidationResult } from '@/lib/promo';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { cn } from '@/lib/utils';

export interface OrderSummaryPanelProps {
  items: readonly CartItem[];
  appliedPromo: AppliedPromo | null;
  summary: CartSummary;
  onApplyPromo: (rawCode: string) => PromoValidationResult;
  onClearPromo: () => void;
}

export function OrderSummaryPanel({
  items,
  appliedPromo,
  summary,
  onApplyPromo,
  onClearPromo,
}: OrderSummaryPanelProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  const handlePromoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = onApplyPromo(promoInput);
    if (result.valid) {
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError(result.error);
    }
  };

  const summaryBody = (
    <div className="space-y-6">
      {/* Itemized Cart List */}
      <ul className="divide-y divide-hairline">
        {items.map((item) => {
          const isSubscribed = item.purchaseMode === 'subscribe';
          const baseLineUsd = item.unitPriceUsd * item.quantity;
          const netLineUsd = isSubscribed
            ? Number((baseLineUsd * (1 - item.subscriptionDiscountPercent / 100)).toFixed(2))
            : baseLineUsd;

          return (
            <li key={item.lineId} className="flex items-start gap-4 py-4 first:pt-0">
              <div className="relative aspect-[4/5] w-16 shrink-0 bg-alabaster">
                <Image
                  src={item.image.url}
                  alt={item.image.altText}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-[2px] bg-espresso px-1 font-sans text-[10px] font-medium tabular-nums text-alabaster">
                  {item.quantity}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 font-serif text-[16px] font-medium leading-snug text-espresso">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-sans text-[11px] text-stone">{item.variantLabel}</p>
                {isSubscribed && (
                  <p className="mt-1 font-sans text-[10px] font-medium uppercase tracking-[0.12em] text-burgundy">
                    Auto-Replenish -{item.subscriptionDiscountPercent}% · Every{' '}
                    {item.deliveryCadenceWeeks ?? 6} wks
                  </p>
                )}
              </div>

              <Price
                amountUsd={netLineUsd}
                compareAtUsd={isSubscribed ? baseLineUsd : undefined}
                className="shrink-0 flex-col items-end gap-0.5 font-sans text-[13px] font-medium text-espresso"
                compareClassName="text-[11px]"
              />
            </li>
          );
        })}
      </ul>

      {/* Promo Code Entry */}
      <div className="border-t border-hairline pt-5">
        {appliedPromo ? (
          <div className="flex items-center justify-between gap-3 border border-sage/40 bg-crisp px-3.5 py-2.5">
            <div>
              <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-sage">
                {appliedPromo.code} Applied
              </p>
              <p className="font-sans text-[11px] text-stone">{appliedPromo.label}</p>
            </div>
            <button
              type="button"
              onClick={onClearPromo}
              aria-label={`Remove promo code ${appliedPromo.code}`}
              className="flex h-10 w-10 items-center justify-center text-stone transition-colors hover:text-error"
            >
              <X size={15} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>
        ) : (
          <form onSubmit={handlePromoSubmit} noValidate>
            <label
              htmlFor="checkout-promo-input"
              className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
            >
              Privilege Code
            </label>
            <div className="flex gap-2">
              <input
                id="checkout-promo-input"
                type="text"
                value={promoInput}
                onChange={(event) => {
                  setPromoInput(event.target.value);
                  if (promoError) {
                    setPromoError(null);
                  }
                }}
                placeholder="WELCOME15 or LUXURY10"
                autoComplete="off"
                aria-invalid={promoError ? true : undefined}
                className={`h-11 min-w-0 flex-1 rounded-none border bg-crisp px-3.5 font-sans text-[13px] uppercase tracking-[0.06em] text-espresso placeholder:normal-case placeholder:tracking-normal placeholder:text-stone/60 focus:border-espresso focus:outline-none ${
                  promoError ? 'border-error' : 'border-hairline'
                }`}
              />
              <Button type="submit" variant="secondary" size="sm" className="shrink-0">
                Apply
              </Button>
            </div>
            {promoError && (
              <p role="alert" className="mt-1.5 font-sans text-[11px] text-error">
                {promoError}
              </p>
            )}
          </form>
        )}
      </div>

      {/* Totals Breakdown */}
      <dl className="space-y-2.5 border-t border-hairline pt-5 font-sans text-[13px]">
        <div className="flex items-center justify-between text-stone">
          <dt>Subtotal</dt>
          <dd>
            <Price amountUsd={summary.rawSubtotalUsd} className="text-espresso" />
          </dd>
        </div>

        {summary.subscriptionSavingsUsd > 0 && (
          <div className="flex items-center justify-between text-sage">
            <dt>Auto-Replenish Savings (15%)</dt>
            <dd>
              <Price amountUsd={-summary.subscriptionSavingsUsd} />
            </dd>
          </div>
        )}

        {summary.promoDiscountUsd > 0 && appliedPromo && (
          <div className="flex items-center justify-between text-sage">
            <dt>Promo ({appliedPromo.code})</dt>
            <dd>
              <Price amountUsd={-summary.promoDiscountUsd} />
            </dd>
          </div>
        )}

        <div className="flex items-center justify-between text-stone">
          <dt>Shipping</dt>
          <dd>
            {summary.freeShippingQualified ? (
              <span className="font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-sage">
                Complimentary
              </span>
            ) : (
              <Price amountUsd={summary.shippingUsd} className="text-espresso" />
            )}
          </dd>
        </div>

        <div className="flex items-center justify-between text-stone">
          <dt>Estimated Duties &amp; Taxes</dt>
          <dd className="text-[12px] text-stone">Included in demo</dd>
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-4 text-espresso">
          <dt className="font-serif text-[21px] font-normal">Total</dt>
          <dd>
            <Price amountUsd={summary.totalUsd} className="text-[17px] font-medium" />
          </dd>
        </div>
      </dl>
    </div>
  );

  return (
    <>
      {/* Mobile Collapsible Order Summary Accordion (< lg) */}
      <div className="mb-8 border border-hairline bg-sand lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-left"
        >
          <span className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso">
            <ShoppingBag size={15} strokeWidth={1.25} aria-hidden="true" />
            {mobileOpen ? 'Hide' : 'Show'} Order Summary ({summary.itemCount})
            <ChevronDown
              size={14}
              strokeWidth={1.25}
              aria-hidden="true"
              className={cn('transition-transform duration-200', mobileOpen && 'rotate-180')}
            />
          </span>
          <Price
            amountUsd={summary.totalUsd}
            className="font-sans text-[14px] font-medium text-espresso"
          />
        </button>

        {mobileOpen && (
          <div className="border-t border-hairline bg-sand px-4 py-5">{summaryBody}</div>
        )}
      </div>

      {/* Desktop Sticky Right Order Summary Panel (lg+) */}
      <aside className="hidden lg:block">
        <div className="sticky top-[96px] border border-hairline bg-sand p-7 xl:p-8">
          <p className="mb-5 border-b border-hairline pb-4 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
            Order Summary ({summary.itemCount}{' '}
            {summary.itemCount === 1 ? 'Item' : 'Items'})
          </p>
          {summaryBody}
        </div>
      </aside>
    </>
  );
}
