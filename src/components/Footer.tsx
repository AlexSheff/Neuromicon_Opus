import { Mail } from 'lucide-react';
import { BOOK_CONFIG, type BookEditionConfig } from '../config';
import type { Translations } from '../i18n/types';

interface FooterProps {
  t: Translations;
  edition: BookEditionConfig;
}

export function Footer({ t, edition }: FooterProps) {
  const mailtoHref = `mailto:${BOOK_CONFIG.author.email}?subject=${encodeURIComponent(BOOK_CONFIG.title)}`;

  return (
    <footer className="border-t border-[#26262A] bg-[#151517] px-6 py-12">
      <div className="mx-auto max-w-5xl space-y-7">
        <p className="max-w-3xl text-xs leading-[1.75] text-[#9E978B]">{t.footer.disclaimer}</p>

        <div className="flex flex-col gap-3 border-t border-[#242428] pt-6 text-xs text-[#938D82] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            <span>{BOOK_CONFIG.title}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{BOOK_CONFIG.author.name}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{edition.pdfDownloadName}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{BOOK_CONFIG.version}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span>{BOOK_CONFIG.year}</span>
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D4B06A]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{t.footer.contactAuthor}</span>
            </a>
            {BOOK_CONFIG.repositoryUrl && (
              <a
                href={BOOK_CONFIG.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#ECE7DD]"
              >
                {t.footer.repositoryLabel}
              </a>
            )}
            <a
              href="#top"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#ECE7DD]"
            >
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
