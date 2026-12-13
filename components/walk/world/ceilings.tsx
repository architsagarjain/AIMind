'use client';

import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { CORRIDOR_START, DOOR_WALL_Z, OFFICE_END, OFFICE_Z } from './route';
import { useCard } from './labels';
import type { Materials } from './palette';

/**
 * Roofs over the corridor and the office, so the walk feels like a building
 * rather than an open yard: a pale soffit with a beam over each pair of
 * brackets and two long warm light lines. They don't cast shadows, so the
 * sun still slants in across the floor as if through clerestory glass above
 * the fins, which keeps the striped light of the reference.
 */

const CEIL_Y = 9.2;
const HALF_W = 6.7;
const BEAM_STEP = 6;
const CORRIDOR_END = OFFICE_Z;

const OFFICE_CEIL_Y = 4.4;
const OFFICE_HALF_W = 5.7;

/** Big quiet signage over the cross wall, like the stop names on the floor. */
function OfficeSign() {
  const tex = useCard({
    w: 9,
    h: 1.6,
    transparent: true,
    pad: 0.02,
    middle: true,
    lines: [{ text: 'THE OFFICE', size: 0.13, weight: 800, family: 'display', color: 'rgba(20,29,43,0.82)', tracking: 0.04, align: 'center', fit: true }],
  });
  if (!tex) return null;
  return (
    <mesh position={[0, 6.75, DOOR_WALL_Z + 0.02]} userData={{ noShadow: true }}>
      <planeGeometry args={[9, 1.6]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export function Ceilings({ m }: { m: Materials }) {
  const beams = useRef<THREE.InstancedMesh>(null);
  const beamAt = useMemo(() => {
    const list: THREE.Matrix4[] = [];
    for (let z = CORRIDOR_START - BEAM_STEP / 2; z > CORRIDOR_END; z -= BEAM_STEP) list.push(new THREE.Matrix4().makeTranslation(0, CEIL_Y - 0.25, z));
    return list;
  }, []);
  useLayoutEffect(() => {
    const im = beams.current;
    if (!im) return;
    beamAt.forEach((mat, i) => im.setMatrixAt(i, mat));
    im.instanceMatrix.needsUpdate = true;
    im.computeBoundingSphere();
  }, [beamAt]);

  const length = CORRIDOR_START - CORRIDOR_END;
  const mid = (CORRIDOR_START + CORRIDOR_END) / 2;
  const officeLength = OFFICE_Z - OFFICE_END;
  const officeMid = (OFFICE_Z + OFFICE_END) / 2;
  // Roofs receive light but never block the sun (see above).
  const roof = { castShadow: false, receiveShadow: false, userData: { noShadow: true } };

  return (
    <group>
      {/* Corridor soffit, its beams and two light lines */}
      <mesh material={m.frame} position={[0, CEIL_Y + 0.15, mid]} {...roof}>
        <boxGeometry args={[HALF_W * 2, 0.3, length]} />
      </mesh>
      <instancedMesh ref={beams} args={[undefined, m.frame, beamAt.length]} {...roof}>
        <boxGeometry args={[9.2, 0.5, 0.45]} />
      </instancedMesh>
      {[-2.6, 2.6].map((x) => (
        <mesh key={x} material={m.strip} position={[x, CEIL_Y - 0.01, mid]} rotation={[Math.PI / 2, 0, 0]} {...roof}>
          <planeGeometry args={[0.14, length]} />
        </mesh>
      ))}

      {/* The wall above the cross wall's doors, up to the roof, with its sign
          and a light line along the top of the doors. Then the same over the
          office's glass front. */}
      <mesh material={m.frame} position={[0, (4.6 + CEIL_Y) / 2, DOOR_WALL_Z - 0.15]} {...roof} castShadow>
        <boxGeometry args={[HALF_W * 2, CEIL_Y - 4.6, 0.3]} />
      </mesh>
      <mesh material={m.strip} position={[0, 4.72, DOOR_WALL_Z + 0.005]} {...roof}>
        <planeGeometry args={[HALF_W * 2 - 1.2, 0.06]} />
      </mesh>
      <OfficeSign />
      <mesh material={m.frame} position={[0, (OFFICE_CEIL_Y + CEIL_Y) / 2 + 0.1, OFFICE_Z + 0.15]} {...roof}>
        <boxGeometry args={[HALF_W * 2, CEIL_Y - OFFICE_CEIL_Y + 0.2, 0.3]} />
      </mesh>

      {/* Office ceiling, with a light line round a shallow coffer */}
      <mesh material={m.frame} position={[0, OFFICE_CEIL_Y + 0.12, officeMid]} {...roof}>
        <boxGeometry args={[OFFICE_HALF_W * 2, 0.24, officeLength]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} material={m.strip} position={[s * 3.6, OFFICE_CEIL_Y - 0.01, officeMid]} rotation={[Math.PI / 2, 0, 0]} {...roof}>
          <planeGeometry args={[0.1, officeLength - 3]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`x${s}`} material={m.strip} position={[0, OFFICE_CEIL_Y - 0.01, officeMid + s * (officeLength / 2 - 1.5)]} rotation={[Math.PI / 2, 0, 0]} {...roof}>
          <planeGeometry args={[7.3, 0.1]} />
        </mesh>
      ))}
    </group>
  );
}
