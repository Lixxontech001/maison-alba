import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section
      aria-label="MAISON ALBA flagship campaign"
      className="relative w-full overflow-hidden border-b border-hairline bg-sand"
    >
      {/* Mobile Editorial Hero (375px–767px) */}
      <div className="relative min-h-[calc(100svh-92px)] max-h-[760px] w-full md:hidden">
        <Image
          src="/images/hero-mobile.jpg"
          alt="MAISON ALBA amber clinical serum dropper and frosted ceramide jar on travertine stone"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-alabaster/75 via-alabaster/25 to-transparent"
        />

        <div className="relative z-10 flex flex-col items-start px-5 pt-9 pb-8">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
            Clinical Botanical Formulations
          </p>
          <h1 className="mt-3 max-w-[335px] font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
            Clinical Precision. <em className="italic">Sensorial</em> Ritual.
          </h1>
          <p className="mt-3.5 max-w-[310px] font-sans text-[14px] leading-[1.58] text-espresso/85">
            High-potency dermatological actives harmonized with cold-pressed botanicals for
            resilient barriers.
          </p>
          <div className="mt-6">
            <Button href="/shop" variant="primary">
              Explore Formulations
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Editorial Hero (768px+) */}
      <div className="relative hidden min-h-[640px] w-full md:block lg:min-h-[760px]">
        <Image
          src="/images/hero-desktop.jpg"
          alt="MAISON ALBA flagship serum dropper, ceramide barrier jar, and essence bottle arranged on travertine stone"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-alabaster/60 via-alabaster/20 to-transparent"
        />

        <div className="relative z-10 mx-auto flex h-full min-h-[640px] max-w-[1440px] items-center px-8 lg:min-h-[760px] lg:px-12">
          <div className="max-w-xl">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-burgundy">
              Clinical Botanical Formulations
            </p>
            <h1 className="mt-4 font-serif text-[52px] font-normal leading-[1.05] tracking-[-0.02em] text-espresso lg:text-[64px]">
              Clinical Precision. <em className="italic">Sensorial</em> Ritual.
            </h1>
            <p className="mt-5 max-w-md font-sans text-[15px] leading-[1.65] text-espresso/85">
              Stabilized vitamin C, encapsulated retinaldehyde, and physiological ceramides
              balanced with cold-pressed Maghrebi botanicals—fully disclosed concentrations,
              zero synthetic fragrance.
            </p>
            <div className="mt-8 flex items-center gap-7">
              <Button href="/shop" variant="primary">
                Explore Formulations
              </Button>
              <Button href="/our-standard" variant="editorial">
                Our Standard
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
