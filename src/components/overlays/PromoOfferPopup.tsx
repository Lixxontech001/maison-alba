'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Sparkles, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

const STORAGE_KEY = 'maison-alba-promo-tab-v1';

const OFFERS = [
  {
    code: 'WELCOME15' as const,
    headline: '15% Off Your First Order',
    detail: 'Plus a free mini serum & samples tucked inside.',
  },
  {
    code: 'LUXURY10' as const,
    headline: '10% Off Any Order',
    detail: 'Works on gift boxes, sets, and favorites.',
  },
];

export function PromoOfferPopup() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const applyPromoCode = useCartStore((state) => state.applyPromoCode);

  useEffect(() => {
    if (pathname === '/checkout') {
      return;
    }
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === 'dismissed') {
        return;
      }
    } catch {
      // Ignore storage errors
    }

    const timer = window.setTimeout(() => setVisible(true), 2200);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const dismiss = () => {
    setVisible(false);
    setExpanded(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, 'dismissed');
    } catch {
      // Ignore storage errors
    }
  };

  const handleApply = (code: 'WELCOME15' | 'LUXURY10') => {
    const res = applyPromoCode(code);
    if (res.valid) {
      setAppliedCode(code);
      window.setTimeout(() => setAppliedCode(null), 2000);
    }
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      window.setTimeout(() => setCopiedCode(null), 1600);
    } catch {
      setCopiedCode(null);
    }
  };

  if (pathname === '/checkout') {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 z-30 hidden sm:block">
      <AnimatePresence mode="wait" initial={false}>
        {visible && !expanded && (
          <motion.div
            key="promo-tab"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.3, ease: EDITORIAL_EASE }}
            className="flex items-stretch border border-champagne/55 bg-burgundy text-alabaster"
          >
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="flex h-10 items-center gap-2 px-4 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne-sheen transition-colors hover:bg-burgundy-dark"
            >
              <Sparkles size={12} strokeWidth={1.25} aria-hidden="true" />
              <span>15% Off · Offers</span>
            </button>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Hide promo offers"
              className="flex h-10 w-9 items-center justify-center border-l border-burgundy-border text-alabaster/75 transition-colors hover:bg-burgundy-dark hover:text-alabaster"
            >
              <X size={13} strokeWidth={1.25} aria-hidden="true" />
            </button>
          </motion.div>
        )}

        {visible && expanded && (
          <motion.div
            key="promo-card"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: EDITORIAL_EASE }}
            className="w-[312px] border border-champagne/55 bg-alabaster text-espresso"
          >
            <div className="flex items-center justify-between border-b border-burgundy-border bg-burgundy px-4 py-3 text-alabaster">
              <p className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne-sheen">
                <Sparkles size={12} strokeWidth={1.25} aria-hidden="true" />
                Current Offers
              </p>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Minimize offers panel"
                className="flex h-7 w-7 items-center justify-center text-alabaster/80 transition-colors hover:text-alabaster"
              >
                <X size={14} strokeWidth={1.25} aria-hidden="true" />
              </button>
            </div>

            <div className="divide-y divide-hairline px-4 py-2">
              {OFFERS.map((offer) => (
                <div key={offer.code} className="py-3.5">
                  <p className="font-serif text-[17px] leading-snug text-espresso">
                    {offer.headline}
                  </p>
                  <p className="mt-0.5 font-sans text-[11.5px] leading-[1.45] text-stone">
                    {offer.detail}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between gap-2 border border-hairline bg-sand/70 px-3 py-2">
                    <span className="font-mono text-[12px] font-medium tracking-[0.14em] text-burgundy">
                      {offer.code}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCopy(offer.code)}
                        className="inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.12em] text-stone transition-colors hover:text-espresso"
                      >
                        {copiedCode === offer.code ? (
                          <>
                            <Check size={10} strokeWidth={1.5} aria-hidden="true" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={10} strokeWidth={1.25} aria-hidden="true" />
                            Copy
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleApply(offer.code)}
                        className="border-b border-burgundy pb-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] text-burgundy transition-opacity hover:opacity-75"
                      >
                        {appliedCode === offer.code ? 'Applied' : 'Apply'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
