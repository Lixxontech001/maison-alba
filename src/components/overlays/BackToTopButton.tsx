'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EDITORIAL_EASE } from '@/components/ui/MotionPrimitives';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 600);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25, ease: EDITORIAL_EASE }}
          className="fixed bottom-20 right-4 z-30 flex h-11 w-11 items-center justify-center rounded-none border border-hairline bg-alabaster text-espresso transition-colors hover:border-champagne hover:text-burgundy sm:bottom-5 sm:right-5"
        >
          <ArrowUp size={16} strokeWidth={1.25} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
