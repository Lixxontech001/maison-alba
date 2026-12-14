import Image from 'next/image';
import { PartnerInquiryForm } from '@/components/partners/PartnerInquiryForm';
import { Reveal } from '@/components/ui/Reveal';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Spa, Salon & Retail Partners',
  description:
    'Partner with MAISON ALBA for five-star hotel spas, modern hammams, dermatology clinics, and luxury department stores across Qatar, the GCC, Canada, and the US.',
  path: '/partners',
  image: '/images/editorial-partners.jpg',
});

const PROGRAMS = [
  {
    num: '01',
    title: 'Back-Bar Clinical Suites',
    copy: 'High-volume professional formats for facialists and dermatology clinics featuring stabilized L-ascorbic acid, enzymatic resurfacers, and barrier recovery masks.',
  },
  {
    num: '02',
    title: 'Hammam Sanctuary Protocol',
    copy: 'Signature Maghrebi bathhouse sequences pairing copper-kettle black soap, Atlas mountain rhassoul clay, cold-pressed argan oil, and hand-loomed kessa linen.',
  },
  {
    num: '03',
    title: 'Flagship Retail Merchandising',
    copy: 'Travertine plinth display systems, staff clinical education led by our Doha & Toronto desks, and bespoke burgundy linen coffret gifting.',
  },
] as const;

export default function PartnersPage() {
  return (
    <>
      {/* Hero Split */}
      <section className="border-b border-hairline bg-sand/60">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-24">
          <div className="lg:col-span-5">
            <div aria-hidden="true" className="mb-5 h-[2px] w-12 bg-burgundy" />
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy sm:text-[11px]">
              Trade &amp; Hospitality Portal
            </p>
            <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[50px]">
              Partner with <em className="italic">the Maison.</em>
            </h1>
            <p className="mt-5 font-sans text-[14px] leading-[1.7] text-stone sm:text-[15px]">
              We collaborate selectively with five-star hotel spas, architectural hammams,
              medical aesthetics clinics, and luxury retailers across Qatar, the GCC,
              Canada, and the United States.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-hairline bg-sand">
              <Image
                src="/images/editorial-partners.jpg"
                alt="Architectural travertine hotel spa sanctuary featuring MAISON ALBA apothecary vessels"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Program Pillars */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROGRAMS.map((program) => (
            <Reveal key={program.num} className="border-t border-hairline pt-6">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy">
                {program.num}
              </p>
              <h2 className="mt-2 font-serif text-[24px] font-normal text-espresso">
                {program.title}
              </h2>
              <p className="mt-2.5 font-sans text-[13px] leading-[1.68] text-stone">
                {program.copy}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Inquiry Form Container */}
      <section className="border-t border-hairline bg-alabaster">
        <div className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-stone">
                Private Intake
              </p>
              <h2 className="mt-2.5 font-serif text-[30px] font-normal leading-[1.14] text-espresso sm:text-[38px]">
                Request Trade Dossier
              </h2>
              <p className="mt-4 font-sans text-[13px] leading-[1.7] text-stone">
                Complete the intake form and our regional partnerships desk will respond
                within two business days with program terms, protocol training calendars,
                and sample coffret logistics.
              </p>
              <div className="mt-8 space-y-3 border-t border-hairline pt-6 font-sans text-[12px] text-stone">
                <p>
                  <span className="font-medium uppercase tracking-[0.12em] text-espresso">
                    Gulf Desk:
                  </span>{' '}
                  Msheireb Downtown, Doha
                </p>
                <p>
                  <span className="font-medium uppercase tracking-[0.12em] text-espresso">
                    North America:
                  </span>{' '}
                  Yorkville, Toronto
                </p>
              </div>
            </div>

            <div className="border border-hairline bg-crisp p-6 sm:p-8 lg:col-span-8 lg:p-10">
              <PartnerInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
