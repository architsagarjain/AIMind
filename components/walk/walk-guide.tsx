'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, X } from 'lucide-react';
import { subscribeWalk, travelToAI, walk } from './walk-scroll';

/**
 * The guide's speech bubble at the start of the walk: it pops up over the
 * little character, "types" for a moment, then offers the two ways in:
 * walk through the work, or skip straight to the AI. Scrolling on, or
 * "I'll walk", puts it away for the visit. The bubble follows the
 * character's head on screen (the mascot writes walk.guide each frame);
 * without the 3D world it sits near the top of the screen instead.
 */

const SEEN = 'walk-guide-seen';
const WIDTH = 288;

export function WalkGuide({ ready }: { ready: boolean }) {
  const [show, setShow] = useState(false);
  const [typing, setTyping] = useState(true);
  const box = useRef<HTMLDivElement>(null);

  // Comes up a moment after the world is ready, only at the start, once a visit.
  useEffect(() => {
    if (!ready) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === '1';
    } catch {}
    if (seen) return;
    const t = setTimeout(() => {
      if (walk.d < 4) setShow(true);
    }, 1100);
    return () => clearTimeout(t);
  }, [ready]);

  const dismiss = () => {
    setShow(false);
    try {
      sessionStorage.setItem(SEEN, '1');
    } catch {}
  };

  // Walking on is an answer too.
  useEffect(() => {
    if (!show) return;
    return subscribeWalk((d) => {
      if (d > 7) dismiss();
    });
  }, [show]);

  useEffect(() => {
    if (!show) return;
    setTyping(true);
    const t = setTimeout(() => setTyping(false), 950);
    return () => clearTimeout(t);
  }, [show]);

  // Keep it over the character's head.
  useEffect(() => {
    if (!show) return;
    let raf = 0;
    const place = () => {
      raf = requestAnimationFrame(place);
      const el = box.current;
      if (!el) return;
      const vw = window.innerWidth;
      const w = Math.min(WIDTH, vw - 24);
      const g = walk.guide;
      let left: number;
      let top: number;
      let tail: number;
      if (g.on) {
        left = Math.min(Math.max(12, g.x - 44), vw - w - 12);
        top = Math.max(76, g.y - el.offsetHeight - 18);
        tail = Math.min(Math.max(18, g.x - left), w - 18);
      } else {
        left = (vw - w) / 2;
        top = Math.max(84, window.innerHeight * 0.16);
        tail = -100;
      }
      el.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0)`;
      el.style.width = `${w}px`;
      el.style.setProperty('--tail', `${Math.round(tail)}px`);
    };
    place();
    return () => cancelAnimationFrame(raf);
  }, [show]);

  return (
    <div ref={box} className="pointer-events-none fixed top-0 left-0 z-30" style={{ width: WIDTH }}>
      <AnimatePresence>
        {show && (
          <motion.div
            role="dialog"
            aria-label="Your guide"
            initial={{ opacity: 0, scale: 0.6, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 8, transition: { duration: 0.2 } }}
            transition={{ type: 'spring', stiffness: 380, damping: 24 }}
            style={{ transformOrigin: 'var(--tail) 100%' }}
            className="walk-bubble pointer-events-auto relative rounded-[1.35rem] p-4 pr-9 text-[var(--walk-ink)]"
          >
            <button type="button" onClick={dismiss} aria-label="Close" className="absolute top-2.5 right-2.5 rounded-full p-1 text-[var(--walk-faint)] hover:text-[var(--walk-ink)]">
              <X className="h-3.5 w-3.5" />
            </button>
            {typing ? (
              <span className="walk-typing flex h-5 items-center gap-1" aria-label="Typing">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <p className="text-[15px] leading-snug font-semibold">Hey! I&rsquo;m your guide.</p>
                <p className="mt-1 text-[13.5px] leading-snug text-[var(--walk-muted)]">
                  Scroll to walk through Archit&rsquo;s work, or skip ahead and talk to his AI.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      dismiss();
                      travelToAI();
                    }}
                    className="walk-talk inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-semibold"
                  >
                    Talk to his AI <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={dismiss}
                    className="inline-flex h-9 items-center gap-1 rounded-full px-2.5 text-[13px] font-semibold text-[var(--walk-muted)] hover:text-[var(--walk-ink)]"
                  >
                    I&rsquo;ll walk <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
