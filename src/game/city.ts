// The city as it is seen: towers, roofs, everything that stands on the roofs,
// the streets far below, the harbour, and the warm air over the vents. All of a
// kind is one mesh per district, so a district can come alight at once.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { PITCH, SPAN, districtAt, makeRng, type Layout, type RoofUse } from './layout';
import type { Patch } from './contacts';
import type { Particles } from './particles';
import { facadeSkin, metalSkin, rippleTexture, roofSkin, signTexture, streetSkin } from './textures';
import { ASLEEP, AWAKE, carry, newWave } from './wave';

/** Collects small tinted pieces and turns them into one mesh. */
export class Batch {
  private pieces: THREE.BufferGeometry[] = [];

  add(geometry: THREE.BufferGeometry, x: number, y: number, z: number, colour: THREE.ColorRepresentation, turnX = 0, turnY = 0, turnZ = 0): void {
    const piece = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    piece.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(turnX, turnY, turnZ)), new THREE.Vector3(1, 1, 1)));
    const tint = new THREE.Color(colour);
    const count = piece.attributes.position.count;
    const colours = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) { colours[i * 3] = tint.r; colours[i * 3 + 1] = tint.g; colours[i * 3 + 2] = tint.b; }
    piece.setAttribute('color', new THREE.BufferAttribute(colours, 3));
    this.pieces.push(piece);
  }

  build(material: THREE.Material, shadow = true): THREE.Mesh {
    const mesh = new THREE.Mesh(this.pieces.length > 0 ? mergeGeometries(this.pieces) : new THREE.BufferGeometry(), material);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    this.pieces = [];
    return mesh;
  }
}

/** Small things by the thousand, kept in blocks of the city so that the ones out of view or out of the moon's reach are not drawn. */
class Blocks {
  private batches = new Map<number, Batch>();

  add(geometry: THREE.BufferGeometry, x: number, y: number, z: number, colour: THREE.ColorRepresentation, turnX = 0, turnY = 0, turnZ = 0): void {
    const wide = PITCH * 2.75;
    const key = Math.floor((x + wide * 2) / wide) * 10 + Math.floor((z + wide * 2) / wide);
    let batch = this.batches.get(key);
    if (!batch) { batch = new Batch(); this.batches.set(key, batch); }
    batch.add(geometry, x, y, z, colour, turnX, turnY, turnZ);
  }

  build(scene: THREE.Scene, material: THREE.Material): void {
    for (const batch of this.batches.values()) scene.add(batch.build(material));
  }
}

/** A box whose texture is measured in metres, without its top and bottom. */
function walls(w: number, h: number, d: number, tileW: number, tileH: number, shiftU: number, shiftV: number): THREE.BufferGeometry {
  const spots: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const side = (ax: number, az: number, bx: number, bz: number, nx: number, nz: number, wide: number) => {
    const u = wide / tileW;
    const v = h / tileH;
    const corners: Array<[number, number, number, number, number]> = [[ax, 0, az, 0, 0], [bx, 0, bz, u, 0], [bx, h, bz, u, v], [ax, 0, az, 0, 0], [bx, h, bz, u, v], [ax, h, az, 0, v]];
    for (const [x, y, z, s, t] of corners) { spots.push(x, y, z); normals.push(nx, 0, nz); uvs.push(s + shiftU, t + shiftV); }
  };
  const a = w / 2;
  const b = d / 2;
  side(-a, b, a, b, 0, 1, w);
  side(a, -b, -a, -b, 0, -1, w);
  side(a, b, a, -b, 1, 0, d);
  side(-a, -b, -a, b, -1, 0, d);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return g;
}

export interface City {
  /** How lit each district is, 0 to 1. The last one is the Beacon's own block. */
  readonly power: number[];
  /** Where the things on the roofs stand, for the dark patch under each. */
  readonly patches: Patch[];
  setPower(district: number, on: boolean): void;
  reset(): void;
  update(dt: number, time: number, camera: THREE.Vector3, particles: Particles): void;
}

/** Iron stairs down the face of a brick tower, five floors of them. */
function fireEscape(into: Blocks, x: number, top: number, z: number, half: number, side: number): void {
  const iron = 0x3a3330;
  const out = z + side * (half + 0.75);
  for (let floor = 0; floor < 5; floor += 1) {
    const y = top - 2.9 - floor * 3.5;
    if (y < 8) return;
    into.add(new THREE.BoxGeometry(5, 0.1, 1.4), x, y, out, iron);
    into.add(new THREE.BoxGeometry(5, 0.07, 0.07), x, y + 1, out + side * 0.68, iron);
    into.add(new THREE.BoxGeometry(5, 0.05, 0.05), x, y + 0.5, out + side * 0.68, iron);
    for (let i = 0; i < 6; i += 1) into.add(new THREE.BoxGeometry(0.06, 1, 0.06), x - 2.5 + i, y + 0.5, out + side * 0.68, iron);
    if (floor < 4) into.add(new THREE.BoxGeometry(0.7, 0.08, 4.6), x + (floor % 2 === 0 ? 0.4 : -0.4), y - 1.75, out, 0x4a3f38, (floor % 2 === 0 ? 1 : -1) * 0.86, Math.PI / 2);
  }
}

/** Small things left along the edges of a roof. None is tall enough to be in the way. */
function dress(into: Blocks, soft: Blocks, rand: () => number, use: RoofUse, x: number, y: number, z: number, w: number, d: number, style: number): void {
  if (use === 'beacon') return;
  // A pipe run round two sides, on little feet.
  const px = x + (rand() < 0.5 ? 1 : -1) * (w / 2 - 1.1);
  const pz = z + (rand() < 0.5 ? 1 : -1) * (d / 2 - 1.1);
  const pipe = style === 1 ? 0xb06a40 : 0x7f9088;
  into.add(new THREE.CylinderGeometry(0.11, 0.11, d - 4, 8), px, y + 0.22, z, pipe, Math.PI / 2);
  into.add(new THREE.CylinderGeometry(0.07, 0.07, w - 4, 8), x, y + 0.18, pz, 0x5c6a68, 0, 0, Math.PI / 2);
  for (let i = -2; i <= 2; i += 1) into.add(new THREE.BoxGeometry(0.34, 0.16, 0.16), px, y + 0.08, z + (i * (d - 5)) / 4, 0x3b4442);
  const along = 3 + Math.floor(rand() * 4);
  for (let i = 0; i < along; i += 1) {
    const end = rand() < 0.5;
    const s = rand() < 0.5 ? 1 : -1;
    const ix = end ? x + s * (w / 2 - 1.9 - rand()) : x + (rand() - 0.5) * (w - 6);
    const iz = end ? z + (rand() - 0.5) * (d - 6) : z + s * (d / 2 - 1.9 - rand());
    const pick = rand();
    if (pick < 0.24) {
      // A cowled vent.
      into.add(new THREE.CylinderGeometry(0.17, 0.19, 0.5, 10), ix, y + 0.25, iz, 0x8c9a95);
      into.add(new THREE.ConeGeometry(0.34, 0.22, 10), ix, y + 0.64, iz, 0x59686a);
    } else if (pick < 0.44) {
      // A house aerial.
      into.add(new THREE.CylinderGeometry(0.03, 0.04, 3, 5), ix, y + 1.5, iz, 0xb7c0ba);
      for (let k = 0; k < 4; k += 1) into.add(new THREE.BoxGeometry(1.3 - k * 0.24, 0.035, 0.035), ix, y + 2.9 - k * 0.24, iz, 0xb7c0ba, 0, rand() * 0.2 + i);
    } else if (pick < 0.6) {
      // Tomatoes, hopefully.
      into.add(new THREE.BoxGeometry(1.7, 0.36, 0.6), ix, y + 0.18, iz, 0x8a5f3e, 0, i);
      for (let k = 0; k < 4; k += 1) soft.add(new THREE.IcosahedronGeometry(0.2 + rand() * 0.1, 0), ix + Math.cos(i) * (k - 1.5) * 0.38, y + 0.46, iz - Math.sin(i) * (k - 1.5) * 0.38, k % 2 === 0 ? 0x4f8a5c : 0x6ba06a);
    } else if (pick < 0.76) {
      // Crates and a tin bucket.
      into.add(new THREE.BoxGeometry(0.7, 0.45, 0.5), ix, y + 0.22, iz, 0x9a7a50, 0, i * 1.3);
      into.add(new THREE.CylinderGeometry(0.17, 0.13, 0.3, 10), ix + 0.7, y + 0.15, iz + 0.2, 0xa9b4b0);
    } else if (pick < 0.9) {
      // A deck chair, for warmer nights.
      soft.add(new THREE.BoxGeometry(0.62, 0.05, 1), ix, y + 0.36, iz, i % 2 === 0 ? 0xe06a48 : 0x3f8f8a, 0.3, i);
      into.add(new THREE.BoxGeometry(0.7, 0.05, 0.05), ix, y + 0.18, iz, 0x8a6f4c, 0, i);
    } else {
      // A spool of cable.
      for (const k of [-1, 1]) into.add(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 14), ix, y + 0.42, iz + k * 0.2, 0x9a7a50, Math.PI / 2);
      into.add(new THREE.CylinderGeometry(0.24, 0.24, 0.36, 12), ix, y + 0.42, iz, 0x2b3336, Math.PI / 2);
    }
  }
}

const BRICK_TINTS = [0xffffff, 0xd8b8a0, 0xbfa79c, 0xe6cdb4, 0xa8b4b0];
const LANTERN = new THREE.Color(0xffb56b);

export function buildCity(kit: Kit, scene: THREE.Scene, plan: Layout): City {
  const rand = makeRng(5150);
  const power = [0, 0, 0, 0];
  const target = [0, 0, 0, 0];
  // Power runs out from each generator, and from the Beacon for its own block.
  const waves = [0, 1, 2].map((i) => {
    const source = plan.generators.find((g) => g.district === i) ?? plan.generators[0];
    return newWave(source.x, source.z, kit.reducedMotion ? 0 : 1.1);
  });
  waves.push(newWave(plan.beacon.x, plan.beacon.z, kit.reducedMotion ? 0 : 1.1));
  const patches: Patch[] = [];

  // ---- towers ---------------------------------------------------------------
  const skins = [facadeSkin(kit, 0, 301), facadeSkin(kit, 1, 302), facadeSkin(kit, 2, 303)];
  const roofLooks = [0, 1, 2].map((kind) => roofSkin(kit, kind));
  const roofLook = roofLooks[2];
  const metal = metalSkin(kit);
  const facades: Batch[][] = [0, 1, 2, 3].map(() => skins.map(() => new Batch()));
  const decks = [new Batch(), new Batch(), new Batch()];
  const stuff = new Blocks();
  const glows = [0, 1, 2, 3].map(() => new Batch());
  const candles = new Batch();
  const trim = new Blocks();
  for (const roof of plan.roofs) {
    const { w, d, x, z } = roof;
    const base = roof.solid.base;
    const height = roof.top - base;
    const shiftU = Math.floor(rand() * 8) / 8;
    const tint = new THREE.Color(BRICK_TINTS[Math.floor(roof.tint * BRICK_TINTS.length)]);
    // Windows line up with the roof edge, so the last floor is always whole.
    facades[roof.district][roof.style].add(walls(w, height, d, 24, 28, shiftU, -(height / 28)), x, base, z, tint);
    const deck = new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2);
    const uv = deck.attributes.uv as THREE.BufferAttribute;
    const slipU = rand();
    const slipV = rand();
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, (uv.getX(i) * w) / 14 + slipU, (uv.getY(i) * d) / 14 + slipV);
    decks[roof.use === 'start' ? 1 : roof.use === 'plain' ? Math.floor(rand() * 3) : roof.use === 'coil' ? 0 : 1].add(deck, x, roof.top + 0.01, z, new THREE.Color(0xffffff).lerp(tint, 0.35));
    // A low kerb round the roof and a cornice under it. Pale, so an edge can be read from the air.
    const pale = roof.use === 'beacon' ? 0xd9b48a : roof.style === 1 ? 0xb87a50 : 0xb9b7a8;
    trim.add(new THREE.BoxGeometry(w + 0.9, 0.7, 0.8), x, roof.top - 0.05, z + d / 2, pale);
    trim.add(new THREE.BoxGeometry(w + 0.9, 0.7, 0.8), x, roof.top - 0.05, z - d / 2, pale);
    trim.add(new THREE.BoxGeometry(0.8, 0.7, d - 0.7), x + w / 2, roof.top - 0.05, z, pale);
    trim.add(new THREE.BoxGeometry(0.8, 0.7, d - 0.7), x - w / 2, roof.top - 0.05, z, pale);
    if (roof.style !== 1) {
      // Piers at the corners break up the wall.
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) trim.add(new THREE.BoxGeometry(1.3, height - 0.6, 1.3), x + (sx * w) / 2, base + height / 2 - 0.4, z + (sz * d) / 2, new THREE.Color(pale).multiplyScalar(0.62));
    }
    // A cornice: a second, deeper step a little below the kerb.
    const under = new THREE.Color(pale).multiplyScalar(0.78);
    for (const s of [-1, 1]) {
      trim.add(new THREE.BoxGeometry(w + 1.5, 0.35, 0.9), x, roof.top - 0.62, z + (s * d) / 2, under);
      trim.add(new THREE.BoxGeometry(0.9, 0.35, d + 1.5), x + (s * w) / 2, roof.top - 0.62, z, under);
    }
    if (roof.style === 0 && roof.use !== 'beacon' && rand() < 0.5) fireEscape(stuff, x + (Math.floor(rand() * 3) - 1) * 6, roof.top, z, d / 2, rand() < 0.5 ? 1 : -1);
    if (roof.style !== 1) {
      // Here and there somebody has found a candle. The panes line up with the painted windows.
      for (let i = 0; i < 2; i += 1) {
        if (rand() < 0.35) continue;
        const s = rand() < 0.5 ? 1 : -1;
        const col = Math.floor(rand() * Math.floor(w / 3 - 1));
        const floor = 1 + Math.floor(rand() * 6);
        candles.add(new THREE.PlaneGeometry(1.25, 1.9), x - (s * w) / 2 + s * (col * 3 + 1.5), roof.top - floor * 3.5 - 1.85, z + s * (d / 2 + 0.03), [0xffb45e, 0xffa044, 0xffcf8a][Math.floor(rand() * 3)], 0, s > 0 ? 0 : Math.PI);
      }
    }
    dress(stuff, trim, rand, roof.use, x, roof.top, z, w, d, roof.style);
  }
  facades.forEach((styles, district) => styles.forEach((batch, style) => {
    const skin = skins[style];
    const material = new THREE.MeshStandardMaterial({
      map: skin.map, bumpMap: skin.bump, bumpScale: 2.2, roughnessMap: skin.rough, roughness: 1, metalness: style === 1 ? 0.35 : 0.06,
      emissiveMap: skin.glow, emissive: 0xffffff, emissiveIntensity: 1.35, vertexColors: true,
    });
    carry(material, waves[district], 0.011);
    scene.add(batch.build(material));
  }));
  decks.forEach((batch, kind) => {
    const skin = roofLooks[kind];
    scene.add(batch.build(new THREE.MeshStandardMaterial({ map: skin.map, bumpMap: skin.bump, bumpScale: kind === 1 ? 1.5 : 1.1, roughnessMap: skin.rough, roughness: 1, metalness: 0.06, envMapIntensity: 0.9, vertexColors: true }), false));
  });
  const wick = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, map: metal.map, emissive: 0xffb45e, emissiveMap: metal.map, emissiveIntensity: 0.9, roughness: 0.5, vertexColors: true });
  scene.add(candles.build(wick, false));
  const plainMetal = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.5, roughness: 0.62, metalness: 0.3, vertexColors: true });

  // ---- what stands on the roofs ----------------------------------------------
  const signs = [0, 1, 2, 3].map(() => new Batch());
  for (const p of plan.props) {
    const { x, y, z } = p;
    if (p.kind !== 'sign') patches.push({ x, y, z, wide: p.kind === 'shed' ? 7 : p.kind === 'skylight' ? 6.4 : p.kind === 'cooler' ? 4.8 : p.kind === 'tank' ? 5.6 : 3, deep: p.kind === 'shed' ? 5.6 : p.kind === 'skylight' ? 5 : p.kind === 'cooler' ? 3.6 : p.kind === 'tank' ? 5.6 : 3 });
    if (p.kind === 'shed') {
      stuff.add(new THREE.BoxGeometry(4, 2.8, 3), x, y + 1.4, z, p.tint < 0.5 ? 0x9c6a50 : 0x8a938c);
      stuff.add(new THREE.BoxGeometry(4.6, 0.25, 3.6), x, y + 2.9, z, 0x3c4b4d);
      stuff.add(new THREE.BoxGeometry(1.1, 2.1, 0.12), x + 0.6, y + 1.05, z + 1.52, 0x2e6464);
      glows[p.district].add(new THREE.BoxGeometry(0.5, 0.22, 0.16), x + 0.6, y + 2.4, z + 1.56, 0xffffff);
    } else if (p.kind === 'tank') {
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) stuff.add(new THREE.CylinderGeometry(0.1, 0.12, 2.4, 6), x + sx, y + 1.2, z + sz, 0x34403f);
      stuff.add(new THREE.CylinderGeometry(1.6, 1.7, 3.2, 18), x, y + 3.9, z, p.tint < 0.5 ? 0xa5714c : 0x5f8480);
      stuff.add(new THREE.ConeGeometry(1.85, 1.1, 18), x, y + 6, z, 0x4b5a58);
      for (const h of [2.8, 3.9, 5]) stuff.add(new THREE.TorusGeometry(1.68, 0.06, 5, 20), x, y + h, z, 0x2f3a3a, Math.PI / 2);
    } else if (p.kind === 'cooler') {
      stuff.add(new THREE.BoxGeometry(2.8, 1.4, 2), x, y + 0.85, z, 0x9fb0aa);
      stuff.add(new THREE.CylinderGeometry(0.62, 0.62, 0.2, 14), x - 0.65, y + 1.62, z, 0x27302f);
      stuff.add(new THREE.CylinderGeometry(0.62, 0.62, 0.2, 14), x + 0.65, y + 1.62, z, 0x27302f);
      stuff.add(new THREE.CylinderGeometry(0.16, 0.16, 3, 8), x + 2.4, y + 0.3, z, 0xb06a40, 0, 0, Math.PI / 2);
    } else if (p.kind === 'stack') {
      stuff.add(new THREE.BoxGeometry(1.3, 3.4, 1.3), x, y + 1.7, z, 0x92604a);
      stuff.add(new THREE.BoxGeometry(1.6, 0.3, 1.6), x, y + 3.5, z, 0xbcae94);
      stuff.add(new THREE.CylinderGeometry(0.28, 0.36, 0.7, 10), x - 0.3, y + 3.95, z, 0xb06a40);
      stuff.add(new THREE.CylinderGeometry(0.28, 0.36, 0.6, 10), x + 0.32, y + 3.9, z, 0xb06a40);
    } else if (p.kind === 'skylight') {
      stuff.add(new THREE.BoxGeometry(4, 0.6, 2.8), x, y + 0.3, z, 0xb9a98a);
      glows[p.district].add(new THREE.CylinderGeometry(0.2, 1.7, 0.7, 4, 1), x, y + 0.85, z, 0xffffff, 0, Math.PI / 4);
    } else if (p.kind === 'mast') {
      const tall = 11 + p.tint * 5;
      for (let i = 0; i < 3; i += 1) {
        const a = (i / 3) * Math.PI * 2;
        stuff.add(new THREE.CylinderGeometry(0.05, 0.08, tall, 5), x + Math.cos(a) * 0.5, y + tall / 2, z + Math.sin(a) * 0.5, 0xc4552f);
      }
      for (let h = 1; h < tall; h += 1.4) stuff.add(new THREE.TorusGeometry(0.5, 0.035, 4, 3), x, y + h, z, h % 2.8 < 1.4 ? 0xe9dfc8 : 0xc4552f, Math.PI / 2);
      glows[p.district].add(new THREE.SphereGeometry(0.28, 10, 8), x, y + tall + 0.2, z, 0xffffff);
    } else {
      const board = new THREE.PlaneGeometry(13, 3.3);
      const uv = board.attributes.uv as THREE.BufferAttribute;
      const pick = Math.floor(p.tint * 4);
      for (let i = 0; i < uv.count; i += 1) uv.setY(i, (uv.getY(i) + pick) / 4);
      signs[p.district].add(board, x, y + 4.2, z + 0.12, 0xffffff);
      signs[p.district].add(board, x, y + 4.2, z - 0.12, 0xffffff, 0, Math.PI);
      stuff.add(new THREE.BoxGeometry(13.4, 3.7, 0.18), x, y + 4.2, z, 0x37444a);
      for (const sx of [-5, 0, 5]) {
        stuff.add(new THREE.CylinderGeometry(0.09, 0.09, 3, 6), x + sx, y + 1.4, z, 0x2f3a3a);
        stuff.add(new THREE.CylinderGeometry(0.06, 0.06, 4.2, 6), x + sx, y + 1.8, z - 1.4, 0x2f3a3a, -0.75);
      }
    }
  }
  for (const v of plan.drafts) {
    stuff.add(new THREE.CylinderGeometry(2.1, 2.4, 0.8, 24, 1, true), v.x, v.y + 0.4, v.z, v.gas ? 0xc77a44 : 0x7f9791);
    stuff.add(new THREE.TorusGeometry(2.1, 0.16, 8, 28), v.x, v.y + 0.8, v.z, v.gas ? 0xe0a068 : 0xb7c8c0, Math.PI / 2);
    for (let i = 0; i < 6; i += 1) stuff.add(new THREE.BoxGeometry(4, 0.08, 0.12), v.x, v.y + 0.72, v.z, 0x2a3434, 0, (i / 6) * Math.PI);
  }
  // Washing lines and cables strung between neighbours: something in the gaps to fly under.
  for (let i = 0; i < plan.roofs.length; i += 1) {
    const a = plan.roofs[i];
    const b = plan.roofs[i + 1];
    if (!b || a.row !== b.row || b.col !== a.col + 1 || rand() < 0.55 || a.use === 'beacon' || b.use === 'beacon') continue;
    const from = new THREE.Vector3(a.x + a.w / 2, a.top - 0.4, a.z);
    const to = new THREE.Vector3(b.x - b.w / 2, b.top - 0.4, b.z);
    const sag = new THREE.Vector3().addVectors(from, to).multiplyScalar(0.5);
    sag.y -= 4;
    const line = new THREE.QuadraticBezierCurve3(from, sag, to);
    trim.add(new THREE.TubeGeometry(line, 14, 0.05, 4).translate(-sag.x, 0, -sag.z), sag.x, 0, sag.z, 0x1c2629);
    // Bulbs on the line: dark now, and the first thing to cheer a street up.
    const bulbs = Math.floor(from.distanceTo(to) / 1.5);
    for (let k = 1; k < bulbs; k += 1) {
      const p = line.getPoint(k / bulbs);
      glows[a.district].add(new THREE.SphereGeometry(0.15, 7, 5), p.x, p.y - 0.16, p.z, [0xffffff, 0xffd9a8, 0xff9d78, 0xa8f0e0][k % 4]);
    }
  }
  stuff.build(scene, plainMetal);
  trim.build(scene, new THREE.MeshStandardMaterial({ map: roofLook.map, bumpMap: roofLook.bump, bumpScale: 0.7, roughness: 0.85, vertexColors: true }));
  const signLook = signTexture(kit);
  for (let district = 0; district < 4; district += 1) {
    const lamp = new THREE.MeshStandardMaterial({ map: metal.map, color: 0xd8c4a0, emissive: LANTERN, emissiveMap: metal.map, emissiveIntensity: 2.6, roughness: 0.35, metalness: 0.1, vertexColors: true });
    carry(lamp, waves[district], 0.012);
    scene.add(glows[district].build(lamp, false));
    const board = new THREE.MeshStandardMaterial({ map: signLook, emissiveMap: signLook, emissive: 0xffffff, emissiveIntensity: 0.95, roughness: 0.6, vertexColors: true });
    carry(board, waves[district], 0.02);
    scene.add(signs[district].build(board, false));
  }

  // ---- streets, harbour and the far shore -------------------------------------
  const street = streetSkin(kit);
  const blocks = [0, 1, 2, 3].map(() => new Batch());
  for (let row = -SPAN; row <= SPAN; row += 1) {
    for (let col = -SPAN; col <= SPAN; col += 1) blocks[districtAt(col * PITCH, row * PITCH)].add(new THREE.PlaneGeometry(PITCH, PITCH).rotateX(-Math.PI / 2), col * PITCH, 0, row * PITCH, 0xffffff);
  }
  blocks.forEach((batch, district) => {
    const material = new THREE.MeshStandardMaterial({ map: street.map, emissiveMap: street.glow, emissive: 0xffffff, emissiveIntensity: 2.3, roughness: 0.4, metalness: 0.1, vertexColors: true });
    carry(material, waves[district], 0);
    scene.add(batch.build(material, false));
  });
  const half = PITCH * (SPAN + 0.5);
  const ripples = rippleTexture(kit);
  ripples.repeat.set(70, 70);
  const water = new THREE.Mesh(new THREE.PlaneGeometry(1700, 1700).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x0e3238, bumpMap: ripples, bumpScale: 5, roughness: 0.24, metalness: 0.45 }));
  water.position.y = -3;
  scene.add(water);
  const quay = new THREE.Mesh(new THREE.BoxGeometry(half * 2 + 12, 6, half * 2 + 12), new THREE.MeshStandardMaterial({ map: roofLook.map, bumpMap: roofLook.bump, color: 0x7f8a86, roughness: 0.9 }));
  quay.position.y = -3.1;
  scene.add(quay);
  const far = new Batch();
  const shore = new Batch();
  for (let i = 0; i < 90; i += 1) {
    const a = (i / 90) * Math.PI * 2 + rand() * 0.05;
    const r = 400 + rand() * 90;
    const h = 24 + rand() * 80 * (0.6 + 0.4 * Math.sin(a * 3));
    const wide = 18 + rand() * 26;
    const deep = 18 + rand() * 20;
    const fx = Math.cos(a) * r;
    const fz = Math.sin(a) * r;
    far.add(new THREE.BoxGeometry(wide, h, deep), fx, h / 2 - 3, fz, 0x4e6a6c, 0, -a);
    // Steps, spires and water towers, so the skyline is not a row of boxes.
    if (h > 50) {
      const up = h * (0.14 + rand() * 0.14);
      far.add(new THREE.BoxGeometry(wide * 0.6, up, deep * 0.6), fx, h - 3 + up / 2, fz, 0x4e6a6c, 0, -a);
      if (rand() < 0.6) far.add(new THREE.ConeGeometry(wide * 0.14, up * 1.5, 6), fx, h - 3 + up * 1.75, fz, 0x4e6a6c);
    } else if (rand() < 0.5) far.add(new THREE.CylinderGeometry(2.4, 2.4, 6, 8), fx, h + 2, fz, 0x5a5048);
    // A few lamps across the water. That shore has its own power, and not much of it.
    for (let k = 0; k < 3; k += 1) if (rand() < 0.55) shore.add(new THREE.PlaneGeometry(1.5, 2.2), Math.cos(a) * (r - deep * 0.52 - 12) + (rand() - 0.5) * wide * Math.sin(a), 4 + rand() * (h - 8), Math.sin(a) * (r - deep * 0.52 - 12) + (rand() - 0.5) * wide * Math.cos(a), rand() < 0.8 ? 0x8a5a2a : 0x3c6a66, 0, -a - Math.PI / 2);
  }
  // The dockside cranes that give Crane Yards its name, out over the water.
  for (let i = 0; i < 5; i += 1) {
    const x = -130 + i * 62;
    const z = -half - 26;
    for (const sx of [-6, 6]) for (const sz of [-6, 6]) far.add(new THREE.BoxGeometry(1.3, 58, 1.3), x + sx, 26, z + sz, 0xc0603a);
    far.add(new THREE.BoxGeometry(5, 5, 62), x, 57, z - 8, 0xc0603a);
    far.add(new THREE.BoxGeometry(7, 5, 8), x, 52, z + 2, 0x35474a);
    far.add(new THREE.BoxGeometry(0.4, 26, 0.4), x, 42, z - 30, 0x20292b);
  }
  scene.add(far.build(new THREE.MeshStandardMaterial({ map: roofLook.map, bumpMap: roofLook.bump, roughness: 0.9, vertexColors: true }), false));

  scene.add(shore.build(new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }), false));

  return {
    power, patches,
    setPower(district, on) { target[district] = on ? 1 : 0; if (on) waves[district].value.z = 0; },
    reset() { target.fill(0); power.fill(0); for (const wave of waves) wave.value.z = ASLEEP; },
    update(dt, time, camera, particles) {
      for (let i = 0; i < 4; i += 1) {
        power[i] += (target[i] - power[i]) * Math.min(1, dt * 1.6);
        const reached = waves[i].value;
        if (target[i] > 0) reached.z = Math.min(AWAKE, reached.z + dt * (34 + reached.z * 0.5));
      }
      wick.emissiveIntensity = 0.95 + Math.sin(time * 7.3) * 0.1 + Math.sin(time * 12.7) * 0.08;
      ripples.offset.set(time * 0.012, time * 0.007);
      for (const v of plan.drafts) {
        if (!v.gas && power[v.district] < 0.5) continue;
        if (Math.hypot(v.x - camera.x, v.z - camera.z) > 110 || Math.random() > dt * 16) continue;
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * 1.9;
        particles.emit({ x: v.x + Math.cos(a) * r, y: v.y + 1, z: v.z + Math.sin(a) * r, vx: Math.cos(a) * 0.5, vy: 7 + Math.random() * 7, vz: Math.sin(a) * 0.5, life: 1.6 + Math.random() * 1.4, size: 2.4 + Math.random() * 1.6, r: 0.04, g: 0.052, b: 0.05, drag: 0.15 });
      }
    },
  };
}

