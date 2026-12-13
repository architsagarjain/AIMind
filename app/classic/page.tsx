import type { Metadata } from 'next';
import { ExperienceShell } from '@/components/experience-shell';
import { ArticleIndexProvider } from '@/components/windows/article-index';
import { articleSummaries } from '@/content/articles';

export const metadata: Metadata = {
  title: 'ARCHIT.OS (classic)',
  alternates: { canonical: '/classic' },
  // The original night-office site, kept at its own link. The walk (/) is the
  // home page, so this stays out of search to avoid two competing homes.
  robots: { index: false, follow: true },
};

/**
 * The original site: the night office, the dive into the laptop and the
 * ARCHIT.OS desktop. Hero, cinematic and desktop share a single canvas and a
 * single scroll context; the desktop's windows are the "pages".
 */
export default function ClassicPage() {
  return (
    <ArticleIndexProvider value={articleSummaries()}>
      <ExperienceShell />
    </ArticleIndexProvider>
  );
}
