'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { CurrencySwitcher } from './CurrencySwitcher';
import { cn } from '@/lib/utils';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError('Please enter a valid email address.');
      setSubscribed(false);
      return;
    }

    setError(null);
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="overflow-hidden border-t border-burgundy-border bg-burgundy text-alabaster">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-10 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Statement, Newsletter & Sleek Inline Currency */}
          <div className="lg:col-span-5 lg:pr-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-champagne-light">
              Stay Informed
            </p>
            <p className="mt-3 max-w-sm font-serif text-[26px] font-normal leading-[1.2] text-alabaster sm:text-[30px]">
              New releases, clinical notes, and 15% off your first order.
            </p>
            <p className="mt-2 font-sans text-[12px] text-alabaster/75">
              Use code WELCOME15 at checkout.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-md space-y-2.5">
              <div className="flex items-end gap-4">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email Address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (error) {
                      setError(null);
                    }
                  }}
                  placeholder="Email address"
                  autoComplete="email"
                  aria-invalid={error ? true : undefined}
                  className={cn(
                    'input-dark min-w-0 flex-1',
                    error && 'border-[#F0A4B0] focus:border-[#F0A4B0]',
                  )}
                />
                <button
                  type="submit"
                  className="shrink-0 border-b border-champagne-light/80 pb-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-champagne-light transition-colors hover:border-alabaster hover:text-alabaster"
                >
                  Join
                </button>
              </div>
              {error && (
                <p role="alert" className="font-sans text-[11px] text-[#F0A4B0]">
                  {error}
                </p>
              )}
              {subscribed && (
                <p role="status" className="font-sans text-[12px] text-champagne-sheen">
                  Subscribed. Enter code WELCOME15 at checkout for 15% off.
                </p>
              )}
            </form>

            <div className="mt-9">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne-light">
                Currency
              </p>
              <CurrencySwitcher
                variant="inline"
                theme="dark"
                layoutId="footer-currency-underline"
              />
            </div>
          </div>

          {/* Always-Open Categorized Links (2-col Mobile / 3-col Desktop) */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-burgundy-border pt-10 lg:col-span-7 lg:grid-cols-3 lg:gap-10 lg:border-t-0 lg:pt-0">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="mb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-champagne-light sm:mb-5">
                  {column.heading}
                </h3>
                <ul className="space-y-2.5 sm:space-y-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="link-editorial font-sans text-[13px] text-alabaster/85 transition-colors hover:text-alabaster"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Sub-Footer Legal, Payments, Cookies & Social Row */}
        <div className="mt-12 flex flex-col gap-5 border-t border-burgundy-border pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster/70">
            <span>© 2026 MAISON ALBA</span>
            <Link href="/privacy" className="transition-colors hover:text-champagne-light">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-champagne-light">
              Terms
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('maison-alba:open-cookie-prefs'))}
              className="uppercase transition-colors hover:text-champagne-light"
            >
              Cookie Preferences
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.12em] text-alabaster/65">
              {['Visa', 'Mastercard', 'Amex', 'Apple Pay'].map((method) => (
                <span
                  key={method}
                  className="border border-burgundy-border px-2 py-1 leading-none"
                >
                  {method}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.14em] text-alabaster/70">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-champagne-light"
              >
                Instagram
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-champagne-light"
              >
                TikTok
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-champagne-light"
              >
                Pinterest
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Edge-to-Edge Wordmark */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden px-2 pb-4 pt-6 sm:pb-6 sm:pt-10"
      >
        <p className="select-none whitespace-nowrap text-center font-serif text-[11vw] font-normal uppercase leading-[0.85] tracking-[0.14em] text-alabaster/[0.045]">
          MAISON ALBA
        </p>
      </div>
    </footer>
  );
}
