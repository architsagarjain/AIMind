'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useCanRender3D } from '@/lib/hooks/use-preferences';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { useWalkScroll } from './walk-scroll';
import { WalkHud } from './walk-hud';

/**
 * Everything on the walk that needs the browser: the scroll tracking, the
 * HUD, the loading counter and the 3D canvas. The page's words are already
 * in the server HTML (walk-sections.tsx); this only adds the world behind
 * them. Where 3D can't run (reduced motion, a weak device, no WebGL) the
 * page stays a calm, readable column on the paper background.
 */
const WalkCanvas = dynamic(() => import('./walk-canvas'), { ssr: false, loading: () => null });

/** A count from 000 to 100 while the world loads; never longer than a few seconds. */
function Loader({ done }: { done: boolean }) {
  const [n, setN] = useState(0);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    if (done) {
      setN(100);
      const t = setTimeout(() => setGone(true), 650);
      return () => clearTimeout(t);
    }
    const started = performance.now();
    const id = setInterval(() => {
      const s = (performance.now() - started) / 1000;
      // Eases toward 90 while waiting; the last stretch is the real "ready".
      setN(Math.min(90, Math.round(90 * (1 - Math.exp(-s / 1.4)))));
      if (s > 5) setGone(true);
    }, 50);
    return () => clearInterval(id);
  }, [done]);
  if (gone) return null;
  return (
    <div
      aria-hidden
      className="walk-loader fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--walk-paper)] transition-opacity duration-500"
      style={{ opacity: done && n === 100 ? 0 : 1 }}
    >
      <span className="walk-title text-[22vw] leading-none tabular-nums sm:text-[9rem]">{String(n).padStart(3, '0')}</span>
      <span className="mt-4 block h-px w-56 bg-[var(--walk-line)]">
        <span className="block h-px bg-[var(--walk-ink)] transition-[width] duration-200" style={{ width: `${n}%` }} />
      </span>
      <span className="walk-mono mt-3 text-[11px] tracking-[0.08em] text-[var(--walk-muted)] uppercase">{n === 100 ? 'Ready' : 'Building the corridor'}</span>
    </div>
  );
}

export function WalkClient() {
  useWalkScroll();
  const can3D = useCanRender3D();
  const [ready, setReady] = useState(false);
  const [checked, setChecked] = useState(false);
  useEffect(() => setChecked(true), []);

  return (
    <>
      <SmoothScroll />
      <div className="fixed inset-0 z-0" aria-hidden>
        {can3D ? <WalkCanvas onReady={() => setReady(true)} /> : <div className="walk-still absolute inset-0" />}
      </div>
      {checked && can3D && <Loader done={ready} />}
      <WalkHud />
    </>
  );
}
