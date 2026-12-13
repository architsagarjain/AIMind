'use client';

import { useMemo } from 'react';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import fontJson from 'three/examples/fonts/helvetiker_bold.typeface.json';
import { LETTERS_Z } from './route';
import type { Materials } from './palette';

/**
 * The plaza: ARCHIT in building-sized letters, and the way in is through the
 * H, between its two uprights and under the crossbar (6.9 m wide, 7.4 m
 * high), so the opening shot can hold the whole name. The letters are laid
 * out from the font's own advances, then shifted so the H's gap sits on the
 * route (x = 0). Greybox geometry: the final letters come from Blender.
 */
const SIZE = 16.5;
const DEPTH = 3;
const WORD = 'ARCHIT';
const GATE = 'H';
const SPACING = 0.6;

function useLetters() {
  return useMemo(() => {
    const font = new FontLoader().parse(fontJson as unknown as Parameters<FontLoader['parse']>[0]);
    const scale = SIZE / font.data.resolution;
    const glyphs = font.data.glyphs as Record<string, { ha: number; x_max: number }>;
    // Where the gate letter starts, so its middle can sit on x = 0.
    let gateAt = 0;
    for (const ch of WORD) {
      if (ch === GATE) break;
      gateAt += glyphs[ch]!.ha * scale + SPACING;
    }
    let x = -(gateAt + (glyphs[GATE]!.x_max * scale) / 2);
    return [...WORD].map((ch) => {
      const geometry = new TextGeometry(ch, {
        font,
        size: SIZE,
        depth: DEPTH,
        curveSegments: 8,
        bevelEnabled: true,
        bevelThickness: 0.18,
        bevelSize: 0.12,
        bevelSegments: 3,
      });
      const at = x;
      x += glyphs[ch]!.ha * scale + SPACING;
      return { ch, geometry, x: at };
    });
  }, []);
}

/** The greybox letters: shown until the Blender letters have loaded. */
export function PlazaLetters({ m }: { m: Materials }) {
  const letters = useLetters();
  return (
    <group>
      {letters.map((l) => (
        <mesh key={l.ch + l.x} geometry={l.geometry} material={m.graphite} position={[l.x, 0, LETTERS_Z - DEPTH]} />
      ))}
    </group>
  );
}

/** Where the bollards stand: two rows each side of the approach. */
export const BOLLARDS = [-9, -4.5, 4.5, 9].flatMap((x) => [-10, 2, 14].map((z) => [x, z] as const));

/** The greybox bollards: shown until the Blender bollard has loaded. */
export function PlazaBollards({ m }: { m: Materials }) {
  return (
    <group>
      {/* Low bollards with a light cap mark the approach. */}
      {BOLLARDS.map(([x, z]) => (
        <group key={`${x}:${z}`} position={[x, 0, z]}>
          <mesh material={m.frame} position={[0, 0.45, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.9, 16]} />
          </mesh>
          <mesh material={m.strip} position={[0, 0.92, 0]}>
            <cylinderGeometry args={[0.12, 0.12, 0.04, 16]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
