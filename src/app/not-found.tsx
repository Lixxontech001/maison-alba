import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-[1440px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.16em] text-burgundy">
        Error 404 — Page Not Located
      </p>
      <h1 className="mt-4 max-w-2xl font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[56px]">
        This formulation or <em className="italic">archive page</em> could not be found.
      </h1>
      <p className="mt-5 max-w-lg border-t border-hairline pt-5 font-sans text-[14px] leading-[1.65] text-stone sm:text-[15px]">
        The address you requested may have moved or been retired from our seasonal ledger.
        Return to the flagship house or explore all twenty active formulations.
      </p>
      <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button href="/" variant="primary">
          Return Home
        </Button>
        <Button href="/shop" variant="secondary">
          Explore Formulations
        </Button>
      </div>
    </section>
  );
}
