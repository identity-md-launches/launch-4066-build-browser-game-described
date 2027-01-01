// Shrikes: the Magpies' flyers, on pedal-driven sail gliders with a red nose
// lamp. They wake once the first district is lit. The Magpies hold the roofs;
// the Shrikes hold the air, and the two work together:
//   in the air a Shrike lines up, cries out, and dives where she is going to be;
//   over a roof it circles and cries, and every Magpie below turns to look.
// Dodge the dive with a boost, blind it with the lamp, or lead it into a wall
// or a spark balloon.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch } from './city';
import type { Ground, Point } from './layout';
import type { Particles } from './particles';
import { clothSkin, metalSkin } from './textures';

type State = 'gone' | 'circle' | 'lock' | 'dive' | 'climb' | 'fall';

export interface ShrikeEvents {
  lock(at: Point): void;
  dive(at: Point): void;
  /** A dive reached her. */
  strike(from: Point): void;
  /** It went past without touching. */
  miss(at: Point): void;
  /** It cried out over a roof she is standing on. */
  call(from: Point): void;
  /** It flew into a wall or a balloon. */
  crash(at: Point, balloon: boolean): void;
  /** Takes down a balloon at a place, if there is one. */
  balloon(at: Point): Point | null;
}

interface Shrike {
  group: THREE.Group;
  prop: THREE.Object3D;
  lamp: THREE.MeshStandardMaterial;
  at: THREE.Vector3;
  velocity: THREE.Vector3;
  aim: THREE.Vector3;
  state: State;
  timer: number;
  rest: number;
  over: number;
  phase: number;
  roll: number;
  nearest: number;
}

const DIVE_SPEED = 37;
const LOCK_RANGE = 62;

export class Shrikes {
  private all: Shrike[] = [];
  /** How many of them are out tonight. */
  awake = 0;
  private want = new THREE.Vector3();
  private look = new THREE.Vector3();

  constructor(kit: Kit, scene: THREE.Scene, private ground: Ground, amount = 5) {
    const cloth = clothSkin(kit);
    const metal = metalSkin(kit);
    const sail = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.5, roughness: 0.75, vertexColors: true, side: THREE.DoubleSide, emissive: 0x3a4a66, emissiveIntensity: 0.5 });
    const frame = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, roughness: 0.45, metalness: 0.55, vertexColors: true });
    // Swept, notched wings in slate with cream bars, and a forked tail.
    const panel = (points: Array<[number, number, number]>): THREE.BufferGeometry => {
      const g = new THREE.BufferGeometry();
      const spots: number[] = [];
      const uvs: number[] = [];
      for (let i = 1; i < points.length - 1; i += 1) for (const p of [points[0], points[i], points[i + 1]]) { spots.push(...p); uvs.push(p[0] * 0.5, p[2] * 0.5); }
      g.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      g.computeVertexNormals();
      return g;
    };
    const cloths = new Batch();
    for (const s of [-1, 1]) {
      cloths.add(panel([[0, 0, 1.2], [s * 1.5, 0.35, 0.7], [s * 1.5, 0.3, -0.9], [0, 0, -0.7]]), 0, 0, 0, 0x3c4f73);
      cloths.add(panel([[s * 1.5, 0.35, 0.7], [s * 2.1, 0.42, 0.35], [s * 2.1, 0.36, -1.1], [s * 1.5, 0.3, -0.9]]), 0, 0, 0, 0xf1e6cc);
      cloths.add(panel([[s * 2.1, 0.42, 0.35], [s * 3.7, 0.2, -1.3], [s * 3.1, 0.24, -1.2], [s * 2.8, 0.3, -1.7], [s * 2.1, 0.36, -1.1]]), 0, 0, 0, 0x3c4f73);
      cloths.add(panel([[0, 0, -2.2], [s * 0.35, 0.05, -2.2], [s * 1.2, 0.35, -3.7], [s * 0.3, 0.1, -3]]), 0, 0, 0, 0xc6503a);
    }
    const sails = cloths.build(sail).geometry;
    const parts = new Batch();
    parts.add(new THREE.CylinderGeometry(0.06, 0.06, 4.4, 8), 0, -0.05, -0.8, 0x2b3542, Math.PI / 2);
    parts.add(new THREE.CapsuleGeometry(0.2, 0.75, 4, 10), 0, -0.45, -0.1, 0x59406a, Math.PI / 2 - 0.2);
    parts.add(new THREE.SphereGeometry(0.17, 12, 10), 0, -0.3, 0.62, 0x8d5f49);
    parts.add(new THREE.SphereGeometry(0.19, 12, 6, 0, Math.PI * 2, 0, 1.7), 0, -0.27, 0.6, 0xf1e6cc);
    parts.add(new THREE.ConeGeometry(0.08, 0.34, 8), 0, -0.34, 0.86, 0xc58a55, Math.PI / 2 + 0.2);
    for (const s of [-1, 1]) {
      parts.add(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6), s * 0.35, -0.2, 0.35, 0xc58a55, 0, 0, s * 0.9);
      parts.add(new THREE.CapsuleGeometry(0.08, 0.6, 3, 8), s * 0.13, -0.62, -0.95, 0x2b3542, Math.PI / 2 - 0.1);
    }
    const body = parts.build(frame).geometry;
    const blades = new Batch();
    for (const s of [0, 1]) blades.add(new THREE.BoxGeometry(1.7, 0.13, 0.04), 0, 0, 0, 0xe0a068, 0, 0, s * Math.PI / 2);
    const fan = blades.build(frame).geometry;
    const lampShape = new THREE.SphereGeometry(0.15, 12, 10);
    for (let i = 0; i < amount; i += 1) {
      const group = new THREE.Group();
      group.name = `shrike-${i}`;
      const lamp = new THREE.MeshStandardMaterial({ color: 0x7a2018, map: metal.map, emissive: 0xff4630, emissiveIntensity: 3 });
      const add = (shape: THREE.BufferGeometry, material: THREE.Material, z = 0): THREE.Mesh => {
        const mesh = new THREE.Mesh(shape, material);
        mesh.position.z = z;
        mesh.castShadow = true;
        group.add(mesh);
        return mesh;
      };
      add(sails, sail);
      add(body, frame);
      const prop = add(fan, frame, -1.75);
      add(lampShape, lamp, 1.45);
      group.scale.setScalar(1.25);
      group.visible = false;
      scene.add(group);
      this.all.push({ group, prop, lamp, at: new THREE.Vector3(), velocity: new THREE.Vector3(), aim: new THREE.Vector3(), state: 'gone', timer: 0, rest: 0, over: 0, phase: i * 2.4, roll: 0, nearest: 99 });
    }
  }

  reset(): void {
    this.awake = 0;
    for (const s of this.all) { s.state = 'gone'; s.timer = 0; s.group.visible = false; }
  }

  /** The ones worth warning about: lining up (0 to 1) or diving (1). */
  threats(): Array<{ at: Point; heat: number }> {
    return this.all.filter((s) => s.state === 'lock' || s.state === 'dive').map((s) => ({ at: s.at, heat: s.state === 'dive' ? 1 : 1 - Math.max(0, s.timer) }));
  }

  /** Blinds or shocks those in reach, and says where. With an aim, only those in the lamp's cone. */
  fell(from: Point, range: number, aim: Point | null): Point[] {
    const down: Point[] = [];
    for (const s of this.all) {
      if (s.state === 'gone' || s.state === 'fall') continue;
      const dx = s.at.x - from.x;
      const dy = s.at.y - from.y - 1;
      const dz = s.at.z - from.z;
      const d = Math.hypot(dx, dy, dz) || 1;
      if (d > range || (aim && d > 5 && (dx * aim.x + dy * aim.y + dz * aim.z) / d < 0.6)) continue;
      this.drop(s);
      down.push({ x: s.at.x, y: s.at.y, z: s.at.z });
    }
    return down;
  }

  private drop(s: Shrike): void {
    s.state = 'fall';
    s.timer = 3.4;
    s.velocity.multiplyScalar(0.35);
  }

  update(dt: number, time: number, juno: Point, drift: Point, flying: boolean, pace: number, active: boolean, particles: Particles, events: ShrikeEvents): void {
    let busy = this.all.some((s) => s.state === 'lock' || s.state === 'dive');
    this.all.forEach((s, i) => {
      s.timer -= dt;
      s.rest = Math.max(0, s.rest - dt);
      if (s.state === 'gone') {
        if (!active || i >= this.awake || s.timer > 0) return;
        // Back in from the dark, out of her sight line and well up.
        const a = time * 1.3 + i * 2.1;
        s.at.set(juno.x + Math.cos(a) * 95, Math.max(92, juno.y + 34), juno.z + Math.sin(a) * 95);
        s.velocity.set(-Math.cos(a) * 14, 0, -Math.sin(a) * 14);
        s.state = 'circle';
        s.rest = 3 + i * 2.5;
        s.over = 0;
        s.group.visible = true;
      }
      const dx = juno.x - s.at.x;
      const dy = juno.y + 1 - s.at.y;
      const dz = juno.z - s.at.z;
      const far = Math.hypot(dx, dy, dz) || 1;
      let turn = 1.6;
      let speed = 17 * pace;
      if (s.state === 'circle' || s.state === 'climb') {
        const a = time * 0.42 * (i % 2 === 0 ? 1 : -1) + s.phase;
        const wide = flying ? 30 : 17;
        this.want.set(juno.x + Math.cos(a) * wide, juno.y + (flying ? 13 : 12) + i * 2.5, juno.z + Math.sin(a) * wide);
        this.want.y = Math.max(this.want.y, this.ground.floor(s.at.x, s.at.z, 1000) + 7);
        if (s.state === 'climb' && s.timer <= 0) s.state = 'circle';
        if (far > 70) speed = 26;
        if (active && s.state === 'circle') {
          if (flying) {
            s.over = 0;
            if (!busy && s.rest <= 0 && far < LOCK_RANGE && this.ground.sight(s.at, juno) > 0.98) {
              s.state = 'lock';
              s.timer = 1 / pace;
              busy = true;
              events.lock(s.at);
            }
          } else if (far < 44) {
            s.over += dt;
            if (s.over > 3.4 / pace) { s.over = -9; events.call(s.at); }
          }
        }
      } else if (s.state === 'lock') {
        // Nose round on to her and hang there: the moment to act.
        this.want.set(juno.x, juno.y + 9, juno.z);
        speed = 11;
        turn = 4;
        if (!flying || !active) { s.state = 'circle'; s.rest = 1.5; }
        else if (s.timer <= 0) {
          const lead = Math.min(1.1, far / DIVE_SPEED) * 0.85;
          s.aim.set(juno.x + drift.x * lead, juno.y + 1 + drift.y * lead * 0.7, juno.z + drift.z * lead);
          s.velocity.subVectors(s.aim, s.at).normalize().multiplyScalar(DIVE_SPEED * (0.94 + pace * 0.06));
          s.state = 'dive';
          s.timer = far / DIVE_SPEED + 0.75;
          s.nearest = far;
          events.dive(s.at);
        }
      } else if (s.state === 'dive') {
        s.nearest = Math.min(s.nearest, far);
        // It can bend its dive a little, not enough to follow a boost.
        this.want.set(juno.x, juno.y + 1, juno.z).sub(s.at).normalize().multiplyScalar(s.velocity.length());
        if (far > 9) s.velocity.lerp(this.want, Math.min(1, dt * 0.9));
        const met = events.balloon(s.at);
        if (met) { this.drop(s); events.crash(met, true); }
        else if (s.at.y < this.ground.floor(s.at.x, s.at.z, 1000)) { this.drop(s); events.crash(s.at, false); s.velocity.multiplyScalar(-0.5); }
        else if (active && far < 2.5) { events.strike(s.at); s.state = 'climb'; s.timer = 3.5; s.rest = 6 / pace; }
        else if (s.timer <= 0) { if (s.nearest < 9) events.miss(s.at); s.state = 'climb'; s.timer = 2.4; s.rest = 4.5 / pace; }
      } else {
        // Falling: spin, smoke, and gone into the streets.
        s.velocity.y -= 16 * dt;
        s.roll += dt * 7;
        if (Math.random() < dt * 40) particles.emit({ x: s.at.x, y: s.at.y, z: s.at.z, vx: 0, vy: 1, vz: 0, life: 0.9, size: 0.5, r: 1.2, g: 0.45, b: 0.2 });
        if (s.timer <= 0 || s.at.y < 2) { s.state = 'gone'; s.timer = 15 / pace; s.roll = 0; s.group.visible = false; return; }
      }
      if (s.state === 'circle' || s.state === 'climb' || s.state === 'lock') {
        this.want.sub(s.at);
        const reach = this.want.length() || 1;
        this.want.multiplyScalar(Math.min(speed, reach * 1.4) / reach);
        s.velocity.lerp(this.want, Math.min(1, dt * turn));
      }
      s.at.addScaledVector(s.velocity, dt);
      s.group.position.copy(s.at);
      if (s.state === 'lock') this.look.set(juno.x, juno.y + 1, juno.z);
      else this.look.copy(s.at).add(s.velocity);
      if (this.look.distanceToSquared(s.at) > 0.01) s.group.lookAt(this.look);
      const lean = Math.sin(time * 1.4 + s.phase) * 0.22;
      s.group.rotateZ(s.state === 'fall' ? s.roll : lean);
      s.prop.rotation.z += dt * (s.state === 'fall' ? 4 : 26);
      const blink = s.state === 'lock' ? (Math.sin(time * 34) > 0 ? 9 : 1.5) : s.state === 'dive' ? 9 : s.state === 'fall' ? 0.2 : 2.6;
      s.lamp.emissiveIntensity = blink;
      if ((s.state === 'dive' || s.state === 'lock') && Math.random() < dt * 60) particles.emit({ x: s.at.x, y: s.at.y, z: s.at.z, vx: 0, vy: 0, vz: 0, life: 0.45, size: 0.4, r: 2.2, g: 0.5, b: 0.25 });
    });
  }
}
