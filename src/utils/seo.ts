import type { FaqItem, MassageArticle } from '../types';

export const DEFAULT_SITE_URL = 'https://www.gettlife.net';

export function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function escapeXml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export function normalizeBaseUrl(rawUrl?: string): string {
  if (!rawUrl || !rawUrl.trim()) {
    return DEFAULT_SITE_URL;
  }
  return rawUrl.trim().replace(/\/+$/, '');
}

export function buildSitemapXml(baseUrl: string, articles: MassageArticle[]): string {
  const origin = normalizeBaseUrl(baseUrl);
  const latestDate = articles[0]?.publishedAt ?? '2026-11-28';

  const staticEntries = [
    { loc: `${origin}/`, lastmod: latestDate, changefreq: 'weekly', priority: '1.0' },
    { loc: `${origin}/artikel`, lastmod: latestDate, changefreq: 'weekly', priority: '0.9' },
  ];

  const articleEntries = articles.map((article) => ({
    loc: `${origin}/artikel/${encodeURIComponent(article.slug)}`,
    lastmod: article.publishedAt,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const urlsXml = [...staticEntries, ...articleEntries]
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>`;
}

export function buildRobotsTxt(baseUrl: string): string {
  const origin = normalizeBaseUrl(baseUrl);
  return `User-agent: *
Allow: /
Sitemap: ${origin}/sitemap.xml
`;
}

export function buildHomeJsonLd(baseUrl: string, faqs: FaqItem[]): Record<string, unknown> {
  const origin = normalizeBaseUrl(baseUrl);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: 'Gett Life Indonesia',
        legalName: 'PT Manason Jaya Mandiri',
        founder: {
          '@type': 'Person',
          name: 'Doni Manason',
        },
        url: origin,
        logo: `${origin}/assets/aistudio/IMG_20260822_083640_54c538d8.png`,
        telephone: '+628132967403',
        sameAs: ['https://play.google.com/store/apps/details?id=net.gettlife.app'],
      },
      {
        '@type': 'MobileApplication',
        name: 'Gett Life - Massage & Cleaning',
        operatingSystem: 'ANDROID',
        applicationCategory: 'LifestyleApplication',
        downloadUrl: 'https://play.google.com/store/apps/details?id=net.gettlife.app',
        description:
          'Layanan pijat panggilan profesional (Gett Massage) dan jasa kebersihan rumah harian (Gett Cleaning) dari PT Manason Jaya Mandiri didukung 1.000+ mitra terpercaya.',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'IDR',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export function buildArticleJsonLd(
  baseUrl: string,
  article: MassageArticle
): Record<string, unknown> {
  const origin = normalizeBaseUrl(baseUrl);
  const articleUrl = `${origin}/artikel/${article.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        keywords: article.keywords.join(', '),
        articleSection: article.category,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        inLanguage: 'id-ID',
        mainEntityOfPage: articleUrl,
        author: {
          '@type': 'Person',
          name: article.author,
          jobTitle: article.authorRole,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Gett Life – PT Manason Jaya Mandiri',
          url: origin,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Beranda',
            item: `${origin}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Artikel Massage',
            item: `${origin}/artikel`,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };
}

export function safeJsonForScript(data: Record<string, unknown>): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function buildArticleCrawlerMarkup(article: MassageArticle): string {
  const sectionsHtml = article.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('')}</section>`
    )
    .join('');

  return `<article><h1>${escapeHtml(article.title)}</h1><p>${escapeHtml(
    article.metaDescription
  )}</p>${sectionsHtml}</article>`;
}
