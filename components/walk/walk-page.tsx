import { mono } from '@/lib/fonts';
import { WalkSections } from './walk-sections';
import { WalkClient } from './walk-client';
import { ArticleIndexProvider } from '@/components/windows/article-index';
import { articleSummaries } from '@/content/articles';
import './walk.css';

/**
 * The home page: the walk. The words are server-rendered sections (read by
 * search engines and AI crawlers without JavaScript), and the 3D corridor
 * behind them follows the scroll. It ends inside the laptop, in ARCHIT.OS,
 * whose Writing app needs the article index.
 */
export function WalkPage() {
  return (
    <div className={`walk-root ${mono.variable}`}>
      <ArticleIndexProvider value={articleSummaries()}>
        <main id="main">
          <WalkClient />
          <WalkSections />
        </main>
      </ArticleIndexProvider>
    </div>
  );
}
