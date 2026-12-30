/**
 * Central configuration for the NEUROMICON OPUS landing page.
 * Change PDF paths, file metadata, repository URL, or donation slots in this single file.
 */

export type Locale = 'en' | 'ru';

export interface BookEditionConfig {
  pdfPath: string;
  pdfDownloadName: string;
  /** Leave undefined until the file is uploaded and exact size is known. */
  pdfSizeLabel?: string;
  /** Leave undefined until the file is uploaded and exact page count is known. */
  pdfPagesCount?: number;
  coverImagePath: string;
  epubPath?: string;
  epubDownloadName?: string;
  epubSizeLabel?: string;
}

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
}

export const BOOK_CONFIG = {
  title: 'NEUROMICON OPUS',
  version: 'v2.4',
  year: '2026',

  editions: {
    en: {
      pdfPath: './assets/Neuromicon_OPUS_EN.pdf',
      pdfDownloadName: 'Neuromicon_OPUS_EN.pdf',
      pdfSizeLabel: '5.7 MB',
      pdfPagesCount: 127,
      coverImagePath: './assets/neuromicon-opus-cover-en.jpg',
      epubPath: './assets/Audio_script_EN.epub',
      epubDownloadName: 'Audio_script_EN.epub',
      epubSizeLabel: '132 KB',
    },
    ru: {
      pdfPath: './assets/Neuromicon_OPUS_RU.pdf',
      pdfDownloadName: 'Neuromicon_OPUS_RU.pdf',
      pdfSizeLabel: '5,3 МБ',
      pdfPagesCount: 128,
      coverImagePath: './assets/neuromicon-opus-cover.jpg',
      epubPath: './assets/Audio_script_RU.epub',
      epubDownloadName: 'Audio_script_RU.epub',
      epubSizeLabel: '149 КБ',
    },
  } satisfies Record<Locale, BookEditionConfig>,

  author: {
    name: 'Neuromicon',
    email: 'neuromicon@gmail.com',
  },

  /**
   * Optional link to the public repository / source files.
   * Leave empty ('') to hide the link from the footer.
   */
  repositoryUrl: 'https://github.com/AlexSheff/Neuromicon_Opus',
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
    },
    {
      id: 'boosty',
      name: 'Boosty',
      enabled: false,
      type: 'link',
      url: '',
    },
    {
      id: 'yoomoney',
      name: 'YooMoney / CloudPayments',
      enabled: false,
      type: 'link',
      url: '',
    },
    {
      id: 'stripe',
      name: 'Stripe / Ko-fi',
      enabled: false,
      type: 'link',
      url: '',
    },
    {
      id: 'crypto',
      name: 'Crypto wallet',
      enabled: false,
      type: 'crypto',
      address: '',
    },
  ] as DonationMethod[],
};
