import type { ArticleAnswer } from '@/types';

/**
 * The question the article answers, answered first. Readers in a hurry get
 * what they came for; search results and AI assistants get a passage that
 * makes sense quoted on its own.
 */
export function ShortAnswer({ answer }: { answer: ArticleAnswer }) {
  return (
    <section
      id="short-answer"
      aria-labelledby="short-answer-q"
      className="short-answer relative mb-12 scroll-mt-24 overflow-hidden rounded-3xl bg-[#12161c] px-5 py-6 text-white sm:px-8 sm:py-8"
    >
      <p className="text-[11px] tracking-[0.09em] text-[#f9c08e] uppercase">The short answer</p>
      <h2
        id="short-answer-q"
        className="mt-3 font-display text-[1.35rem] leading-snug font-semibold text-balance sm:text-[1.6rem]"
      >
        {answer.question}
      </h2>
      <p className="mt-3 text-[16px] leading-relaxed text-white/85 sm:text-[17px]">{answer.answer}</p>
      <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-[14.5px] leading-relaxed text-white/75">
        {answer.points.map((p) => (
          <li key={p} className="flex gap-3">
            <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#f9c08e]" />
            <span>{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
