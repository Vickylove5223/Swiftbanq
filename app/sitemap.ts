import { MetadataRoute } from 'next';
import { guidesData } from '@/lib/guidesData';
import { services } from '@/lib/services';

const baseUrl = 'https://swiftbanq.com';

// Bump when page content changes materially so crawlers re-fetch.
const coreLastMod = new Date('2026-12-08');
const legalLastMod = new Date('2026-06-01');

export default function sitemap(): MetadataRoute.Sitemap {
  const latestGuide = guidesData.reduce((d, g) => (new Date(g.date) > d ? new Date(g.date) : d), new Date(0));

  const guideEntries: MetadataRoute.Sitemap = guidesData.map((guide) => ({
    url: `${baseUrl}/blog/${guide.slug}`,
    lastModified: new Date(guide.date),
    changeFrequency: 'monthly',
    priority: 0.8,
    images: [`${baseUrl}/og/blog-${guide.slug}.jpg`],
  }));

  const serviceEntries: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: coreLastMod,
    changeFrequency: 'monthly',
    priority: 0.9,
    images: [`${baseUrl}/og/${s.slug}.jpg`],
  }));

  return [
    { url: baseUrl, lastModified: coreLastMod, changeFrequency: 'weekly', priority: 1, images: [`${baseUrl}/og-image.jpg`] },
    ...serviceEntries,
    { url: `${baseUrl}/apply`, lastModified: coreLastMod, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/contact`, lastModified: coreLastMod, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: coreLastMod, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: latestGuide, changeFrequency: 'weekly', priority: 0.8 },
    ...guideEntries,
    { url: `${baseUrl}/privacy-policy`, lastModified: legalLastMod, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/data-protection`, lastModified: legalLastMod, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/complaints-policy`, lastModified: legalLastMod, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/cookie-policy`, lastModified: legalLastMod, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
