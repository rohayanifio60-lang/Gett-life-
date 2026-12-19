import type { ArticleCategory, MassageArticle } from '../types';

export interface MassageEstimateInput {
  basePriceIdr: number;
  baseDurationMinutes: number;
  selectedDurationMinutes: 60 | 90 | 120;
  sessions: number;
  addAromatherapyOil: boolean;
  addWarmCompress: boolean;
}

export interface CleaningEstimateInput {
  basePriceIdr: number;
  hours: 2 | 3 | 4;
  cleaners: 1 | 2;
  addBathroomDeepClean: boolean;
  addBasicSupplies: boolean;
}

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rp${safe.toLocaleString('id-ID')}`;
}

export function calculateMassageEstimate(input: MassageEstimateInput): number {
  const ratio = input.selectedDurationMinutes / Math.max(30, input.baseDurationMinutes);
  const perSessionBase = Math.round((input.basePriceIdr * ratio) / 5000) * 5000;
  const extras =
    (input.addAromatherapyOil ? 20000 : 0) + (input.addWarmCompress ? 15000 : 0);
  const sessionCount = Math.max(1, Math.min(5, Math.floor(input.sessions)));
  return (perSessionBase + extras) * sessionCount;
}

export function calculateCleaningEstimate(input: CleaningEstimateInput): number {
  const hourMultiplier = input.hours / 2;
  const laborBase = Math.round((input.basePriceIdr * hourMultiplier) / 5000) * 5000;
  const teamTotal = laborBase * input.cleaners;
  const addOns =
    (input.addBathroomDeepClean ? 45000 : 0) + (input.addBasicSupplies ? 25000 : 0);
  return teamTotal + addOns;
}

export function filterArticles(
  articles: MassageArticle[],
  category: ArticleCategory | 'Semua',
  query: string
): MassageArticle[] {
  const normalizedQuery = query.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCategory = category === 'Semua' || article.category === category;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      article.title,
      article.excerpt,
      article.metaDescription,
      article.category,
      article.author,
      ...article.keywords,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });
}
