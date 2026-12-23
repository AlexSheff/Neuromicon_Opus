import { BookOpen, Download, Printer } from 'lucide-react';
import { BOOK_CONFIG } from '../config';

interface DownloadSectionProps {
  onOpenPrintModal: () => void;
  onOpenReader: () => void;
}

const READING_TIPS = [
  {
    title: 'Для e-ink ридеров',
    text: 'Включите обрезку полей или альбомный режим — строки станут крупнее и удобнее для чтения.',
  },
  {
    title: 'Для планшета и ПК',
    text: 'Удобно ставить закладки на блоках «Попробуйте применить» и возвращаться к таблице из главы 4.',
  },
  {
    title: 'Для заметок',
    text: 'Держите рядом блокнот или файл заметок: в книге много коротких разборов и списков вопросов.',
  },
];

export function DownloadSection({ onOpenPrintModal, onOpenReader }: DownloadSectionProps) {
  return (
    <section
      id="download"
      className="border-t border-[#26262A] bg-[#1D1D20] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="rounded-2xl bg-[#242428] px-7 py-10 md:px-12 md:py-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs tracking-[0.1em] text-[#D4B06A]">Бесплатное скачивание</p>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.3rem)] font-normal leading-[1.22] text-[#ECE7DD]">
              Полная рукопись в одном файле PDF
            </h2>
            <p className="mt-3 text-sm leading-[1.7] text-[#B5AEA2] sm:text-base">
              Без регистрации, почты и подписок. Можно читать прямо на сайте или скачать файл
              на устройство.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href={BOOK_CONFIG.pdfPath}
                download={BOOK_CONFIG.pdfDownloadName}
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-lg bg-[#D4B06A] px-6 py-3 text-sm font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Скачать PDF</span>
              </a>

              <button
                type="button"
                onClick={onOpenReader}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#38383F] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Читать на сайте</span>
              </button>

              <button
                type="button"
                onClick={onOpenPrintModal}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-[#38383F] bg-[#1F1F23] px-5 py-3 text-sm font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Оглавление для печати</span>
              </button>
            </div>

            <p className="mt-4 text-xs text-[#938D82] tabular-nums">
              <span>{BOOK_CONFIG.pdfDownloadName}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{BOOK_CONFIG.pdfSizeLabel}</span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{BOOK_CONFIG.pdfPagesCount} стр.</span>
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
          {READING_TIPS.map((tip) => (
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
