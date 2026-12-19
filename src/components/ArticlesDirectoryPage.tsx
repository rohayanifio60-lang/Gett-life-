import { useMemo, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { PLAY_STORE_URL } from '../data/services';
import { CATEGORY_LABELS, UI_COPY, type Language } from '../data/translations';
import type { ArticleCategory } from '../types';
import { filterArticles } from '../utils/pricing';

interface ArticlesDirectoryPageProps {
  lang: Language;
  selectedCategory: ArticleCategory | 'Semua';
  onSelectCategory: (category: ArticleCategory | 'Semua') => void;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function ArticlesDirectoryPage({
  lang,
  selectedCategory,
  onSelectCategory,
  onNavigate,
}: ArticlesDirectoryPageProps) {
  const t = UI_COPY[lang].articlesDir;
  const ctaPlay = UI_COPY[lang].nav.downloadPlay;
  const [query, setQuery] = useState('');

  const filtered = useMemo(
    () => filterArticles(ALL_ARTICLES, selectedCategory, query),
    [selectedCategory, query]
  );

  const categories: Array<ArticleCategory | 'Semua'> = ['Semua', ...ARTICLE_CATEGORIES];

  return (
    <div className="bg-white min-h-[70vh]">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-orange-50/80 to-white border-b border-zinc-200/80 py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-orange-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            {t.backHome}
          </a>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold text-orange-700 mb-2">{t.eyebrow}</p>
              <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-zinc-900 leading-tight">
                {t.title}
              </h1>
              <p className="mt-4 text-base text-zinc-600 leading-relaxed max-w-2xl">
                {t.subtitle}
              </p>
              {t.langNote && (
                <p className="mt-2 text-xs font-medium text-zinc-500">{t.langNote}</p>
              )}
            </div>

            <div className="text-sm text-zinc-600 shrink-0">
              <span className="font-display font-bold text-3xl text-orange-600 tabular-nums">
                {ALL_ARTICLES.length}
              </span>
              <span className="block text-xs text-zinc-500">{t.availableLabel}</span>
            </div>
          </div>

          {/* Search & category filters */}
          <div className="mt-8 flex flex-col gap-4">
            <div className="relative max-w-lg">
              <Search
                className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="cari-artikel" className="sr-only">
                {t.searchLabel}
              </label>
              <input
                id="cari-artikel"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full h-11 rounded-xl border border-zinc-300 bg-white pl-10 pr-10 text-sm text-zinc-900 focus:border-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-600/20"
              />
              {query && (
                <button
                  type="button"
                  aria-label={t.clearSearch}
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-900"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label={t.searchLabel}
            >
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-orange-600 text-white'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-orange-100 hover:text-orange-800'
                    }`}
                  >
                    {CATEGORY_LABELS[lang][cat]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Article grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 text-sm text-zinc-600">
            <p data-testid="articles-count" className="tabular-nums">
              {t.showingPrefix}{' '}
              <strong className="font-semibold text-zinc-900">{filtered.length}</strong>{' '}
              {t.showingMid} {ALL_ARTICLES.length} {t.showingUnit}
              {selectedCategory !== 'Semua'
                ? ` ${t.showingInCat} ${CATEGORY_LABELS[lang][selectedCategory]}`
                : ''}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 py-14 px-6 text-center">
              <h2 className="font-display font-bold text-xl text-zinc-900 mb-2">
                {t.emptyTitle}
              </h2>
              <p className="text-sm text-zinc-600 mb-5">
                {t.emptyBody} &ldquo;{query}&rdquo;. {t.emptyHint}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  onSelectCategory('Semua');
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
              >
                {t.resetBtn}
              </button>
            </div>
          ) : (
            <div
              data-testid="articles-grid"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10"
            >
              {filtered.map((article) => (
                <article
                  key={article.id}
                  data-article-card
                  className="flex flex-col border-b border-zinc-200 pb-6"
                >
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                    <span className="font-semibold text-orange-700 tabular-nums">
                      #{String(article.id).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{CATEGORY_LABELS[lang][article.category]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">
                      {article.readTimeMinutes} {t.minShort}
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-lg text-zinc-900 leading-snug mb-2">
                    <a
                      href={`/artikel/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/artikel/${article.slug}`);
                      }}
                      className="hover:text-orange-700 transition-colors"
                    >
                      {article.title}
                    </a>
                  </h2>

                  <p className="text-sm text-zinc-600 leading-relaxed mb-4 flex-1">
                    {article.excerpt}
                  </p>

                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-500">
                    <span>{article.displayDate}</span>
                    <a
                      href={`/artikel/${article.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/artikel/${article.slug}`);
                      }}
                      className="font-semibold text-orange-700 hover:text-orange-800 whitespace-nowrap"
                    >
                      {t.readMore}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Bottom app banner */}
          <div className="mt-16 rounded-2xl bg-orange-600 text-white p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="font-display font-bold text-2xl mb-2">{t.bannerTitle}</h2>
              <p className="text-sm text-orange-50 leading-relaxed">{t.bannerSubtitle}</p>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-orange-700 bg-white hover:bg-orange-50 rounded-xl transition-colors whitespace-nowrap shrink-0"
            >
              {ctaPlay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

