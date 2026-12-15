'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import type { DeliveryMethod, OrderRecord, ShippingAddress } from '@/types/commerce';
import { SHIPPING_METHOD_META, SHIPPING_RATES_USD, formatPrice } from '@/lib/currency';
import { getCartSummary, useCartStore } from '@/store/useCartStore';
import { useOrderStore } from '@/store/useOrderStore';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { generateOrderReference, cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { LuxuryInput, LuxurySelect } from '@/components/ui/LuxuryField';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { OrderSummaryPanel } from './OrderSummaryPanel';
import { OrderConfirmationView } from './OrderConfirmationView';

const COUNTRIES: ShippingAddress['country'][] = [
  'United States',
  'Canada',
  'Qatar',
  'United Arab Emirates',
  'United Kingdom',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_ADDRESS: ShippingAddress = {
  email: '',
  firstName: '',
  lastName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  region: '',
  postalCode: '',
  country: 'United States',
};

type CheckoutStage = 1 | 2 | 3;

export function CheckoutClient() {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<CheckoutStage>(1);
  const [address, setAddress] = useState<ShippingAddress>(INITIAL_ADDRESS);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('standard');
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const items = useCartStore((state) => state.items);
  const appliedPromo = useCartStore((state) => state.appliedPromo);
  const giftNote = useCartStore((state) => state.giftNote);
  const applyPromoCode = useCartStore((state) => state.applyPromoCode);
  const clearPromoCode = useCartStore((state) => state.clearPromoCode);
  const clearCart = useCartStore((state) => state.clearCart);
  const addOrder = useOrderStore((state) => state.addOrder);
  const currency = useCurrencyStore((state) => state.currency);

  useEffect(() => {
    setMounted(true);
  }, []);

  const safeItems = mounted ? items : [];
  const safePromo = mounted ? appliedPromo : null;
  const safeGiftNote = mounted ? giftNote.trim() : '';
  const activeCurrency = mounted ? currency : 'USD';
  const summary = getCartSummary(safeItems, safePromo, deliveryMethod);

  if (confirmedOrder) {
    return <OrderConfirmationView order={confirmedOrder} />;
  }

  if (mounted && safeItems.length === 0) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-[1440px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
          Checkout Unavailable
        </p>
        <h1 className="mt-3 font-serif text-[36px] font-normal leading-tight text-espresso sm:text-[48px]">
          Your shopping bag is currently empty.
        </h1>
        <p className="mt-4 max-w-md font-sans text-[14px] leading-[1.65] text-stone">
          Add one or more formulas to your bag before proceeding to checkout.
        </p>
        <Button href="/shop" variant="primary" className="mt-8">
          Explore the Collection
        </Button>
      </section>
    );
  }

  const updateAddressField = <K extends keyof ShippingAddress>(
    key: K,
    value: ShippingAddress[K],
  ) => {
    setAddress((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const clearError = (key: string) => {
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateStageOne = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!EMAIL_PATTERN.test(address.email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!address.firstName.trim()) {
      nextErrors.firstName = 'First name is required.';
    }
    if (!address.lastName.trim()) {
      nextErrors.lastName = 'Last name is required.';
    }
    if (address.phone.trim().length < 7) {
      nextErrors.phone = 'Enter a valid contact telephone number.';
    }
    if (!address.addressLine1.trim()) {
      nextErrors.addressLine1 = 'Street address is required.';
    }
    if (!address.city.trim()) {
      nextErrors.city = 'City is required.';
    }
    if (!address.region.trim()) {
      nextErrors.region = 'State, province, or municipality is required.';
    }
    if (!address.postalCode.trim()) {
      nextErrors.postalCode = 'Postal or zone code is required.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStageThree = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!cardName.trim()) {
      nextErrors.cardName = 'Name on card is required.';
    }
    const digitsOnly = cardNumber.replace(/\s+/g, '');
    if (digitsOnly.length < 13 || digitsOnly.length > 19 || !/^\d+$/.test(digitsOnly)) {
      nextErrors.cardNumber = 'Enter a valid card number (13–19 digits).';
    }
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry.trim())) {
      nextErrors.cardExpiry = 'Use MM/YY format.';
    }
    if (!/^\d{3,4}$/.test(cardCvc.trim())) {
      nextErrors.cardCvc = 'Enter 3 or 4 digits.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleContinueFromStageOne = () => {
    if (validateStageOne()) {
      setStage(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCompleteOrder = () => {
    if (!validateStageThree()) {
      return;
    }

    const createdAt = new Date().toISOString();
    const seed = `${address.email}|${safeItems
      .map((i) => `${i.sku}:${i.quantity}`)
      .join(',')}|${createdAt.slice(0, 10)}`;

    const order: OrderRecord = {
      orderReference: generateOrderReference(seed),
      createdAt,
      currency: activeCurrency,
      items: safeItems,
      shippingAddress: { ...address },
      deliveryMethod,
      giftNote: safeGiftNote || undefined,
      subtotalUsd: summary.rawSubtotalUsd,
      subscriptionSavingsUsd: summary.subscriptionSavingsUsd,
      promoCode: safePromo,
      promoDiscountUsd: summary.promoDiscountUsd,
      shippingUsd: summary.shippingUsd,
      totalUsd: summary.totalUsd,
    };

    addOrder(order);
    clearCart();
    setConfirmedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const stageSteps: Array<{ num: CheckoutStage; label: string }> = [
    { num: 1, label: 'Information' },
    { num: 2, label: 'Delivery' },
    { num: 3, label: 'Payment' },
  ];

  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-14 lg:px-12 lg:pt-14 lg:pb-16">
      <header className="mb-10">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
          MAISON ALBA · Checkout
        </p>
        <h1 className="mt-2 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[46px]">
          Complete Your Order
        </h1>

        <ol className="mt-7 flex flex-wrap items-center gap-6 sm:gap-8">
          {stageSteps.map((step) => {
            const isActive = stage === step.num;
            const isCompleted = stage > step.num;
            return (
              <li key={step.num}>
                <button
                  type="button"
                  disabled={step.num > stage}
                  onClick={() => setStage(step.num)}
                  className={cn(
                    'inline-flex items-center gap-2 pb-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors focus:outline-none',
                    isActive
                      ? 'text-burgundy'
                      : isCompleted
                        ? 'text-espresso hover:text-burgundy'
                        : 'cursor-default text-stone/55',
                  )}
                >
                  <span className="font-mono text-[10px] tabular-nums text-champagne">
                    {isCompleted ? (
                      <Check size={12} strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      `0${step.num}`
                    )}
                  </span>
                  <span>{step.label}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Animated Champagne Gold & Burgundy Step Progress Bar */}
        <div
          aria-hidden="true"
          className="relative mt-3 h-[2px] w-full overflow-hidden bg-hairline"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: stage / 3 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: EDITORIAL_EASE }}
            className="h-full w-full origin-left bg-champagne"
          />
        </div>
      </header>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="lg:hidden">
            <OrderSummaryPanel
              items={safeItems}
              appliedPromo={safePromo}
              giftNote={safeGiftNote}
              summary={summary}
              onApplyPromo={applyPromoCode}
              onClearPromo={clearPromoCode}
            />
          </div>

          {/* Stage 1: Information */}
          {stage === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-[26px] font-normal text-espresso">
                  Contact &amp; Shipping Address
                </h2>
                <p className="mt-1 font-sans text-[13px] text-stone">
                  Climate-controlled dispatch across the United States, Canada, Qatar, UAE,
                  and the United Kingdom.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                <LuxuryInput
                  id="checkout-email"
                  label="Email Address"
                  type="email"
                  value={address.email}
                  onChange={(e) => updateAddressField('email', e.target.value)}
                  hint="you@domain.com"
                  autoComplete="email"
                  showValid={EMAIL_PATTERN.test(address.email.trim())}
                  error={errors.email}
                  wrapperClassName="col-span-2"
                />

                <LuxuryInput
                  id="checkout-firstName"
                  label="First Name"
                  type="text"
                  value={address.firstName}
                  onChange={(e) => updateAddressField('firstName', e.target.value)}
                  autoComplete="given-name"
                  showValid={address.firstName.trim().length > 1}
                  error={errors.firstName}
                />

                <LuxuryInput
                  id="checkout-lastName"
                  label="Last Name"
                  type="text"
                  value={address.lastName}
                  onChange={(e) => updateAddressField('lastName', e.target.value)}
                  autoComplete="family-name"
                  showValid={address.lastName.trim().length > 1}
                  error={errors.lastName}
                />

                <LuxuryInput
                  id="checkout-phone"
                  label="Telephone"
                  type="tel"
                  value={address.phone}
                  onChange={(e) => updateAddressField('phone', e.target.value)}
                  hint="+974 / +1"
                  autoComplete="tel"
                  error={errors.phone}
                  wrapperClassName="col-span-2 sm:col-span-1"
                />

                <LuxurySelect
                  id="checkout-country"
                  label="Country / Region"
                  value={address.country}
                  onChange={(e) =>
                    updateAddressField(
                      'country',
                      e.target.value as ShippingAddress['country'],
                    )
                  }
                  wrapperClassName="col-span-2 sm:col-span-1"
                >
                  {COUNTRIES.map((country) => (
                    <option key={country} value={country}>
                      {country}
                    </option>
                  ))}
                </LuxurySelect>

                <LuxuryInput
                  id="checkout-address1"
                  label="Street Address"
                  type="text"
                  value={address.addressLine1}
                  onChange={(e) => updateAddressField('addressLine1', e.target.value)}
                  autoComplete="address-line1"
                  error={errors.addressLine1}
                  wrapperClassName="col-span-2"
                />

                <LuxuryInput
                  id="checkout-address2"
                  label="Apartment, Villa, or Suite (Optional)"
                  type="text"
                  value={address.addressLine2 ?? ''}
                  onChange={(e) => updateAddressField('addressLine2', e.target.value)}
                  autoComplete="address-line2"
                  wrapperClassName="col-span-2"
                />

                <LuxuryInput
                  id="checkout-city"
                  label="City"
                  type="text"
                  value={address.city}
                  onChange={(e) => updateAddressField('city', e.target.value)}
                  autoComplete="address-level2"
                  error={errors.city}
                />

                <LuxuryInput
                  id="checkout-postalCode"
                  label="Postal / Zone Code"
                  type="text"
                  value={address.postalCode}
                  onChange={(e) => updateAddressField('postalCode', e.target.value)}
                  autoComplete="postal-code"
                  error={errors.postalCode}
                />

                <LuxuryInput
                  id="checkout-region"
                  label="State / Province / Municipality"
                  type="text"
                  value={address.region}
                  onChange={(e) => updateAddressField('region', e.target.value)}
                  autoComplete="address-level1"
                  error={errors.region}
                  wrapperClassName="col-span-2"
                />
              </div>

              <div className="pt-2">
                <Button variant="primary" fullWidth onClick={handleContinueFromStageOne}>
                  Continue to Delivery
                </Button>
              </div>
            </div>
          )}

          {/* Stage 2: Delivery Method */}
          {stage === 2 && (
            <div className="space-y-8">
              <div className="flex items-start justify-between gap-4 border-b border-hairline pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-champagne">
                    Shipping To
                  </p>
                  <p className="mt-1 font-sans text-[13px] text-espresso">
                    {address.addressLine1}, {address.city}, {address.region}{' '}
                    {address.country}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setStage(1)}
                  className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy underline underline-offset-4"
                >
                  Edit
                </button>
              </div>

              <div>
                <h2 className="font-serif text-[26px] font-normal text-espresso">
                  Select Dispatch Method
                </h2>
                <p className="mt-1 font-sans text-[13px] text-stone">
                  {summary.freeShippingQualified
                    ? 'Your order qualifies for complimentary Express Air shipping.'
                    : 'Choose your preferred climate-protected courier tier.'}
                </p>
              </div>

              <div
                className="divide-y divide-hairline border-y border-hairline"
                role="radiogroup"
                aria-label="Delivery method"
              >
                {(['standard', 'express'] as DeliveryMethod[]).map((method) => {
                  const meta = SHIPPING_METHOD_META[method];
                  const selected = deliveryMethod === method;
                  const rateUsd = summary.freeShippingQualified
                    ? 0
                    : SHIPPING_RATES_USD[method];

                  return (
                    <button
                      key={method}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => setDeliveryMethod(method)}
                      className={cn(
                        'flex w-full items-start justify-between gap-4 px-3 py-5 text-left transition-colors',
                        selected ? 'bg-burgundy-tint/60' : 'hover:bg-sand/50',
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-none border',
                            selected
                              ? 'border-burgundy bg-burgundy text-alabaster'
                              : 'border-espresso/40 bg-transparent',
                          )}
                        >
                          {selected && <Check size={11} strokeWidth={1.5} />}
                        </span>
                        <div>
                          <p className="font-sans text-[12px] font-medium uppercase tracking-[0.13em] text-espresso">
                            {meta.label}{' '}
                            <span className="font-mono text-[11px] font-normal text-stone">
                              · {meta.estimate}
                            </span>
                          </p>
                          <p className="mt-1 font-sans text-[12px] leading-[1.55] text-stone">
                            {meta.description}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 font-sans text-[13px] font-medium tabular-nums text-espresso">
                        {rateUsd === 0 ? (
                          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-sage">
                            Complimentary
                          </span>
                        ) : (
                          formatPrice(rateUsd, activeCurrency)
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <Button variant="secondary" fullWidth onClick={() => setStage(1)}>
                  Back to Information
                </Button>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => {
                    setStage(3);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Continue to Payment
                </Button>
              </div>
            </div>
          )}

          {/* Stage 3: Payment */}
          {stage === 3 && (
            <div className="space-y-8">
              <div className="space-y-2.5 border-b border-hairline pb-5 font-sans text-[12px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-stone">Contact: {address.email}</span>
                  <button
                    type="button"
                    onClick={() => setStage(1)}
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-stone">
                    Dispatch: {SHIPPING_METHOD_META[deliveryMethod].label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setStage(2)}
                    className="font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy underline underline-offset-4"
                  >
                    Edit
                  </button>
                </div>
              </div>

              <div>
                <h2 className="font-serif text-[26px] font-normal text-espresso">
                  Payment Details
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
                <LuxuryInput
                  id="checkout-cardName"
                  label="Name on Card"
                  type="text"
                  value={cardName}
                  onChange={(e) => {
                    setCardName(e.target.value);
                    clearError('cardName');
                  }}
                  error={errors.cardName}
                  wrapperClassName="col-span-2"
                />

                <LuxuryInput
                  id="checkout-cardNumber"
                  label="Card Number"
                  type="text"
                  inputMode="numeric"
                  value={cardNumber}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '').slice(0, 16);
                    setCardNumber(digits.replace(/(\d{4})(?=\d)/g, '$1 '));
                    clearError('cardNumber');
                  }}
                  hint="4532 0192 8410 3842"
                  className="font-mono tracking-[0.06em]"
                  error={errors.cardNumber}
                  wrapperClassName="col-span-2"
                />

                <LuxuryInput
                  id="checkout-cardExpiry"
                  label="Expiry (MM/YY)"
                  type="text"
                  inputMode="numeric"
                  value={cardExpiry}
                  onChange={(e) => {
                    setCardExpiry(e.target.value);
                    clearError('cardExpiry');
                  }}
                  hint="08/29"
                  className="font-mono"
                  error={errors.cardExpiry}
                />

                <LuxuryInput
                  id="checkout-cardCvc"
                  label="Security Code"
                  type="text"
                  inputMode="numeric"
                  value={cardCvc}
                  onChange={(e) => {
                    setCardCvc(e.target.value);
                    clearError('cardCvc');
                  }}
                  hint="412"
                  className="font-mono"
                  error={errors.cardCvc}
                />
              </div>

              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Button variant="secondary" fullWidth onClick={() => setStage(2)}>
                    Back to Delivery
                  </Button>
                  <Button variant="primary" fullWidth onClick={handleCompleteOrder}>
                    Complete Order · {formatPrice(summary.totalUsd, activeCurrency)}
                  </Button>
                </div>
                <p className="text-center font-sans text-[11px] text-stone">
                  Simulated checkout — no payment is processed.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Desktop Right Order Summary Column */}
        <div className="lg:col-span-5">
          <div className="hidden lg:block">
            <OrderSummaryPanel
              items={safeItems}
              appliedPromo={safePromo}
              giftNote={safeGiftNote}
              summary={summary}
              onApplyPromo={applyPromoCode}
              onClearPromo={clearPromoCode}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
