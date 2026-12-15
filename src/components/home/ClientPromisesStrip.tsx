const PROMISES = [
  {
    title: 'Complimentary Express Shipping',
    detail: 'Orders over $120 USD ship by air free.',
  },
  {
    title: 'Two Sample Vials',
    detail: 'Included inside every parcel.',
  },
  {
    title: 'Signature Gift Wrapping',
    detail: 'Matte ivory box with burgundy ribbon.',
  },
  {
    title: '30-Day Returns',
    detail: 'Full refund on any opened or unopened bottle.',
  },
] as const;

export function ClientPromisesStrip() {
  return (
    <section
      aria-label="Client services"
      className="border-t border-hairline bg-alabaster"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-12 lg:px-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-7 lg:grid-cols-4 lg:gap-x-10">
          {PROMISES.map((item) => (
            <div key={item.title} className="flex flex-col items-start">
              <p className="font-sans text-[12px] font-medium tracking-[0.02em] text-espresso">
                {item.title}
              </p>
              <p className="mt-1 font-sans text-[12.5px] leading-[1.5] text-stone">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
