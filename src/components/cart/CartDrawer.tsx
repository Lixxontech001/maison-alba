'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { getCartSummary, useCartStore } from '@/store/useCartStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { useUIStore } from '@/store/useUIStore';
import { FREE_SHIPPING_THRESHOLD_USD, formatPrice } from '@/lib/currency';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { ShippingProgressBar } from './ShippingProgressBar';
import { CartLineItem } from './CartLineItem';
import { CartUpsellStrip } from './CartUpsellStrip';

export function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);

  const cartOpen = useUIStore((state) => state.cartOpen);
  const setCartOpen = useUIStore((state) => state.setCartOpen);

  const items = useCartStore((state) => state.items);
  const appliedPromo = useCartStore((state) => state.appliedPromo);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const applyPromoCode = useCartStore((state) => state.applyPromoCode);
  const clearPromoCode = useCartStore((state) => state.clearPromoCode);
  const storeCurrency = useCurrencyStore((state) => state.currency);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => setCartOpen(false);

  const safeItems = mounted ? items : [];
  const safePromo = mounted ? appliedPromo : null;
  const activeCurrency = mounted ? storeCurrency : 'USD';
  const thresholdLabel = formatPrice(FREE_SHIPPING_THRESHOLD_USD, activeCurrency);
  const summary = getCartSummary(safeItems, safePromo, 'standard');
  const cartHandles = safeItems.map((item) => item.productHandle);

  const handleApplyPromo = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = applyPromoCode(promoInput);
    if (result.valid) {
      setPromoError(null);
      setPromoInput('');
    } else {
      setPromoError(result.error);
    }
  };

  return (
    <Drawer
      isOpen={cartOpen}
      onClose={close}
      side="right"
      eyebrow="Shopping Bag"
      title={`Your Ritual (${summary.itemCount})`}
      footer={
        safeItems.length > 0 ? (
          <div className="space-y-4">
            {/* Totals Breakdown */}
            <dl className="space-y-2 font-sans text-[12px]">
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

              {summary.promoDiscountUsd > 0 && safePromo && (
                <div className="flex items-center justify-between text-sage">
                  <dt>
                    Promo ({safePromo.code})
                  </dt>
                  <dd>
                    <Price amountUsd={-summary.promoDiscountUsd} />
                  </dd>
                </div>
              )}

              <div className="flex items-center justify-between text-stone">
                <dt>Estimated Shipping</dt>
                <dd>
                  {summary.freeShippingQualified ? (
                    <span className="font-medium uppercase tracking-[0.12em] text-sage text-[10px]">
                      Complimentary
                    </span>
                  ) : (
                    <Price amountUsd={summary.shippingUsd} className="text-espresso" />
                  )}
                </dd>
              </div>

              <div className="flex items-center justify-between border-t border-hairline pt-2.5 text-[14px] font-medium text-espresso">
                <dt className="font-serif text-[18px] font-normal">Estimated Total</dt>
                <dd>
                  <Price amountUsd={summary.totalUsd} className="text-[15px] font-medium" />
                </dd>
              </div>
            </dl>

            <Button href="/checkout" fullWidth onClick={close}>
              Proceed to Checkout
            </Button>
          </div>
        ) : undefined
      }
    >
      {safeItems.length === 0 ? (
        <div>
          <div className="flex flex-col items-start py-8">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              Bag Empty
            </p>
            <p className="mt-3 font-serif text-[26px] font-normal leading-snug text-espresso">
              Your ritual bag is currently empty.
            </p>
            <p className="mt-3 font-sans text-[13px] leading-[1.65] text-stone">
              Explore clinically active serums, barrier-restoring emulsions, and cold-pressed
              hammam rituals. Complimentary Express Air shipping unlocks above{' '}
              <span className="tabular-nums text-espresso">{thresholdLabel}</span>.
            </p>
            <Button href="/shop" className="mt-8" onClick={close}>
              Explore Formulations
            </Button>
          </div>

          <CartUpsellStrip cartProductHandles={[]} onNavigate={close} />
        </div>
      ) : (
        <div>
          <ShippingProgressBar
            netMerchandiseSubtotalUsd={summary.netMerchandiseSubtotalUsd}
          />

          <ul className="mt-5 divide-y divide-hairline">
            {safeItems.map((item) => (
              <CartLineItem
                key={item.lineId}
                item={item}
                onUpdateQuantity={updateQuantity}
                onRemove={removeItem}
                onNavigate={close}
              />
            ))}
          </ul>

          {/* Promo Code Box */}
          <div className="mt-6 border-t border-hairline pt-5">
            <p className="mb-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              Privilege Code
            </p>

            {safePromo ? (
              <div className="flex items-center justify-between gap-3 border border-sage/40 bg-crisp px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-sage">
                    {safePromo.code} Applied
                  </p>
                  <p className="font-sans text-[11px] text-stone">{safePromo.label}</p>
                </div>
                <button
                  type="button"
                  onClick={clearPromoCode}
                  aria-label={`Remove promo code ${safePromo.code}`}
                  className="flex h-11 w-11 shrink-0 items-center justify-center text-stone transition-colors hover:text-error sm:h-9 sm:w-9"
                >
                  <X size={15} strokeWidth={1.25} aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} noValidate>
                <div className="flex items-end gap-4">
                  <label htmlFor="cart-promo-input" className="sr-only">
                    Promo code
                  </label>
                  <input
                    id="cart-promo-input"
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
                    className={`input-luxury min-w-0 flex-1 font-mono text-[12px] uppercase tracking-[0.08em] placeholder:font-sans placeholder:normal-case placeholder:tracking-normal ${
                      promoError ? 'input-luxury-error' : ''
                    }`}
                  />
                  <button
                    type="submit"
                    className="shrink-0 border-b border-espresso pb-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors hover:border-burgundy hover:text-burgundy"
                  >
                    Apply
                  </button>
                </div>
                {promoError && (
                  <p role="alert" className="mt-1.5 font-sans text-[11px] text-error">
                    {promoError}
                  </p>
                )}
              </form>
            )}
          </div>

          <CartUpsellStrip cartProductHandles={cartHandles} onNavigate={close} />
        </div>
      )}
    </Drawer>
  );
}
