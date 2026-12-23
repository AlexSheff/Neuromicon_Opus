import { BOOK_CONFIG } from '../config';

export function Footer() {
  return (
    <footer className="border-t border-[#26262A] bg-[#151517] px-6 py-12">
      <div className="mx-auto max-w-5xl space-y-7">
        <p className="max-w-3xl text-xs leading-[1.75] text-[#9E978B]">
          Книга описывает способ думать и не заменяет врача или психотерапевта. Если вам тяжело
          настолько, что трудно спать, работать или находиться среди людей, обратитесь к
          специалисту.
        </p>

        <div className="flex flex-col gap-3 border-t border-[#242428] pt-6 text-xs text-[#938D82] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-nums">
            <span>{BOOK_CONFIG.title}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{BOOK_CONFIG.pdfDownloadName}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{BOOK_CONFIG.version}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{BOOK_CONFIG.year}</span>
          </p>

          <div className="flex items-center gap-5">
            {BOOK_CONFIG.repositoryUrl && (
              <a
                href={BOOK_CONFIG.repositoryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-150 hover:text-[#ECE7DD]"
              >
                {BOOK_CONFIG.repositoryLabel}
              </a>
            )}
            <a href="#top" className="transition-colors duration-150 hover:text-[#ECE7DD]">
              Наверх
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
