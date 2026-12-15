'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { EDITORIAL_EASE, MaskReveal, ParallaxFrame } from '@/components/ui/MotionPrimitives';

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-label="MAISON ALBA hero"
      className="relative w-full overflow-hidden border-b border-hairline bg-obsidian md:bg-sand"
    >
      {/* Mobile Full-Bleed Campaign Hero (< md) */}
      <div className="relative h-[calc(100svh-56px)] min-h-[540px] max-h-[760px] w-full md:hidden">
        <ParallaxFrame className="absolute inset-0 h-full w-full">
          <Image
            src="/images/hero-mobile.jpg"
            alt="MAISON ALBA serum dropper and frosted ceramide jar on travertine stone"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </ParallaxFrame>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#161312]/80 via-[#161312]/25 to-transparent"
        />

        <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-10">
          <h1 className="font-serif text-[40px] font-normal leading-[1.03] tracking-[-0.025em] text-alabaster">
            <MaskReveal
              immediate
              lines={[
                'Clinical Skincare,',
                <em key="pared" className="italic">
                  Pared Back.
                </em>,
              ]}
            />
          </h1>

          <motion.p
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: EDITORIAL_EASE }}
            className="mt-3 max-w-[310px] font-sans text-[14px] leading-[1.55] text-alabaster/85"
          >
            Proven active percentages paired with cold-pressed botanicals.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: EDITORIAL_EASE }}
            className="mt-6 flex flex-col gap-4"
          >
            <Button href="/shop" variant="primary" fullWidth>
              Shop All
            </Button>
          </motion.div>

          {/* Animated Vertical Hairline Scroll Cue */}
          <div className="mt-6 flex justify-center" aria-hidden="true">
            <span className="relative h-8 w-[1px] overflow-hidden bg-alabaster/25">
              {!prefersReducedMotion && (
                <motion.span
                  className="absolute inset-x-0 top-0 h-1/2 bg-alabaster"
                  animate={{ y: ['-100%', '200%'] }}
                  transition={{
                    duration: 1.9,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                />
              )}
            </span>
          </div>
        </div>
      </div>

      {/* Desktop Full-Bleed Campaign Hero (md+) */}
      <div className="relative hidden h-[calc(100svh-72px)] min-h-[640px] max-h-[860px] w-full md:block">
        <ParallaxFrame className="absolute inset-0 h-full w-full">
          <Image
            src="/images/hero-desktop.jpg"
            alt="MAISON ALBA serum dropper, ceramide jar, and essence bottle arranged on warm travertine stone"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right"
          />
        </ParallaxFrame>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-alabaster/78 via-alabaster/25 to-transparent"
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-end px-8 pb-16 lg:px-12 lg:pb-24">
          <div className="max-w-xl">
            <h1 className="font-serif text-[56px] font-normal leading-[1.02] tracking-[-0.028em] text-espresso lg:text-[64px] xl:text-[76px]">
              <MaskReveal
                immediate
                lines={[
                  'Clinical Skincare,',
                  <em key="pared-desktop" className="italic">
                    Pared Back.
                  </em>,
                ]}
              />
            </h1>

            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EDITORIAL_EASE }}
              className="mt-5 max-w-md font-sans text-[15px] leading-[1.65] text-espresso/85"
            >
              Proven active percentages paired with cold-pressed botanicals. Nothing
              unnecessary.
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.36, ease: EDITORIAL_EASE }}
              className="mt-8 flex items-center gap-8"
            >
              <Button href="/shop" variant="primary">
                Shop All
              </Button>
              <Button href="/our-standard" variant="editorial">
                Our Standard
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
