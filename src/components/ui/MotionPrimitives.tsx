'use client';

import { useRef, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import { cn } from '@/lib/utils';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export interface MaskRevealProps {
  lines: ReactNode[];
  immediate?: boolean;
  className?: string;
  lineClassName?: string;
  delayBase?: number;
}

export function MaskReveal({
  lines,
  immediate = false,
  className,
  lineClassName,
  delayBase = 0,
}: MaskRevealProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const isInView = useInView(containerRef, { once: true, margin: '0px 0px -16px 0px' });
  const visible = immediate || isInView || prefersReducedMotion;

  return (
    <span ref={containerRef} className={cn('block', className)}>
      {lines.map((line, index) => (
        <span key={index} className={cn('block overflow-hidden', lineClassName)}>
          <motion.span
            className="block"
            initial={{ y: '105%', opacity: 0.01 }}
            animate={
              visible
                ? { y: '0%', opacity: 1 }
                : { y: '105%', opacity: 0.01 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.78,
              delay: prefersReducedMotion ? 0 : delayBase + index * 0.09,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

export function ParallaxFrame({
  children,
  className,
  innerClassName,
}: ParallaxFrameProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={containerRef} className={cn('relative overflow-hidden', className)}>
      <motion.div
        style={prefersReducedMotion ? undefined : { y }}
        className={cn(
          'relative h-full w-full',
          !prefersReducedMotion && 'scale-[1.12]',
          innerClassName,
        )}
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface ClinicalStatBarProps {
  percentage: number;
  label?: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export function ClinicalStatBar({
  percentage,
  label,
  theme = 'light',
  className,
}: ClinicalStatBarProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const isInView = useInView(containerRef, { once: true, margin: '0px 0px -16px 0px' });
  const clamped = Math.max(0, Math.min(100, percentage));

  return (
    <div ref={containerRef} className={cn('space-y-2', className)}>
      <div className="flex items-baseline justify-between gap-3">
        {label ? (
          <span
            className={cn(
              'font-sans text-[12px] leading-snug',
              theme === 'dark' ? 'text-alabaster/85' : 'text-stone',
            )}
          >
            {label}
          </span>
        ) : (
          <span />
        )}
        <span
          className={cn(
            'shrink-0 font-mono text-[13px] font-medium tabular-nums',
            theme === 'dark' ? 'text-champagne-light' : 'text-burgundy',
          )}
        >
          {clamped}%
        </span>
      </div>

      <div
        className={cn(
          'h-[2px] w-full overflow-hidden',
          theme === 'dark' ? 'bg-burgundy-border' : 'bg-hairline',
        )}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={
            isInView || prefersReducedMotion
              ? { scaleX: clamped / 100 }
              : { scaleX: 0 }
          }
          transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease: EDITORIAL_EASE }}
          className={cn(
            'h-full origin-left',
            theme === 'dark' ? 'bg-champagne-light' : 'bg-burgundy',
          )}
        />
      </div>
    </div>
  );
}

export interface SilkDividerProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export function SilkDivider({ theme = 'light', className }: SilkDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const isInView = useInView(ref, { once: true, margin: '0px 0px -12px 0px' });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        'relative h-[1px] w-full overflow-hidden',
        theme === 'dark' ? 'bg-burgundy-border' : 'bg-hairline',
        className,
      )}
    >
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView || prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.95, ease: EDITORIAL_EASE }}
        className={cn(
          'h-full w-full origin-center',
          theme === 'dark' ? 'bg-champagne-light/60' : 'bg-champagne/70',
        )}
      />
    </div>
  );
}

export interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className }: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const isInView = useInView(ref, { once: true, margin: '0px 0px -16px 0px' });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView || prefersReducedMotion ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: prefersReducedMotion ? 0 : 0.08 },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

export function StaggerItem({ children, className }: StaggerItemProps) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: prefersReducedMotion ? 0 : 0.56, ease: EDITORIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface ImageRevealProps {
  children: ReactNode;
  className?: string;
}

export function ImageReveal({ children, className }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const isInView = useInView(ref, { once: true, margin: '0px 0px -16px 0px' });

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={
          isInView || prefersReducedMotion
            ? { opacity: 1, scale: 1 }
            : { opacity: 0, scale: 1.05 }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 0.78, ease: EDITORIAL_EASE }}
        className="relative h-full w-full"
      >
        {children}
      </motion.div>
    </div>
  );
}

export interface SlidingTabUnderlineProps {
  layoutId?: string;
  className?: string;
}

export function SlidingTabUnderline({
  layoutId = 'active-tab-indicator',
  className,
}: SlidingTabUnderlineProps) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.span
      layoutId={layoutId}
      aria-hidden="true"
      transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: EDITORIAL_EASE }}
      className={className ?? 'absolute inset-x-0 bottom-0 h-[1.5px] bg-champagne'}
    />
  );
}
