'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { ChevronDown, ShoppingBag, X } from 'lucide-react';
import type { AppliedPromo, CartItem } from '@/types/commerce';
import type { CartSummary } from '@/store/useCartStore';
import type { PromoValidationResult } from '@/lib/promo';
import { Price } from '@/components/ui/Price';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

export interface OrderSummaryPanelProps {
  items: readonly CartItem[];
  appliedPromo: AppliedPromo | null;
  giftNote?: string;
  summary: CartSummary;
  onApplyPromo: (rawCode: string) => PromoValidationResult;
  onClearPromo: () => void;
}

export function OrderSummaryPanel({
  items,
  appliedPromo,
  giftNote,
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
              <div className="relative aspect-[4/5] w-16 shrink-0 bg-sand">
                <Image
                  src={item.image.url}
                  alt={item.image.altText}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                <span className="absolute -right-2 -top-2 flex h-5 min-w-[20px] items-center justify-center rounded-[2px] bg-espresso px-1 font-mono text-[10px] font-medium tabular-nums text-alabaster">
                  {item.quantity}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 font-serif text-[16px] font-normal leading-snug text-espresso">
                  {item.title}
                </h3>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-stone">
                  {item.variantLabel}
                </p>
                {isSubscribed && (
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-burgundy">
                    Auto-Replenish -{item.subscriptionDiscountPercent}% ·{' '}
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

      {/* Bottom-Border Architectural Promo Entry */}
      <div className="border-t border-hairline pt-5">
        {appliedPromo ? (
          <div className="flex items-center justify-between gap-3 border-b border-sage pb-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-sage">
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
              className="mb-2 block font-sans text-[11px] font-medium uppercase tracking-[0.12em] text-espresso/75"
            >
              Promo Code
            </label>
            <div className="flex items-center gap-2">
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
                className={cn(
                  'input-luxury min-w-0 flex-1 font-mono text-[12px] uppercase tracking-[0.08em] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal',
                  promoError && 'input-luxury-error',
                )}
              />
              <Button type="submit" variant="secondary" className="shrink-0 px-5">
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

      {/* Gift Note Preview */}
      {giftNote && (
        <div className="border-t border-hairline pt-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Complimentary Gift Note
          </p>
          <p className="mt-1.5 font-sans text-[12.5px] italic leading-[1.55] text-espresso">
            &ldquo;{giftNote}&rdquo;
          </p>
        </div>
      )}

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
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-sage">
                Complimentary
              </span>
            ) : (
              <Price amountUsd={summary.shippingUsd} className="text-espresso" />
            )}
          </dd>
        </div>

        <div className="flex items-center justify-between text-stone">
          <dt>Estimated Duties &amp; Taxes</dt>
          <dd className="text-[12px] text-stone">Calculated at dispatch</dd>
        </div>

        <div className="flex items-center justify-between border-t border-hairline pt-4 text-espresso">
          <dt className="font-serif text-[22px] font-normal">Total</dt>
          <dd>
            <Price amountUsd={summary.totalUsd} className="text-[17px] font-medium" />
          </dd>
        </div>
      </dl>
    </div>
  );

  return (
    <>
      {/* Mobile Collapsible Order Summary (< lg) */}
      <div className="mb-8 border-y border-hairline bg-sand/60 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="flex min-h-[56px] w-full items-center justify-between gap-3 px-2 py-3 text-left"
        >
          <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.13em] text-espresso">
            <ShoppingBag size={14} strokeWidth={1.25} aria-hidden="true" />
            {mobileOpen ? 'Hide' : 'Show'} Order Summary ({summary.itemCount})
            <ChevronDown
              size={13}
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

        {mobileOpen && <div className="border-t border-hairline px-2 py-5">{summaryBody}</div>}
      </div>

      {/* Desktop Open-Canvas Hairline Order Summary (lg+) */}
      <aside className="hidden lg:block">
        <div className="sticky top-[96px] border-l border-hairline pl-10 xl:pl-14">
          <p className="mb-6 border-b border-hairline pb-4 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Order Summary · {summary.itemCount}{' '}
            {summary.itemCount === 1 ? 'Item' : 'Items'}
          </p>
          {summaryBody}
        </div>
      </aside>
    </>
  );
}
