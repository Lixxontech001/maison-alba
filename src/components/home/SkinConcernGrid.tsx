import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CONCERN_COLLECTIONS } from '@/data/collections';
import { Reveal } from '@/components/ui/Reveal';

const CONCERN_CLINICAL_FOCUS: Record<string, string> = {
  'barrier-repair': 'Ceramides, cholesterol & extremolyte ectoin',
  'radiance-uneven-tone': 'Stabilized vitamin C & tranexamic acid',
  'deep-hydration': 'Multi-weight HA, panthenol & argan lipids',
  'firming-renewal': 'Encapsulated retinal & copper peptides',
};

export function SkinConcernGrid() {
  return (
    <section
      aria-labelledby="concerns-heading"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <Reveal className="flex flex-col gap-3 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone sm:text-[11px]">
              Targeted Protocols
            </p>
            <h2
              id="concerns-heading"
              className="mt-2.5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.015em] text-espresso sm:text-[40px] lg:text-[44px]"
            >
              Shop by Skin Concern
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[13px] leading-[1.6] text-stone">
            Navigate directly to targeted formulations calibrated for arid heat, high UV
            exposure, and harsh seasonal climates.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:grid-cols-4">
          {CONCERN_COLLECTIONS.map((concern, index) => (
            <Reveal key={concern.id} delay={index * 0.05} className="h-full">
              <Link
                href={`/shop?concern=${concern.handle}`}
                className="group flex h-full flex-col border border-hairline bg-alabaster"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                  <Image
                    src={concern.image.url}
                    alt={concern.image.altText}
                    fill
                    sizes="(max-width: 639px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col border-t border-hairline bg-alabaster p-4 sm:p-5">
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1.5 font-serif text-[18px] font-medium leading-[1.22] text-espresso transition-colors group-hover:text-burgundy sm:text-[21px]">
                    {concern.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 font-sans text-[12px] leading-[1.5] text-stone">
                    {CONCERN_CLINICAL_FOCUS[concern.handle]}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-sans text-[10px] font-medium uppercase tracking-[0.15em] text-espresso transition-colors group-hover:text-burgundy">
                    Explore
                    <ArrowRight
                      size={12}
                      strokeWidth={1.25}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
