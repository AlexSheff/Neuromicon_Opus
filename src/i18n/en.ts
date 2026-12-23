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
    coverAlt: 'Cover of NEUROMICON OPUS. The Art of Understanding Yourself and Changing Your Life',
    filePendingNotice: 'English PDF (Neuromicon_Opus_EN.pdf) will be added soon.',
    switchToAvailableEdition: 'Read Russian edition (RU)',
  },
  reader: {
    kicker: 'To the reader',
    heading: 'Problems keep returning when we solve the wrong task',
    intro:
      'There are no universal recipes here. Every claim is meant to be treated as a hypothesis: test it against your own life and keep only what holds up.',
    stepPrefix: 'Step',
    steps: [
      {
        step: '1',
        title: 'Image',
        text: 'A familiar picture that is easy to see at a glance: a tightrope walker, a river, a mountain. It helps grasp the idea quickly.',
      },
      {
        step: '2',
        title: 'Mechanism',
        text: 'How it actually works and what it says about the problem. An image without a mechanism remains decoration.',
      },
      {
        step: '3',
        title: 'Action',
        text: 'The smallest step to test the idea in practice. A mechanism without action remains a lecture.',
      },
    ],
    tryHeading: '“Try applying it” block',
    tryText:
      'At the end of each chapter there is a short practice: a 5–10 minute action, an optional follow-up for later, and a concrete sign of progress — never “I did it,” always a found fact, a sharper wording, or a changed decision.',
    metaphorHeading: 'Four questions to test a metaphor',
    metaphorQuestions: [
      'What exactly is carried over from the familiar situation to the new one?',
      'Which concrete mechanism does this image clarify?',
      'Where does the similarity end?',
      'Can the conclusion be checked without relying on the image?',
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
    contentsHeadingPlain: 'TABLE OF CONTENTS',
    editionLinePlain: `Working manuscript · English edition · Version ${versionNumber} · Parts I–V (Chapters 1–21) and Appendix`,
    parts: [
      {
        id: 'part-1',
        roman: 'I',
        label: 'Part I',
        title: 'Understanding Yourself and Your Life',
        epigraph: 'Before changing circumstances, you need to understand what is actually happening.',
        rangeLabel: 'Chapters 1–4',
        chapters: [
          { number: 1, title: 'You Are More Than Your Idea of Yourself' },
          { number: 2, title: 'Why Do Problems Return?' },
          { number: 3, title: 'How We Deceive Ourselves' },
          { number: 4, title: 'Between Where You Are and Where You Want to Go' },
        ],
      },
      {
        id: 'part-2',
        roman: 'II',
        label: 'Part II',
        title: 'Seven Areas Where We Build Our Lives',
        epigraph:
          'Understanding yourself takes on practical meaning when it helps handle real-life tasks.',
        rangeLabel: 'Chapters 5–11',
        chapters: [
          { number: 5, title: 'Self-Confidence: Stopping Being Your Own Opponent' },
          { number: 6, title: 'Work and Life: Stopping Being Torn Between Obligations' },
          { number: 7, title: 'Career: How Not to Stay in a Profession That No Longer Fits You' },
          { number: 8, title: 'Business and Leadership: Seeing the System, Not Just the Tasks' },
          { number: 9, title: 'Relationships: Understanding Another Without Losing Yourself' },
          { number: 10, title: 'Meaning and Personal Growth: Understanding What You Live For' },
          { number: 11, title: 'Stress and Resilience: When Resources Are No Longer Enough' },
        ],
      },
      {
        id: 'part-3',
        roman: 'III',
        label: 'Part III',
        title: 'The Art of Seeing What Others Miss',
        epigraph:
          'New solutions often appear not because there is more information, but because it is seen differently.',
        rangeLabel: 'Chapters 12–16',
        chapters: [
          { number: 12, title: 'Information Around Us: Learning to Ask the Right Questions' },
          { number: 13, title: 'Patterns: Why Coincidences Are Not Always Random' },
          { number: 14, title: 'Unexpected Connections: What One Area of Life Can Teach Another' },
          { number: 15, title: 'Beyond the Obvious: How to See the Whole Picture' },
          { number: 16, title: 'Possibilities Are Born From Understanding' },
        ],
      },
      {
        id: 'part-4',
        roman: 'IV',
        label: 'Part IV',
        title: 'From Idea to Real Change',
        epigraph:
          'Understanding alone does not change a life. Change happens when understanding turns into action.',
        rangeLabel: 'Chapters 17–19',
        chapters: [
          { number: 17, title: 'A Plan That Accounts for Reality' },
          { number: 18, title: 'Small Changes That Actually Work' },
          { number: 19, title: 'How to Know You Are Moving in the Right Direction' },
        ],
      },
      {
        id: 'part-5',
        roman: 'V',
        label: 'Part V',
        title: 'Beyond Individual Capabilities',
        epigraph:
          'Human thinking does not grow in isolation. New tools and other people expand what each of us can do.',
        rangeLabel: 'Chapters 20–21',
        chapters: [
          { number: 20, title: 'Artificial Intelligence: A New Tool for Human Thinking' },
          { number: 21, title: 'Collective Intelligence: When the Capabilities of Many Become Available to Each' },
        ],
      },
    ],
    backMatter: [
      { id: 'conclusion', title: 'Instead of a Conclusion' },
      {
        id: 'appendix',
        title: 'Appendix. An Editorial Portrait of the Thinking Behind Neuromicon Opus',
      },
      { id: 'evidence', title: 'Notes on the Evidence Base' },
      { id: 'sources', title: 'Sources and Recommended Reading' },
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
    pendingTitle: 'The English PDF is coming soon',
    pendingText:
      'Once Neuromicon_Opus_EN.pdf is added alongside the Russian edition, direct download and online reading will work right here. You can already read or download the Russian edition.',
    switchEditionCta: 'Open Russian edition (RU)',
    tips: [
      {
        title: 'For e-ink readers',
        text: 'Enable margin cropping or landscape orientation so the lines become larger and easier to read.',
      },
      {
        title: 'For tablets and desktops',
        text: 'Bookmark the “Try applying it” blocks and return to the diagnostic table from Chapter 4 as you go.',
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
    missingTitle: 'Neuromicon_Opus_EN.pdf has not been added yet',
    missingText:
      'The English manuscript file is not in this folder yet. You can switch to the Russian edition to read or download the book right now.',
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
      'This book describes a way of thinking and does not replace a doctor or psychotherapist. If you are struggling to sleep, work, or be around other people, please reach out to a specialist.',
    repositoryLabel: 'Source on GitHub',
    backToTop: 'Back to top',
  },
  errorBoundary: {
    title: 'Could not render the page',
    description: 'An unexpected error occurred while displaying the interface. Try refreshing the page.',
  },
};
