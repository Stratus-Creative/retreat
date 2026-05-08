import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://chigoecreek.com';
  const now = new Date();
  return [
    // v1 (current production)
    { url: base, lastModified: now, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${base}/estate`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/lake-house`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/townhomes`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/about`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.8 },
    // v2 (redesign — also crawlable)
    { url: `${base}/v2`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/v2/estate`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/v2/lake-house`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/v2/townhomes`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${base}/v2/about`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/v2/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
  ];
}
