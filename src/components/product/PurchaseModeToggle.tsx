'use client';

import type { DeliveryCadenceWeeks, PurchaseMode } from '@/types/commerce';
import { Price } from '@/components/ui/Price';
import { cn } from '@/lib/utils';

const CADENCE_OPTIONS: DeliveryCadenceWeeks[] = [4, 6, 8];

export interface PurchaseModeToggleProps {
  unitPriceUsd: number;
  eligible: boolean;
  discountPercent: number;
  purchaseMode: PurchaseMode;
  cadenceWeeks: DeliveryCadenceWeeks;
  onChangeMode: (mode: PurchaseMode) => void;
  onChangeCadence: (cadence: DeliveryCadenceWeeks) => void;
}

export function PurchaseModeToggle({
  unitPriceUsd,
  eligible,
  discountPercent,
  purchaseMode,
  cadenceWeeks,
  onChangeMode,
  onChangeCadence,
}: PurchaseModeToggleProps) {
  const discountedPriceUsd = Number((unitPriceUsd * (1 - discountPercent / 100)).toFixed(2));

  if (!eligible) {
    return (
      <div className="border border-hairline bg-sand/50 px-4 py-3.5">
        <div className="flex items-center justify-between gap-3">
          <span className="font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-espresso">
            One-Time Purchase
          </span>
          <Price
            amountUsd={unitPriceUsd}
            className="font-sans text-[14px] font-medium text-espresso"
          />
        </div>
        <p className="mt-1.5 font-sans text-[12px] text-stone">
          Curated sets and coffrets are offered as single purchases at bundled value.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5" role="radiogroup" aria-label="Purchase frequency">
      {/* One-Time Option */}
      <button
        type="button"
        role="radio"
        aria-checked={purchaseMode === 'one-time'}
        onClick={() => onChangeMode('one-time')}
        className={cn(
          'flex min-h-[56px] w-full items-center justify-between gap-4 rounded-none border px-4 py-3 text-left transition-colors',
          purchaseMode === 'one-time'
            ? 'border-espresso bg-crisp'
            : 'border-hairline bg-transparent hover:border-stone',
        )}
      >
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={cn(
              'flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border',
              purchaseMode === 'one-time' ? 'border-espresso' : 'border-stone/50',
            )}
          >
            {purchaseMode === 'one-time' && (
              <span className="block h-2 w-2 rounded-none bg-espresso" />
            )}
          </span>
          <span className="font-sans text-[12px] font-medium uppercase tracking-[0.13em] text-espresso">
            One-Time Purchase
          </span>
        </span>
        <Price
          amountUsd={unitPriceUsd}
          className="font-sans text-[14px] font-medium text-espresso"
        />
      </button>

      {/* Auto-Replenish Option */}
      <div
        className={cn(
          'rounded-none border transition-colors',
          purchaseMode === 'subscribe'
            ? 'border-burgundy bg-burgundy-tint'
            : 'border-hairline bg-transparent hover:border-stone',
        )}
      >
        <button
          type="button"
          role="radio"
          aria-checked={purchaseMode === 'subscribe'}
          onClick={() => onChangeMode('subscribe')}
          className="flex min-h-[60px] w-full items-center justify-between gap-4 px-4 py-3 text-left"
        >
          <span className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className={cn(
                'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[2px] border',
                purchaseMode === 'subscribe' ? 'border-burgundy' : 'border-stone/50',
              )}
            >
              {purchaseMode === 'subscribe' && (
                <span className="block h-2 w-2 rounded-none bg-burgundy" />
              )}
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="font-sans text-[12px] font-medium uppercase tracking-[0.13em] text-burgundy">
                Auto-Replenish &amp; Save {discountPercent}%
              </span>
              <span className="font-sans text-[11px] text-stone">
                Pause, skip, or modify cadence anytime. Zero commitment.
              </span>
            </span>
          </span>

          <Price
            amountUsd={discountedPriceUsd}
            compareAtUsd={unitPriceUsd}
            className="shrink-0 flex-col items-end gap-0.5 font-sans text-[14px] font-medium text-burgundy"
            compareClassName="text-[11px]"
          />
        </button>

        {purchaseMode === 'subscribe' && (
          <div className="border-t border-burgundy/20 px-4 py-3.5">
            <p className="mb-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-burgundy">
              Delivery Cadence
            </p>
            <div className="grid grid-cols-3 gap-2">
              {CADENCE_OPTIONS.map((weeks) => {
                const selected = cadenceWeeks === weeks;
                return (
                  <button
                    key={weeks}
                    type="button"
                    onClick={() => onChangeCadence(weeks)}
                    aria-pressed={selected}
                    className={cn(
                      'flex min-h-[44px] items-center justify-center rounded-none border px-2 font-sans text-[10px] font-medium uppercase tracking-[0.12em] transition-colors sm:text-[11px]',
                      selected
                        ? 'border-burgundy bg-burgundy text-alabaster'
                        : 'border-burgundy/25 bg-crisp text-espresso hover:border-burgundy',
                    )}
                  >
                    Every {weeks} Wks
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
