const MARQUEE_ITEMS: Array<{ text: string; italic: boolean }> = [
  { text: 'Dermatologist Formulated', italic: false },
  { text: 'Disclosed Active Percentages', italic: true },
  { text: 'Zero Synthetic Fragrance', italic: false },
  { text: 'Cold-Pressed Botanicals', italic: true },
  { text: 'Express Dispatch: Doha, GCC & North America', italic: false },
];

function MarqueeSequence({ hidden = false }: { hidden?: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8 sm:gap-12 sm:pr-12"
    >
      {MARQUEE_ITEMS.map((item) => (
        <span key={item.text} className="inline-flex shrink-0 items-center gap-8 sm:gap-12">
          <span
            className={
              item.italic
                ? 'whitespace-nowrap font-serif text-[16px] font-normal italic tracking-[-0.01em] text-espresso'
                : 'whitespace-nowrap font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-stone'
            }
          >
            {item.text}
          </span>
          <span
            aria-hidden="true"
            className="block h-[5px] w-[5px] rotate-45 bg-champagne"
          />
        </span>
      ))}
    </div>
  );
}

export function TrustStrip() {
  return (
    <section
      aria-label="Formulation standards"
      className="alba-marquee overflow-hidden border-b border-hairline bg-alabaster py-4"
    >
      <div className="alba-marquee-track items-center">
        <MarqueeSequence />
        <MarqueeSequence hidden />
      </div>
    </section>
  );
}
