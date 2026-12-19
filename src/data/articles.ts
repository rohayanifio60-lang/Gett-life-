import type { ArticleCategory, MassageArticle } from '../types.ts';
import { ARTICLES_PART_1 } from './articlesPart1.ts';
import { ARTICLES_PART_2 } from './articlesPart2.ts';
import { ARTICLES_PART_3 } from './articlesPart3.ts';

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  'Pijat Tradisional',
  'Refleksologi & Terapi',
  'Kesehatan & Relaksasi',
  'Tips & Gaya Hidup',
  'Berita & Industri',
];

export const ALL_ARTICLES: MassageArticle[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export function getArticleBySlug(slug: string): MassageArticle | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getRelatedArticles(
  currentSlug: string,
  count = 3
): MassageArticle[] {
  const current = getArticleBySlug(currentSlug);
  if (!current) {
    return ALL_ARTICLES.slice(0, count);
  }
  const sameCategory = ALL_ARTICLES.filter(
    (item) => item.slug !== currentSlug && item.category === current.category
  );
  const others = ALL_ARTICLES.filter(
    (item) => item.slug !== currentSlug && item.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
