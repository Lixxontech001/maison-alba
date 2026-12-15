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
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, margin: '0px 0px -16px 0px' });
  const visible = immediate || isInView;

  return (
    <span ref={containerRef} className={cn('block', className)}>
      {lines.map((line, index) => (
        <span key={index} className={cn('block overflow-hidden', lineClassName)}>
          {prefersReducedMotion ? (
            <span className="block">{line}</span>
          ) : (
            <motion.span
              className="block"
              initial={{ y: '105%', opacity: 0.01 }}
              animate={
                visible
                  ? { y: '0%', opacity: 1 }
                  : { y: '105%', opacity: 0.01 }
              }
              transition={{
                duration: 0.78,
                delay: delayBase + index * 0.09,
                ease: EDITORIAL_EASE,
              }}
            >
              {line}
            </motion.span>
          )}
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
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={containerRef} className={cn('relative overflow-hidden', className)}>
      {prefersReducedMotion ? (
        <div className={cn('relative h-full w-full', innerClassName)}>{children}</div>
      ) : (
        <motion.div
          style={{ y }}
          className={cn('relative h-full w-full scale-[1.12]', innerClassName)}
        >
          {children}
        </motion.div>
      )}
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
  const prefersReducedMotion = useReducedMotion();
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
        {prefersReducedMotion ? (
          <div
            className={cn(
              'h-full origin-left',
              theme === 'dark' ? 'bg-champagne-light' : 'bg-burgundy',
            )}
            style={{ transform: `scaleX(${clamped / 100})` }}
          />
        ) : (
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: clamped / 100 } : { scaleX: 0 }}
            transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
            className={cn(
              'h-full origin-left',
              theme === 'dark' ? 'bg-champagne-light' : 'bg-burgundy',
            )}
          />
        )}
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
  const prefersReducedMotion = useReducedMotion();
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
      {prefersReducedMotion ? (
        <div
          className={cn(
            'h-full w-full',
            theme === 'dark' ? 'bg-champagne-light/60' : 'bg-champagne/70',
          )}
        />
      ) : (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
          className={cn(
            'h-full w-full origin-center',
            theme === 'dark' ? 'bg-champagne-light/60' : 'bg-champagne/70',
          )}
        />
      )}
    </div>
  );
}

export interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className }: StaggerGridProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: '0px 0px -16px 0px' });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08 },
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
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.56, ease: EDITORIAL_EASE },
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
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: '0px 0px -16px 0px' });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.78, ease: EDITORIAL_EASE }}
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
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.span
      layoutId={layoutId}
      aria-hidden="true"
      transition={{ duration: prefersReducedMotion ? 0 : 0.32, ease: EDITORIAL_EASE }}
      className={className ?? 'absolute inset-x-0 bottom-0 h-[1.5px] bg-champagne'}
    />
  );
}
