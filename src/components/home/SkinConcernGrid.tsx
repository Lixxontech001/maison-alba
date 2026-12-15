import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { CONCERN_COLLECTIONS } from '@/data/collections';
import { MaskReveal, StaggerGrid, StaggerItem } from '@/components/ui/MotionPrimitives';

const CONCERN_CLINICAL_FOCUS: Record<string, string> = {
  'barrier-repair': 'Ceramides, cholesterol & ectoin',
  'radiance-uneven-tone': 'Vitamin C & tranexamic acid',
  'deep-hydration': 'Multi-weight HA, panthenol & argan',
  'firming-renewal': 'Encapsulated retinal & copper peptides',
};

export function SkinConcernGrid() {
  return (
    <section
      aria-labelledby="concerns-heading"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
        <div className="flex flex-col gap-3 border-b border-hairline pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center justify-between gap-4 sm:justify-start">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Targeted Care
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone md:hidden">
                Swipe →
              </span>
            </div>
            <h2
              id="concerns-heading"
              className="mt-2 font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[42px]"
            >
              <MaskReveal lines={['Shop by Skin Concern']} />
            </h2>
          </div>
          <p className="max-w-sm font-sans text-[13px] leading-[1.6] text-stone">
            Formulas matched to arid heat, high UV exposure, and dry winter climates.
          </p>
        </div>

        {/* Mobile horizontal snap-scroll rail / Desktop 4-column grid */}
        <StaggerGrid className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:mt-10 md:mx-0 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 lg:gap-x-8">
          {CONCERN_COLLECTIONS.map((concern, index) => (
            <StaggerItem
              key={concern.id}
              className="h-full w-[76vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none"
            >
              <Link
                href={`/shop?concern=${concern.handle}`}
                className="group flex h-full flex-col"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand">
                  <Image
                    src={concern.image.url}
                    alt={concern.image.altText}
                    fill
                    sizes="(max-width: 767px) 76vw, (max-width: 1023px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3.5 flex flex-1 flex-col border-t border-hairline pt-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-burgundy">
                    0{index + 1}
                  </span>
                  <h3 className="mt-1 font-serif text-[18px] font-normal leading-[1.25] text-espresso transition-colors group-hover:text-burgundy sm:text-[20px]">
                    {concern.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 font-sans text-[12px] leading-[1.5] text-stone">
                    {CONCERN_CLINICAL_FOCUS[concern.handle]}
                  </p>
                  <span className="link-editorial mt-auto w-fit pt-3 font-sans text-[10px] font-medium uppercase tracking-[0.14em] text-espresso group-hover:text-burgundy">
                    Explore
                    <ArrowRight
                      size={11}
                      strokeWidth={1.25}
                      aria-hidden="true"
                      className="ml-1.5"
                    />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
