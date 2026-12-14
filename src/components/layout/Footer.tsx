'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { CurrencySwitcher } from './CurrencySwitcher';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SHOP_LINKS = [
  { label: 'Shop All Formulations', href: '/shop' },
  { label: 'Cleansers & Essences', href: '/collections/cleansers-essences' },
  { label: 'Clinical Serums & Actives', href: '/collections/clinical-serums-actives' },
  { label: 'Moisturizers & Barrier Balms', href: '/collections/moisturizers-barrier-balms' },
  { label: 'Body & Hammam Rituals', href: '/collections/body-hammam-rituals' },
  { label: 'Curated Sets & Duos', href: '/collections/curated-sets-duos' },
] as const;

const MAISON_LINKS = [
  { label: 'Our Standard', href: '/our-standard' },
  { label: 'Spa & Retail Partners', href: '/partners' },
  { label: 'Clinical Ingredients', href: '/our-standard#glossary' },
  { label: 'Barrier Repair Protocol', href: '/collections/barrier-repair' },
  { label: 'AM / PM Rituals', href: '/collections/am-defense' },
  { label: 'Checkout', href: '/checkout' },
] as const;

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
          {/* Column 1: Brand Statement & Currency Selector */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-block font-serif text-[22px] font-medium uppercase leading-none tracking-[0.22em] text-espresso"
            >
              MAISON ALBA
            </Link>
            <p className="mt-4 max-w-sm font-sans text-[13px] leading-[1.7] text-stone">
              Clean clinical skincare calibrated with botanical apothecary restraint. Formulated
              for barrier integrity, luminosity, and dermal longevity across Doha, the GCC,
              Canada, and North America.
            </p>
            <div className="mt-6 max-w-[280px]">
              <p className="mb-2 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                Display Currency
              </p>
              <CurrencySwitcher variant="inline" />
            </div>
          </div>

          {/* Column 2: Shop */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              Shop
            </h3>
            <ul className="space-y-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Maison */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              Maison
            </h3>
            <ul className="space-y-3">
              {MAISON_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-[13px] text-espresso transition-colors hover:text-burgundy"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter Signup */}
          <div className="lg:col-span-4">
            <h3 className="mb-3 font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
              The Dispatch
            </h3>
            <p className="font-serif text-[22px] font-normal leading-snug text-espresso">
              Receive clinical notes, seasonal rituals, and early release invitations.
            </p>
            <p className="mt-2 font-sans text-[12px] text-stone">
              Enter code WELCOME15 on your first order for 15% courtesy.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-3">
              <div>
                <label
                  htmlFor="footer-newsletter-email"
                  className="mb-2 block font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone"
                >
                  Email Address
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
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
                    placeholder="you@domain.com"
                    autoComplete="email"
                    aria-invalid={error ? true : undefined}
                    className={`h-12 min-w-0 flex-1 rounded-none border bg-crisp px-4 font-sans text-[14px] text-espresso placeholder:text-stone/60 transition-colors focus:border-espresso focus:outline-none ${
                      error ? 'border-error' : 'border-hairline'
                    }`}
                  />
                  <Button type="submit" className="shrink-0">
                    Subscribe
                  </Button>
                </div>
              </div>

              {error && (
                <p role="alert" className="font-sans text-[11px] text-error">
                  {error}
                </p>
              )}

              {subscribed && (
                <p role="status" className="font-sans text-[12px] text-sage">
                  Welcome to the Maison. Your email has been added to our quarterly dispatch.
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Hairline Policy Row */}
        <div className="mt-14 flex flex-col gap-4 border-t border-hairline pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-stone">
            © 2026 MAISON ALBA. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-sans text-[11px] uppercase tracking-[0.14em] text-stone">
            <span>Doha — Msheireb</span>
            <span>Toronto — Yorkville</span>
            <Link href="/our-standard" className="transition-colors hover:text-espresso">
              Formulation Standards
            </Link>
            <Link href="/partners" className="transition-colors hover:text-espresso">
              Trade &amp; Hospitality
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
