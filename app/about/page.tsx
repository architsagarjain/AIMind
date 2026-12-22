import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import { heroStats, profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { education, experience, skills } from '@/content/resume';
import { articlesByDate, plain } from '@/content/articles';
import { articleCards } from '@/content/walk-copy';
import { positioning } from '@/content/positioning';
import { JsonLd } from '@/components/seo/json-ld';
import { SiteHeader } from '@/components/articles/site-header';
import { mono } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import { breadcrumbSchema, graph, profilePageSchema } from '@/lib/seo';
import '../articles/articles.css';
import '../work-with-me/work-with-me.css';

/**
 * The profile as one plain page, styled like the walk: paper, the evening sky
 * at the top, frosted pills, two-tone Inter Tight headings and DM Mono labels.
 *
 * Most crawlers and AI assistants never run the 3D walk, so this page carries
 * the whole profile as server-rendered text, from the same content files.
 * The walk's Work boards link to /about#<project slug>, so each case study
 * keeps its id and glows briefly when arrived at.
 */

const TITLE = `${profile.name}: ${positioning.headline}`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: positioning.summary,
  alternates: { canonical: '/about' },
  openGraph: { title: TITLE, description: positioning.summary, url: '/about', type: 'profile' },
};

export const viewport: Viewport = { themeColor: '#f3f1ec', colorScheme: 'light' };

const pillDark =
  'inline-flex h-11 items-center gap-2 rounded-full bg-[#12161c] px-5 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5';
const pillLight =
  'paper-pill inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-ink transition-transform hover:-translate-y-0.5';

/** The walk's two-tone heading: a statement, then a softer second line. */
function Title({ id, a, b, as: Tag = 'h2', className }: { id?: string; a: string; b: string; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag id={id} className={cn('wwm-title text-[2.1rem] text-ink sm:text-[3rem]', className)}>
      {a}
      <span className="block text-[#66707c]">{b}</span>
    </Tag>
  );
}

function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-[11px] tracking-[0.1em] text-muted uppercase', className)}>{children}</p>;
}

export default function AboutPage() {
  const writing = articlesByDate().slice(0, 6);
  return (
    <div className={`theme-paper ${mono.variable} relative min-h-dvh overflow-x-clip`}>
      <JsonLd data={graph(profilePageSchema(), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]))} />
      <SiteHeader />
      <main id="main" className="relative z-10 mx-auto max-w-[1120px] px-4 pb-24 sm:px-6">
        {/* ----------------------------------------------------------- hero */}
        <section className="pt-10 sm:pt-20">
          <Label>01 · About</Label>
          <Title as="h1" a={`${profile.name}.`} b="Consultant, then operator." className="mt-3 text-[2.6rem] sm:text-[4.4rem]" />
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[18px]">{profile.summary}</p>
          <p className="mt-3 text-[11px] tracking-[0.1em] text-muted uppercase">{positioning.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="/work-with-me" className={pillDark}>
              Work with me <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/resume" className={pillLight}>
              Resume
            </Link>
            <a href={profile.links.linkedin} rel="me noopener" target="_blank" className={pillLight}>
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>

          {/* The four numbers, as cards: the first dark, like the walk's boards. */}
          <dl className="mt-10 grid grid-cols-2 gap-2.5 sm:mt-14 sm:grid-cols-4 sm:gap-4">
            {heroStats.map((s, i) => (
              <div
                key={s.label}
                className={cn(
                  'flex flex-col-reverse justify-end rounded-2xl p-4 sm:rounded-3xl sm:p-6',
                  i === 0 ? 'bg-[#12161c] text-white' : 'paper-pill text-ink',
                )}
              >
                <dt className={cn('mt-2 text-[10.5px] leading-snug tracking-[0.1em] uppercase', i === 0 ? 'text-white/60' : 'text-muted')}>
                  {s.label}
                </dt>
                <dd className="wwm-title text-[1.9rem] sm:text-[2.6rem]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------------------------------------------------------- story */}
        <section className="mt-20 grid gap-8 sm:mt-28 md:grid-cols-[0.85fr_1.15fr] md:gap-14" aria-labelledby="story">
          <div className="md:sticky md:top-28 md:self-start">
            <Label>02 · My story</Label>
            <Title id="story" a="From Jammu" b="to the founding team." className="mt-3" />
          </div>
          <div className="space-y-5 text-[16px] leading-relaxed text-muted sm:text-[17px]">
            {profile.about.map((p, i) => (
              <p key={i} className={i === 0 ? 'text-ink' : undefined}>
                {p}
              </p>
            ))}
          </div>
        </section>

        {/* --------------------------------------------------- case studies */}
        <section id="case-studies" className="mt-20 scroll-mt-24 sm:mt-28" aria-labelledby="cases">
          <Label>03 · Case studies</Label>
          <Title id="cases" a="Work," b="with the numbers." className="mt-3" />
          <div className="mt-8 grid gap-3 sm:mt-10 sm:gap-5 md:grid-cols-2">
            {projects.map((p, i) => {
              const dark = i % 4 === 0 || i % 4 === 3;
              return (
                <article
                  id={p.slug}
                  key={p.slug}
                  className={cn(
                    'wwm-room flex scroll-mt-24 flex-col rounded-3xl p-6 sm:p-8',
                    dark ? 'bg-[#12161c] text-white' : 'paper-pill text-ink',
                  )}
                >
                  <Label className={dark ? 'text-white/55' : undefined}>
                    {String(i + 1).padStart(2, '0')} · {p.period}
                  </Label>
                  <h3 className="wwm-title mt-3 text-[1.6rem] sm:text-[2rem]">{p.name}</h3>
                  <p className={cn('mt-1 text-[13.5px]', dark ? 'text-white/60' : 'text-muted')}>{p.role}</p>
                  <p className={cn('mt-4 text-[15px] leading-relaxed', dark ? 'text-white/80' : 'text-muted')}>{p.summary}</p>
                  <dl className={cn('mt-6 grid grid-cols-3 gap-3 border-t pt-5', dark ? 'border-white/12' : 'border-hairline')}>
                    {p.metrics.map((m) => (
                      <div key={m.label} className="flex flex-col-reverse justify-end">
                        <dt className={cn('mt-1 text-[10px] leading-snug tracking-[0.1em] uppercase', dark ? 'text-white/55' : 'text-muted')}>
                          {m.label}
                        </dt>
                        <dd className={cn('wwm-title text-[1.35rem] sm:text-[1.6rem]', dark ? 'text-[#f9c08e]' : 'text-[#2f5bea]')}>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <ul className="mt-5 space-y-2">
                    {p.caseStudy.results.map((r, j) => (
                      <li key={j} className={cn('flex gap-2.5 text-[14px] leading-relaxed', dark ? 'text-white/75' : 'text-muted')}>
                        <span className={cn('mt-[0.6rem] h-1 w-1 shrink-0 rounded-full', dark ? 'bg-[#f9c08e]' : 'bg-[#2f5bea]')} />
                        {r}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>

        {/* ----------------------------------------------------- experience */}
        <section className="mt-20 grid gap-8 sm:mt-28 md:grid-cols-[0.85fr_1.15fr] md:gap-14" aria-labelledby="experience">
          <div className="md:sticky md:top-28 md:self-start">
            <Label>04 · Experience</Label>
            <Title id="experience" a="Where I’ve worked." b="And what moved." className="mt-3" />
          </div>
          <ol className="border-t border-hairline">
            {experience.map((e, i) => (
              <li key={`${e.org}-${e.role}`} className="grid grid-cols-[2.2rem_1fr] border-b border-hairline py-6">
                <span className="pt-1 text-[11px] text-[#2f5bea]">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="wwm-title text-[1.25rem] text-ink sm:text-[1.45rem]">
                    {e.role}, {e.org}
                  </h3>
                  <Label className="mt-1.5 normal-case tracking-normal">
                    {e.period} · {e.location}
                  </Label>
                  <ul className="mt-3 space-y-1.5">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="text-[14.5px] leading-relaxed text-muted">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------- skills and education */}
        <section className="mt-20 grid gap-3 sm:mt-28 sm:gap-5 md:grid-cols-2" aria-label="Skills and education">
          <div className="paper-pill rounded-3xl p-6 sm:p-8">
            <Label>05 · Skills</Label>
            <h2 className="wwm-title mt-3 text-[1.6rem] text-ink sm:text-[2rem]">What I bring.</h2>
            <dl className="mt-6 space-y-5">
              {skills.map((g) => (
                <div key={g.group}>
                  <dt className="text-[14.5px] font-semibold text-ink">{g.group}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span key={s} className="rounded-full bg-[#12161c0a] px-2.5 py-1 text-[12.5px] text-muted">
                        {s}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="rounded-3xl bg-[#12161c] p-6 text-white sm:p-8">
            <Label className="text-white/55">06 · Education</Label>
            <h2 className="wwm-title mt-3 text-[1.6rem] sm:text-[2rem]">Where I studied.</h2>
            <ul className="mt-6 space-y-5">
              {education.map((ed) => (
                <li key={ed.school} className="border-t border-white/12 pt-5 first:border-0 first:pt-0">
                  <p className="text-[15px] font-semibold">{ed.school}</p>
                  <p className="mt-1 text-[14px] leading-relaxed text-white/70">{ed.degree}</p>
                  <p className="mt-1 text-[11px] tracking-[0.06em] text-white/50">
                    {ed.period} · {ed.location}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* -------------------------------------------------------- writing */}
        <section className="mt-20 sm:mt-28" aria-labelledby="writing">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Label>07 · Writing</Label>
              <Title id="writing" a="How I think" b="about businesses." className="mt-3" />
            </div>
            <Link href="/articles" className={pillLight}>
              All articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <ul className="mt-8 border-t border-hairline sm:mt-10">
            {writing.map((a) => {
              const card = articleCards[a.slug];
              return (
                <li key={a.slug} className="border-b border-hairline">
                  <Link href={`/articles/${a.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[11rem_1fr_auto] sm:items-baseline sm:gap-6">
                    <span className="text-[11px] tracking-[0.1em] text-[#2f5bea] uppercase">{a.category}</span>
                    <span>
                      <span className="wwm-title block text-[1.2rem] text-ink transition-colors group-hover:text-[#2f5bea] sm:text-[1.4rem]">
                        {card?.line ?? plain(a.title)}
                      </span>
                      {card?.note && <span className="mt-1 block text-[14px] leading-relaxed text-muted">{card.note}</span>}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-faint transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2f5bea] max-sm:hidden" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* -------------------------------------------------------- closing */}
        <section className="relative mt-20 overflow-hidden rounded-3xl bg-[#12161c] p-6 text-white sm:mt-28 sm:p-12">
          <Label className="text-white/55">08 · Next</Label>
          <h2 className="wwm-title mt-3 text-[2.1rem] sm:text-[3rem]">
            Hiring, or need a hand?
            <span className="block text-white/55">Pick a door.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-[15.5px] leading-relaxed text-white/75">{positioning.closing}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link
              href="/work-with-me#roles"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[14px] font-semibold text-[#12161c] transition-transform hover:-translate-y-0.5"
            >
              Hire me <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/work-with-me#consulting"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Bring me in <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/?talk=1" className="paper-talk inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold">
              <span className="paper-talk-dot" aria-hidden /> Ask my AI first
            </Link>
          </div>
          <a
            href={`mailto:${profile.links.email}`}
            className="mt-6 inline-flex max-w-full items-center gap-2 text-[14px] break-all text-white/70 hover:text-white"
          >
            <Mail className="h-4 w-4 shrink-0" /> {profile.links.email}
          </a>
          <span className="wwm-door-light" aria-hidden />
        </section>
      </main>

      <footer className="relative z-10 border-t border-hairline">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-3 px-4 py-8 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {profile.name}
          </p>
          <div className="flex gap-5">
            <Link href="/" className="hover:text-ink">
              Walk the portfolio
            </Link>
            <Link href="/articles" className="hover:text-ink">
              Articles
            </Link>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
