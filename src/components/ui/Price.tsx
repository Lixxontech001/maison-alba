'use client';

import { useEffect, useState } from 'react';
import { formatPrice } from '@/lib/currency';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { cn } from '@/lib/utils';

export interface PriceProps {
  amountUsd: number;
  compareAtUsd?: number;
  decimals?: boolean;
  className?: string;
  compareClassName?: string;
}

export function Price({
  amountUsd,
  compareAtUsd,
  decimals = false,
  className,
  compareClassName,
}: PriceProps) {
  const [mounted, setMounted] = useState(false);
  const storeCurrency = useCurrencyStore((state) => state.currency);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeCurrency = mounted ? storeCurrency : 'USD';
  const showCompare = typeof compareAtUsd === 'number' && compareAtUsd > amountUsd;

  return (
    <span className={cn('inline-flex items-baseline gap-2 tabular-nums', className)}>
      <span className="whitespace-nowrap">{formatPrice(amountUsd, activeCurrency, { decimals })}</span>
      {showCompare && (
        <span
          className={cn(
            'whitespace-nowrap font-normal text-stone line-through',
            compareClassName,
          )}
        >
          {formatPrice(compareAtUsd, activeCurrency, { decimals })}
        </span>
      )}
    </span>
  );
}
