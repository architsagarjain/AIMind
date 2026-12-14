'use client';

import { useEffect, useState } from 'react';
import { ROUTE_LENGTH, STOPS } from '@/content/walk';

/**
 * Scroll position → metres along the route.
 *
 * Each stop's section on the page maps onto its stretch of the route, so the
 * walk slows where there is more to read. The 3D scene reads `walk.d` every
 * frame (a plain object, not React state, so scrolling re-renders nothing);
 * the HUD subscribes through useWalkDistance at a coarser rate.
 */
export const walk = {
  d: 0,
  lastMove: 0,
  /**
   * Phones: the share of the screen's height, from the top, left clear of the
   * text card (1 = the whole screen). The camera frames the world in it.
   */
  viewBottom: 1,
  /** Where the guide's head is on screen, in CSS pixels (set by the mascot each frame), for its speech bubble. */
  guide: { x: 0, y: 0, on: false },
};

/**
 * Fly straight to the AI: the camera runs the rest of the hallway, dives into
 * the laptop and ARCHIT.OS opens on the chat. Anything can ask for it (the
 * header button, the guide's bubble, the "Talk to Archit" links); the walk
 * page does the flying (walk-client.tsx).
 */
export const TRAVEL_EVENT = 'walk:talk';
export function travelToAI() {
  window.dispatchEvent(new Event(TRAVEL_EVENT));
}

type Listener = (d: number) => void;
const listeners = new Set<Listener>();

export function measureDistance(): number {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  // A stop begins when its text reaches the middle of the screen, so the
  // place, the camera and the words you are reading always agree.
  const half = window.innerHeight / 2;
  for (let i = 0; i < STOPS.length; i++) {
    const stop = STOPS[i]!;
    const el = document.getElementById(stop.id);
    if (!el) continue;
    const start = i === 0 ? 0 : el.offsetTop - half;
    const next = STOPS[i + 1] ? document.getElementById(STOPS[i + 1]!.id) : null;
    const end = next ? next.offsetTop - half : max;
    if (y < end || !next) {
      const t = end > start ? Math.min(1, Math.max(0, (y - start) / (end - start))) : 1;
      return stop.from + (stop.to - stop.from) * t;
    }
  }
  return ROUTE_LENGTH;
}

/** Keeps `walk.d` in step with the page scroll. Mount once. */
export function useWalkScroll() {
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const d = measureDistance();
      if (Math.abs(d - walk.d) > 0.001) walk.lastMove = performance.now();
      walk.d = d;
      listeners.forEach((l) => l(d));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}

/** Called with the exact distance on every scroll update. Returns an unsubscribe. */
export function subscribeWalk(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The route distance, rounded to whole metres, for the HUD. */
export function useWalkDistance(): number {
  const [d, setD] = useState(0);
  useEffect(() => {
    const l: Listener = (v) => setD((prev) => (Math.round(v) === prev ? prev : Math.round(v)));
    listeners.add(l);
    l(walk.d);
    return () => {
      listeners.delete(l);
    };
  }, []);
  return d;
}

/** Scrolls the page to the start of a stop's section. */
export function goToStop(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  import('@/components/motion/smooth-scroll').then(({ scrollPageTo }) => scrollPageTo(el.offsetTop + 2));
}
