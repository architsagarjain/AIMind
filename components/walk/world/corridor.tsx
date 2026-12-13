'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { MeshReflectorMaterial } from '@react-three/drei';
import { CORRIDOR_START, OFFICE_Z } from './route';
import { STONE, type Materials, HORIZON } from './palette';
import { useCard } from './labels';

/**
 * The corridor: a long run of portal frames with a thin light line on each,
 * walls of slender graphite fins with the haze showing between them, and a
 * roof (see ceilings.tsx). Repeated parts are instanced, so the whole corridor costs a
 * handful of draw calls. The stop names are written large and faint on the
 * floor, as the architecture's own signage.
 */

const FRAME_W = 10.4;
const FRAME_H = 8.4;
const BAND = 0.6;
const FRAME_STEP = 6;
const FIN_STEP = 1.05;
const WALL_X = 5.75;

/** An upside-down U: two legs and a rounded head, as one closed outline. */
function portalShape(w: number, h: number, band: number, r: number) {
  const s = new THREE.Shape();
  const ow = w / 2;
  const iw = ow - band;
  const ih = h - band;
  const ir = Math.max(0.05, r - band);
  s.moveTo(-ow, 0);
  s.lineTo(-ow, h - r);
  s.quadraticCurveTo(-ow, h, -ow + r, h);
  s.lineTo(ow - r, h);
  s.quadraticCurveTo(ow, h, ow, h - r);
  s.lineTo(ow, 0);
  s.lineTo(iw, 0);
  s.lineTo(iw, ih - ir);
  s.quadraticCurveTo(iw, ih, iw - ir, ih);
  s.lineTo(-iw + ir, ih);
  s.quadraticCurveTo(-iw, ih, -iw, ih - ir);
  s.lineTo(-iw, 0);
  s.closePath();
  return s;
}

function useInstances(ref: React.RefObject<THREE.InstancedMesh | null>, matrices: THREE.Matrix4[]) {
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [ref, matrices]);
}

/** Large pale concrete tiles with crisp joints, as on the reference plaza. */
function floorTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d')!;
  // Warm pale concrete, polished.
  const base = ctx.createLinearGradient(0, 0, 512, 512);
  base.addColorStop(0, '#D4CFC8');
  base.addColorStop(1, '#CAC5BD');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 512, 512);
  // Soft clouding and fine aggregate, so the tiles read as stone, not plastic.
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 30 + Math.random() * 90;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${i % 2 ? '255,252,247' : '120,108,94'},${0.04 + Math.random() * 0.04})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = `rgba(${i % 3 ? '255,255,255' : '82,72,60'},${0.03 + Math.random() * 0.05})`;
    const sz = 1 + Math.random() * 2.2;
    ctx.fillRect(Math.random() * 512, Math.random() * 512, sz, sz);
  }
  // Joints: a dark line with a light lip, like a ground edge.
  ctx.fillStyle = 'rgba(70,62,52,0.34)';
  ctx.fillRect(0, 0, 512, 4);
  ctx.fillRect(0, 0, 4, 512);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.fillRect(0, 4, 512, 1);
  ctx.fillRect(4, 0, 1, 512);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 16;
  return t;
}

/** Tile size in metres. */
const TILE = 3;

/** Each stop's name on the floor, on the side away from its text (the stops zigzag). */
const WORDMARKS = [
  { text: 'PROOF', z: -44, x: -1.7 },
  { text: 'JOURNEY', z: -76, x: 1.7 },
  { text: 'WORK', z: -112, x: -1.7 },
  { text: 'WRITING', z: -147, x: 1.7 },
];

function Wordmark({ text, z, x }: { text: string; z: number; x: number }) {
  // Sized to fit its half of the corridor, so no word is ever cut off.
  const tex = useCard({
    w: 6.4,
    h: 2.2,
    transparent: true,
    pad: 0.04,
    middle: true,
    lines: [{ text, size: 0.17, weight: 800, family: 'display', color: 'rgba(20,29,43,0.3)', tracking: -0.02, align: 'center', fit: true }],
  });
  if (!tex) return null;
  return (
    <mesh position={[x, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]} userData={{ noShadow: true }}>
      <planeGeometry args={[6.4, 2.2]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

/** The floor and the stop names written on it; always drawn, whatever the walls are. */
/**
 * The floor and the stop names written on it; always drawn, whatever the walls
 * are. On capable screens it is polished: a soft, blurred reflection of the
 * letters, the light lines and the sky, as on the reference. Phones get the
 * same floor without the reflection (it renders the world twice).
 */
export function CorridorFloor({ reflect }: { reflect: boolean }) {
  const map = useMemo(() => {
    const t = floorTexture();
    t.repeat.set(320 / TILE, 440 / TILE);
    // The plane starts at x = -130; shift so the route (x = 0) runs down the
    // middle of a row of tiles rather than along a joint.
    t.offset.set(((((-130 + TILE / 2) / TILE) % 1) + 1) % 1, 0);
    return t;
  }, []);
  // Pushed back a hair in depth, so the office's own floor (baked in Blender,
  // at nearly the same height) always wins where they overlap.
  const offset = { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 4 };
  return (
    <group>
      {/* One floor under the plaza and the corridor; the haze ends it. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[30, 0, -90]} receiveShadow userData={{ shadow: 'receive' }}>
        <planeGeometry args={[320, 440]} />
        {reflect ? (
          <MeshReflectorMaterial
            map={map}
            color="#ffffff"
            roughness={0.6}
            metalness={0.05}
            resolution={1024}
            blur={[500, 140]}
            mixBlur={0.85}
            mixStrength={0.9}
            mixContrast={1}
            depthScale={0.9}
            minDepthThreshold={0.35}
            maxDepthThreshold={1.4}
            mirror={0}
            {...offset}
          />
        ) : (
          <meshStandardMaterial map={map} roughness={0.62} metalness={0} color="#ffffff" {...offset} />
        )}
      </mesh>
      {WORDMARKS.map((w) => (
        <Wordmark key={w.text} {...w} />
      ))}
    </group>
  );
}

/** The greybox walls: shown until the Blender corridor has loaded. */
export function CorridorGreybox({ m }: { m: Materials }) {
  const frames = useRef<THREE.InstancedMesh>(null);
  const strips = useRef<THREE.InstancedMesh>(null);
  const fins = useRef<THREE.InstancedMesh>(null);

  const geo = useMemo(() => {
    const frame = new THREE.ExtrudeGeometry(portalShape(FRAME_W, FRAME_H, BAND, 1.8), { depth: 0.7, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 16 });
    frame.translate(0, 0, -0.35);
    const strip = new THREE.ExtrudeGeometry(portalShape(FRAME_W - 0.5, FRAME_H - 0.25, 0.07, 1.55), { depth: 0.02, bevelEnabled: false, curveSegments: 16 });
    strip.translate(0, 0, 0.39);
    const fin = new THREE.BoxGeometry(1.1, 7.6, 0.2);
    fin.translate(0, 3.8, 0);
    return { frame, strip, fin };
  }, []);

  const layout = useMemo(() => {
    const frameM: THREE.Matrix4[] = [];
    for (let z = CORRIDOR_START - 2; z > OFFICE_Z + 2; z -= FRAME_STEP) frameM.push(new THREE.Matrix4().makeTranslation(0, 0, z));
    const finM: THREE.Matrix4[] = [];
    for (let z = CORRIDOR_START; z > OFFICE_Z; z -= FIN_STEP) {
      finM.push(new THREE.Matrix4().makeTranslation(-WALL_X, 0, z));
      finM.push(new THREE.Matrix4().makeTranslation(WALL_X, 0, z));
    }
    return { frameM, finM };
  }, []);

  useInstances(frames, layout.frameM);
  useInstances(strips, layout.frameM);
  useInstances(fins, layout.finM);

  return (
    <group>
      <instancedMesh ref={frames} args={[geo.frame, m.frame, layout.frameM.length]} />
      <instancedMesh ref={strips} args={[geo.strip, m.strip, layout.frameM.length]} userData={{ noShadow: true }} />
      <instancedMesh ref={fins} args={[geo.fin, m.graphite, layout.finM.length]} />
      {/* A low stone kerb along each wall grounds the fins. */}
      {[-1, 1].map((side) => (
        <mesh key={side} material={m.stone} position={[side * (WALL_X + 0.2), 0.2, (CORRIDOR_START + OFFICE_Z) / 2]}>
          <boxGeometry args={[1.6, 0.4, CORRIDOR_START - OFFICE_Z]} />
        </mesh>
      ))}
    </group>
  );
}

export const FOG = { color: HORIZON, near: 18, far: 135, stone: STONE };
