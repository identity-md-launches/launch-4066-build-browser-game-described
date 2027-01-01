// What is drawn over the view on the kit's HUD canvas: markers for the places
// to go, the ring on the ledge a line would catch, the crank's dial, a warning
// while a Magpie is making up his mind, and the edges of the screen.
//
// Everything keeps to the room the kit's own display leaves (see hudroom.ts),
// in its wide, upright and short layouts.
import * as THREE from 'three';
import type { HudLayout } from '../platform/kit/types';
import { hudRoom, keepClear } from './hudroom';
import type { Point } from './layout';

export interface Marker { at: Point; label: string; kind: 'coil' | 'generator' | 'winch' | 'cell' | 'beacon' }

/** A few words that float up from where something happened. */
export interface Pop { at: Point; text: string; life: number }

export interface OverlayState {
  camera: THREE.PerspectiveCamera;
  markers: Marker[];
  juno: Point;
  health: number;
  /** 1 right after a hit, falling to 0. */
  hurt: number;
  /** 1 while the battery is out. */
  cold: number;
  hook: Point | null;
  /** The crank: how far round it is, and the needle and bright band of a surge, both 0 to 1 round the dial. */
  dial: { at: Point; progress: number; needle: number; band: number; width: number; live: boolean } | null;
  notice: number;
  /** 0 to 1: how long the searchlight has had her. */
  watch: number;
  /** A bolt is on its way to where she stands. */
  marked: boolean;
  threats: Array<{ at: Point; heat: number }>;
  pops: Pop[];
  reducedMotion: boolean;
  time: number;
}

const INK = '#f6ead2';
const SHADE = 'rgba(6, 22, 27, 0.72)';
const LINE = '#7ff3e0';
const ALARM = '#ff6a40';
const COLOURS = { coil: '#ffb070', generator: '#ff7d50', winch: '#ff9f7a', cell: '#ffd27a', beacon: '#ffe09a' };
const FONT = '600 13px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif';
const view = new THREE.Vector3();

export function clearOverlay(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

function icon(ctx: CanvasRenderingContext2D, kind: Marker['kind'], x: number, y: number, r: number): void {
  ctx.fillStyle = SHADE;
  ctx.beginPath();
  ctx.arc(x, y, r + 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = COLOURS[kind];
  ctx.fillStyle = COLOURS[kind];
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (kind === 'coil') {
    ctx.arc(x, y, r * 0.8, 0, Math.PI * 2);
    ctx.moveTo(x + r * 0.35, y);
    ctx.arc(x, y, r * 0.35, 0, Math.PI * 2);
    ctx.stroke();
  } else if (kind === 'generator') {
    // A bolt.
    const bolt: Array<[number, number]> = [[0.25, -1], [-0.6, 0.2], [-0.02, 0.2], [-0.25, 1], [0.6, -0.25], [0.02, -0.25]];
    for (const [px, py] of bolt) ctx.lineTo(x + px * r, y + py * r);
    ctx.closePath();
    ctx.fill();
  } else if (kind === 'cell') {
    // A battery, with its cap.
    ctx.strokeRect(x - r * 0.5, y - r * 0.6, r, r * 1.4);
    ctx.fillRect(x - r * 0.22, y - r, r * 0.44, r * 0.3);
    ctx.fillRect(x - r * 0.28, y, r * 0.56, r * 0.6);
  } else if (kind === 'winch') {
    // A cable and the hook that holds it.
    ctx.moveTo(x, y - r);
    ctx.lineTo(x, y);
    ctx.arc(x - r * 0.35, y + r * 0.2, r * 0.45, -0.4, Math.PI * 1.05);
    ctx.stroke();
  } else {
    ctx.arc(x, y, r * 0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    for (let i = 0; i < 6; i += 1) {
      const a = (i / 6) * Math.PI * 2;
      ctx.moveTo(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55);
      ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    }
    ctx.stroke();
  }
}

export function drawOverlay(canvas: HTMLCanvasElement, layout: HudLayout, s: OverlayState): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // The edges of the screen: always a little dark, blue with cold, red when hurt.
  const edge = (rgb: string, a: number, from: number) => {
    const ring = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * from, w / 2, h / 2, Math.hypot(w, h) * 0.55);
    ring.addColorStop(0, `rgba(${rgb}, 0)`);
    ring.addColorStop(1, `rgba(${rgb}, ${a.toFixed(3)})`);
    ctx.fillStyle = ring;
    ctx.fillRect(0, 0, w, h);
  };
  edge('3, 14, 18', 0.42, 0.4);
  if (s.cold > 0) edge('120, 214, 220', 0.3 * s.cold, 0.34);
  const red = Math.max(0, 0.5 - s.health) * 0.64 + (s.reducedMotion ? 0 : s.hurt * 0.45);
  if (red > 0.01) edge('214, 58, 30', Math.min(0.7, red), 0.32);

  const room = hudRoom(layout);
  const { clear } = room;
  const tan = Math.tan((s.camera.fov * Math.PI) / 360);
  const project = (p: Point): { x: number; y: number; ahead: boolean } => {
    view.set(p.x, p.y, p.z).applyMatrix4(s.camera.matrixWorldInverse);
    const depth = Math.max(0.1, Math.abs(view.z));
    return { x: w / 2 + (view.x / (depth * tan * s.camera.aspect)) * (w / 2), y: h / 2 - (view.y / (depth * tan)) * (h / 2), ahead: view.z < -0.1 };
  };

  ctx.save();
  keepClear(ctx, layout);
  ctx.font = FONT;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  const phone = room.shape !== 'wide';
  const size = phone ? 8 : 9;
  const word = (text: string, x: number, y: number) => {
    ctx.lineWidth = 3;
    ctx.strokeStyle = SHADE;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = INK;
    ctx.fillText(text, x, y);
  };
  const arc = (x: number, y: number, r: number, thick: number, colour: string, from: number, to: number) => {
    ctx.lineWidth = thick;
    ctx.strokeStyle = colour;
    ctx.beginPath();
    ctx.arc(x, y, r, from, to);
    ctx.stroke();
  };

  // The ledge the line would catch.
  if (s.hook) {
    const at = project(s.hook);
    if (at.ahead) {
      const spin = s.reducedMotion ? 0 : s.time * 1.4;
      arc(at.x, at.y, 14, 5, SHADE, 0, Math.PI * 2);
      for (let i = 0; i < 3; i += 1) arc(at.x, at.y, 14, 2.5, LINE, spin + (i / 3) * Math.PI * 2, spin + (i / 3) * Math.PI * 2 + 1.4);
      ctx.fillStyle = LINE;
      ctx.beginPath();
      ctx.arc(at.x, at.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // The notice bar has the first row of the clear area to itself.
  const pad = 26;
  const l = clear.l + pad;
  const r = Math.max(l + 1, clear.r - pad);
  const t = clear.t + pad + 14;
  const b = Math.max(t + 1, clear.b - pad - 12);
  const used: Array<[number, number]> = [];
  for (const m of s.markers) {
    const far = Math.hypot(m.at.x - s.juno.x, m.at.y - s.juno.y, m.at.z - s.juno.z);
    const p = project(m.at);
    let { x, y } = p;
    const inside = p.ahead && x > l && x < r && y > t && y < b;
    let angle = 0;
    if (inside && far < 9) continue;
    if (!inside) {
      const cx = (l + r) / 2;
      const cy = (t + b) / 2;
      // Behind her: send it to the side to turn to, low down.
      const dx = p.ahead ? x - cx : (view.x >= 0 ? 1 : -1) * w;
      const dy = p.ahead ? y - cy : h * 0.25;
      angle = Math.atan2(dy, dx);
      const k = 1 / Math.max(Math.abs(Math.cos(angle)) / ((r - l) / 2), Math.abs(Math.sin(angle)) / ((b - t) / 2));
      x = cx + Math.cos(angle) * k;
      y = cy + Math.sin(angle) * k;
    }
    // Two markers never sit on each other: the later one takes the nearest free row.
    const taken = (row: number) => used.some(([ux, uy]) => Math.abs(ux - x) < 66 && Math.abs(uy - row) < 42);
    let row = y;
    for (let tries = 1; tries < 9 && (taken(row) || row < t || row > b); tries += 1) row = y + (tries % 2 === 0 ? -1 : 1) * Math.ceil(tries / 2) * 42;
    if (taken(row) || row < t || row > b) continue;
    y = row;
    used.push([x, y]);
    icon(ctx, m.kind, x, y, size);
    if (!inside) {
      ctx.fillStyle = COLOURS[m.kind];
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(size + 13, 0);
      ctx.lineTo(size + 6, -5);
      ctx.lineTo(size + 6, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    const text = phone || !inside ? `${Math.round(far)} m` : `${m.label}, ${Math.round(far)} m`;
    const half = ctx.measureText(text).width / 2 + 2;
    word(text, Math.max(clear.l + half, Math.min(clear.r - half, x)), y + size + 16);
  }

  let dialAt: { x: number; y: number } | null = null;
  if (s.dial) {
    const at = project(s.dial.at);
    if (at.ahead) {
      const x = Math.max(clear.l + 46, Math.min(clear.r - 46, at.x));
      const y = Math.max(clear.t + 72, Math.min(clear.b - 46, at.y));
      dialAt = { x, y };
      arc(x, y, 26, 9, SHADE, 0, Math.PI * 2);
      arc(x, y, 26, 5, COLOURS.beacon, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, s.dial.progress));
      // The surge: a bright band to catch the needle in.
      const start = -Math.PI / 2;
      const middle = start + s.dial.band * Math.PI * 2;
      const half = s.dial.width * Math.PI;
      arc(x, y, 37, 9, SHADE, 0, Math.PI * 2);
      if (s.dial.live) arc(x, y, 37, 6, LINE, middle - half, middle + half);
      const n = start + s.dial.needle * Math.PI * 2;
      ctx.strokeStyle = s.dial.live ? INK : ALARM;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + Math.cos(n) * 31, y + Math.sin(n) * 31);
      ctx.lineTo(x + Math.cos(n) * 43, y + Math.sin(n) * 43);
      ctx.stroke();
      word(`${Math.round(s.dial.progress * 100)}%`, x, y);
    }
  }

  // A Shrike lining up: a red chevron on it, or at the edge of the view on its side.
  for (const threat of s.threats) {
    const p = project(threat.at);
    let { x, y } = p;
    const inside = p.ahead && x > l && x < r && y > t && y < b;
    const cx = (l + r) / 2;
    const cy = (t + b) / 2;
    const dx = p.ahead ? x - cx : (view.x >= 0 ? 1 : -1) * w;
    const dy = p.ahead ? y - cy : -h * 0.1;
    const angle = inside ? Math.PI / 2 : Math.atan2(dy, dx);
    if (!inside) {
      const k = 1 / Math.max(Math.abs(Math.cos(angle)) / ((r - l) / 2), Math.abs(Math.sin(angle)) / ((b - t) / 2));
      x = cx + Math.cos(angle) * k * 0.86;
      y = cy + Math.sin(angle) * k * 0.86;
    } else y -= 34;
    const beat = threat.heat >= 1 || s.reducedMotion ? 1 : 0.75 + 0.25 * Math.sin(s.time * 24);
    const big = (13 + threat.heat * 6) * beat;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(big, 0);
    ctx.lineTo(-big * 0.7, -big * 0.85);
    ctx.lineTo(-big * 0.25, 0);
    ctx.lineTo(-big * 0.7, big * 0.85);
    ctx.closePath();
    ctx.lineWidth = 5;
    ctx.strokeStyle = SHADE;
    ctx.stroke();
    ctx.fillStyle = threat.heat >= 1 ? ALARM : '#ffb070';
    ctx.fill();
    ctx.restore();
    word(threat.heat >= 1 ? 'Dodge' : 'Shrike', Math.max(clear.l + 26, Math.min(clear.r - 26, x)), inside ? y - big - 10 : y + big + 14);
  }

  // What just happened, rising from where it happened.
  s.pops.forEach((pop, i) => {
    const p = project(pop.at);
    if (!p.ahead || pop.life <= 0) return;
    const half = ctx.measureText(pop.text).width / 2 + 4;
    ctx.globalAlpha = Math.min(1, pop.life * 2);
    const x = Math.max(clear.l + half, Math.min(clear.r - half, p.x));
    let y = p.y - (1.4 - pop.life) * (s.reducedMotion ? 0 : 34) - i * 17;
    // Never through the crank's dial: step out below it.
    if (dialAt && Math.abs(x - dialAt.x) < 46 + half && Math.abs(y - dialAt.y) < 56) y = dialAt.y + 60 + i * 17;
    word(pop.text, x, Math.max(clear.t + 44, Math.min(clear.b - 10, y)));
    ctx.globalAlpha = 1;
  });

  // The top row: a bolt coming, then the searchlight, then a torch. One at a time, worst first.
  const row = (text: string, level: number, hot: boolean) => {
    const wide = Math.min(150, (clear.r - clear.l) * 0.5);
    const x = (clear.l + clear.r) / 2;
    const y = clear.t + 10;
    ctx.fillStyle = SHADE;
    ctx.fillRect(x - wide / 2 - 3, y + 10, wide + 6, 10);
    ctx.fillStyle = hot ? ALARM : '#ffdf9a';
    ctx.fillRect(x - wide / 2, y + 13, wide * Math.min(1, level), 4);
    word(text, x, y);
  };
  if (s.marked) row('Bolt coming, get clear', 1, true);
  else if (s.watch > 0.05) row('In the searchlight', s.watch, s.watch > 0.7);
  else if (s.notice > 0.05) row(s.notice >= 1 ? 'Magpies on to you' : 'In the torchlight', s.notice, s.notice >= 1);
  ctx.restore();
}
