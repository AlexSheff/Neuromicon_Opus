import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';
import type { Locale } from '../config';
import { formatTocAsPlainText } from '../i18n';
import type { Translations } from '../i18n/types';

interface TocPrintModalProps {
  open: boolean;
  locale: Locale;
  t: Translations;
  onClose: () => void;
}

export function TocPrintModal({ open, locale, t, onClose }: TocPrintModalProps) {
  const [copied, setCopied] = useState(false);
  const plainText = useMemo(() => formatTocAsPlainText(locale), [locale]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.body.dataset.printTocOpen = 'true';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      delete document.body.dataset.printTocOpen;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setCopied(false);
    }
  }, [open]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = plainText;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="toc-print-modal-title"
      className="print-modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="print-surface flex max-h-[86vh] w-full max-w-2xl flex-col rounded-xl border border-[#34343A] bg-[#202024] text-[#ECE7DD] shadow-[0_28px_72px_rgba(0,0,0,0.55)]">
        <div className="no-print flex items-center justify-between gap-4 border-b border-[#2C2C31] px-6 py-4">
          <h2 id="toc-print-modal-title" className="font-serif text-lg font-normal text-[#ECE7DD]">
            {t.printModal.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.printModal.closeAria}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-[#A9A296] transition-colors duration-150 hover:bg-[#2A2A2F] hover:text-[#ECE7DD]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6">
          <pre className="whitespace-pre-wrap font-mono text-xs leading-[1.72] text-[#DDD5C6] print:text-[#18181A]">
            {plainText}
          </pre>
        </div>

        <div className="no-print flex flex-wrap items-center justify-end gap-3 border-t border-[#2C2C31] px-6 py-4">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#36363C] px-4 py-2 text-xs font-medium text-[#ECE7DD] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#D4B06A]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#D4B06A]" aria-hidden="true" />
                <span>{t.printModal.copied}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.printModal.copy}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#D4B06A] px-4 py-2 text-xs font-semibold text-[#18181A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#DFC080]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.printModal.print}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
