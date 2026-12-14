import type { Viewport } from 'next';
import Link from 'next/link';
import { mono, serif } from '@/lib/fonts';
import { SiteHeader } from '@/components/articles/site-header';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { ArticleMotion } from '@/components/motion/article-motion';
import { profile } from '@/content/profile';
import './articles.css';

// The reading serif (lib/fonts.ts) is used on these pages only.

/** The reading pages are light, so the browser chrome should be too. */
export const viewport: Viewport = {
  themeColor: '#f3f1ec',
  colorScheme: 'light',
};

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`theme-paper ${serif.variable} ${mono.variable} relative min-h-dvh overflow-x-clip`}>
      <SmoothScroll />
      <ArticleMotion />
      <SiteHeader />
      <main id="main" className="relative z-10">
        {children}
      </main>
      <footer className="relative z-10 mt-24 border-t border-hairline">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-[13px] text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
            <a href="/articles/rss.xml" className="hover:text-ink">
              RSS
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
