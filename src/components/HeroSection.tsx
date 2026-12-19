import { ArrowRight, Download, Home, MapPin, ShieldCheck } from 'lucide-react';
import { CONTACT_INFO, PLAY_STORE_URL } from '../data/services';
import { UI_COPY, type Language } from '../data/translations';
import { LogoMark } from './LogoMark';

interface HeroSectionProps {
  lang: Language;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function HeroSection({ lang, onNavigate }: HeroSectionProps) {
  const t = UI_COPY[lang].hero;

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-orange-50/70 via-white to-white pt-8 pb-10 lg:pt-11 lg:pb-14 border-b border-zinc-200/70">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-orange-700 mb-3">{t.eyebrow}</p>

            <h1
              className="font-display font-bold tracking-tight text-zinc-900 leading-[1.08] mb-4"
              style={{ fontSize: 'clamp(2.1rem, 3.65vw, 3.25rem)' }}
            >
              {t.title}
            </h1>

            <p className="text-base text-zinc-600 leading-relaxed max-w-2xl mb-3">
              {t.p1Prefix}
              <strong className="font-semibold text-zinc-900">Gett Life</strong>.
            </p>

            <p className="text-sm sm:text-[15px] text-zinc-600 leading-relaxed max-w-2xl mb-7">
              {t.p2Prefix}
              <strong className="font-semibold text-zinc-900">{t.p2Bold}</strong>
              {t.p2Suffix}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-xl shadow-sm transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                {t.ctaPrimary}
              </a>

              <a
                href="/artikel"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/artikel');
                }}
                className="inline-flex items-center gap-2 px-4 py-3.5 text-sm sm:text-base font-semibold text-zinc-800 hover:text-orange-700 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 rounded-lg"
              >
                {t.ctaSecondary}
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-500">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                {t.trust1}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                {t.trust2}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Home className="w-4 h-4 text-orange-600 shrink-0" aria-hidden="true" />
                {t.trust3}
              </span>
            </div>
          </div>

          {/* Right column: Dual-crop showcase of the authentic Gett Life Play Store listing */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm">
              <div className="relative w-full aspect-[100/31] overflow-hidden bg-white border-b border-zinc-100">
                <img
                  src={CONTACT_INFO.bannerImage}
                  alt="Banner resmi Gett Life Massage & Cleaning oleh PT Manason Jaya Mandiri"
                  referrerPolicy="no-referrer"
                  className="absolute left-0 w-full h-auto max-w-none"
                  style={{ top: '-81.1%' }}
                />
              </div>

              <div className="p-3 bg-zinc-50 border-b border-zinc-200/80">
                <div className="relative w-full aspect-[100/49] overflow-hidden rounded-xl bg-white">
                  <img
                    src={CONTACT_INFO.bannerImage}
                    alt="Pratinjau aplikasi Gett Life: Satu Aplikasi Dua Dunia dan Temukan Layanan di Sekitar Anda"
                    referrerPolicy="no-referrer"
                    className="absolute left-0 w-full h-auto max-w-none"
                    style={{ top: '-246.5%' }}
                  />
                </div>
              </div>

              <div className="px-4 py-3.5 bg-orange-600 text-white flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <LogoMark size="md" ring />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm leading-tight truncate">
                      Gett Life - Massage &amp; Cleaning
                    </p>
                    <p className="text-xs text-orange-100 truncate">{t.playStoreSubtitle}</p>
                  </div>
                </div>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 text-xs font-semibold text-orange-700 bg-white hover:bg-orange-50 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  {t.openPlayStore}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip */}
        <div className="mt-9 pt-6 border-t border-zinc-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display font-bold text-2xl sm:text-[1.75rem] tracking-tight text-orange-600 tabular-nums">
                {metric.value}
              </span>
              <span className="mt-0.5 text-sm font-semibold text-zinc-900">{metric.label}</span>
              <span className="mt-0.5 text-xs sm:text-sm text-zinc-500 leading-snug">
                {metric.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
