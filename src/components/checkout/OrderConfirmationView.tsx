'use client';

import Image from 'next/image';
import { Check } from 'lucide-react';
import type { OrderRecord } from '@/types/commerce';
import { SHIPPING_METHOD_META, formatPrice } from '@/lib/currency';
import { Button } from '@/components/ui/Button';

export interface OrderConfirmationViewProps {
  order: OrderRecord;
}

export function OrderConfirmationView({ order }: OrderConfirmationViewProps) {
  const methodMeta = SHIPPING_METHOD_META[order.deliveryMethod];
  const orderDate = new Date(order.createdAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <section className="mx-auto max-w-[1040px] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="border border-hairline bg-crisp p-6 sm:p-10 lg:p-12">
        {/* Header */}
        <div className="flex flex-col gap-4 border-b border-hairline pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
              <Check size={13} strokeWidth={1.25} aria-hidden="true" />
              Order Confirmed
            </p>
            <h1 className="mt-3 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.015em] text-espresso sm:text-[46px]">
              Thank You for Your Order
            </h1>
            <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.65] text-stone">
              A confirmation summary has been prepared for{' '}
              <span className="font-medium text-espresso">{order.shippingAddress.email}</span>
              . Placed on {orderDate}.
            </p>
          </div>

          <div className="shrink-0 border border-hairline bg-sand px-4 py-3">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-stone">
              Order Reference
            </p>
            <p className="mt-1 font-mono text-[14px] font-medium tabular-nums text-burgundy">
              {order.orderReference}
            </p>
          </div>
        </div>

        {/* 2-Column Receipt Grid */}
        <div className="grid grid-cols-1 gap-8 border-b border-hairline py-8 md:grid-cols-12 md:gap-10">
          {/* Left: Shipping Destination & Delivery Method */}
          <div className="space-y-6 md:col-span-5">
            <div>
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                Shipping Destination
              </p>
              <address className="mt-2.5 space-y-0.5 font-sans text-[13px] not-italic leading-[1.65] text-espresso">
                <p>
                  {order.shippingAddress.firstName} {order.shippingAddress.lastName}
                </p>
                <p>{order.shippingAddress.addressLine1}</p>
                {order.shippingAddress.addressLine2 && (
                  <p>{order.shippingAddress.addressLine2}</p>
                )}
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.region}{' '}
                  {order.shippingAddress.postalCode}
                </p>
                <p>{order.shippingAddress.country}</p>
                <p className="pt-1 text-stone">{order.shippingAddress.phone}</p>
              </address>
            </div>

            <div className="border-t border-hairline pt-6">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                Delivery Method
              </p>
              <p className="mt-2 font-sans text-[13px] font-medium text-espresso">
                {methodMeta.label} ({methodMeta.estimate})
              </p>
              <p className="mt-1 font-sans text-[12px] leading-[1.6] text-stone">
                {methodMeta.description}
              </p>
            </div>

            {order.giftNote && (
              <div className="border-t border-hairline pt-6">
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                  Gift Card Message
                </p>
                <p className="mt-2 font-sans text-[13px] italic leading-[1.6] text-espresso">
                  &ldquo;{order.giftNote}&rdquo;
                </p>
                <p className="mt-1 font-sans text-[11px] text-stone">
                  Hand-prepared on ivory cotton card with burgundy ribbon.
                </p>
              </div>
            )}

            {order.shippingUsd === 0 && (
              <div className="border-l-2 border-sage bg-sand px-4 py-3">
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.13em] text-sage">
                  Complimentary Discovery Kit Included
                </p>
                <p className="mt-1 font-sans text-[12px] text-stone">
                  Your order unlocked complimentary Express Air shipping and our seasonal
                  sample coffret.
                </p>
              </div>
            )}
          </div>

          {/* Right: Itemized Formulations & Totals */}
          <div className="md:col-span-7 md:border-l md:border-hairline md:pl-10">
            <p className="mb-4 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              Itemized Formulations
            </p>
            <ul className="divide-y divide-hairline">
              {order.items.map((item) => {
                const isSubscribed = item.purchaseMode === 'subscribe';
                const netLineUsd = isSubscribed
                  ? item.unitPriceUsd *
                    (1 - item.subscriptionDiscountPercent / 100) *
                    item.quantity
                  : item.unitPriceUsd * item.quantity;

                return (
                  <li key={item.lineId} className="flex items-center gap-4 py-4 first:pt-0">
                    <div className="relative aspect-[4/5] w-14 shrink-0 bg-sand">
                      <Image
                        src={item.image.url}
                        alt={item.image.altText}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-[16px] font-medium leading-snug text-espresso">
                        {item.title}
                      </p>
                      <p className="font-sans text-[11px] text-stone">
                        {item.variantLabel} · Qty {item.quantity}
                        {isSubscribed
                          ? ` · Auto-Replenish (-${item.subscriptionDiscountPercent}%)`
                          : ''}
                      </p>
                    </div>
                    <span className="shrink-0 font-sans text-[13px] font-medium tabular-nums text-espresso">
                      {formatPrice(netLineUsd, order.currency)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <dl className="mt-5 space-y-2 border-t border-hairline pt-5 font-sans text-[13px]">
              <div className="flex items-center justify-between text-stone">
                <dt>Subtotal</dt>
                <dd className="tabular-nums text-espresso">
                  {formatPrice(order.subtotalUsd, order.currency)}
                </dd>
              </div>
              {order.subscriptionSavingsUsd > 0 && (
                <div className="flex items-center justify-between text-sage">
                  <dt>Auto-Replenish Savings (15%)</dt>
                  <dd className="tabular-nums">
                    {formatPrice(-order.subscriptionSavingsUsd, order.currency)}
                  </dd>
                </div>
              )}
              {order.promoDiscountUsd > 0 && order.promoCode && (
                <div className="flex items-center justify-between text-sage">
                  <dt>Promo ({order.promoCode.code})</dt>
                  <dd className="tabular-nums">
                    {formatPrice(-order.promoDiscountUsd, order.currency)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between text-stone">
                <dt>Shipping</dt>
                <dd className="tabular-nums text-espresso">
                  {order.shippingUsd === 0
                    ? 'Complimentary'
                    : formatPrice(order.shippingUsd, order.currency)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-hairline pt-3.5 text-espresso">
                <dt className="font-serif text-[21px] font-normal">Final Total</dt>
                <dd className="text-[17px] font-medium tabular-nums">
                  {formatPrice(order.totalUsd, order.currency)}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <p className="mt-6 font-sans text-[11px] leading-[1.6] text-stone">
          Simulated checkout — no payment is processed.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <Button href="/shop" variant="primary">
            Continue Exploring
          </Button>
          <Button href="/" variant="secondary">
            Return to Maison Alba
          </Button>
        </div>
      </div>
    </section>
  );
}
