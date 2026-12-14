import Image from 'next/image';
import { PartnerInquiryForm } from '@/components/partners/PartnerInquiryForm';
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
      {/* Full-Bleed 50/50 Editorial Split Hero */}
      <section className="grid grid-cols-1 border-b border-hairline bg-sand lg:grid-cols-2">
        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-20 lg:py-24">
          <p className="font-mono text-[10px] font-normal uppercase tracking-[0.14em] text-burgundy">
            Trade &amp; Hospitality Portal
          </p>
          <h1 className="mt-3 max-w-lg font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Partner with <em className="italic">the Maison.</em>
          </h1>
          <p className="mt-5 max-w-md font-sans text-[14px] leading-[1.7] text-stone">
            We collaborate selectively with five-star hotel spas, architectural hammams,
            medical aesthetics clinics, and luxury retailers across Qatar, the GCC, Canada,
            and the United States.
          </p>
          <p className="mt-8 border-t border-hairline pt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
            Doha · Dubai · Toronto · Montreal · New York
          </p>
        </div>

        <div className="relative min-h-[420px] w-full overflow-hidden bg-alabaster lg:min-h-[620px]">
          <Image
            src="/images/editorial-partners.jpg"
            alt="Architectural travertine hotel spa sanctuary featuring MAISON ALBA apothecary vessels"
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="h-full w-full object-cover"
          />
        </div>
      </section>

      {/* Program Pillars */}
      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {PROGRAMS.map((program) => (
            <div key={program.num} className="border-t border-hairline pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-burgundy">
                {program.num}
              </p>
              <h2 className="mt-2 font-serif text-[23px] font-normal text-espresso">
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
                Request Trade Dossier
              </h2>
              <p className="mt-4 font-sans text-[13px] leading-[1.7] text-stone">
                Complete the intake ledger and our regional partnerships desk will respond
                within two business days with program terms, protocol training calendars,
                and sample coffret logistics.
              </p>
              <div className="mt-8 space-y-2.5 border-t border-hairline pt-6 font-sans text-[12px] text-stone">
                <p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-espresso">
                    Gulf Desk
                  </span>{' '}
                  — Msheireb Downtown, Doha
                </p>
                <p>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-espresso">
                    North America
                  </span>{' '}
                  — Yorkville, Toronto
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
