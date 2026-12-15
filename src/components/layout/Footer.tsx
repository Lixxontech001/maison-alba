'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { Button } from '@/components/ui/Button';
import { CurrencySwitcher } from './CurrencySwitcher';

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
    <footer className="border-t border-hairline bg-sand text-espresso">
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand Positioning + Currency */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block font-serif text-[22px] font-normal uppercase leading-none tracking-[0.24em] text-espresso"
            >
              MAISON ALBA
            </Link>
            <p className="mt-4 max-w-xs font-sans text-[13px] leading-[1.7] text-stone">
              Clinical skincare made with disclosed active percentages and cold-pressed
              botanicals. Shipping daily across North America, Qatar, and the GCC.
            </p>
            <div className="mt-6 max-w-[260px]">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Currency
              </p>
              <CurrencySwitcher variant="inline" />
            </div>
          </div>

          {/* Column 2: Shop & Column 3: About */}
          {FOOTER_COLUMNS.slice(0, 2).map((column) => (
            <div key={column.heading} className="lg:col-span-2">
              <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                {column.heading}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-editorial font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Column 4: Client Care + Newsletter */}
          <div className="lg:col-span-4">
            <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              {FOOTER_COLUMNS[2].heading}
            </h3>
            <ul className="mb-8 grid grid-cols-2 gap-x-4 gap-y-3">
              {FOOTER_COLUMNS[2].links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-editorial font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="border-t border-hairline pt-6">
              <h4 className="font-serif text-[20px] font-normal text-espresso">
                Stay Informed
              </h4>
              <p className="mt-1 font-sans text-[12px] leading-[1.6] text-stone">
                New releases, clinical studies, and 15% off your first order with WELCOME15.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-2.5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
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
                    className={`input-luxury min-w-0 flex-1 ${
                      error ? 'input-luxury-error' : ''
                    }`}
                  />
                  <Button type="submit" size="sm" className="shrink-0">
                    Subscribe
                  </Button>
                </div>

                {error && (
                  <p role="alert" className="font-sans text-[11px] text-error">
                    {error}
                  </p>
                )}

                {subscribed && (
                  <p role="status" className="font-sans text-[12px] text-sage">
                    You are subscribed. Use code WELCOME15 at checkout for 15% off.
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Policy Row */}
        <div className="mt-14 flex flex-col gap-3 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
            © 2026 MAISON ALBA. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-stone">
            <span>Doha · Toronto</span>
            <Link href="/privacy" className="transition-colors hover:text-espresso">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-espresso">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
