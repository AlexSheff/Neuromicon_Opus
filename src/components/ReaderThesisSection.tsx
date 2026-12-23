import type { Translations } from '../i18n/types';

interface ReaderThesisSectionProps {
  t: Translations;
}

export function ReaderThesisSection({ t }: ReaderThesisSectionProps) {
  return (
    <section
      id="reader"
      className="border-t border-[#26262A] bg-[#1D1D20] px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-5xl">
        <div className="max-w-2xl">
          <p className="text-xs tracking-[0.1em] text-[#D4B06A]">{t.reader.kicker}</p>
          <h2 className="mt-3 font-serif text-[clamp(1.75rem,3vw,2.35rem)] font-normal leading-[1.22] text-[#ECE7DD]">
            {t.reader.heading}
          </h2>
          <p className="mt-4 text-base leading-[1.72] text-[#B5AEA2]">{t.reader.intro}</p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {t.reader.steps.map((item) => (
            <article key={item.step} className="rounded-xl bg-[#242428] p-7">
              <span className="font-mono text-xs text-[#D4B06A] tabular-nums">
                {t.reader.stepPrefix} {item.step}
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
              {t.reader.tryHeading}
            </h3>
            <p className="mt-3 text-sm leading-[1.72] text-[#B5AEA2]">{t.reader.tryText}</p>
          </div>

          <div>
            <h3 className="font-serif text-xl font-normal text-[#ECE7DD]">
              {t.reader.metaphorHeading}
            </h3>
            <ol className="mt-3 space-y-2 text-sm leading-[1.65] text-[#B5AEA2]">
              {t.reader.metaphorQuestions.map((question, idx) => (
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
