import { PLAY_STORE_URL } from '../data/services';
import { UI_COPY, type Language } from '../data/translations';

interface HowItWorksSectionProps {
  lang: Language;
}

export function HowItWorksSection({ lang }: HowItWorksSectionProps) {
  const t = UI_COPY[lang].how;

  return (
    <section
      id="cara-pesan"
      className="py-16 lg:py-24 bg-zinc-50 border-y border-zinc-200/80 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-orange-700 mb-2">{t.eyebrow}</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900">
            {t.title}
          </h2>
          <p className="mt-3 text-base text-zinc-600 leading-relaxed">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {t.steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white border border-zinc-200 p-6 flex flex-col"
            >
              <span className="font-display font-bold text-2xl text-orange-600 tabular-nums mb-3">
                {item.step}.
              </span>
              <h3 className="font-display font-bold text-lg text-zinc-900 mb-2">{item.title}</h3>
              <p className="text-sm text-zinc-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="pt-14 border-t border-zinc-200">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-orange-700 mb-2">{t.whyEyebrow}</p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-zinc-900">
                {t.whyTitle}
              </h2>
            </div>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-orange-700 hover:text-orange-800 underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {t.whyLink}
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {t.features.map((feat) => (
              <div key={feat.number} className="pt-4 border-t border-zinc-200">
                <p className="text-xs font-semibold text-orange-700 tabular-nums mb-2">
                  {feat.number}. {t.standardLabel}
                </p>
                <h3 className="font-display font-bold text-lg text-zinc-900 mb-2">{feat.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
