'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

/**
 * The opening of the site, while the 3D world loads.
 *
 * A bare paper screen with one small word at a time and a row of dots that
 * grow beside it: "diagnose." (one dot), "build." (two), "scale." (three),
 * which is how the work goes. Then the dots gather into one blue dot (the
 * mark in the header) and that dot opens out like a window onto the hallway.
 *
 * It waits for the world to be ready (the dots breathe while it does), but
 * never longer than a few seconds: the page under it is already readable.
 * It is rendered on the server too, so there is no flash of the page before
 * it, and a CSS fallback removes it if JavaScript never runs.
 */

const WORDS = ['diagnose.', 'build.', 'scale.'];
const STEP = 820;
/** After the last word has had its moment. */
const GATHER_AT = WORDS.length * STEP + 250;
const GATHER_MS = 450;
const OPEN_MS = 950;
/** Don't hold the visitor longer than this, ready or not. */
const MAX_WAIT = 7000;

type Stage = 'words' | 'gather' | 'open' | 'gone';

export function WalkIntro({ ready, onDone }: { ready: boolean; onDone?: () => void }) {
  const [step, setStep] = useState(0);
  const [stage, setStage] = useState<Stage>('words');
  const [timeUp, setTimeUp] = useState(false);
  const [hole, setHole] = useState({ x: 50, y: 50 });
  const lastDot = useRef<HTMLSpanElement>(null);
  const reduced = useRef(false);

  // The words, one by one.
  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timers = WORDS.slice(1).map((_, i) => setTimeout(() => setStep(i + 1), (i + 1) * STEP));
    timers.push(setTimeout(() => setTimeUp(true), GATHER_AT));
    const cap = setTimeout(() => {
      setTimeUp(true);
      setStage((s) => (s === 'words' ? 'gather' : s));
    }, MAX_WAIT);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(cap);
    };
  }, []);

  // Gather once the words are done and the world is ready.
  useEffect(() => {
    if (stage === 'words' && timeUp && ready) setStage('gather');
  }, [stage, timeUp, ready]);

  useEffect(() => {
    if (stage === 'gather') {
      const t = setTimeout(() => {
        const r = lastDot.current?.getBoundingClientRect();
        if (r) setHole({ x: ((r.left + r.width / 2) / innerWidth) * 100, y: ((r.top + r.height / 2) / innerHeight) * 100 });
        setStage('open');
      }, GATHER_MS + 120);
      return () => clearTimeout(t);
    }
    if (stage === 'open') {
      const t = setTimeout(() => {
        setStage('gone');
        onDone?.();
      }, OPEN_MS);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  if (stage === 'gone') return null;
  const gathering = stage !== 'words';

  return (
    <div
      aria-hidden
      className={`walk-intro fixed inset-0 z-50 ${stage === 'open' ? 'walk-intro-open' : ''}`}
      style={{ '--hx': `${hole.x}%`, '--hy': `${hole.y}%`, '--open-ms': `${reduced.current ? 300 : OPEN_MS}ms` } as React.CSSProperties}
    >
      <div className="flex h-full items-center justify-center">
        <div className="flex items-center gap-5">
          <span className="relative block h-[1.5em] w-[6.2em] overflow-hidden text-right text-[15px] sm:text-[17px]">
            <AnimatePresence initial={false}>
              <motion.span
                key={WORDS[step]}
                className="walk-intro-word absolute inset-0"
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: gathering ? 0 : 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                {WORDS[step]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="relative flex items-center gap-[7px]">
            {WORDS.map((_, i) => {
              const last = i === WORDS.length - 1;
              // Gathering: the first two slide into the last one and vanish; the last turns blue.
              const toLast = (WORDS.length - 1 - i) * 21;
              return (
                <motion.span
                  key={i}
                  ref={last ? lastDot : undefined}
                  className="block h-[14px] w-[14px] rounded-full"
                  initial={{ scale: 0 }}
                  animate={
                    gathering
                      ? { scale: last ? 1.15 : 0.4, x: last ? 0 : toLast, opacity: last ? 1 : 0, backgroundColor: last ? '#2f5bff' : '#12161c' }
                      : i <= step
                        ? { scale: timeUp && !ready ? [1, 0.82, 1] : 1, backgroundColor: '#12161c' }
                        : { scale: 0, backgroundColor: '#12161c' }
                  }
                  transition={
                    gathering
                      ? { duration: GATHER_MS / 1000, ease: [0.7, 0, 0.2, 1] }
                      : timeUp && !ready
                        ? { duration: 1.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.18 }
                        : { duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.12 }
                  }
                />
              );
            })}
          </span>
        </div>
      </div>
    </div>
  );
}
