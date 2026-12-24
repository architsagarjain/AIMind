import { articleFaq, articles, getAnswer, plain } from '@/content/articles';
import type { Article } from '@/types';

/**
 * The bar every article has to clear to be found: by search engines, and by
 * AI assistants looking for something to quote. The article page runs this
 * while building, so a piece that misses the bar stops the deploy with a list
 * of what to fix, and the live site stays as it was.
 *
 * docs/writing-articles.md explains each rule.
 */
const words = (t: string) => t.trim().split(/\s+/).length;
const numbers = (t: string) => t.match(/\d[\d,.]*\d|\d/g) ?? [];

function problems(a: Article): string[] {
  const out: string[] = [];
  const need = (ok: boolean, message: string) => {
    if (!ok) out.push(message);
  };

  const title = a.seoTitle ?? a.title;
  need(title.length <= 60, `search title is ${title.length} characters (60 at most): set seoTitle`);
  need(
    a.description.length >= 110 && a.description.length <= 160,
    `description is ${a.description.length} characters (110 to 160)`,
  );
  need(a.keywords.length >= 4, 'fewer than 4 keywords');
  need(a.blocks.filter((b) => b.type === 'h2').length >= 3, 'fewer than 3 section headings');

  const body = JSON.stringify([a.blocks, a.faq ?? []]);
  need(/\]\(\/articles\//.test(body), 'no link to another article');

  const answer = getAnswer(a.slug);
  if (!answer) {
    out.push('no short answer: add one in content/articles/answers.ts');
  } else {
    const n = words(answer.answer);
    need(n >= 35 && n <= 70, `short answer is ${n} words (35 to 70)`);
    need(answer.question.endsWith('?'), 'short answer needs a question');
    need(answer.points.length === 3, 'short answer needs exactly 3 points');
    // A figure in the summary that the article never states is a mistake.
    const text = plain(JSON.stringify([a.title, a.excerpt, a.blocks, a.faq ?? []]));
    const stray = numbers([answer.answer, ...answer.points].join(' ')).filter((x) => !text.includes(x));
    need(stray.length === 0, `short answer uses figures the article does not: ${stray.join(', ')}`);
  }

  const faq = articleFaq(a);
  need(faq.length >= 3, `${faq.length} FAQs besides the short answer (3 at least)`);
  need(new Set(faq.map((f) => f.q)).size === faq.length, 'the same FAQ appears twice');
  return out;
}

export function assertArticleStandards(): void {
  const failing = articles.map((a) => ({ slug: a.slug, list: problems(a) })).filter((x) => x.list.length > 0);
  if (failing.length === 0) return;
  throw new Error(
    `Articles not ready to publish (see docs/writing-articles.md):\n${failing
      .map((f) => `  ${f.slug}\n${f.list.map((p) => `    - ${p}`).join('\n')}`)
      .join('\n')}`,
  );
}
