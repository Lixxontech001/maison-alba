'use client';

import {
  useState,
  type FocusEvent,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
  type ReactNode,
} from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronDown } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { cn } from '@/lib/utils';

function FieldError({ error, id }: { error?: string; id: string }) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <AnimatePresence initial={false}>
      {error && (
        <motion.p
          key="err"
          id={`${id}-error`}
          role="alert"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EDITORIAL_EASE }}
          className="mt-1.5 font-sans text-[11px] text-error"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function FocusSheen({ focused }: { focused: boolean }) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] overflow-hidden">
      <motion.span
        initial={false}
        animate={
          focused
            ? { x: ['-100%', '100%'], opacity: [0, 1, 0] }
            : { x: '-100%', opacity: 0 }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: EDITORIAL_EASE }}
        className="block h-full w-full bg-gradient-to-r from-transparent via-champagne-light to-transparent"
      />
    </span>
  );
}

function ValidBadge({ visible }: { visible: boolean }) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <AnimatePresence initial={false}>
      {visible && (
        <motion.span
          key="valid-check"
          aria-hidden="true"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.65 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.65 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EDITORIAL_EASE }}
          className="pointer-events-none absolute right-3.5 top-1/2 flex h-5 w-5 -translate-y-1/2 items-center justify-center border border-sage/35 bg-sage/10 text-sage"
        >
          <Check size={11} strokeWidth={1.75} />
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export interface LuxuryInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  showValid?: boolean;
  wrapperClassName?: string;
}

export function LuxuryInput({
  id,
  label,
  error,
  hint,
  showValid = false,
  value,
  defaultValue,
  onFocus,
  onBlur,
  className,
  wrapperClassName,
  ...props
}: LuxuryInputProps) {
  const [focused, setFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  const hasValue =
    value !== undefined
      ? String(value).length > 0
      : defaultValue !== undefined
        ? String(defaultValue).length > 0
        : false;
  const isFloated = focused || hasValue;
  const isValidShown = showValid && hasValue && !error;

  const handleFocus = (event: FocusEvent<HTMLInputElement>) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <div className={wrapperClassName}>
      <div
        className={cn(
          'relative h-[58px] overflow-hidden rounded-none border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          error
            ? 'border-error bg-crisp'
            : focused
              ? 'border-burgundy bg-crisp shadow-[0_10px_28px_-18px_rgba(62,14,24,0.35)]'
              : 'border-[#DDD4C7] bg-[#F7F3EC] hover:border-champagne',
        )}
      >
        <FocusSheen focused={focused} />

        <input
          id={id}
          value={value}
          defaultValue={defaultValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={focused && !hasValue ? hint : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'h-full w-full rounded-none bg-transparent pl-4 pt-5 pb-1.5 font-sans text-[16px] leading-snug text-espresso placeholder:text-stone/45 focus:outline-none sm:text-[14px]',
            isValidShown ? 'pr-11' : 'pr-4',
            className,
          )}
          {...props}
        />

        <motion.label
          htmlFor={id}
          initial={false}
          animate={
            isFloated
              ? { y: -12, scale: 0.72 }
              : { y: 0, scale: 1 }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EDITORIAL_EASE }}
          className={cn(
            'pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 origin-left truncate pr-4 font-sans text-[14px] tracking-[0.01em] transition-colors duration-200',
            isFloated && 'font-mono uppercase tracking-[0.16em]',
            isFloated
              ? error
                ? 'text-error'
                : focused
                  ? 'text-burgundy'
                  : 'text-stone'
              : 'text-stone',
          )}
        >
          {label}
        </motion.label>

        <ValidBadge visible={isValidShown} />

        {/* Champagne Gold / Error animated bottom rule */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: error || focused ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease: EDITORIAL_EASE }}
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left',
            error ? 'bg-error' : 'bg-gradient-to-r from-burgundy via-champagne to-champagne-light',
          )}
        />
      </div>

      <FieldError error={error} id={id} />
    </div>
  );
}

export interface LuxurySelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> {
  id: string;
  label: string;
  error?: string;
  wrapperClassName?: string;
  children: ReactNode;
}

export function LuxurySelect({
  id,
  label,
  error,
  onFocus,
  onBlur,
  className,
  wrapperClassName,
  children,
  ...props
}: LuxurySelectProps) {
  const [focused, setFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  const handleFocus = (event: FocusEvent<HTMLSelectElement>) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLSelectElement>) => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <div className={wrapperClassName}>
      <div
        className={cn(
          'relative h-[58px] overflow-hidden rounded-none border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          error
            ? 'border-error bg-crisp'
            : focused
              ? 'border-burgundy bg-crisp shadow-[0_10px_28px_-18px_rgba(62,14,24,0.35)]'
              : 'border-[#DDD4C7] bg-[#F7F3EC] hover:border-champagne',
        )}
      >
        <FocusSheen focused={focused} />

        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-4 top-2 font-mono text-[9.5px] uppercase tracking-[0.15em] transition-colors duration-200',
            error ? 'text-error' : focused ? 'text-burgundy' : 'text-stone',
          )}
        >
          {label}
        </label>

        <select
          id={id}
          onFocus={handleFocus}
          onBlur={handleBlur}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'h-full w-full cursor-pointer appearance-none rounded-none bg-transparent pl-4 pr-10 pt-5 pb-1.5 font-sans text-[16px] leading-snug text-espresso focus:outline-none sm:text-[14px]',
            className,
          )}
          {...props}
        >
          {children}
        </select>

        <ChevronDown
          size={15}
          strokeWidth={1.25}
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 transition-transform duration-300',
            focused ? 'rotate-180 text-burgundy' : 'text-stone',
          )}
        />

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: error || focused ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease: EDITORIAL_EASE }}
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left',
            error ? 'bg-error' : 'bg-gradient-to-r from-burgundy via-champagne to-champagne-light',
          )}
        />
      </div>

      <FieldError error={error} id={id} />
    </div>
  );
}

export interface LuxuryTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}

export function LuxuryTextarea({
  id,
  label,
  error,
  hint,
  value,
  defaultValue,
  onFocus,
  onBlur,
  rows = 4,
  className,
  wrapperClassName,
  ...props
}: LuxuryTextareaProps) {
  const [focused, setFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion() === true;

  const hasValue =
    value !== undefined
      ? String(value).length > 0
      : defaultValue !== undefined
        ? String(defaultValue).length > 0
        : false;
  const isFloated = focused || hasValue;

  const handleFocus = (event: FocusEvent<HTMLTextAreaElement>) => {
    setFocused(true);
    onFocus?.(event);
  };

  const handleBlur = (event: FocusEvent<HTMLTextAreaElement>) => {
    setFocused(false);
    onBlur?.(event);
  };

  return (
    <div className={wrapperClassName}>
      <div
        className={cn(
          'relative overflow-hidden rounded-none border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          error
            ? 'border-error bg-crisp'
            : focused
              ? 'border-burgundy bg-crisp shadow-[0_10px_28px_-18px_rgba(62,14,24,0.35)]'
              : 'border-[#DDD4C7] bg-[#F7F3EC] hover:border-champagne',
        )}
      >
        <FocusSheen focused={focused} />

        <textarea
          id={id}
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={focused && !hasValue ? hint : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'block w-full resize-y rounded-none bg-transparent px-4 pt-7 pb-3 font-sans text-[16px] leading-[1.6] text-espresso placeholder:text-stone/45 focus:outline-none sm:text-[14px]',
            className,
          )}
          {...props}
        />

        <motion.label
          htmlFor={id}
          initial={false}
          animate={
            isFloated
              ? { y: -8, scale: 0.72 }
              : { y: 0, scale: 1 }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EDITORIAL_EASE }}
          className={cn(
            'pointer-events-none absolute left-4 top-4 origin-left font-sans text-[14px] transition-colors duration-200',
            isFloated && 'font-mono uppercase tracking-[0.16em]',
            isFloated
              ? error
                ? 'text-error'
                : focused
                  ? 'text-burgundy'
                  : 'text-stone'
              : 'text-stone',
          )}
        >
          {label}
        </motion.label>

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: error || focused ? 1 : 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.34, ease: EDITORIAL_EASE }}
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left',
            error ? 'bg-error' : 'bg-gradient-to-r from-burgundy via-champagne to-champagne-light',
          )}
        />
      </div>

      <FieldError error={error} id={id} />
    </div>
  );
}
