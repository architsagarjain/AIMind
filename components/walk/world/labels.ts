'use client';

import { useEffect, useState } from 'react';
import * as THREE from 'three';

/**
 * Text on the world's boards, drawn to a canvas with the page's own fonts
 * (the next/font families behind --font-inter-tight, --font-inter and
 * --font-dm-mono), so the signage and the HTML panels match exactly and no
 * extra font files are downloaded.
 */

type Family = 'display' | 'body' | 'mono';

const VARS: Record<Family, string> = {
  display: '--font-inter-tight',
  body: '--font-inter',
  mono: '--font-dm-mono',
};

function family(f: Family): string {
  // The walk sets its mono face on its own wrapper; the others are on <html>.
  const scope = document.querySelector('.walk-root') ?? document.documentElement;
  const v = getComputedStyle(scope).getPropertyValue(VARS[f]).trim();
  return v || (f === 'mono' ? 'ui-monospace, monospace' : 'Inter, system-ui, sans-serif');
}

export interface Line {
  text: string;
  /** Font size as a fraction of the card's width. */
  size: number;
  weight?: number;
  family?: Family;
  color?: string;
  /** Space above, as a fraction of the card's width. */
  gap?: number;
  maxLines?: number;
  upper?: boolean;
  tracking?: number;
  /** Horizontal alignment; left by default. */
  align?: 'left' | 'center';
  /** One line, shrunk if needed so it fits inside the padding. */
  fit?: boolean;
}

export interface CardSpec {
  /** Card size in metres; the canvas keeps the aspect. */
  w: number;
  h: number;
  bg?: string;
  /** Padding as a fraction of the width. */
  pad?: number;
  lines: Line[];
  /** Lines pinned to the bottom. */
  footer?: Line[];
  /** A thin accent rule under the first line. */
  rule?: string;
  transparent?: boolean;
  /** Centre the lines vertically (for single-line signage such as the floor wordmarks). */
  middle?: boolean;
}

function wrap(ctx: CanvasRenderingContext2D, text: string, width: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width > width && line) {
      lines.push(line);
      line = w;
      if (lines.length === maxLines) break;
    } else line = next;
  }
  if (lines.length < maxLines && line) lines.push(line);
  if (lines.length === maxLines && words.join(' ') !== lines.join(' ')) {
    let last = lines[maxLines - 1]!;
    while (ctx.measureText(`${last}…`).width > width && last.length > 1) last = last.slice(0, -1);
    lines[maxLines - 1] = `${last.trimEnd()}…`;
  }
  return lines;
}

function setFont(ctx: CanvasRenderingContext2D, l: Line, px: number) {
  ctx.font = `${l.weight ?? 500} ${Math.round(l.size * px)}px ${family(l.family ?? 'body')}`;
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${(l.tracking ?? 0) * l.size * px}px`;
}

export function drawCard(spec: CardSpec, maxPx = 1024): THREE.CanvasTexture {
  const aspect = spec.h / spec.w;
  const W = aspect > 1 ? Math.round(maxPx / aspect) : maxPx;
  const H = Math.round(W * aspect);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  if (!spec.transparent) {
    ctx.fillStyle = spec.bg ?? '#F3F1EC';
    ctx.fillRect(0, 0, W, H);
  }
  const pad = (spec.pad ?? 0.08) * W;
  const inner = W - pad * 2;
  ctx.textBaseline = 'top';

  // Lines marked `fit` shrink until they fit on one row inside the padding.
  const lines = spec.lines.map((l) => {
    if (!l.fit) return l;
    setFont(ctx, l, W);
    const width = ctx.measureText(l.upper ? l.text.toUpperCase() : l.text).width;
    return width > inner ? { ...l, size: (l.size * inner) / width } : l;
  });

  let y = pad;
  if (spec.middle) {
    const block = lines.reduce((h, l) => h + (l.gap ?? 0) * W + l.size * W, 0);
    y = (H - block) / 2;
  }
  lines.forEach((l, i) => {
    setFont(ctx, l, W);
    y += (l.gap ?? 0) * W;
    ctx.fillStyle = l.color ?? '#1A2029';
    ctx.textAlign = l.align === 'center' ? 'center' : 'left';
    const x = l.align === 'center' ? W / 2 : pad;
    const text = l.upper ? l.text.toUpperCase() : l.text;
    const rows = l.fit ? [text] : wrap(ctx, text, inner, l.maxLines ?? 3);
    for (const row of rows) {
      ctx.fillText(row, x, y);
      y += l.size * W * 1.12;
    }
    ctx.textAlign = 'left';
    if (i === 0 && spec.rule) {
      ctx.fillStyle = spec.rule;
      ctx.fillRect(pad, y + 0.012 * W, 0.08 * W, Math.max(2, 0.006 * W));
      y += 0.03 * W;
    }
  });
  if (spec.footer) {
    let fy = H - pad;
    [...spec.footer].reverse().forEach((l) => {
      setFont(ctx, l, W);
      ctx.fillStyle = l.color ?? '#1A2029';
      ctx.textBaseline = 'bottom';
      ctx.fillText(l.upper ? l.text.toUpperCase() : l.text, pad, fy);
      fy -= l.size * W * 1.15 + (l.gap ?? 0) * W;
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** A card texture, drawn once the page fonts have loaded. */
export function useCard(spec: CardSpec, maxPx?: number): THREE.CanvasTexture | null {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
  const key = JSON.stringify(spec);
  useEffect(() => {
    let live = true;
    let made: THREE.CanvasTexture | null = null;
    void document.fonts.ready.then(() => {
      if (!live) return;
      try {
        made = drawCard(spec, maxPx);
        setTex(made);
      } catch (e) {
        console.error('[walk] card failed:', (e as Error).message, spec.lines[0]?.text);
      }
    });
    return () => {
      live = false;
      made?.dispose();
    };
    // The spec is compared by value.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, maxPx]);
  return tex;
}
