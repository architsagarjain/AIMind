import type { Metadata } from 'next';
import { WalkSections } from '@/components/walk/walk-sections';
import { WalkClient } from '@/components/walk/walk-client';
import { ArticleIndexProvider } from '@/components/windows/article-index';
import { articleSummaries } from '@/content/articles';

export const metadata: Metadata = {
  title: 'The walk (prototype)',
  alternates: { canonical: '/walk' },
};

/**
 * Prototype of the walk-in home page: the words are server-rendered sections,
 * and the 3D corridor behind them follows the scroll. It ends inside the
 * laptop, in ARCHIT.OS, whose Writing app needs the article index.
 */
export default function WalkPage() {
  return (
    <ArticleIndexProvider value={articleSummaries()}>
      <main id="main">
        <WalkClient />
        <WalkSections />
      </main>
    </ArticleIndexProvider>
  );
}
