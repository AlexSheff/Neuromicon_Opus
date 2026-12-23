import { useState } from 'react';
import { BookOpen, Download } from 'lucide-react';
import { BOOK_CONFIG } from '../config';

interface HeroSectionProps {
  onOpenReader: () => void;
}

export function HeroSection({ onOpenReader }: HeroSectionProps) {
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <section
      id="top"
      className="bg-[#18181A] px-6 pb-20 pt-14 md:pb-28 md:pt-20"
    >
      <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[minmax(0,1.25fr)_310px] lg:gap-16">
        <div className="flex flex-col items-start">
          <p className="text-xs tracking-[0.06em] text-[#9E978B]">
            Русская редакция · версия {BOOK_CONFIG.version.replace(/^v/i, '')} · бесплатно
          </p>

          <h1 className="mt-5 font-serif text-[clamp(2.4rem,5.2vw,4rem)] font-normal leading-[1.08] tracking-[0.02em] text-[#ECE7DD]">
            {BOOK_CONFIG.title}
          </h1>

          <p className="mt-4 max-w-lg font-serif text-[clamp(1.2rem,2.2vw,1.65rem)] font-normal italic leading-[1.38] text-[#DDD5C6]">
            {BOOK_CONFIG.subtitle}
          </p>

          <p className="mt-6 max-w-lg text-base leading-[1.7] text-[#B5AEA2]">
            Спокойная практическая книга о том, как видеть причины повторяющихся проблем,
            проверять свои выводы и двигаться маленькими обратимыми шагами.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={BOOK_CONFIG.pdfPath}
              download={BOOK_CONFIG.pdfDownloadName}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#D4B06A] px-6 py-3 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Скачать PDF бесплатно</span>
            </a>

            <button
              type="button"
              onClick={onOpenReader}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#34343A] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Читать на сайте</span>
            </button>
          </div>

          <p className="mt-5 text-xs text-[#938D82] tabular-nums">
            <span>{BOOK_CONFIG.pdfDownloadName}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{BOOK_CONFIG.pdfSizeLabel}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{BOOK_CONFIG.pdfPagesCount} стр.</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <a
              href="#contents"
              className="underline decoration-[#3E3E45] underline-offset-4 transition-colors duration-150 hover:text-[#ECE7DD] hover:decoration-[#D4B06A]"
            >
              Содержание
            </a>
            <span aria-hidden="true" className="mx-2">·</span>
            <a
              href="#support"
              className="underline decoration-[#3E3E45] underline-offset-4 transition-colors duration-150 hover:text-[#ECE7DD] hover:decoration-[#D4B06A]"
            >
              Поддержать проект
            </a>
          </p>
        </div>

        <div className="mx-auto w-full max-w-[300px] lg:mx-0 lg:justify-self-end">
          <div className="overflow-hidden rounded-xl border border-[#2E2E33] bg-[#222226] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
            {coverFailed ? (
              <div className="flex aspect-[2/3] flex-col items-center justify-between bg-[#222226] p-8 text-center">
                <span className="text-xs tracking-[0.14em] text-[#938D82]">
                  {BOOK_CONFIG.version} · RU
                </span>
                <div>
                  <p className="font-serif text-2xl tracking-[0.06em] text-[#ECE7DD]">
                    NEUROMICON
                  </p>
                  <p className="mt-1 font-serif text-2xl tracking-[0.12em] text-[#D4B06A]">
                    OPUS
                  </p>
                  <p className="mt-4 font-serif text-sm italic text-[#B5AEA2]">
                    {BOOK_CONFIG.subtitle}
                  </p>
                </div>
                <span className="text-xs text-[#938D82]">
                  {BOOK_CONFIG.pdfPagesCount} стр. · PDF
                </span>
              </div>
            ) : (
              <img
                src={BOOK_CONFIG.coverImagePath}
                alt="Обложка книги NEUROMICON OPUS. Искусство понимать себя и менять свою жизнь"
                referrerPolicy="no-referrer"
                onError={() => setCoverFailed(true)}
                className="block aspect-[465/699] w-full object-cover"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
