import { useCallback, useEffect, useState } from 'react';
import { DonationSection } from './components/DonationSection';
import { DownloadSection } from './components/DownloadSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PdfReaderModal } from './components/PdfReaderModal';
import { PublicStatsSection } from './components/PublicStatsSection';
import { ReaderThesisSection } from './components/ReaderThesisSection';
import { TocPrintModal } from './components/TocPrintModal';
import { TocSection } from './components/TocSection';
import { BOOK_CONFIG, type Locale } from './config';
import { DEFAULT_LOCALE, TRANSLATIONS } from './i18n';
import { loadAndRecordVisit, recordPdfDownload, type PublicStats } from './lib/stats';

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

async function checkAssetAvailable(
  url: string,
  signal: AbortSignal
): Promise<boolean | null | 'aborted'> {
  try {
    const res = await fetch(url, { method: 'HEAD', signal });
    if (res.status === 405) return null;
    const contentType = (res.headers.get('content-type') || '').toLowerCase();
    // SPA hosts/404 fallbacks often return HTTP 200 with text/html instead of a binary asset
    return res.ok && !contentType.includes('text/html');
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return 'aborted';
    }
    return false;
  }
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(readInitialLocale);
  const [printModalOpen, setPrintModalOpen] = useState(false);
  const [readerOpen, setReaderOpen] = useState(false);
  const [readerPage, setReaderPage] = useState(1);
  const [pdfAvailable, setPdfAvailable] = useState<boolean | null>(null);
  const [epubAvailable, setEpubAvailable] = useState<boolean | null>(null);
  const [stats, setStats] = useState<PublicStats | null>(null);
  const [statsStatus, setStatsStatus] = useState<'loading' | 'ready' | 'error'>('loading');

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
    let cancelled = false;
    loadAndRecordVisit().then((loaded) => {
      if (cancelled) return;
      if (loaded) {
        setStats(loaded);
        setStatsStatus('ready');
      } else {
        setStatsStatus('error');
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setPdfAvailable(null);

    void checkAssetAvailable(edition.pdfPath, controller.signal).then((result) => {
      if (result !== 'aborted') {
        setPdfAvailable(result);
      }
    });

    return () => controller.abort();
  }, [edition.pdfPath]);

  useEffect(() => {
    if (!edition.epubPath) {
      setEpubAvailable(false);
      return;
    }
    const controller = new AbortController();
    setEpubAvailable(null);

    void checkAssetAvailable(edition.epubPath, controller.signal).then((result) => {
      if (result !== 'aborted') {
        setEpubAvailable(result);
      }
    });

    return () => controller.abort();
  }, [edition.epubPath]);

  const handleDownload = useCallback((downloadLocale: Locale) => {
    void recordPdfDownload(downloadLocale).then((updated) => {
      if (!updated) return;
      setStats(updated);
      setStatsStatus('ready');
    });
  }, []);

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
          onDownload={handleDownload}
        />

        <main id="main-content">
          <HeroSection
            locale={locale}
            t={t}
            edition={edition}
            pdfAvailable={pdfAvailable}
            epubAvailable={epubAvailable}
            onOpenReader={() => openReaderAtPage(1)}
            onSwitchLocale={handleLocaleChange}
            onDownload={handleDownload}
          />
          <PublicStatsSection locale={locale} t={t} stats={stats} status={statsStatus} />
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
            epubAvailable={epubAvailable}
            onOpenPrintModal={() => setPrintModalOpen(true)}
            onOpenReader={() => openReaderAtPage(1)}
            onSwitchLocale={handleLocaleChange}
            onDownload={handleDownload}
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
        onDownload={handleDownload}
      />
    </div>
  );
}
