'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Cookie } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

const STORAGE_KEY = 'maison-alba-cookie-consent-v1';

interface CookiePrefs {
  essential: true;
  analytics: boolean;
  personalization: boolean;
}

export function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [prefs, setPrefs] = useState<CookiePrefs>({
    essential: true,
    analytics: true,
    personalization: true,
  });
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    const onOpenPrefs = () => {
      setVisible(true);
      setShowPrefs(true);
    };
    window.addEventListener('maison-alba:open-cookie-prefs', onOpenPrefs);

    let timer: number | undefined;
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) {
        timer = window.setTimeout(() => setVisible(true), 1200);
      }
    } catch {
      // Ignore storage errors
    }

    return () => {
      window.removeEventListener('maison-alba:open-cookie-prefs', onOpenPrefs);
      if (timer !== undefined) {
        window.clearTimeout(timer);
      }
    };
  }, []);

  const saveAndClose = (next: CookiePrefs) => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...next, updatedAt: Date.now() }),
      );
    } catch {
      // Ignore storage errors
    }
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="region"
          aria-label="Cookie preferences"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.36, ease: EDITORIAL_EASE }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-champagne/60 bg-alabaster px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:px-8 sm:py-4 lg:px-12"
        >
          <div className="mx-auto max-w-[1440px]">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
              <div className="flex items-start gap-2.5 sm:gap-3">
                <Cookie
                  size={15}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-champagne"
                />
                <p className="font-sans text-[11.5px] leading-[1.45] text-stone sm:text-[12.5px] sm:leading-[1.55]">
                  We use essential cookies for your bag and currency, plus optional cookies to
                  improve your visit.{' '}
                  <Link
                    href="/privacy"
                    className="text-espresso underline underline-offset-4 transition-colors hover:text-burgundy"
                  >
                    Privacy
                  </Link>
                  <span className="mx-1.5 text-hairline sm:hidden">·</span>
                  <button
                    type="button"
                    onClick={() => setShowPrefs((prev) => !prev)}
                    className="inline font-mono text-[9.5px] uppercase tracking-[0.12em] text-espresso underline underline-offset-4 transition-colors hover:text-burgundy sm:hidden"
                  >
                    {showPrefs ? 'Hide' : 'Options'}
                  </button>
                </p>
              </div>

              <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap sm:gap-2.5 lg:shrink-0">
                <button
                  type="button"
                  onClick={() => setShowPrefs((prev) => !prev)}
                  className="hidden h-10 items-center px-3 font-mono text-[10px] uppercase tracking-[0.14em] text-espresso underline underline-offset-4 transition-colors hover:text-burgundy sm:inline-flex"
                >
                  {showPrefs ? 'Hide Options' : 'Preferences'}
                </button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="h-9 w-full sm:h-10 sm:w-auto"
                  onClick={() =>
                    saveAndClose({
                      essential: true,
                      analytics: false,
                      personalization: false,
                    })
                  }
                >
                  Essential Only
                </Button>
                <Button
                  variant="primary"
                  size="sm"
                  className="h-9 w-full sm:h-10 sm:w-auto"
                  onClick={() =>
                    saveAndClose({
                      essential: true,
                      analytics: true,
                      personalization: true,
                    })
                  }
                >
                  Accept All
                </Button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showPrefs && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: EDITORIAL_EASE }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 grid grid-cols-1 gap-4 border-t border-hairline pt-4 sm:grid-cols-3">
                    <div className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border border-sage bg-sage text-alabaster"
                      >
                        <Check size={10} strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-espresso">
                          Essential · Always On
                        </p>
                        <p className="mt-0.5 font-sans text-[11.5px] text-stone">
                          Required for cart, wishlist, and currency.
                        </p>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={prefs.analytics}
                        onChange={(e) =>
                          setPrefs((prev) => ({ ...prev, analytics: e.target.checked }))
                        }
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors',
                          prefs.analytics
                            ? 'border-burgundy bg-burgundy text-alabaster'
                            : 'border-espresso/40 bg-transparent',
                        )}
                      >
                        {prefs.analytics && <Check size={10} strokeWidth={1.75} />}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-espresso">
                          Analytics
                        </p>
                        <p className="mt-0.5 font-sans text-[11.5px] text-stone">
                          Helps us understand which products people love.
                        </p>
                      </div>
                    </label>

                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={prefs.personalization}
                        onChange={(e) =>
                          setPrefs((prev) => ({
                            ...prev,
                            personalization: e.target.checked,
                          }))
                        }
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border transition-colors',
                          prefs.personalization
                            ? 'border-burgundy bg-burgundy text-alabaster'
                            : 'border-espresso/40 bg-transparent',
                        )}
                      >
                        {prefs.personalization && <Check size={10} strokeWidth={1.75} />}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-espresso">
                          Personalization
                        </p>
                        <p className="mt-0.5 font-sans text-[11.5px] text-stone">
                          Remembers your preferences and welcome offers.
                        </p>
                      </div>
                    </label>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => saveAndClose(prefs)}
                    >
                      Save Preferences
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
