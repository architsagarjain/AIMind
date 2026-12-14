/**
 * The walk: the route a visitor takes through the 3D world, from the plaza
 * with the name in giant letters, down an office corridor past each part of
 * Archit's story, to the desk and the laptop that opens ARCHIT.OS.
 *
 * One source for the page sections (the crawlable text), the nav, the
 * distance counter and the camera. The stops zigzag like the reference: the
 * text sits on one side and what the world shows on the other, swapping
 * sides from stop to stop, so they never overlap. The world is laid out along -Z: a stop
 * covers [from, to] metres of the route, and its section on the page is
 * `vh` tall, so scrolling through the section walks that stretch.
 */

export interface Stop {
  /** Anchor id, also the section id on the page. */
  id: string;
  /** In the nav. */
  label: string;
  /** The place you are in, shown by the distance counter. */
  place: string;
  /**
   * Route metres this stop covers. Each stop starts where the camera first
   * sees its boards (within about 24 m) and ends where its last board leaves
   * the screen, so the stop's text is up exactly while its boards are, and
   * never over the previous stop's last boards. Measured off the board
   * positions in world/features.tsx; move boards and these move with them.
   */
  from: number;
  to: number;
  /** Section height on the page, in viewport heights. */
  vh: number;
  /** Which side the text panel sits on, so it never covers what the stop shows. */
  panel: 'left' | 'right';
  /** Sit the panel low instead of centred (the plaza, under the letters). */
  low?: boolean;
  /** Part of the route but not listed in the nav (the dive into the laptop). */
  hidden?: boolean;
  /**
   * Where the text leaves (desktop), if before the stop ends: once the last
   * board has gone, or before the next stop's boards come into view on this
   * side (the stops zigzag).
   */
  textUntil?: number;
}

export const STOPS: Stop[] = [
  // The plaza's text leaves as the proof boards (on its side) come into view through the H.
  { id: 'home', label: 'Home', place: 'Plaza', from: 0, to: 33, vh: 160, panel: 'left', low: true, textUntil: 30 },
  { id: 'proof', label: 'Proof', place: 'Proof hall', from: 33, to: 57, vh: 160, panel: 'right', textUntil: 55 },
  { id: 'journey', label: 'Journey', place: 'Career corridor', from: 57, to: 102, vh: 240, panel: 'left' },
  { id: 'work', label: 'Work', place: 'Gallery', from: 102, to: 133, vh: 190, panel: 'right' },
  { id: 'writing', label: 'Writing', place: 'Library', from: 133, to: 161, vh: 180, panel: 'left' },
  { id: 'hire', label: 'Work with me', place: 'Two doors', from: 161, to: 186, vh: 170, panel: 'left' },
  { id: 'office', label: 'Office', place: 'The office', from: 186, to: 204, vh: 170, panel: 'left' },
  // Keep scrolling at the desk and the camera dives into the laptop, which
  // opens ARCHIT.OS. Not a stop in the nav.
  { id: 'enter', label: 'ARCHIT.OS', place: 'ARCHIT.OS', from: 204, to: 214, vh: 140, panel: 'left', hidden: true },
];

export const ROUTE_LENGTH = STOPS.at(-1)!.to;

/** The stops shown in the nav. */
export const NAV_STOPS = STOPS.filter((s) => !s.hidden);

/** Where the walk ends and ARCHIT.OS takes over. */
export const DIVE_START = 204;

/** The stop at a route distance. */
export const stopAt = (d: number) => STOPS.find((s) => d < s.to) ?? STOPS.at(-1)!;
