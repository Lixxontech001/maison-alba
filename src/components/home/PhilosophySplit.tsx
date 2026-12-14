import Image from 'next/image';
import { Button } from '@/components/ui/Button';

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
      className="grid grid-cols-1 border-y border-hairline bg-sand lg:grid-cols-2"
    >
      {/* Full-Bleed Left 50%: Photography */}
      <div className="relative min-h-[420px] w-full overflow-hidden bg-alabaster lg:min-h-[620px]">
        <Image
          src="/images/editorial-philosophy.jpg"
          alt="Golden clinical serum suspended from a glass pipette above a laboratory beaker and botanical sprig on travertine"
          fill
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="h-full w-full object-cover"
        />
      </div>

      {/* Generously Padded Right 50%: Editorial Copy */}
      <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-20 lg:py-24">
        <p className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-burgundy">
          Philosophy · Lab &amp; Apothecary
        </p>
        <h2
          id="philosophy-heading"
          className="mt-3 max-w-lg font-serif text-[32px] font-normal leading-[1.1] tracking-[-0.02em] text-espresso sm:text-[42px]"
        >
          Clinical Efficacy Without <em className="italic">Barrier Compromise</em>
        </h2>

        <p className="mt-5 max-w-lg font-sans text-[14px] leading-[1.7] text-stone">
          High-strength actives deliver lasting change only when supported by a calm, intact
          lipid barrier. Each formulation pairs pharmaceutical concentrations with
          physiological ceramides, extremolyte ectoin, and cold-pressed Maghrebi botanicals.
        </p>
        <p className="mt-3.5 max-w-lg font-sans text-[14px] leading-[1.7] text-stone">
          Zero proprietary blend veils, zero fragrance masking, and full disclosure on pH
          target, molecule origin, and independent clinical testing.
        </p>

        {/* Hairline Mono Stats */}
        <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-hairline pt-7 sm:gap-6">
          {CLINICAL_STATS.map((stat) => (
            <div
              key={stat.value}
              className="border-r border-hairline pr-3 last:border-r-0 sm:pr-5"
            >
              <dt className="font-mono text-[28px] font-normal leading-none tabular-nums text-espresso sm:text-[36px]">
                {stat.value}
              </dt>
              <dd className="mt-2 font-sans text-[11px] leading-[1.45] text-stone">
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
      </div>
    </section>
  );
}
