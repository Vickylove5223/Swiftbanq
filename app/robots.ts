import { MetadataRoute } from 'next';

const baseUrl = 'https://swiftbanq.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
      // AI search and answer engines: allowed so SwiftBanq can be found and cited.
      {
        userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended'],
        allow: '/',
        disallow: ['/api/'],
      },
      // SEO scrapers that only add crawl load.
      {
        userAgent: ['SemrushBot', 'DotBot', 'AhrefsBot', 'MJ12bot', 'Omgilibot'],
        disallow: '/',
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
