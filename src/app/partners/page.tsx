import Image from 'next/image';
import { PartnerInquiryForm } from '@/components/partners/PartnerInquiryForm';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Spa, Salon & Retail Partners',
  description:
    'Partner with MAISON ALBA for five-star hotel spas, modern hammams, dermatology clinics, and luxury department stores across Qatar, the GCC, Canada, and the US.',
  path: '/partners',
  image: '/images/pexels/pexels-15528970.jpg',
});

const PROGRAMS = [
  {
    num: '1',
    title: 'Professional Treatment Suites',
    copy: 'High-volume professional formats for facialists and dermatology clinics featuring stabilized L-ascorbic acid, enzymatic resurfacers, and barrier recovery masks.',
  },
  {
    num: '2',
    title: 'Hammam Body Treatments',
    copy: 'Signature Moroccan bathhouse sequences pairing copper-kettle black soap, Atlas mountain rhassoul clay, cold-pressed argan oil, and hand-loomed kessa linen.',
  },
  {
    num: '3',
    title: 'Flagship Retail Merchandising',
    copy: 'Travertine display systems, staff clinical training led by our Doha & Toronto offices, and gift box assortments.',
  },
] as const;

export default function PartnersPage() {
  return (
    <>
      {/* Full-Bleed Architectural Spa Banner */}
      <section className="relative h-[420px] w-full overflow-hidden bg-sand sm:h-[520px]">
        <Image
          src="/images/pexels/pexels-15528970.jpg"
          alt="Architectural travertine hotel spa displaying MAISON ALBA skincare bottles"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/75 via-espresso/25 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16">
          <h1 className="max-w-2xl font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-alabaster sm:text-[54px]">
            Wholesale &amp; Spa Partners
          </h1>
          <p className="mt-3 max-w-lg font-sans text-[14px] leading-[1.65] text-alabaster/90">
            We collaborate selectively with five-star hotel spas, architectural hammams,
            medical aesthetics clinics, and luxury retailers across Qatar, the GCC, Canada,
            and the United States.
          </p>
        </div>
      </section>

      {/* Program Pillars */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROGRAMS.map((program) => (
            <div key={program.num} className="border-t border-hairline pt-6">
              <h2 className="font-serif text-[23px] font-normal text-espresso">
                {program.title}
              </h2>
              <p className="mt-2.5 font-sans text-[13px] leading-[1.68] text-stone">
                {program.copy}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Open-Canvas Architectural Intake (No Card-Inside-Card Boxing) */}
      <section className="border-t border-hairline bg-alabaster">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-22 lg:px-12 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Private Intake
              </p>
              <h2 className="mt-2.5 font-serif text-[30px] font-normal leading-[1.12] tracking-[-0.02em] text-espresso sm:text-[38px]">
                Wholesale &amp; Spa Inquiries
              </h2>
              <p className="mt-4 font-sans text-[13px] leading-[1.7] text-stone">
                Complete the form below and our regional partnerships team will respond
                within two business days with wholesale terms, staff training schedules,
                and sample kit shipping details.
              </p>
              <div className="mt-8 space-y-2.5 border-t border-hairline pt-6 font-sans text-[12px] text-stone">
                <p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-espresso">
                    Gulf Desk
                  </span>{' '}
                  Msheireb Downtown, Doha
                </p>
                <p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-espresso">
                    North America
                  </span>{' '}
                  Yorkville, Toronto
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 lg:border-l lg:border-hairline lg:pl-14">
              <PartnerInquiryForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
