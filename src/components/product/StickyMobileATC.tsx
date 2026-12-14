'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Price } from '@/components/ui/Price';
import { EDITORIAL_EASE } from '@/components/ui/Reveal';

export interface StickyMobileATCProps {
  visible: boolean;
  productTitle: string;
  volumeShort: string;
  priceUsd: number;
  purchaseModeLabel?: string;
  onAddToBag: () => void;
}

export function StickyMobileATC({
  visible,
  productTitle,
  volumeShort,
  priceUsd,
  purchaseModeLabel,
  onAddToBag,
}: StickyMobileATCProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
          animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: EDITORIAL_EASE }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-alabaster px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate font-serif text-[15px] font-medium leading-tight text-espresso">
                {productTitle}
              </p>
              <div className="mt-0.5 flex items-center gap-2 font-sans text-[11px] text-stone">
                <span>
                  {volumeShort}
                  {purchaseModeLabel ? ` · ${purchaseModeLabel}` : ''}
                </span>
                <Price
                  amountUsd={priceUsd}
                  className="font-sans text-[13px] font-medium text-espresso"
                />
              </div>
            </div>

            <Button variant="primary" onClick={onAddToBag} className="shrink-0 px-5">
              Add to Bag
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
