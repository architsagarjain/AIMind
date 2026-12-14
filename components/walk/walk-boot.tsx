'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { SkyWallpaper } from '@/components/desktop/wallpaper';
import { useArticleIndex } from '@/components/windows/article-index';
import { COUNTS, INITIALS, OS_NAME, OS_VERSION } from '@/lib/boot-content';
import { soundOn } from './ambient';

/**
 * ARCHIT.OS starting up, at the end of the walk.
 *
 * It belongs to the walk's world: the same evening sky as the hallway and the
 * desktop it opens onto, the walk's paper, ink and type, and one frosted card.
 * Three short steps tick off what the AI is loading, then it says hello out
 * loud ("Hi, I'm Archit AI...") with the line written out as it speaks, and
 * the card lifts away onto the desktop, which sits under the same sky.
 *
 * The voice is the chatbot's own voice, recorded once to a small file
 * (public/walk/audio/archit-ai-hello.mp3), so it costs nothing per visit and
 * starts instantly. It keeps playing as the desktop comes up. If the visitor
 * turned the music off, or the browser blocks sound, the line is still shown.
 *
 * About 4.5 s. Enter, Space or Escape skips, as does the button.
 */

const HELLO = "Hi, I'm Archit AI. Ask me anything about Archit and his work.";
const WORDS = HELLO.split(' ');
const STEP_MS = 430;
const STEPS_AT = 450;
const stepsFor = (articleCount: number) => [
  `Reading ${articleCount} articles`,
  `Opening ${COUNTS.caseStudies} case studies`,
  'Warming up the voice',
];
const STEP_COUNT = 3;
const GREET_AT = STEPS_AT + STEP_COUNT * STEP_MS + 150;
/** The clip runs about five seconds; the caption keeps pace with it. */
const SPEAK_MS = 4800;
const DONE_AT = GREET_AT + 2600;

/** One player for the page, so the greeting can finish over the desktop. */
let voice: HTMLAudioElement | null = null;
function hello() {
  if (typeof window === 'undefined') return null;
  voice ??= Object.assign(new Audio('/walk/audio/archit-ai-hello.mp3'), { preload: 'auto', volume: 0.95 });
  return voice;
}

export function WalkBoot({ onComplete }: { onComplete: () => void }) {
  const STEPS = stepsFor(useArticleIndex().length);
  const [steps, setSteps] = useState(0);
  const [greet, setGreet] = useState(false);
  const [words, setWords] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const done = useRef(false);

  const finish = () => {
    if (done.current) return;
    done.current = true;
    onComplete();
  };

  useEffect(() => {
    const audio = hello();
    audio?.load();
    const timers = STEPS.map((_, i) => setTimeout(() => setSteps(i + 1), STEPS_AT + i * STEP_MS));
    timers.push(
      setTimeout(() => {
        setGreet(true);
        if (audio && soundOn()) {
          audio.currentTime = 0;
          audio
            .play()
            .then(() => setSpeaking(true))
            .catch(() => {});
          audio.onended = () => setSpeaking(false);
        }
      }, GREET_AT),
    );
    // The words appear at speaking pace, whether or not the voice plays.
    WORDS.forEach((_, i) => timers.push(setTimeout(() => setWords(i + 1), GREET_AT + 120 + (i * SPEAK_MS) / WORDS.length)));
    timers.push(setTimeout(finish, DONE_AT));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('keydown', onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const progress = greet ? 1 : steps / STEPS.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, delay: 0.15 } }}
      transition={{ duration: 0.5 }}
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
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="walk-boot-card w-[min(25rem,100%)] rounded-[2rem] px-6 pt-7 pb-6 sm:px-8 sm:pt-8"
        >
          <div className="flex items-center justify-between">
            <p className="walk-mono text-[10.5px] tracking-[0.14em] text-[#59616c] uppercase">
              {OS_NAME} <span className="text-[#8a919b]">{OS_VERSION}</span>
            </p>
            <p className="walk-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.14em] uppercase">
              <span className={`h-1.5 w-1.5 rounded-full ${greet ? 'bg-[#34c759]' : 'animate-pulse bg-[#f09a66]'}`} />
              <span className={greet ? 'text-[#2e8b4a]' : 'text-[#b8693b]'}>{greet ? 'Online' : 'Waking up'}</span>
            </p>
          </div>

          {/* The orb: breathes while loading, ripples while it speaks. */}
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
              animate={{ scale: greet ? [1, 1.04, 1] : [0.96, 1, 0.96] }}
              transition={{ duration: greet ? 1.1 : 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="walk-title text-[2rem] text-white" style={{ color: '#fff', letterSpacing: '-0.02em' }}>
                {INITIALS}
              </span>
            </motion.div>
          </div>

          <div className="mt-6 min-h-[7.25rem] text-center">
            {!greet ? (
              <>
                <h2 className="walk-title text-[1.6rem] leading-tight">Waking up Archit AI</h2>
                <ul className="mx-auto mt-4 inline-flex flex-col items-start gap-1.5 text-left text-[14px] text-[#59616c]">
                  {STEPS.map((s, i) => (
                    <motion.li
                      key={s}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: i <= steps ? 1 : 0, x: i <= steps ? 0 : -6 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-2"
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${i < steps ? 'bg-[#2f5bff] text-white' : 'border border-[#12161c]/25'}`}
                      >
                        {i < steps && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                      </span>
                      <span className={i < steps ? 'text-[#12161c]' : undefined}>{s}</span>
                    </motion.li>
                  ))}
                </ul>
              </>
            ) : (
              <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                <p className="walk-title text-[1.6rem] leading-[1.15]" aria-label={HELLO}>
                  {WORDS.map((w, i) => (
                    <span key={i} aria-hidden className="transition-opacity duration-300" style={{ opacity: i < words ? 1 : 0.18 }}>
                      {w}{' '}
                    </span>
                  ))}
                </p>
              </motion.div>
            )}
          </div>

          <div className="mt-5 h-[3px] overflow-hidden rounded-full bg-[#12161c]/10">
            <motion.span
              className="block h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #f9c08e, #f09a66, #e88358)' }}
              initial={{ width: '0%' }}
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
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

/** The greeting's file, fetched ahead as the visitor nears the desk. */
export function prefetchHello() {
  hello()?.load();
}
