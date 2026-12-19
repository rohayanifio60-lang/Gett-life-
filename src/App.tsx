import { useCallback, useEffect, useState } from 'react';
import { getArticleBySlug } from './data/articles';
import { FAQ_ITEMS } from './data/services';
import { UI_COPY, type Language } from './data/translations';
import type { ArticleCategory } from './types';
import {
  buildArticleJsonLd,
  buildHomeJsonLd,
  safeJsonForScript,
} from './utils/seo';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { ArticlesDirectoryPage } from './components/ArticlesDirectoryPage';
import { ArticlesPreviewSection } from './components/ArticlesPreviewSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { PartnershipSection } from './components/PartnershipSection';
import { ScrollControls } from './components/ScrollControls';
import { SeoLongFormSection } from './components/SeoLongFormSection';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsFaqSection } from './components/TestimonialsFaqSection';

const LANG_STORAGE_KEY = 'gettlife_lang';

const RAW_BASE_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
    ? import.meta.env.BASE_URL
    : '/';
const BASE_PREFIX = RAW_BASE_URL.replace(/\/+$/, '');

function stripBasePath(fullPathname: string): string {
  if (!fullPathname) return '/';
  if (BASE_PREFIX && fullPathname.startsWith(BASE_PREFIX)) {
    const rest = fullPathname.slice(BASE_PREFIX.length);
    return rest.startsWith('/') ? rest : `/${rest}`;
  }
  return fullPathname.startsWith('/') ? fullPathname : `/${fullPathname}`;
}

function withBasePath(routePath: string): string {
  const normalized = routePath.startsWith('/') ? routePath : `/${routePath}`;
  if (!BASE_PREFIX) return normalized;
  return normalized === '/' ? `${BASE_PREFIX}/` : `${BASE_PREFIX}${normalized}`;
}

const SEO_COPY: Record<
  Language,
  { homeTitle: string; homeDesc: string; articlesTitle: string; articlesDesc: string; notFoundTitle: string }
> = {
  id: {
    homeTitle:
      'Gett Life – Layanan Massage & Cleaning Service Profesional Panggilan ke Rumah, Apartemen, dan Kantor di Indonesia | PT Manason Jaya Mandiri',
    homeDesc:
      'Pesan layanan pijat panggilan profesional (Gett Massage) dan jasa kebersihan rumah, apartemen, kos, hingga kantor (Gett Cleaning) langsung lewat aplikasi Gett Life dari PT Manason Jaya Mandiri yang didirikan oleh Doni Manason. Didukung 1.000+ tenaga kerja Indonesia terpercaya dengan standar SOP ketat, peralatan lengkap, tarif transparan, serta artikel edukasi kesehatan dan berita massage.',
    articlesTitle: 'Artikel Berita & Edukasi Massage Lengkap di Indonesia | Gett Life',
    articlesDesc:
      'Kumpulan artikel edukasi kesehatan dan berita massage dari Gett Life: pijat tradisional, refleksologi kaki, lulur rempah, aromaterapi, tips pijat panggilan aman, hingga peluang kemitraan 1 Kota 1 Vendor.',
    notFoundTitle: 'Artikel Tidak Ditemukan | Gett Life Indonesia',
  },
  en: {
    homeTitle:
      'Gett Life – Professional On-Demand Massage & Cleaning Services for Homes, Apartments & Offices in Indonesia | PT Manason Jaya Mandiri',
    homeDesc:
      'Book professional on-demand massage (Gett Massage) and home, apartment, boarding room, or office cleaning (Gett Cleaning) through the official Gett Life app by PT Manason Jaya Mandiri, founded by Doni Manason. Powered by 1,000+ trusted professionals across Indonesia.',
    articlesTitle: 'Wellness Guides & Massage News Articles in Indonesia | Gett Life',
    articlesDesc:
      'Explore editorial wellness guides and massage articles from Gett Life covering traditional massage, reflexology, herbal scrubs, aromatherapy, and exclusive 1 City 1 Vendor partnerships.',
    notFoundTitle: 'Article Not Found | Gett Life Indonesia',
  },
};

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' ? 'en' : 'id';
  } catch {
    return 'id';
  }
}

function syncDocumentSeo(pathname: string, lang: Language) {
  const origin = `${window.location.origin}${BASE_PREFIX}`;
  const seo = SEO_COPY[lang];
  let title = seo.homeTitle;
  let description = seo.homeDesc;
  let canonical = `${origin}/`;
  let jsonLd: Record<string, unknown> = buildHomeJsonLd(origin, FAQ_ITEMS);

  if (pathname.startsWith('/artikel/')) {
    const slug = decodeURIComponent(pathname.replace(/^\/artikel\//, '').replace(/\/+$/, ''));
    const article = getArticleBySlug(slug);
    if (article) {
      title = article.metaTitle;
      description = article.metaDescription;
      canonical = `${origin}/artikel/${article.slug}`;
      jsonLd = buildArticleJsonLd(origin, article);
    } else {
      title = seo.notFoundTitle;
      description = seo.articlesDesc;
      canonical = `${origin}/artikel`;
    }
  } else if (pathname === '/artikel' || pathname === '/artikel/') {
    title = seo.articlesTitle;
    description = seo.articlesDesc;
    canonical = `${origin}/artikel`;
  }

  document.documentElement.lang = lang;
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute('content', content);
    }
  };
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', canonical);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonicalEl = document.querySelector('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', canonical);
  }

  const ldScript = document.getElementById('gettlife-jsonld');
  if (ldScript) {
    ldScript.textContent = safeJsonForScript(jsonLd);
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? stripBasePath(window.location.pathname) : '/'
  );
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'Semua'>('Semua');
  const [lang, setLang] = useState<Language>(readInitialLanguage);

  const handleChangeLanguage = useCallback((nextLang: Language) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, []);

  const navigate = useCallback((targetPath: string, sectionId?: string) => {
    const normalizedPath = targetPath || '/';
    const resolvedUrl = withBasePath(normalizedPath);
    const urlToPush = sectionId ? `${resolvedUrl}#${sectionId}` : resolvedUrl;

    if (window.location.pathname + window.location.hash !== urlToPush) {
      window.history.pushState({}, '', urlToPush);
    }

    setPathname(normalizedPath);

    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(stripBasePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    syncDocumentSeo(pathname, lang);
  }, [pathname, lang]);

  const isArticlesIndex = pathname === '/artikel' || pathname === '/artikel/';
  const isArticleDetail = pathname.startsWith('/artikel/') && !isArticlesIndex;
  const activeArticle = isArticleDetail
    ? getArticleBySlug(decodeURIComponent(pathname.replace(/^\/artikel\//, '').replace(/\/+$/, '')))
    : undefined;
  const notFound = UI_COPY[lang].notFound;

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Header
        currentPath={pathname}
        lang={lang}
        onChangeLanguage={handleChangeLanguage}
        onNavigate={navigate}
      />

      <main className="flex-1">
        {isArticlesIndex ? (
          <ArticlesDirectoryPage
            lang={lang}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onNavigate={navigate}
          />
        ) : isArticleDetail && activeArticle ? (
          <ArticleDetailPage lang={lang} article={activeArticle} onNavigate={navigate} />
        ) : isArticleDetail && !activeArticle ? (
          <section className="py-20 px-5 text-center max-w-xl mx-auto">
            <h1 className="font-display font-bold text-3xl text-zinc-900 mb-3">
              {notFound.title}
            </h1>
            <p className="text-zinc-600 mb-6">{notFound.body}</p>
            <button
              type="button"
              onClick={() => navigate('/artikel')}
              className="px-6 py-3 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-xl transition-colors"
            >
              {notFound.btn}
            </button>
          </section>
        ) : (
          <>
            <HeroSection lang={lang} onNavigate={navigate} />
            <ServicesSection lang={lang} />
            <HowItWorksSection lang={lang} />
            <PartnershipSection lang={lang} onNavigate={navigate} />
            <ArticlesPreviewSection
              lang={lang}
              onNavigate={navigate}
              onSelectCategory={setSelectedCategory}
            />
            <TestimonialsFaqSection lang={lang} />
            <SeoLongFormSection lang={lang} />
            <ContactSection lang={lang} />
          </>
        )}
      </main>

      <Footer lang={lang} onNavigate={navigate} />
      <ScrollControls lang={lang} />
    </div>
  );
}

