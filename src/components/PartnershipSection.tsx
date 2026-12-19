import { ArrowRight, Check } from 'lucide-react';
import { PLAY_STORE_URL } from '../data/services';
import { UI_COPY, type Language } from '../data/translations';

interface PartnershipSectionProps {
  lang: Language;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function PartnershipSection({ lang, onNavigate }: PartnershipSectionProps) {
  const t = UI_COPY[lang].partner;

  return (
    <section className="py-16 lg:py-24 bg-orange-600 text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-orange-100 mb-2">{t.eyebrow}</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-white leading-tight mb-4">
              {t.title}
            </h2>
            <p className="text-base text-orange-50 leading-relaxed mb-7">{t.subtitle}</p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/#kontak"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'kontak');
                }}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-orange-700 bg-white hover:bg-orange-50 rounded-xl transition-colors whitespace-nowrap"
              >
                {t.cta}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-white underline underline-offset-4 hover:text-orange-100 whitespace-nowrap"
              >
                {t.secondaryLink}
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.points.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl bg-white/10 border border-white/20 p-5"
              >
                <div className="flex items-start gap-2.5 mb-2">
                  <Check className="w-4 h-4 text-orange-100 mt-1 shrink-0" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base text-white">{point.title}</h3>
                </div>
                <p className="text-sm text-orange-50/90 leading-relaxed pl-6">{point.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
