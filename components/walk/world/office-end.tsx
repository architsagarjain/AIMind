'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { walk } from '../walk-scroll';
import { Suspense } from 'react';
import * as THREE from 'three';
import { AvatarModel } from '@/components/three/avatar-model';
import { useGLTF } from '@react-three/drei';
import { MODEL_URLS } from '@/lib/model-manifest';
import { createStandbyTexture } from '@/components/three/standby-texture';
import { DESK, LAPTOP, LAPTOP_SCALE, OFFICE_END, OFFICE_Z } from './route';
import type { Materials } from './palette';
import { OfficeBackdrop, OfficeModel, WithModel } from './models';

/**
 * The end of the corridor: a glass partition, then the office, in daylight.
 * The desk, the laptop showing ARCHIT.OS, and Archit standing beside them.
 * Greybox furniture; the art pass brings the real office across from the
 * night scene, relit for day.
 */

/**
 * The original site's MacBook, with ARCHIT.OS on standby in the walk's light
 * look. The camera dives into this screen and the boot takes over.
 */
function WalkLaptop() {
  const { scene } = useGLTF(MODEL_URLS.macbook);
  const model = useMemo(() => scene.clone(true), [scene]);
  useEffect(() => {
    const standby = createStandbyTexture('light');
    model.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (mat && mat.emissiveIntensity > 0 && mat.emissiveMap) {
        // The screen: shown as it is drawn, not lit.
        mesh.material = new THREE.MeshBasicMaterial({ map: standby.texture, toneMapped: false });
      } else if (mat) {
        mat.envMapIntensity = 0.9;
      }
    });
    return () => standby.dispose();
  }, [model]);
  return (
    <group position={LAPTOP}>
      <group scale={LAPTOP_SCALE}>
        <primitive object={model} />
      </group>
    </group>
  );
}

/**
 * The city and trees through the office window. Loaded once you're halfway
 * down the corridor, and shown only from the cross wall on, so it never
 * stands up behind the letters or over the corridor.
 */
function WindowView() {
  const group = useRef<THREE.Group>(null);
  const [near, setNear] = useState(false);
  useFrame(() => {
    if (!near && walk.d > 130) setNear(true);
    if (group.current) group.current.visible = walk.d > 176;
  });
  if (!near) return null;
  return (
    <group ref={group} visible={false}>
      <WithModel fallback={null}>
        <OfficeBackdrop />
      </WithModel>
    </group>
  );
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

  return (
    <group>
      <WithModel fallback={<OfficeGreybox m={m} />}>
        <OfficeModel m={m} />
      </WithModel>

      <Suspense fallback={null}>
        <WalkLaptop />
      </Suspense>

      <WindowView />

      <Suspense fallback={null}>
        <AvatarModel pointer={pointer} position={[DESK.x - 0.55, 0, DESK.z - 0.8]} rotationY={0.1} />
      </Suspense>
    </group>
  );
}
