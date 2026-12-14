'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CURRENCY_CONFIG, SUPPORTED_CURRENCIES } from '@/lib/currency';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { cn } from '@/lib/utils';

export interface CurrencySwitcherProps {
  variant?: 'dropdown' | 'inline';
  className?: string;
}

export function CurrencySwitcher({ variant = 'dropdown', className }: CurrencySwitcherProps) {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const storeCurrency = useCurrencyStore((state) => state.currency);
  const setCurrency = useCurrencyStore((state) => state.setCurrency);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open || variant !== 'dropdown') {
      return;
    }

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  const activeCurrency = mounted ? storeCurrency : 'USD';

  if (variant === 'inline') {
    return (
      <div
        role="group"
        aria-label="Select currency"
        className={cn('inline-flex w-full border border-hairline bg-crisp', className)}
      >
        {SUPPORTED_CURRENCIES.map((code, index) => {
          const isActive = activeCurrency === code;
          return (
            <button
              key={code}
              type="button"
              onClick={() => setCurrency(code)}
              aria-pressed={isActive}
              className={cn(
                'flex h-11 flex-1 items-center justify-center rounded-none font-sans text-[11px] font-medium uppercase tracking-[0.14em] transition-colors',
                index > 0 && 'border-l border-hairline',
                isActive
                  ? 'bg-burgundy text-alabaster'
                  : 'bg-transparent text-espresso hover:bg-sand',
              )}
            >
              {CURRENCY_CONFIG[code].label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={cn('relative inline-flex', className)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Currency: ${activeCurrency}. Change currency`}
        className="inline-flex h-11 items-center gap-1 rounded-none px-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:text-burgundy"
      >
        <span className="tabular-nums">{activeCurrency}</span>
        <ChevronDown
          size={13}
          strokeWidth={1.25}
          aria-hidden="true"
          className={cn(
            'transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Currency options"
          className="absolute right-0 top-full z-50 mt-1 w-40 rounded-none border border-hairline bg-alabaster"
        >
          {SUPPORTED_CURRENCIES.map((code) => {
            const config = CURRENCY_CONFIG[code];
            const isActive = activeCurrency === code;
            return (
              <li key={code} role="option" aria-selected={isActive}>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency(code);
                    setOpen(false);
                  }}
                  className={cn(
                    'flex min-h-[44px] w-full items-center justify-between px-4 py-2.5 text-left font-sans text-[11px] uppercase tracking-[0.14em] transition-colors',
                    isActive
                      ? 'bg-burgundy-tint font-medium text-burgundy'
                      : 'text-espresso hover:bg-sand',
                  )}
                >
                  <span>{config.label}</span>
                  <span className="text-[10px] tracking-[0.06em] text-stone">
                    {code === 'USD' ? 'US' : code === 'CAD' ? 'CA' : 'QA'}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
