import type { Locale } from '../config';

export interface ChapterItem {
  number: number;
  title: string;
  page?: number;
}

export interface BookPart {
  id: string;
  roman: string;
  label: string;
  title: string;
  epigraph: string;
  rangeLabel: string;
  startPage?: number;
  chapters: ChapterItem[];
}

export interface BackMatterItem {
  id: string;
  title: string;
  page?: number;
}

export interface Translations {
  locale: Locale;
  pageTitle: string;
  skipToContent: string;
  nav: {
    mainAria: string;
    mobileAria: string;
    reader: string;
    contents: string;
    download: string;
    support: string;
    downloadPdf: string;
    openMenu: string;
    closeMenu: string;
    languageSwitchAria: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    lead: string;
    downloadCta: string;
    readCta: string;
    contentsLink: string;
    supportLink: string;
    pagesShort: string;
    coverAlt: string;
    filePendingNotice: string;
    switchToAvailableEdition: string;
    epubCta: string;
    epubNote: string;
  };
  stats: {
    ariaLabel: string;
    visitsLabel: string;
    downloadsLabel: string;
    byEditionLabel: string;
    unavailable: string;
  };
  reader: {
    kicker: string;
    heading: string;
    intro: string;
    stepPrefix: string;
    steps: { step: string; title: string; text: string }[];
    tryHeading: string;
    tryText: string;
    metaphorHeading: string;
    metaphorQuestions: string[];
  };
  toc: {
    kicker: string;
    heading: string;
    expandAll: string;
    collapseAll: string;
    printCopy: string;
    chapterPrefix: string;
    pageShort: string;
    contentsHeadingPlain: string;
    editionLinePlain: string;
    parts: BookPart[];
    backMatter: BackMatterItem[];
  };
  printModal: {
    title: string;
    closeAria: string;
    copy: string;
    copied: string;
    print: string;
  };
  download: {
    kicker: string;
    heading: string;
    lead: string;
    downloadCta: string;
    epubCta: string;
    epubNote: string;
    readCta: string;
    printTocCta: string;
    pagesShort: string;
    pendingTitle: string;
    pendingText: string;
    switchEditionCta: string;
    tips: { title: string; text: string }[];
  };
  pdfReader: {
    prevPage: string;
    nextPage: string;
    pageNumberLabel: string;
    openSeparate: string;
    openSeparateTitle: string;
    download: string;
    closeAria: string;
    fallbackTitle: string;
    fallbackText: string;
    openPdf: string;
    downloadSizePrefix: string;
    mobileHint: string;
    missingTitle: string;
    missingText: string;
    switchToOtherCta: string;
    ariaLabelPrefix: string;
  };
  donation: {
    kicker: string;
    heading: string;
    lead: string;
    chooseAmount: string;
    currencyAria: string;
    presetsAria: string;
    customAmount: string;
    customLabel: string;
    customPlaceholderRub: string;
    customPlaceholderOther: string;
    supportVia: string;
    rubNote: string;
    copy: string;
    copied: string;
    contactPrompt: string;
    contactCta: string;
  };
  footer: {
    disclaimer: string;
    contactAuthor: string;
    repositoryLabel: string;
    backToTop: string;
  };
  errorBoundary: {
    title: string;
    description: string;
  };
}
