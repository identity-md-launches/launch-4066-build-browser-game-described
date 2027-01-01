// The Hoard: the Magpies' airship, patched together from stolen roof copper. It
// hangs out over the harbour from the first minute and creeps nearer with every
// district lit. When the third comes alight it moors over the Harbour Beacon on
// three cables. Its searchlight hunts across the roofs: stay in the pool of
// light too long and it calls a bolt down, which hits whoever is underneath,
// Magpies and winches as well.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Bolts } from './bolts';
import { Batch } from './city';
import type { Ground, Layout, Point } from './layout';
import type { Particles } from './particles';
import { metalSkin } from './textures';

export interface Winch { at: Point; cut: boolean; charge: number }

export interface AirshipEvents {
  /** The searchlight has her: a bolt is on its way to this spot. */
  marked(at: Point): void;
  /** The bolt lands. */
  struck(at: Point): void;
  moored(): void;
}

export const STRIKE_RADIUS = 4.6;
const POOL = 6.4;
const MOORED = 142;
/** How far off it hangs with 0, 1 and 2 districts lit. */
const WAITING = [330, 250, 175];

export class Airship {
  readonly at = new THREE.Vector3();
  readonly winches: Winch[];
  state: 'far' | 'coming' | 'moored' | 'broken' = 'far';
  /** 0 to 1: how long the searchlight has had her. */
  watch = 0;
  private group = new THREE.Group();
  private fans: THREE.Object3D[] = [];
  private lamps: THREE.MeshStandardMaterial;
  private drums: THREE.Object3D[] = [];
  private cables: THREE.Mesh[] = [];
  private cableLook: THREE.MeshStandardMaterial;
  private shafts: THREE.Mesh[] = [];
  private shaftLook: THREE.MeshBasicMaterial;
  private cone: THREE.Mesh;
  private coneLook: THREE.MeshBasicMaterial;
  private light = new THREE.SpotLight(0xffe2b8, 0, 150, 0.12, 0.5, 1);
  private ring: THREE.Mesh;
  private ringLook: THREE.MeshBasicMaterial;
  private pool = new THREE.Vector3();
  private strikeAt = new THREE.Vector3();
  private strikeIn = 0;
  private cool = 0;
  private near = 0;
  private from = new THREE.Vector3();
  private to = new THREE.Vector3();
  private down = new THREE.Vector3(0, -1, 0);

  constructor(kit: Kit, scene: THREE.Scene, private plan: Layout, private ground: Ground) {
    const metal = metalSkin(kit);
    const paint = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.7, roughness: 0.5, metalness: 0.45, vertexColors: true, emissive: 0x24424a, emissiveIntensity: 0.35 });
    this.lamps = new THREE.MeshStandardMaterial({ map: metal.map, color: 0x7a2018, emissive: 0xff4a2c, emissiveIntensity: 4, fog: false });
    // The envelope: ten hoops of patched sheet, each cut from a different roof.
    const hull = new Batch();
    const long = 62;
    const width = (t: number) => 10.2 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t * 2 - 0.9) / 1.12, 2.3)), 0.62);
    const patch = [0x8e4a34, 0x3c5a66, 0xb8794a, 0x2f4650, 0xd9c7a0, 0x44606a, 0xa35a3a, 0x36505a, 0xb98a5a, 0x2f4650];
    patch.forEach((colour, i) => {
      const points: THREE.Vector2[] = [];
      for (let k = 0; k <= 3; k += 1) { const t = (i + k / 3) / patch.length; points.push(new THREE.Vector2(width(t) + (k === 0 || k === 3 ? 0.1 : 0), (t - 0.5) * long)); }
      hull.add(new THREE.LatheGeometry(points, 26), 0, 0, 0, colour, Math.PI / 2);
      if (i > 0) hull.add(new THREE.TorusGeometry(width(i / patch.length) + 0.12, 0.2, 5, 30), 0, 0, (i / patch.length - 0.5) * long, 0xd89a5c);
    });
    // A beak at the bow, a notched fan at the stern, and a gondola hung with loot.
    hull.add(new THREE.ConeGeometry(1.9, 6.5, 14), 0, -0.8, long / 2 + 0.2, 0xc58a55, Math.PI / 2 + 0.18);
    for (let i = 0; i < 4; i += 1) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      hull.add(new THREE.BoxGeometry(0.35, 9.5, 8), Math.sin(a) * 7, Math.cos(a) * 7, -long / 2 + 4.5, i % 2 === 0 ? 0xd9c7a0 : 0x8e4a34, 0, 0, -a);
    }
    hull.add(new THREE.BoxGeometry(4.6, 3, 19), 0, -11.6, 3, 0x5c4a3a);
    hull.add(new THREE.BoxGeometry(5.2, 0.4, 20), 0, -10, 3, 0xd89a5c);
    hull.add(new THREE.CylinderGeometry(2.3, 2.3, 4.6, 16, 1, false, 0, Math.PI), 0, -13, 12.5, 0x5c4a3a, 0, 0, Math.PI / 2);
    for (const [x, z] of [[-1.8, -4], [1.8, -4], [-1.8, 10], [1.8, 10]]) hull.add(new THREE.CylinderGeometry(0.1, 0.1, 4, 6), x, -8.6, z, 0x2b3542);
    for (let i = 0; i < 9; i += 1) hull.add(new THREE.TorusGeometry(0.8 + (i % 3) * 0.25, 0.22, 6, 14), ((i * 7) % 5) - 2, -13.8 - (i % 2) * 0.6, -4 + i * 1.5, 0xe08a4a, i, i * 2);
    const ship = hull.build(paint);
    this.group.add(ship);
    const lights = new Batch();
    for (const s of [-1, 1]) {
      lights.add(new THREE.SphereGeometry(1.1, 16, 12), s * 4.4, 2.2, long / 2 - 5.5, 0xffffff);
      for (let i = 0; i < 6; i += 1) lights.add(new THREE.BoxGeometry(0.12, 0.8, 1.2), s * 2.36, -11.4, -4 + i * 2.8, 0xffffff);
      lights.add(new THREE.SphereGeometry(0.5, 10, 8), s * 9.6, 0, -4, 0xffffff);
    }
    lights.add(new THREE.SphereGeometry(0.8, 12, 10), 0, 9, -long / 2 + 8, 0xffffff);
    this.lamps.vertexColors = true;
    this.group.add(lights.build(this.lamps, false));
    const bladeShape = new Batch();
    for (let i = 0; i < 3; i += 1) bladeShape.add(new THREE.BoxGeometry(6, 0.5, 0.12), 0, 0, 0, 0xe0a068, 0.3, 0, (i / 3) * Math.PI);
    bladeShape.add(new THREE.SphereGeometry(0.6, 10, 8), 0, 0, 0, 0x2b3542);
    const blades = bladeShape.build(paint).geometry;
    for (const [x, z] of [[-9.5, -13], [9.5, -13], [-10.5, 9], [10.5, 9]]) {
      const fan = new THREE.Mesh(blades, paint);
      fan.position.set(x, -4, z);
      this.group.add(fan);
      this.fans.push(fan);
    }
    this.group.traverse((o) => { o.frustumCulled = false; });
    this.group.name = 'airship';
    scene.add(this.group);

    // The searchlight: a shaft, a real light at its foot, and the ring that warns of a bolt.
    const beam = new THREE.CylinderGeometry(0.06, 1, 1, 56, 6, true).translate(0, -0.5, 0);
    const place = beam.attributes.position as THREE.BufferAttribute;
    const fade = new Float32Array(place.count * 3);
    for (let i = 0; i < place.count; i += 1) { const v = 0.25 + Math.pow(1 + place.getY(i), 1.5); fade.fill(v, i * 3, i * 3 + 3); }
    beam.setAttribute('color', new THREE.BufferAttribute(fade, 3));
    this.coneLook = new THREE.MeshBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.1, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, vertexColors: true, fog: false });
    this.cone = new THREE.Mesh(beam, this.coneLook);
    this.cone.frustumCulled = false;
    this.cone.renderOrder = 4;
    this.ringLook = new THREE.MeshBasicMaterial({ color: 0xff5a36, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.93, 1, 44).rotateX(-Math.PI / 2), this.ringLook);
    this.ring.name = 'strike-ring';
    this.ring.renderOrder = 4;
    scene.add(this.cone, this.light, this.light.target, this.ring);

    // Winches on three roofs, and the cables that will run up from them.
    this.winches = plan.winches.map((w) => ({ at: { x: w.x, y: w.y, z: w.z }, cut: false, charge: 0 }));
    const base = new Batch();
    base.add(new THREE.BoxGeometry(2, 0.3, 2), 0, 0.15, 0, 0x2f4650);
    for (const s of [-1, 1]) base.add(new THREE.BoxGeometry(0.2, 1.3, 1.2), s * 0.85, 0.8, 0, 0xc4572f);
    const drum = new Batch();
    drum.add(new THREE.CylinderGeometry(0.42, 0.42, 1.5, 18), 0, 0, 0, 0xd89a5c, 0, 0, Math.PI / 2);
    for (const s of [-1, 1]) drum.add(new THREE.TorusGeometry(0.56, 0.08, 6, 22), s * 0.7, 0, 0, 0xe9dfc4, 0, Math.PI / 2);
    drum.add(new THREE.BoxGeometry(0.1, 1.5, 0.14), 1.1, 0, 0, 0xe9dfc4);
    const baseShape = base.build(paint).geometry;
    const drumShape = drum.build(paint).geometry;
    this.cableLook = new THREE.MeshStandardMaterial({ map: metal.map, color: 0x9a6a48, emissive: 0xff5a30, emissiveIntensity: 1.4, roughness: 0.5, metalness: 0.4 });
    this.shaftLook = new THREE.MeshBasicMaterial({ color: 0xff6a48, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    for (const w of this.winches) {
      const foot = new THREE.Mesh(baseShape, paint);
      foot.position.set(w.at.x, w.at.y, w.at.z);
      foot.castShadow = true;
      foot.receiveShadow = true;
      const spool = new THREE.Mesh(drumShape, paint);
      spool.position.set(w.at.x, w.at.y + 1.05, w.at.z);
      spool.castShadow = true;
      const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 1, 7).translate(0, 0.5, 0), this.cableLook);
      cable.frustumCulled = false;
      const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1, 10, 1, true).translate(0, 0.5, 0), this.shaftLook);
      halo.frustumCulled = false;
      halo.renderOrder = 3;
      scene.add(foot, spool, cable, halo);
      this.drums.push(spool);
      this.cables.push(cable);
      this.shafts.push(halo);
    }
    this.reset();
  }

  reset(): void {
    this.state = 'far';
    this.watch = 0;
    this.strikeIn = 0;
    this.cool = 3;
    this.near = WAITING[0];
    for (const w of this.winches) { w.cut = false; w.charge = 0; }
    this.pool.set(0, 64, 40);
    this.group.rotation.set(0, 0, 0);
    this.hang(0, 0);
  }

  get left(): number { return this.winches.filter((w) => !w.cut).length; }

  /** Lets the ship go once the last cable has parted. */
  cut(index: number, bolts: Bolts): void {
    const w = this.winches[index];
    if (w.cut) return;
    w.cut = true;
    w.charge = 1;
    this.anchor(index, this.to);
    this.from.set(w.at.x, w.at.y + 1.4, w.at.z);
    for (let i = 0; i < 3; i += 1) bolts.strike(this.from, this.to, 0xffb070, 0.3, 0.55);
    if (this.left === 0) { this.state = 'broken'; this.watch = 0; this.strikeIn = 0; }
  }

  private hang(time: number, dt: number): void {
    const { beacon } = this.plan;
    if (this.state === 'far') {
      const a = -2.0 + Math.sin(time * 0.05) * 0.25;
      this.at.set(beacon.x + Math.cos(a) * this.near, 128 + Math.sin(time * 0.3) * 2, beacon.z + Math.sin(a) * this.near);
      this.group.rotation.set(0, Math.sin(time * 0.05) * 0.4 + 0.9, 0);
    } else {
      this.at.y += Math.sin(time * 0.7) * dt * 0.5;
    }
    this.group.position.copy(this.at);
  }

  /** Where a cable meets the hull. */
  private anchor(index: number, into: THREE.Vector3): THREE.Vector3 {
    const w = this.winches[index].at;
    const flat = Math.hypot(w.x - this.at.x, w.z - this.at.z) || 1;
    return into.set(this.at.x + ((w.x - this.at.x) / flat) * 5, this.at.y - 9, this.at.z + ((w.z - this.at.z) / flat) * 5);
  }

  update(dt: number, time: number, lit: number, juno: Point, drift: Point, pace: number, active: boolean, particles: Particles, bolts: Bolts, events: AirshipEvents): void {
    const { beacon } = this.plan;
    const moving = this.state === 'coming';
    if (this.state === 'far') {
      this.near += (WAITING[Math.min(2, lit)] - this.near) * Math.min(1, dt * 0.25);
      if (lit >= 3) this.state = 'coming';
    } else if (moving) {
      const gap = Math.hypot(beacon.x - this.at.x, beacon.z - this.at.z);
      const step = Math.min(gap, Math.max(4, gap * 0.5) * dt);
      if (gap > 0.01) { this.at.x += ((beacon.x - this.at.x) / gap) * step; this.at.z += ((beacon.z - this.at.z) / gap) * step; }
      this.at.y += (MOORED - this.at.y) * Math.min(1, dt * 0.6);
      if (gap < 2) { this.state = 'moored'; events.moored(); }
    } else if (this.state === 'broken') {
      // Adrift: up and away over the harbour, listing, trailing its copper.
      this.at.x += dt * 9;
      this.at.y += dt * 5;
      this.at.z -= dt * 13;
      this.group.rotation.z += (0.42 - this.group.rotation.z) * dt * 0.4;
      this.group.rotation.x += (0.14 - this.group.rotation.x) * dt * 0.4;
      if (this.at.y < 330 && Math.random() < dt * 24) particles.emit({ x: this.at.x + (Math.random() - 0.5) * 20, y: this.at.y - 13, z: this.at.z + (Math.random() - 0.5) * 20, vx: 0, vy: -4, vz: 0, life: 2.2, size: 0.7, r: 2.2, g: 1.1, b: 0.4, lift: -7 });
    }
    this.hang(time, dt);
    if (this.state === 'moored') {
      const lost = 3 - this.left;
      this.group.rotation.z += (Math.sin(time * 0.6) * 0.03 + lost * 0.07 - this.group.rotation.z) * Math.min(1, dt);
      this.group.rotation.y += (0.6 + lost * 0.35 - this.group.rotation.y) * Math.min(1, dt * 0.3);
    }
    this.group.visible = this.at.y < 420;
    for (const fan of this.fans) fan.rotation.z += dt * (moving ? 16 : 6);
    this.lamps.emissiveIntensity = this.state === 'broken' ? 0.6 + Math.random() : 3.4 + Math.sin(time * 2.4) * 1.2;

    // Cables: strung up from the winches as she settles, red-hot, humming.
    const strung = this.state === 'moored';
    this.cableLook.emissiveIntensity = 1.2 + Math.sin(time * 6) * 0.7;
    this.shaftLook.opacity = 0.14 + Math.sin(time * 6) * 0.05;
    this.winches.forEach((w, i) => {
      const live = strung && !w.cut;
      this.cables[i].visible = live;
      this.shafts[i].visible = live;
      this.drums[i].rotation.x += dt * (w.cut ? Math.max(0, 14 - w.charge * 14) : w.charge * 16);
      if (!live) return;
      this.anchor(i, this.to);
      this.from.set(w.at.x, w.at.y + 1.3, w.at.z);
      this.to.sub(this.from);
      const reach = this.to.length();
      for (const mesh of [this.cables[i], this.shafts[i]]) {
        mesh.position.copy(this.from);
        mesh.scale.set(1, reach, 1);
        mesh.quaternion.setFromUnitVectors(THREE.Object3D.DEFAULT_UP, this.to.clone().normalize());
      }
      if (Math.random() < dt * 9) particles.emit({ x: w.at.x, y: w.at.y + 1.6, z: w.at.z, vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 3, vz: (Math.random() - 0.5) * 4, life: 0.6, size: 0.16, r: 2.4, g: 1, b: 0.4, lift: -9 });
    });

    this.hunt(dt, time, juno, drift, pace, active && strung, bolts, events);
  }

  /** The searchlight and its bolts. */
  private hunt(dt: number, time: number, juno: Point, drift: Point, pace: number, active: boolean, bolts: Bolts, events: AirshipEvents): void {
    this.cone.visible = active;
    this.light.intensity = active ? 760 : 0;
    this.ring.visible = active && this.strikeIn > 0;
    this.watch = active ? this.watch : 0;
    if (!active) { this.strikeIn = 0; return; }
    this.from.set(this.at.x, this.at.y - 13, this.at.z);
    this.cool = Math.max(0, this.cool - dt);
    const range = Math.hypot(juno.x - this.at.x, juno.z - this.at.z);
    const hunting = range < 135 && this.strikeIn <= 0;
    // It sweeps the roofs in a slow figure, then follows whoever it finds.
    this.to.set(this.at.x + Math.cos(time * 0.27) * 80, 58, this.at.z + Math.sin(time * 0.54) * 74);
    if (hunting) this.to.set(juno.x + Math.sin(time * 1.1) * 4, juno.y, juno.z + Math.cos(time * 0.9) * 4);
    this.to.sub(this.pool);
    const gap = this.to.length() || 1;
    this.pool.addScaledVector(this.to, Math.min(1, ((hunting ? (gap > 13 ? 19 : 8.4) * pace : 20) * dt) / gap));
    this.pool.y += ((hunting ? juno.y : 58) - this.pool.y) * Math.min(1, dt * 3);

    const off = Math.hypot(juno.x - this.pool.x, juno.z - this.pool.z);
    const seen = off < POOL && Math.abs(juno.y - this.pool.y) < 9 && this.ground.sight(this.from, { x: juno.x, y: juno.y + 1, z: juno.z }) > 0.97;
    this.watch = Math.max(0, Math.min(1, this.watch + (seen && this.cool <= 0 ? dt / (1.5 / pace) : -dt * 0.8)));
    if (this.watch >= 1 && this.strikeIn <= 0) {
      this.watch = 0;
      this.strikeIn = 1.15 / pace;
      this.strikeAt.set(juno.x + drift.x * 0.35, juno.y, juno.z + drift.z * 0.35);
      events.marked(this.strikeAt);
    }
    if (this.strikeIn > 0) {
      this.strikeIn -= dt;
      const t = Math.max(0, this.strikeIn / (1.15 / pace));
      this.ring.position.set(this.strikeAt.x, this.strikeAt.y + 0.15, this.strikeAt.z);
      this.ring.scale.setScalar(STRIKE_RADIUS * (1 + t * 1.6));
      this.ringLook.opacity = 0.5 + (1 - t) * 0.5;
      if (this.strikeIn <= 0) {
        this.cool = 2.6 / pace;
        for (let i = 0; i < 3; i += 1) bolts.strike(this.from, this.strikeAt, 0xa8f4fa, 0.3, 0.45);
        events.struck({ x: this.strikeAt.x, y: this.strikeAt.y, z: this.strikeAt.z });
      }
    }
    this.to.subVectors(this.pool, this.from);
    const reach = this.to.length();
    this.cone.position.copy(this.from);
    this.cone.scale.set(POOL, reach, POOL);
    this.cone.quaternion.setFromUnitVectors(this.down, this.to.normalize());
    const hot = this.strikeIn > 0 ? 1 : this.watch;
    this.coneLook.color.setRGB(1, 0.85 - hot * 0.45, 0.62 - hot * 0.42);
    // Seen from inside it is all edges, so it thins out round her.
    this.coneLook.opacity = (0.09 + hot * 0.1) * Math.min(1, 0.3 + Math.max(0, off - POOL) / 14);
    this.light.color.copy(this.coneLook.color);
    this.light.position.copy(this.from);
    this.light.angle = Math.atan2(POOL, reach);
    this.light.target.position.copy(this.pool);
    this.light.target.updateMatrixWorld();
  }
}
