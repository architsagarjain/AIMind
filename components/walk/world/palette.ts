import * as THREE from 'three';

/**
 * The world's palette: warm paper, pale stone and graphite, with one blue
 * for light and for the mascot. Fog and sky share the paper tone, so every
 * surface fades into the same haze and the frame never looks busy.
 */
export const PAPER = '#E9E7E2';
export const SKY_TOP = '#B9C4D0';
export const STONE = '#DCD8D1';
export const FRAME = '#ECE9E3';
export const GRAPHITE = '#222A35';
export const OAK = '#D8C6AC';
export const ACCENT = '#2F5BFF';
export const LIGHT = '#E4EEFF';

/** Shared materials, created once per scene. */
export function createMaterials() {
  return {
    stone: new THREE.MeshStandardMaterial({ color: STONE, roughness: 0.92 }),
    frame: new THREE.MeshStandardMaterial({ color: FRAME, roughness: 0.6 }),
    graphite: new THREE.MeshStandardMaterial({ color: GRAPHITE, roughness: 0.78 }),
    strip: new THREE.MeshStandardMaterial({ color: LIGHT, emissive: LIGHT, emissiveIntensity: 1.4, roughness: 0.4 }),
    oak: new THREE.MeshStandardMaterial({ color: OAK, roughness: 0.7 }),
    glass: new THREE.MeshStandardMaterial({ color: '#F4F6F8', roughness: 0.08, transparent: true, opacity: 0.22 }),
  };
}

export type Materials = ReturnType<typeof createMaterials>;

/** Normal (sin θ, 0, cos θ) for an object at the side of the corridor turned toward the approaching visitor. */
export const FACE_LEFT = 0.93;
export const FACE_RIGHT = -0.93;
