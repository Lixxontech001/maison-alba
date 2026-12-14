import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export function PartnerBanner() {
  return (
    <section
      aria-labelledby="partner-heading"
      className="border-t border-hairline bg-sand/50"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28">
        <Reveal className="grid grid-cols-1 items-center gap-8 border border-hairline bg-alabaster p-6 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10">
          {/* Editorial 16:9 Spa Sanctuary Photography */}
          <div className="relative aspect-[16/9] w-full overflow-hidden bg-sand lg:col-span-7">
            <Image
              src="/images/editorial-partners.jpg"
              alt="Serene travertine luxury hotel spa sanctuary displaying MAISON ALBA bottles inside an illuminated niche"
              fill
              sizes="(max-width: 1023px) 100vw, 58vw"
              className="object-cover"
            />
          </div>

          {/* Authoritative Framed Editorial Block */}
          <div className="flex flex-col items-start lg:col-span-5">
            <div aria-hidden="true" className="mb-5 h-[2px] w-12 bg-burgundy" />
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy sm:text-[11px]">
              Professional &amp; Retail Partnerships
            </p>
            <h2
              id="partner-heading"
              className="mt-3 font-serif text-[28px] font-normal leading-[1.14] tracking-[-0.015em] text-espresso sm:text-[36px]"
            >
              Maison Alba for Luxury Spas &amp; Flagship Retail
            </h2>
            <p className="mt-4 font-sans text-[14px] leading-[1.7] text-stone">
              Designed for five-star hotel spas, modern hammams, dermatology clinics, and
              luxury department stores across Qatar, the GCC, and North America. Request our
              back-bar treatment dossiers and private discovery coffret.
            </p>
            <div className="mt-7">
              <Button href="/partners" variant="primary">
                Inquire for Partnership
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
