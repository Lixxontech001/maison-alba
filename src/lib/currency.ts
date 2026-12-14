import type { CurrencyCode } from '@/types/shopify';
import type { DeliveryMethod } from '@/types/commerce';

export interface CurrencyConfig {
  code: CurrencyCode;
  rate: number;
  symbol: string;
  label: string;
  marketLabel: string;
}

export const CURRENCY_CONFIG: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: 'USD',
    rate: 1.0,
    symbol: '$',
    label: 'USD $',
    marketLabel: 'United States',
  },
  CAD: {
    code: 'CAD',
    rate: 1.38,
    symbol: 'CA$',
    label: 'CAD $',
    marketLabel: 'Canada',
  },
  QAR: {
    code: 'QAR',
    rate: 3.64,
    symbol: 'QAR ',
    label: 'QAR',
    marketLabel: 'Qatar',
  },
};

export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = ['USD', 'CAD', 'QAR'] as const;

/** Base threshold for complimentary Express Air shipping (and Discovery Kit unlock). */
export const FREE_SHIPPING_THRESHOLD_USD = 120;

export const SHIPPING_RATES_USD: Record<DeliveryMethod, number> = {
  standard: 12,
  express: 22,
};

export const SHIPPING_METHOD_META: Record<
  DeliveryMethod,
  { label: string; estimate: string; description: string }
> = {
  standard: {
    label: 'Standard Courier',
    estimate: '3–5 business days',
    description: 'Climate-protected parcel delivery via tracked regional courier.',
  },
  express: {
    label: 'Express Air',
    estimate: '1–2 business days',
    description: 'Priority temperature-stabilized air dispatch to Doha, GCC, Canada, and the US.',
  },
};

export function convertUsdAmount(amountUsd: number, currency: CurrencyCode): number {
  const { rate } = CURRENCY_CONFIG[currency];
  return Math.round(amountUsd * rate);
}

export function formatPrice(
  amountUsd: number,
  currency: CurrencyCode,
  options?: { decimals?: boolean },
): string {
  const config = CURRENCY_CONFIG[currency];
  const isNegative = amountUsd < 0;
  const absoluteRaw = Math.abs(amountUsd) * config.rate;
  const decimals = options?.decimals ?? false;
  const value = decimals ? absoluteRaw : Math.round(absoluteRaw);

  const formattedNumber = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals ? 2 : 0,
    maximumFractionDigits: decimals ? 2 : 0,
  });

  const sign = isNegative ? '-' : '';
  return `${sign}${config.symbol}${formattedNumber}`;
}

export interface FreeShippingProgress {
  thresholdUsd: number;
  qualified: boolean;
  remainingUsd: number;
  progressPercent: number;
}

/**
 * Computes progress toward complimentary Express Air shipping.
 * Pass the post-subscription, post-promo net merchandise subtotal (in USD).
 */
export function getFreeShippingProgress(netMerchandiseSubtotalUsd: number): FreeShippingProgress {
  const safeSubtotal = Math.max(0, netMerchandiseSubtotalUsd);
  const remainingUsd = Math.max(0, FREE_SHIPPING_THRESHOLD_USD - safeSubtotal);
  const qualified = safeSubtotal >= FREE_SHIPPING_THRESHOLD_USD;
  const progressPercent = Math.min(
    100,
    Math.round((safeSubtotal / FREE_SHIPPING_THRESHOLD_USD) * 100),
  );

  return {
    thresholdUsd: FREE_SHIPPING_THRESHOLD_USD,
    qualified,
    remainingUsd,
    progressPercent,
  };
}

/**
 * Computes shipping fee in USD from the post-subscription, post-promo net merchandise subtotal.
 * Complimentary ($0) once the $120 USD equivalent threshold is reached.
 */
export function getShippingRateUsd(
  netMerchandiseSubtotalUsd: number,
  method: DeliveryMethod,
): number {
  if (netMerchandiseSubtotalUsd >= FREE_SHIPPING_THRESHOLD_USD) {
    return 0;
  }
  return SHIPPING_RATES_USD[method];
}
