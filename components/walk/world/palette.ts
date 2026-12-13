import * as THREE from 'three';

/**
 * The world's palette: warm paper, pale stone and graphite, with one blue
 * for light and for the mascot. Fog and sky share the paper tone, so every
 * surface fades into the same haze and the frame never looks busy.
 */
export const PAPER = '#E9E7E2';
export const SKY_TOP = '#B9C9DA';
export const STONE = '#DCD8D1';
export const FRAME = '#ECE9E3';
export const GRAPHITE = '#222A35';
export const OAK = '#D8C6AC';
export const ACCENT = '#2F5BFF';
/** Warm light lines and bollard caps, as if lit by the same low sun. */
export const LIGHT = '#F6C98B';

/**
 * The sun: low, warm, ahead and to the left of the walk, 30° up. The same
 * direction as the sun in docs/blender-brief (Blender rotation X -60°, Z 30°),
 * so baked models and the site's own light agree.
 */
export const SUN_DIR = new THREE.Vector3(-0.433, 0.5, -0.75).normalize();
export const SUN_COLOR = '#FFE3B8';
/** Sky at the horizon, warmed by the sun; the haze uses the same tone. */
export const HORIZON = '#EEE7DC';

/** Shared materials, created once per scene. */
export function createMaterials() {
  return {
    stone: new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.92 }),
    frame: new THREE.MeshStandardMaterial({ color: FRAME, roughness: 0.6 }),
    graphite: new THREE.MeshStandardMaterial({ color: GRAPHITE, roughness: 0.78 }),
    strip: new THREE.MeshStandardMaterial({ color: LIGHT, emissive: LIGHT, emissiveIntensity: 1.6, roughness: 0.4, toneMapped: false }),
    oak: new THREE.MeshStandardMaterial({ color: OAK, roughness: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: '#F4F6F8', roughness: 0.08, transparent: true, opacity: 0.22 }),
  };
}

export type Materials = ReturnType<typeof createMaterials>;

/** Normal (sin θ, 0, cos θ) for an object at the side of the corridor turned toward the approaching visitor. */
export const FACE_LEFT = 0.93;
export const FACE_RIGHT = -0.93;
