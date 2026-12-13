import * as THREE from 'three';

/**
 * The world's palette, after the reference and the office bake: pale
 * concrete and near-black letters in warm, bright daylight, under a clear
 * soft-blue sky that turns to warm cream at the horizon.
 * Fog and the horizon share one tone, so every surface fades into the same
 * haze and the frame never looks busy.
 */
export const PAPER = '#E9E7E2';
export const SKY_TOP = '#A9BFD8';
export const STONE = '#CFD2D6';
export const FRAME = '#D9DBDE';
export const GRAPHITE = '#141D2B';
export const OAK = '#D8C6AC';
export const ACCENT = '#2F5BFF';
/** Warm light lines and bollard caps. */
export const LIGHT = '#F6C98B';

/**
 * The sun: 40° up, to the left of the walk and a little ahead, so it shines
 * across the corridor through the gaps between the fins and stripes the
 * floor with shadow. The same direction as the sun in docs/blender-brief
 * (Blender rotation X -50°, Y 0°, Z 55°), so baked models and the site's own
 * light agree.
 */
export const SUN_DIR = new THREE.Vector3(-0.627, 0.643, -0.44).normalize();
export const SUN_COLOR = '#FFDDB8';
/**
 * Where the sky glows warmest: just above the word ARCHIT as you face it from
 * the plaza (the sun itself is higher and to the left, for the shadows).
 */
export const GLOW_DIR = new THREE.Vector3(-0.1, 0.17, -1).normalize();
/** Sky at the horizon; the haze uses the same tone (the evening sky photo's peach). */
export const HORIZON = '#E9CDB8';

/** Shared materials, created once per scene. */
export function createMaterials() {
  return {
    stone: new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.92 }),
    frame: new THREE.MeshStandardMaterial({ color: FRAME, roughness: 0.6 }),
    graphite: new THREE.MeshStandardMaterial({ color: GRAPHITE, roughness: 0.78 }),
    // Pure colour, unaffected by the sun, so the lines read amber rather than washing out to white.
    strip: new THREE.MeshBasicMaterial({ color: LIGHT, toneMapped: false }),
    oak: new THREE.MeshStandardMaterial({ color: OAK, roughness: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: '#F4F6F8', roughness: 0.08, transparent: true, opacity: 0.22 }),
  };
}

export type Materials = ReturnType<typeof createMaterials>;

/** Normal (sin θ, 0, cos θ) for an object at the side of the corridor turned toward the approaching visitor. */
export const FACE_LEFT = 0.93;
export const FACE_RIGHT = -0.93;
