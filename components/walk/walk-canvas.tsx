'use client';

import { Suspense, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { markSceneSlow, useIsMobile } from '@/lib/hooks/use-preferences';
import { walk } from './walk-scroll';
import { createMaterials, HORIZON, SUN_COLOR, SUN_DIR } from './world/palette';
import { eyeAt, fovAt, lookAt } from './world/route';
import { Sky } from './world/sky';
import { Plaza } from './world/plaza';
import { Corridor, FOG } from './world/corridor';
import { Features } from './world/features';
import { OfficeEnd } from './world/office-end';
import { Mascot } from './world/mascot';

/**
 * The walk's 3D world, drawn behind the page.
 *
 * The camera follows the route by scroll distance (walk.d), easing toward
 * each new position so a fast scroll still glides. While moving it bobs a
 * little, like a person walking, and the pointer steers the gaze a touch.
 * Light is soft daylight from above plus a neutral room environment for the
 * sheen on stone and metal; real shadows and bounce light come later, baked
 * into the Blender assets.
 */

function Rig() {
  const { camera, size } = useThree();
  const eye = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const target = useMemo(() => ({ eye: new THREE.Vector3(), look: new THREE.Vector3() }), []);
  const pointer = useRef({ x: 0, y: 0 });
  const init = useRef(false);
  const last = useRef(0);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useFrame((state, dt) => {
    const d = walk.d;
    eyeAt(d, target.eye);
    lookAt(d, target.look);
    if (!init.current) {
      eye.current.copy(target.eye);
      look.current.copy(target.look);
      init.current = true;
    }
    const k = 1 - Math.exp(-dt * 3.5);
    eye.current.lerp(target.eye, k);
    look.current.lerp(target.look, k);

    // Walking bob, only at eye level and only while moving.
    const speed = Math.abs(d - last.current) / Math.max(dt, 1e-3);
    last.current = d;
    const t = state.clock.elapsedTime;
    const bob = d > 34 ? Math.sin(t * 7.5) * 0.018 * THREE.MathUtils.clamp(speed / 6, 0, 1) : 0;

    camera.position.set(eye.current.x, eye.current.y + bob, eye.current.z);

    // Haze: thin on the plaza so the whole name reads, closer in the corridor.
    const fog = state.scene.fog;
    if (fog instanceof THREE.Fog) {
      const inside = THREE.MathUtils.smoothstep(d, 22, 40);
      fog.near = THREE.MathUtils.lerp(80, 18, inside);
      fog.far = THREE.MathUtils.lerp(320, 135, inside);
    }
    const px = pointer.current.x * 0.9;
    const py = -pointer.current.y * 0.35;
    camera.lookAt(look.current.x + px, look.current.y + py, look.current.z);

    if (camera instanceof THREE.PerspectiveCamera) {
      // Portrait screens need a wider lens to keep the corridor readable.
      const portrait = THREE.MathUtils.clamp((1 / (size.width / size.height) - 0.8) / 1.2, 0, 1);
      const fov = fovAt(d) + portrait * 16;
      if (Math.abs(camera.fov - fov) > 0.05) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
    }
  });
  return null;
}

/** Room-like reflections without downloading an HDR. */
function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    scene.environmentIntensity = 0.45;
    return () => {
      env.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);
  return null;
}

/** Gives up on the scene if this device cannot hold 20fps, as the hero does. */
function FrameRateGuard() {
  // ?force3d (for testing) keeps the scene on whatever the frame rate.
  const s = useRef({
    start: 0,
    frames: 0,
    slow: 0,
    checks: 0,
    done: typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('force3d'),
  });
  useFrame((_, delta) => {
    const g = s.current;
    if (g.done) return;
    const now = performance.now() / 1000;
    if (delta > 1 || document.hidden) {
      g.start = now;
      g.frames = 0;
      return;
    }
    if (!g.start) g.start = now;
    g.frames++;
    const span = now - g.start;
    if (span < 2) return;
    const fps = g.frames / span;
    g.start = now;
    g.frames = 0;
    g.checks++;
    g.slow = fps < 20 ? g.slow + 1 : 0;
    if (g.slow >= 2) {
      g.done = true;
      markSceneSlow();
    }
    if (g.checks >= 6) g.done = true;
  });
  return null;
}

function Ready({ onReady }: { onReady: () => void }) {
  const n = useRef(0);
  const done = useRef(false);
  useFrame(() => {
    if (done.current || ++n.current < 3) return;
    done.current = true;
    onReady();
  });
  return null;
}

/** `paused` stops drawing while ARCHIT.OS covers the world. */
export default function WalkCanvas({ onReady, paused = false }: { onReady: () => void; paused?: boolean }) {
  const mobile = useIsMobile();
  const m = useMemo(() => createMaterials(), []);
  return (
    <Canvas
      frameloop={paused ? 'never' : 'always'}
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ fov: 46, near: 0.05, far: 600, position: [34, 6.5, 52] }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(HORIZON);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        scene.fog = new THREE.Fog(FOG.color, FOG.near, FOG.far);
      }}
    >
      <Environment />
      <hemisphereLight args={['#F5F7FA', '#CFC9BF', 1.35]} />
      {/* The sun (ahead-left, low and warm), and a soft fill from behind the
          visitor so the faces turned toward you don't fall into shadow. */}
      <directionalLight position={SUN_DIR.clone().multiplyScalar(100).toArray()} intensity={1.5} color={SUN_COLOR} />
      <directionalLight position={[25, 35, 60]} intensity={0.55} color="#F4F6FA" />
      <Sky />
      <Plaza m={m} />
      <Corridor m={m} />
      <Suspense fallback={null}>
        <Features m={m} />
        <OfficeEnd m={m} />
      </Suspense>
      <Mascot />
      <Rig />
      <FrameRateGuard />
      <Ready onReady={onReady} />
    </Canvas>
  );
}
