import { UI_COPY, type Language } from '../data/translations';

interface SeoLongFormSectionProps {
  lang: Language;
}

export function SeoLongFormSection({ lang }: SeoLongFormSectionProps) {
  const t = UI_COPY[lang].seoOverview;

  return (
    <section className="py-16 lg:py-20 bg-white border-b border-zinc-200/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-3xl mb-8">
          <p className="text-sm font-semibold text-orange-700 mb-2">{t.eyebrow}</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-zinc-900">
            {t.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-sm sm:text-base text-zinc-600 leading-relaxed">
          <div className="space-y-4">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>

          <div className="space-y-4">
            <p>{t.p3}</p>
            <p>{t.p4}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

