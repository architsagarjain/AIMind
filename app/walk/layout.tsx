import type { Metadata } from 'next';
import { DM_Mono } from 'next/font/google';
import './walk.css';

/** The mono face for the walk's labels and counter. */
const mono = DM_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-dm-mono', display: 'swap' });

export const metadata: Metadata = {
  // A prototype: kept out of search until it replaces the home page.
  robots: { index: false, follow: false },
};

export default function WalkLayout({ children }: { children: React.ReactNode }) {
  return <div className={`walk-root ${mono.variable}`}>{children}</div>;
}
