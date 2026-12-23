const MECHANIC_STEPS = [
  {
    step: '1',
    title: 'Образ',
    text: 'Знакомая картина, которую легко представить: канатоходец, река, гора. Помогает быстро увидеть идею.',
  },
  {
    step: '2',
    title: 'Механика',
    text: 'Как это устроено на самом деле и что говорит о проблеме. Образ без механики остаётся украшением.',
  },
  {
    step: '3',
    title: 'Действие',
    text: 'Самый маленький шаг для проверки на практике. Механика без действия остаётся лекцией.',
  },
];

const METAPHOR_QUESTIONS = [
  'Что именно переносится из знакомой ситуации в новую?',
  'Какой механизм проясняет этот образ?',
  'Где сходство заканчивается?',
  'Можно ли проверить вывод без образа?',
];

export function ReaderThesisSection() {
  return (
    <section
      id="reader"
      className="border-t border-[#26262A] bg-[#1D1D20] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.1em] text-[#D4B06A]">К читателю</p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-normal leading-[1.22] text-[#ECE7DD]">
            Проблемы возвращаются, когда мы решаем не ту задачу
          </h2>
          <p className="mt-4 text-base leading-[1.72] text-[#B5AEA2]">
            Здесь нет универсальных рецептов. Любой тезис предлагается принять как гипотезу:
            проверить на собственной жизни и оставить только то, что сработало.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {MECHANIC_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-xl bg-[#242428] p-7"
            >
              <span className="font-mono text-xs text-[#D4B06A] tabular-nums">
                Шаг {item.step}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-[#ECE7DD]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.68] text-[#B5AEA2]">{item.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-10 border-t border-[#2A2A2E] pt-12 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="font-serif text-xl font-normal text-[#ECE7DD]">
              Блок «Попробуйте применить»
            </h3>
            <p className="mt-3 text-sm leading-[1.72] text-[#B5AEA2]">
              В конце каждой главы есть короткая практика: действие на 5–10 минут, необязательное
              продолжение «на потом» и понятный критерий — не «я это сделал», а конкретный факт,
              уточнённая формулировка или изменённое решение.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-normal text-[#ECE7DD]">
              Четыре вопроса для проверки метафор
            </h3>
            <ol className="mt-3 space-y-2 text-sm leading-[1.65] text-[#B5AEA2]">
              {METAPHOR_QUESTIONS.map((question, idx) => (
                <li key={question} className="flex gap-2.5">
                  <span className="font-mono text-xs leading-[1.85] text-[#D4B06A] tabular-nums">
                    {idx + 1}.
                  </span>
                  <span>{question}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
