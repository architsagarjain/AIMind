'use client';

import { Component, Suspense, useEffect, useMemo, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { BOLLARDS } from './plaza';
import { CORRIDOR_START, DOOR_WALL_Z, LETTERS_Z, OFFICE_Z } from './route';
import type { Materials } from './palette';

/**
 * The Blender models, built in the Claude desktop app and compressed by
 * scripts/optimize-walk-models.mjs into public/walk/models/.
 *
 * The architecture (letters, corridor, bollards, door wall) brings only its
 * shape: the site paints it with its own materials and lights it with the
 * live sun, so its shadows move with the walk and the colours always match
 * the palette. The display stands keep their baked ambient occlusion, and the
 * office keeps its full bake (shown unlit), because it is the warm room you
 * arrive in. Every model has the greybox shape as its fallback while it
 * loads, and for good if it fails to load.
 */

const url = (name: string) => `/walk/models/${name}.glb`;

/** The greybox while a model loads, and for good if it fails. */
class Boundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn('[walk] model failed to load; keeping the greybox', error);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

export function WithModel({ fallback, children }: { fallback: ReactNode; children: ReactNode }) {
  return (
    <Boundary fallback={fallback}>
      <Suspense fallback={fallback}>{children}</Suspense>
    </Boundary>
  );
}

type Part = { geometry: THREE.BufferGeometry; material: THREE.Material; matrix: THREE.Matrix4; cast: boolean };
type Pick = (node: string, material: THREE.Material) => THREE.Material | null;

/** The node a mesh belongs to: Blender's object name. */
function nodeName(o: THREE.Object3D, root: THREE.Object3D) {
  let n = o;
  while (n.parent && n.parent !== root) n = n.parent;
  return n.name;
}

const isGlow = (mat: THREE.Material) => /glow/i.test(mat.name);

/** Every mesh in a model, with its transform inside the model and the material the site paints it with. */
function useParts(name: string, pick: Pick): Part[] {
  const { scene } = useGLTF(url(name));
  return useMemo(() => {
    scene.updateMatrixWorld(true);
    const parts: Part[] = [];
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const material = pick(nodeName(mesh, scene), mesh.material as THREE.Material);
      if (!material) return;
      parts.push({ geometry: mesh.geometry, material, matrix: mesh.matrixWorld.clone(), cast: !(material as THREE.MeshBasicMaterial).isMeshBasicMaterial });
    });
    return parts;
    // `pick` is fixed per model.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);
}

/** Draws a model's parts once per placement, as one instanced mesh per part. */
function Instances({ parts, at }: { parts: Part[]; at: THREE.Matrix4[] }) {
  const meshes = useMemo(
    () =>
      parts.map((p) => {
        const im = new THREE.InstancedMesh(p.geometry, p.material, at.length);
        const m = new THREE.Matrix4();
        at.forEach((place, i) => im.setMatrixAt(i, m.multiplyMatrices(place, p.matrix)));
        im.instanceMatrix.needsUpdate = true;
        im.computeBoundingSphere();
        im.castShadow = p.cast;
        im.receiveShadow = true;
        if (!p.cast) im.userData.noShadow = true;
        return im;
      }),
    [parts, at],
  );
  useEffect(() => () => meshes.forEach((im) => im.dispose()), [meshes]);
  return (
    <>
      {meshes.map((im) => (
        <primitive key={im.uuid} object={im} />
      ))}
    </>
  );
}

const place = (x: number, y: number, z: number, rotY = 0) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY), new THREE.Vector3(1, 1, 1));

// ---------------------------------------------------------------- plaza

export function LettersModel({ m }: { m: Materials }) {
  const parts = useParts('letters-archit', (_n, mat) => (isGlow(mat) ? m.strip : m.graphite));
  // The model is centred in depth; its front face lines up with the greybox's.
  const at = useMemo(() => [place(0, 0, LETTERS_Z - 1.5)], []);
  return <Instances parts={parts} at={at} />;
}

export function BollardsModel({ m }: { m: Materials }) {
  const parts = useParts('bollard', (_n, mat) => (isGlow(mat) ? m.strip : m.frame));
  const at = useMemo(() => BOLLARDS.map(([x, z]) => place(x, 0, z)), []);
  return <Instances parts={parts} at={at} />;
}

// ------------------------------------------------------------- corridor

/** One 6 m slice: a pair of lit brackets, slatted walls and the soffit, repeated to the door wall. */
const SLICE = 6;
export function CorridorModel({ m }: { m: Materials }) {
  const parts = useParts('corridor-slice', (node, mat) => {
    if (isGlow(mat)) return m.strip;
    if (node === 'cs_slats') return m.graphite;
    return m.frame;
  });
  const at = useMemo(() => {
    const list: THREE.Matrix4[] = [];
    for (let z = CORRIDOR_START - SLICE / 2; z - SLICE / 2 >= DOOR_WALL_Z - 2.5; z -= SLICE) list.push(place(0, 0, z));
    return list;
  }, []);
  return <Instances parts={parts} at={at} />;
}

export function DoorWallModel({ m }: { m: Materials }) {
  const handle = useMemo(() => new THREE.MeshStandardMaterial({ color: '#C9CCD1', metalness: 0.7, roughness: 0.3 }), []);
  const parts = useParts('door-wall', (node, mat) => {
    if (isGlow(mat)) return m.strip;
    if (node === 'dw_doors') return m.graphite;
    if (node === 'dw_handles') return handle;
    return m.stone;
  });
  // Its back face sits 0.3 m behind the cross wall's line, as the greybox's does.
  const at = useMemo(() => [place(0, 0, DOOR_WALL_Z - 0.15)], []);
  return <Instances parts={parts} at={at} />;
}

// -------------------------------------------------------------- displays

/** A stand with its baked ambient occlusion, cooled a touch to sit in the site's light. */
function useStand(name: string, color: THREE.Color) {
  return useParts(name, (_n, mat) => {
    // The bake (pale concrete times its occlusion) becomes the occlusion alone:
    // the colour and the sun come from the site, so the stands match the walls.
    const bake = (mat as THREE.MeshStandardMaterial).map;
    const ao = bake?.clone();
    if (ao) {
      ao.colorSpace = THREE.NoColorSpace;
      ao.needsUpdate = true;
    }
    return new THREE.MeshStandardMaterial({ color, aoMap: ao ?? null, aoMapIntensity: 1, roughness: 0.85, metalness: 0 });
  });
}

/** One stand model, drawn in place inside a feature's own group. */
export function Stand({ m, name, rotY = 0, position = [0, 0, 0] }: { m: Materials; name: 'monolith' | 'board-stand' | 'gallery-frame' | 'shelf'; rotY?: number; position?: [number, number, number] }) {
  const parts = useStand(name, (name === 'monolith' ? m.stone : m.frame).color);
  const [x, y, z] = position;
  const at = useMemo(() => [place(x, y, z, rotY)], [x, y, z, rotY]);
  return <Instances parts={parts} at={at} />;
}

// ---------------------------------------------------------------- office

/**
 * The office, as baked in Blender: shown unlit so it looks exactly as it was
 * rendered. The glass stays see-through and the light lines match the rest
 * of the walk.
 */
// Unlit like the rest of the office (its normals are stripped to save bytes).
const officeGlass = new THREE.MeshBasicMaterial({ color: '#F4F6F8', transparent: true, opacity: 0.16, depthWrite: false });

export function OfficeModel({ m }: { m: Materials }) {
  const { scene } = useGLTF(url('office'));
  const room = useMemo(() => {
    const root = scene.clone(true);
    root.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      if (isGlow(mat)) mesh.material = m.strip;
      else if (mat.map) {
        // Sharper at a glancing angle, so the floor's tile joints stay solid lines.
        mat.map.anisotropy = 8;
        mesh.material = new THREE.MeshBasicMaterial({ map: mat.map, toneMapped: false });
      } else if (mat.transparent) mesh.material = officeGlass;
      mesh.userData.noShadow = true;
      mesh.castShadow = false;
      mesh.receiveShadow = false;
    });
    // Lifted 1 cm so its floor never fights the site's floor underneath.
    root.position.set(0, 0.01, OFFICE_Z);
    return root;
  }, [scene, m]);
  return <primitive object={room} />;
}

/**
 * The city and trees outside the office window, as baked. Loaded and shown
 * only once you're near the office: from the plaza they would stand up behind
 * the letters.
 */
export function OfficeBackdrop() {
  const { scene } = useGLTF(url('office-backdrop'));
  const root = useMemo(() => {
    const r = scene.clone(true);
    r.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      // The trees take the walk's haze, which softens them into the distance;
      // the city is far beyond the fog, so it keeps its own baked haze.
      const city = nodeName(mesh, r) === 'bd_city';
      mesh.material = new THREE.MeshBasicMaterial({ map: mat.map, toneMapped: false, fog: !city });
      mesh.userData.noShadow = true;
    });
    r.position.set(0, 0.01, OFFICE_Z);
    return r;
  }, [scene]);
  return <primitive object={root} />;
}

// ---------------------------------------------------------------- mascot

export type MascotMotion = { walking: number; idle: boolean };

/** The companion's Blender model with its idle, walk and wave clips. */
export function MascotModel({ motion }: { motion: { current: MascotMotion } }) {
  const { scene, animations } = useGLTF(url('mascot'));
  const { actions } = useAnimations(animations, scene);
  useEffect(() => {
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.frustumCulled = false; // skinned: its bounds don't follow the pose
    });
  }, [scene]);

  const state = useMemo(() => ({ playing: '', idleSince: 0 }), []);
  useFrame((frame) => {
    const { walking, idle } = motion.current;
    const now = frame.clock.elapsedTime;
    if (!idle) state.idleSince = now;
    // Walking when it moves; when you stop, it turns and waves twice, then breathes.
    const wave = actions.wave;
    const waveFor = wave ? wave.getClip().duration * 2 : 0;
    const want = walking > 0.15 ? 'walk' : idle && now - state.idleSince < waveFor ? 'wave' : 'idle';
    if (want !== state.playing && actions[want]) {
      const next = actions[want]!;
      next.reset().fadeIn(0.25).play();
      if (state.playing) actions[state.playing]?.fadeOut(0.25);
      state.playing = want;
    }
    if (actions.walk) actions.walk.timeScale = 0.6 + walking * 0.8;
  });
  return <primitive object={scene} />;
}

// The backdrop is left out: it loads when you near the office.
['letters-archit', 'bollard', 'corridor-slice', 'door-wall', 'monolith', 'board-stand', 'gallery-frame', 'shelf', 'office', 'mascot'].forEach((n) => useGLTF.preload(url(n)));
