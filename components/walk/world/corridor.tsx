'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CORRIDOR_START, OFFICE_Z } from './route';
import { STONE, type Materials, HORIZON } from './palette';
import { useCard } from './labels';

/**
 * The corridor: a long run of portal frames with a thin light line on each,
 * walls of slender graphite fins with the haze showing between them, and an
 * open sky. Repeated parts are instanced, so the whole corridor costs a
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

function floorTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#E2DFD9';
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = 'rgba(40,45,55,0.10)';
  ctx.fillRect(0, 0, 256, 2);
  ctx.fillRect(0, 0, 2, 256);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const WORDMARKS = [
  { text: 'PROOF', z: -44 },
  { text: 'JOURNEY', z: -72 },
  { text: 'WORK', z: -111 },
  { text: 'WRITING', z: -146 },
  { text: 'OFFICE', z: -193.5 },
];

function Wordmark({ text, z }: { text: string; z: number }) {
  // Centred in the corridor and sized to fit, so no word is ever cut off.
  const tex = useCard({
    w: 9.6,
    h: 2.2,
    transparent: true,
    pad: 0.04,
    middle: true,
    lines: [{ text, size: 0.17, weight: 800, family: 'display', color: 'rgba(34,42,53,0.16)', tracking: -0.02, align: 'center', fit: true }],
  });
  if (!tex) return null;
  return (
    <mesh position={[0, 0.02, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[9.6, 2.2]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export function Corridor({ m }: { m: Materials }) {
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

  const floor = useMemo(() => {
    const t = floorTexture();
    t.repeat.set(160, 220);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.55, color: '#ffffff' });
  }, []);

  return (
    <group>
      {/* One floor under the plaza and the corridor; the haze ends it. */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[30, 0, -90]} material={floor}>
        <planeGeometry args={[320, 440]} />
      </mesh>
      <instancedMesh ref={frames} args={[geo.frame, m.frame, layout.frameM.length]} />
      <instancedMesh ref={strips} args={[geo.strip, m.strip, layout.frameM.length]} />
      <instancedMesh ref={fins} args={[geo.fin, m.graphite, layout.finM.length]} />
      {/* A low stone kerb along each wall grounds the fins. */}
      {[-1, 1].map((side) => (
        <mesh key={side} material={m.stone} position={[side * (WALL_X + 0.2), 0.2, (CORRIDOR_START + OFFICE_Z) / 2]}>
          <boxGeometry args={[1.6, 0.4, CORRIDOR_START - OFFICE_Z]} />
        </mesh>
      ))}
      {WORDMARKS.map((w) => (
        <Wordmark key={w.text} {...w} />
      ))}
    </group>
  );
}

export const FOG = { color: HORIZON, near: 18, far: 135, stone: STONE };
