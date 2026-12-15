'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import {
  ClinicalStatBar,
  EDITORIAL_EASE,
  MaskReveal,
  ParallaxFrame,
} from '@/components/ui/MotionPrimitives';

const RITUAL_STEPS = [
  {
    number: '01',
    title: 'Cleanse',
    detail: 'pH-balanced gels & micellar oils',
    href: '/collections/cleansers-essences',
  },
  {
    number: '02',
    title: 'Treat',
    detail: 'Disclosed actives & cellular peptides',
    href: '/collections/clinical-serums-actives',
  },
  {
    number: '03',
    title: 'Seal',
    detail: 'Ceramide emulsions & night balms',
    href: '/collections/moisturizers-barrier-balms',
  },
] as const;

export function PhilosophySplit() {
  const ritualLineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() === true;
  const ritualLineInView = useInView(ritualLineRef, {
    once: true,
    margin: '0px 0px -16px 0px',
  });

  return (
    <section
      aria-labelledby="philosophy-heading"
      className="border-y border-burgundy-border bg-burgundy text-alabaster"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <ParallaxFrame className="min-h-[380px] w-full bg-sand lg:min-h-[620px]">
          <Image
            src="/images/editorial/our-standard-bespoke.jpg"
            alt="Golden clinical serum suspended from a glass pipette above a beaker beside cream, dried rose bud, and velvet burgundy linen"
            fill
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
        </ParallaxFrame>

        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-20 lg:py-24">
          <p className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-champagne-light">
            <span aria-hidden="true" className="block h-[1px] w-5 bg-champagne-light" />
            How We Make It
          </p>

          <h2
            id="philosophy-heading"
            className="mt-4 max-w-lg font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.02em] text-alabaster sm:text-[44px]"
          >
            <MaskReveal
              lines={[
                'Strong Results.',
                <em key="barrier" className="italic text-champagne-sheen">
                  Gentle on Skin.
                </em>,
              ]}
            />
          </h2>

          <p className="mt-5 max-w-lg font-sans text-[14px] leading-[1.7] text-alabaster/80">
            Powerful ingredients only work well when your skin feels calm. Every bottle
            pairs clear, proven percentages with soothing ceramides and cold-pressed oils—no
            added perfume, no harsh fillers.
          </p>

          <div className="mt-9 max-w-lg space-y-5 border-t border-burgundy-border pt-7">
            <ClinicalStatBar
              percentage={94}
              label="Reported visibly brighter tone after 28 days"
              theme="dark"
            />
            <ClinicalStatBar
              percentage={20}
              label="Stabilized L-Ascorbic standard in daily Vitamin C serum"
              theme="dark"
            />
            <p className="border-t border-burgundy-border pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-champagne-light/90">
              0% Synthetic Fragrance · 0% Cyclic Silicones · 0% Drying Alcohols
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-7">
            <Button href="/our-standard" variant="secondary-light">
              Our Standard
            </Button>
            <Button
              href="/ingredients"
              variant="editorial"
              className="border-champagne-light/50 text-alabaster hover:border-champagne-light hover:text-champagne-sheen"
            >
              Ingredient Glossary
            </Button>
          </div>
        </div>
      </div>

      {/* 3-Step Clinical Ritual Strip with Animated Champagne Gold Connecting Line */}
      <div className="border-t border-burgundy-border">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
          <div className="relative">
            {/* Desktop connecting champagne rule */}
            <div
              ref={ritualLineRef}
              aria-hidden="true"
              className="absolute left-0 right-0 top-[11px] hidden h-[1px] bg-burgundy-border md:block"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={
                  ritualLineInView || prefersReducedMotion
                    ? { scaleX: 1 }
                    : { scaleX: 0 }
                }
                transition={{ duration: prefersReducedMotion ? 0 : 1.1, ease: EDITORIAL_EASE }}
                className="h-full w-full origin-left bg-champagne-light/70"
              />
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
              {RITUAL_STEPS.map((step) => (
                <Link
                  key={step.number}
                  href={step.href}
                  className="group relative flex flex-col items-start md:pr-6"
                >
                  <span className="relative z-10 inline-flex items-center gap-3 bg-burgundy pr-4 font-mono text-[11px] uppercase tracking-[0.16em] text-champagne-light">
                    <span>{step.number}</span>
                    <ArrowRight
                      size={12}
                      strokeWidth={1.25}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                  <h3 className="mt-3 font-serif text-[22px] font-normal leading-tight text-alabaster transition-colors group-hover:text-champagne-sheen">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-sans text-[13px] text-alabaster/75">
                    {step.detail}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
