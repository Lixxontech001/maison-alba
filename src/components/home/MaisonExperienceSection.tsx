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
    label: 'Made for Real Weather',
    title: 'Stays Fresh From Desert Heat to Winter Cold',
    description:
      'Every cream and serum is tested through rapid heat, humidity, and air-conditioning shifts—so it absorbs cleanly whether you live in Doha or Toronto.',
    image: '/images/pexels/pexels-4465831.jpg',
    alt: 'Golden Vitamin C serum texture swatch resting on crisp white surface',
    caption: 'Lightweight textures, zero stickiness',
  },
  {
    number: '02',
    label: 'Honest Ingredients',
    title: 'Pure Botanical Oils & Mineral Clays',
    description:
      'First-press Moroccan argan, Atlas mineral clay, and Damask rose water—listed plainly right next to every active percentage, with zero synthetic fragrance.',
    image: '/images/pexels/pexels-6621467.jpg',
    alt: 'Row of natural handcrafted botanical soap bars on white marble',
    caption: 'Moroccan argan & Atlas mineral clay',
  },
  {
    number: '03',
    label: 'Gift-Ready Arrival',
    title: 'Heavy Glass & Express Doorstep Delivery',
    description:
      'Packed in rigid linen-feel boxes with UV-protective glass and temperature-safe couriers delivering quickly across Qatar, the GCC, Canada, and the US.',
    image: '/images/pexels/pexels-3808910.jpg',
    alt: 'Woman wrapped in fresh white spa linen towel beside sunlit sheer curtains',
    caption: 'Doha · Dubai · Toronto · New York',
  },
];

export function MaisonExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion() === true;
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
                    Made for Warm Climates{' '}
                    <em className="italic">&amp; Real Life.</em>
                  </>,
                ]}
              />
            </h2>
          </div>

          <p className="max-w-sm font-sans text-[13px] leading-[1.6] text-stone">
            Thoughtful skincare designed for luxury homes, boutique counters, and five-star
            spas across Qatar and North America.
          </p>
        </div>

        <SilkDivider className="mt-8" />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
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
                    <div
                      className={cn(
                        'w-full transition-[padding] duration-300',
                        isActive ? 'pl-5' : 'pl-0',
                      )}
                    >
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
                Spa &amp; Retail Partners
              </Button>
              <Button href="/contact" variant="editorial">
                Chat With Us
              </Button>
            </div>
          </div>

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
