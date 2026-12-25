import { BOOK_CONFIG } from '../config';
import type { Translations } from './types';

const versionNumber = BOOK_CONFIG.version.replace(/^v/i, '');

export const en: Translations = {
  locale: 'en',
  pageTitle: 'NEUROMICON OPUS — The Art of Understanding Yourself and Changing Your Life',
  skipToContent: 'Skip to main content',
  nav: {
    mainAria: 'Primary navigation',
    mobileAria: 'Mobile navigation',
    reader: 'Overview',
    contents: 'Contents',
    download: 'Download',
    support: 'Support',
    downloadPdf: 'Download PDF',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    languageSwitchAria: 'Select language',
  },
  hero: {
    kicker: `English edition · version ${versionNumber} · free`,
    subtitle: 'The Art of Understanding Yourself and Changing Your Life',
    lead: 'A calm, practical book about seeing why recurring problems keep coming back, checking your own conclusions, and moving forward through small, reversible steps.',
    downloadCta: 'Download PDF free',
    readCta: 'Read on site',
    contentsLink: 'Contents',
    supportLink: 'Support project',
    pagesShort: 'pages',
    coverAlt: 'Cover of NEUROMICON OPUS. The Art of Understanding Yourself and Shaping Your Life',
    filePendingNotice: 'English PDF (Neuromicon_OPUS_EN.pdf) is not available right now.',
    switchToAvailableEdition: 'Read Russian edition (RU)',
  },
  reader: {
    kicker: 'To the reader',
    heading: 'Problems keep returning when we solve the wrong problem',
    intro:
      'You will find no universal recipes here. Treat every claim in this book as a hypothesis: test it against your own life and keep only what survives.',
    stepPrefix: 'Step',
    steps: [
      {
        step: '1',
        title: 'Image',
        text: 'Something you can picture: a tightrope walker, a river, a mountain. It helps grasp an idea quickly.',
      },
      {
        step: '2',
        title: 'Mechanics',
        text: 'How that image actually works and what it says about the problem. An image without mechanics is decoration.',
      },
      {
        step: '3',
        title: 'Action',
        text: 'The smallest step that turns understanding into something you do. Mechanics without action is a lecture.',
      },
    ],
    tryHeading: '“Try It Out” section',
    tryText:
      'Each chapter ends with a short practice: a five-to-ten-minute action, an optional longer follow-up for later, and a sign that something really changed — never “I did it,” always a fact discovered, a statement corrected, or a decision changed.',
    metaphorHeading: 'Four questions to test an image',
    metaphorQuestions: [
      'What exactly is being carried over?',
      'Which mechanism does it clarify?',
      'Where does the resemblance end?',
      'Can the conclusion be tested without the image?',
    ],
  },
  toc: {
    kicker: 'Contents',
    heading: 'Five parts, 21 chapters, and an Appendix',
    expandAll: 'Expand all',
    collapseAll: 'Collapse all',
    printCopy: 'Print / copy',
    chapterPrefix: 'Chapter',
    pageShort: 'p.',
    contentsHeadingPlain: 'CONTENTS',
    editionLinePlain: `Working manuscript · English edition · Version ${versionNumber} · Parts I–V (Chapters 1–21) and Appendix`,
    parts: [
      {
        id: 'part-1',
        roman: 'I',
        label: 'Part I',
        title: 'Understanding Yourself and Your Life',
        epigraph: 'Before changing your circumstances, you need to understand what is really going on.',
        rangeLabel: 'Chapters 1–4',
        startPage: 6,
        chapters: [
          { number: 1, title: 'You Are More Than Your Idea of Yourself', page: 7 },
          { number: 2, title: 'Why Do Problems Keep Coming Back?', page: 13 },
          { number: 3, title: 'How We Deceive Ourselves', page: 18 },
          { number: 4, title: 'Between Where You Are and Where You Want to Be', page: 24 },
        ],
      },
      {
        id: 'part-2',
        roman: 'II',
        label: 'Part II',
        title: 'Seven Areas in Which We Build Our Lives',
        epigraph:
          'Self-understanding acquires practical meaning when it helps us cope with the real tasks of life.',
        rangeLabel: 'Chapters 5–11',
        startPage: 34,
        chapters: [
          { number: 5, title: 'Self-Confidence: No Longer Your Own Opponent', page: 35 },
          { number: 6, title: 'Work and Life: No Longer Torn Between Obligations', page: 39 },
          { number: 7, title: 'Career: How Not to Stay in a Profession That No Longer Fits You', page: 44 },
          { number: 8, title: 'Business and Leadership: Seeing the System, Not Just the Tasks', page: 48 },
          { number: 9, title: 'Relationships: Understanding the Other Person Without Losing Yourself', page: 53 },
          { number: 10, title: 'Meaning and Personal Growth: Understanding What You Live For', page: 58 },
          { number: 11, title: 'Stress and Resilience: When Your Resources Run Short', page: 63 },
        ],
      },
      {
        id: 'part-3',
        roman: 'III',
        label: 'Part III',
        title: 'The Art of Seeing What Others Miss',
        epigraph:
          'New solutions often appear not because there is more information but because it is seen differently.',
        rangeLabel: 'Chapters 12–16',
        startPage: 68,
        chapters: [
          { number: 12, title: 'Information All Around Us: Learn to Ask the Right Questions', page: 69 },
          { number: 13, title: 'Patterns: Why Coincidences Are Not Always Coincidental', page: 74 },
          { number: 14, title: 'Unexpected Connections: What One Area of Life Can Teach Another', page: 78 },
          { number: 15, title: 'Beyond the Obvious: How to See the Whole Picture', page: 82 },
          { number: 16, title: 'Understanding Gives Rise to Opportunities', page: 85 },
        ],
      },
      {
        id: 'part-4',
        roman: 'IV',
        label: 'Part IV',
        title: 'From Idea to Real Change',
        epigraph:
          'Understanding by itself does not change a life. Change happens when understanding turns into action.',
        rangeLabel: 'Chapters 17–19',
        startPage: 91,
        chapters: [
          { number: 17, title: 'A Plan That Takes Reality into Account', page: 92 },
          { number: 18, title: 'Small Changes That Really Work', page: 95 },
          { number: 19, title: 'How to Tell Whether You Are Heading in the Right Direction', page: 100 },
        ],
      },
      {
        id: 'part-5',
        roman: 'V',
        label: 'Part V',
        title: 'Beyond Individual Capabilities',
        epigraph:
          'Human thinking does not develop in isolation. New tools and other people extend the capabilities of each of us.',
        rangeLabel: 'Chapters 20–21',
        startPage: 105,
        chapters: [
          { number: 20, title: 'Artificial Intelligence: A New Tool for Human Thinking', page: 106 },
          { number: 21, title: 'Collective Intelligence: When the Capabilities of Many Become the Capabilities of Each', page: 111 },
        ],
      },
    ],
    backMatter: [
      { id: 'conclusion', title: 'In Place of a Conclusion', page: 116 },
      {
        id: 'appendix',
        title: 'Appendix. An Editorial Portrait of the Thinking Behind Neuromicon OPUS',
        page: 118,
      },
      { id: 'evidence', title: 'Notes on the Evidence', page: 123 },
      { id: 'sources', title: 'Sources and Recommended Reading', page: 126 },
    ],
  },
  printModal: {
    title: 'Table of contents for printing and copying',
    closeAria: 'Close window',
    copy: 'Copy',
    copied: 'Copied',
    print: 'Print',
  },
  download: {
    kicker: 'Free download',
    heading: 'The complete manuscript in a single PDF',
    lead: 'No sign-up, no email, no subscriptions. Read directly on the site or save the file to your device.',
    downloadCta: 'Download PDF',
    readCta: 'Read on site',
    printTocCta: 'Printable contents',
    pagesShort: 'pages',
    pendingTitle: 'The English PDF is unavailable',
    pendingText:
      'Neuromicon_OPUS_EN.pdf could not be loaded right now. You can switch to the Russian edition to read or download the book.',
    switchEditionCta: 'Open Russian edition (RU)',
    tips: [
      {
        title: 'For e-ink readers',
        text: 'Enable margin cropping or landscape orientation so the lines become larger and easier to read.',
      },
      {
        title: 'For tablets and desktops',
        text: 'Bookmark the “Try It Out” sections and return to the diagnostic table from Chapter 4 as you go.',
      },
      {
        title: 'For notes',
        text: 'Keep a notebook or notes file nearby — the book includes many short breakdowns and question checklists.',
      },
    ],
  },
  pdfReader: {
    prevPage: 'Previous page',
    nextPage: 'Next page',
    pageNumberLabel: 'Page number',
    openSeparate: 'Open tab',
    openSeparateTitle: 'Open PDF in a new tab',
    download: 'Download',
    closeAria: 'Close PDF reader',
    fallbackTitle: 'Your browser cannot display PDFs inline',
    fallbackText:
      'Some mobile browsers do not support embedded PDF viewing. Open the file directly or download it to your device.',
    openPdf: 'Open PDF',
    downloadSizePrefix: 'Download',
    mobileHint: 'If the PDF does not scroll inside this frame, use the open-in-tab or Download button.',
    missingTitle: 'Neuromicon_OPUS_EN.pdf could not be loaded',
    missingText:
      'The English manuscript file was not found in the assets folder. You can switch to the Russian edition to read or download the book right now.',
    switchToOtherCta: 'Open Russian PDF',
    ariaLabelPrefix: 'Reading',
  },
  donation: {
    kicker: 'Support the project',
    heading: 'If the book was helpful',
    lead: 'The book remains completely free regardless of any donation. You can thank the author with any amount — strictly voluntarily and after reading.',
    chooseAmount: 'Choose an amount',
    currencyAria: 'Select currency',
    presetsAria: 'Suggested gratitude amounts',
    customAmount: 'Custom',
    customLabel: 'Amount',
    customPlaceholderRub: 'e.g., 500',
    customPlaceholderOther: 'e.g., 10',
    supportVia: 'Support via',
    rubNote:
      'PayPal does not process direct RUB transfers — you can choose your preferred currency on the PayPal page.',
    copy: 'Copy',
    copied: 'Copied',
  },
  footer: {
    disclaimer:
      'This book describes a way of thinking; it is no substitute for a doctor or a psychotherapist. If things are so hard that you struggle to sleep, work or be around people, please see a specialist.',
    repositoryLabel: 'Source on GitHub',
    backToTop: 'Back to top',
  },
  errorBoundary: {
    title: 'Could not render the page',
    description: 'An unexpected error occurred while displaying the interface. Try refreshing the page.',
  },
};
