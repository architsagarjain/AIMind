'use client';

import { useState } from 'react';
import { useCursor } from '@react-three/drei';
import { articlesByDate, plain } from '@/content/articles';
import { heroStats } from '@/content/profile';
import { projects } from '@/content/projects';
import { experience } from '@/content/resume';
import { ACCENT, FACE_LEFT, FACE_RIGHT, type Materials } from './palette';
import { DOOR_WALL_Z } from './route';
import { useCard, type CardSpec } from './labels';

/**
 * What each stop shows inside the world, built from the same content files as
 * the page text: monoliths with the headline numbers, signboards for each
 * role, framed case studies, article cards and the two doors. Boards that
 * lead somewhere open that page on click. Greybox shapes; the art pass
 * replaces the stands and frames with Blender models.
 */

const INK = '#1A2029';
const MUTED = '#646C77';
const FAINT = 'rgba(26,32,41,0.13)';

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
        {tex ? (
          <meshBasicMaterial key={tex.uuid} map={tex} color={hover ? '#ffffff' : '#F4F3F0'} toneMapped={false} />
        ) : (
          <meshBasicMaterial key="wait" transparent opacity={0} />
        )}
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

/** A plinth and a back slab, so boards stand rather than float. */
function Stand({ m, w, h, lift }: { m: Materials; w: number; h: number; lift: number }) {
  return (
    <>
      <mesh material={m.stone} position={[0, lift / 2, -0.06]}>
        <boxGeometry args={[w + 0.3, lift, 0.5]} />
      </mesh>
      <mesh material={m.frame} position={[0, lift + h / 2, -0.07]}>
        <boxGeometry args={[w + 0.08, h + 0.08, 0.1]} />
      </mesh>
    </>
  );
}

// ------------------------------------------------------------------ proof

function Proof({ m }: { m: Materials }) {
  // All on the right: the text always sits on the left of the screen.
  const spots = [-45.5, -50, -54.5, -59].map((z) => ({ x: 3.4, z, r: FACE_RIGHT }));
  return (
    <>
      {heroStats.map((s, i) => {
        const p = spots[i]!;
        return (
          <group key={s.label} position={[p.x, 0, p.z]} rotation={[0, p.r, 0]}>
            <mesh material={m.stone} position={[0, 2.3, -0.3]}>
              <boxGeometry args={[2.5, 4.6, 0.55]} />
            </mesh>
            <Card
              position={[0, 0.6, 0.0]}
              spec={{
                w: 2.2,
                h: 3.4,
                bg: '#EFEDE8',
                pad: 0.1,
                lines: [{ text: s.value, size: 0.24, weight: 700, family: 'display', color: INK, tracking: -0.03 }],
                footer: [{ text: s.label, size: 0.058, weight: 500, family: 'mono', color: MUTED, upper: true, tracking: 0.02 }],
              }}
            />
          </group>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------- journey

function Journey({ m }: { m: Materials }) {
  return (
    <>
      {experience.map((e, i) => {
        // All on the right: the text panel for this stop sits on the left.
        const left = false;
        const z = -73 - i * 4;
        const now = /present/i.test(e.period);
        const w = 1.5;
        const h = 2.35;
        return (
          <group key={e.org + e.role} position={[left ? -3.4 : 3.4, 0, z]} rotation={[0, left ? FACE_LEFT : FACE_RIGHT, 0]}>
            <Stand m={m} w={w} h={h} lift={0.35} />
            <Card
              position={[0, 0, 0]}
              lift={0.35}
              spec={{
                w,
                h,
                bg: '#F3F1EC',
                pad: 0.09,
                rule: ACCENT,
                lines: [
                  { text: `${now ? 'Now' : 'Before'} · ${e.location}`, size: 0.052, family: 'mono', color: MUTED, upper: true, tracking: 0.03 },
                  { text: e.org, size: 0.13, weight: 700, family: 'display', color: INK, gap: 0.04, maxLines: 2, tracking: -0.02 },
                  { text: e.role, size: 0.06, weight: 500, color: MUTED, gap: 0.02, maxLines: 3 },
                ],
                footer: [
                  { text: e.period, size: 0.05, family: 'mono', color: MUTED, upper: true },
                  { text: now ? 'Now' : 'Before', size: 0.2, weight: 800, family: 'display', color: FAINT, gap: 0.02, tracking: -0.03 },
                ],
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
        // All on the right, opposite the text.
        const left = false;
        const z = -111 - i * 5.2;
        const w = 3.0;
        const h = 1.9;
        return (
          <group key={p.slug} position={[left ? -3.9 : 3.9, 0, z]} rotation={[0, left ? 1.15 : -1.15, 0]}>
            <Stand m={m} w={w} h={h} lift={0.85} />
            <Card
              position={[0, 0, 0]}
              lift={0.85}
              href={`/about#${p.slug}`}
              spec={{
                w,
                h,
                bg: '#F4F2EE',
                pad: 0.06,
                lines: [
                  { text: p.subtitle, size: 0.028, family: 'mono', color: MUTED, upper: true, tracking: 0.03 },
                  { text: p.name, size: 0.085, weight: 700, family: 'display', color: INK, gap: 0.015, tracking: -0.02 },
                  { text: p.summary, size: 0.03, color: MUTED, gap: 0.015, maxLines: 3 },
                ],
                footer: [
                  { text: p.metrics.map((x) => `${x.value} ${x.label}`).join('   ·   '), size: 0.032, weight: 600, color: INK },
                  { text: 'Open case study →', size: 0.026, family: 'mono', color: ACCENT, upper: true, gap: 0.012 },
                ],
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
      <mesh material={m.frame} position={[3.7, 0.45, -156]}>
        <boxGeometry args={[1.2, 0.9, 19]} />
      </mesh>
      {list.map((a, i) => (
        <Card
          key={a.slug}
          position={[3.55, 0.9, -148 - i * 3.1]}
          rotation={FACE_RIGHT - 0.25}
          href={`/articles/${a.slug}`}
          spec={{
            w: 1.15,
            h: 1.65,
            bg: '#F6F4F0',
            pad: 0.1,
            rule: ACCENT,
            lines: [
              { text: a.category, size: 0.06, family: 'mono', color: MUTED, upper: true, tracking: 0.03 },
              { text: plain(a.title), size: 0.105, weight: 700, family: 'display', color: INK, gap: 0.05, maxLines: 6, tracking: -0.02 },
            ],
            footer: [{ text: 'Read →', size: 0.065, family: 'mono', color: ACCENT, upper: true }],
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

function Door({ m, x, title, sub, href }: { m: Materials; x: number; title: string; sub: string; href: string }) {
  const [hover, setHover] = useState(false);
  useCursor(hover);
  return (
    <group position={[x, 0, DOOR_WALL_Z + 0.02]}>
      {/* Frame */}
      <mesh material={m.frame} position={[0, 1.75, -0.05]}>
        <boxGeometry args={[2.1, 3.4, 0.14]} />
      </mesh>
      <mesh
        position={[0, 1.6, 0.06]}
        onPointerOver={(e) => (e.stopPropagation(), setHover(true))}
        onPointerOut={() => setHover(false)}
        onClick={(e) => (e.stopPropagation(), (window.location.href = href))}
      >
        <boxGeometry args={[1.6, 3.0, 0.06]} />
        <meshStandardMaterial color={hover ? '#2A3442' : '#222A35'} roughness={0.6} />
      </mesh>
      {/* Light under the door, brighter on hover. */}
      <mesh position={[0, 0.03, 0.12]}>
        <boxGeometry args={[1.6, 0.04, 0.02]} />
        <meshStandardMaterial color="#E4EEFF" emissive="#E4EEFF" emissiveIntensity={hover ? 3 : 1.2} />
      </mesh>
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

export function Features({ m }: { m: Materials }) {
  return (
    <>
      <Proof m={m} />
      <Journey m={m} />
      <Gallery m={m} />
      <Library m={m} />
      <DoorWall m={m} />
      <Door m={m} x={1.2} title="Hiring?" sub="Founder's Office · Chief of Staff · Strategy" href="/work-with-me#roles" />
      <Door m={m} x={3.6} title="Consulting?" sub="GTM · Pricing · Unit economics" href="/work-with-me#consulting" />
    </>
  );
}

