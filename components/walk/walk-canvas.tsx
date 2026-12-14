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
import { PlazaBollards, PlazaLetters } from './world/plaza';
import { CorridorFloor, CorridorGreybox, FOG } from './world/corridor';
import { BollardsModel, CorridorModel, LettersModel, WithModel } from './world/models';
import { Features } from './world/features';
import { OfficeEnd } from './world/office-end';
import { Mascot } from './world/mascot';
import { Ceilings } from './world/ceilings';

/**
 * The walk's 3D world, drawn behind the page.
 *
 * The camera follows the route by scroll distance (walk.d), easing toward
 * each new position so a fast scroll still glides. While moving it bobs a
 * little, like a person walking, and the pointer steers the gaze a touch.
 * Light is a sun that casts real shadows (the fins stripe the floor, the
 * letters throw long shadows across the plaza) plus soft sky light and a
 * neutral room environment for the sheen on stone. The sun's shadow box
 * follows the camera, so it stays sharp wherever you are on the walk.
 */

function Rig() {
  const { camera, size } = useThree();
  const eye = useRef(new THREE.Vector3());
  const look = useRef(new THREE.Vector3());
  const target = useMemo(() => ({ eye: new THREE.Vector3(), look: new THREE.Vector3() }), []);
  const pointer = useRef({ x: 0, y: 0 });
  const init = useRef(false);
  const last = useRef(0);
  const view = useRef(1);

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
      if (size.width < size.height) {
        // Phones: the same sideways view a laptop gets (a touch narrower),
        // framed in the part of the screen above the text card. The lens is
        // shifted (an off-centre view) rather than tilted, so walls stay
        // upright; the stretch of floor under the card is the only cost.
        view.current = THREE.MathUtils.lerp(view.current, walk.viewBottom, 1 - Math.exp(-dt * 4));
        const r = view.current;
        const hfov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(fovAt(d)) / 2) * 1.6) * 0.94;
        const clearAspect = size.width / (size.height * r);
        const full = 2 - r; // virtual frame height, in screen heights, centred on the clear area
        camera.fov = THREE.MathUtils.radToDeg(2 * Math.atan(((Math.tan(hfov / 2) / clearAspect) * full) / r));
        camera.aspect = size.width / (size.height * full);
        camera.setViewOffset(size.width, size.height * full, 0, size.height * (1 - r), size.width, size.height);
      } else {
        if (camera.view) camera.clearViewOffset();
        const fov = fovAt(d);
        const aspect = size.width / size.height;
        if (Math.abs(camera.fov - fov) > 0.05 || Math.abs(camera.aspect - aspect) > 1e-4) {
          camera.fov = fov;
          camera.aspect = aspect;
          camera.updateProjectionMatrix();
        }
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
    scene.environmentIntensity = 0.5;
    return () => {
      env.dispose();
      pmrem.dispose();
      scene.environment = null;
    };
  }, [gl, scene]);
  return null;
}

/**
 * The sun and its shadows. The shadow box is centred a little ahead of the
 * camera and snapped to whole shadow-map texels, so edges stay steady as you
 * walk instead of shimmering. It is wide on the plaza (to catch the letters)
 * and tighter, so sharper, in the corridor.
 */
function Sun({ mapSize }: { mapSize: number }) {
  const light = useRef<THREE.DirectionalLight>(null);
  const { camera, scene } = useThree();
  const tmp = useMemo(() => ({ fwd: new THREE.Vector3(), focus: new THREE.Vector3(), half: 0 }), []);
  useEffect(() => {
    const l = light.current;
    if (!l) return;
    scene.add(l.target);
    return () => {
      scene.remove(l.target);
    };
  }, [scene]);
  useFrame(() => {
    const l = light.current;
    if (!l) return;
    const inside = THREE.MathUtils.smoothstep(walk.d, 22, 40);
    const half = THREE.MathUtils.lerp(62, 26, inside);
    const ahead = THREE.MathUtils.lerp(48, 16, inside);
    camera.getWorldDirection(tmp.fwd);
    tmp.fwd.y = 0;
    tmp.fwd.normalize();
    tmp.focus.copy(camera.position).addScaledVector(tmp.fwd, ahead);
    tmp.focus.y = 0;
    // Snap to the texel grid so the shadows don't crawl while moving.
    const texel = (half * 2) / mapSize;
    tmp.focus.x = Math.round(tmp.focus.x / texel) * texel;
    tmp.focus.z = Math.round(tmp.focus.z / texel) * texel;
    l.target.position.copy(tmp.focus);
    l.position.copy(tmp.focus).addScaledVector(SUN_DIR, 120);
    l.target.updateMatrixWorld();
    if (Math.abs(half - tmp.half) > 0.25) {
      tmp.half = half;
      const cam = l.shadow.camera;
      cam.left = -half;
      cam.right = half;
      cam.top = half;
      cam.bottom = -half;
      cam.updateProjectionMatrix();
    }
  });
  return (
    <directionalLight
      ref={light}
      intensity={3.1}
      color={SUN_COLOR}
      castShadow
      shadow-mapSize-width={mapSize}
      shadow-mapSize-height={mapSize}
      shadow-camera-near={1}
      shadow-camera-far={260}
      shadow-bias={-0.0004}
      shadow-normalBias={0.04}
      shadow-radius={3}
    />
  );
}

/**
 * Everything solid casts and catches shadows, without tagging each mesh:
 * a pass over the scene that also picks up parts that load later (the
 * avatar). Meshes marked userData.noShadow (sky, floor lettering, glass,
 * light lines) are left alone; userData.shadow = 'receive' only catches.
 */
function ShadowFlags() {
  const { scene } = useThree();
  const n = useRef(0);
  useFrame(() => {
    // Every half second for the first half minute is enough.
    if (n.current > 60 * 30 || n.current++ % 30 !== 0) return;
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh || mesh.userData.noShadow) return;
      const mat = mesh.material as THREE.Material | undefined;
      if (!mat || (mat as THREE.MeshBasicMaterial).isMeshBasicMaterial || mat.transparent) return;
      const receiveOnly = mesh.userData.shadow === 'receive';
      if (mesh.castShadow !== !receiveOnly) mesh.castShadow = !receiveOnly;
      if (!mesh.receiveShadow) mesh.receiveShadow = true;
    });
  });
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
      shadows={mobile ? 'percentage' : 'soft'}
      frameloop={paused ? 'never' : 'always'}
      dpr={mobile ? [1, 1.5] : [1, 1.75]}
      gl={{ antialias: true, powerPreference: 'high-performance', alpha: false }}
      camera={{ fov: 46, near: 0.05, far: 600, position: [34, 6.5, 52] }}
      onCreated={({ gl, scene }) => {
        gl.setClearColor(HORIZON);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.08;
        scene.fog = new THREE.Fog(FOG.color, FOG.near, FOG.far);
      }}
    >
      <Environment />
      {/* Soft daylight from above and a warm bounce off the pale floor, so the
          shade stays light and warm, like the office bake. */}
      <hemisphereLight args={['#F4E9E0', '#C9B39E', 1.35]} />
      <Sun mapSize={mobile ? 1024 : 2048} />
      {/* A faint fill from behind the visitor so faces turned toward you keep some shape. */}
      <directionalLight position={[25, 35, 60]} intensity={0.45} color="#FFF4E6" />
      <ShadowFlags />
      <Sky />
      <CorridorFloor reflect={!mobile} />
      {/* The Blender architecture, each with its greybox until it has loaded. */}
      <WithModel fallback={<PlazaLetters m={m} />}>
        <LettersModel m={m} />
      </WithModel>
      <WithModel fallback={<PlazaBollards m={m} />}>
        <BollardsModel m={m} />
      </WithModel>
      <WithModel fallback={<CorridorGreybox m={m} />}>
        <CorridorModel m={m} />
      </WithModel>
      <Ceilings m={m} />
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
