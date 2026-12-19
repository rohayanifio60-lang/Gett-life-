import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import { ALL_ARTICLES, getArticleBySlug } from './src/data/articles.ts';
import { FAQ_ITEMS } from './src/data/services.ts';
import type { InquiryPayload, InquiryResult } from './src/types.ts';
import {
  buildArticleCrawlerMarkup,
  buildArticleJsonLd,
  buildHomeJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  escapeHtml,
  normalizeBaseUrl,
  safeJsonForScript,
} from './src/utils/seo.ts';
import { hasValidationErrors, validateInquiry } from './src/utils/validation.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const port = Number(process.env.PORT || 3000);

const recentInquiries: Array<InquiryResult & { city: string; topic: InquiryPayload['topic'] }> = [];

function resolveBaseUrl(req: Request): string {
  if (process.env.APP_URL && process.env.APP_URL.trim().length > 0) {
    return normalizeBaseUrl(process.env.APP_URL);
  }
  const forwardedProto = req.get('x-forwarded-proto');
  const proto = forwardedProto ? forwardedProto.split(',')[0].trim() : req.protocol;
  const host = req.get('host');
  if (host) {
    return normalizeBaseUrl(`${proto}://${host}`);
  }
  return 'https://www.gettlife.net';
}

function injectSeoMeta(
  template: string,
  req: Request,
  opts: {
    title: string;
    description: string;
    canonicalPath: string;
    ogType: 'website' | 'article';
    jsonLd: Record<string, unknown>;
    crawlerBody?: string;
  }
): string {
  const origin = resolveBaseUrl(req);
  const canonicalUrl = `${origin}${opts.canonicalPath}`;
  const safeTitle = escapeHtml(opts.title);
  const safeDesc = escapeHtml(opts.description);
  const safeCanonical = escapeHtml(canonicalUrl);

  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/i,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:type" content="${opts.ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/i,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<script id="gettlife-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="gettlife-jsonld" type="application/ld+json">${safeJsonForScript(
      opts.jsonLd
    )}</script>`
  );

  if (opts.crawlerBody) {
    html = html.replace('<!--ssr-outlet-->', opts.crawlerBody);
  }
  return html;
}

async function createServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', true);
  app.use(express.json({ limit: '64kb' }));

  // Dynamic SEO endpoints for Googlebot indexing
  app.get('/robots.txt', (req: Request, res: Response) => {
    res.type('text/plain; charset=utf-8').send(buildRobotsTxt(resolveBaseUrl(req)));
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    res.type('application/xml; charset=utf-8').send(buildSitemapXml(resolveBaseUrl(req), ALL_ARTICLES));
  });

  // Public articles API (metadata list & single article)
  app.get('/api/articles', (_req: Request, res: Response) => {
    res.json({
      total: ALL_ARTICLES.length,
      articles: ALL_ARTICLES,
    });
  });

  app.get('/api/articles/:slug', (req: Request, res: Response) => {
    const article = getArticleBySlug(String(req.params.slug || ''));
    if (!article) {
      res.status(404).json({ error: 'Artikel tidak ditemukan.' });
      return;
    }
    res.json(article);
  });

  // Inquiry & partnership contact endpoint with strict validation
  app.post('/api/inquiries', (req: Request, res: Response) => {
    const body = req.body as Partial<InquiryPayload>;
    const allowedTopics = new Set<InquiryPayload['topic']>([
      'pemesanan',
      'kemitraan-kota',
      'daftar-terapis',
      'korporasi',
    ]);
    const payload: InquiryPayload = {
      name: typeof body.name === 'string' ? body.name.slice(0, 120) : '',
      phone: typeof body.phone === 'string' ? body.phone.slice(0, 30) : '',
      email: typeof body.email === 'string' ? body.email.slice(0, 160) : '',
      city: typeof body.city === 'string' ? body.city.slice(0, 80) : '',
      topic:
        typeof body.topic === 'string' && allowedTopics.has(body.topic as InquiryPayload['topic'])
          ? (body.topic as InquiryPayload['topic'])
          : 'pemesanan',
      message: typeof body.message === 'string' ? body.message.slice(0, 1200) : '',
    };

    const errors = validateInquiry(payload);
    if (hasValidationErrors(errors)) {
      res.status(400).json({ error: 'Mohon lengkapi data yang diminta dengan benar.', errors });
      return;
    }

    const result: InquiryResult = {
      id: `GL-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      receivedAt: new Date().toISOString(),
      topic: payload.topic,
      name: payload.name.trim(),
    };
    recentInquiries.unshift({ ...result, city: payload.city.trim(), topic: payload.topic });
    if (recentInquiries.length > 50) {
      recentInquiries.pop();
    }

    res.status(201).json(result);
  });

  const distDir = path.resolve(__dirname, 'dist');
  let vite: import('vite').ViteDevServer | undefined;

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir, { index: false }));
  }

  // SPA + Server-side SEO injection catch-all
  app.use(async (req: Request, res: Response, next) => {
    if (req.method !== 'GET' || req.path.startsWith('/api/')) {
      next();
      return;
    }

    try {
      const url = req.originalUrl;
      let template: string;
      if (!isProduction && vite) {
        template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        template = await vite.transformIndexHtml(url, template);
      } else {
        template = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
      }

      const origin = resolveBaseUrl(req);
      const pathname = req.path;
      let renderedHtml: string;

      if (pathname.startsWith('/artikel/')) {
        const slug = decodeURIComponent(pathname.replace(/^\/artikel\//, '').replace(/\/+$/, ''));
        const article = getArticleBySlug(slug);
        if (article) {
          renderedHtml = injectSeoMeta(template, req, {
            title: article.metaTitle,
            description: article.metaDescription,
            canonicalPath: `/artikel/${article.slug}`,
            ogType: 'article',
            jsonLd: buildArticleJsonLd(origin, article),
            crawlerBody: buildArticleCrawlerMarkup(article),
          });
        } else {
          res.status(404);
          renderedHtml = injectSeoMeta(template, req, {
            title: 'Artikel Tidak Ditemukan | Gett Life Indonesia',
            description:
              'Jelajahi artikel kesehatan, pijat tradisional, refleksologi, dan kebersihan rumah resmi dari Gett Life – PT Manason Jaya Mandiri yang didirikan oleh Doni Manason.',
            canonicalPath: '/artikel',
            ogType: 'website',
            jsonLd: buildHomeJsonLd(origin, FAQ_ITEMS),
          });
        }
      } else if (pathname === '/artikel' || pathname === '/artikel/') {
        renderedHtml = injectSeoMeta(template, req, {
          title: 'Artikel Berita & Edukasi Massage Lengkap di Indonesia | Gett Life',
          description:
            'Kumpulan artikel edukasi kesehatan dan berita massage dari Gett Life: pijat tradisional, refleksologi kaki, lulur rempah, aromaterapi, tips pijat panggilan aman, hingga peluang kemitraan 1 Kota 1 Vendor.',
          canonicalPath: '/artikel',
          ogType: 'website',
          jsonLd: buildHomeJsonLd(origin, FAQ_ITEMS),
          crawlerBody: `<section><h1>Artikel Berita & Edukasi Massage Gett Life</h1><ul>${ALL_ARTICLES.map(
            (a) =>
              `<li><a href="/artikel/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a></li>`
          ).join('')}</ul></section>`,
        });
      } else {
        renderedHtml = injectSeoMeta(template, req, {
          title:
            'Gett Life – Layanan Massage & Cleaning Service Profesional Panggilan ke Rumah, Apartemen, dan Kantor di Indonesia | PT Manason Jaya Mandiri',
          description:
            'Pesan layanan pijat panggilan profesional (Gett Massage) dan jasa kebersihan rumah, apartemen, kos, hingga kantor (Gett Cleaning) langsung lewat aplikasi Gett Life dari PT Manason Jaya Mandiri yang didirikan oleh Doni Manason. Didukung 1.000+ tenaga kerja Indonesia terpercaya dengan standar SOP ketat, peralatan lengkap, tarif transparan, serta artikel edukasi kesehatan dan berita massage.',
          canonicalPath: '/',
          ogType: 'website',
          jsonLd: buildHomeJsonLd(origin, FAQ_ITEMS),
        });
      }

      res.status(res.statusCode || 200).set({ 'Content-Type': 'text/html; charset=utf-8' }).end(renderedHtml);
    } catch (error) {
      if (vite) {
        vite.ssrFixStacktrace(error as Error);
      }
      next(error);
    }
  });

  app.listen(port, '0.0.0.0', () => {
    console.log(`Gett Life server running on http://localhost:${port}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
