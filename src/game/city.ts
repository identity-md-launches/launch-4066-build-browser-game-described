// The city as it is seen: towers, roofs, everything that stands on the roofs,
// the streets far below, the harbour, and the warm air over the vents. All of a
// kind is one mesh per district, so a district can come alight at once.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Kit } from '../platform/kit/types';
import { PITCH, SPAN, districtAt, makeRng, type Layout } from './layout';
import type { Particles } from './particles';
import { facadeSkin, metalSkin, rippleTexture, roofSkin, signTexture, streetSkin } from './textures';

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
  setPower(district: number, on: boolean): void;
  reset(): void;
  update(dt: number, time: number, camera: THREE.Vector3, particles: Particles): void;
}

const BRICK_TINTS = [0xffffff, 0xd8b8a0, 0xbfa79c, 0xe6cdb4, 0xa8b4b0];
const LANTERN = new THREE.Color(0xffb56b);

export function buildCity(kit: Kit, scene: THREE.Scene, plan: Layout): City {
  const rand = makeRng(5150);
  const power = [0, 0, 0, 0];
  const target = [0, 0, 0, 0];
  const lamps: Array<Array<{ material: THREE.MeshStandardMaterial; full: number; dim: number }>> = [[], [], [], []];

  // ---- towers ---------------------------------------------------------------
  const skins = [facadeSkin(kit, 0, 301), facadeSkin(kit, 1, 302), facadeSkin(kit, 2, 303)];
  const roofLook = roofSkin(kit);
  const metal = metalSkin(kit);
  const facades: Batch[][] = [0, 1, 2, 3].map(() => skins.map(() => new Batch()));
  const decks = new Batch();
  const trim = new Batch();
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
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, (uv.getX(i) * w) / 9, (uv.getY(i) * d) / 9);
    decks.add(deck, x, roof.top + 0.01, z, new THREE.Color(0xffffff).lerp(tint, 0.35));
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
  }
  facades.forEach((styles, district) => styles.forEach((batch, style) => {
    const skin = skins[style];
    const material = new THREE.MeshStandardMaterial({
      map: skin.map, bumpMap: skin.bump, bumpScale: 2.2, roughnessMap: skin.rough, roughness: 1, metalness: style === 1 ? 0.35 : 0.06,
      emissiveMap: skin.glow, emissive: 0xffffff, emissiveIntensity: 0.02, vertexColors: true,
    });
    lamps[district].push({ material, full: 1.35, dim: 0.015 });
    scene.add(batch.build(material));
  }));
  scene.add(decks.build(new THREE.MeshStandardMaterial({ map: roofLook.map, bumpMap: roofLook.bump, bumpScale: 1.6, roughness: 0.9, metalness: 0.05, vertexColors: true }), false));
  const plainMetal = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.5, roughness: 0.62, metalness: 0.3, vertexColors: true });

  // ---- what stands on the roofs ----------------------------------------------
  const stuff = new Batch();
  const glows = [0, 1, 2, 3].map(() => new Batch());
  const signs = [0, 1, 2, 3].map(() => new Batch());
  for (const p of plan.props) {
    const { x, y, z } = p;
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
    trim.add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(from, sag, to), 14, 0.05, 4), 0, 0, 0, 0x1c2629);
  }
  scene.add(stuff.build(plainMetal));
  scene.add(trim.build(new THREE.MeshStandardMaterial({ map: roofLook.map, bumpMap: roofLook.bump, bumpScale: 0.7, roughness: 0.85, vertexColors: true })));
  const signLook = signTexture(kit);
  for (let district = 0; district < 4; district += 1) {
    const lamp = new THREE.MeshStandardMaterial({ map: metal.map, color: 0xd8c4a0, emissive: LANTERN, emissiveMap: metal.map, emissiveIntensity: 0.03, roughness: 0.35, metalness: 0.1, vertexColors: true });
    lamps[district].push({ material: lamp, full: 2.6, dim: 0.03 });
    scene.add(glows[district].build(lamp, false));
    const board = new THREE.MeshStandardMaterial({ map: signLook, emissiveMap: signLook, emissive: 0xffffff, emissiveIntensity: 0.02, roughness: 0.6, vertexColors: true });
    lamps[district].push({ material: board, full: 0.95, dim: 0.02 });
    scene.add(signs[district].build(board, false));
  }

  // ---- streets, harbour and the far shore -------------------------------------
  const street = streetSkin(kit);
  const blocks = [0, 1, 2, 3].map(() => new Batch());
  for (let row = -SPAN; row <= SPAN; row += 1) {
    for (let col = -SPAN; col <= SPAN; col += 1) blocks[districtAt(col * PITCH, row * PITCH)].add(new THREE.PlaneGeometry(PITCH, PITCH).rotateX(-Math.PI / 2), col * PITCH, 0, row * PITCH, 0xffffff);
  }
  blocks.forEach((batch, district) => {
    const material = new THREE.MeshStandardMaterial({ map: street.map, emissiveMap: street.glow, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.55, metalness: 0.1, vertexColors: true });
    lamps[district].push({ material, full: 1.7, dim: 0 });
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
  for (let i = 0; i < 90; i += 1) {
    const a = (i / 90) * Math.PI * 2 + rand() * 0.05;
    const r = 400 + rand() * 90;
    const h = 24 + rand() * 80 * (0.6 + 0.4 * Math.sin(a * 3));
    far.add(new THREE.BoxGeometry(18 + rand() * 26, h, 18 + rand() * 20), Math.cos(a) * r, h / 2 - 3, Math.sin(a) * r, 0x4e6a6c, 0, -a);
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

  let flicker = 0;
  return {
    power,
    setPower(district, on) { target[district] = on ? 1 : 0; if (on) flicker = 1.2; },
    reset() { target.fill(0); power.fill(0); flicker = 0; },
    update(dt, time, camera, particles) {
      flicker = Math.max(0, flicker - dt);
      for (let i = 0; i < 4; i += 1) {
        power[i] += (target[i] - power[i]) * Math.min(1, dt * 1.6);
        // Lights stutter as they come back on, unless the player asked for less motion.
        const stutter = !kit.reducedMotion && flicker > 0 && power[i] > 0.02 && power[i] < 0.9 ? (Math.sin(time * 47) + Math.sin(time * 31) > -0.5 ? 1 : 0.35) : 1;
        for (const lamp of lamps[i]) lamp.material.emissiveIntensity = lamp.dim + (lamp.full - lamp.dim) * power[i] * stutter;
      }
      ripples.offset.set(time * 0.012, time * 0.007);
      for (const v of plan.drafts) {
        if (!v.gas && power[v.district] < 0.5) continue;
        if (Math.hypot(v.x - camera.x, v.z - camera.z) > 110 || Math.random() > dt * 13) continue;
        const a = Math.random() * Math.PI * 2;
        const r = Math.random() * 1.9;
        particles.emit({ x: v.x + Math.cos(a) * r, y: v.y + 1, z: v.z + Math.sin(a) * r, vx: Math.cos(a) * 0.5, vy: 9 + Math.random() * 5, vz: Math.sin(a) * 0.5, life: 2.2, size: 0.8, r: 0.16, g: 0.2, b: 0.18, drag: 0.15 });
      }
    },
  };
}

