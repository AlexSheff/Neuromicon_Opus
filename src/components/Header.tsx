import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { BOOK_CONFIG, type BookEditionConfig, type Locale } from '../config';
import type { Translations } from '../i18n/types';

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  t: Translations;
  edition: BookEditionConfig;
  pdfAvailable: boolean | null;
  onDownload: (locale: Locale) => void;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
];

export function Header({
  locale,
  onLocaleChange,
  t,
  edition,
  pdfAvailable,
  onDownload,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#reader', label: t.nav.reader },
    { href: '#contents', label: t.nav.contents },
    { href: '#download', label: t.nav.download },
    { href: '#support', label: t.nav.support },
  ];

  const isDownloadReady = pdfAvailable !== false;

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#2A2A2E] bg-[#18181A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6">
        <a
          href="#top"
          className="font-serif text-sm font-medium tracking-[0.06em] text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D4B06A] sm:text-base"
        >
          {BOOK_CONFIG.title}
        </a>

        <nav
          aria-label={t.nav.mainAria}
          className="hidden lg:flex items-center gap-7 text-sm text-[#B5AEA2]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#ECE7DD]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label={t.nav.languageSwitchAria}
            className="inline-flex items-center rounded-lg border border-[#3E3A30] bg-[#222226] p-0.5 shrink-0"
          >
            {LOCALES.map((item) => {
              const active = locale === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onLocaleChange(item.code)}
                  className={`inline-flex min-h-[34px] min-w-[38px] items-center justify-center rounded-md px-2.5 py-1 font-mono text-xs font-semibold tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'bg-[#D4B06A] text-[#18181A]'
                      : 'text-[#C9C2B6] hover:text-[#ECE7DD]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {isDownloadReady ? (
            <a
              href={edition.pdfPath}
              download={edition.pdfDownloadName}
              onClick={() => onDownload(locale)}
              className="hidden sm:inline-flex min-h-[38px] items-center gap-2 rounded-lg bg-[#D4B06A] px-4 py-2 text-xs font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.downloadPdf}</span>
            </a>
          ) : (
            <a
              href="#download"
              className="hidden sm:inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-[#3A3A40] bg-[#222226] px-4 py-2 text-xs font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]/70 hover:text-[#D4B06A]"
            >
              <span>{t.nav.download}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-[#323237] text-[#ECE7DD] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={t.nav.mobileAria}
          className="border-t border-[#2A2A2E] bg-[#1D1D20] px-6 py-3 lg:hidden"
        >
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm text-[#ECE7DD] transition-colors duration-150 hover:text-[#D4B06A]"
              >
                {link.label}
              </a>
            ))}
            {isDownloadReady && (
              <a
                href={edition.pdfPath}
                download={edition.pdfDownloadName}
                onClick={() => {
                  onDownload(locale);
                  setMenuOpen(false);
                }}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#D4B06A] px-4 py-2 text-sm font-semibold text-[#18181A] transition-colors duration-150 hover:bg-[#DFC080] sm:hidden"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.downloadPdf}</span>
              </a>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
