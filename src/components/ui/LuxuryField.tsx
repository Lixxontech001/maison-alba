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
import { ChevronDown } from 'lucide-react';
import { EDITORIAL_EASE } from './MotionPrimitives';
import { cn } from '@/lib/utils';

function FieldError({ error, id }: { error?: string; id: string }) {
  const prefersReducedMotion = useReducedMotion();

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
          transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EDITORIAL_EASE }}
          className="mt-1.5 font-sans text-[11px] text-error"
        >
          {error}
        </motion.p>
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
  wrapperClassName?: string;
}

export function LuxuryInput({
  id,
  label,
  error,
  hint,
  value,
  defaultValue,
  onFocus,
  onBlur,
  className,
  wrapperClassName,
  ...props
}: LuxuryInputProps) {
  const [focused, setFocused] = useState(false);

  const hasValue =
    value !== undefined
      ? String(value).length > 0
      : defaultValue !== undefined
        ? String(defaultValue).length > 0
        : false;
  const isFloated = focused || hasValue;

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
          'relative h-[56px] rounded-none border transition-colors duration-200',
          error
            ? 'border-error bg-crisp'
            : focused
              ? 'border-burgundy bg-crisp'
              : 'border-[#DDD4C7] bg-[#F7F3EC] hover:border-champagne/70',
        )}
      >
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
            'h-full w-full rounded-none bg-transparent px-4 pt-5 pb-1.5 font-sans text-[16px] leading-snug text-espresso placeholder:text-stone/45 focus:outline-none sm:text-[14px]',
            className,
          )}
          {...props}
        />

        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-4 origin-left truncate pr-4 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isFloated
              ? 'top-2 font-mono text-[9.5px] uppercase tracking-[0.14em]'
              : 'top-1/2 -translate-y-1/2 font-sans text-[14px] tracking-normal text-stone',
            isFloated && (error ? 'text-error' : focused ? 'text-burgundy' : 'text-stone'),
          )}
        >
          {label}
        </label>

        {/* Champagne Gold / Burgundy bottom focus sweep */}
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-0 -bottom-[1px] h-[1.5px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            error ? 'scale-x-100 bg-error' : focused ? 'scale-x-100 bg-champagne' : 'scale-x-0 bg-champagne',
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
          'relative h-[56px] rounded-none border transition-colors duration-200',
          error
            ? 'border-error bg-crisp'
            : focused
              ? 'border-burgundy bg-crisp'
              : 'border-[#DDD4C7] bg-[#F7F3EC] hover:border-champagne/70',
        )}
      >
        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-4 top-2 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors duration-200',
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
            'pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 transition-colors',
            focused ? 'text-burgundy' : 'text-stone',
          )}
        />

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-0 -bottom-[1px] h-[1.5px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            error ? 'scale-x-100 bg-error' : focused ? 'scale-x-100 bg-champagne' : 'scale-x-0 bg-champagne',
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
          'relative rounded-none border transition-colors duration-200',
          error
            ? 'border-error bg-crisp'
            : focused
              ? 'border-burgundy bg-crisp'
              : 'border-[#DDD4C7] bg-[#F7F3EC] hover:border-champagne/70',
        )}
      >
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
            'block w-full resize-y rounded-none bg-transparent px-4 pt-6 pb-3 font-sans text-[16px] leading-[1.6] text-espresso placeholder:text-stone/45 focus:outline-none sm:text-[14px]',
            className,
          )}
          {...props}
        />

        <label
          htmlFor={id}
          className={cn(
            'pointer-events-none absolute left-4 origin-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
            isFloated
              ? 'top-2 font-mono text-[9.5px] uppercase tracking-[0.14em]'
              : 'top-4 font-sans text-[14px] tracking-normal text-stone',
            isFloated && (error ? 'text-error' : focused ? 'text-burgundy' : 'text-stone'),
          )}
        >
          {label}
        </label>

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-x-0 -bottom-[1px] h-[1.5px] origin-left transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
            error ? 'scale-x-100 bg-error' : focused ? 'scale-x-100 bg-champagne' : 'scale-x-0 bg-champagne',
          )}
        />
      </div>

      <FieldError error={error} id={id} />
    </div>
  );
}
