import localFont from 'next/font/local';

/**
 * The site's fonts, self-hosted from assets/fonts (see the README there).
 * next/font/local still gives each one a size-matched fallback, so text
 * doesn't jump when the font arrives, and builds never fetch from Google.
 */

export const inter = localFont({
  src: '../assets/fonts/inter-var.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
});

export const interTight = localFont({
  src: '../assets/fonts/inter-tight-var.woff2',
  weight: '100 900',
  variable: '--font-inter-tight',
  display: 'swap',
});

/** The reading serif, used on the article pages only. */
export const serif = localFont({
  src: [
    { path: '../assets/fonts/source-serif-4-var.woff2', weight: '200 900', style: 'normal' },
    { path: '../assets/fonts/source-serif-4-italic-var.woff2', weight: '200 900', style: 'italic' },
  ],
  variable: '--font-serif',
  display: 'swap',
  adjustFontFallback: 'Times New Roman',
});

/** The mono face for the walk's labels and counter. */
export const mono = localFont({
  src: [
    { path: '../assets/fonts/dm-mono-400.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/dm-mono-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-dm-mono',
  display: 'swap',
  preload: false,
});
