import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { BOOK_CONFIG } from '../config';

const NAV_LINKS = [
  { href: '#reader', label: 'К читателю' },
  { href: '#contents', label: 'Содержание' },
  { href: '#download', label: 'Скачать' },
  { href: '#support', label: 'Поддержать' },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#2A2A2E] bg-[#18181A]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-8 px-6">
        <a
          href="#top"
          className="font-serif text-base font-medium tracking-[0.06em] text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#D4B06A]"
        >
          {BOOK_CONFIG.title}
        </a>

        <nav aria-label="Основная навигация" className="hidden md:flex items-center gap-7 text-sm text-[#B5AEA2]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#ECE7DD]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BOOK_CONFIG.pdfPath}
            download={BOOK_CONFIG.pdfDownloadName}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4B06A] px-4 py-2 text-xs font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Скачать PDF</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#323237] text-[#ECE7DD] md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Мобильная навигация"
          className="border-t border-[#2A2A2E] bg-[#1D1D20] px-6 py-3 md:hidden"
        >
          <div className="flex flex-col">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[44px] items-center text-sm text-[#ECE7DD] transition-colors duration-150 hover:text-[#D4B06A]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
