'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import {
  EDITORIAL_EASE,
  MaskReveal,
  SilkDivider,
} from '@/components/ui/MotionPrimitives';
import { cn } from '@/lib/utils';

interface ExperiencePillar {
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  caption: string;
}

const PILLARS: ExperiencePillar[] = [
  {
    number: '01',
    label: 'Climate Stability',
    title: 'Engineered for Arid Heat & Dry Winters',
    description:
      'Every emulsion and oil-free serum is stability-tested across rapid humidity shifts—performing effortlessly from coastal Doha heat to heated North American winters.',
    image: '/images/swatch-serum-texture.jpg',
    alt: 'Macro study of golden vitamin C serum droplet resting on warm honed stone',
    caption: 'Thermal-stabilized L-ascorbic & ectoin complex',
  },
  {
    number: '02',
    label: 'Botanical Provenance',
    title: 'Single-Origin Pressed Oils & Mineral Clays',
    description:
      'Cold-pressed Moroccan argan, Atlas rhassoul clay, and Damask rose hydrosol are sourced at full concentration with zero synthetic fragrance or fillers.',
    image: '/images/prod-hammam-jar.jpg',
    alt: 'Frosted glass jar of Atlas rhassoul and Damask rose clay mask on travertine',
    caption: 'Atlas mineral clay & first-press Moroccan argan',
  },
  {
    number: '03',
    label: 'Regional Presentation',
    title: 'UV-Protective Glass & Express Air Dispatch',
    description:
      'Rigid presentation boxes, heavy apothecary glass, and temperature-monitored courier dispatch serving luxury residences, spas, and boutiques across Qatar, the GCC, and Canada.',
    image: '/images/editorial-partners.jpg',
    alt: 'MAISON ALBA bottles and coffrets displayed inside a sunlit travertine spa suite',
    caption: 'Doha · Dubai · Toronto · Montreal · New York',
  },
];

export function MaisonExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activePillar = PILLARS[activeIndex] ?? PILLARS[0];

  return (
    <section
      aria-labelledby="maison-experience-heading"
      className="border-t border-hairline bg-sand/55"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-champagne">
              <span aria-hidden="true" className="block h-[1px] w-5 bg-champagne" />
              The House · Doha &amp; Toronto
            </p>
            <h2
              id="maison-experience-heading"
              className="mt-3 font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[42px]"
            >
              <MaskReveal
                lines={[
                  <>
                    Crafted for Climate,{' '}
                    <em className="italic">Form &amp; Presentation.</em>
                  </>,
                ]}
              />
            </h2>
          </div>

          <p className="max-w-sm font-sans text-[13px] leading-[1.6] text-stone">
            Built to the expectations of flagship beauty counters, private residences, and
            five-star spas across Qatar and North America.
          </p>
        </div>

        <SilkDivider className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left 5 Columns: Interactive 3-Pillar Selector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="divide-y divide-hairline border-y border-hairline">
              {PILLARS.map((pillar, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={pillar.number}
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={isActive}
                    className={cn(
                      'group relative flex w-full flex-col items-start py-6 text-left transition-colors',
                      isActive ? 'text-espresso' : 'text-stone hover:text-espresso',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-champagne transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isActive ? 'scale-y-100' : 'scale-y-0',
                      )}
                    />
                    <div className={cn('w-full transition-[padding] duration-300', isActive ? 'pl-5' : 'pl-0')}>
                      <div className="flex items-center gap-3">
                        <span
                          className={cn(
                            'font-mono text-[11px] tabular-nums tracking-[0.14em]',
                            isActive ? 'text-champagne' : 'text-stone/70',
                          )}
                        >
                          {pillar.number}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                          {pillar.label}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-[21px] font-normal leading-snug text-espresso sm:text-[23px]">
                        {pillar.title}
                      </h3>

                      <p
                        className={cn(
                          'mt-2 font-sans text-[13px] leading-[1.65] transition-colors',
                          isActive ? 'text-stone' : 'text-stone/70',
                        )}
                      >
                        {pillar.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Button href="/partners" variant="primary">
                Hospitality &amp; Retail Partners
              </Button>
              <Button href="/contact" variant="editorial">
                Speak With Doha or Toronto
              </Button>
            </div>
          </div>

          {/* Right 7 Columns: Crossfading Studio Vignette */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:h-full lg:aspect-auto lg:min-h-[480px]">
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={activePillar.number}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.05 }
                  }
                  animate={
                    prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }
                  }
                  exit={{ opacity: 0 }}
                  transition={{
                    opacity: { duration: prefersReducedMotion ? 0 : 0.65, ease: EDITORIAL_EASE },
                    scale: { duration: prefersReducedMotion ? 0 : 6, ease: 'easeOut' },
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activePillar.image}
                    alt={activePillar.alt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 56vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Refined Bottom-Left Caption Plate */}
              <div className="absolute bottom-5 left-5 right-5 z-10 flex items-center justify-between gap-4 border border-hairline bg-alabaster px-4 py-3 sm:right-auto sm:min-w-[300px] sm:px-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-espresso">
                  {activePillar.caption}
                </span>
                <span className="shrink-0 font-mono text-[10px] tabular-nums tracking-[0.12em] text-champagne">
                  {activePillar.number} / 03
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
