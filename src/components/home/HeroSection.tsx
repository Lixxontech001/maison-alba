import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function HeroSection() {
  return (
    <section
      aria-label="MAISON ALBA flagship campaign"
      className="relative w-full overflow-hidden border-b border-hairline bg-sand"
    >
      {/* Mobile Editorial Hero (375px–767px) — copy anchored cleanly in sunlit top half */}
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
          <p className="font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-burgundy">
            Formulation Archive — No. 01
          </p>
          <h1 className="mt-3 max-w-[335px] font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso">
            Clinical Precision, <em className="italic">Sensorial</em> Form.
          </h1>
          <p className="mt-3 max-w-[300px] font-sans text-[13px] leading-[1.6] text-espresso/85">
            High-potency dermatological actives suspended in calm Maghrebi botanicals for
            resilient skin barriers.
          </p>
          <div className="mt-6 flex items-center gap-5">
            <Button href="/shop" variant="primary">
              Explore the Collection
            </Button>
          </div>
        </div>
      </div>

      {/* Desktop Full-Bleed Magazine Hero (768px+) — lower-left editorial anchor */}
      <div className="relative hidden min-h-[calc(100svh-104px)] max-h-[860px] w-full md:block">
        <Image
          src="/images/hero-desktop.jpg"
          alt="MAISON ALBA flagship serum dropper, ceramide barrier jar, and essence bottle arranged on warm travertine stone"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-alabaster/65 via-alabaster/20 to-transparent"
        />

        <div className="relative z-10 mx-auto flex h-full min-h-[calc(100svh-104px)] max-h-[860px] max-w-[1440px] items-end px-8 pb-16 lg:px-12 lg:pb-24">
          <div className="max-w-lg">
            <p className="font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-burgundy">
              Formulation Archive — No. 01
            </p>
            <h1 className="mt-3.5 font-serif text-[52px] font-normal leading-[1.04] tracking-[-0.025em] text-espresso lg:text-[68px]">
              Clinical Precision, <em className="italic">Sensorial</em> Form.
            </h1>
            <p className="mt-4 max-w-md font-sans text-[14px] leading-[1.65] text-espresso/85">
              High-potency dermatological actives harmonized with cold-pressed Maghrebi
              botanicals for resilient skin barriers.
            </p>
            <div className="mt-7 flex items-center gap-7">
              <Button href="/shop" variant="primary">
                Explore the Collection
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
