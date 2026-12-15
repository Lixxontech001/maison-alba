import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-[1440px] flex-col items-start justify-center px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone">
        Error 404
      </p>
      <h1 className="mt-4 max-w-2xl font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[54px]">
        This page could not be found.
      </h1>
      <p className="mt-5 max-w-lg border-t border-hairline pt-5 font-sans text-[14px] leading-[1.65] text-stone sm:text-[15px]">
        The link may have moved or been retired. Return home or browse all twenty skincare
        and body formulas.
      </p>
      <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button href="/" variant="primary">
          Return Home
        </Button>
        <Button href="/shop" variant="secondary">
          Shop All
        </Button>
      </div>
    </section>
  );
}
