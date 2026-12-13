import * as THREE from 'three';
import { ROUTE_LENGTH } from '@/content/walk';

/**
 * Where the camera stands and looks at each point of the route.
 *
 * The world runs along -Z. The plaza opens wide and high on the whole name,
 * then the camera drops to eye height and walks in through the A; in the
 * corridor it leans toward whatever each stop shows, and at the end it settles
 * over the desk, looking at the laptop. Keyframes are joined with centripetal
 * Catmull-Rom curves, one for the eye and one for the gaze, so the walk arcs
 * instead of moving in straight segments.
 */

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

/** The giant letters' front face, and the corridor's mouth just behind it. */
export const LETTERS_Z = -30;
export const CORRIDOR_START = -34;
export const DOOR_WALL_Z = -182;
export const OFFICE_Z = -188;
export const OFFICE_END = -206;

/** Desk and laptop at the end of the route. */
export const DESK = v(1.25, 0, -201.3);
export const LAPTOP = v(1.25, 0.77, -201.45);

/** The middle of the word ARCHIT, measured from the H gate (see plaza.tsx). */
export const WORD_CENTER_X = -14.2;

const KEYS: { d: number; eye: THREE.Vector3; look: THREE.Vector3; fov: number }[] = [
  // Plaza: low and far, the whole name across the frame; then in through the H.
  { d: 0, eye: v(-11, 2.6, 46), look: v(-12.5, 5.6, -30), fov: 46 },
  { d: 14, eye: v(-6, 2.1, 20), look: v(-2.5, 5, -30), fov: 46 },
  { d: 26, eye: v(0, 1.8, -4), look: v(0, 3.2, -34), fov: 45 },
  { d: 34, eye: v(0, 1.62, -25), look: v(0, 2.2, -48), fov: 44 },
  { d: 40, eye: v(0, 1.6, -40), look: v(0, 1.7, -62), fov: 42 },
  // Proof hall: the monoliths are on the left (the text sits right).
  { d: 54, eye: v(0.5, 1.6, -53), look: v(-1.6, 1.8, -74), fov: 42 },
  { d: 68, eye: v(0, 1.6, -68), look: v(0.3, 1.7, -90), fov: 42 },
  // Career corridor: signboards on the right.
  { d: 88, eye: v(-0.5, 1.6, -88), look: v(1.6, 1.7, -108), fov: 42 },
  { d: 108, eye: v(0, 1.6, -108), look: v(0, 1.7, -130), fov: 42 },
  // Gallery: case studies on the left.
  { d: 126, eye: v(0.5, 1.6, -126), look: v(-1.6, 1.7, -146), fov: 42 },
  { d: 144, eye: v(0, 1.6, -144), look: v(0, 1.7, -166), fov: 42 },
  // Library: articles on the right.
  { d: 156, eye: v(-0.5, 1.6, -156), look: v(1.4, 1.6, -176), fov: 42 },
  // Two doors in a cross wall, then through its opening into the office.
  { d: 168, eye: v(0, 1.6, -166), look: v(-0.8, 1.7, -188), fov: 42 },
  { d: 180, eye: v(0, 1.6, -175), look: v(-0.9, 1.65, -192), fov: 42 },
  { d: 192, eye: v(0.2, 1.58, -189.5), look: v(0.9, 1.05, -201.5), fov: 40 },
  { d: ROUTE_LENGTH, eye: v(0.85, 1.42, -197.4), look: v(1.1, 0.88, -201.4), fov: 38 },
];

const eyeCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => k.eye), false, 'centripetal');
const lookCurve = new THREE.CatmullRomCurve3(KEYS.map((k) => k.look), false, 'centripetal');

function locate(d: number) {
  const c = THREE.MathUtils.clamp(d, 0, ROUTE_LENGTH);
  let i = 0;
  while (i < KEYS.length - 2 && c > KEYS[i + 1]!.d) i++;
  const a = KEYS[i]!;
  const b = KEYS[i + 1]!;
  const u = (c - a.d) / (b.d - a.d || 1);
  return { t: (i + u) / (KEYS.length - 1), a, b, u };
}

export function eyeAt(d: number, out = new THREE.Vector3()) {
  return eyeCurve.getPoint(locate(d).t, out);
}

export function lookAt(d: number, out = new THREE.Vector3()) {
  return lookCurve.getPoint(locate(d).t, out);
}

export function fovAt(d: number) {
  const { a, b, u } = locate(d);
  return THREE.MathUtils.lerp(a.fov, b.fov, THREE.MathUtils.smoothstep(u, 0, 1));
}
