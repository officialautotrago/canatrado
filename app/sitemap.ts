import type { MetadataRoute } from 'next';
import { CATEGORIES } from '@/lib/categories';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://canatrado.com';
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: base,                         lastModified: now, changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${base}/buyers`,             lastModified: now, changeFrequency: 'weekly',  priority: 0.95 },
    { url: `${base}/suppliers`,          lastModified: now, changeFrequency: 'weekly',  priority: 0.95 },
    { url: `${base}/categories`,         lastModified: now, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${base}/how-it-works`,       lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/partners`,           lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/about`,              lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact`,            lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/privacy`,            lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${base}/terms`,              lastModified: now, changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${base}/trade-compliance`,   lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
  ];

  const categoryPages: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
    url: `${base}/categories/${cat.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticPages, ...categoryPages];
}
