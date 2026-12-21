import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { articlesByDate, plain } from '@/content/articles';
import { positioning } from '@/content/positioning';
import { heroStats, profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { experience } from '@/content/resume';
import { offers, roles } from '@/content/services';
import { STOPS, type Stop } from '@/content/walk';
import { articleCards, walkCopy } from '@/content/walk-copy';
import { cn } from '@/lib/utils';

/**
 * The words of the walk, as ordinary server-rendered HTML: one <section> per
 * stop, in reading order, with real headings and links. Search engines and AI
 * crawlers read this without running any JavaScript; the 3D world behind it
 * is decoration that follows the scroll. Each section is as tall as its
 * stretch of the route, and its panel stays in view (sticky) while you walk
 * through it.
 */

function Panel({ stop, index, children }: { stop: Stop; index: number; children: React.ReactNode }) {
  return (
    // On desktop, clicks pass through the empty page to the world behind it
    // (the boards open their pages); only the panel itself takes them.
    <section id={stop.id} aria-labelledby={`${stop.id}-title`} className="relative sm:pointer-events-none" style={{ height: `${stop.vh}svh` }}>
      <div
        className={cn(
          'walk-stick sticky top-0 flex h-svh items-end px-4 pb-6 sm:px-10 lg:px-16',
          stop.low ? 'sm:pb-14' : 'sm:items-center sm:pb-0',
          stop.panel === 'right' ? 'sm:justify-end' : 'sm:justify-start',
        )}
      >
        <div className="walk-panel w-full max-w-[30rem] sm:pointer-events-auto sm:mt-10">
          <p className="walk-mono text-[11px] tracking-[0.08em] text-[var(--walk-muted)] uppercase">
            {String(index + 1).padStart(2, '0')} · {stop.place}
          </p>
          {children}
        </div>
      </div>
    </section>
  );
}

const pill =
  'inline-flex items-center gap-1.5 rounded-full border border-[var(--walk-line-strong)] px-4 py-2 text-[13px] font-semibold text-[var(--walk-ink)] transition-colors hover:border-[var(--walk-ink)]';
const pillDark =
  'inline-flex items-center gap-1.5 rounded-full bg-[var(--walk-ink)] px-4 py-2 text-[13px] font-semibold text-[var(--walk-paper)] transition-colors hover:bg-[var(--walk-accent)]';

/** Phones: a list becomes a row of cards that swipes sideways, bleeding to the card's edges. */
const swipeRow =
  'max-sm:-mx-5 max-sm:mt-4 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:scroll-px-5 max-sm:gap-2 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';
const swipeCard = 'max-sm:h-full max-sm:rounded-2xl max-sm:bg-white/60 max-sm:p-3.5 max-sm:shadow-[inset_0_0_0_1px_rgba(18,22,28,0.07)]';

function Title({ id, a, b }: { id: string; a: string; b?: string }) {
  return (
    <h2 id={`${id}-title`} className="walk-title mt-2.5 text-[1.8rem] leading-[1.02] sm:mt-3 sm:text-[3rem]">
      {a}
      {/* The space keeps the two lines apart for crawlers and screen readers. */}
      {b && ' '}
      {b && <span className="block text-[var(--walk-soft)]">{b}</span>}
    </h2>
  );
}

/** Short lines, one thought each, set as separate lines rather than a paragraph. */
function Lines({ lines, className }: { lines: readonly string[]; className?: string }) {
  return (
    <p className={cn('text-[14px] leading-[1.5] text-[var(--walk-muted)] sm:text-[16.5px] sm:leading-[1.55]', className)}>
      {lines.map((l, i) => (
        <span key={l} className="block">
          {l}
          {i < lines.length - 1 && ' '}
        </span>
      ))}
    </p>
  );
}

const eyebrow = 'walk-mono text-[11px] tracking-[0.08em] text-[var(--walk-muted)] uppercase';

export function WalkSections() {
  const [home, proof, journey, work, writing, hire, office, enter] = STOPS as [Stop, Stop, Stop, Stop, Stop, Stop, Stop, Stop];
  const now = experience.filter((e) => /present/i.test(e.period));
  const before = experience.filter((e) => !/present/i.test(e.period));
  const articles = articlesByDate().slice(0, walkCopy.writing.count);

  return (
    <div className="relative z-10 sm:pointer-events-none">
      <Panel stop={home} index={0}>
        {/* Compact, so it sits under the giant letters rather than over them. */}
        <h1 className="walk-title mt-2.5 text-[2.05rem] leading-[1] sm:mt-3 sm:text-[3.2rem]">
          {profile.name}{' '}
          <span className="mt-1.5 block text-[1.1rem] leading-tight tracking-[-0.02em] text-[var(--walk-soft)] sm:text-[1.55rem]">
            {positioning.headline}.
          </span>
        </h1>
        <Lines lines={walkCopy.home.lines} className="mt-3 sm:mt-4" />
        <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
          <Link href="/ask" data-talk className={pillDark}>
            Talk to Archit <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/work-with-me" className={pill}>
            Work with me
          </Link>
          <span className="walk-mono ml-3 hidden text-[11px] tracking-[0.08em] text-[var(--walk-faint)] uppercase sm:inline">Scroll to walk in ↓</span>
        </div>
      </Panel>

      <Panel stop={proof} index={1}>
        <Title id="proof" a="Consulting structure." b="Operator speed." />
        {/* Phones show the numbers only; the lines stay in the page for search and screen readers. */}
        <Lines lines={walkCopy.proof.lines} className="mt-5 max-sm:sr-only" />
        <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-3.5 border-t border-[var(--walk-line)] pt-4 sm:mt-6 sm:gap-x-6 sm:gap-y-4 sm:pt-5">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dd className="walk-title text-[1.5rem] leading-none sm:text-[1.8rem]">{s.value}</dd>
              <dt className="mt-1 text-[12px] text-[var(--walk-muted)] sm:mt-1.5 sm:text-[12.5px]">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel stop={journey} index={2}>
        <Title id="journey" a="From Jammu" b="to the founding team." />
        <h3 className={cn(eyebrow, 'mt-4 sm:mt-6')}>{walkCopy.journey.now}</h3>
        <ul className="mt-2 space-y-2 sm:space-y-2.5">
          {now.map((e) => (
            <li key={e.org + e.role} className="leading-snug">
              <span className="block text-[14.5px] font-semibold text-[var(--walk-ink)] sm:text-[16px]">{e.org}</span>
              <span className="block text-[13px] text-[var(--walk-muted)] sm:text-[14px]">{e.role}</span>
            </li>
          ))}
        </ul>
        <h3 className={cn(eyebrow, 'mt-4 sm:mt-5')}>{walkCopy.journey.before}</h3>
        {/* The companies as a row of chips; the roles stay in the page for search. */}
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {before.slice(0, 5).map((e) => (
            <li
              key={e.org + e.role}
              className="rounded-full border border-[var(--walk-line-strong)] px-2.5 py-1 text-[12.5px] leading-snug text-[var(--walk-ink)] sm:px-3 sm:text-[13px]"
            >
              {e.org.replace(/ Pvt\. Ltd\.$/, '')}
              <span className="sr-only"> · {e.role}</span>
            </li>
          ))}
        </ul>
        <Link href="/about" className={cn(pill, 'mt-4 sm:mt-6')}>
          Full profile <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Panel>

      <Panel stop={work} index={3}>
        <Title id="work" a="Work," b="with the numbers." />
        {/* Desktop: a ruled list. Phones: a row of cards to swipe through. */}
        <ul className={cn('mt-6 sm:divide-y sm:divide-[var(--walk-line)] sm:border-y sm:border-[var(--walk-line)]', swipeRow)}>
          {projects.map((p) => (
            <li key={p.slug} className="max-sm:w-[64%] max-sm:shrink-0 max-sm:snap-start">
              <Link
                href={`/about#${p.slug}`}
                className={cn('group flex items-baseline justify-between gap-4 py-2.5', swipeCard, 'max-sm:flex-col-reverse max-sm:justify-end max-sm:gap-1.5')}
              >
                <span>
                  <span className="text-[15.5px] font-semibold text-[var(--walk-ink)] max-sm:text-[15px]">{p.name}</span>
                  <span className="ml-2 text-[13px] text-[var(--walk-muted)] max-sm:mt-0.5 max-sm:ml-0 max-sm:line-clamp-2 max-sm:block max-sm:text-[12.5px] max-sm:leading-snug">
                    {p.subtitle}
                  </span>
                </span>
                <span className="walk-mono shrink-0 text-[12px] text-[var(--walk-muted)] group-hover:text-[var(--walk-accent)] max-sm:text-[13px] max-sm:text-[var(--walk-accent)]">
                  {p.metrics[0]?.value}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel stop={writing} index={4}>
        <Title id="writing" a="How I think" b="about businesses." />
        {/* Each article as a sharp one-line heading and a short note (content/walk-copy.ts). */}
        <ul className={cn('mt-5 space-y-4 max-sm:space-y-0 sm:mt-6', swipeRow)}>
          {articles.map((a) => {
            const card = articleCards[a.slug];
            return (
              <li key={a.slug} className="max-sm:w-[76%] max-sm:shrink-0 max-sm:snap-start">
                <Link href={`/articles/${a.slug}`} className={cn('group block', swipeCard)}>
                  <span className="block text-[15px] leading-snug font-semibold text-[var(--walk-ink)] group-hover:text-[var(--walk-accent)] sm:truncate sm:text-[16.5px]">
                    {card?.line ?? plain(a.title)}
                  </span>
                  <span className="mt-1 line-clamp-2 block text-[13px] leading-snug text-[var(--walk-muted)] max-sm:line-clamp-3 sm:text-[14px]">
                    {card?.note ?? a.excerpt}
                  </span>
                  <span className="mt-2 hidden text-[12.5px] font-semibold text-[var(--walk-accent)] max-sm:inline-flex max-sm:items-center max-sm:gap-1">
                    Read <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <Link href="/articles" className={cn(pill, 'mt-4 sm:mt-6')}>
          All articles <ArrowRight className="h-4 w-4" />
        </Link>
      </Panel>

      <Panel stop={hire} index={5}>
        <Title id="hire" a="Two doors." b="Hire me, or bring me in." />
        {/* The two doors in the hallway, as two links: each opens its part of /work-with-me. */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-6 sm:gap-3">
          {[
            { href: '/work-with-me#roles', head: walkCopy.hire.fullTime, cta: 'Hire me', items: roles.map((r) => r.label), dark: true },
            { href: '/work-with-me#consulting', head: walkCopy.hire.consulting, cta: 'Bring me in', items: offers.map((o) => o.label), dark: false },
          ].map((d) => (
            <Link
              key={d.href}
              href={d.href}
              className={cn(
                'walk-door group pointer-events-auto flex flex-col rounded-2xl p-3.5 transition-transform hover:-translate-y-0.5 sm:p-4',
                d.dark ? 'bg-[var(--walk-ink)] text-white' : 'walk-glass text-[var(--walk-ink)]',
              )}
            >
              <h3 className="text-[14px] font-semibold sm:text-[15.5px]">{d.head}</h3>
              <ul className={cn('mt-1.5 flex-1 space-y-1 text-[12px] leading-snug sm:mt-2 sm:text-[13.5px]', d.dark ? 'text-white/70' : 'text-[var(--walk-muted)]')}>
                {d.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold sm:text-[13.5px]">
                {d.cta} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
          <a href={`mailto:${profile.links.email}`} className={pill}>
            Email me
          </a>
        </div>
      </Panel>

      <Panel stop={office} index={6}>
        <Title id="office" a="My desk." b="Ask my AI anything." />
        <p className="mt-3 text-[15px] leading-relaxed text-[var(--walk-muted)] sm:mt-5 sm:text-[17px]">{walkCopy.office.line}</p>
        <div className="mt-4 flex flex-wrap gap-2 sm:mt-6">
          <Link href="/ask" data-talk className={pillDark}>
            Talk to Archit <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Panel>

      {/* The dive: keep scrolling at the desk and the camera enters the laptop. */}
      <section id={enter.id} aria-labelledby="enter-title" className="relative" style={{ height: `${enter.vh}svh` }}>
        <div className="sticky top-0 flex h-svh items-end justify-center pb-10">
          <h2 id="enter-title" className="sr-only">
            Enter ARCHIT.OS
          </h2>
          <p className="sr-only">
            The walk ends inside the laptop: ARCHIT.OS, a desktop with my projects, resume and writing, and an AI that
            answers as me.
          </p>
          <p aria-hidden className="walk-mono text-[11px] tracking-[0.1em] text-[var(--walk-faint)] uppercase">
            Entering ARCHIT.OS
          </p>
        </div>
      </section>
    </div>
  );
}
