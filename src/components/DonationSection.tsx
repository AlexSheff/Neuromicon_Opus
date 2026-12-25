import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { BOOK_CONFIG, DONATION_CONFIG, type DonationMethod, type Locale } from '../config';
import type { Translations } from '../i18n/types';

type Currency = 'USD' | 'EUR' | 'RUB';

interface DonationSectionProps {
  locale: Locale;
  t: Translations;
}

const CURRENCY_LABELS: Record<Currency, string> = {
  USD: 'USD',
  EUR: 'EUR',
  RUB: 'RUB',
};

function buildPaypalUrl(baseUrl: string, amount: number | null, currency: Currency): string {
  const trimmed = baseUrl.replace(/\/+$/, '');
  if (!amount || amount <= 0 || currency === 'RUB') {
    return trimmed;
  }
  const normalized = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  return `${trimmed}/${normalized}${currency}`;
}

export function DonationSection({ locale, t }: DonationSectionProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<string>('medium');
  const [customAmount, setCustomAmount] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeMethods = useMemo(
    () =>
      DONATION_CONFIG.methods.filter((method) => {
        if (!method.enabled) return false;
        if (method.type === 'crypto') return Boolean(method.address);
        return Boolean(method.url);
      }),
    []
  );

  const isCustom = selectedPresetId === 'custom';
  const activePreset = DONATION_CONFIG.presets.find((p) => p.id === selectedPresetId);

  const resolvedAmount = useMemo<number | null>(() => {
    if (isCustom) {
      const parsed = Number(customAmount.replace(',', '.').trim());
      if (!Number.isFinite(parsed) || parsed <= 0) return null;
      return parsed;
    }
    if (!activePreset) return null;
    if (currency === 'USD') return activePreset.usdAmount;
    if (currency === 'EUR') return activePreset.eurAmount;
    return activePreset.rubAmount;
  }, [isCustom, customAmount, activePreset, currency]);

  const formattedChoice = useMemo(() => {
    if (!resolvedAmount) return '';
    if (currency === 'RUB') {
      return `${resolvedAmount.toLocaleString(locale === 'ru' ? 'ru-RU' : 'en-US')} ₽`;
    }
    if (currency === 'EUR') return `${resolvedAmount} €`;
    return `$${resolvedAmount}`;
  }, [resolvedAmount, currency, locale]);

  const handleCopyAddress = async (method: DonationMethod) => {
    if (!method.address) return;
    try {
      await navigator.clipboard.writeText(method.address);
      setCopiedId(method.id);
      window.setTimeout(() => setCopiedId(null), 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <section
      id="support"
      className="border-t border-[#26262A] bg-[#18181A] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <p className="text-xs tracking-[0.1em] text-[#D4B06A]">{t.donation.kicker}</p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.3rem)] font-normal leading-[1.22] text-[#ECE7DD]">
            {t.donation.heading}
          </h2>
          <p className="mt-4 text-sm leading-[1.72] text-[#B5AEA2] sm:text-base">
            {t.donation.lead}
          </p>
        </div>

        <div className="mt-10 rounded-2xl bg-[#222226] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-[#DDD5C6]">{t.donation.chooseAmount}</span>
            <div
              role="group"
              aria-label={t.donation.currencyAria}
              className="inline-flex rounded-lg bg-[#18181A] p-1"
            >
              {(['USD', 'EUR', 'RUB'] as Currency[]).map((curr) => (
                <button
                  key={curr}
                  type="button"
                  aria-pressed={currency === curr}
                  onClick={() => setCurrency(curr)}
                  className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    currency === curr
                      ? 'bg-[#2C2C31] text-[#ECE7DD]'
                      : 'text-[#938D82] hover:text-[#ECE7DD]'
                  }`}
                >
                  {CURRENCY_LABELS[curr]}
                </button>
              ))}
            </div>
          </div>

          <div
            role="group"
            aria-label={t.donation.presetsAria}
            className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4"
          >
            {DONATION_CONFIG.presets.map((preset) => {
              const active = selectedPresetId === preset.id;
              const primaryLabel =
                currency === 'USD'
                  ? `$${preset.usdAmount}`
                  : currency === 'EUR'
                    ? `${preset.eurAmount} €`
                    : preset.labelRub;

              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedPresetId(preset.id)}
                  className={`min-h-[48px] rounded-lg border px-3 py-2 font-mono text-sm font-medium tabular-nums transition-colors duration-150 ${
                    active
                      ? 'border-[#D4B06A] bg-[#D4B06A]/14 text-[#ECE7DD]'
                      : 'border-[#323238] bg-[#1B1B1E] text-[#B5AEA2] hover:border-[#4A4A52] hover:text-[#ECE7DD]'
                  }`}
                >
                  {primaryLabel}
                </button>
              );
            })}

            <button
              type="button"
              aria-pressed={isCustom}
              onClick={() => setSelectedPresetId('custom')}
              className={`min-h-[48px] rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                isCustom
                  ? 'border-[#D4B06A] bg-[#D4B06A]/14 text-[#ECE7DD]'
                  : 'border-[#323238] bg-[#1B1B1E] text-[#B5AEA2] hover:border-[#4A4A52] hover:text-[#ECE7DD]'
              }`}
            >
              {t.donation.customAmount}
            </button>
          </div>

          {isCustom && (
            <div className="mt-4">
              <label htmlFor="custom-donation-input" className="block text-xs text-[#B5AEA2]">
                {t.donation.customLabel} ({currency})
              </label>
              <input
                id="custom-donation-input"
                type="number"
                min="1"
                step="any"
                inputMode="decimal"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder={
                  currency === 'RUB'
                    ? t.donation.customPlaceholderRub
                    : t.donation.customPlaceholderOther
                }
                className="mt-2 min-h-[44px] w-full rounded-lg border border-[#38383F] bg-[#18181A] px-4 py-2 font-mono text-sm text-[#ECE7DD] placeholder:text-[#787268] tabular-nums focus:border-[#D4B06A] focus:outline-none"
              />
            </div>
          )}

          <div className="mt-6 space-y-3">
            {activeMethods.map((method) => {
              if (method.type === 'paypal' && method.url) {
                const href = buildPaypalUrl(method.url, resolvedAmount, currency);
                return (
                  <div key={method.id} className="space-y-2">
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-donation-method={method.id}
                      data-donation-amount={resolvedAmount ?? ''}
                      data-donation-currency={currency}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#D4B06A] px-6 py-3 text-sm font-semibold text-[#18181A] transition-colors duration-150 hover:bg-[#DFC080]"
                    >
                      <span>
                        {t.donation.supportVia} {method.name}
                        {currency !== 'RUB' && formattedChoice ? ` · ${formattedChoice}` : ''}
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                    {currency === 'RUB' && (
                      <p className="text-center text-xs text-[#938D82]">{t.donation.rubNote}</p>
                    )}
                  </div>
                );
              }

              if (method.type === 'link' && method.url) {
                return (
                  <a
                    key={method.id}
                    href={method.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-donation-method={method.id}
                    className="inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[#36363C] bg-[#1B1B1E] px-5 py-2.5 text-sm text-[#ECE7DD] transition-colors duration-150 hover:border-[#D4B06A]"
                  >
                    <span>{method.name}</span>
                    <ExternalLink className="h-4 w-4 text-[#B5AEA2]" aria-hidden="true" />
                  </a>
                );
              }

              if (method.type === 'crypto' && method.address) {
                return (
                  <div
                    key={method.id}
                    className="rounded-lg border border-[#36363C] bg-[#1B1B1E] p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium text-[#ECE7DD]">{method.name}</span>
                      <button
                        type="button"
                        onClick={() => handleCopyAddress(method)}
                        className="inline-flex min-h-[32px] items-center gap-1.5 text-xs text-[#D4B06A] hover:text-[#DFC080]"
                      >
                        {copiedId === method.id ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.donation.copied}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t.donation.copy}</span>
                          </>
                        )}
                      </button>
                    </div>
                    <p className="mt-2 font-mono text-xs text-[#B5AEA2] break-all">
                      {method.address}
                    </p>
                  </div>
                );
              }

              return null;
            })}
          </div>
        </div>

        <p className="mt-7 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-[#9E978B]">
          <span>{t.donation.contactPrompt}</span>
          <a
            href={`mailto:${BOOK_CONFIG.author.email}?subject=${encodeURIComponent(BOOK_CONFIG.title)}`}
            className="inline-flex items-center gap-1.5 text-[#D4B06A] underline decoration-[#D4B06A]/40 underline-offset-4 transition-colors duration-150 hover:text-[#DFC080] hover:decoration-[#DFC080]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{t.donation.contactCta}</span>
          </a>
        </p>
      </div>
    </section>
  );
}
