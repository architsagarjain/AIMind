'use client';

/**
 * The walk's music: a quiet, warm ambient bed made live with Web Audio, so
 * there is nothing to download and nothing to license. Slow pad chords in D
 * major (Dmaj9, Bm9, Gmaj9, Asus2), each held about nine seconds and
 * blurred into the next, a soft sine bass under them, and now and then a
 * single high chime from the pentatonic scale, echoed and drowned in a long
 * room reverb. A lowpass filter breathes very slowly over the pads.
 *
 * Off until the visitor turns it on (browsers only allow sound after a tap
 * or click anyway). The choice is remembered on this device, and the music
 * pauses while the tab is hidden or ARCHIT.OS is open.
 */

const CHORDS: number[][] = [
  [146.83, 220.0, 329.63, 369.99, 554.37], // Dmaj9: D3 A3 E4 F#4 C#5
  [123.47, 185.0, 293.66, 440.0, 554.37], // Bm9: B2 F#3 D4 A4 C#5
  [98.0, 146.83, 246.94, 369.99, 440.0], // Gmaj9: G2 D3 B3 F#4 A4
  [110.0, 164.81, 246.94, 329.63, 493.88], // Asus2: A2 E3 B3 E4 B4
];
const CHIMES = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66]; // D5 E5 F#5 A5 B5 D6
const CHORD_SECONDS = 9;
const VOLUME = 0.42;

function impulse(ctx: AudioContext, seconds: number, decay: number) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = buf.getChannelData(c);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

class Ambient {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private pads!: BiquadFilterNode;
  private chimeBus!: GainNode;
  private timer = 0;
  private nextChord = 0;
  private nextChime = 0;
  private chord = 0;
  private playing = false;

  private build() {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -24;
    comp.ratio.value = 3;
    this.master.connect(comp).connect(ctx.destination);

    // A long, soft room for everything.
    const reverb = ctx.createConvolver();
    reverb.buffer = impulse(ctx, 5, 2.6);
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    reverb.connect(wet).connect(this.master);

    // Pads: warm and dark, with a filter that opens and closes over ~25 s.
    this.pads = ctx.createBiquadFilter();
    this.pads.type = 'lowpass';
    this.pads.frequency.value = 950;
    this.pads.Q.value = 0.4;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.04;
    const depth = ctx.createGain();
    depth.gain.value = 320;
    lfo.connect(depth).connect(this.pads.frequency);
    lfo.start();
    const padDry = ctx.createGain();
    padDry.gain.value = 0.7;
    this.pads.connect(padDry).connect(this.master);
    this.pads.connect(reverb);

    // Chimes: mostly reverb, with a slow echo.
    this.chimeBus = ctx.createGain();
    this.chimeBus.gain.value = 0.5;
    const delay = ctx.createDelay(2);
    delay.delayTime.value = 0.68;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.32;
    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 2400;
    this.chimeBus.connect(tone);
    tone.connect(this.master);
    tone.connect(reverb);
    tone.connect(delay);
    delay.connect(feedback).connect(delay);
    delay.connect(reverb);
  }

  /** One chord: two slightly detuned voices per note, slow in and slow out, plus the bass. */
  private playChord(at: number) {
    const ctx = this.ctx!;
    const notes = CHORDS[this.chord % CHORDS.length]!;
    this.chord++;
    const hold = CHORD_SECONDS + 4;
    notes.forEach((f, i) => {
      for (const [type, detune, level] of [
        ['triangle', -4, 0.022],
        ['sine', 5, 0.03],
      ] as const) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = f;
        o.detune.value = detune;
        const g = ctx.createGain();
        const peak = level * (i === 0 ? 0.8 : 1);
        g.gain.setValueAtTime(0, at);
        g.gain.linearRampToValueAtTime(peak, at + 3.5);
        g.gain.setValueAtTime(peak, at + hold - 4.5);
        g.gain.linearRampToValueAtTime(0, at + hold);
        o.connect(g).connect(this.pads);
        o.start(at);
        o.stop(at + hold + 0.1);
      }
    });
    const bass = ctx.createOscillator();
    bass.type = 'sine';
    bass.frequency.value = notes[0]! / 2;
    const bg = ctx.createGain();
    bg.gain.setValueAtTime(0, at);
    bg.gain.linearRampToValueAtTime(0.05, at + 4);
    bg.gain.setValueAtTime(0.05, at + hold - 4.5);
    bg.gain.linearRampToValueAtTime(0, at + hold);
    bass.connect(bg).connect(this.master);
    bass.start(at);
    bass.stop(at + hold + 0.1);
  }

  private playChime(at: number) {
    const ctx = this.ctx!;
    const f = CHIMES[Math.floor(Math.random() * CHIMES.length)]!;
    for (const [mult, level] of [
      [1, 0.05],
      [2.01, 0.012],
    ] as const) {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * mult;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(level, at + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 3.2);
      o.connect(g).connect(this.chimeBus);
      o.start(at);
      o.stop(at + 3.3);
    }
  }

  private tick = () => {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    const ahead = ctx.currentTime + 1.5;
    while (this.nextChord < ahead) {
      this.playChord(this.nextChord);
      this.nextChord += CHORD_SECONDS;
    }
    while (this.nextChime < ahead) {
      this.playChime(this.nextChime);
      this.nextChime += 3.5 + Math.random() * 5;
    }
  };

  private starting: Promise<void> | null = null;

  /** True while sound is actually coming out (the browser may still be blocking it). */
  get audible() {
    return this.playing && this.ctx?.state === 'running';
  }

  start() {
    if (!this.ctx) this.build();
    const ctx = this.ctx!;
    // Resuming must happen inside the tap that allows sound, even if a start is already waiting.
    if (this.playing || this.starting) {
      if (ctx.state !== 'running') void ctx.resume().catch(() => {});
      return this.starting ?? Promise.resolve();
    }
    this.starting = this.begin(ctx).finally(() => {
      this.starting = null;
    });
    return this.starting;
  }

  private async begin(ctx: AudioContext) {
    ctx.onstatechange = () => notifyAudible();
    await ctx.resume();
    this.playing = true;
    const now = ctx.currentTime;
    this.nextChord = Math.max(this.nextChord, now + 0.05);
    this.nextChime = Math.max(this.nextChime, now + 4);
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(VOLUME, now + 3);
    this.tick();
    window.clearInterval(this.timer);
    this.timer = window.setInterval(this.tick, 500);
    notifyAudible();
  }

  stop() {
    const ctx = this.ctx;
    if (!ctx || !this.playing) return;
    this.playing = false;
    window.clearInterval(this.timer);
    notifyAudible();
    const now = ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0, now + 1.2);
    window.setTimeout(() => {
      if (!this.playing) void ctx.suspend();
    }, 1400);
  }
}

// ---------------------------------------------------------------- state

const KEY = 'walk-sound';
type Listener = (on: boolean) => void;
const listeners = new Set<Listener>();
let engine: Ambient | null = null;
/** What the visitor chose. */
let wanted = false;
/** Paused for now (tab hidden, ARCHIT.OS open). */
let held = false;
/** Set by the first tap, click or key press: before that, browsers block sound. */
let unlocked = false;

const audibleListeners = new Set<Listener>();
function notifyAudible() {
  const a = soundAudible();
  audibleListeners.forEach((l) => l(a));
}
/** Whether music is actually playing right now (on, and not blocked by the browser). */
export function soundAudible() {
  return !!engine?.audible;
}
export function subscribeAudible(l: Listener) {
  audibleListeners.add(l);
  return () => {
    audibleListeners.delete(l);
  };
}

function sync() {
  if (typeof window === 'undefined') return;
  const play = wanted && (unlocked || !!engine) && !held && !document.hidden;
  if (play) {
    engine ??= new Ambient();
    void engine.start().catch(() => {});
  } else engine?.stop();
}

export function soundOn() {
  return wanted;
}

/** Turn the music on or off; must be called from a tap or click to start it. */
export function setSound(on: boolean) {
  unlocked = true;
  wanted = on;
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch {}
  sync();
  listeners.forEach((l) => l(on));
}

/** Pause without changing the visitor's choice (ARCHIT.OS has its own voice). */
export function holdSound(hold: boolean) {
  held = hold;
  sync();
}

export function subscribeSound(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/**
 * Mount once. Music is on by default: it starts on the visitor's first tap,
 * click or key press (browsers won't play sound before one), unless they
 * turned it off on an earlier visit. The toggle shows "on" from the start.
 */
export function initSound() {
  let saved = true;
  try {
    saved = localStorage.getItem(KEY) !== 'off';
  } catch {}
  if (saved) {
    wanted = true;
    listeners.forEach((l) => l(true));
    // Some browsers let a site play straight away (for example once a visitor
    // has listened here before). Try now; if it's blocked, the start waits and
    // the first tap below lets it through.
    if (!document.hidden) {
      engine ??= new Ambient();
      void engine.start().catch(() => {});
    }
  }
  const onVisibility = () => sync();
  document.addEventListener('visibilitychange', onVisibility);
  const resume = (e: Event) => {
    // A tap on the sound button itself decides on its own.
    if (e.target instanceof Element && e.target.closest('[data-sound-toggle]')) return;
    remove();
    unlocked = true;
    sync();
  };
  const events = ['pointerdown', 'keydown', 'touchend', 'click'] as const;
  const remove = () => events.forEach((t) => window.removeEventListener(t, resume, true));
  if (saved) events.forEach((t) => window.addEventListener(t, resume, true));
  return () => {
    remove();
    document.removeEventListener('visibilitychange', onVisibility);
    engine?.stop();
  };
}
