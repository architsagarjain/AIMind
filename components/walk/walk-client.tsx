'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import { DIVE_START, ROUTE_LENGTH, STOPS } from '@/content/walk';
import { useWindows } from '@/lib/store/windows';
import { useTelemetry } from '@/lib/hooks/use-telemetry';
import { useCanRender3D } from '@/lib/hooks/use-preferences';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { subscribeWalk, TRAVEL_EVENT, useWalkDistance, useWalkScroll, walk } from './walk-scroll';
import { WalkGuide } from './walk-guide';
import { WalkIntro } from './walk-intro';
import { getLenis } from '@/components/motion/smooth-scroll';
import { WalkHud } from './walk-hud';
import { holdSound, initSound } from './ambient';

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
const WalkBoot = dynamic(() => import('./walk-boot').then((m) => m.WalkBoot), { ssr: false });
const Desktop = dynamic(() => import('@/components/desktop/desktop').then((m) => m.Desktop), { ssr: false });

type Phase = 'walk' | 'booting' | 'desktop';

/**
 * Set when the browser's Back/Forward lands here inside the app (a client-side
 * navigation, so the page's own navigation type stays "navigate"). Kept at
 * module level because the walk component itself is unmounted while away.
 */
let poppedAt = 0;
if (typeof window !== 'undefined') window.addEventListener('popstate', () => (poppedAt = Date.now()));

export function WalkClient() {
  useWalkScroll();
  const can3D = useCanRender3D();
  const [ready, setReady] = useState(false);
  const [checked, setChecked] = useState(false);
  const [phase, setPhase] = useState<Phase>('walk');
  const [introDone, setIntroDone] = useState(false);
  // Arriving straight for the AI (/?talk=1) skips the opening.
  const [skipIntro, setSkipIntro] = useState(false);
  useEffect(() => {
    if (new URLSearchParams(location.search).has('talk')) {
      setSkipIntro(true);
      setIntroDone(true);
    }
  }, []);
  const armed = useRef(true);
  const warmed = useRef(false);
  const closeAll = useWindows((s) => s.closeAll);
  const track = useTelemetry();
  useEffect(() => setChecked(true), []);

  // The end of the dive: the camera is inside the laptop, so ARCHIT.OS boots.
  // Armed again only once the visitor is back up the route, so it can't
  // fire twice from the same scroll position.
  useEffect(
    () =>
      subscribeWalk((d) => {
        // Near the desk: fetch ARCHIT.OS and its spoken hello ahead of the dive.
        if (d > 165 && !warmed.current) {
          warmed.current = true;
          void import('./walk-boot');
          void fetch('/walk/audio/archit-ai-hello.mp3').catch(() => {});
        }
        if (d < ROUTE_LENGTH - 2) armed.current = true;
        if (armed.current && d >= ROUTE_LENGTH - 0.3) {
          armed.current = false;
          setPhase((p) => (p === 'walk' ? 'booting' : p));
        }
      }),
    [],
  );

  // Straight to the AI: run the rest of the walk quickly (the camera flies
  // down the hallway and into the laptop), then open ARCHIT.OS on the chat.
  // The text panels stand aside while it flies. Reduced motion jumps.
  const wantChat = useRef(false);
  useEffect(() => {
    const root = document.querySelector('.walk-root');
    let raf = 0;
    const travel = () => {
      if (phase !== 'walk') return;
      wantChat.current = true;
      track('walk_talk_clicked', {});
      const end = document.documentElement.scrollHeight - window.innerHeight;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !can3D) {
        getLenis()?.scrollTo(end, { immediate: true });
        window.scrollTo(0, end);
        return;
      }
      root?.classList.add('walk-fast');
      const left = Math.max(0, ROUTE_LENGTH - walk.d) / ROUTE_LENGTH;
      const duration = 1.8 + 3.4 * left;
      const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
      const lenis = getLenis();
      if (lenis) {
        lenis.scrollTo(end, { duration, easing: ease, lock: true, force: true });
        return;
      }
      const from = window.scrollY;
      const t0 = performance.now();
      cancelAnimationFrame(raf);
      const step = (now: number) => {
        const t = Math.min(1, (now - t0) / (duration * 1000));
        window.scrollTo(0, from + (end - from) * ease(t));
        if (t < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };
    // "Talk to Archit" links in the page fly too (they still go to /ask without JavaScript or with a modifier key).
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest('[data-talk]') : null;
      if (!a) return;
      e.preventDefault();
      travel();
    };
    window.addEventListener(TRAVEL_EVENT, travel);
    document.addEventListener('click', onClick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener(TRAVEL_EVENT, travel);
      document.removeEventListener('click', onClick);
    };
  }, [phase, can3D, track]);
  // From another page's "Talk to Archit AI" (/?talk=1): straight into ARCHIT.OS on the chat.
  useEffect(() => {
    const url = new URL(location.href);
    if (!url.searchParams.has('talk')) return;
    url.searchParams.delete('talk');
    history.replaceState(null, '', url.pathname + url.search + url.hash);
    wantChat.current = true;
    track('walk_talk_clicked', { from: 'page' });
    setPhase('booting');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== 'walk') document.querySelector('.walk-root')?.classList.remove('walk-fast');
    if (phase === 'desktop' && wantChat.current) {
      wantChat.current = false;
      const t = setTimeout(() => useWindows.getState().open('ask'), 700);
      return () => clearTimeout(t);
    }
  }, [phase]);

  // Music: resumes on the first tap if it was on last time; pauses while ARCHIT.OS (which can speak) is open.
  useEffect(() => initSound(), []);
  useEffect(() => holdSound(phase !== 'walk'), [phase]);

  // The desktop owns the screen: no page scroll behind it.
  useEffect(() => {
    document.body.style.overflow = phase === 'walk' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  // Every visit and reload starts at the plaza, so the guide greets each time.
  // Coming Back from a page the walk led to (a door, an article), the visitor
  // returns to the spot they left, without the opening again.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    let back: number | null = null;
    try {
      const saved = sessionStorage.getItem('walk-left-at');
      if (saved && (nav?.type === 'back_forward' || Date.now() - poppedAt < 1500)) back = Number(saved);
    } catch {}
    if (back !== null && back > 0) {
      setSkipIntro(true);
      setIntroDone(true);
      const y = back;
      requestAnimationFrame(() => {
        getLenis()?.scrollTo(y, { immediate: true, force: true });
        window.scrollTo(0, y);
      });
    } else if (!location.hash) window.scrollTo(0, 0);
    // Track the spot as the visitor walks: by the time an in-app link unmounts
    // the walk, the router may already have scrolled the window.
    let lastY = back ?? 0;
    const track = () => (lastY = window.scrollY);
    const remember = () => {
      try {
        sessionStorage.setItem('walk-left-at', String(Math.round(lastY)));
      } catch {}
    };
    window.addEventListener('scroll', track, { passive: true });
    window.addEventListener('pagehide', remember);
    if ((history.state as { archit?: string } | null)?.archit === 'os') history.replaceState(null, '');
    return () => {
      window.removeEventListener('scroll', track);
      window.removeEventListener('pagehide', remember);
      remember(); // leaving by an in-app link: keep the spot for Back
    };
  }, []);

  // Leaving ARCHIT.OS puts you back in the office, standing at the desk.
  const leaveOS = useCallback(() => {
    closeAll();
    setPhase('walk');
    const toOffice = () => {
      const el = document.getElementById('office');
      if (!el) return;
      const y = el.offsetTop + 2;
      getLenis()?.scrollTo(y, { immediate: true, force: true });
      window.scrollTo(0, y);
    };
    requestAnimationFrame(() => requestAnimationFrame(toOffice));
  }, [closeAll]);

  // The browser's Back button closes ARCHIT.OS instead of leaving the site:
  // entering it adds a history step, and going back from that step returns
  // to the office. The on-screen exit goes back through the same step.
  const inOS = phase !== 'walk';
  useEffect(() => {
    if (!inOS) return;
    if ((history.state as { archit?: string } | null)?.archit !== 'os') history.pushState({ archit: 'os' }, '');
    const onPop = () => leaveOS();
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [inOS, leaveOS]);

  const exitDesktop = useCallback(() => {
    if ((history.state as { archit?: string } | null)?.archit === 'os') history.back();
    else leaveOS();
  }, [leaveOS]);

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
      {!skipIntro && <WalkIntro ready={!checked ? false : can3D ? ready : true} onDone={() => setIntroDone(true)} />}
      <PanelTiming />
      <WalkHud />
      {phase === 'walk' && <WalkGuide ready={introDone && (!can3D ? checked : ready)} />}

      <AnimatePresence>
        {phase === 'booting' && (
          <WalkBoot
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
            <Desktop onExit={exitDesktop} wallpaper="sky" />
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
/** Whether a stop's text is up at distance d (desktop): while its boards are in view (content/walk.ts). */
function textUp(stop: (typeof STOPS)[number], d: number) {
  return d >= stop.from && d < (stop.textUntil ?? stop.to);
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
    (1 - 0.1 * Math.min(1, Math.max(0, (d - officeFrom) / 6))) *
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
