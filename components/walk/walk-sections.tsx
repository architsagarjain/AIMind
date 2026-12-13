import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { articlesByDate, plain } from '@/content/articles';
import { positioning } from '@/content/positioning';
import { heroStats, profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { experience } from '@/content/resume';
import { offers, roles } from '@/content/services';
import { STOPS, type Stop } from '@/content/walk';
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
          'sticky top-0 flex h-svh items-end px-4 pb-6 sm:px-10 lg:px-16',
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

function Title({ id, a, b }: { id: string; a: string; b?: string }) {
  return (
    <h2 id={`${id}-title`} className="walk-title mt-3 text-[2.1rem] leading-[1.02] sm:text-[3rem]">
      {a}
      {/* The space keeps the two lines apart for crawlers and screen readers. */}
      {b && ' '}
      {b && <span className="block text-[var(--walk-faint)]">{b}</span>}
    </h2>
  );
}

export function WalkSections() {
  const [home, proof, journey, work, writing, hire, office, enter] = STOPS as [Stop, Stop, Stop, Stop, Stop, Stop, Stop, Stop];
  const now = experience.filter((e) => /present/i.test(e.period));
  const before = experience.filter((e) => !/present/i.test(e.period));
  const articles = articlesByDate().slice(0, 6);

  return (
    <div className="relative z-10 sm:pointer-events-none">
      <Panel stop={home} index={0}>
        {/* Compact, so it sits under the giant letters rather than over them. */}
        <h1 className="walk-title mt-3 text-[2.4rem] leading-[1] sm:text-[3.2rem]">
          {profile.name}{' '}
          <span className="mt-1.5 block text-[1.2rem] leading-tight tracking-[-0.02em] text-[var(--walk-faint)] sm:text-[1.55rem]">
            {positioning.headline}.
          </span>
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--walk-muted)] sm:text-[16px]">{profile.summary}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Link href="/ask" className={pillDark}>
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
        <p className="mt-5 text-[15.5px] leading-relaxed text-[var(--walk-muted)] sm:text-[17px]">{positioning.difference}</p>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[var(--walk-line)] pt-5">
          {heroStats.map((s) => (
            <div key={s.label}>
              <dd className="walk-title text-[1.8rem] leading-none">{s.value}</dd>
              <dt className="mt-1.5 text-[12.5px] text-[var(--walk-muted)]">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Panel>

      <Panel stop={journey} index={2}>
        <Title id="journey" a="From Jammu" b="to the founding team." />
        <h3 className="walk-mono mt-6 text-[11px] tracking-[0.08em] text-[var(--walk-muted)] uppercase">Now</h3>
        <ul className="mt-2 space-y-2.5">
          {now.map((e) => (
            <li key={e.org + e.role} className="text-[15px] leading-snug">
              <span className="font-semibold text-[var(--walk-ink)]">{e.org}</span>
              <span className="text-[var(--walk-muted)]"> · {e.role}</span>
            </li>
          ))}
        </ul>
        <h3 className="walk-mono mt-5 text-[11px] tracking-[0.08em] text-[var(--walk-muted)] uppercase">Before</h3>
        <ul className="mt-2 space-y-1.5">
          {before.slice(0, 5).map((e) => (
            <li key={e.org + e.role} className="text-[14.5px] leading-snug text-[var(--walk-muted)]">
              <span className="font-semibold text-[var(--walk-ink)]">{e.org}</span> · {e.role}
            </li>
          ))}
        </ul>
        <Link href="/about" className={cn(pill, 'mt-6')}>
          Full profile <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Panel>

      <Panel stop={work} index={3}>
        <Title id="work" a="Work," b="with the numbers." />
        <ul className="mt-6 divide-y divide-[var(--walk-line)] border-y border-[var(--walk-line)]">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link href={`/about#${p.slug}`} className="group flex items-baseline justify-between gap-4 py-2.5">
                <span>
                  <span className="text-[15.5px] font-semibold text-[var(--walk-ink)]">{p.name}</span>
                  <span className="ml-2 text-[13px] text-[var(--walk-muted)]">{p.subtitle}</span>
                </span>
                <span className="walk-mono shrink-0 text-[12px] text-[var(--walk-muted)] group-hover:text-[var(--walk-accent)]">
                  {p.metrics[0]?.value}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Panel>

      <Panel stop={writing} index={4}>
        <Title id="writing" a="How I think" b="about businesses." />
        <ul className="mt-6 space-y-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link href={`/articles/${a.slug}`} className="group block">
                <span className="walk-mono text-[10.5px] tracking-[0.08em] text-[var(--walk-faint)] uppercase">{a.category}</span>
                <span className="block text-[15px] leading-snug font-semibold text-[var(--walk-ink)] group-hover:text-[var(--walk-accent)]">
                  {plain(a.title)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/articles" className={cn(pill, 'mt-6')}>
          All articles <ArrowRight className="h-4 w-4" />
        </Link>
      </Panel>

      <Panel stop={hire} index={5}>
        <Title id="hire" a="Two doors." b="Hire me, or bring me in." />
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div>
            <h3 className="text-[15px] font-semibold text-[var(--walk-ink)]">Full-time</h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--walk-muted)]">{roles.map((r) => r.title).join(' · ')}</p>
          </div>
          <div>
            <h3 className="text-[15px] font-semibold text-[var(--walk-ink)]">Consulting</h3>
            <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--walk-muted)]">{offers.map((o) => o.title).join(' · ')}</p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/work-with-me" className={pillDark}>
            Work with me <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={`mailto:${profile.links.email}`} className={pill}>
            Email
          </a>
        </div>
      </Panel>

      <Panel stop={office} index={6}>
        <Title id="office" a="My desk." b="Ask my AI anything." />
        <p className="mt-5 text-[15.5px] leading-relaxed text-[var(--walk-muted)] sm:text-[17px]">{profile.altTagline}</p>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/ask" className={pillDark}>
            Talk to Archit <ArrowRight className="h-4 w-4" />
          </Link>
          {/* The original night-office site, kept at its own link. */}
          <Link href="/classic" className={pill}>
            Original site <ArrowUpRight className="h-4 w-4" />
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
