import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Label, PaperPage, Title, pillDark, pillLight } from '@/components/site/paper';

export const metadata: Metadata = { title: 'Page not found' };
export const viewport: Viewport = { themeColor: '#f3f1ec', colorScheme: 'light' };

/** A wrong turn in the hallway: say so, and offer the doors that do open. */
export default function NotFound() {
  return (
    <PaperPage>
      <section className="flex min-h-[64vh] flex-col justify-center py-16">
        <Label>404 · Page not found</Label>
        <Title as="h1" a="This door" b="goes nowhere." className="mt-3 text-[2.9rem] sm:text-[5rem]" />
        <p className="mt-5 max-w-md text-[16px] leading-relaxed text-muted sm:text-[18px]">
          The page has moved, or it never existed. These doors open.
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Link href="/" className={pillDark}>
            Walk the portfolio <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/articles" className={pillLight}>
            Articles
          </Link>
          <Link href="/about" className={pillLight}>
            About
          </Link>
          <Link href="/work-with-me" className={pillLight}>
            Work with me
          </Link>
        </div>
      </section>
    </PaperPage>
  );
}
