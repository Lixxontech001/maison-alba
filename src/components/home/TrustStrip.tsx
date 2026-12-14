const BENCHMARKS = [
  'DERMATOLOGIST FORMULATED',
  'DISCLOSED ACTIVE CONCENTRATIONS',
  'ZERO SYNTHETIC FRAGRANCE',
  'DISPATCH: NORTH AMERICA & GCC',
] as const;

export function TrustStrip() {
  return (
    <section
      aria-label="Clinical benchmarks"
      className="border-b border-hairline bg-alabaster py-4"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 lg:justify-between lg:gap-x-0">
          {BENCHMARKS.map((item, index) => (
            <li key={item} className="flex items-center">
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="mr-5 hidden h-3 w-[1px] bg-hairline lg:inline-block"
                />
              )}
              <span className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-stone">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
