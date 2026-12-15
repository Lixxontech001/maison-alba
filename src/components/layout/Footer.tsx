'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { FOOTER_COLUMNS } from '@/data/navigation';
import { CurrencySwitcher } from './CurrencySwitcher';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Footer() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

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
    <footer className="overflow-hidden border-t border-dark-hairline bg-obsidian text-alabaster">
      <div className="mx-auto max-w-[1440px] px-5 pt-14 pb-10 sm:px-8 sm:pt-20 lg:px-12 lg:pt-24">
        {/* Top Row: Brand / Newsletter + Columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Positioning + Newsletter + Sleek Inline Currency */}
          <div className="lg:col-span-5 lg:pr-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F96]">
              Stay Informed
            </p>
            <p className="mt-3 max-w-sm font-serif text-[26px] font-normal leading-[1.2] text-alabaster sm:text-[30px]">
              New releases, clinical studies, and <em className="italic">15% off</em> your
              first order.
            </p>
            <p className="mt-2 font-sans text-[12px] text-[#A89F96]">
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
                    error && 'border-error focus:border-error',
                  )}
                />
                <button
                  type="submit"
                  className="shrink-0 border-b border-alabaster/60 pb-2.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-alabaster transition-colors hover:border-alabaster hover:text-alabaster/80"
                >
                  Join
                </button>
              </div>
              {error && (
                <p role="alert" className="font-sans text-[11px] text-[#E69AA5]">
                  {error}
                </p>
              )}
              {subscribed && (
                <p role="status" className="font-sans text-[12px] text-[#9CC2A8]">
                  Subscribed. Enter code WELCOME15 at checkout for 15% off.
                </p>
              )}
            </form>

            <div className="mt-9">
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A89F96]">
                Currency
              </p>
              <CurrencySwitcher
                variant="inline"
                theme="dark"
                layoutId="footer-currency-underline"
              />
            </div>
          </div>

          {/* Mobile Collapsible Accordions (< lg) */}
          <div className="border-t border-dark-hairline lg:hidden">
            {FOOTER_COLUMNS.map((column) => {
              const isOpen = openMobileGroup === column.heading;
              return (
                <div key={column.heading} className="border-b border-dark-hairline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenMobileGroup((curr) =>
                        curr === column.heading ? null : column.heading,
                      )
                    }
                    className="flex min-h-[54px] w-full items-center justify-between py-3 text-left"
                  >
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-alabaster">
                      {column.heading}
                    </span>
                    {isOpen ? (
                      <Minus size={14} strokeWidth={1.25} className="text-[#A89F96]" />
                    ) : (
                      <Plus size={14} strokeWidth={1.25} className="text-[#A89F96]" />
                    )}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.ul
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.3,
                          ease: EDITORIAL_EASE,
                        }}
                        className="overflow-hidden pb-5 space-y-2.5"
                      >
                        {column.links.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              className="inline-flex min-h-[32px] items-center font-sans text-[13px] text-[#A89F96] transition-colors hover:text-alabaster"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop 3 Link Columns (lg+) */}
          <div className="hidden lg:col-span-7 lg:grid lg:grid-cols-3 lg:gap-10">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="mb-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F96]">
                  {column.heading}
                </h3>
                <ul className="space-y-3">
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

        {/* Sub-Footer Legal & Origin Row */}
        <div className="mt-12 flex flex-col gap-3 border-t border-dark-hairline pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A89F96]">
            © 2026 MAISON ALBA. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A89F96]">
            <span>Doha · Toronto</span>
            <Link href="/privacy" className="transition-colors hover:text-alabaster">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-alabaster">
              Terms
            </Link>
          </div>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Architectural Wordmark */}
      <div
        aria-hidden="true"
        className="w-full overflow-hidden px-2 pb-4 pt-6 sm:pb-6 sm:pt-10"
      >
        <p className="select-none whitespace-nowrap text-center font-serif text-[11vw] font-normal uppercase leading-[0.85] tracking-[0.14em] text-alabaster/12">
          MAISON ALBA
        </p>
      </div>
    </footer>
  );
}
