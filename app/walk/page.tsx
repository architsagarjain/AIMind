import type { Metadata } from 'next';
import { WalkSections } from '@/components/walk/walk-sections';
import { WalkClient } from '@/components/walk/walk-client';

export const metadata: Metadata = {
  title: 'The walk (prototype)',
  alternates: { canonical: '/walk' },
};

/**
 * Prototype of the walk-in home page: the words are server-rendered sections,
 * and the 3D corridor behind them follows the scroll.
 */
export default function WalkPage() {
  return (
    <main id="main">
      <WalkClient />
      <WalkSections />
    </main>
  );
}
