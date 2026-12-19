import { useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { PLAY_STORE_URL } from '../data/services';
import { UI_COPY, type Language } from '../data/translations';
import { LogoMark } from './LogoMark';

interface HeaderProps {
  currentPath: string;
  lang: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (path: string, sectionId?: string) => void;
}

export function Header({
  currentPath,
  lang,
  onChangeLanguage,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = UI_COPY[lang].nav;

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    sectionId?: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path, sectionId);
  };

  const navItems: Array<{ label: string; href: string; path: string; sectionId?: string }> = [
    { label: t.services, href: '/#layanan', path: '/', sectionId: 'layanan' },
    { label: t.howItWorks, href: '/#cara-pesan', path: '/', sectionId: 'cara-pesan' },
    { label: t.articles, href: '/artikel', path: '/artikel' },
    { label: t.contact, href: '/#kontak', path: '/', sectionId: 'kontak' },
  ];

  const isArticlesActive = currentPath.startsWith('/artikel');

  const toggleLanguage = () => {
    onChangeLanguage(lang === 'id' ? 'en' : 'id');
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-zinc-200/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-2.5 text-lg font-display font-bold tracking-tight text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-md"
        >
          <LogoMark size="sm" />
          <span>Gett Life</span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav
          aria-label={t.mainNavLabel}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {navItems.map((item) => {
            const active =
              (item.path === '/artikel' && isArticlesActive) ||
              (item.path === '/' && !isArticlesActive && currentPath === `/#${item.sectionId}`);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.path, item.sectionId)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 hover:text-orange-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2 rounded-sm ${
                  active ? 'text-orange-700 font-semibold' : 'text-zinc-600'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Compact language button + 1 primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia'}
            data-testid="language-toggle"
            className="inline-flex items-center gap-1.5 h-9 px-2.5 text-xs font-semibold text-zinc-700 bg-zinc-100 hover:bg-orange-50 hover:text-orange-700 border border-zinc-200 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
          >
            <Globe className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{lang === 'id' ? 'ID · EN' : 'EN · ID'}</span>
          </button>

          <a
            href={PLAY_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 focus-visible:ring-offset-2"
          >
            {t.downloadApp}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-700 hover:bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-600"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-5 py-4">
          <nav aria-label={t.mobileNavLabel} className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.path, item.sectionId)}
                className="px-3 py-3 text-base font-medium text-zinc-800 hover:bg-orange-50 hover:text-orange-700 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center justify-center w-full px-5 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors"
            >
              {t.downloadPlay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
