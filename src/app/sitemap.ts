import type { MetadataRoute } from 'next';
import { CATALOG } from '@/data/catalog';
import { ALL_COLLECTIONS } from '@/data/collections';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-15');

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/shop`, lastModified, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/our-standard`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/ingredients`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/shipping-and-returns`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/faq`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/partners`, lastModified, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/boutiques`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${SITE_URL}/routine-finder`, lastModified, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${SITE_URL}/track-order`, lastModified, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/privacy`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = ALL_COLLECTIONS.map((collection) => ({
    url: `${SITE_URL}/collections/${collection.handle}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const productRoutes: MetadataRoute.Sitemap = CATALOG.map((product) => ({
    url: `${SITE_URL}/product/${product.handle}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
