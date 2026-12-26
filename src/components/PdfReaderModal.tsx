import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, ExternalLink, Languages, X } from 'lucide-react';
import { BOOK_CONFIG, type BookEditionConfig, type Locale } from '../config';
import type { Translations } from '../i18n/types';

interface PdfReaderModalProps {
  open: boolean;
  initialPage: number;
  locale: Locale;
  t: Translations;
  edition: BookEditionConfig;
  pdfAvailable: boolean | null;
  onClose: () => void;
  onSwitchLocale: (locale: Locale) => void;
  onDownload: (locale: Locale) => void;
}

function clampPage(target: number, maxPages?: number): number {
  const safeTarget = Number.isFinite(target) ? Math.floor(target) : 1;
  if (maxPages) {
    return Math.max(1, Math.min(maxPages, safeTarget));
  }
  return Math.max(1, safeTarget);
}

export function PdfReaderModal({
  open,
  initialPage,
  locale,
  t,
  edition,
  pdfAvailable,
  onClose,
  onSwitchLocale,
  onDownload,
}: PdfReaderModalProps) {
  const maxPages = edition.pdfPagesCount;

  const [page, setPage] = useState<number>(() => clampPage(initialPage || 1, maxPages));
  const [pageInput, setPageInput] = useState<string>(() =>
    String(clampPage(initialPage || 1, maxPages))
  );

  useEffect(() => {
    if (open) {
      const clamped = clampPage(initialPage || 1, maxPages);
      setPage(clamped);
      setPageInput(String(clamped));
    }
  }, [open, initialPage, maxPages, locale]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isMissing = pdfAvailable === false;
  const otherLocale: Locale = locale === 'en' ? 'ru' : 'en';
  const pdfUrlWithPage = `${edition.pdfPath}#page=${page}&view=FitH`;

  const applyPage = (target: number) => {
    const clamped = clampPage(target, maxPages);
    setPage(clamped);
    setPageInput(String(clamped));
  };

  const handlePageSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const parsed = parseInt(pageInput.trim(), 10);
    if (Number.isFinite(parsed)) {
      applyPage(parsed);
    } else {
      setPageInput(String(page));
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-reader-title"
      className="no-print fixed inset-0 z-50 flex flex-col bg-[#141416]/95 p-2 sm:p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-[#34343A] bg-[#1E1E22] shadow-[0_28px_80px_rgba(0,0,0,0.6)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2C2C31] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <h2
              id="pdf-reader-title"
              className="truncate font-serif text-base font-normal text-[#ECE7DD] sm:text-lg"
            >
              {BOOK_CONFIG.title}
            </h2>
            <span className="hidden text-xs text-[#938D82] sm:inline">
              {edition.pdfDownloadName}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isMissing && (
              <>
                <form onSubmit={handlePageSubmit} className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPage(page - 1)}
                    disabled={page <= 1}
                    aria-label={t.pdfReader.prevPage}
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#34343A] text-[#ECE7DD] transition-colors duration-150 hover:border-[#D4B06A] disabled:opacity-40 disabled:hover:border-[#34343A]"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <label htmlFor="reader-page-input" className="sr-only">
                    {t.pdfReader.pageNumberLabel}
                  </label>
                  <input
                    id="reader-page-input"
                    type="number"
                    min={1}
                    max={maxPages}
                    inputMode="numeric"
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    onBlur={() => {
                      const parsed = parseInt(pageInput.trim(), 10);
                      if (Number.isFinite(parsed)) {
                        applyPage(parsed);
                      } else {
                        setPageInput(String(page));
                      }
                    }}
                    className="h-9 w-14 rounded-lg border border-[#34343A] bg-[#18181A] px-2 text-center font-mono text-xs text-[#ECE7DD] tabular-nums focus:border-[#D4B06A] focus:outline-none"
                  />
                  {maxPages !== undefined && (
                    <span className="font-mono text-xs text-[#938D82] tabular-nums">
                      / {maxPages}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => applyPage(page + 1)}
                    disabled={maxPages !== undefined && page >= maxPages}
                    aria-label={t.pdfReader.nextPage}
                    className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg border border-[#34343A] text-[#ECE7DD] transition-colors duration-150 hover:border-[#D4B06A] disabled:opacity-40 disabled:hover:border-[#34343A]"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>

                <a
                  href={pdfUrlWithPage}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t.pdfReader.openSeparateTitle}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#34343A] px-3 py-1.5 text-xs font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A] hover:text-[#D4B06A]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.pdfReader.openSeparate}</span>
                </a>

                <a
                  href={edition.pdfPath}
                  download={edition.pdfDownloadName}
                  onClick={() => onDownload(locale)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#D4B06A] px-3 py-1.5 text-xs font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">{t.pdfReader.download}</span>
                </a>
              </>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label={t.pdfReader.closeAria}
              className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#A9A296] transition-colors duration-150 hover:bg-[#2A2A2F] hover:text-[#ECE7DD]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="relative flex-1 bg-[#18181A]">
          {isMissing ? (
            <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
              <p className="font-serif text-2xl text-[#ECE7DD]">{t.pdfReader.missingTitle}</p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B5AEA2]">
                {t.pdfReader.missingText}
              </p>
              <button
                type="button"
                onClick={() => onSwitchLocale(otherLocale)}
                className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#D4B06A] px-6 py-2.5 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
              >
                <Languages className="h-4 w-4" aria-hidden="true" />
                <span>{t.pdfReader.switchToOtherCta}</span>
              </button>
            </div>
          ) : (
            <object
              key={`${locale}-${page}`}
              data={pdfUrlWithPage}
              type="application/pdf"
              aria-label={`${t.pdfReader.ariaLabelPrefix} ${BOOK_CONFIG.title}, ${t.toc.pageShort} ${page}`}
              className="block h-full w-full"
            >
              <div className="flex h-full flex-col items-center justify-center px-6 py-12 text-center">
                <p className="font-serif text-xl text-[#ECE7DD]">{t.pdfReader.fallbackTitle}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B5AEA2]">
                  {t.pdfReader.fallbackText}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={pdfUrlWithPage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4B06A] px-5 py-2.5 text-sm font-semibold text-[#18181A] transition-colors duration-150 hover:bg-[#DFC080]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>{t.pdfReader.openPdf}</span>
                  </a>
                  <a
                    href={edition.pdfPath}
                    download={edition.pdfDownloadName}
                    onClick={() => onDownload(locale)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#38383F] px-5 py-2.5 text-sm font-medium text-[#ECE7DD] transition-colors duration-150 hover:border-[#D4B06A]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {edition.pdfSizeLabel
                        ? `${t.pdfReader.downloadSizePrefix} (${edition.pdfSizeLabel})`
                        : t.pdfReader.download}
                    </span>
                  </a>
                </div>
              </div>
            </object>
          )}
        </div>

        {!isMissing && (
          <div className="border-t border-[#2C2C31] px-4 py-2 text-center text-[11px] text-[#938D82] sm:hidden">
            {t.pdfReader.mobileHint}
          </div>
        )}
      </div>
    </div>
  );
}
