import { ArrowRight } from 'lucide-react';
import { ALL_ARTICLES, ARTICLE_CATEGORIES } from '../data/articles';
import { CATEGORY_LABELS, UI_COPY, type Language } from '../data/translations';
import type { ArticleCategory } from '../types';

interface ArticlesPreviewSectionProps {
  lang: Language;
  onNavigate: (path: string, sectionId?: string) => void;
  onSelectCategory: (category: ArticleCategory | 'Semua') => void;
}

export function ArticlesPreviewSection({
  lang,
  onNavigate,
  onSelectCategory,
}: ArticlesPreviewSectionProps) {
  const t = UI_COPY[lang].articlesPreview;
  const featured = ALL_ARTICLES.slice(0, 6);

  return (
    <section id="berita" className="py-16 lg:py-24 bg-white scroll-mt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-orange-700 mb-2">{t.eyebrow}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900">
              {t.title}
            </h2>
            <p className="mt-3 text-base text-zinc-600 leading-relaxed">{t.subtitle}</p>
          </div>
          <a
            href="/artikel"
            onClick={(e) => {
              e.preventDefault();
              onSelectCategory('Semua');
              onNavigate('/artikel');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            {t.cta}
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Category jump buttons */}
        <div className="flex flex-wrap gap-2 pb-8 border-b border-zinc-200 mb-8">
          {ARTICLE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                onSelectCategory(category);
                onNavigate('/artikel');
              }}
              className="px-3.5 py-2 text-xs sm:text-sm font-medium text-zinc-700 bg-zinc-100 hover:bg-orange-100 hover:text-orange-800 rounded-lg transition-colors whitespace-nowrap"
            >
              {CATEGORY_LABELS[lang][category]}
            </button>
          ))}
        </div>

        {/* Featured 6 articles grid with clean unboxed metadata */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((article) => (
            <article key={article.id} className="flex flex-col border-b border-zinc-200 pb-6">
              <div className="flex items-center gap-2 text-xs text-zinc-500 mb-2">
                <span className="font-medium text-orange-700">
                  {CATEGORY_LABELS[lang][article.category]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {article.readTimeMinutes} {t.readTime}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg text-zinc-900 leading-snug mb-2">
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
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed mb-4 flex-1">
                {article.excerpt}
              </p>
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{article.displayDate}</span>
                <a
                  href={`/artikel/${article.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/artikel/${article.slug}`);
                  }}
                  className="font-semibold text-orange-700 hover:text-orange-800"
                >
                  {t.readArticle}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

