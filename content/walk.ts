/**
 * The walk: the route a visitor takes through the 3D world, from the plaza
 * with the name in giant letters, down an office corridor past each part of
 * Archit's story, to the desk and the laptop that opens ARCHIT.OS.
 *
 * One source for the page sections (the crawlable text), the nav, the
 * distance counter and the camera. The world is laid out along -Z: a stop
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
  /** Route metres this stop covers. */
  from: number;
  to: number;
  /** Section height on the page, in viewport heights. */
  vh: number;
  /** Which side the text panel sits on, so it never covers what the stop shows. */
  panel: 'left' | 'right';
  /** Sit the panel low instead of centred (the plaza, under the letters). */
  low?: boolean;
}

export const STOPS: Stop[] = [
  { id: 'home', label: 'Home', place: 'Plaza', from: 0, to: 40, vh: 170, panel: 'left', low: true },
  { id: 'proof', label: 'Proof', place: 'Proof hall', from: 40, to: 68, vh: 160, panel: 'right' },
  { id: 'journey', label: 'Journey', place: 'Career corridor', from: 68, to: 108, vh: 220, panel: 'left' },
  { id: 'work', label: 'Work', place: 'Gallery', from: 108, to: 144, vh: 220, panel: 'right' },
  { id: 'writing', label: 'Writing', place: 'Library', from: 144, to: 168, vh: 170, panel: 'left' },
  { id: 'hire', label: 'Work with me', place: 'Two doors', from: 168, to: 186, vh: 150, panel: 'right' },
  { id: 'office', label: 'Office', place: 'The office', from: 186, to: 204, vh: 170, panel: 'left' },
];

export const ROUTE_LENGTH = STOPS.at(-1)!.to;

/** The stop at a route distance. */
export const stopAt = (d: number) => STOPS.find((s) => d < s.to) ?? STOPS.at(-1)!;
