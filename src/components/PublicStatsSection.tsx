import type { Locale } from '../config';
import type { Translations } from '../i18n/types';
import type { PublicStats } from '../lib/stats';

interface PublicStatsSectionProps {
  locale: Locale;
  t: Translations;
  stats: PublicStats | null;
  status: 'loading' | 'ready' | 'error';
}

export function PublicStatsSection({ locale, t, stats, status }: PublicStatsSectionProps) {
  const numberLocale = locale === 'ru' ? 'ru-RU' : 'en-US';
  const format = (value: number) => value.toLocaleString(numberLocale);

  const totalDownloads = stats ? stats.downloadsEn + stats.downloadsRu : 0;

  const displayVisits =
    status === 'ready' && stats
      ? format(stats.visits)
      : status === 'error'
        ? t.stats.unavailable
        : '—';

  const displayDownloads =
    status === 'ready' && stats
      ? format(totalDownloads)
      : status === 'error'
        ? t.stats.unavailable
        : '—';

  const displayBreakdown =
    status === 'ready' && stats
      ? `EN ${format(stats.downloadsEn)} · RU ${format(stats.downloadsRu)}`
      : status === 'error'
        ? t.stats.unavailable
        : '—';

  return (
    <section
      aria-label={t.stats.ariaLabel}
      className="border-t border-[#26262A] bg-[#161618] px-6 py-7 md:py-8"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-8">
        <div className="flex flex-col gap-1">
          <span className="text-xs tracking-[0.08em] text-[#9E978B]">{t.stats.visitsLabel}</span>
          <span
            className={`tabular-nums ${
              status === 'ready'
                ? 'font-serif text-2xl font-normal text-[#ECE7DD]'
                : 'text-sm text-[#938D82]'
            }`}
          >
            {displayVisits}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs tracking-[0.08em] text-[#9E978B]">
            {t.stats.downloadsLabel}
          </span>
          <span
            className={`tabular-nums ${
              status === 'ready'
                ? 'font-serif text-2xl font-normal text-[#ECE7DD]'
                : 'text-sm text-[#938D82]'
            }`}
          >
            {displayDownloads}
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="text-xs tracking-[0.08em] text-[#9E978B]">
            {t.stats.byEditionLabel}
          </span>
          <span
            className={`tabular-nums ${
              status === 'ready'
                ? 'font-mono text-sm text-[#D4B06A] sm:leading-[2rem]'
                : 'text-sm text-[#938D82]'
            }`}
          >
            {displayBreakdown}
          </span>
        </div>
      </div>
    </section>
  );
}
