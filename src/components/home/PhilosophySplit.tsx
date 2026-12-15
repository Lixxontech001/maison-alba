import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import {
  ClinicalStatBar,
  MaskReveal,
  ParallaxFrame,
} from '@/components/ui/MotionPrimitives';

export function PhilosophySplit() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="grid grid-cols-1 border-y border-dark-hairline bg-obsidian text-alabaster lg:grid-cols-2"
    >
      <ParallaxFrame className="min-h-[400px] w-full bg-obsidian lg:min-h-[640px]">
        <Image
          src="/images/editorial-philosophy.jpg"
          alt="Golden clinical serum suspended from a glass pipette above a beaker and botanical sprig on travertine"
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover"
        />
      </ParallaxFrame>

      <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-20 lg:py-24">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F96]">
          Formulation Standard
        </p>

        <h2
          id="philosophy-heading"
          className="mt-4 max-w-lg font-serif text-[32px] font-normal leading-[1.08] tracking-[-0.02em] text-alabaster sm:text-[44px]"
        >
          <MaskReveal
            lines={[
              'Clinical Efficacy Without',
              <em key="barrier" className="italic">
                Barrier Compromise
              </em>,
            ]}
          />
        </h2>

        <p className="mt-5 max-w-lg font-sans text-[14px] leading-[1.7] text-[#A89F96]">
          High-strength actives work best on a calm, intact skin barrier. Every formula
          balances disclosed active percentages with ceramides, ectoin, and cold-pressed
          botanical oils.
        </p>

        <div className="mt-9 max-w-lg space-y-5 border-t border-dark-hairline pt-7">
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
          <p className="border-t border-dark-hairline pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A89F96]">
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
            className="border-alabaster/35 text-alabaster hover:border-alabaster hover:text-alabaster"
          >
            Ingredient Glossary
          </Button>
        </div>
      </div>
    </section>
  );
}
