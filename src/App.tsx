import { useEffect, useState } from 'react';
import { DonationSection } from './components/DonationSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PdfReaderModal } from './components/PdfReaderModal';
import { ReaderThesisSection } from './components/ReaderThesisSection';
import { TocPrintModal } from './components/TocPrintModal';
import { TocSection } from './components/TocSection';
import { BOOK_CONFIG, type Locale } from './config';
import { DEFAULT_LOCALE, TRANSLATIONS } from './i18n';

const LOCALE_STORAGE_KEY = 'neuromicon_locale';

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    // Ignore storage access errors in private/restricted browsers
  }
  return DEFAULT_LOCALE;
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerPage, setReaderPage] = useState(1);
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);

  const t = TRANSLATIONS[locale];
  const edition = BOOK_CONFIG.editions[locale];

  useEffect(() => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
    document.documentElement.lang = locale;
    document.title = t.pageTitle;
  }, [locale, t.pageTitle]);

  useEffect(() => {
    const controller = new AbortController();
    setPdfAvailable(null);

    fetch(edition.pdfPath, { method: 'HEAD', signal: controller.signal })
      .then((res) => {
        if (res.status === 405) {
          setPdfAvailable(null);
          return;
        }
        const contentType = (res.headers.get('content-type') || '').toLowerCase();
        // SPA hosts/404 fallbacks often return HTTP 200 with text/html instead of a PDF
        const isRealFile = res.ok && !contentType.includes('text/html');
        setPdfAvailable(isRealFile);
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setPdfAvailable(false);
      });

    return () => controller.abort();
  }, [edition.pdfPath]);

  const handleLocaleChange = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    if (readerOpen) {
      setReaderPage(1);
    }
  };

  const openReaderAtPage = (page = 1) => {
    setReaderPage(page);
    setReaderOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#18181A] text-[#ECE7DD]">
      <div className="page-chrome">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#D4B06A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#18181A]"
        >
          {t.skipToContent}
        </a>

        <Header
          locale={locale}
          onLocaleChange={handleLocaleChange}
          t={t}
          edition={edition}
          pdfAvailable={pdfAvailable}
        />

        <main id="main-content">
          <HeroSection
            locale={locale}
            t={t}
            edition={edition}
            pdfAvailable={pdfAvailable}
            onOpenReader={() => openReaderAtPage(1)}
            onSwitchLocale={handleLocaleChange}
          />
          <ReaderThesisSection t={t} />
          <TocSection
            t={t}
            onOpenPrintModal={() => setPrintModalOpen(true)}
            onOpenChapter={(page) => openReaderAtPage(page)}
          />
          <DownloadSection
            locale={locale}
            t={t}
            edition={edition}
            pdfAvailable={pdfAvailable}
            onOpenPrintModal={() => setPrintModalOpen(true)}
            onOpenReader={() => openReaderAtPage(1)}
            onSwitchLocale={handleLocaleChange}
          />
          <DonationSection locale={locale} t={t} />
        </main>

        <Footer t={t} edition={edition} />
      </div>

      <TocPrintModal
        open={printModalOpen}
        locale={locale}
        t={t}
        onClose={() => setPrintModalOpen(false)}
      />
      <PdfReaderModal
        open={readerOpen}
        initialPage={readerPage}
        locale={locale}
        t={t}
        edition={edition}
        pdfAvailable={pdfAvailable}
        onClose={() => setReaderOpen(false)}
        onSwitchLocale={handleLocaleChange}
      />
    </div>
  );
}
