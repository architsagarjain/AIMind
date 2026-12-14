'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import { DIVE_START, ROUTE_LENGTH, STOPS } from '@/content/walk';
import { useWindows } from '@/lib/store/windows';
import { useTelemetry } from '@/lib/hooks/use-telemetry';
import { useCanRender3D } from '@/lib/hooks/use-preferences';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { subscribeWalk, useWalkDistance, useWalkScroll, walk } from './walk-scroll';
import { WalkHud } from './walk-hud';

/**
 * Everything on the walk that needs the browser: the scroll tracking, the
 * HUD, the loading counter and the 3D canvas. The page's words are already
 * in the server HTML (walk-sections.tsx); this only adds the world behind
 * them. Where 3D can't run (reduced motion, a weak device, no WebGL) the
 * page stays a calm, readable column on the paper background. At the end of
 * the route the camera dives into the laptop and ARCHIT.OS boots, the same
 * desktop and AI as the home page.
 */
const WalkCanvas = dynamic(() => import('./walk-canvas'), { ssr: false, loading: () => null });
/** ARCHIT.OS, loaded only when the walk reaches the laptop. */
const BootSequence = dynamic(() => import('@/components/hero/boot-sequence').then((m) => m.BootSequence), { ssr: false });
const Desktop = dynamic(() => import('@/components/desktop/desktop').then((m) => m.Desktop), { ssr: false });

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

type Phase = 'walk' | 'booting' | 'desktop';

export function WalkClient() {
  useWalkScroll();
  const can3D = useCanRender3D();
  const [ready, setReady] = useState(false);
  const [checked, setChecked] = useState(false);
  const [phase, setPhase] = useState<Phase>('walk');
  const armed = useRef(true);
  const closeAll = useWindows((s) => s.closeAll);
  const track = useTelemetry();
  useEffect(() => setChecked(true), []);

  // The end of the dive: the camera is inside the laptop, so ARCHIT.OS boots.
  // Armed again only once the visitor is back up the route, so it can't
  // fire twice from the same scroll position.
  useEffect(
    () =>
      subscribeWalk((d) => {
        if (d < ROUTE_LENGTH - 2) armed.current = true;
        if (armed.current && d >= ROUTE_LENGTH - 0.3) {
          armed.current = false;
          setPhase((p) => (p === 'walk' ? 'booting' : p));
        }
      }),
    [],
  );

  // The desktop owns the screen: no page scroll behind it.
  useEffect(() => {
    document.body.style.overflow = phase === 'walk' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  const exitDesktop = useCallback(() => {
    closeAll();
    setPhase('walk');
    // Back to the start of the walk, past the plaza's loading moment.
    requestAnimationFrame(() => window.scrollTo({ top: 0 }));
  }, [closeAll]);

  return (
    <>
      <SmoothScroll enabled={phase === 'walk'} />
      <div className="fixed inset-0 z-0" aria-hidden>
        {can3D ? (
          <WalkCanvas onReady={() => setReady(true)} paused={phase !== 'walk'} />
        ) : (
          <div className="walk-still absolute inset-0" />
        )}
        <HazeBank />
      </div>
      {checked && can3D && <Loader done={ready} />}
      <PanelTiming />
      <WalkHud />

      <AnimatePresence>
        {phase === 'booting' && (
          <BootSequence
            tone="light"
            onComplete={() => {
              setPhase('desktop');
              track('boot_completed', { source: 'walk' });
            }}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {phase === 'desktop' && (
          <motion.div key="desktop" exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
            <Desktop onExit={exitDesktop} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Which stop's text shows. Desktop: each stop's text comes in as you reach
 * the stop and leaves before the next stop's boards come into view on its
 * side (see `textUntil`), with a short fade and rise. Phones: the current
 * stop's card, pinned to the bottom of the screen (walk.css), and the
 * camera is told how much of the screen the card leaves clear. Server HTML
 * has no flags, so without JavaScript all text shows and scrolls normally.
 */
/** Whether a stop's text is up at distance d (desktop): from just before the stop until its boards need the room. */
function textUp(stop: (typeof STOPS)[number], d: number) {
  return d >= stop.from - 3 && d < (stop.textUntil ?? stop.to);
}

function PanelTiming() {
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 640px)');
    const root = document.querySelector('.walk-root');
    root?.classList.add('walk-live');
    const panels = STOPS.map((s) => ({ stop: s, el: document.querySelector<HTMLElement>(`#${s.id} .walk-panel`) }));
    let last = 0;
    let current: HTMLElement | null = null;
    const measure = () => {
      if (!current || wide.matches) {
        walk.viewBottom = 1;
        return;
      }
      // The card sits at the bottom of its fixed frame; work its top out from
      // sizes, which ignore its entrance transform.
      const frame = current.parentElement;
      const gap = frame ? parseFloat(getComputedStyle(frame).paddingBottom) || 0 : 0;
      const top = window.innerHeight - gap - current.offsetHeight;
      walk.viewBottom = Math.max(0.35, top / window.innerHeight - 0.015);
    };
    const apply = (d: number) => {
      last = d;
      const r = Math.round(d);
      let shownEl: HTMLElement | null = null;
      for (const { stop, el } of panels) {
        if (!el) continue;
        // Whole metres, like the haze bank's distance, so the two always agree.
        const shown = wide.matches ? textUp(stop, r) : r >= stop.from && r < stop.to;
        el.dataset.shown = shown ? 'true' : 'false';
        if (shown) shownEl = el;
      }
      if (shownEl !== current) {
        current = shownEl;
        measure();
      }
    };
    const ro = new ResizeObserver(measure);
    for (const { el } of panels) if (el) ro.observe(el);
    const unsub = subscribeWalk(apply);
    apply(walk.d);
    const onChange = () => {
      current = null;
      apply(last);
    };
    wide.addEventListener('change', onChange);
    window.addEventListener('resize', measure);
    return () => {
      unsub();
      ro.disconnect();
      wide.removeEventListener('change', onChange);
      window.removeEventListener('resize', measure);
      root?.classList.remove('walk-live');
      walk.viewBottom = 1;
      for (const { el } of panels) if (el) delete el.dataset.shown;
    };
  }, []);
  return null;
}

/**
 * A bank of haze down the side the text is on while you're inside the
 * corridor, so the words sit on fog rather than on the dark fins. It swaps
 * sides with the text as the stops zigzag. Desktop only: phones put the text
 * in a frosted card. Fades in after the plaza and out at the office.
 */
function HazeBank() {
  const d = useWalkDistance();
  const corridorFrom = STOPS[1]!.from;
  // In the office it thins, so the desk behind the text stays clear, and it
  // is gone before the dive into the laptop.
  const officeFrom = STOPS.find((s) => s.id === 'office')?.from ?? DIVE_START;
  const opacity =
    Math.min(1, Math.max(0, (d - (corridorFrom - 8)) / 8)) *
    (1 - 0.4 * Math.min(1, Math.max(0, (d - officeFrom) / 6))) *
    Math.min(1, Math.max(0, (DIVE_START - d) / 3));
  // Only while a stop's text is up, on its side.
  const side = STOPS.findLast((s) => textUp(s, d))?.panel ?? null;
  return (
    <>
      {(['left', 'right'] as const).map((s) => (
        <div
          key={s}
          className={`walk-haze walk-haze-${s} pointer-events-none absolute inset-0 hidden transition-opacity duration-500 sm:block`}
          style={{ opacity: s === side ? opacity : 0 }}
        />
      ))}
    </>
  );
}
