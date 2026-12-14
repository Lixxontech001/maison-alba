import { FlaskConical, Leaf, Plane, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    id: 'dermatologist',
    icon: ShieldCheck,
    title: 'Dermatologist Formulated',
    description: 'Bio-available clinical concentrations',
  },
  {
    id: 'transparency',
    icon: FlaskConical,
    title: 'Full Active Transparency',
    description: 'Disclosed percentages & INCI',
  },
  {
    id: 'botanical',
    icon: Leaf,
    title: 'Clean Botanical Standards',
    description: 'Cold-pressed oils & mineral clays',
  },
  {
    id: 'dispatch',
    icon: Plane,
    title: 'Global Express Dispatch',
    description: 'North America, Qatar & GCC',
  },
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Clinical and botanical standards"
      className="border-y border-hairline bg-sand py-6 sm:py-7"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="flex items-start gap-3 lg:border-l lg:border-hairline lg:pl-6 lg:first:border-l-0 lg:first:pl-0"
              >
                <Icon
                  size={17}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-burgundy"
                />
                <div className="min-w-0">
                  <h2 className="font-sans text-[10px] font-medium uppercase leading-snug tracking-[0.15em] text-espresso sm:text-[11px]">
                    {pillar.title}
                  </h2>
                  <p className="mt-1 font-sans text-[12px] leading-snug text-stone">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
