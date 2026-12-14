'use client';

import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  side?: 'left' | 'right';
  footer?: ReactNode;
  children: ReactNode;
  maxWidthClass?: string;
  bodyClassName?: string;
}

export function Drawer({
  isOpen,
  onClose,
  title,
  eyebrow,
  side = 'right',
  footer,
  children,
  maxWidthClass = 'max-w-[440px]',
  bodyClassName,
}: DrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const offscreenX = side === 'right' ? '100%' : '-100%';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          {/* Scrim */}
          <motion.button
            type="button"
            aria-label="Close panel"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.3,
              ease: EDITORIAL_EASE,
            }}
            className="fixed inset-0 h-full w-full cursor-default bg-espresso/40"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={prefersReducedMotion ? { opacity: 0 } : { x: offscreenX }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: offscreenX }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.38,
              ease: EDITORIAL_EASE,
            }}
            className={cn(
              'fixed top-0 z-10 flex h-[100dvh] w-full flex-col rounded-none bg-alabaster text-espresso',
              side === 'right' ? 'right-0 border-l border-hairline' : 'left-0 border-r border-hairline',
              maxWidthClass,
            )}
          >
            {/* Sticky 64px Header */}
            <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-hairline px-5 sm:px-6">
              <div className="min-w-0">
                {eyebrow && (
                  <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                    {eyebrow}
                  </p>
                )}
                <h2 className="truncate font-serif text-[22px] font-normal leading-tight text-espresso">
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={`Close ${title}`}
                className="-mr-2 flex h-11 w-11 shrink-0 items-center justify-center rounded-none text-espresso transition-colors hover:text-burgundy"
              >
                <X size={20} strokeWidth={1.25} aria-hidden="true" />
              </button>
            </header>

            {/* Scrollable Body */}
            <div className={cn('flex-1 overflow-y-auto px-5 py-5 sm:px-6', bodyClassName)}>
              {children}
            </div>

            {/* Optional Sticky Footer */}
            {footer && (
              <footer className="shrink-0 border-t border-hairline bg-alabaster px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
                {footer}
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
