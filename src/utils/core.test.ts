import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALL_ARTICLES,
  ARTICLE_CATEGORIES,
  getArticleBySlug,
  getRelatedArticles,
} from '../data/articles';
import { FAQ_ITEMS, SERVICE_ITEMS } from '../data/services';
import { localizeService } from '../data/translations';
import {
  calculateCleaningEstimate,
  calculateMassageEstimate,
  filterArticles,
  formatRupiah,
} from './pricing';
import {
  buildArticleJsonLd,
  buildHomeJsonLd,
  buildRobotsTxt,
  buildSitemapXml,
  escapeHtml,
  safeJsonForScript,
} from './seo';
import { hasValidationErrors, validateInquiry } from './validation';

test('tersedia tepat 30 artikel unik lengkap dengan metadata SEO', () => {
  assert.equal(ALL_ARTICLES.length, 30);

  const slugs = new Set(ALL_ARTICLES.map((a) => a.slug));
  const ids = new Set(ALL_ARTICLES.map((a) => a.id));
  assert.equal(slugs.size, 30, 'Semua slug artikel harus unik');
  assert.equal(ids.size, 30, 'Semua ID artikel harus unik');

  for (const article of ALL_ARTICLES) {
    assert.ok(article.title.length >= 25, `Judul terlalu pendek: ${article.id}`);
    assert.ok(article.metaTitle.length >= 25, `Meta title terlalu pendek: ${article.id}`);
    assert.ok(
      article.metaDescription.length >= 80,
      `Meta description terlalu pendek: ${article.id}`
    );
    assert.ok(article.sections.length >= 2, `Artikel butuh minimal 2 subjudul: ${article.id}`);
    assert.ok(article.keyTakeaways.length >= 3, `Artikel butuh minimal 3 poin inti: ${article.id}`);
    assert.ok(
      ARTICLE_CATEGORIES.includes(article.category),
      `Kategori tidak dikenal: ${article.category}`
    );
  }
});

test('getArticleBySlug dan getRelatedArticles bekerja akurat', () => {
  const first = ALL_ARTICLES[0];
  assert.equal(getArticleBySlug(first.slug)?.id, first.id);
  assert.equal(getArticleBySlug('slug-tidak-ada'), undefined);

  const related = getRelatedArticles(first.slug, 3);
  assert.equal(related.length, 3);
  assert.ok(!related.some((item) => item.slug === first.slug));
});

test('filterArticles menyaring kategori dan kata kunci dengan tepat', () => {
  const tradisional = filterArticles(ALL_ARTICLES, 'Pijat Tradisional', '');
  assert.equal(tradisional.length, 6);

  const searchResult = filterArticles(ALL_ARTICLES, 'Semua', 'refleksologi');
  assert.ok(searchResult.length >= 4);

  const emptyResult = filterArticles(ALL_ARTICLES, 'Semua', 'zzz-tidak-ditemukan-999');
  assert.equal(emptyResult.length, 0);
});

test('sitemap.xml dan robots.txt memuat seluruh 30 artikel', () => {
  const sitemap = buildSitemapXml('https://www.gettlife.net/', ALL_ARTICLES);
  assert.ok(sitemap.includes('<loc>https://www.gettlife.net/</loc>'));
  assert.ok(sitemap.includes('<loc>https://www.gettlife.net/artikel</loc>'));
  const urlCount = (sitemap.match(/<url>/g) ?? []).length;
  assert.equal(urlCount, 32, 'Sitemap harus memuat 2 halaman utama + 30 artikel');

  for (const article of ALL_ARTICLES) {
    assert.ok(
      sitemap.includes(`/artikel/${article.slug}`),
      `Sitemap tidak memuat slug: ${article.slug}`
    );
  }

  const robots = buildRobotsTxt('https://www.gettlife.net');
  assert.ok(robots.includes('Sitemap: https://www.gettlife.net/sitemap.xml'));
});

test('escaping HTML dan JSON-LD mencegah injeksi tag script', () => {
  assert.equal(escapeHtml('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');
  const articleJson = buildArticleJsonLd('https://www.gettlife.net', ALL_ARTICLES[0]);
  const serialized = safeJsonForScript(articleJson);
  assert.ok(!serialized.includes('</script>'));

  const homeJson = buildHomeJsonLd('https://www.gettlife.net', FAQ_ITEMS);
  assert.ok(Array.isArray(homeJson['@graph']));
});

test('kalkulator estimasi biaya massage & cleaning akurat', () => {
  assert.equal(formatRupiah(120000), 'Rp120.000');
  assert.equal(
    calculateMassageEstimate({
      basePriceIdr: 120000,
      baseDurationMinutes: 60,
      selectedDurationMinutes: 90,
      sessions: 1,
      addAromatherapyOil: true,
      addWarmCompress: false,
    }),
    200000
  );
  assert.equal(
    calculateCleaningEstimate({
      basePriceIdr: 95000,
      hours: 4,
      cleaners: 2,
      addBathroomDeepClean: true,
      addBasicSupplies: true,
    }),
    450000
  );
});

test('validasi formulir kontak & kemitraan menolak input kosong dan menerima data valid', () => {
  const invalid = validateInquiry({
    name: '',
    phone: '123',
    email: 'bukan-email',
    city: '',
    topic: 'kemitraan-kota',
    message: 'halo',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.phone);
  assert.ok(invalid.email);
  assert.ok(invalid.city);
  assert.ok(invalid.message);

  const valid = validateInquiry({
    name: 'Budi Santoso',
    phone: '08132967403',
    email: 'budi@contoh.co.id',
    city: 'Bandung',
    topic: 'kemitraan-kota',
    message: 'Saya tertarik mengajukan diskusi kemitraan 1 Kota 1 Vendor di Bandung.',
  });
  assert.equal(hasValidationErrors(valid), false);
});

test('dukungan dwibahasa ID/EN untuk validasi dan katalog layanan', () => {
  const enInvalid = validateInquiry(
    {
      name: '',
      phone: '123',
      email: 'invalid',
      city: '',
      topic: 'pemesanan',
      message: 'hi',
    },
    'en'
  );
  assert.equal(hasValidationErrors(enInvalid), true);
  assert.ok(enInvalid.name?.includes('name'));
  assert.ok(enInvalid.phone?.includes('phone'));
  assert.ok(enInvalid.email?.includes('email'));
  assert.ok(enInvalid.city?.toLowerCase().includes('city'));
  assert.ok(enInvalid.message?.includes('message'));

  const firstService = SERVICE_ITEMS[0];
  const localizedEn = localizeService(firstService, 'en');
  assert.notEqual(localizedEn.name, firstService.name);
  assert.equal(localizedEn.inclusions.length, firstService.inclusions.length);
  assert.equal(localizeService(firstService, 'id').name, firstService.name);
});

