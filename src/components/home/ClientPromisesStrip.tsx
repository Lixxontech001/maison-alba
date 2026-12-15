import { Gift, RotateCcw, Sparkles, Truck } from 'lucide-react';
import { StaggerGrid, StaggerItem } from '@/components/ui/MotionPrimitives';

const PROMISES = [
  {
    icon: Truck,
    title: 'Free Express Shipping',
    detail: 'Complimentary air delivery over $120 USD.',
  },
  {
    icon: Sparkles,
    title: 'Free Mini Samples',
    detail: 'Two travel-size treats inside every box.',
  },
  {
    icon: Gift,
    title: 'Signature Gift Wrapping',
    detail: 'Arrives ready in matte ivory & burgundy.',
  },
  {
    icon: RotateCcw,
    title: '30-Day Easy Returns',
    detail: 'Full refund if your skin isn’t delighted.',
  },
] as const;

export function ClientPromisesStrip() {
  return (
    <section
      aria-label="Our customer promises"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
        <StaggerGrid className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-x-10">
          {PROMISES.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem
                key={item.title}
                className="flex flex-col items-start border-l border-champagne/40 pl-4 sm:pl-5"
              >
                <Icon
                  size={18}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="text-burgundy"
                />
                <h3 className="mt-3 font-serif text-[18px] font-normal leading-snug text-espresso">
                  {item.title}
                </h3>
                <p className="mt-1 font-sans text-[12.5px] leading-[1.55] text-stone">
                  {item.detail}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
