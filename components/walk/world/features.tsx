'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useCursor } from '@react-three/drei';
import { articleCards } from '@/content/walk-copy';
import { articlesByDate, plain } from '@/content/articles';
import { heroStats } from '@/content/profile';
import { projects } from '@/content/projects';
import { experience } from '@/content/resume';
import { ACCENT, FACE_LEFT, FACE_RIGHT, type Materials } from './palette';
import { DOOR_WALL_Z } from './route';
import { useCard, usePoster, type CardSpec, type Mark, type PosterSpec } from './labels';
import { DoorWallModel, Stand, WithModel } from './models';

/**
 * What each stop shows inside the world, built from the same content files as
 * the page text: monoliths with the headline numbers, signboards for each
 * role, framed case studies, article cards and the two doors. Boards that
 * lead somewhere open that page on click. Greybox shapes; the art pass
 * replaces the stands and frames with Blender models.
 */

const INK = '#1A2029';
const MUTED = '#646C77';

function Card({ spec, position, rotation = 0, href, lift = 0 }: { spec: CardSpec; position: [number, number, number]; rotation?: number; href?: string; lift?: number }) {
  const tex = useCard(spec);
  const [hover, setHover] = useState(false);
  useCursor(hover && !!href);
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh
        position={[0, spec.h / 2 + lift, 0]}
        onPointerOver={href ? (e) => (e.stopPropagation(), setHover(true)) : undefined}
        onPointerOut={href ? () => setHover(false) : undefined}
        onClick={href ? (e) => (e.stopPropagation(), (window.location.href = href)) : undefined}
      >
        <planeGeometry args={[spec.w, spec.h]} />
        {/* Printed-panel look: unlit, so the text reads the same from any angle. */}
        {tex ? <meshBasicMaterial key={tex.uuid} map={tex} color={hover ? '#ffffff' : '#F4F3F0'} toneMapped={false} /> : <meshBasicMaterial key="wait" transparent opacity={0} />}
      </mesh>
      {/* Hover: a thin accent line under the board. */}
      {href && hover && (
        <mesh position={[0, lift - 0.04, 0.01]}>
          <planeGeometry args={[spec.w, 0.03]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      )}
    </group>
  );
}

/**
 * A poster board. Lit like the rest of the world (so the sun and the fins'
 * shadows fall across it, as on the reference), with a little glow of its
 * own so the words never sink into shade.
 */
function Poster({
  spec,
  position,
  rotation = 0,
  href,
  lift = 0,
  prompt,
}: {
  spec: PosterSpec;
  position: [number, number, number];
  rotation?: number;
  href?: string;
  lift?: number;
  /** Shown over the board on hover, for boards that open a page ("Read article →"). */
  prompt?: string;
}) {
  const tex = usePoster(spec);
  const [hover, setHover] = useState(false);
  useCursor(hover && !!href);
  const board = useRef<THREE.Group>(null);
  // On hover the board leans out toward you a little.
  useFrame((_, dt) => {
    const g = board.current;
    if (!g) return;
    const k = 1 - Math.exp(-dt * 12);
    const want = hover ? 1.045 : 1;
    g.scale.setScalar(g.scale.x + (want - g.scale.x) * k);
    g.position.z += ((hover ? 0.08 : 0) - g.position.z) * k;
  });
  const pillW = Math.min(1.25, spec.w * 0.9);
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <group ref={board} position={[0, spec.h / 2 + lift, 0]}>
        <mesh
          onPointerOver={href ? (e) => (e.stopPropagation(), setHover(true)) : undefined}
          onPointerOut={href ? () => setHover(false) : undefined}
          onClick={href ? (e) => (e.stopPropagation(), (window.location.href = href)) : undefined}
          userData={{ shadow: 'receive' }}
        >
          <planeGeometry args={[spec.w, spec.h]} />
          {tex ? (
            <meshStandardMaterial key={tex.uuid} map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={hover ? 0.75 : 0.5} roughness={0.85} />
          ) : (
            <meshBasicMaterial key="wait" transparent opacity={0} />
          )}
        </mesh>
        {prompt && (
          <group visible={hover} position={[0, -spec.h / 2 + 0.32, 0.03]}>
            <Card
              position={[0, 0, 0]}
              spec={{
                w: pillW,
                h: 0.24,
                bg: ACCENT,
                pad: 0.06,
                middle: true,
                lines: [{ text: prompt, size: 0.085, weight: 600, family: 'body', color: '#ffffff', align: 'center', fit: true }],
              }}
            />
          </group>
        )}
      </group>
      {href && hover && (
        <mesh position={[0, lift - 0.05, 0.09]} userData={{ noShadow: true }}>
          <planeGeometry args={[spec.w, 0.03]} />
          <meshBasicMaterial color={ACCENT} />
        </mesh>
      )}
    </group>
  );
}

const MARKS: Mark[] = ['brackets', 'dots', 'rings', 'bars'];

/** A slim plinth with a warm line at its foot, and a thin back plate. */
function Plinth({ m, w, h, lift }: { m: Materials; w: number; h: number; lift: number }) {
  return (
    <>
      <mesh material={m.stone} position={[0, lift / 2, -0.08]}>
        <boxGeometry args={[w + 0.2, lift, 0.42]} />
      </mesh>
      <mesh material={m.strip} position={[0, lift * 0.35, 0.135]} userData={{ noShadow: true }}>
        <boxGeometry args={[w * 0.6, 0.035, 0.01]} />
      </mesh>
      <mesh material={m.frame} position={[0, lift + h / 2, -0.05]}>
        <boxGeometry args={[w + 0.05, h + 0.05, 0.07]} />
      </mesh>
    </>
  );
}

// ------------------------------------------------------------------ proof

function Proof({ m }: { m: Materials }) {
  // On the left: this stop's text sits on the right (the stops zigzag).
  const spots = [-45.5, -50, -54.5, -59];
  return (
    <>
      {heroStats.map((s, i) => (
        <group key={s.label} position={[-3.4, 0, spots[i]!]} rotation={[0, FACE_LEFT, 0]}>
          <WithModel
            fallback={
              <mesh material={m.stone} position={[0, 2.3, -0.3]}>
                <boxGeometry args={[2.5, 4.6, 0.55]} />
              </mesh>
            }
          >
            <Stand m={m} name="monolith" position={[0, 0, -0.3]} />
          </WithModel>
          <Poster
            position={[0, 0.6, 0.0]}
            spec={{
              w: 2.2,
              h: 3.4,
              kicker: `Proof — 0${i + 1}`,
              title: s.value,
              big: true,
              sub: s.label,
              dark: i % 2 === 1,
              mark: MARKS[(i + 3) % MARKS.length],
            }}
          />
        </group>
      ))}
    </>
  );
}

// ---------------------------------------------------------------- journey

function Journey({ m }: { m: Materials }) {
  return (
    <>
      {experience.map((e, i) => {
        // All on the right: the text panel for this stop sits on the left.
        // Starting a little into the stop, so the proof text has cleared before they come into view.
        const z = -80 - i * 4;
        const now = /present/i.test(e.period);
        const w = 1.5;
        const h = 2.35;
        return (
          <group key={e.org + e.role} position={[3.4, 0, z]} rotation={[0, FACE_RIGHT, 0]}>
            <WithModel fallback={<Plinth m={m} w={w} h={h} lift={0.41} />}>
              <Stand m={m} name="board-stand" />
            </WithModel>
            <Poster
              position={[0, 0, 0.04]}
              lift={0.41}
              spec={{
                w,
                h,
                kicker: `${now ? 'Now' : 'Before'} — ${e.location.split(',')[0]}`,
                title: e.org,
                sub: e.role,
                mark: MARKS[i % 3],
                watermark: now ? 'Now' : 'Before',
                dark: i % 2 === 0,
              }}
            />
          </group>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------- gallery

function Gallery({ m }: { m: Materials }) {
  return (
    <>
      {projects.map((p, i) => {
        // On the left: this stop's text sits on the right.
        const z = -116 - i * 4.6;
        const w = 3.0;
        const h = 1.9;
        const top = p.metrics[0];
        return (
          <group key={p.slug} position={[-3.9, 0, z]} rotation={[0, 1.15, 0]}>
            <WithModel fallback={<Plinth m={m} w={w} h={h} lift={0.86} />}>
              <Stand m={m} name="gallery-frame" />
            </WithModel>
            <Poster
              position={[0, 0, 0.08]}
              lift={0.86}
              href={`/about#${p.slug}`}
              prompt="Open case study →"
              spec={{
                w,
                h,
                kicker: p.subtitle,
                title: p.name,
                sub: top ? `${top.value} ${top.label}` : undefined,
                mark: MARKS[i % MARKS.length],
                cta: 'Case study ↗',
                dark: i % 2 === 1,
              }}
            />
          </group>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------- library

function Library({ m }: { m: Materials }) {
  const list = articlesByDate().slice(0, 6);
  return (
    <>
      {/* A long low shelf on the right, with the articles standing on it. */}
      <WithModel
        fallback={
          <mesh material={m.frame} position={[3.7, 0.45, -158.5]}>
            <boxGeometry args={[1.2, 0.9, 19]} />
          </mesh>
        }
      >
        <Stand m={m} name="shelf" position={[3.7, 0, -158.5]} rotY={Math.PI / 2} />
      </WithModel>
      {list.map((a, i) => (
        <Poster
          key={a.slug}
          position={[3.55, 0.9, -151 - i * 2.9]}
          rotation={FACE_RIGHT - 0.25}
          href={`/articles/${a.slug}`}
          prompt="Read article →"
          spec={{
            w: 1.15,
            h: 1.65,
            kicker: a.category,
            title: articleCards[a.slug]?.line ?? plain(a.title),
            titleRows: 4,
            watermark: String(i + 1).padStart(2, '0'),
            cta: 'Read ↗',
            dark: i % 2 === 0,
          }}
        />
      ))}
    </>
  );
}

// ------------------------------------------------------------------ doors

/**
 * A cross wall before the office: the way through on the left, the two doors
 * on the right, so the text on the left never covers them.
 */
const OPENING = { x: -1.7, w: 2.6, h: 3.9 };
const WALL = { left: -5.6, right: 5.6, h: 4.6, depth: 0.3 };

function DoorWall({ m }: { m: Materials }) {
  const leftEdge = OPENING.x - OPENING.w / 2;
  const rightEdge = OPENING.x + OPENING.w / 2;
  const slabs = [
    { from: WALL.left, to: leftEdge },
    { from: rightEdge, to: WALL.right },
  ];
  return (
    <group position={[0, 0, DOOR_WALL_Z]}>
      {slabs.map((sl) => (
        <mesh key={sl.from} material={m.stone} position={[(sl.from + sl.to) / 2, WALL.h / 2, -WALL.depth / 2]}>
          <boxGeometry args={[sl.to - sl.from, WALL.h, WALL.depth]} />
        </mesh>
      ))}
      <mesh material={m.stone} position={[OPENING.x, (OPENING.h + WALL.h) / 2, -WALL.depth / 2]}>
        <boxGeometry args={[OPENING.w, WALL.h - OPENING.h, WALL.depth]} />
      </mesh>
    </group>
  );
}

/** A door: drawn in code for the greybox; over the Blender wall (`ghost`), only its click area, hover light and sign. */
function Door({ m, x, title, sub, href, prompt, ghost = false }: { m: Materials; x: number; title: string; sub: string; href: string; prompt: string; ghost?: boolean }) {
  const [hover, setHover] = useState(false);
  useCursor(hover);
  return (
    <group position={[x, 0, DOOR_WALL_Z + 0.02]}>
      {/* Frame */}
      {!ghost && (
        <mesh material={m.frame} position={[0, 1.75, -0.05]}>
          <boxGeometry args={[2.1, 3.4, 0.14]} />
        </mesh>
      )}
      <mesh
        position={[0, 1.6, 0.06]}
        onPointerOver={(e) => (e.stopPropagation(), setHover(true))}
        onPointerOut={() => setHover(false)}
        onClick={(e) => (e.stopPropagation(), (window.location.href = href))}
      >
        <boxGeometry args={[1.6, 3.0, 0.06]} />
        {ghost ? <meshBasicMaterial colorWrite={false} depthWrite={false} /> : <meshStandardMaterial color={hover ? '#2A3442' : '#222A35'} roughness={0.6} />}
      </mesh>
      {/* On hover, the same blue prompt the article boards use. */}
      <group visible={hover} position={[0, 1.55, 0.13]}>
        <Card
          position={[0, 0, 0]}
          spec={{
            w: 1.3,
            h: 0.26,
            bg: ACCENT,
            pad: 0.06,
            middle: true,
            lines: [{ text: prompt, size: 0.085, weight: 600, family: 'body', color: '#ffffff', align: 'center', fit: true }],
          }}
        />
      </group>
      {/* Light under the door, brighter on hover. */}
      {(!ghost || hover) && (
        <mesh position={[0, 0.03, 0.12]} userData={{ noShadow: true }}>
          <boxGeometry args={[1.6, 0.04, 0.02]} />
          <meshStandardMaterial color="#E4EEFF" emissive="#E4EEFF" emissiveIntensity={hover ? 3 : 1.2} />
        </mesh>
      )}
      <Card
        position={[0, 3.55, 0.02]}
        spec={{
          w: 2.15,
          h: 0.62,
          bg: '#F3F1EC',
          pad: 0.035,
          lines: [
            { text: title, size: 0.07, weight: 700, family: 'display', color: INK, tracking: -0.02 },
            { text: sub, size: 0.033, family: 'mono', color: MUTED, upper: true, gap: 0.01 },
          ],
        }}
      />
    </group>
  );
}

function Doors({ m, model = false }: { m: Materials; model?: boolean }) {
  return (
    <>
      {model ? <DoorWallModel m={m} /> : <DoorWall m={m} />}
      <Door m={m} ghost={model} x={1.2} title="Hiring?" sub="Founder's Office · Chief of Staff · Strategy" href="/work-with-me#roles" prompt="Hire me →" />
      <Door m={m} ghost={model} x={3.6} title="Consulting?" sub="GTM · Pricing · Unit economics" href="/work-with-me#consulting" prompt="Bring me in →" />
    </>
  );
}

export function Features({ m }: { m: Materials }) {
  return (
    <>
      <Proof m={m} />
      <Journey m={m} />
      <Gallery m={m} />
      <Library m={m} />
      <WithModel fallback={<Doors m={m} />}>
        <Doors m={m} model />
      </WithModel>
    </>
  );
}
