// Spark balloons: copper-foil bags the Magpies tie over the streets to pull
// charge out of the storm. Touch one and it goes off. They sway on their
// tethers, and as the city wakes they start to lean towards whoever is near.
// One that goes off is replaced a while later, once nobody is close to its mooring.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Layout, Point } from './layout';
import type { Particles } from './particles';
import { glowTexture, metalSkin } from './textures';

interface Balloon { home: THREE.Vector3; at: THREE.Vector3; live: boolean; closest: number; rest: number; phase: number; size: number; crackle: number; grown: number; back: number }

const DOWN = 12;
/** Seconds before a new one goes up, and how far off she has to be by then. */
const REFILL_SECONDS = 28;
const REFILL_CLEAR = 34;
/** Pass closer than this without touching and the wing takes charge from it. */
export const SKIM_RANGE = 6.2;

export class Balloons {
  private all: Balloon[];
  private bags: THREE.InstancedMesh;
  private caps: THREE.InstancedMesh;
  private lines: THREE.LineSegments;
  private linePoints: Float32Array;
  private halo: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  /** 0 to 1: how close the nearest live one is. */
  hum = 0;
  /** The balloon she has just brushed past, for one frame. */
  skimmed: Point | null = null;

  constructor(kit: Kit, scene: THREE.Scene, plan: Layout) {
    this.all = plan.moorings.map((m, i) => ({ home: new THREE.Vector3(m.x, m.y, m.z), at: new THREE.Vector3(m.x, m.y, m.z), live: true, closest: 99, rest: 0, phase: i * 1.7, size: 0.92 + ((i * 37) % 10) / 28, crackle: 0, grown: 1, back: 0 }));
    const metal = metalSkin(kit);
    const amount = this.all.length;
    // A ribbed onion shape, wide at the shoulder and drawn in at the neck.
    const outline = [[0.02, -1.5], [0.2, -1.42], [0.24, -1.2], [0.62, -0.8], [1.08, -0.1], [1.2, 0.45], [1.0, 1.0], [0.55, 1.36], [0.02, 1.5]].map(([r, y]) => new THREE.Vector2(r, y));
    const bag = new THREE.LatheGeometry(new THREE.SplineCurve(outline).getPoints(18), 30);
    const place = bag.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < place.count; i += 1) {
      const a = Math.atan2(place.getZ(i), place.getX(i));
      const k = 0.93 + 0.07 * Math.abs(Math.cos(a * 5));
      place.setXYZ(i, place.getX(i) * k, place.getY(i), place.getZ(i) * k);
    }
    bag.computeVertexNormals();
    this.bags = new THREE.InstancedMesh(bag, new THREE.MeshStandardMaterial({ color: 0xe58a4f, map: metal.map, bumpMap: metal.bump, bumpScale: 0.4, metalness: 0.75, roughness: 0.3, emissive: 0x2fd6c4, emissiveIntensity: 0.16 }), amount);
    this.caps = new THREE.InstancedMesh(new THREE.TorusGeometry(0.32, 0.075, 8, 18).rotateX(Math.PI / 2).translate(0, -1.3, 0), new THREE.MeshStandardMaterial({ color: 0x9ffff0, map: metal.map, emissive: 0x4ff0dc, emissiveIntensity: 2.4 }), amount);
    this.halo = new THREE.InstancedMesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: glowTexture(kit), color: 0x39c9ba, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }), amount);
    this.bags.name = 'balloons';
    this.bags.castShadow = true;
    this.linePoints = new Float32Array(amount * 6);
    const wire = new THREE.BufferGeometry();
    wire.setAttribute('position', new THREE.BufferAttribute(this.linePoints, 3).setUsage(THREE.DynamicDrawUsage));
    this.lines = new THREE.LineSegments(wire, new THREE.LineBasicMaterial({ color: 0xb8c9c0, transparent: true, opacity: 0.55 }));
    for (const mesh of [this.bags, this.caps, this.halo, this.lines]) { mesh.frustumCulled = false; scene.add(mesh); }
    this.halo.renderOrder = 4;
  }

  reset(): void {
    for (const b of this.all) { b.live = true; b.closest = 99; b.rest = 0; b.grown = 1; b.back = 0; b.at.copy(b.home); }
  }

  /** Takes one down and starts the wait for the next on its line. */
  private lose(b: Balloon): void {
    b.live = false;
    b.back = REFILL_SECONDS;
  }

  /** Sets off everything in the lamp's cone, and says where. */
  flash(from: Point, aim: Point, range: number): Point[] {
    const gone: Point[] = [];
    for (const b of this.all) {
      if (!b.live) continue;
      const dx = b.at.x - from.x;
      const dy = b.at.y - from.y - 1;
      const dz = b.at.z - from.z;
      const d = Math.hypot(dx, dy, dz) || 1;
      if (d > range || (dx * aim.x + dy * aim.y + dz * aim.z) / d < 0.8) continue;
      this.lose(b);
      gone.push({ x: b.at.x, y: b.at.y, z: b.at.z });
    }
    return gone;
  }

  /** The live one within `range` of a place, taken down. For Shrikes that fly into them. */
  hit(at: Point, range: number): Point | null {
    const b = this.all.find((one) => one.live && Math.hypot(one.at.x - at.x, one.at.y - at.y, one.at.z - at.z) < range);
    if (!b) return null;
    this.lose(b);
    return { x: b.at.x, y: b.at.y, z: b.at.z };
  }

  /** Every live one within `range`, set off by an arc. */
  arc(at: Point, range: number): Point[] {
    const gone: Point[] = [];
    for (;;) {
      const p = this.hit(at, range);
      if (!p) return gone;
      gone.push(p);
    }
  }

  /** The nearest live one, for the lesson on skimming. */
  nearest(at: Point): number {
    let best = Infinity;
    for (const b of this.all) if (b.live) best = Math.min(best, Math.hypot(b.at.x - at.x, b.at.y - at.y, b.at.z - at.z));
    return best;
  }

  /** Moves them, and returns the one that has just been touched. */
  update(dt: number, time: number, juno: Point, waking: number, camera: THREE.Camera, particles: Particles, active: boolean, flying: boolean): Point | null {
    let touched: Point | null = null;
    this.skimmed = null;
    this.hum = 0;
    this.all.forEach((b, i) => {
      const o = i * 6;
      if (!b.live && active) {
        b.back -= dt;
        if (b.back <= 0 && Math.hypot(b.home.x - juno.x, b.home.y - juno.y, b.home.z - juno.z) > REFILL_CLEAR) { b.live = true; b.grown = 0; b.closest = 99; b.rest = 0; b.at.copy(b.home); }
      }
      if (!b.live) {
        this.dummy.scale.setScalar(0);
        this.dummy.position.set(0, -50, 0);
        this.dummy.updateMatrix();
        this.linePoints.fill(0, o, o + 6);
        this.bags.setMatrixAt(i, this.dummy.matrix); this.caps.setMatrixAt(i, this.dummy.matrix); this.halo.setMatrixAt(i, this.dummy.matrix);
        return;
      }
      b.grown = Math.min(1, b.grown + dt / 2.5);
      const full = b.size * b.grown;
      let goX = b.home.x + Math.sin(time * 0.5 + b.phase) * 2.2;
      let goY = b.home.y + Math.sin(time * 0.8 + b.phase * 2) * 1.1;
      let goZ = b.home.z + Math.cos(time * 0.43 + b.phase) * 2.2;
      const dx = juno.x - b.at.x;
      const dy = juno.y + 1 - b.at.y;
      const dz = juno.z - b.at.z;
      const d = Math.hypot(dx, dy, dz) || 1;
      if (active && waking > 0 && d < 20) {
        const pull = Math.min(DOWN, 4 + waking * 7);
        goX += (dx / d) * pull; goY += (dy / d) * pull; goZ += (dz / d) * pull;
      }
      const ease = Math.min(1, dt * (0.7 + waking * 0.5));
      b.at.x += (goX - b.at.x) * ease;
      b.at.y += (goY - b.at.y) * ease;
      b.at.z += (goZ - b.at.z) * ease;
      this.hum = Math.max(this.hum, 1 - d / 24);
      if (active && d < 1.2 * b.size + 0.75) { this.lose(b); touched = { x: b.at.x, y: b.at.y, z: b.at.z }; }
      // A skim counts at the closest moment of the pass, once she starts to leave.
      b.rest = Math.max(0, b.rest - dt);
      if (!b.live || !active || !flying || d > SKIM_RANGE + 1.5) b.closest = 99;
      else if (d < b.closest) b.closest = d;
      else if (b.closest < SKIM_RANGE && d > b.closest + 0.35 && b.rest <= 0) { b.rest = 7; b.closest = 99; this.skimmed = { x: b.at.x, y: b.at.y, z: b.at.z }; }
      b.crackle -= dt;
      if (b.crackle <= 0 && d < 80) {
        b.crackle = 0.12 + Math.random() * 0.5;
        const a = Math.random() * Math.PI * 2;
        for (let k = 0; k < 5; k += 1) particles.emit({ x: b.at.x + Math.cos(a + k * 0.16) * 1.25, y: b.at.y + 0.6 - k * 0.3, z: b.at.z + Math.sin(a + k * 0.16) * 1.25, vx: 0, vy: 0, vz: 0, life: 0.16, size: 0.26, r: 0.7, g: 2.4, b: 2.1 });
      }
      this.dummy.position.copy(b.at);
      this.dummy.scale.setScalar(full);
      this.dummy.rotation.set((b.at.z - b.home.z) * 0.05, b.phase + time * 0.15, (b.home.x - b.at.x) * 0.05);
      this.dummy.updateMatrix();
      this.bags.setMatrixAt(i, this.dummy.matrix);
      this.caps.setMatrixAt(i, this.dummy.matrix);
      this.dummy.quaternion.copy(camera.quaternion);
      this.dummy.scale.setScalar(full * (1 + Math.sin(time * 7 + b.phase) * 0.06));
      this.dummy.updateMatrix();
      this.halo.setMatrixAt(i, this.dummy.matrix);
      this.linePoints[o] = b.at.x; this.linePoints[o + 1] = b.at.y - 1.4 * full; this.linePoints[o + 2] = b.at.z;
      this.linePoints[o + 3] = b.home.x; this.linePoints[o + 4] = b.home.y - 30; this.linePoints[o + 5] = b.home.z;
    });
    this.bags.instanceMatrix.needsUpdate = true;
    this.caps.instanceMatrix.needsUpdate = true;
    this.halo.instanceMatrix.needsUpdate = true;
    (this.lines.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    return touched;
  }
}
