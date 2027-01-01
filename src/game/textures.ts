// Every surface in the game is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { makeRng } from './layout';

export interface Skin { map: THREE.CanvasTexture; bump: THREE.CanvasTexture }
export interface FacadeSkin extends Skin { glow: THREE.CanvasTexture; rough: THREE.CanvasTexture }

function finish(canvas: HTMLCanvasElement, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function brush(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

const grey = (v: number): string => { const n = Math.max(0, Math.min(255, Math.round(v))); return `rgb(${n}, ${n}, ${n})`; };

/** Dirt, stains and grain over whatever is already painted. Wraps at the edges. */
function weather(ctx: CanvasRenderingContext2D, size: number, seed: number, strength: number, light = 0): void {
  const rand = makeRng(seed);
  for (let i = 0; i < 90; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    const r = size * (0.03 + rand() * 0.13);
    const tone = rand() < light ? '255, 240, 220' : '6, 10, 14';
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox + r < 0 || x + ox - r > size || y + oy + r < 0 || y + oy - r > size) continue;
        const spot = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        spot.addColorStop(0, `rgba(${tone}, ${(strength * (0.3 + rand() * 0.7)).toFixed(3)})`);
        spot.addColorStop(1, `rgba(${tone}, 0)`);
        ctx.fillStyle = spot;
        ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
  }
  for (let i = 0; i < size * 14; i += 1) {
    ctx.fillStyle = rand() < 0.5 ? `rgba(0, 0, 0, ${strength * 0.55})` : `rgba(255, 255, 255, ${strength * 0.3})`;
    ctx.fillRect(rand() * size, rand() * size, 1 + rand() * 1.6, 1 + rand() * 1.6);
  }
}

/** Eight floors of eight windows, 24 m wide and 28 m tall. 0 is brick, 1 is glass and copper, 2 is cast panels. */
export function facadeSkin(kit: Kit, style: number, seed: number): FacadeSkin {
  const size = 1024;
  const rand = makeRng(seed);
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const glow = kit.canvas2d(size, size);
  const rough = kit.canvas2d(size, size);
  const c = brush(colour);
  const b = brush(height);
  const g = brush(glow);
  const r = brush(rough);
  c.fillStyle = style === 0 ? '#8a5e4c' : style === 1 ? '#4d7a78' : '#8b8c84';
  c.fillRect(0, 0, size, size);
  b.fillStyle = grey(150);
  b.fillRect(0, 0, size, size);
  g.fillStyle = '#000000';
  g.fillRect(0, 0, size, size);
  r.fillStyle = grey(style === 1 ? 120 : 225);
  r.fillRect(0, 0, size, size);
  if (style === 0) {
    for (let y = 0; y < size; y += 8) {
      for (let x = (y / 8) % 2 === 0 ? 0 : -10; x < size; x += 20) {
        const v = rand();
        c.fillStyle = `rgba(${v < 0.5 ? '40, 14, 10' : '210, 150, 120'}, ${(rand() * 0.22).toFixed(3)})`;
        c.fillRect(x, y, 19, 7);
        b.fillStyle = grey(150 + v * 30);
        b.fillRect(x, y, 19, 7);
      }
      b.fillStyle = grey(100);
      b.fillRect(0, y + 7, size, 1);
    }
  }
  weather(c, size, seed + 3, 0.16, 0.25);
  const step = size / 8;
  for (let row = 0; row < 8; row += 1) {
    // A band between floors.
    const band = style === 1 ? 'rgba(180, 108, 62, 0.9)' : style === 0 ? 'rgba(206, 188, 160, 0.55)' : 'rgba(46, 52, 54, 0.55)';
    c.fillStyle = band;
    c.fillRect(0, row * step, size, style === 0 ? 7 : 10);
    b.fillStyle = grey(style === 2 ? 70 : 230);
    b.fillRect(0, row * step, size, style === 0 ? 7 : 10);
    for (let col = 0; col < 8; col += 1) {
      const pad = style === 1 ? 8 : style === 0 ? 34 : 22;
      const x = col * step + pad;
      const y = row * step + (style === 1 ? 14 : 28);
      const w = step - pad * 2;
      const h = step - (style === 1 ? 20 : 50);
      c.fillStyle = style === 0 ? '#cdbb9c' : style === 1 ? '#a8693f' : '#55595a';
      c.fillRect(x - 5, y - 5, w + 10, h + 12);
      b.fillStyle = grey(225);
      b.fillRect(x - 5, y - 5, w + 10, h + 12);
      const pane = c.createLinearGradient(x, y, x + w, y + h);
      pane.addColorStop(0, '#16292f');
      pane.addColorStop(0.5, '#0b161b');
      pane.addColorStop(1, '#1d3a40');
      c.fillStyle = pane;
      c.fillRect(x, y, w, h);
      b.fillStyle = grey(40);
      b.fillRect(x, y, w, h);
      r.fillStyle = grey(45);
      r.fillRect(x, y, w, h);
      if (rand() < 0.62) {
        const warm = ['255, 190, 104', '255, 214, 150', '255, 168, 92', '190, 236, 224'][Math.floor(rand() * 4)];
        const power = 0.45 + rand() * 0.55;
        const shine = g.createLinearGradient(x, y, x, y + h);
        shine.addColorStop(0, `rgba(${warm}, ${power.toFixed(2)})`);
        shine.addColorStop(1, `rgba(${warm}, ${(power * 0.45).toFixed(2)})`);
        g.fillStyle = shine;
        g.fillRect(x, y, w, h);
        g.fillStyle = 'rgba(0, 0, 0, 0.7)';
        const curtain = rand();
        if (curtain < 0.35) g.fillRect(x, y, w, h * (0.2 + rand() * 0.4));
        else if (curtain < 0.6) { g.fillRect(x, y, w * 0.22, h); g.fillRect(x + w * 0.78, y, w * 0.22, h); }
      }
      c.fillStyle = style === 0 ? '#cdbb9c' : style === 1 ? '#7c4c30' : '#3c4244';
      g.fillStyle = '#000000';
      b.fillStyle = grey(170);
      const bars: Array<[number, number, number, number]> = style === 1
        ? [[x + w / 3 - 1, y, 3, h], [x + (w * 2) / 3 - 1, y, 3, h]]
        : [[x + w / 2 - 2, y, 4, h], [x, y + h * 0.45, w, 4]];
      for (const [bx, by, bw, bh] of bars) { c.fillRect(bx, by, bw, bh); g.fillRect(bx, by, bw, bh); b.fillRect(bx, by, bw, bh); }
      const drip = c.createLinearGradient(0, y + h, 0, y + h + 26);
      drip.addColorStop(0, 'rgba(8, 12, 14, 0.4)');
      drip.addColorStop(1, 'rgba(8, 12, 14, 0)');
      c.fillStyle = drip;
      c.fillRect(x, y + h + 7, w, 20);
    }
  }
  return { map: finish(colour, true), bump: finish(height, false), glow: finish(glow, true), rough: finish(rough, false) };
}

/** The three kinds of roof: 0 is rolled tar paper, 1 is small pavers, 2 is gravel crossed by duckboards. 14 m a side. */
export function roofSkin(kit: Kit, kind: number): Skin & { rough: THREE.CanvasTexture } {
  const size = 1024;
  const rand = makeRng(77 + kind * 31);
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const rough = kit.canvas2d(size, size);
  const c = brush(colour);
  const b = brush(height);
  const r = brush(rough);
  c.fillStyle = kind === 0 ? '#565f60' : kind === 1 ? '#77786f' : '#6f736c';
  c.fillRect(0, 0, size, size);
  b.fillStyle = grey(128);
  b.fillRect(0, 0, size, size);
  r.fillStyle = grey(kind === 0 ? 205 : 232);
  r.fillRect(0, 0, size, size);
  const grain = (amount: number, big: number, strength: number) => {
    for (let i = 0; i < amount; i += 1) {
      const x = rand() * size;
      const y = rand() * size;
      const v = rand();
      const s = big * (0.6 + rand() * 0.8);
      c.fillStyle = v < 0.5 ? `rgba(20, 28, 32, ${strength})` : `rgba(206, 206, 190, ${strength * 0.7})`;
      c.fillRect(x, y, s, s);
      b.fillStyle = grey(85 + v * 110);
      b.fillRect(x, y, s, s);
    }
  };
  if (kind === 0) {
    grain(11000, 2, 0.16);
    // Strips a little over a metre wide, lapped and sealed with tar.
    const strip = size / 12;
    for (let i = 0; i < 12; i += 1) {
      const x = i * strip;
      const tone = rand();
      c.fillStyle = `rgba(${tone < 0.5 ? '18, 26, 30' : '176, 184, 176'}, ${(0.05 + rand() * 0.1).toFixed(3)})`;
      c.fillRect(x, 0, strip, size);
      c.fillStyle = 'rgba(14, 20, 23, 0.75)';
      c.fillRect(x, 0, 5, size);
      b.fillStyle = grey(205);
      b.fillRect(x, 0, 6, size);
      r.fillStyle = grey(95);
      r.fillRect(x, 0, 6, size);
      const y = rand() * size;
      c.fillRect(x, y, strip, 5);
      b.fillRect(x, y, strip, 6);
    }
    // Mends, in newer paper or silver paint.
    for (let i = 0; i < 9; i += 1) {
      const w = 40 + rand() * 90;
      const h = 40 + rand() * 90;
      const x = rand() * (size - w);
      const y = rand() * (size - h);
      const silver = rand() < 0.35;
      c.fillStyle = silver ? 'rgba(188, 198, 196, 0.6)' : 'rgba(30, 38, 42, 0.7)';
      c.fillRect(x, y, w, h);
      b.fillStyle = grey(165);
      b.fillRect(x, y, w, h);
      r.fillStyle = grey(silver ? 110 : 170);
      r.fillRect(x, y, w, h);
      c.strokeStyle = 'rgba(12, 17, 20, 0.7)';
      c.lineWidth = 4;
      c.strokeRect(x, y, w, h);
    }
  } else if (kind === 1) {
    // Square pavers, seventy centimetres across, no two quite the same.
    const tile = size / 20;
    for (let y = 0; y < 20; y += 1) {
      for (let x = 0; x < 20; x += 1) {
        const v = rand();
        c.fillStyle = v < 0.1 ? 'rgba(150, 92, 66, 0.42)' : v < 0.5 ? `rgba(24, 32, 36, ${(rand() * 0.3).toFixed(3)})` : `rgba(226, 220, 200, ${(rand() * 0.16).toFixed(3)})`;
        c.fillRect(x * tile + 2, y * tile + 2, tile - 4, tile - 4);
        b.fillStyle = grey(140 + v * 50);
        b.fillRect(x * tile + 3, y * tile + 3, tile - 6, tile - 6);
        r.fillStyle = grey(180 + rand() * 60);
        r.fillRect(x * tile + 2, y * tile + 2, tile - 4, tile - 4);
      }
    }
    for (let i = 0; i <= 20; i += 1) {
      c.fillStyle = 'rgba(18, 24, 26, 0.6)';
      c.fillRect(i * tile - 2, 0, 4, size);
      c.fillRect(0, i * tile - 2, size, 4);
    }
    grain(6000, 2, 0.14);
  } else {
    grain(26000, 3.4, 0.3);
    // Duckboards: a way across for whoever mends the roof.
    for (let y = 0; y < size; y += 16) {
      c.fillStyle = rand() < 0.5 ? '#6d5a42' : '#7d6a4e';
      c.fillRect(size * 0.2, y, 96, 11);
      b.fillStyle = grey(225);
      b.fillRect(size * 0.2, y, 96, 11);
      r.fillStyle = grey(150);
      r.fillRect(size * 0.2, y, 96, 11);
    }
  }
  weather(c, size, 78 + kind, 0.17, 0.2);
  // Standing water: dark, flat and nearly a mirror.
  const pools = kind === 2 ? 4 : 6;
  for (let i = 0; i < pools; i += 1) {
    const x = rand() * size;
    const y = rand() * size;
    for (let k = 0; k < 9; k += 1) {
      const px = x + (rand() - 0.5) * 190;
      const py = y + (rand() - 0.5) * 110;
      const pr = 18 + rand() * 62;
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          if (px + ox + pr < 0 || px + ox - pr > size || py + oy + pr < 0 || py + oy - pr > size) continue;
          const pool = (ctx: CanvasRenderingContext2D, rgb: string, strength: number) => {
            const g = ctx.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, pr);
            g.addColorStop(0, `rgba(${rgb}, ${strength})`);
            g.addColorStop(0.35, `rgba(${rgb}, ${strength * 0.8})`);
            g.addColorStop(0.7, `rgba(${rgb}, ${strength * 0.3})`);
            g.addColorStop(1, `rgba(${rgb}, 0)`);
            ctx.fillStyle = g;
            ctx.fillRect(px + ox - pr, py + oy - pr, pr * 2, pr * 2);
          };
          pool(c, '17, 27, 31', 0.42);
          pool(b, '150, 150, 150', 0.5);
          pool(r, '74, 74, 74', 0.6);
        }
      }
    }
  }
  return { map: finish(colour, true), bump: finish(height, false), rough: finish(rough, false) };
}

/** Ribbed, scuffed sheet metal in pale grey, to be tinted by the mesh. */
let metalMade: Skin | null = null;
export function metalSkin(kit: Kit): Skin {
  if (metalMade) return metalMade;
  const size = 256;
  const rand = makeRng(12);
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const c = brush(colour);
  const b = brush(height);
  c.fillStyle = '#d6d3cb';
  c.fillRect(0, 0, size, size);
  for (let x = 0; x < size; x += 1) {
    const v = 0.5 + 0.5 * Math.sin((x / size) * Math.PI * 16);
    b.fillStyle = grey(90 + v * 120);
    b.fillRect(x, 0, 1, size);
    c.fillStyle = `rgba(20, 26, 30, ${(0.22 * (1 - v)).toFixed(3)})`;
    c.fillRect(x, 0, 1, size);
  }
  for (let i = 0; i < 70; i += 1) {
    c.strokeStyle = `rgba(${rand() < 0.5 ? '255, 250, 240' : '40, 30, 26'}, ${(rand() * 0.3).toFixed(3)})`;
    c.lineWidth = 0.6 + rand();
    c.beginPath();
    const x = rand() * size;
    const y = rand() * size;
    c.moveTo(x, y);
    c.lineTo(x + (rand() - 0.5) * 60, y + (rand() - 0.5) * 24);
    c.stroke();
  }
  weather(c, size, 13, 0.14, 0.2);
  metalMade = { map: finish(colour, true), bump: finish(height, false) };
  return metalMade;
}

/** Woven cloth in near white, to be tinted. */
let clothMade: Skin | null = null;
export function clothSkin(kit: Kit): Skin {
  if (clothMade) return clothMade;
  const size = 128;
  const colour = kit.canvas2d(size, size);
  const height = kit.canvas2d(size, size);
  const c = brush(colour);
  const b = brush(height);
  c.fillStyle = '#ece8e0';
  c.fillRect(0, 0, size, size);
  b.fillStyle = grey(128);
  b.fillRect(0, 0, size, size);
  for (let i = 0; i < size; i += 4) {
    c.fillStyle = 'rgba(40, 40, 46, 0.13)';
    c.fillRect(i, 0, 1.5, size);
    c.fillRect(0, i, size, 1.5);
    b.fillStyle = 'rgba(20, 20, 20, 0.5)';
    b.fillRect(i, 0, 1.5, size);
    b.fillRect(0, i, size, 1.5);
  }
  weather(c, size, 41, 0.08, 0.3);
  clothMade = { map: finish(colour, true), bump: finish(height, false) };
  return clothMade;
}

/** The sailcloth of the wing: broad coral and cream stripes with stitched seams. */
export function sailTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const c = brush(canvas);
  for (let i = 0; i < 8; i += 1) {
    c.fillStyle = i % 2 === 0 ? '#ef6a45' : '#f6ead2';
    c.fillRect((i * size) / 8, 0, size / 8, size);
    c.fillStyle = 'rgba(60, 30, 24, 0.55)';
    for (let y = 0; y < size; y += 8) c.fillRect((i * size) / 8, y, 1.5, 5);
  }
  weather(c, size, 5, 0.06, 0.4);
  return finish(canvas, true);
}

/** One city block of street, seen from far above: roads round the edge, a pavement, and pools of lamp light. */
export function streetSkin(kit: Kit): { map: THREE.CanvasTexture; glow: THREE.CanvasTexture } {
  const size = 512;
  const colour = kit.canvas2d(size, size);
  const glow = kit.canvas2d(size, size);
  const c = brush(colour);
  const g = brush(glow);
  c.fillStyle = '#2f3b40';
  c.fillRect(0, 0, size, size);
  c.fillStyle = '#5a6260';
  c.fillRect(64, 64, size - 128, size - 128);
  c.fillStyle = '#c9b98a';
  for (let i = 0; i < size; i += 32) { c.fillRect(i, 0, 16, 3); c.fillRect(0, i, 3, 16); c.fillRect(i, size - 3, 16, 3); c.fillRect(size - 3, i, 3, 16); }
  weather(c, size, 9, 0.2, 0.1);
  g.fillStyle = '#000000';
  g.fillRect(0, 0, size, size);
  for (let i = 0; i < 4; i += 1) {
    for (const [x, y] of [[64 + i * 128, 52], [64 + i * 128, size - 52], [52, 64 + i * 128], [size - 52, 64 + i * 128]]) {
      const pool = g.createRadialGradient(x, y, 0, x, y, 62);
      pool.addColorStop(0, 'rgba(255, 214, 150, 1)');
      pool.addColorStop(0.12, 'rgba(255, 176, 96, 0.7)');
      pool.addColorStop(1, 'rgba(255, 150, 70, 0)');
      g.fillStyle = pool;
      g.fillRect(x - 62, y - 62, 124, 124);
    }
  }
  return { map: finish(colour, true), glow: finish(glow, true) };
}

/** Long low ripples for the harbour. */
export function rippleTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const c = brush(canvas);
  const image = c.createImageData(size, size);
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const u = (x / size) * Math.PI * 2;
      const v = (y / size) * Math.PI * 2;
      const h = Math.sin(u * 3 + Math.sin(v * 2) * 1.4) + Math.sin(v * 5 + Math.sin(u * 2) * 1.8) * 0.8 + Math.sin(u * 7 - v * 6) * 0.4;
      const n = Math.max(0, Math.min(255, 128 + h * 44));
      const o = (y * size + x) * 4;
      image.data[o] = n; image.data[o + 1] = n; image.data[o + 2] = n; image.data[o + 3] = 255;
    }
  }
  c.putImageData(image, 0, 0);
  return finish(canvas, false);
}

/** Rooftop signs for businesses of Halden Quay. */
export function signTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(512, 512);
  const c = brush(canvas);
  const names: Array<[string, string, string]> = [
    ['PELL & DAUGHTERS', '#12393d', '#ffd08a'], ['QUAY LAUNDRY', '#6e2f22', '#ffe9c8'],
    ['TALLOW TEA', '#d8c69c', '#7a2f20'], ['NIGHT FERRY', '#0f2630', '#8ff0dc'],
  ];
  names.forEach(([name, back, ink], i) => {
    c.fillStyle = back;
    c.fillRect(0, i * 128, 512, 128);
    c.strokeStyle = ink;
    c.lineWidth = 5;
    c.strokeRect(10, i * 128 + 10, 492, 108);
    c.fillStyle = ink;
    c.font = '800 50px Georgia, serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText(name, 256, i * 128 + 66, 460);
  });
  weather(c, 512, 61, 0.07, 0.1);
  return finish(canvas, true);
}

/** A soft round glow. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(128, 128);
  const c = brush(canvas);
  const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.25, 'rgba(255, 255, 255, 0.4)');
  g.addColorStop(1, 'rgba(255, 255, 255, 0)');
  c.fillStyle = g;
  c.fillRect(0, 0, 128, 128);
  return finish(canvas, true);
}
