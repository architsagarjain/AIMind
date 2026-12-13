import type { Metadata } from 'next';
import { mono } from '@/lib/fonts';
import './walk.css';

export const metadata: Metadata = {
  // A prototype: kept out of search until it replaces the home page.
  robots: { index: false, follow: false },
};

export default function WalkLayout({ children }: { children: React.ReactNode }) {
  return <div className={`walk-root ${mono.variable}`}>{children}</div>;
}
