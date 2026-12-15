import type { Metadata } from 'next';
import type { CurrencyCode, Product } from '@/types/shopify';
import { CURRENCY_CONFIG, convertUsdAmount } from './currency';

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://maison-alba-sooty.vercel.app';
export const DEFAULT_OG_IMAGE = '/images/editorial/hero-campaign-bespoke.jpg';

export interface BuildMetadataInput {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
}

export function buildMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = 'MAISON ALBA — Clean Clinical Skincare & Botanical Rituals',
}: BuildMetadataInput): Metadata {
  const canonicalUrl = path.startsWith('/') ? path : `/${path}`;
  const fullTitle = `${title} | MAISON ALBA`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: `${SITE_URL}${canonicalUrl}`,
      siteName: 'MAISON ALBA',
      title: fullTitle,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export interface ProductJsonLdOffer {
  '@type': 'Offer';
  sku: string;
  url: string;
  priceCurrency: CurrencyCode;
  price: string;
  availability: 'https://schema.org/InStock' | 'https://schema.org/OutOfStock';
  seller: {
    '@type': 'Organization';
    name: 'MAISON ALBA';
  };
}

export interface ProductJsonLd {
  '@context': 'https://schema.org';
  '@type': 'Product';
  name: string;
  description: string;
  image: string[];
  sku: string;
  brand: {
    '@type': 'Brand';
    name: 'MAISON ALBA';
  };
  aggregateRating: {
    '@type': 'AggregateRating';
    ratingValue: string;
    reviewCount: number;
    bestRating: string;
    worstRating: string;
  };
  offers: ProductJsonLdOffer[];
}

export function buildProductJsonLd(
  product: Product,
  currency: CurrencyCode = 'USD',
): ProductJsonLd {
  const productUrl = `${SITE_URL}/product/${product.handle}`;
  const rate = CURRENCY_CONFIG[currency].rate;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.seo.description || product.description,
    image: product.images.map((img) => `${SITE_URL}${img.url}`),
    sku: product.variants[0]?.sku ?? product.handle,
    brand: {
      '@type': 'Brand',
      name: 'MAISON ALBA',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.ratingSummary.average.toFixed(1),
      reviewCount: product.ratingSummary.count,
      bestRating: '5',
      worstRating: '1',
    },
    offers: product.variants.map((variant) => ({
      '@type': 'Offer',
      sku: variant.sku,
      url: productUrl,
      priceCurrency: currency,
      price:
        rate === 1
          ? variant.price.amount.toFixed(2)
          : convertUsdAmount(variant.price.amount, currency).toFixed(2),
      availability: variant.availableForSale
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'MAISON ALBA',
      },
    })),
  };
}
