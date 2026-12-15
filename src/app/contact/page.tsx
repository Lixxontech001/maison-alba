import Link from 'next/link';
import { ContactForm } from '@/components/contact/ContactForm';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Contact',
  description:
    'Reach the MAISON ALBA team in Doha or Toronto for routine guidance, order support, shipping questions, or press inquiries.',
  path: '/contact',
});

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-hairline bg-sand/50">
        <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
              <li>
                <Link href="/" className="transition-colors hover:text-espresso">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-espresso">Contact</li>
            </ol>
          </nav>

          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-burgundy">
            Support &amp; Studios
          </p>
          <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.02em] text-espresso sm:text-[52px]">
            Contact
          </h1>
          <p className="mt-4 max-w-xl font-sans text-[14px] leading-[1.7] text-stone">
            Questions about layering actives, an existing order, or regional availability?
            Our client care team replies within one business day.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="space-y-8 lg:col-span-4">
            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Doha Studio
              </p>
              <p className="mt-2 font-serif text-[20px] text-espresso">
                Msheireb Downtown
              </p>
              <p className="mt-1 font-sans text-[13px] text-stone">
                doha@maisonalba.com
              </p>
              <p className="mt-1 font-sans text-[12px] text-stone">
                Sun – Thu · 9:00 AM – 6:00 PM AST
              </p>
            </div>

            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Toronto Office
              </p>
              <p className="mt-2 font-serif text-[20px] text-espresso">
                Yorkville Avenue
              </p>
              <p className="mt-1 font-sans text-[13px] text-stone">
                care@maisonalba.com
              </p>
              <p className="mt-1 font-sans text-[12px] text-stone">
                Mon – Fri · 9:00 AM – 6:00 PM EST
              </p>
            </div>

            <div className="border-t border-hairline pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone">
                Wholesale &amp; Spas
              </p>
              <Link
                href="/partners"
                className="link-editorial mt-2 font-sans text-[11px] font-medium uppercase tracking-[0.14em] text-espresso hover:text-burgundy"
              >
                Visit Partners Page
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8 lg:border-l lg:border-hairline lg:pl-14">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
