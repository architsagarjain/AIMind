'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SkyWallpaper } from '@/components/desktop/wallpaper';
import { INITIALS, OS_NAME } from '@/lib/boot-content';
import { soundOn } from './ambient';

/**
 * ARCHIT.OS starting up, at the end of the walk: a voice screen.
 *
 * Under the walk's evening sky, one frosted card with the AI's orb says hello
 * out loud ("Hi, I'm Archit AI. Ask me anything about Archit and his work."),
 * each word lighting up as it is spoken, and only when the line is finished
 * does the card lift away onto the desktop (same sky) with the chat open.
 *
 * The voice is an ElevenLabs voice ("Shlok", warm Indian English), generated
 * once into public/walk/audio/archit-ai-hello.mp3, with the word timings that
 * ElevenLabs returned copied into WORDS below. Regenerate both together if the
 * line changes. It plays from the file, so it costs nothing per visit.
 *
 * If the visitor turned the music off, or the browser blocks sound, the words
 * still light up at the same pace. Enter, Space, Escape or Skip moves on.
 */

/** Each word and when it starts in the clip, in seconds. */
const WORDS: [string, number][] = [
  ['Hi,', 0.46],
  ["I'm", 0.72],
  ['Archit', 0.96],
  ['AI.', 1.52],
  ['Ask', 2.24],
  ['me', 2.6],
  ['anything', 2.8],
  ['about', 3.28],
  ['Archit', 3.6],
  ['and', 4.08],
  ['his', 4.28],
  ['work.', 4.56],
];
const LINE = WORDS.map(([w]) => w).join(' ');
const CLIP_S = 4.95;
/** The card settles before the voice starts. */
const SPEAK_AT = 450;
/** A short beat after the last word, then the desktop. */
const AFTER_MS = 550;

/** One player for the page. */
let voice: HTMLAudioElement | null = null;
function hello() {
  if (typeof window === 'undefined') return null;
  voice ??= Object.assign(new Audio('/walk/audio/archit-ai-hello.mp3'), { preload: 'auto', volume: 1 });
  return voice;
}

export function WalkBoot({ onComplete }: { onComplete: () => void }) {
  /** Seconds into the line (from the voice when it plays, else a clock). */
  const [t, setT] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onComplete();
  };

  useEffect(() => {
    const audio = hello();
    let raf = 0;
    let clock0 = 0;
    let playing = false;
    let ended = false;
    const timers: number[] = [];
    const end = () => {
      if (ended) return;
      ended = true;
      cancelAnimationFrame(raf);
      setSpeaking(false);
      setT(CLIP_S);
      timers.push(window.setTimeout(finish, AFTER_MS));
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const sec = playing && audio ? audio.currentTime : (now - clock0) / 1000;
      setT(sec);
      if (!playing && sec > CLIP_S) end();
    };

    timers.push(
      window.setTimeout(() => {
        // Without the voice, the words keep their own clock at speaking pace.
        let clockOn = false;
        const runClock = () => {
          if (clockOn || playing) return;
          clockOn = true;
          clock0 = performance.now();
          raf = requestAnimationFrame(frame);
        };
        if (!audio || !soundOn()) return runClock();
        audio.currentTime = 0;
        audio.onended = end;
        audio
          .play()
          .then(() => {
            playing = true;
            setSpeaking(true);
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(frame);
          })
          .catch(runClock);
        // Still loading after a moment: don't keep the visitor waiting on it.
        timers.push(window.setTimeout(runClock, 1500));
      }, SPEAK_AT),
    );
    // Never hang here, whatever the network or the audio does.
    timers.push(window.setTimeout(finish, SPEAK_AT + 9000));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
      if (audio) audio.onended = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = Math.min(1, t / CLIP_S);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, delay: 0.15 } }}
      transition={{ duration: 0.45 }}
      className="fixed inset-0 z-1000 overflow-hidden text-[#12161c]"
      role="status"
      aria-live="polite"
      aria-label={`Starting ${OS_NAME}`}
    >
      <SkyWallpaper />
      <div className="absolute inset-0 bg-[#f4f1ea]/35" />

      <div className="relative flex h-full flex-col items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -18, scale: 1.03, transition: { duration: 0.55, ease: [0.7, 0, 0.2, 1] } }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="walk-boot-card w-[min(25rem,100%)] rounded-[2rem] px-6 pt-7 pb-6 sm:px-8 sm:pt-8"
        >
          <div className="flex items-center justify-between">
            <p className="walk-mono text-[10.5px] tracking-[0.14em] text-[#59616c] uppercase">Archit AI</p>
            <p className="walk-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.14em] text-[#2e8b4a] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#34c759]" />
              {speaking ? 'Speaking' : 'Online'}
            </p>
          </div>

          {/* The orb ripples while it speaks. */}
          <div className="relative mx-auto mt-7 h-28 w-28">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="absolute inset-0 rounded-full border border-[#f09a66]/50"
                animate={speaking ? { scale: [1, 1.55], opacity: [0.55, 0] } : { scale: 1, opacity: 0 }}
                transition={speaking ? { duration: 1.8, repeat: Infinity, delay: i * 0.6, ease: 'easeOut' } : { duration: 0.3 }}
              />
            ))}
            <motion.div
              className="walk-boot-orb absolute inset-0 flex items-center justify-center rounded-full"
              animate={{ scale: speaking ? [1, 1.05, 1] : [0.97, 1, 0.97] }}
              transition={{ duration: speaking ? 0.9 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="walk-title text-[2rem]" style={{ color: '#fff', letterSpacing: '-0.02em' }}>
                {INITIALS}
              </span>
            </motion.div>
          </div>

          <p className="walk-title mt-6 min-h-[6rem] text-center text-[1.6rem] leading-[1.15]" aria-label={LINE}>
            {WORDS.map(([w, at], i) => (
              <span key={i} aria-hidden className="transition-opacity duration-200" style={{ opacity: t >= at ? 1 : 0.18 }}>
                {w}{' '}
              </span>
            ))}
          </p>

          <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-[#12161c]/10">
            <span
              className="block h-full rounded-full"
              style={{ width: `${progress * 100}%`, background: 'linear-gradient(90deg, #f9c08e, #f09a66, #e88358)' }}
            />
          </div>
        </motion.div>

        <button
          type="button"
          onClick={finish}
          className="walk-mono mt-6 rounded-full px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#3d434b] uppercase transition-colors hover:text-[#12161c]"
        >
          Skip →
        </button>
      </div>
    </motion.div>
  );
}
