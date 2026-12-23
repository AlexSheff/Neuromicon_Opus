/**
 * Verbatim table of contents from NEUROMICON OPUS (RU, v2.2, pages 2–3).
 * Page numbers verified directly against the attached 135-page manuscript PDF.
 */

export interface ChapterItem {
  number: number;
  title: string;
  page: number;
}

export interface BookPart {
  id: string;
  roman: string;
  label: string;
  title: string;
  epigraph: string;
  rangeLabel: string;
  startPage: number;
  chapters: ChapterItem[];
}

export interface BackMatterItem {
  id: string;
  title: string;
  page: number;
}

export const BOOK_PARTS: BookPart[] = [
  {
    id: 'part-1',
    roman: 'I',
    label: 'Часть I',
    title: 'Понимание себя и своей жизни',
    epigraph: 'Прежде чем менять обстоятельства, нужно понять, что на самом деле происходит.',
    rangeLabel: 'главы 1–4',
    startPage: 5,
    chapters: [
      { number: 1, title: 'Вы — больше, чем ваше представление о себе', page: 5 },
      { number: 2, title: 'Почему проблемы возвращаются?', page: 11 },
      { number: 3, title: 'Как мы обманываем самих себя', page: 17 },
      { number: 4, title: 'Между тем, где вы находитесь, и тем, куда хотите попасть', page: 24 },
    ],
  },
  {
    id: 'part-2',
    roman: 'II',
    label: 'Часть II',
    title: 'Семь областей, в которых мы строим свою жизнь',
    epigraph:
      'Понимание себя приобретает практический смысл, когда помогает справляться с реальными жизненными задачами.',
    rangeLabel: 'главы 5–11',
    startPage: 36,
    chapters: [
      { number: 5, title: 'Уверенность в себе: перестать быть собственным противником', page: 36 },
      { number: 6, title: 'Работа и жизнь: как перестать разрываться между обязанностями', page: 41 },
      { number: 7, title: 'Карьера: как не остаться в профессии, которая больше вам не подходит', page: 46 },
      { number: 8, title: 'Бизнес и лидерство: видеть систему, а не только задачи', page: 51 },
      { number: 9, title: 'Отношения: понять другого, не потеряв себя', page: 56 },
      { number: 10, title: 'Смысл и личное развитие: понять, ради чего вы живёте', page: 62 },
      { number: 11, title: 'Стресс и устойчивость: когда ресурсов становится недостаточно', page: 67 },
    ],
  },
  {
    id: 'part-3',
    roman: 'III',
    label: 'Часть III',
    title: 'Искусство видеть то, чего не замечают другие',
    epigraph: 'Новые решения часто появляются не потому, что есть больше информации, а потому, что её видят иначе.',
    rangeLabel: 'главы 12–16',
    startPage: 73,
    chapters: [
      { number: 12, title: 'Информация вокруг нас: научитесь задавать правильные вопросы', page: 73 },
      { number: 13, title: 'Закономерности: почему случайности не всегда случайны', page: 78 },
      { number: 14, title: 'Неожиданные связи: чему одна область жизни может научить другую', page: 82 },
      { number: 15, title: 'За пределами очевидного: как увидеть всю картину', page: 87 },
      { number: 16, title: 'Из понимания рождаются возможности', page: 91 },
    ],
  },
  {
    id: 'part-4',
    roman: 'IV',
    label: 'Часть IV',
    title: 'От идеи к реальным изменениям',
    epigraph:
      'Понимание само по себе не меняет жизнь. Изменения происходят тогда, когда понимание превращается в действия.',
    rangeLabel: 'главы 17–19',
    startPage: 96,
    chapters: [
      { number: 17, title: 'План, который учитывает реальность', page: 96 },
      { number: 18, title: 'Маленькие изменения, которые действительно работают', page: 100 },
      { number: 19, title: 'Как понять, что вы движетесь в правильном направлении', page: 106 },
    ],
  },
  {
    id: 'part-5',
    roman: 'V',
    label: 'Часть V',
    title: 'За пределами индивидуальных возможностей',
    epigraph: 'Человеческое мышление не развивается в изоляции. Новые инструменты и другие люди расширяют возможности каждого из нас.',
    rangeLabel: 'главы 20–21',
    startPage: 112,
    chapters: [
      { number: 20, title: 'Искусственный интеллект: новый инструмент человеческого мышления', page: 112 },
      { number: 21, title: 'Коллективный интеллект: когда возможности множества становятся возможностями каждого', page: 118 },
    ],
  },
];

export const BACK_MATTER: BackMatterItem[] = [
  { id: 'conclusion', title: 'Вместо заключения', page: 124 },
  {
    id: 'appendix',
    title: 'Приложение. Редакторский портрет мышления, на котором держится Neuromicon Opus',
    page: 126,
  },
  { id: 'evidence', title: 'Примечания о доказательной базе', page: 131 },
  { id: 'sources', title: 'Источники и рекомендуемое чтение', page: 135 },
];

export function formatTocAsPlainText(): string {
  const lines: string[] = [
    'NEUROMICON OPUS',
    'Искусство понимать себя и менять свою жизнь',
    'Рабочая рукопись · русская редакция · Версия 2.2 · Части I–V (главы 1–21) и Приложение',
    '',
    'СОДЕРЖАНИЕ',
    '',
  ];

  for (const part of BOOK_PARTS) {
    lines.push(`${part.label.toUpperCase()}. ${part.title.toUpperCase()} (стр. ${part.startPage})`);
    for (const ch of part.chapters) {
      lines.push(`  — Глава ${ch.number}. ${ch.title} (стр. ${ch.page})`);
    }
    lines.push('');
  }

  for (const item of BACK_MATTER) {
    lines.push(`• ${item.title} (стр. ${item.page})`);
  }

  return lines.join('\n');
}
