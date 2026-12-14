import type { MetadataRoute } from 'next';
import { CATALOG } from '@/data/catalog';
import { ALL_COLLECTIONS } from '@/data/collections';
import { SITE_URL } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-12-14');

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/shop`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/our-standard`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/partners`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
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
