/**
 * Central configuration for the NEUROMICON OPUS landing page.
 * Change PDF path, file metadata, repository URL, or donation slots in this single file.
 */

export interface DonationPreset {
  id: string;
  labelRub: string;
  rubAmount: number;
  usdAmount: number;
  eurAmount: number;
}

export interface DonationMethod {
  id: string;
  name: string;
  enabled: boolean;
  type: 'paypal' | 'link' | 'crypto';
  url?: string;
  address?: string;
  note?: string;
}

export const BOOK_CONFIG = {
  title: 'NEUROMICON OPUS',
  subtitle: 'Искусство понимать себя и менять свою жизнь',
  editionLabel: 'Рабочая рукопись · русская редакция · Версия 2.2 · Части I–V (главы 1–21) и Приложение',
  version: 'v2.2',
  year: '2026',

  /**
   * Relative path to the PDF inside `public/`.
   * To place the file at `/assets/Neuromicon_Opus_RU.pdf`, copy it to
   * `public/assets/Neuromicon_Opus_RU.pdf` and change `pdfPath` below.
   */
  pdfPath: './assets/aistudio/Neuromicon_Opus_RU_4ade8512.pdf',
  pdfDownloadName: 'Neuromicon_Opus_RU.pdf',
  pdfSizeLabel: '5,1 МБ',
  pdfPagesCount: 135,

  /**
   * Authentic cover extracted directly from page 1 of the attached PDF manuscript.
   */
  coverImagePath: './assets/neuromicon-opus-cover.jpg',

  /**
   * Optional link to the public repository / source files.
   * Leave empty ('') to hide the link from the footer.
   */
  repositoryUrl: 'https://github.com/AlexSheff/Neuromicon_Opus',
  repositoryLabel: 'Исходники на GitHub',
} as const;

export const DONATION_CONFIG = {
  presets: [
    { id: 'small', labelRub: '300 ₽', rubAmount: 300, usdAmount: 3, eurAmount: 3 },
    { id: 'medium', labelRub: '700 ₽', rubAmount: 700, usdAmount: 7, eurAmount: 7 },
    { id: 'large', labelRub: '1 500 ₽', rubAmount: 1500, usdAmount: 15, eurAmount: 14 },
  ] satisfies DonationPreset[],

  /**
   * Active payment method provided by the project owner, plus configurable optional slots.
   * Set `enabled: true` and provide your real URL/address to activate any additional slot.
   */
  methods: [
    {
      id: 'paypal',
      name: 'PayPal',
      enabled: true,
      type: 'paypal',
      url: 'https://paypal.me/GoodProject',
      note: 'Прямой перевод через PayPal.Me. Для USD и EUR сумма подставляется в ссылку; для RUB откроется страница без фиксированной суммы.',
    },
    {
      id: 'boosty',
      name: 'Boosty',
      enabled: false,
      type: 'link',
      url: '',
      note: 'Слот не настроен. Укажите вашу ссылку Boosty в src/config.ts.',
    },
    {
      id: 'yoomoney',
      name: 'ЮMoney / CloudPayments',
      enabled: false,
      type: 'link',
      url: '',
      note: 'Слот не настроен. Укажите ссылку ЮMoney или CloudPayments в src/config.ts.',
    },
    {
      id: 'stripe',
      name: 'Stripe / Ko-fi',
      enabled: false,
      type: 'link',
      url: '',
      note: 'Слот не настроен. Укажите ссылку Stripe Payment Link или Ko-fi в src/config.ts.',
    },
    {
      id: 'crypto',
      name: 'Криптовалютный адрес',
      enabled: false,
      type: 'crypto',
      address: '',
      note: 'Слот не настроен. Укажите реальный адрес кошелька и сеть в src/config.ts.',
    },
  ] as DonationMethod[],
};
