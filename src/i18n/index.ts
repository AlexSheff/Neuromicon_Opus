import { BOOK_CONFIG, type Locale } from '../config';
import { en } from './en';
import { ru } from './ru';
import type { Translations } from './types';

export const DEFAULT_LOCALE: Locale = 'en';

export const TRANSLATIONS: Record<Locale, Translations> = {
  en,
  ru,
};

export function formatTocAsPlainText(locale: Locale): string {
  const t = TRANSLATIONS[locale];
  const lines: string[] = [
    BOOK_CONFIG.title,
    t.hero.subtitle,
    t.toc.editionLinePlain,
    '',
    t.toc.contentsHeadingPlain,
    '',
  ];

  for (const part of t.toc.parts) {
    const startSuffix = part.startPage ? ` (${t.toc.pageShort} ${part.startPage})` : '';
    lines.push(`${part.label.toUpperCase()}. ${part.title.toUpperCase()}${startSuffix}`);
    for (const ch of part.chapters) {
      const pageSuffix = ch.page ? ` (${t.toc.pageShort} ${ch.page})` : '';
      lines.push(`  — ${t.toc.chapterPrefix} ${ch.number}. ${ch.title}${pageSuffix}`);
    }
    lines.push('');
  }

  for (const item of t.toc.backMatter) {
    const pageSuffix = item.page ? ` (${t.toc.pageShort} ${item.page})` : '';
    lines.push(`• ${item.title}${pageSuffix}`);
  }

  return lines.join('\n');
}
