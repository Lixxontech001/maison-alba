'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { Check } from 'lucide-react';
import { useOrderStore } from '@/store/useOrderStore';
import { formatPrice, SHIPPING_METHOD_META } from '@/lib/currency';
import { LuxuryInput } from '@/components/ui/LuxuryField';
import { Button } from '@/components/ui/Button';
import type { OrderRecord } from '@/types/commerce';

const SAMPLE_REF = 'MA-2026-4918';

const STAGES = [
  { label: 'Order Placed', detail: 'Received and queued for preparation.' },
  { label: 'Prepared', detail: 'Temperature-checked and wrapped with ivory tissue.' },
  { label: 'In Transit', detail: 'Transferred to DHL Express Air.' },
  { label: 'Delivered', detail: 'Arrives with complimentary sample vials.' },
];

export function TrackOrderClient() {
  const searchParams = useSearchParams();
  const initialRef = searchParams.get('ref') ?? '';
  const [reference, setReference] = useState(initialRef);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [matchedOrder, setMatchedOrder] = useState<OrderRecord | null>(null);
  const [sampleMode, setSampleMode] = useState(false);

  const findOrder = useOrderStore((state) => state.findOrder);

  useEffect(() => {
    if (initialRef) {
      const found = findOrder(initialRef);
      if (found) {
        setMatchedOrder(found);
        setSampleMode(false);
      }
    }
  }, [initialRef, findOrder]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedRef = reference.trim().toUpperCase();
    if (!trimmedRef) {
      setError('Enter your order reference (for example, MA-2026-4918).');
      return;
    }

    const found = findOrder(trimmedRef, email);
    if (found) {
      setMatchedOrder(found);
      setSampleMode(false);
      setError(null);
      return;
    }

    if (trimmedRef === SAMPLE_REF) {
      setMatchedOrder(null);
      setSampleMode(true);
      setError(null);
      return;
    }

    setMatchedOrder(null);
    setSampleMode(false);
    setError(
      'No order matched that reference in this browser. Complete a test checkout or preview MA-2026-4918.',
    );
  };

  const activeStageIndex = sampleMode ? 2 : 1;

  return (
    <section className="mx-auto max-w-[960px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <header className="border-b border-hairline pb-8">
        <h1 className="font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[48px]">
          Track Your Order
        </h1>
        <p className="mt-3 max-w-xl font-sans text-[14px] leading-[1.65] text-stone">
          Enter the order reference from your confirmation receipt to check dispatch progress.
          Orders placed during this session are saved in your browser.
        </p>
      </header>

      <form onSubmit={handleSubmit} noValidate className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <LuxuryInput
            id="track-ref"
            label="Order Reference"
            value={reference}
            onChange={(e) => {
              setReference(e.target.value);
              if (error) setError(null);
            }}
            hint="MA-2026-4918"
            className="font-mono uppercase"
          />
        </div>
        <div className="sm:col-span-4">
          <LuxuryInput
            id="track-email"
            label="Email (Optional)"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            hint="you@domain.com"
          />
        </div>
        <div className="sm:col-span-3">
          <Button type="submit" variant="primary" fullWidth className="h-[58px]">
            Check Status
          </Button>
        </div>
      </form>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => {
            setReference(SAMPLE_REF);
            setError(null);
            setMatchedOrder(null);
            setSampleMode(true);
          }}
          className="font-sans text-[12px] text-stone underline underline-offset-4 transition-colors hover:text-burgundy"
        >
          Preview sample tracking ({SAMPLE_REF})
        </button>
      </div>

      {error && (
        <p role="alert" className="mt-5 font-sans text-[12.5px] text-error">
          {error}
        </p>
      )}

      {(matchedOrder || sampleMode) && (
        <div className="mt-10 border-t border-hairline pt-10">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-burgundy">
                {matchedOrder ? matchedOrder.orderReference : SAMPLE_REF}
              </p>
              <h2 className="mt-1 font-serif text-[28px] font-normal text-espresso">
                {sampleMode ? 'In Transit to Doha, QA' : 'Prepared for Dispatch'}
              </h2>
            </div>
            <p className="font-sans text-[13px] text-stone">
              {matchedOrder
                ? `${SHIPPING_METHOD_META[matchedOrder.deliveryMethod].label} · ${formatPrice(
                    matchedOrder.totalUsd,
                    matchedOrder.currency,
                  )}`
                : 'Express Air · Estimated arrival in 2 days'}
            </p>
          </div>

          <ol className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-4">
            {STAGES.map((step, index) => {
              const done = index <= activeStageIndex;
              return (
                <li key={step.label} className="border-t border-hairline pt-4">
                  <div className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`flex h-5 w-5 items-center justify-center border text-[10px] ${
                        done
                          ? 'border-burgundy bg-burgundy text-alabaster'
                          : 'border-hairline text-stone'
                      }`}
                    >
                      {done ? <Check size={11} strokeWidth={1.75} /> : index + 1}
                    </span>
                    <p
                      className={`font-sans text-[12px] font-medium ${
                        done ? 'text-espresso' : 'text-stone'
                      }`}
                    >
                      {step.label}
                    </p>
                  </div>
                  <p className="mt-2 font-sans text-[12px] leading-[1.55] text-stone">
                    {step.detail}
                  </p>
                </li>
              );
            })}
          </ol>

          {matchedOrder && (
            <div className="mt-9 border-t border-hairline pt-6 text-[13px] text-stone">
              <p className="text-espresso">
                Delivering to: {matchedOrder.shippingAddress.firstName}{' '}
                {matchedOrder.shippingAddress.lastName},{' '}
                {matchedOrder.shippingAddress.addressLine1}, {matchedOrder.shippingAddress.city},{' '}
                {matchedOrder.shippingAddress.country}
              </p>
              {matchedOrder.giftNote && (
                <p className="mt-2 italic text-espresso">
                  Gift card note: &ldquo;{matchedOrder.giftNote}&rdquo;
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
