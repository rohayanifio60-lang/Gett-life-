import { CONTACT_INFO, PLAY_STORE_URL } from '../data/services';
import { UI_COPY, type Language } from '../data/translations';
import { LogoMark } from './LogoMark';

interface FooterProps {
  lang: Language;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Footer({ lang, onNavigate }: FooterProps) {
  const t = UI_COPY[lang].footer;
  const linkClass =
    'text-sm text-zinc-300 hover:text-orange-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-sm';

  return (
    <footer className="bg-zinc-950 text-zinc-300 py-14 border-t border-zinc-800">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-800">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-white font-display font-bold text-xl mb-3">
              <LogoMark size="sm" />
              <span>Gett Life</span>
            </div>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm mb-4">{t.tagline}</p>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
            >
              {t.cta}
            </a>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="font-display font-semibold text-sm text-white mb-3">{t.navHeading}</p>
            <ul className="space-y-2">
              <li>
                <a
                  href="/#layanan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'layanan');
                  }}
                  className={linkClass}
                >
                  {t.navServices}
                </a>
              </li>
              <li>
                <a
                  href="/#cara-pesan"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'cara-pesan');
                  }}
                  className={linkClass}
                >
                  {t.navHow}
                </a>
              </li>
              <li>
                <a
                  href="/artikel"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/artikel');
                  }}
                  className={linkClass}
                >
                  {t.navArticles}
                </a>
              </li>
              <li>
                <a
                  href="/#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'faq');
                  }}
                  className={linkClass}
                >
                  {t.navFaq}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <p className="font-display font-semibold text-sm text-white mb-3">
              {t.contactHeading}
            </p>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp: {CONTACT_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <span className="text-zinc-300">
                  {t.founderPrefix} {CONTACT_INFO.founder}
                </span>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {CONTACT_INFO.websiteLabel}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>
            &copy; {new Date().getFullYear()} {CONTACT_INFO.companyLegal} · {t.founderPrefix}{' '}
            {CONTACT_INFO.founder}. {t.copyright}
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`${import.meta.env.BASE_URL}sitemap.xml`}
              className="hover:text-orange-400 transition-colors"
            >
              Sitemap XML
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={`${import.meta.env.BASE_URL}robots.txt`}
              className="hover:text-orange-400 transition-colors"
            >
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

