import { Suspense } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ALL_COLLECTIONS, getCollectionByHandle } from '@/data/collections';
import { ShopClientView } from '@/components/shop/ShopClientView';
import { buildMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return ALL_COLLECTIONS.map((collection) => ({
    handle: collection.handle,
  }));
}

interface CollectionPageProps {
  params: Promise<{ handle: string }>;
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);

  if (!collection) {
    return buildMetadata({
      title: 'Collection Not Found',
      description: 'The requested MAISON ALBA collection could not be found.',
      path: `/collections/${handle}`,
    });
  }

  return buildMetadata({
    title: collection.seo.title,
    description: collection.seo.description,
    path: `/collections/${collection.handle}`,
    image: collection.image.url,
    imageAlt: collection.image.altText,
  });
}

function CollectionGridFallback() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 md:grid-cols-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="space-y-3">
            <div className="aspect-[4/5] w-full bg-sand" />
            <div className="h-3 w-20 bg-sand" />
            <div className="h-5 w-4/5 bg-sand" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { handle } = await params;
  const collection = getCollectionByHandle(handle);

  if (!collection) {
    notFound();
  }

  return (
    <>
      {/* Editorial Collection Banner */}
      <section className="border-b border-hairline bg-sand/60">
        <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 font-sans text-[10px] uppercase tracking-[0.15em] text-stone">
              <li>
                <Link href="/" className="transition-colors hover:text-espresso">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/shop" className="transition-colors hover:text-espresso">
                  Shop
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-espresso">{collection.title}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 lg:gap-12">
            <div className="md:col-span-8 lg:col-span-9">
              <p className="font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-burgundy sm:text-[11px]">
                {collection.eyebrow}
              </p>
              <h1 className="mt-3 font-serif text-[36px] font-normal leading-[1.08] tracking-[-0.02em] text-espresso sm:text-[48px] lg:text-[54px]">
                {collection.title}
              </h1>
              <p className="mt-4 max-w-2xl font-sans text-[14px] leading-[1.7] text-stone sm:text-[15px]">
                {collection.description}
              </p>
            </div>

            <div className="hidden md:col-span-4 md:block lg:col-span-3">
              <div className="relative aspect-[4/5] w-full max-w-[240px] overflow-hidden border border-hairline bg-sand md:ml-auto">
                <Image
                  src={collection.image.url}
                  alt={collection.image.altText}
                  fill
                  priority
                  sizes="(min-width: 1024px) 240px, 28vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={<CollectionGridFallback />}>
        <ShopClientView lockedCollection={collection} />
      </Suspense>
    </>
  );
}
