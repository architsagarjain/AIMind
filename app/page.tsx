import type { Metadata } from 'next';
import { WalkPage } from '@/components/walk/walk-page';

export const metadata: Metadata = { alternates: { canonical: '/' } };

/** The home page is the walk: from the plaza, down the corridor, to the desk and ARCHIT.OS. */
export default function HomePage() {
  return <WalkPage />;
}
