'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, VolumeX, X } from 'lucide-react';
import { NAV_STOPS, ROUTE_LENGTH, stopAt } from '@/content/walk';
import { cn } from '@/lib/utils';
import { goToStop, useWalkDistance } from './walk-scroll';
import { setSound, soundAudible, soundOn, subscribeAudible, subscribeSound } from './ambient';

/**
 * The chrome over the world: a name pill, the stops as a numbered pill bar
 * (a menu on phones), and on the right edge a thin rail with where you are
 * and how far along the route. Kept small and quiet so the world carries
 * the page. Every stop is a real #anchor, so it also works without script.
 */
export function WalkHud() {
  const d = useWalkDistance();
  const current = stopAt(d);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenu(false);
    goToStop(id);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-3 px-4 pt-4 sm:px-6 sm:pt-5">
        {/* Left: the music. The name lives in the plaza's heading, not here. */}
        <div className="flex flex-1 items-center">
          <SoundToggle />
        </div>

        <nav aria-label="Stops on the walk" className="walk-glass hidden h-11 items-center gap-0.5 rounded-full px-1.5 lg:flex">
          {NAV_STOPS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go(s.id)}
              aria-current={current.id === s.id ? 'location' : undefined}
              className={cn(
                'walk-mono flex h-8 items-center gap-1.5 rounded-full px-3 text-[11px] tracking-[0.06em] uppercase transition-colors',
                current.id === s.id ? 'bg-[var(--walk-ink)] text-[var(--walk-paper)]' : 'text-[var(--walk-muted)] hover:text-[var(--walk-ink)]',
              )}
            >
              <span className="opacity-60">{String(i + 1).padStart(2, '0')}</span>
              {s.label}
            </a>
          ))}
          <span className="mx-1 h-4 w-px bg-[var(--walk-line-strong)]" aria-hidden />
          <Link
            href="/articles"
            className="walk-mono flex h-8 items-center gap-1 rounded-full px-3 text-[11px] tracking-[0.06em] text-[var(--walk-ink)] uppercase transition-colors hover:bg-[var(--walk-ink)] hover:text-[var(--walk-paper)]"
          >
            Articles
            <ArrowUpRight className="h-3 w-3" aria-hidden />
          </Link>
        </nav>

        <div className="flex flex-1 items-center justify-end gap-2">
          {/* Straight to the AI: the camera flies down the hallway into the laptop (walk-client.tsx). */}
          <a
            href="/ask"
            data-talk
            className="walk-talk flex h-11 items-center gap-2 rounded-full pr-4 pl-3.5 text-[13px] font-semibold whitespace-nowrap"
          >
            <span className="walk-talk-dot" aria-hidden />
            <span className="sm:hidden">Talk to AI</span>
            <span className="hidden sm:inline">Talk to Archit AI</span>
          </a>
          <button
            type="button"
            onClick={() => setMenu((m) => !m)}
            aria-expanded={menu}
            aria-controls="walk-menu"
            className="flex h-11 items-center gap-2 rounded-full bg-[var(--walk-ink)] px-4 text-[12px] font-semibold tracking-[0.08em] text-[var(--walk-paper)] uppercase lg:hidden"
          >
            {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            Menu
          </button>
        </div>
      </header>

      {/* Phones and tablets: the stops as a sheet. */}
      {menu && (
        <div id="walk-menu" className="fixed inset-x-3 top-[4.5rem] z-40 rounded-3xl bg-[var(--walk-paper)] p-2 shadow-[0_20px_60px_-20px_#1a1f2a55] lg:hidden">
          {NAV_STOPS.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={go(s.id)}
              className={cn(
                'flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold',
                current.id === s.id ? 'bg-[var(--walk-ink)] text-[var(--walk-paper)]' : 'text-[var(--walk-ink)]',
              )}
            >
              <span>
                <span className="walk-mono mr-3 text-[11px] opacity-60">{String(i + 1).padStart(2, '0')}</span>
                {s.label}
              </span>
              <span className="walk-mono text-[11px] opacity-60">{s.place}</span>
            </a>
          ))}
          <Link href="/articles" className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold text-[var(--walk-ink)]">
            <span>All articles</span>
            <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden />
          </Link>
          <Link href="/classic" className="flex items-center justify-between rounded-2xl px-4 py-3 text-[15px] font-semibold text-[var(--walk-ink)]">
            <span>Original site</span>
            <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden />
          </Link>
        </div>
      )}

      {/* Where you are on the route. */}
      <div className="pointer-events-none fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex" aria-hidden>
        <div className="relative h-[38vh] w-px bg-[var(--walk-line-strong)]">
          <span
            className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--walk-accent)] shadow-[0_0_0_4px_#2f5bff22]"
            style={{ top: `${(d / ROUTE_LENGTH) * 100}%` }}
          />
        </div>
        <p className="walk-mono text-[10.5px] tracking-[0.08em] whitespace-nowrap text-[var(--walk-muted)] uppercase [writing-mode:vertical-rl]">
          {current.place} · {String(d).padStart(3, '0')} / {ROUTE_LENGTH} m
        </p>
      </div>
    </>
  );
}

/** Music on or off: four small bars that move while it plays. */
function SoundToggle() {
  const [on, setOn] = useState(false);
  const [audible, setAudible] = useState(false);
  useEffect(() => {
    setOn(soundOn());
    setAudible(soundAudible());
    const a = subscribeSound(setOn);
    const b = subscribeAudible(setAudible);
    return () => {
      a();
      b();
    };
  }, []);
  // On but not yet allowed to play (the browser waits for a tap): the button
  // invites that tap instead of pretending music is playing.
  const waiting = on && !audible;
  return (
    <button
      type="button"
      data-sound-toggle
      onClick={() => setSound(waiting ? true : !on)}
      aria-pressed={on && !waiting}
      aria-label={waiting ? 'Play music' : on ? 'Turn music off' : 'Turn music on'}
      title={waiting ? 'Tap to play music' : on ? 'Music on' : 'Music off'}
      className={`walk-glass flex h-11 items-center gap-2 rounded-full px-3.5 text-[var(--walk-ink)] ${waiting ? 'walk-sound-wait' : ''}`}
    >
      {on ? (
        <span className={`walk-bars ${waiting ? '' : 'walk-bars-on'}`} aria-hidden>
          <i />
          <i />
          <i />
          <i />
        </span>
      ) : (
        <VolumeX className="h-4 w-4" aria-hidden />
      )}
      <span className="walk-mono hidden text-[11px] tracking-[0.06em] uppercase sm:inline">{waiting ? 'Tap for music' : on ? 'Music on' : 'Music'}</span>
    </button>
  );
}
