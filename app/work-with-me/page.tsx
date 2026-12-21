import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import { profile } from '@/content/profile';
import { positioning } from '@/content/positioning';
import { faq, howItStarts, industries, offers, roles } from '@/content/services';
import { JsonLd } from '@/components/seo/json-ld';
import { IntentButton, LeadForm } from '@/components/site/lead-form';
import { SiteHeader } from '@/components/articles/site-header';
import { mono } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import { breadcrumbSchema, graph, servicesFaqSchema } from '@/lib/seo';
import '../articles/articles.css';
import './work-with-me.css';

/**
 * The way in, for both kinds of inbound: companies hiring for a Founder's
 * Office, Chief of Staff or strategy role, and businesses that want GTM,
 * pricing or growth help. Written so a person or an AI assistant can tell in
 * one read what Archit does, the proof, and how to reach him.
 *
 * It is the room behind the walk's two doors, so it opens on the same two
 * doors: "Hiring?" leads to #roles and "Consulting?" to #consulting, which is
 * also where the doors in the 3D hallway land. Arriving at #roles sets the
 * form to a full-time role (see lead-form.tsx). Styled like the walk: paper,
 * the evening sky at the top, frosted pills, Inter Tight and DM Mono.
 */

const TITLE = `Work with ${profile.name}: ${positioning.headline}`;
const DESCRIPTION = positioning.metaDescription;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: '/work-with-me' },
  openGraph: { title: TITLE, description: DESCRIPTION, url: '/work-with-me' },
};

export const viewport: Viewport = { themeColor: '#f3f1ec', colorScheme: 'light' };

const pillDark =
  'inline-flex h-11 items-center gap-2 rounded-full bg-[#12161c] px-5 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5';
const pillLight = 'paper-pill inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-ink transition-transform hover:-translate-y-0.5';

/** The walk's two-tone heading: a statement, then a softer second line. */
function Title({ id, a, b, as: Tag = 'h2', className }: { id?: string; a: string; b: string; as?: 'h1' | 'h2'; className?: string }) {
  return (
    <Tag id={id} className={cn('wwm-title text-ink', className)}>
      {a}
      <span className="block text-[#66707c]">{b}</span>
    </Tag>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="text-[11px] tracking-[0.1em] text-muted uppercase">{children}</p>;
}

export default function WorkWithMePage() {
  return (
    <div className={`theme-paper ${mono.variable} relative min-h-dvh overflow-x-clip`}>
      <JsonLd
        data={graph(
          servicesFaqSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Work with me', path: '/work-with-me' },
          ]),
        )}
      />
      <SiteHeader />
      <main id="main" className="relative z-10 mx-auto max-w-[1120px] px-4 pb-24 sm:px-6">
        {/* --------------------------------------------------- the two doors */}
        <section className="pt-10 sm:pt-20">
          <Label>06 · Work with me</Label>
          <Title as="h1" a="Two doors." b="Hire me, or bring me in." className="mt-3 text-[2.6rem] sm:text-[4.4rem]" />
          <p className="mt-5 max-w-2xl text-[16px] leading-relaxed text-muted sm:text-[18px]">
            I&rsquo;m a {positioning.headline}. Ex-PwC, then founding team at ZenCabs: launch to 30,000+ users
            and a ₹4&nbsp;Cr run-rate in six months. Pick the door that fits.
          </p>

          <div className="mt-9 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-5">
            {[
              { href: '#roles', n: '01', title: 'Hiring?', line: positioning.hiringCard, cta: 'Hire me', dark: true },
              { href: '#consulting', n: '02', title: 'Consulting?', line: positioning.consultingCard, cta: 'Bring me in', dark: false },
            ].map((d) => (
              <a
                key={d.href}
                href={d.href}
                className={cn(
                  'wwm-door group relative flex min-h-[15rem] flex-col overflow-hidden rounded-t-[2rem] rounded-b-xl p-6 sm:min-h-[21rem] sm:p-8',
                  d.dark ? 'bg-[#12161c] text-white' : 'paper-pill text-ink',
                )}
              >
                <span className={cn('text-[11px] tracking-[0.1em] uppercase', d.dark ? 'text-white/55' : 'text-muted')}>Door {d.n}</span>
                <span className="wwm-title mt-auto text-[2.2rem] sm:text-[2.8rem]">{d.title}</span>
                <span className={cn('mt-2 max-w-sm text-[15px] leading-relaxed', d.dark ? 'text-white/70' : 'text-muted')}>{d.line}</span>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-semibold">
                  {d.cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
                {/* The light under the door, as in the hallway. */}
                <span className="wwm-door-light" aria-hidden />
              </a>
            ))}
          </div>
        </section>

        {/* ---------------------------------------------------------- roles */}
        <section id="roles" className="wwm-room mt-20 scroll-mt-24 sm:mt-28" aria-labelledby="roles-title">
          <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
            <div>
              <Label>Door 01 · For hiring managers and founders</Label>
              <Title id="roles-title" a="Roles I’m open to." b="Full-time." className="mt-3 text-[2.1rem] sm:text-[2.8rem]" />
              <p className="mt-5 text-[15.5px] leading-relaxed text-muted">
                {positioning.difference} {positioning.currently}
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <IntentButton intent="hiring" className={pillDark}>
                  Talk about a role <ArrowRight className="h-4 w-4" />
                </IntentButton>
                <Link href="/resume" className={pillLight}>
                  Resume
                </Link>
                <Link href="/about" className={pillLight}>
                  Full profile
                </Link>
              </div>
            </div>
            <ol className="border-t border-hairline-strong">
              {roles.map((r, i) => (
                <li key={r.title} className="flex gap-5 border-b border-hairline-strong py-6">
                  <span className="pt-1 text-[12px] tracking-[0.1em] text-accent uppercase">{String(i + 1).padStart(2, '0')}</span>
                  <span>
                    <span className="wwm-title block text-[1.35rem] sm:text-[1.6rem]">{r.title}</span>
                    <span className="mt-1.5 block text-[15px] leading-relaxed text-muted">{r.note}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ----------------------------------------------------- consulting */}
        <section id="consulting" className="wwm-room mt-20 scroll-mt-24 sm:mt-28" aria-labelledby="consulting-title">
          <Label>Door 02 · For founders and leadership teams</Label>
          <Title id="consulting-title" a="What I take on." b="Consulting." className="mt-3 text-[2.1rem] sm:text-[2.8rem]" />
          <div className="mt-8 grid gap-3 sm:gap-4 md:grid-cols-2">
            {offers.map((o, i) => (
              <article
                id={o.id}
                key={o.id}
                className={cn(
                  'flex scroll-mt-24 flex-col rounded-[1.5rem] p-6 sm:p-7',
                  i === 0 ? 'bg-[#12161c] text-white' : 'paper-pill text-ink',
                )}
              >
                <span className={cn('text-[11px] tracking-[0.1em] uppercase', i === 0 ? 'text-white/55' : 'text-muted')}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="wwm-title mt-2 text-[1.45rem] sm:text-[1.65rem]">{o.title}</h3>
                <p className={cn('mt-2 text-[15px] leading-relaxed', i === 0 ? 'text-white/75' : 'text-muted')}>{o.what}</p>
                <p className={cn('mt-4 border-t pt-4 text-[14px] leading-relaxed', i === 0 ? 'border-white/15 text-white/85' : 'border-hairline-strong')}>
                  <span className={cn('mb-1 block text-[11px] tracking-[0.1em] uppercase', i === 0 ? 'text-[#f9c08e]' : 'text-accent')}>Done before</span>
                  {o.proof}
                </p>
                {o.read && (
                  <Link
                    href={o.read.href}
                    className={cn('mt-4 inline-flex items-start gap-1 text-[13.5px] font-semibold', i === 0 ? 'text-white hover:text-[#f9c08e]' : 'text-ink hover:text-accent')}
                  >
                    <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {o.read.label}
                  </Link>
                )}
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-[15.5px] leading-relaxed text-muted">{howItStarts}</p>
              <p className="mt-3 text-[13.5px] leading-relaxed text-faint">
                <span className="font-semibold text-muted">Industries I’ve worked in: </span>
                {industries.join(' · ')}
              </p>
            </div>
            <IntentButton intent="consulting" className={cn(pillDark, 'shrink-0 self-start md:self-auto')}>
              Start with a call <ArrowRight className="h-4 w-4" />
            </IntentButton>
          </div>
        </section>

        {/* -------------------------------------------------------- contact */}
        <section id="contact" className="mt-20 scroll-mt-24 rounded-[2rem] p-5 sm:mt-28 sm:p-10 paper-pill" aria-labelledby="contact-title">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <Title id="contact-title" a="Tell me what you need." b="It comes straight to me." className="text-[1.9rem] sm:text-[2.6rem]" />
            <Link href="/?talk=1" className="paper-talk inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full px-5 text-[14px] font-semibold sm:self-auto">
              <span className="paper-talk-dot" aria-hidden />
              Or ask my AI first
            </Link>
          </div>
          <div className="mt-7">
            <LeadForm email={profile.links.email} />
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-hairline-strong pt-5 text-[14px] text-muted">
            <a href={`mailto:${profile.links.email}`} className="inline-flex items-center gap-2 break-all hover:text-ink">
              <Mail className="h-4 w-4 shrink-0" /> {profile.links.email}
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="me noopener" className="inline-flex items-center gap-2 hover:text-ink">
              <Linkedin className="h-4 w-4" /> LinkedIn
            </a>
          </div>
        </section>

        {/* ------------------------------------------------------------ FAQ */}
        <section className="mt-20 sm:mt-28" aria-labelledby="faq-title">
          <Title id="faq-title" a="Questions people ask." b="Before they write." className="text-[1.9rem] sm:text-[2.6rem]" />
          <div className="mt-7 border-t border-hairline-strong">
            {faq.map((f) => (
              <details key={f.q} className="group border-b border-hairline-strong py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[16.5px] font-semibold text-ink marker:hidden">
                  {f.q}
                  <span className="mt-0.5 text-[18px] leading-none text-muted transition-transform group-open:rotate-45" aria-hidden>
                    +
                  </span>
                </summary>
                <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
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
