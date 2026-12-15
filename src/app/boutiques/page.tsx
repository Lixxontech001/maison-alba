import Image from 'next/image';
import { buildMetadata } from '@/lib/seo';
import { Button } from '@/components/ui/Button';

export const metadata = buildMetadata({
  title: 'Boutiques & Counters',
  description:
    'Visit Maison Alba boutiques and spa counters across Doha, Dubai, Toronto, Montreal, and New York for skin consultations and gift wrapping.',
  path: '/boutiques',
  image: '/images/pexels/pexels-15528970.jpg',
});

const LOCATIONS = [
  {
    city: 'Doha',
    country: 'Qatar',
    name: 'Msheireb Flagship & Skin Studio',
    address: 'Sikkat Wadi Msheireb, Building M4, Downtown Doha',
    hours: 'Daily, 10:00 AM to 10:00 PM (Fri 1:00 PM to 11:00 PM)',
    phone: '+974 4401 0180',
    services: 'Private consultations, monogram gift wrapping, hammam bar',
  },
  {
    city: 'Doha',
    country: 'Qatar',
    name: 'West Bay Spa Counter',
    address: 'Diplomatic Area, Corniche Waterfront Gallery',
    hours: 'Daily, 10:00 AM to 9:00 PM',
    phone: '+974 4401 0240',
    services: 'Express skin checks, refill drop-off, travel sets',
  },
  {
    city: 'Dubai',
    country: 'United Arab Emirates',
    name: 'DIFC Gate Village Salon',
    address: 'Gate Village 06, Level 1, DIFC',
    hours: 'Daily, 10:00 AM to 10:00 PM',
    phone: '+971 4 550 0190',
    services: 'Private treatment room, custom gift coffrets',
  },
  {
    city: 'Toronto',
    country: 'Canada',
    name: 'Yorkville Apothecary',
    address: '108 Cumberland Street, Yorkville, ON',
    hours: 'Mon to Sat 10:00 AM to 7:00 PM, Sun 11:00 AM to 6:00 PM',
    phone: '+1 416 555 0148',
    services: 'Skin barrier consultations, cold-weather layering edits',
  },
  {
    city: 'Montreal',
    country: 'Canada',
    name: 'Old Port Counter',
    address: '412 Rue Saint-Paul Ouest, QC',
    hours: 'Tue to Sun, 11:00 AM to 6:30 PM',
    phone: '+1 514 555 0192',
    services: 'Gift wrapping, discovery samples, refill station',
  },
  {
    city: 'New York',
    country: 'United States',
    name: 'SoHo Showroom',
    address: '92 Mercer Street, Suite 2B, New York, NY',
    hours: 'Wed to Sun, 11:00 AM to 7:00 PM',
    phone: '+1 212 555 0164',
    services: 'By-appointment consultations, press archive',
  },
];

export default function BoutiquesPage() {
  return (
    <div>
      <section className="relative h-[420px] w-full overflow-hidden bg-sand sm:h-[500px]">
        <Image
          src="/images/pexels/pexels-15528970.jpg"
          alt="Warm travertine Maison Alba flagship interior with recessed lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-espresso/20 to-transparent" />
        <div className="relative mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16">
          <h1 className="font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.02em] text-alabaster sm:text-[54px]">
            Boutiques
          </h1>
          <p className="mt-3 max-w-lg font-sans text-[14px] leading-[1.6] text-alabaster/90">
            Test textures in person, refill empty glass bottles, or sit for a quiet 20-minute
            routine consultation in Doha, Dubai, Toronto, Montreal, and New York.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {LOCATIONS.map((loc) => (
            <article key={loc.name} className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                {loc.city}, {loc.country}
              </p>
              <h2 className="mt-2 font-serif text-[23px] font-normal leading-snug text-espresso">
                {loc.name}
              </h2>
              <p className="mt-3 font-sans text-[13px] leading-[1.6] text-espresso">
                {loc.address}
              </p>
              <p className="mt-2 font-sans text-[12.5px] leading-[1.55] text-stone">
                {loc.hours}
              </p>
              <p className="mt-1 font-mono text-[11px] text-stone">{loc.phone}</p>
              <p className="mt-4 font-sans text-[12px] leading-[1.55] text-stone">
                {loc.services}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-hairline pt-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-[26px] font-normal text-espresso">
              Book a complimentary consultation
            </h2>
            <p className="mt-1 font-sans text-[13.5px] text-stone">
              Prefer advice from home? Write to our skin specialists or start the online routine
              finder.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/routine-finder" variant="primary">
              Routine Finder
            </Button>
            <Button href="/contact" variant="secondary">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
