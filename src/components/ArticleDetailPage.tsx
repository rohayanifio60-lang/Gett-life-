import { ArrowLeft, ArrowRight, Check, Download } from 'lucide-react';
import { ALL_ARTICLES, getRelatedArticles } from '../data/articles';
import { PLAY_STORE_URL } from '../data/services';
import { CATEGORY_LABELS, UI_COPY, type Language } from '../data/translations';
import type { MassageArticle } from '../types';

interface ArticleDetailPageProps {
  lang: Language;
  article: MassageArticle;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function ArticleDetailPage({ lang, article, onNavigate }: ArticleDetailPageProps) {
  const t = UI_COPY[lang].articleDetail;
  const index = ALL_ARTICLES.findIndex((item) => item.id === article.id);
  const prevArticle = index > 0 ? ALL_ARTICLES[index - 1] : undefined;
  const nextArticle =
    index >= 0 && index < ALL_ARTICLES.length - 1 ? ALL_ARTICLES[index + 1] : undefined;
  const related = getRelatedArticles(article.slug, 3);

  return (
    <article className="bg-white py-10 lg:py-16">
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="text-xs sm:text-sm text-zinc-500 mb-6 flex flex-wrap items-center gap-2"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="hover:text-orange-700 transition-colors"
          >
            {t.home}
          </a>
          <span aria-hidden="true">/</span>
          <a
            href="/artikel"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/artikel');
            }}
            className="hover:text-orange-700 transition-colors"
          >
            {t.articles}
          </a>
          <span aria-hidden="true">/</span>
          <span className="text-zinc-800 font-medium">
            {CATEGORY_LABELS[lang][article.category]}
          </span>
        </nav>

        {/* Article Header */}
        <header className="pb-8 border-b border-zinc-200 mb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-zinc-500 mb-3">
            <span className="font-semibold text-orange-700">
              {CATEGORY_LABELS[lang][article.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {article.readTimeMinutes} {t.readTimeUnit}
            </span>
          </div>

          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900 leading-[1.15] mb-5">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-6">
            {article.metaDescription}
          </p>

          <div className="text-xs sm:text-sm text-zinc-600">
            <span className="font-semibold text-zinc-900">{article.author}</span>
            <span className="mx-2 text-zinc-400" aria-hidden="true">·</span>
            <span>{article.authorRole}</span>
            <span className="mx-2 text-zinc-400" aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{article.displayDate}</time>
          </div>
          {t.langNote && (
            <p className="mt-3 text-xs font-medium text-zinc-500">{t.langNote}</p>
          )}
        </header>

        {/* Key takeaways summary box (hairline border, no thick left bar) */}
        <div className="rounded-2xl bg-orange-50/70 border border-orange-200/80 p-6 mb-10">
          <h2 className="font-display font-bold text-base text-zinc-900 mb-3">
            {t.keyTakeaways}
          </h2>
          <ul className="space-y-2 text-sm text-zinc-700">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-orange-600 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Body sections */}
        <div className="space-y-9 text-base text-zinc-700 leading-[1.78]">
          {article.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display font-bold text-2xl text-zinc-900 tracking-tight mb-3">
                {section.heading}
              </h2>
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, pIndex) => (
                  <p key={pIndex}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Keywords rendered as clean unboxed inline text */}
        <div className="mt-10 pt-6 border-t border-zinc-200 text-xs text-zinc-500">
          <span className="font-semibold text-zinc-700">{t.relatedTopics}</span>
          {article.keywords.join(' · ')}
        </div>

        {/* CTA inside article */}
        <div className="mt-10 rounded-2xl border border-orange-200 bg-orange-50/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold text-orange-700 mb-1">
              Gett Life · PT Manason Jaya Mandiri
            </p>
            <h2 className="font-display font-bold text-xl text-zinc-900 mb-1">{t.ctaTitle}</h2>
            <p className="text-sm text-zinc-600">{t.ctaSubtitle}</p>
          </div>
          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            {t.ctaBtn}
          </a>
        </div>

        {/* Previous / Next article navigation */}
        <nav
          aria-label={`${t.prev} / ${t.next}`}
          className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevArticle ? (
            <a
              href={`/artikel/${prevArticle.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/artikel/${prevArticle.slug}`);
              }}
              className="rounded-xl border border-zinc-200 p-4 hover:border-orange-400 transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 mb-1">
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                {t.prev}
              </span>
              <span className="block font-display font-semibold text-sm text-zinc-900 line-clamp-2">
                {prevArticle.title}
              </span>
            </a>
          ) : (
            <div />
          )}

          {nextArticle && (
            <a
              href={`/artikel/${nextArticle.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/artikel/${nextArticle.slug}`);
              }}
              className="rounded-xl border border-zinc-200 p-4 hover:border-orange-400 transition-colors sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 mb-1 sm:justify-end">
                {t.next}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="block font-display font-semibold text-sm text-zinc-900 line-clamp-2">
                {nextArticle.title}
              </span>
            </a>
          )}
        </nav>

        {/* Related Articles */}
        <section className="mt-14 pt-10 border-t border-zinc-200">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="font-display font-bold text-2xl text-zinc-900">{t.relatedTitle}</h2>
            <a
              href="/artikel"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/artikel');
              }}
              className="text-sm font-semibold text-orange-700 hover:text-orange-800 whitespace-nowrap"
            >
              {t.allArticles}
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((item) => (
              <div key={item.id} className="flex flex-col border-b border-zinc-200 pb-4">
                <span className="text-xs text-orange-700 font-medium mb-1">
                  {CATEGORY_LABELS[lang][item.category]}
                </span>
                <a
                  href={`/artikel/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/artikel/${item.slug}`);
                  }}
                  className="font-display font-bold text-sm text-zinc-900 hover:text-orange-700 leading-snug mb-2"
                >
                  {item.title}
                </a>
                <span className="mt-auto text-xs text-zinc-500">{item.displayDate}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}

