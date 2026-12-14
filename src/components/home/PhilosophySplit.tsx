import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

const CLINICAL_STATS = [
  {
    value: '94%',
    label: 'Visible radiance in 28 days',
  },
  {
    value: '20%',
    label: 'Stabilized L-Ascorbic standard',
  },
  {
    value: '0%',
    label: 'Synthetic fragrance or silicones',
  },
] as const;

export function PhilosophySplit() {
  return (
    <section
      aria-labelledby="philosophy-heading"
      className="border-y border-hairline bg-sand"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left: 4:5 Editorial Studio Photograph */}
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-none bg-alabaster">
              <Image
                src="/images/editorial-philosophy.jpg"
                alt="Golden clinical serum suspended from a glass pipette above a laboratory beaker and botanical sprig on travertine"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          {/* Right: Editorial Copy & Hairline Clinical Stats */}
          <Reveal delay={0.08} className="lg:col-span-6">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy sm:text-[11px]">
              Formulation Philosophy
            </p>
            <h2
              id="philosophy-heading"
              className="mt-3 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-espresso sm:text-[40px] lg:text-[44px]"
            >
              Clinical Efficacy Without <em className="italic">Barrier Compromise</em>
            </h2>

            <p className="mt-5 font-sans text-[14px] leading-[1.7] text-stone sm:text-[15px]">
              High-strength actives deliver lasting transformation only when supported by a
              calm, intact lipid barrier. Every MAISON ALBA formulation balances exact
              pharmaceutical concentrations with physiological ceramides, extremolyte ectoin,
              and cold-pressed Maghrebi botanicals—engineered for both desert climates and
              northern winters.
            </p>
            <p className="mt-4 font-sans text-[14px] leading-[1.7] text-stone sm:text-[15px]">
              Zero proprietary blend veils, zero fragrance masking, and full transparency on
              pH range, molecule origin, and independent clinical testing panels.
            </p>

            {/* 3 Hairline Clinical Stat Counters */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-hairline pt-7 sm:gap-6">
              {CLINICAL_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="border-r border-hairline pr-3 last:border-r-0 sm:pr-5"
                >
                  <dt className="font-serif text-[36px] font-normal leading-none tracking-[-0.02em] tabular-nums text-espresso sm:text-[48px] lg:text-[56px]">
                    {stat.value}
                  </dt>
                  <dd className="mt-2 font-sans text-[11px] leading-[1.45] text-stone sm:text-[12px]">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9">
              <Button href="/our-standard" variant="secondary">
                Read Our Standard
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
