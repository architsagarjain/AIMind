import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';

/**
 * The 1200×630 share card used for the site and for each article: the walk's
 * evening sky and paper, so a shared link looks like the page it opens. Drawn
 * with next/og at build time from the same content as the page, so it never
 * goes stale. The fonts are small TTF cuts, because next/og cannot read woff2.
 */
export const OG_SIZE = { width: 1200, height: 630 };

const asset = (...p: string[]) => readFile(path.join(process.cwd(), ...p));

let files: Promise<[Buffer, Buffer, string]> | undefined;
const load = () =>
  (files ??= Promise.all([
    asset('assets', 'fonts', 'og-inter-tight-600.ttf'),
    asset('assets', 'fonts', 'og-dm-mono-500.ttf'),
    asset('public', 'walk', 'sky-evening.jpg').then((b) => `data:image/jpeg;base64,${b.toString('base64')}`),
  ]));

export async function ogCard({ kicker, title, footer }: { kicker: string; title: string; footer: string }) {
  const [display, mono, sky] = await load();
  const size = title.length > 70 ? 60 : title.length > 45 ? 70 : 84;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#f3f1ec', color: '#12161c', fontFamily: 'Inter Tight' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={sky} alt="" width={2251} height={630} style={{ position: 'absolute', top: 0, left: -525 }} />
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 1200,
            height: 630,
            display: 'flex',
            background: 'linear-gradient(180deg, rgba(243,241,236,0.45) 0%, rgba(243,241,236,0.66) 60%, rgba(243,241,236,0.8) 100%)',
          }}
        />
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '64px 72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', fontSize: 30 }}>
            <div
              style={{
                width: 36,
                height: 36,
                marginRight: 16,
                borderRadius: 11,
                border: '3px solid #12161c',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ width: 11, height: 11, borderRadius: 11, background: '#2f5bff' }} />
            </div>
            Archit Sagar Jain
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontFamily: 'DM Mono', fontSize: 23, letterSpacing: 2, color: '#2f5bff', textTransform: 'uppercase' }}>{kicker}</div>
            <div style={{ marginTop: 20, fontSize: size, letterSpacing: '-0.035em', lineHeight: 1.06, maxWidth: 1040 }}>{title}</div>
          </div>
          <div style={{ display: 'flex', fontFamily: 'DM Mono', fontSize: 23, color: '#464b55' }}>{footer}</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: 'Inter Tight', data: display, weight: 600, style: 'normal' },
        { name: 'DM Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  );
}
