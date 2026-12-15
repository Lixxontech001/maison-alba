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
    number: '1',
    label: 'Climate Tested',
    title: 'Light enough for heat, rich enough for winter',
    description:
      'Every cream and serum is tested through heat, humidity, and dry air-conditioning shifts so it absorbs cleanly from Doha to Toronto.',
    image: '/images/swatch-serum-texture.jpg',
    alt: 'Whipped cream barrier emulsion and golden serum texture swatches on travertine',
    caption: 'Doha, Dubai, Toronto, New York',
  },
  {
    number: '2',
    label: 'Open Formula Labels',
    title: 'Every percentage printed clearly',
    description:
      'First-press Moroccan argan, Atlas mineral clay, and Damask rose water sit beside exact active concentrations, with zero synthetic fragrance.',
    image: '/images/editorial/our-standard-bespoke.jpg',
    alt: 'Golden serum pipette over glass beaker beside velvet burgundy linen',
    caption: 'Fragrance-free clinical blends',
  },
  {
    number: '3',
    label: 'Boutiques & Spas',
    title: 'Refills, consultations, and gift wrapping',
    description:
      'Visit our counters for a quiet 20-minute routine check, bottle refills, or custom linen gift boxes packed for Express Air delivery.',
    image: '/images/editorial-partners.jpg',
    alt: 'Warm travertine Maison Alba flagship interior with recessed lighting',
    caption: 'Six global locations',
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
          <h2
            id="maison-experience-heading"
            className="font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[42px]"
          >
            <MaskReveal lines={['Doha & Toronto']} />
          </h2>

          <p className="max-w-sm font-sans text-[13px] leading-[1.6] text-stone">
            Formulated between our partner laboratories and stocked across luxury homes,
            boutiques, and hotel spas.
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
                        'pointer-events-none absolute inset-y-0 left-0 w-[1.5px] bg-burgundy transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isActive ? 'scale-y-100' : 'scale-y-0',
                      )}
                    />
                    <div
                      className={cn(
                        'w-full transition-[padding] duration-300',
                        isActive ? 'pl-5' : 'pl-0',
                      )}
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                        {pillar.label}
                      </span>

                      <h3 className="mt-2 font-serif text-[21px] font-normal leading-snug text-espresso sm:text-[23px]">
                        {pillar.title}
                      </h3>

                      <p
                        className={cn(
                          'mt-2 font-sans text-[13px] leading-[1.65] transition-colors',
                          isActive ? 'text-stone' : 'text-stone/75',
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
              <Button href="/boutiques" variant="primary">
                Visit a Boutique
              </Button>
              <Button href="/routine-finder" variant="editorial">
                Routine Finder
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand lg:h-full lg:aspect-auto lg:min-h-[480px]">
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={activePillar.number}
                  initial={
                    prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }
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

              <div className="absolute bottom-5 left-5 z-10 border border-hairline bg-alabaster px-4 py-2.5 sm:px-5">
                <span className="font-sans text-[11.5px] text-espresso">
                  {activePillar.caption}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
