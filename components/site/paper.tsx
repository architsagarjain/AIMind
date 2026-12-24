import Link from 'next/link';
import { SiteHeader } from '@/components/articles/site-header';
import { profile } from '@/content/profile';
import { mono } from '@/lib/fonts';
import { cn } from '@/lib/utils';
import '@/app/articles/articles.css';
import '@/app/work-with-me/work-with-me.css';

/**
 * The plain pages' shared pieces, in the walk's look: paper with the evening
 * sky fading in at the top, frosted pills, two-tone headings, mono labels.
 */

export const pillDark =
  'inline-flex h-11 items-center gap-2 rounded-full bg-[#12161c] px-5 text-[14px] font-semibold text-white transition-transform hover:-translate-y-0.5';
export const pillLight =
  'paper-pill inline-flex h-11 items-center gap-2 rounded-full px-5 text-[14px] font-semibold text-ink transition-transform hover:-translate-y-0.5';

/** The walk's two-tone heading: a statement, then a softer second line. */
export function Title({
  id,
  a,
  b,
  as: Tag = 'h2',
  className,
}: {
  id?: string;
  a: string;
  b: string;
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <Tag id={id} className={cn('wwm-title text-[2.1rem] text-ink sm:text-[3rem]', className)}>
      {a}
      <span className="block text-[#66707c]">{b}</span>
    </Tag>
  );
}

export function Label({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={cn('text-[11px] tracking-[0.1em] text-muted uppercase', className)}>{children}</p>;
}

export function SiteFooter({ className }: { className?: string }) {
  return (
    <footer className={cn('relative z-10 border-t border-hairline', className)}>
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
  );
}

/** Header, page, footer. Give the page `viewport` its own light theme colour. */
export function PaperPage({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`theme-paper ${mono.variable} relative min-h-dvh overflow-x-clip`}>
      <div className="no-print sticky top-0 z-40">
        <SiteHeader />
      </div>
      <main id="main" className={cn('relative z-10 mx-auto max-w-[1120px] px-4 pb-24 sm:px-6', className)}>
        {children}
      </main>
      <SiteFooter className="no-print" />
    </div>
  );
}
