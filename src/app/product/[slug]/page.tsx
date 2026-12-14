import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { CATALOG, getProductByHandle, getProductsByHandles } from '@/data/catalog';
import { ProductDetailClient } from '@/components/product/ProductDetailClient';
import { buildMetadata, buildProductJsonLd } from '@/lib/seo';

export function generateStaticParams() {
  return CATALOG.map((product) => ({
    slug: product.handle,
  }));
}

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductByHandle(slug);

  if (!product) {
    return buildMetadata({
      title: 'Formulation Not Found',
      description: 'The requested MAISON ALBA formulation could not be found.',
      path: `/product/${slug}`,
    });
  }

  return buildMetadata({
    title: product.seo.title,
    description: product.seo.description,
    path: `/product/${product.handle}`,
    image: product.featuredImage.url,
    imageAlt: product.featuredImage.altText,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductByHandle(slug);

  if (!product) {
    notFound();
  }

  const pairedProducts = getProductsByHandles(product.metafields.pairedProductHandles);
  const productJsonLd = buildProductJsonLd(product, 'USD');
  const serializedJsonLd = JSON.stringify(productJsonLd).replace(/</g, '\\u003c');

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
      />
      <ProductDetailClient product={product} pairedProducts={pairedProducts} />
    </>
  );
}
