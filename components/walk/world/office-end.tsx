'use client';

import { useMemo, useRef } from 'react';
import { Suspense } from 'react';
import * as THREE from 'three';
import { AvatarModel } from '@/components/three/avatar-model';
import { paintWallpaper } from '@/components/desktop/wallpaper';
import { DESK, LAPTOP, LID_OFFSET, LID_TILT, OFFICE_END, OFFICE_Z, SCREEN_LOCAL } from './route';
import type { Materials } from './palette';
import { OfficeModel, WithModel } from './models';

/**
 * The end of the corridor: a glass partition, then the office, in daylight.
 * The desk, the laptop showing ARCHIT.OS, and Archit standing beside them.
 * Greybox furniture; the art pass brings the real office across from the
 * night scene, relit for day.
 */

function screenTexture() {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 400;
  const ctx = c.getContext('2d')!;
  paintWallpaper(ctx, c.width, c.height);
  // Menu bar and dock, as hints of the OS.
  ctx.fillStyle = 'rgba(255,255,255,0.7)';
  ctx.fillRect(0, 0, c.width, 18);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.beginPath();
  ctx.roundRect(c.width / 2 - 130, c.height - 52, 260, 40, 12);
  ctx.fill();
  const family = getComputedStyle(document.documentElement).getPropertyValue('--font-inter-tight').trim() || 'sans-serif';
  ctx.fillStyle = '#1A2029';
  ctx.font = `700 38px ${family}`;
  ctx.textAlign = 'center';
  ctx.fillText('ARCHIT.OS', c.width / 2, c.height / 2 - 6);
  ctx.font = `500 16px ${family}`;
  ctx.fillStyle = '#5B6470';
  ctx.fillText('Scroll to open', c.width / 2, c.height / 2 + 22);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** The greybox room, desk and chair: shown until the Blender office has loaded. */
function OfficeGreybox({ m }: { m: Materials }) {
  const depth = OFFICE_Z - OFFICE_END;
  const mid = (OFFICE_Z + OFFICE_END) / 2;
  return (
    <group>
      {/* Glass partition with an open doorway in the middle. */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <mesh material={m.glass} position={[s * 3.3, 1.8, OFFICE_Z]}>
            <boxGeometry args={[4.0, 3.6, 0.04]} />
          </mesh>
          <mesh material={m.graphite} position={[s * 1.3, 1.8, OFFICE_Z]}>
            <boxGeometry args={[0.06, 3.6, 0.08]} />
          </mesh>
        </group>
      ))}
      <mesh material={m.graphite} position={[0, 3.62, OFFICE_Z]}>
        <boxGeometry args={[10.6, 0.06, 0.08]} />
      </mesh>

      {/* Room: warm floor, pale walls, a wide window at the back. */}
      <mesh material={m.oak} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, mid]}>
        <planeGeometry args={[11, depth]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} material={m.stone} position={[s * 5.5, 2.2, mid]}>
          <boxGeometry args={[0.2, 4.4, depth]} />
        </mesh>
      ))}
      <mesh material={m.stone} position={[0, 0.45, OFFICE_END]}>
        <boxGeometry args={[11, 0.9, 0.2]} />
      </mesh>
      <mesh material={m.stone} position={[0, 4.1, OFFICE_END]}>
        <boxGeometry args={[11, 0.6, 0.2]} />
      </mesh>
      {[-4.2, -1.4, 1.4, 4.2].map((x) => (
        <mesh key={x} material={m.graphite} position={[x, 2.15, OFFICE_END]}>
          <boxGeometry args={[0.08, 3.0, 0.08]} />
        </mesh>
      ))}

      {/* Desk */}
      <group position={[DESK.x, 0, DESK.z]}>
        <mesh material={m.oak} position={[0, 0.74, 0]}>
          <boxGeometry args={[1.8, 0.05, 0.85]} />
        </mesh>
        {[-0.84, 0.84].map((x) => (
          <mesh key={x} material={m.graphite} position={[x, 0.36, 0]}>
            <boxGeometry args={[0.05, 0.72, 0.75]} />
          </mesh>
        ))}
        {/* Chair, pushed back from the desk, out of the line to the laptop. */}
        <group position={[-1.05, 0, -0.75]} rotation={[0, 0.6, 0]}>
          <mesh material={m.graphite} position={[0, 0.46, 0]}>
            <boxGeometry args={[0.5, 0.06, 0.5]} />
          </mesh>
          <mesh material={m.graphite} position={[0, 0.82, -0.23]}>
            <boxGeometry args={[0.5, 0.6, 0.05]} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function OfficeEnd({ m }: { m: Materials }) {
  const pointer = useRef({ x: 0, y: 0 });
  const screen = useMemo(() => screenTexture(), []);

  return (
    <group>
      <WithModel fallback={<OfficeGreybox m={m} />}>
        <OfficeModel m={m} />
      </WithModel>

      {/* Laptop: base, and the lid tilted back with the OS on screen. */}
      <group position={[LAPTOP.x, LAPTOP.y, LAPTOP.z]}>
        <mesh position={[0, 0.008, 0.08]}>
          <boxGeometry args={[0.34, 0.016, 0.24]} />
          <meshStandardMaterial color="#C9CCD1" metalness={0.6} roughness={0.35} />
        </mesh>
        <group position={LID_OFFSET.toArray()} rotation={[LID_TILT, 0, 0]}>
          <mesh position={[0, 0.11, -0.004]}>
            <boxGeometry args={[0.34, 0.22, 0.008]} />
            <meshStandardMaterial color="#C9CCD1" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={SCREEN_LOCAL.toArray()}>
            <planeGeometry args={[0.31, 0.194]} />
            <meshBasicMaterial map={screen} toneMapped={false} />
          </mesh>
        </group>
      </group>

      <Suspense fallback={null}>
        <AvatarModel pointer={pointer} position={[DESK.x - 0.55, 0, DESK.z - 0.8]} rotationY={0.1} />
      </Suspense>
    </group>
  );
}
