import { useState } from 'react';
import { ChevronDown, Printer } from 'lucide-react';
import type { Translations } from '../i18n/types';

interface TocSectionProps {
  t: Translations;
  onOpenPrintModal: () => void;
  onOpenChapter: (page: number) => void;
}

export function TocSection({ t, onOpenPrintModal, onOpenChapter }: TocSectionProps) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() => new Set(['part-1']));

  const togglePart = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const parts = t.toc.parts;
  const allExpanded = expandedIds.size === parts.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds(new Set());
    } else {
      setExpandedIds(new Set(parts.map((p) => p.id)));
    }
  };

  return (
    <section
      id="contents"
      className="border-t border-[#26262A] bg-[#18181A] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs tracking-[0.1em] text-[#D4B06A]">{t.toc.kicker}</p>
            <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-normal leading-[1.22] text-[#ECE7DD]">
              {t.toc.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleToggleAll}
              className="inline-flex min-h-[40px] items-center rounded-lg border border-[#323237] px-4 py-2 text-xs font-medium text-[#D8D1C2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/60 hover:text-[#ECE7DD]"
            >
              {allExpanded ? t.toc.collapseAll : t.toc.expandAll}
            </button>

            <button
              type="button"
              onClick={onOpenPrintModal}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#323237] px-4 py-2 text-xs font-medium text-[#D8D1C2] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/60 hover:text-[#ECE7DD]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.toc.printCopy}</span>
            </button>
          </div>
        </div>

        <div className="divide-y divide-[#28282D] border-t border-b border-[#28282D]">
          {parts.map((part) => {
            const isOpen = expandedIds.has(part.id);
            const panelId = `toc-panel-${part.id}`;
            const triggerId = `toc-trigger-${part.id}`;

            return (
              <div key={part.id}>
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => togglePart(part.id)}
                    className="group flex min-h-[60px] w-full items-center justify-between gap-6 rounded-lg px-2 py-5 text-left transition-colors duration-150 hover:bg-[#202024]/70 sm:px-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs text-[#938D82] tabular-nums">
                        <span className="text-[#D4B06A]">{part.label}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span>{part.rangeLabel}</span>
                        {part.startPage !== undefined && (
                          <>
                            <span aria-hidden="true" className="mx-2">
                              ·
                            </span>
                            <span>
                              {t.toc.pageShort} {part.startPage}
                            </span>
                          </>
                        )}
                      </p>
                      <span className="mt-1 block font-serif text-xl font-normal text-[#ECE7DD] transition-colors duration-150 group-hover:text-[#D4B06A]">
                        {part.title}
                      </span>
                    </div>

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-[#938D82] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D4B06A]' : ''
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  hidden={!isOpen}
                  className="px-2 pb-6 pt-1 sm:px-3"
                >
                  <p className="mb-4 max-w-2xl font-serif text-sm italic text-[#A9A296]">
                    {part.epigraph}
                  </p>
                  <ol className="space-y-1">
                    {part.chapters.map((chapter) => (
                      <li key={chapter.number}>
                        <button
                          type="button"
                          onClick={() => onOpenChapter(chapter.page ?? 1)}
                          className="group flex w-full items-baseline justify-between gap-6 rounded-md px-2 py-2.5 text-left text-sm transition-colors duration-150 hover:bg-[#222226]/70 md:text-[15px]"
                        >
                          <span className="flex min-w-0 gap-3">
                            <span className="w-[5.25rem] shrink-0 font-mono text-xs leading-[1.7] text-[#938D82] tabular-nums whitespace-nowrap">
                              {t.toc.chapterPrefix} {chapter.number}
                            </span>
                            <span className="leading-[1.55] text-[#ECE7DD] transition-colors duration-150 group-hover:text-[#D4B06A]">
                              {chapter.title}
                            </span>
                          </span>
                          {chapter.page !== undefined && (
                            <span className="shrink-0 font-mono text-xs text-[#938D82] tabular-nums group-hover:text-[#D4B06A]">
                              {chapter.page}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            );
          })}
        </div>

        <ul className="mt-8 divide-y divide-[#242428] px-2 sm:px-3">
          {t.toc.backMatter.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onOpenChapter(item.page ?? 1)}
                className="group flex w-full items-baseline justify-between gap-6 py-3.5 text-left text-sm transition-colors duration-150 md:text-[15px]"
              >
                <span className="font-serif leading-[1.5] text-[#DDD5C6] transition-colors duration-150 group-hover:text-[#D4B06A]">
                  {item.title}
                </span>
                {item.page !== undefined && (
                  <span className="shrink-0 font-mono text-xs text-[#938D82] tabular-nums group-hover:text-[#D4B06A]">
                    {t.toc.pageShort} {item.page}
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
