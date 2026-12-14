import type { AppliedPromo, PromoCodeDefinition } from '@/types/commerce';

export const PROMO_CODES: Record<PromoCodeDefinition['code'], PromoCodeDefinition> = {
  WELCOME15: {
    code: 'WELCOME15',
    discountPercent: 15,
    label: 'Welcome 15% Privilege',
    description: '15% courtesy applied to your merchandise subtotal.',
  },
  LUXURY10: {
    code: 'LUXURY10',
    discountPercent: 10,
    label: 'Maison 10% Courtesy',
    description: '10% courtesy applied to your merchandise subtotal.',
  },
};

export const PROMO_ERROR_MESSAGE = 'Code not recognized. Verify spelling or remove spaces.';

export type PromoValidationResult =
  | { valid: true; promo: AppliedPromo }
  | { valid: false; error: string };

export function validatePromoCode(rawInput: string): PromoValidationResult {
  const normalized = rawInput.trim().toUpperCase();

  if (!normalized) {
    return { valid: false, error: PROMO_ERROR_MESSAGE };
  }

  if (normalized === 'WELCOME15' || normalized === 'LUXURY10') {
    const def = PROMO_CODES[normalized];
    return {
      valid: true,
      promo: {
        code: def.code,
        discountPercent: def.discountPercent,
        label: def.label,
      },
    };
  }

  return { valid: false, error: PROMO_ERROR_MESSAGE };
}

export function calculatePromoDiscountUsd(
  merchandiseSubtotalUsd: number,
  promo: AppliedPromo | null,
): number {
  if (!promo || merchandiseSubtotalUsd <= 0) {
    return 0;
  }
  return Number(((merchandiseSubtotalUsd * promo.discountPercent) / 100).toFixed(2));
}
