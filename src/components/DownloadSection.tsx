import { BookOpen, Download, Headphones, Languages, Printer } from 'lucide-react';
import type { BookEditionConfig, Locale } from '../config';
import type { Translations } from '../i18n/types';

interface DownloadSectionProps {
  locale: Locale;
  t: Translations;
  edition: BookEditionConfig;
  pdfAvailable: boolean | null;
  epubAvailable: boolean | null;
  onOpenPrintModal: () => void;
  onOpenReader: () => void;
  onSwitchLocale: (locale: Locale) => void;
  onDownload: (locale: Locale) => void;
}

export function DownloadSection({
  locale,
  t,
  edition,
  pdfAvailable,
  epubAvailable,
  onOpenPrintModal,
  onOpenReader,
  onSwitchLocale,
  onDownload,
}: DownloadSectionProps) {
  const otherLocale: Locale = locale === 'en' ? 'ru' : 'en';
  const isPending = pdfAvailable === false;
  const isEpubReady = Boolean(
    edition.epubPath && edition.epubDownloadName && epubAvailable !== false
  );

  return (
    <section
      id="download"
      className="border-t border-[#26262A] bg-[#1D1D20] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl bg-[#242428] px-7 py-10 md:px-12 md:py-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.1em] text-[#D4B06A]">{t.download.kicker}</p>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.3rem)] font-normal leading-[1.22] text-[#ECE7DD]">
              {isPending ? t.download.pendingTitle : t.download.heading}
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#B5AEA2] sm:text-base">
              {isPending ? t.download.pendingText : t.download.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              {isPending ? (
                <button
                  type="button"
                  onClick={() => onSwitchLocale(otherLocale)}
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#D4B06A] px-6 py-3 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
                >
                  <Languages className="h-4 w-4" aria-hidden="true" />
                  <span>{t.download.switchEditionCta}</span>
                </button>
              ) : (
                <>
                  <a
                    href={edition.pdfPath}
                    download={edition.pdfDownloadName}
                    onClick={() => onDownload(locale)}
                    className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#D4B06A] px-6 py-3 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.download.downloadCta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenReader}
                    className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#38383F] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
                  >
                    <BookOpen className="h-4 w-4" aria-hidden="true" />
                    <span>{t.download.readCta}</span>
                  </button>
                </>
              )}

              {isEpubReady && edition.epubPath && edition.epubDownloadName && (
                <a
                  href={edition.epubPath}
                  download={edition.epubDownloadName}
                  onClick={() => onDownload(locale)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#38383F] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
                >
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  <span>{t.download.audioEpubCta}</span>
                </a>
              )}

              <button
                type="button"
                onClick={onOpenPrintModal}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#38383F] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>{t.download.printTocCta}</span>
              </button>
            </div>

            <p className="mt-4 text-xs text-[#938D82] tabular-nums">
              <span>{edition.pdfDownloadName}</span>
              {edition.pdfSizeLabel && (
                <>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>{edition.pdfSizeLabel}</span>
                </>
              )}
              {edition.pdfPagesCount && (
                <>
                  <span aria-hidden="true" className="mx-2">
                    ·
                  </span>
                  <span>
                    {edition.pdfPagesCount} {t.download.pagesShort}
                  </span>
                </>
              )}
            </p>

            {isEpubReady && edition.epubDownloadName && (
              <p className="mt-1.5 text-xs text-[#938D82] tabular-nums">
                <span>{edition.epubDownloadName}</span>
                {edition.epubSizeLabel && (
                  <>
                    <span aria-hidden="true" className="mx-2">
                      ·
                    </span>
                    <span>{edition.epubSizeLabel}</span>
                  </>
                )}
                <span aria-hidden="true" className="mx-2">
                  —
                </span>
                <span>{t.download.audioEpubNote}</span>
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {t.download.tips.map((tip) => (
            <div key={tip.title}>
              <h3 className="text-sm font-medium text-[#ECE7DD]">{tip.title}</h3>
              <p className="mt-2 text-sm leading-[1.68] text-[#B5AEA2]">{tip.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
