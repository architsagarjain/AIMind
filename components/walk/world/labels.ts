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

/** A texture drawn once the page fonts have loaded, redrawn when `key` changes. */
function useDrawn(key: string, draw: () => THREE.CanvasTexture, label?: string): THREE.CanvasTexture | null {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    let live = true;
    let made: THREE.CanvasTexture | null = null;
    // Ask for each face by name: a face nothing on the page has used yet
    // (the mono, early on) isn't fetched until asked, and the canvas would
    // quietly fall back to a serif.
    const faces = (['display', 'body', 'mono'] as Family[]).flatMap((f) => [`500 32px ${family(f)}`, `700 32px ${family(f)}`]);
    void Promise.all(faces.map((f) => document.fonts.load(f).catch(() => null)))
      .then(() => document.fonts.ready)
      .then(() => {
        if (!live) return;
        try {
          made = draw();
          setTex(made);
        } catch (e) {
          console.error('[walk] card failed:', (e as Error).message, label);
        }
      });
    return () => {
      live = false;
      made?.dispose();
    };
    // Redrawn only when the spec (folded into `key`) changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return tex;
}

/** A card texture, drawn once the page fonts have loaded. */
export function useCard(spec: CardSpec, maxPx?: number): THREE.CanvasTexture | null {
  return useDrawn(JSON.stringify([spec, maxPx]), () => drawCard(spec, maxPx), spec.lines[0]?.text);
}

// ----------------------------------------------------------------- posters

/**
 * The boards along the corridor, after the reference: a quiet matte poster
 * with a small kicker and a blue tick, one bold name, one short line, a line
 * drawing, a large faded word at the foot and a warm edge along the bottom.
 * Little text, lots of air: the page panel carries the detail.
 */
export type Mark = 'brackets' | 'dots' | 'rings' | 'bars' | 'none';

export interface PosterSpec {
  w: number;
  h: number;
  kicker: string;
  title: string;
  /** One short line under the title. */
  sub?: string;
  /** Show the title as a big number (the proof boards). */
  big?: boolean;
  /** Lines the title may wrap to (2 by default); longer titles wrap at a smaller size. */
  titleRows?: number;
  mark?: Mark;
  /** The large faded word at the foot. */
  watermark?: string;
  /** A small call to action at the foot, for boards that open a page. */
  cta?: string;
  /** A graphite board with light type, instead of a pale one. */
  dark?: boolean;
}

const P_BLUE = '#2F5BFF';
const P_WARM = '#EDB062';

/** Light boards (pale concrete) and dark ones (graphite), alternated along the walk for contrast. */
const POSTER_TONES = {
  light: { ink: '#141D2B', rgb: '20,29,43', muted: '#5B6370', bg: ['#F4F3F1', '#E2E2E1'] },
  dark: { ink: '#F3F1EC', rgb: '243,241,236', muted: '#A3AAB5', bg: ['#232D3C', '#131A25'] },
};
let C = POSTER_TONES.light;

function font(ctx: CanvasRenderingContext2D, weight: number, px: number, f: Family, tracking = 0) {
  ctx.font = `${weight} ${Math.round(px)}px ${family(f)}`;
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${tracking * px}px`;
}

/** Shrinks a size until `text` fits `width` on one line. */
function fitSize(ctx: CanvasRenderingContext2D, text: string, px: number, width: number, weight: number, f: Family, tracking = 0) {
  font(ctx, weight, px, f, tracking);
  const w = ctx.measureText(text).width;
  return w > width ? (px * width) / w : px;
}

function drawMark(ctx: CanvasRenderingContext2D, mark: Mark, cx: number, cy: number, size: number, seed: number) {
  const lw = Math.max(2, size * 0.018);
  ctx.lineCap = 'round';
  if (mark === 'brackets') {
    // Nested rounded brackets facing each other, ink and warm, with a dot between.
    for (let i = 0; i < 4; i++) {
      const s = size * (1 - i * 0.2);
      const hh = s * 0.62;
      const r = s * 0.16;
      const x = s * 0.48;
      ctx.strokeStyle = i % 2 ? P_WARM : C.ink;
      ctx.globalAlpha = 1 - i * 0.12;
      ctx.lineWidth = lw;
      for (const side of [-1, 1]) {
        const ex = cx + side * x;
        const ix = ex - side * s * 0.14;
        ctx.beginPath();
        ctx.moveTo(ix, cy - hh);
        ctx.lineTo(ex - side * r, cy - hh);
        ctx.quadraticCurveTo(ex, cy - hh, ex, cy - hh + r);
        ctx.lineTo(ex, cy + hh - r);
        ctx.quadraticCurveTo(ex, cy + hh, ex - side * r, cy + hh);
        ctx.lineTo(ix, cy + hh);
        ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    ctx.setLineDash([lw * 1.5, lw * 2.5]);
    ctx.strokeStyle = `rgba(${C.rgb},0.35)`;
    ctx.lineWidth = lw * 0.6;
    ctx.beginPath();
    ctx.moveTo(cx, cy - size * 0.5);
    ctx.lineTo(cx, cy + size * 0.5);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = P_BLUE;
    ctx.fillRect(cx - lw * 1.4, cy - lw * 2.2, lw * 2.8, lw * 4.4);
  } else if (mark === 'dots') {
    // A quiet dot grid with one blue dot.
    const cols = 9;
    const rows = 7;
    const gap = size / cols;
    const hot = seed % (cols * rows);
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        ctx.fillStyle = i === hot ? P_BLUE : `rgba(${C.rgb},0.28)`;
        const rad = i === hot ? lw * 1.6 : lw * 0.8;
        ctx.beginPath();
        ctx.arc(cx + (c - (cols - 1) / 2) * gap, cy + (r - (rows - 1) / 2) * gap, rad, 0, Math.PI * 2);
        ctx.fill();
      }
  } else if (mark === 'rings') {
    // Concentric arcs, open on one side, the outer one warm.
    for (let i = 0; i < 5; i++) {
      const rad = size * (0.5 - i * 0.09);
      ctx.strokeStyle = i === 0 ? P_WARM : C.ink;
      ctx.globalAlpha = i === 0 ? 1 : 0.75 - i * 0.1;
      ctx.lineWidth = lw;
      const start = -Math.PI * 0.35 + i * 0.25 + seed * 0.4;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, start, start + Math.PI * 1.55);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = P_BLUE;
    ctx.beginPath();
    ctx.arc(cx, cy, lw * 1.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (mark === 'bars') {
    // Rising bars, outlined, the last one solid blue.
    const n = 5;
    const bw = (size * 0.9) / (n * 1.6);
    for (let i = 0; i < n; i++) {
      const h = size * (0.22 + (i / (n - 1)) * 0.7);
      const x = cx - (size * 0.9) / 2 + i * bw * 1.6;
      const y = cy + size * 0.45 - h;
      ctx.lineWidth = lw;
      if (i === n - 1) {
        ctx.fillStyle = P_BLUE;
        ctx.fillRect(x, y, bw, h);
      } else {
        ctx.strokeStyle = i % 2 ? `rgba(${C.rgb},0.55)` : P_WARM;
        ctx.strokeRect(x, y, bw, h);
      }
    }
    ctx.fillStyle = `rgba(${C.rgb},0.3)`;
    ctx.fillRect(cx - size * 0.5, cy + size * 0.45 + lw, size, lw * 0.7);
  }
}

export function drawPoster(spec: PosterSpec, maxPx = 1024): THREE.CanvasTexture {
  C = POSTER_TONES[spec.dark ? 'dark' : 'light'];
  const aspect = spec.h / spec.w;
  const W = aspect > 1 ? Math.round(maxPx / aspect) : maxPx;
  const H = Math.round(W * aspect);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const landscape = W > H;
  // The text column: the whole card, or the left half of a landscape one.
  const pad = (landscape ? 0.055 : 0.09) * W;
  const colW = landscape ? W * 0.5 - pad * 1.2 : W - pad * 2;
  const unit = landscape ? H : W; // type scales with the short side

  // Matte panel: a soft top-to-bottom falloff, as if lit from above.
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, C.bg[0]!);
  bg.addColorStop(1, C.bg[1]!);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  ctx.textBaseline = 'top';

  let y = pad;
  // Kicker and tick.
  font(ctx, 500, unit * 0.042, 'mono', 0.02);
  ctx.fillStyle = C.muted;
  ctx.fillText(spec.kicker, pad, y);
  y += unit * 0.042 * 1.5;
  ctx.fillStyle = P_BLUE;
  ctx.fillRect(pad, y, unit * 0.06, Math.max(2, unit * 0.006));
  y += unit * (spec.big ? 0.06 : 0.07);

  // Title: one or two lines, shrunk to fit.
  const many = (spec.titleRows ?? 2) > 2;
  const tSize = spec.big ? unit * 0.27 : unit * (many ? 0.1 : landscape ? 0.11 : 0.12);
  font(ctx, 700, tSize, 'display', -0.025);
  const words = spec.title.split(' ');
  let rows = [spec.title];
  if (many) {
    rows = wrap(ctx, spec.title, colW, spec.titleRows!);
  } else if (!spec.big && ctx.measureText(spec.title).width > colW && words.length > 1) {
    // Split into the two most even lines.
    let best = 1;
    let bestW = Infinity;
    for (let i = 1; i < words.length; i++) {
      const a = ctx.measureText(words.slice(0, i).join(' ')).width;
      const b = ctx.measureText(words.slice(i).join(' ')).width;
      if (Math.max(a, b) < bestW) {
        bestW = Math.max(a, b);
        best = i;
      }
    }
    rows = [words.slice(0, best).join(' '), words.slice(best).join(' ')];
  }
  const widest = rows.reduce((m, r) => Math.max(m, ctx.measureText(r).width), 0);
  const tFit = widest > colW ? (tSize * colW) / widest : tSize;
  font(ctx, 700, tFit, 'display', -0.025);
  ctx.fillStyle = C.ink;
  for (const r of rows) {
    ctx.fillText(r, pad, y);
    y += tFit * (many ? 1.1 : 1.04);
  }

  // One short line.
  if (spec.sub) {
    y += unit * 0.025;
    const sSize = fitSize(ctx, spec.sub, unit * 0.05, colW, 500, 'body');
    font(ctx, 500, sSize, 'body');
    ctx.fillStyle = C.muted;
    ctx.fillText(spec.sub, pad, y);
    y += sSize * 1.3;
  }

  // Watermark at the foot, faint and big.
  const foot = H - Math.max(4, unit * 0.014);
  let wmTop = foot;
  if (spec.watermark) {
    const wmW = landscape ? W - pad * 2 : W - pad * 1.2;
    const wSize = fitSize(ctx, spec.watermark, unit * (landscape ? 0.34 : 0.3), wmW, 800, 'display', -0.03);
    font(ctx, 800, wSize, 'display', -0.03);
    ctx.fillStyle = `rgba(${C.rgb},0.09)`;
    ctx.textBaseline = 'alphabetic';
    const base = foot - unit * 0.03;
    ctx.textAlign = landscape ? 'right' : 'left';
    ctx.fillText(spec.watermark, landscape ? W - pad : pad * 0.6, base);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    wmTop = base - wSize * 0.78;
  }

  // Call to action, small, above the foot.
  if (spec.cta) {
    font(ctx, 500, unit * 0.038, 'mono', 0.04);
    ctx.fillStyle = P_BLUE;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(spec.cta.toUpperCase(), pad, landscape ? H - pad : wmTop - unit * 0.03);
    ctx.textBaseline = 'top';
    if (!landscape) wmTop -= unit * 0.07;
  }

  // The line drawing: under the text on a portrait card, on the right of a landscape one.
  const mark = spec.mark ?? 'none';
  if (mark !== 'none') {
    const seed = [...spec.title].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);
    if (landscape) {
      const size = H * 0.55;
      drawMark(ctx, mark, W * 0.75, H * 0.45, size, seed);
    } else {
      const top = y + unit * 0.06;
      const bottom = wmTop - unit * 0.04;
      const size = Math.min(colW * 0.72, bottom - top);
      if (size > unit * 0.18) drawMark(ctx, mark, W / 2, (top + bottom) / 2, size, seed);
    }
  }

  // Warm edge along the bottom, like the light lines in the corridor.
  ctx.fillStyle = P_WARM;
  ctx.fillRect(0, H - Math.max(4, unit * 0.014), W, Math.max(4, unit * 0.014));

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function usePoster(spec: PosterSpec, maxPx?: number): THREE.CanvasTexture | null {
  return useDrawn(JSON.stringify([spec, maxPx]), () => drawPoster(spec, maxPx), spec.title);
}
