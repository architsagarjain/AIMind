import Link from 'next/link';

const LINKS = [
  { href: '/', label: 'Walk' },
  { href: '/about', label: 'About' },
  { href: '/articles', label: 'Articles' },
  { href: '/work-with-me', label: 'Work with me' },
  { href: '/resume', label: 'Resume' },
];

/**
 * Header for the reading pages, in the walk's style: floating frosted pills
 * over the page, and the same sunset "Talk to Archit AI" button, which opens
 * ARCHIT.OS on the chat (via the home page). Plain links, so every page is
 * reachable without JavaScript.
 */
export function SiteHeader() {
  return (
    <header className="paper-header sticky top-0 z-40 px-3 pt-3 pb-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex max-w-[1180px] items-center justify-between gap-2">
        <Link href="/" className="paper-pill flex h-10 shrink-0 items-center gap-2.5 rounded-full pr-4 pl-2.5 text-[14px] font-semibold text-ink">
          <span className="paper-mark" aria-hidden />
          <span className="max-sm:hidden">Archit Sagar Jain</span>
          <span className="sm:hidden">Archit</span>
        </Link>
        <nav aria-label="Primary" className="paper-pill hidden h-10 items-center gap-0.5 rounded-full px-1.5 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap text-muted transition-colors hover:bg-[#12161c0d] hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/articles" className="paper-pill flex h-10 items-center rounded-full px-4 text-[13px] font-medium text-ink md:hidden">
            Articles
          </Link>
          <Link href="/?talk=1" className="paper-talk flex h-10 items-center gap-2 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap">
            <span className="paper-talk-dot" aria-hidden />
            <span className="sm:hidden">Talk to AI</span>
            <span className="max-sm:hidden">Talk to Archit AI</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
