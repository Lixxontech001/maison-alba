'use client';

import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { formatPrice, getFreeShippingProgress } from '@/lib/currency';
import { useCurrencyStore } from '@/store/useCurrencyStore';

export interface ShippingProgressBarProps {
  netMerchandiseSubtotalUsd: number;
}

export function ShippingProgressBar({
  netMerchandiseSubtotalUsd,
}: ShippingProgressBarProps) {
  const [mounted, setMounted] = useState(false);
  const storeCurrency = useCurrencyStore((state) => state.currency);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeCurrency = mounted ? storeCurrency : 'USD';
  const progress = getFreeShippingProgress(netMerchandiseSubtotalUsd);
  const remainingLabel = formatPrice(progress.remainingUsd, activeCurrency);

  return (
    <div className="border-b border-hairline pb-4">
      <div className="mb-2.5 flex items-start justify-between gap-3">
        {progress.qualified ? (
          <p className="inline-flex items-center gap-2 font-sans text-[11px] font-medium uppercase leading-snug tracking-[0.12em] text-sage">
            <Check size={14} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
            <span>Complimentary Express Shipping + Discovery Kit unlocked</span>
          </p>
        ) : (
          <p className="font-sans text-[12px] leading-snug text-espresso">
            Add <span className="font-medium tabular-nums">{remainingLabel}</span> more for
            complimentary Express Shipping &amp; Discovery Kit
          </p>
        )}
        <span className="shrink-0 font-sans text-[10px] font-medium tabular-nums tracking-[0.12em] text-stone">
          {progress.progressPercent}%
        </span>
      </div>

      <div
        className="h-[2px] w-full overflow-hidden bg-hairline"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress.progressPercent}
        aria-label="Free express shipping progress"
      >
        <div
          className="h-full bg-burgundy transition-[width] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${progress.progressPercent}%` }}
        />
      </div>
    </div>
  );
}
