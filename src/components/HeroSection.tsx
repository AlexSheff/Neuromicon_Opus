import { useEffect, useState } from 'react';
import { BookOpen, Download, Headphones, Languages } from 'lucide-react';
import { BOOK_CONFIG, type BookEditionConfig, type Locale } from '../config';
import type { Translations } from '../i18n/types';

interface HeroSectionProps {
  locale: Locale;
  t: Translations;
  edition: BookEditionConfig;
  pdfAvailable: boolean | null;
  epubAvailable: boolean | null;
  onOpenReader: () => void;
  onSwitchLocale: (locale: Locale) => void;
  onDownload: (locale: Locale) => void;
}

export function HeroSection({
  locale,
  t,
  edition,
  pdfAvailable,
  epubAvailable,
  onOpenReader,
  onSwitchLocale,
  onDownload,
}: HeroSectionProps) {
  const [coverFailed, setCoverFailed] = useState(false);

  useEffect(() => {
    setCoverFailed(false);
  }, [edition.coverImagePath]);
  const otherLocale: Locale = locale === 'en' ? 'ru' : 'en';
  const isPending = pdfAvailable === false;
  const isEpubReady = Boolean(
    edition.epubPath && edition.epubDownloadName && epubAvailable !== false
  );

  return (
    <section id="top" className="bg-[#18181A] px-6 pb-20 pt-14 md:pb-28 md:pt-20">
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_310px] lg:gap-16">
        <div className="flex flex-col items-start">
          <p className="text-xs tracking-[0.06em] text-[#9E978B]">{t.hero.kicker}</p>

          <h1 className="mt-5 font-serif text-[clamp(2.4rem,5.2vw,4rem)] font-normal leading-[1.08] tracking-[0.02em] text-[#ECE7DD]">
            {BOOK_CONFIG.title}
          </h1>

          <p className="mt-4 max-w-lg font-serif text-[clamp(1.2rem,2.2vw,1.65rem)] font-normal italic leading-[1.38] text-[#DDD5C6]">
            {t.hero.subtitle}
          </p>

          <p className="mt-6 max-w-lg text-base leading-[1.7] text-[#B5AEA2]">{t.hero.lead}</p>

          {isPending ? (
            <div className="mt-9 w-full max-w-lg rounded-xl border border-[#34343A] bg-[#212125] p-5">
              <p className="text-sm leading-[1.6] text-[#DDD5C6]">{t.hero.filePendingNotice}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSwitchLocale(otherLocale)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#D4B06A] px-5 py-2.5 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
                >
                  <Languages className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.switchToAvailableEdition}</span>
                </button>

                {isEpubReady && edition.epubPath && edition.epubDownloadName && (
                  <a
                    href={edition.epubPath}
                    download={edition.epubDownloadName}
                    onClick={() => onDownload(locale)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#34343A] bg-[#1F1F23] px-4 py-2.5 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
                  >
                    <Headphones className="h-4 w-4" aria-hidden="true" />
                    <span>{t.hero.epubCta}</span>
                  </a>
                )}

                <a
                  href="#contents"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-[#34343A] px-4 py-2.5 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
                >
                  {t.hero.contentsLink}
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href={edition.pdfPath}
                download={edition.pdfDownloadName}
                onClick={() => onDownload(locale)}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#D4B06A] px-6 py-3 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.downloadCta}</span>
              </a>

              <button
                type="button"
                onClick={onOpenReader}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#34343A] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>{t.hero.readCta}</span>
              </button>

              {isEpubReady && edition.epubPath && edition.epubDownloadName && (
                <a
                  href={edition.epubPath}
                  download={edition.epubDownloadName}
                  onClick={() => onDownload(locale)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#34343A] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
                >
                  <Headphones className="h-4 w-4" aria-hidden="true" />
                  <span>{t.hero.epubCta}</span>
                </a>
              )}
            </div>
          )}

          <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-[#938D82] tabular-nums">
            <span>{edition.pdfDownloadName}</span>
            {edition.pdfSizeLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span>{edition.pdfSizeLabel}</span>
              </>
            )}
            {edition.pdfPagesCount && (
              <>
                <span aria-hidden="true">·</span>
                <span>
                  {edition.pdfPagesCount} {t.hero.pagesShort}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <a
              href="#contents"
              className="underline decoration-[#3E3E45] underline-offset-4 transition-colors duration-150 hover:text-[#ECE7DD] hover:decoration-[#D4B06A]"
            >
              {t.hero.contentsLink}
            </a>
            <span aria-hidden="true">·</span>
            <a
              href="#support"
              className="underline decoration-[#3E3E45] underline-offset-4 transition-colors duration-150 hover:text-[#ECE7DD] hover:decoration-[#D4B06A]"
            >
              {t.hero.supportLink}
            </a>
          </p>

          {isEpubReady && edition.epubDownloadName && (
            <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#938D82] tabular-nums">
              <span>{edition.epubDownloadName}</span>
              {edition.epubSizeLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{edition.epubSizeLabel}</span>
                </>
              )}
              <span aria-hidden="true">—</span>
              <span>{t.hero.epubNote}</span>
            </p>
          )}
        </div>

        <div className="mx-auto w-full max-w-[300px] lg:mx-0 lg:justify-self-end">
          <div className="overflow-hidden rounded-xl border border-[#2E2E33] bg-[#222226] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
            {coverFailed ? (
              <div className="flex aspect-[2/3] flex-col items-center justify-between bg-[#222226] p-8 text-center">
                <span className="text-xs tracking-[0.14em] text-[#938D82]">
                  {BOOK_CONFIG.version} · {locale.toUpperCase()}
                </span>
                <div>
                  <p className="font-serif text-2xl tracking-[0.06em] text-[#ECE7DD]">
                    NEUROMICON
                  </p>
                  <p className="mt-1 font-serif text-2xl tracking-[0.12em] text-[#D4B06A]">
                    OPUS
                  </p>
                  <p className="mt-4 font-serif text-sm italic text-[#B5AEA2]">
                    {t.hero.subtitle}
                  </p>
                </div>
                <span className="text-xs text-[#938D82]">
                  {edition.pdfPagesCount
                    ? `${edition.pdfPagesCount} ${t.hero.pagesShort} · PDF`
                    : 'PDF'}
                </span>
              </div>
            ) : (
              <img
                key={edition.coverImagePath}
                src={edition.coverImagePath}
                alt={t.hero.coverAlt}
                width={775}
                height={1165}
                onError={() => setCoverFailed(true)}
                className="block aspect-[775/1165] w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
