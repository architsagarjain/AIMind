'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DIVE_START, stopAt } from '@/content/walk';
import { walk } from '../walk-scroll';
import { ACCENT } from './palette';
import { eyeAt } from './route';
import { MascotModel, WithModel, type MascotMotion } from './models';

/**
 * The companion: a small round character with big eyes and a glowing
 * antenna, about 80 cm tall. It walks a few metres ahead of you, looks back
 * whenever you stop scrolling (and when you first arrive, to say hello), and
 * waits by the desk at the end. Built from primitives for the greybox; the
 * Blender pass gives it a proper model and walk cycle.
 */

const AHEAD = 7;
const SIDE = 1.2;

export function Mascot() {
  const root = useRef<THREE.Group>(null);
  const body = useRef<THREE.Group>(null);
  const feet = useRef<[THREE.Mesh | null, THREE.Mesh | null]>([null, null]);
  const arms = useRef<[THREE.Mesh | null, THREE.Mesh | null]>([null, null]);
  const bulb = useRef<THREE.MeshStandardMaterial>(null);
  const state = useRef({ pos: new THREE.Vector3(), yaw: Math.PI, phase: 0, init: false, side: 1 });
  const motion = useRef<MascotMotion>({ walking: 0, idle: false });
  const tmp = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3(), cam: new THREE.Vector3() }), []);

  const mats = useMemo(
    () => ({
      shell: new THREE.MeshStandardMaterial({ color: '#F7F5F0', roughness: 0.42 }),
      eye: new THREE.MeshStandardMaterial({ color: '#141922', roughness: 0.15 }),
      shine: new THREE.MeshBasicMaterial({ color: '#ffffff' }),
      cheek: new THREE.MeshBasicMaterial({ color: '#F2A49B', transparent: true, opacity: 0.55, depthWrite: false }),
      dark: new THREE.MeshStandardMaterial({ color: '#2A3340', roughness: 0.6 }),
    }),
    [],
  );

  useFrame((frame, dt) => {
    const g = root.current;
    if (!g) return;
    const s = state.current;
    // It walks the route to the desk; the dive into the laptop is the camera's alone.
    const d = Math.min(walk.d + AHEAD, DIVE_START - 0.5);

    // Target: on the floor, a little to the right of the camera's line.
    eyeAt(d, tmp.a);
    eyeAt(Math.min(d + 1, DIVE_START), tmp.b);
    const dir = tmp.b.clone().sub(tmp.a).setY(0);
    if (dir.lengthSq() < 1e-6) dir.set(0, 0, -1);
    dir.normalize();
    const right = new THREE.Vector3(-dir.z, 0, dir.x);
    // Close to the line through the cross wall's opening so it doesn't clip the wall.
    // Opposite the text, which zigzags from stop to stop.
    const wantSide = d > 174 && d < 192 ? 0.3 : stopAt(walk.d).panel === 'right' ? -1 : 1;
    s.side += (wantSide - s.side) * (1 - Math.exp(-dt * 1.5));
    const target = tmp.a
      .clone()
      .setY(0)
      .addScaledVector(right, SIDE * s.side);
    // At the end, wait beside the desk.
    if (walk.d > DIVE_START - 10) target.lerp(new THREE.Vector3(2.7, 0, -201.5), Math.min(1, (walk.d - (DIVE_START - 10)) / 10));

    if (!s.init) {
      s.pos.copy(target);
      s.init = true;
    }
    const before = s.pos.clone();
    s.pos.lerp(target, 1 - Math.exp(-dt * 3.2));
    const speed = before.distanceTo(s.pos) / Math.max(dt, 1e-3);
    g.position.copy(s.pos);

    // Where its head is on screen, for the speech bubble (walk-guide.tsx).
    const head = tmp.cam.copy(s.pos).setY(1.0).project(frame.camera);
    walk.guide.on = head.z < 1 && Math.abs(head.x) < 1.1 && Math.abs(head.y) < 1.1;
    walk.guide.x = ((head.x + 1) / 2) * frame.size.width;
    walk.guide.y = ((1 - head.y) / 2) * frame.size.height;

    // Face the way it walks; when you stop, turn round and look at you.
    const idle = performance.now() - walk.lastMove > 1200 && speed < 0.3;
    frame.camera.getWorldPosition(tmp.cam);
    const toCam = tmp.cam.clone().sub(s.pos);
    const wantYaw = idle ? Math.atan2(toCam.x, toCam.z) : Math.atan2(dir.x, dir.z);
    let delta = wantYaw - s.yaw;
    delta = Math.atan2(Math.sin(delta), Math.cos(delta));
    s.yaw += delta * (1 - Math.exp(-dt * 5));
    g.rotation.y = s.yaw;

    // Walk cycle scales with speed; idle is a slow breathe.
    const walking = THREE.MathUtils.clamp(speed / 2.5, 0, 1);
    s.phase += dt * (3 + walking * 9);
    const t = frame.clock.elapsedTime;
    if (body.current) {
      body.current.position.y = 0.46 + Math.abs(Math.sin(s.phase)) * 0.05 * walking + Math.sin(t * 2) * 0.008;
      body.current.rotation.z = Math.sin(s.phase) * 0.06 * walking;
    }
    const [fl, fr] = feet.current;
    if (fl && fr) {
      fl.position.z = Math.sin(s.phase) * 0.09 * walking;
      fr.position.z = -Math.sin(s.phase) * 0.09 * walking;
    }
    const [al, ar] = arms.current;
    if (al && ar) {
      // Idle: one arm waves.
      al.rotation.z = 0.5 + (idle ? Math.sin(t * 7) * 0.5 + 0.6 : Math.sin(s.phase) * 0.3 * walking);
      ar.rotation.z = -0.5 - Math.sin(s.phase) * 0.3 * walking;
    }
    if (bulb.current) bulb.current.emissiveIntensity = 1.6 + Math.sin(t * 3) * 0.6;
    motion.current.walking = walking;
    motion.current.idle = idle;
  });

  // Built from primitives: shown until the Blender model has loaded.
  const primitive = (
    <group scale={0.82}>
      {[-1, 1].map((s, i) => (
        <mesh
          key={s}
          ref={(el) => {
            feet.current[i] = el;
          }}
          material={mats.dark}
          position={[s * 0.12, 0.05, 0]}
          scale={[1, 0.7, 1.3]}
        >
          <sphereGeometry args={[0.075, 20, 16]} />
        </mesh>
      ))}
      <group ref={body} position={[0, 0.46, 0]}>
        {/* Body: a soft, slightly squashed capsule. */}
        <mesh material={mats.shell} scale={[1, 0.94, 0.92]}>
          <capsuleGeometry args={[0.3, 0.16, 12, 24]} />
        </mesh>
        {/* Face, on the +Z side */}
        {[-1, 1].map((s) => (
          <group key={s} position={[s * 0.11, 0.07, 0.255]}>
            <mesh material={mats.eye} scale={[0.75, 1, 0.45]}>
              <sphereGeometry args={[0.06, 20, 16]} />
            </mesh>
            <mesh material={mats.shine} position={[0.015, 0.025, 0.03]}>
              <sphereGeometry args={[0.014, 10, 8]} />
            </mesh>
            <mesh material={mats.cheek} position={[s * 0.05, -0.08, 0.025]} rotation={[0, s * 0.35, 0]}>
              <circleGeometry args={[0.035, 20]} />
            </mesh>
          </group>
        ))}
        {/* Arms */}
        {[-1, 1].map((s, i) => (
          <mesh
            key={s}
            ref={(el) => {
              arms.current[i] = el;
            }}
            material={mats.shell}
            position={[s * 0.31, -0.02, 0]}
            rotation={[0, 0, s * -0.5]}
          >
            <capsuleGeometry args={[0.045, 0.1, 6, 12]} />
          </mesh>
        ))}
        {/* Antenna with a glowing bulb */}
        <mesh material={mats.dark} position={[0, 0.42, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 0.14, 8]} />
        </mesh>
        <mesh position={[0, 0.5, 0]}>
          <sphereGeometry args={[0.035, 16, 12]} />
          <meshStandardMaterial ref={bulb} color={ACCENT} emissive={ACCENT} emissiveIntensity={1.6} />
        </mesh>
      </group>
    </group>
  );

  return (
    <group ref={root}>
      {/* Soft contact shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <circleGeometry args={[0.25, 32]} />
        <meshBasicMaterial color="#1A2029" transparent opacity={0.12} depthWrite={false} />
      </mesh>
      <WithModel fallback={primitive}>
        <MascotModel motion={motion} />
      </WithModel>
    </group>
  );
}
