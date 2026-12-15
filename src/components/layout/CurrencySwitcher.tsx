'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CURRENCY_CONFIG, SUPPORTED_CURRENCIES } from '@/lib/currency';
import { useCurrencyStore } from '@/store/useCurrencyStore';
import { SlidingTabUnderline } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

export interface CurrencySwitcherProps {
  variant?: 'dropdown' | 'inline';
  theme?: 'light' | 'dark';
  layoutId?: string;
  className?: string;
}

export function CurrencySwitcher({
  variant = 'dropdown',
  theme = 'light',
  layoutId = 'currency-underline',
  className,
}: CurrencySwitcherProps) {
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
        className={cn('inline-flex items-center gap-3', className)}
      >
        {SUPPORTED_CURRENCIES.map((code, index) => {
          const isActive = activeCurrency === code;
          return (
            <span key={code} className="inline-flex items-center gap-3">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'text-[10px]',
                    theme === 'dark' ? 'text-alabaster/25' : 'text-hairline',
                  )}
                >
                  /
                </span>
              )}
              <button
                type="button"
                onClick={() => setCurrency(code)}
                aria-pressed={isActive}
                className={cn(
                  'relative min-h-[32px] pb-1 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors',
                  isActive
                    ? theme === 'dark'
                      ? 'text-champagne-light'
                      : 'text-espresso'
                    : theme === 'dark'
                      ? 'text-alabaster/70 hover:text-alabaster'
                      : 'text-stone hover:text-espresso',
                )}
              >
                {code}
                {isActive && (
                  <SlidingTabUnderline
                    layoutId={layoutId}
                    className={cn(
                      'absolute inset-x-0 bottom-0 h-[1.5px]',
                      theme === 'dark' ? 'bg-champagne-light' : 'bg-champagne',
                    )}
                  />
                )}
              </button>
            </span>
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
        className="inline-flex h-10 items-center gap-1 rounded-none px-2 font-mono text-[11px] uppercase tracking-[0.12em] text-espresso transition-colors hover:text-burgundy"
      >
        <span className="tabular-nums">{activeCurrency}</span>
        <ChevronDown
          size={12}
          strokeWidth={1.25}
          aria-hidden="true"
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Currency options"
          className="absolute right-0 top-full z-50 mt-2 w-36 rounded-none border border-hairline bg-alabaster"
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
                    'flex min-h-[42px] w-full items-center justify-between px-4 py-2 text-left font-mono text-[11px] uppercase tracking-[0.12em] transition-colors',
                    isActive
                      ? 'bg-sand font-medium text-burgundy'
                      : 'text-espresso hover:bg-sand/60',
                  )}
                >
                  <span>{config.code}</span>
                  <span className="text-[10px] text-stone">
                    {code === 'USD' ? '$' : code === 'CAD' ? 'CA$' : 'QAR'}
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
