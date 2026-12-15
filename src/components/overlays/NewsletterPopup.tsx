'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Gift, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useUIStore } from '@/store/useUIStore';
import { useCartStore } from '@/store/useCartStore';
import { Button } from '@/components/ui/Button';
import { LuxuryInput } from '@/components/ui/LuxuryField';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

const STORAGE_KEY = 'maison-alba-newsletter-popup-v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POPUP_DELAY_MS = 6500;
const DISMISS_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export function NewsletterPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [claimed, setClaimed] = useState(false);
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  const cartOpen = useUIStore((state) => state.cartOpen);
  const searchOpen = useUIStore((state) => state.searchOpen);
  const mobileNavOpen = useUIStore((state) => state.mobileNavOpen);
  const wishlistOpen = useUIStore((state) => state.wishlistOpen);
  const mobileFiltersOpen = useUIStore((state) => state.mobileFiltersOpen);
  const applyPromoCode = useCartStore((state) => state.applyPromoCode);

  const anyDrawerOpen =
    cartOpen || searchOpen || mobileNavOpen || wishlistOpen || mobileFiltersOpen;

  useEffect(() => {
    if (pathname === '/checkout') {
      return;
    }

    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { status?: string; ts?: number };
        if (parsed.status === 'subscribed') {
          return;
        }
        if (parsed.ts && Date.now() - parsed.ts < DISMISS_TTL_MS) {
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (anyDrawerOpen && open) {
      setOpen(false);
    }
  }, [anyDrawerOpen, open]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        try {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ status: claimed ? 'subscribed' : 'dismissed', ts: Date.now() }),
          );
        } catch {
          // Ignore storage errors
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, claimed]);

  const handleDismiss = () => {
    setOpen(false);
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status: claimed ? 'subscribed' : 'dismissed', ts: Date.now() }),
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setClaimed(true);
    applyPromoCode('WELCOME15');
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ status: 'subscribed', ts: Date.now() }),
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('WELCOME15');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && pathname !== '/checkout' && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-gift-heading"
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Scrim */}
          <motion.button
            type="button"
            aria-label="Close welcome offer"
            onClick={handleDismiss}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
            className="fixed inset-0 h-full w-full cursor-default bg-espresso/45"
          />

          {/* Modal Card */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 18, scale: 0.98 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 12, scale: 0.98 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: EDITORIAL_EASE }}
            className="relative z-10 grid w-full max-w-[780px] grid-cols-1 overflow-hidden border border-champagne/45 bg-alabaster md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Close popup"
              className="absolute right-2 top-2 z-20 flex h-11 w-11 items-center justify-center bg-alabaster/90 text-espresso transition-colors hover:text-burgundy"
            >
              <X size={18} strokeWidth={1.25} aria-hidden="true" />
            </button>

            {/* Left Editorial Visual */}
            <div className="relative hidden bg-sand md:col-span-5 md:block">
              <Image
                src="/images/pexels/pexels-4857813.jpg"
                alt="Amber serum bottle with dried botanical leaves on marble"
                fill
                sizes="340px"
                className="object-cover"
              />
            </div>

            {/* Right Form Copy */}
            <div className="flex flex-col justify-center px-6 py-9 sm:px-9 sm:py-11 md:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-champagne">
                <Gift size={13} strokeWidth={1.25} aria-hidden="true" />
                A Welcome Gift
              </p>

              <AnimatePresence mode="wait" initial={false}>
                {claimed ? (
                  <motion.div
                    key="claimed"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EDITORIAL_EASE }}
                    className="mt-4"
                  >
                    <h2
                      id="welcome-gift-heading"
                      className="font-serif text-[30px] font-normal leading-[1.1] text-espresso sm:text-[34px]"
                    >
                      Your gift is <em className="italic">unlocked.</em>
                    </h2>
                    <p className="mt-3 font-sans text-[13.5px] leading-[1.6] text-stone">
                      We applied <strong className="font-medium text-espresso">WELCOME15</strong>{' '}
                      to your bag for 15% off, plus a free travel-size serum on your first
                      order.
                    </p>

                    <div className="mt-6 flex items-center justify-between border border-champagne bg-sand/70 px-4 py-3">
                      <span className="font-mono text-[15px] font-medium tracking-[0.16em] text-burgundy">
                        WELCOME15
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-espresso transition-colors hover:text-burgundy"
                      >
                        {copied ? (
                          <>
                            <Check size={12} strokeWidth={1.5} aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} strokeWidth={1.25} aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <Button
                      variant="primary"
                      fullWidth
                      className="mt-6"
                      onClick={handleDismiss}
                    >
                      Continue Shopping
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EDITORIAL_EASE }}
                    className="mt-4"
                  >
                    <h2
                      id="welcome-gift-heading"
                      className="font-serif text-[29px] font-normal leading-[1.1] tracking-[-0.02em] text-espresso sm:text-[34px]"
                    >
                      Get <em className="italic">15% Off</em> + a Free Mini Serum.
                    </h2>
                    <p className="mt-3 font-sans text-[13.5px] leading-[1.6] text-stone">
                      Drop your email for an instant 15% off code, early access to seasonal
                      sets, and a complimentary mini serum inside your first box.
                    </p>

                    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-3.5">
                      <LuxuryInput
                        id="newsletter-popup-email"
                        label="Your Email Address"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) {
                            setError(null);
                          }
                        }}
                        hint="you@domain.com"
                        showValid={EMAIL_PATTERN.test(email.trim())}
                        error={error ?? undefined}
                        autoComplete="email"
                      />

                      <Button type="submit" variant="primary" fullWidth>
                        Claim My Gift
                      </Button>
                    </form>

                    <button
                      type="button"
                      onClick={handleDismiss}
                      className="mt-4 block w-full text-center font-sans text-[11px] text-stone underline underline-offset-4 transition-colors hover:text-espresso"
                    >
                      No thanks, continue shopping
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
