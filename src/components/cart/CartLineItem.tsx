'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2 } from 'lucide-react';
import type { CartItem } from '@/types/commerce';
import { Price } from '@/components/ui/Price';

export interface CartLineItemProps {
  item: CartItem;
  onUpdateQuantity: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
  onNavigate?: () => void;
}

export function CartLineItem({
  item,
  onUpdateQuantity,
  onRemove,
  onNavigate,
}: CartLineItemProps) {
  const isSubscribed = item.purchaseMode === 'subscribe';
  const baseLineTotalUsd = item.unitPriceUsd * item.quantity;
  const discountedLineTotalUsd = isSubscribed
    ? Number((baseLineTotalUsd * (1 - item.subscriptionDiscountPercent / 100)).toFixed(2))
    : baseLineTotalUsd;

  return (
    <li className="flex gap-4 py-5 first:pt-0">
      <Link
        href={`/product/${item.productHandle}`}
        onClick={onNavigate}
        className="relative aspect-[4/5] w-[72px] shrink-0 overflow-hidden bg-sand sm:w-[80px]"
      >
        <Image
          src={item.image.url}
          alt={item.image.altText}
          fill
          sizes="80px"
          className="object-cover"
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/product/${item.productHandle}`}
              onClick={onNavigate}
              className="line-clamp-2 font-serif text-[17px] font-medium leading-snug text-espresso transition-colors hover:text-burgundy"
            >
              {item.title}
            </Link>
            <button
              type="button"
              onClick={() => onRemove(item.lineId)}
              aria-label={`Remove ${item.title} from bag`}
              className="-mr-2 -mt-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-stone transition-colors hover:text-error"
            >
              <Trash2 size={14} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>

          <p className="mt-0.5 font-sans text-[12px] text-stone">{item.variantLabel}</p>

          {isSubscribed && (
            <span className="mt-2 inline-block rounded-none bg-burgundy-tint px-2 py-1 font-sans text-[9px] font-medium uppercase tracking-[0.14em] text-burgundy">
              Auto-Replenish -{item.subscriptionDiscountPercent}%
              {item.deliveryCadenceWeeks ? ` · Every ${item.deliveryCadenceWeeks} wks` : ''}
            </span>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between gap-3">
          {/* Quantity Stepper */}
          <div className="inline-flex items-center border border-hairline bg-crisp">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.lineId, item.quantity - 1)}
              aria-label={`Decrease quantity of ${item.title}`}
              className="flex h-11 w-10 items-center justify-center rounded-none text-espresso transition-colors hover:bg-sand sm:h-9 sm:w-9"
            >
              <Minus size={13} strokeWidth={1.25} aria-hidden="true" />
            </button>
            <span
              aria-live="polite"
              className="min-w-[28px] text-center font-sans text-[12px] font-medium tabular-nums text-espresso"
            >
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.lineId, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
              className="flex h-11 w-10 items-center justify-center rounded-none text-espresso transition-colors hover:bg-sand sm:h-9 sm:w-9"
            >
              <Plus size={13} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </div>

          <Price
            amountUsd={discountedLineTotalUsd}
            compareAtUsd={isSubscribed ? baseLineTotalUsd : undefined}
            className="font-sans text-[13px] font-medium text-espresso"
            compareClassName="text-[11px]"
          />
        </div>
      </div>
    </li>
  );
}
