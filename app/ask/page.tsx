import type { Metadata, Viewport } from 'next';
import { Chat } from '@/components/chat/chat';
import { SiteHeader } from '@/components/articles/site-header';
import { profile } from '@/content/profile';
import { mono } from '@/lib/fonts';
import '../articles/articles.css';

export const metadata: Metadata = {
  alternates: { canonical: '/ask' },
  title: 'Ask Archit',
  description: `${profile.altTagline} Talk to a digital version of ${profile.name}, trained on his real work.`,
};

export const viewport: Viewport = { themeColor: '#f3f1ec', colorScheme: 'light' };

/**
 * Standalone chat route.
 *
 * Exists so the chat is linkable and reachable without the 3D walk: a
 * shareable URL, and the accessible path for anyone who cannot use the
 * desktop metaphor. It is the same conversation as inside ARCHIT.OS, set in
 * the walk's paper and evening sky. The page is one screen tall: the
 * conversation scrolls, the page does not.
 */
export default function AskPage() {
  return (
    <div className={`theme-paper ${mono.variable} relative flex h-dvh flex-col overflow-hidden`}>
      <SiteHeader />
      <main id="main" className="relative z-10 flex min-h-0 flex-1 flex-col items-center px-3 pb-3 sm:px-6 sm:pb-6">
        <h1 className="sr-only">Ask Archit: talk to the AI version of {profile.name}</h1>
        <section
          aria-label="Chat with Archit AI"
          className="os-light flex min-h-0 w-full max-w-[820px] flex-1 flex-col overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_#1b171073,0_0_0_1px_#12161c14]"
        >
          <Chat />
        </section>
      </main>
    </div>
  );
}
