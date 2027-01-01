// The Magpies: copper thieves who walk the roofs with torches. Step into the
// beam and they give chase; a flash of the helmet lamp blinds them, and landing
// on one from above puts him down for longer.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch } from './city';
import type { Ground, Layout, Point, Roof } from './layout';
import type { Contacts } from './contacts';
import type { Particles } from './particles';
import { fadeShape, shaftLook, type Shaft } from './shafts';
import { clothSkin, metalSkin } from './textures';

type State = 'patrol' | 'notice' | 'chase' | 'windup' | 'rest' | 'dazed' | 'home';

export interface MagpieEvents {
  /** Called when a prod lands. Returns false if it did no harm. */
  prod(from: Point): boolean;
  noticed(): void;
  swing(): void;
}

interface Magpie {
  group: THREE.Group;
  legs: THREE.Object3D[];
  arm: THREE.Object3D;
  beam: Shaft;
  bulb: THREE.MeshStandardMaterial;
  roof: Roof;
  route: Array<[number, number]>;
  leg: number;
  at: THREE.Vector3;
  facing: number;
  state: State;
  timer: number;
  seen: number;
  stride: number;
  moving: number;
  sway: number;
  /** Comes down from the airship: not there until it is. */
  late: boolean;
  /** Metres still to slide down the rope. */
  drop: number;
}

const SIGHT = 17;
const HALF_ANGLE = 0.46;
const STOPS = 4.2;
const CALM = new THREE.Color(0xffdf9a);
const ANGRY = new THREE.Color(0xff5a36);

export class Magpies {
  private flock: Magpie[] = [];
  /** Two real lights for the nearest torches. The airship borrows the second for its searchlight. */
  readonly spots: THREE.SpotLight[] = [];
  lent = false;
  /** 0 to 1: how sure the nearest Magpie is that someone is there. */
  notice = 0;
  chasing = 0;
  private siege = false;

  constructor(kit: Kit, scene: THREE.Scene, plan: Layout, private ground: Ground) {
    const cloth = clothSkin(kit);
    const metal = metalSkin(kit);
    const coat = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.5, roughness: 0.78, vertexColors: true });
    const legMaterial = new THREE.MeshStandardMaterial({ map: cloth.map, color: 0x2c3a46, roughness: 0.8 });
    const tin = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, color: 0xb98a5a, roughness: 0.4, metalness: 0.7 });
    // A long coat with a white bib, a flat cap and a tin mask that comes to a beak.
    const batch = new Batch();
    batch.add(new THREE.CylinderGeometry(0.2, 0.36, 0.95, 14), 0, 1.02, 0, 0x26333f);
    batch.add(new THREE.CylinderGeometry(0.22, 0.2, 0.3, 14), 0, 1.6, 0, 0x26333f);
    batch.add(new THREE.BoxGeometry(0.26, 0.5, 0.06), 0, 1.42, 0.185, 0xf1ebdc, -0.06);
    batch.add(new THREE.SphereGeometry(0.16, 14, 10), 0, 1.86, 0, 0x8d5f49);
    batch.add(new THREE.ConeGeometry(0.1, 0.36, 10), 0, 1.83, 0.26, 0xc58a55, Math.PI / 2 + 0.25);
    batch.add(new THREE.CylinderGeometry(0.2, 0.21, 0.1, 16), 0, 1.99, -0.01, 0x46606a);
    batch.add(new THREE.BoxGeometry(0.28, 0.03, 0.2), 0, 1.96, 0.18, 0x46606a);
    batch.add(new THREE.BoxGeometry(0.12, 0.52, 0.12), -0.3, 1.42, 0.02, 0x26333f, 0.1, 0, -0.16);
    for (const s of [-1, 1]) batch.add(new THREE.BoxGeometry(0.17, 0.62, 0.05), s * 0.12, 0.72, -0.31, 0x1b2630, 0.3, 0, s * 0.08);
    // The sack of stolen wire.
    batch.add(new THREE.SphereGeometry(0.24, 12, 8), -0.12, 1.4, -0.3, 0xa87a4e);
    batch.add(new THREE.TorusGeometry(0.15, 0.04, 6, 14), -0.12, 1.66, -0.32, 0xe08a4a, 1.2);
    const shape = batch.build(coat).geometry;
    const legShape = new THREE.CapsuleGeometry(0.085, 0.46, 4, 8);
    const armShape = new THREE.CapsuleGeometry(0.07, 0.42, 4, 8);
    const torchShape = new THREE.CylinderGeometry(0.075, 0.045, 0.32, 12).rotateX(Math.PI / 2);
    const bulbShape = new THREE.CircleGeometry(0.068, 14);
    // Drawn narrower than he sees, so it hangs in the air; the pool his lamp throws on the roof shows the rest.
    const reach = 2.1;
    const beamShape = fadeShape(new THREE.ConeGeometry(reach, 11, 32, 12, true).rotateX(-Math.PI / 2).translate(0, 0, 5.5), (_x, _y, z) => Math.pow(Math.max(0, 1 - z / 11), 1.5));

    for (const { roof, count, late } of plan.guarded) {
      for (let i = 0; i < count; i += 1) {
        const group = new THREE.Group();
        group.name = 'magpie';
        const add = (geometry: THREE.BufferGeometry, material: THREE.Material, holder: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
          const mesh = new THREE.Mesh(geometry, material);
          mesh.position.set(x, y, z);
          mesh.castShadow = true;
          holder.add(mesh);
          return mesh;
        };
        add(shape, coat, group);
        const legs = [-1, 1].map((s) => {
          const leg = new THREE.Group();
          leg.position.set(s * 0.12, 0.68, 0);
          group.add(leg);
          add(legShape, legMaterial, leg, 0, -0.34, 0);
          return leg;
        });
        const arm = new THREE.Group();
        arm.position.set(0.3, 1.62, 0);
        group.add(arm);
        add(armShape, legMaterial, arm, 0, -0.06, 0.26).rotation.x = Math.PI / 2;
        add(torchShape, tin, arm, 0, -0.06, 0.62);
        const bulb = new THREE.MeshStandardMaterial({ color: 0xffffff, map: metal.map, emissive: CALM.clone(), emissiveIntensity: 3 });
        add(bulbShape, bulb, arm, 0, -0.06, 0.785).castShadow = false;
        const beam = shaftLook(CALM, 0.3, 1.8);
        const cone = add(beamShape, beam.material, arm, 0, -0.06, 0.78);
        cone.castShadow = false;
        cone.rotation.x = 0.02;
        cone.renderOrder = 3;
        scene.add(group);
        const inX = roof.w / 2 - 3.4;
        const inZ = roof.d / 2 - 3.4;
        const loop: Array<[number, number]> = [[-inX, -inZ], [inX, -inZ], [inX, inZ], [-inX, inZ]];
        const route = (i % 2 === 0 ? loop : loop.slice().reverse()).map(([x, z]): [number, number] => [roof.x + x, roof.z + z]);
        this.flock.push({ group, legs, arm, beam, bulb, roof, route, leg: 0, at: new THREE.Vector3(), facing: 0, state: 'patrol', timer: 0, seen: 0, stride: 0, moving: 0, sway: i * 2.1, late, drop: 0 });
      }
    }
    for (let i = 0; i < 2; i += 1) {
      const light = new THREE.SpotLight(CALM.getHex(), 0, 26, HALF_ANGLE, 0.5, 1.4);
      scene.add(light, light.target);
      this.spots.push(light);
    }
    this.reset();
  }

  reset(): void {
    const used = new Map<Roof, number>();
    for (const m of this.flock) {
      const n = used.get(m.roof) ?? 0;
      used.set(m.roof, n + 1);
      const from = (n * 2) % 4;
      const [x, z] = m.route[from];
      m.leg = (from + 1) % 4;
      m.at.set(x, m.roof.top, z);
      const [nx, nz] = m.route[m.leg];
      m.facing = Math.atan2(nx - x, nz - z);
      m.state = 'patrol'; m.timer = 0; m.seen = 0; m.moving = 0; m.drop = 0;
    }
    this.siege = false;
    this.notice = 0;
    this.chasing = 0;
  }

  /** The crews from the airship slide down on to the winch roofs. */
  land(): void {
    this.siege = true;
    for (const m of this.flock) if (m.late) m.drop = 40;
  }

  /** A Shrike's cry, or a botched crank: everyone on his feet on that roof turns to look. Returns how many. */
  alert(at: Point, range: number): number {
    let woken = 0;
    for (const m of this.flock) {
      if ((m.late && !this.siege) || (m.state !== 'patrol' && m.state !== 'home')) continue;
      if (Math.abs(m.at.y - at.y) > 5 || Math.hypot(m.at.x - at.x, m.at.z - at.z) > range) continue;
      m.state = 'notice';
      m.timer = 0.6;
      m.seen = 1;
      woken += 1;
    }
    return woken;
  }

  /** Puts down everyone in a circle, and says where they stood. */
  fell(at: Point, range: number, seconds: number): Point[] {
    const down: Point[] = [];
    for (const m of this.flock) {
      if ((m.late && !this.siege) || m.state === 'dazed') continue;
      if (Math.hypot(m.at.x - at.x, m.at.y - at.y, m.at.z - at.z) > range) continue;
      m.state = 'dazed';
      m.timer = seconds;
      m.seen = 0;
      down.push({ x: m.at.x, y: m.at.y + 1, z: m.at.z });
    }
    return down;
  }

  /** The lamp's flash. Returns how many it caught. */
  dazzle(from: Point, aimX: number, aimZ: number, range: number): number {
    let caught = 0;
    for (const m of this.flock) {
      const dx = m.at.x - from.x;
      const dz = m.at.z - from.z;
      const d = Math.hypot(dx, dz);
      if (d > range || Math.abs(m.at.y - from.y) > 6 || m.state === 'dazed' || (m.late && !this.siege)) continue;
      if (d > 3.2 && (dx * aimX + dz * aimZ) / d < 0.45) continue;
      m.state = 'dazed';
      m.timer = 5;
      m.seen = 0;
      caught += 1;
    }
    return caught;
  }

  /** Landing on one. True if somebody was underfoot. */
  stomp(at: Point): boolean {
    for (const m of this.flock) {
      if ((m.state === 'dazed' && m.timer > 5) || (m.late && !this.siege)) continue;
      const dy = at.y - m.at.y;
      if (dy > 0.2 && dy < 2.4 && Math.hypot(at.x - m.at.x, at.z - m.at.z) < 1.25) { m.state = 'dazed'; m.timer = 11; m.seen = 0; return true; }
    }
    return false;
  }

  /** The dark patch under each of them. */
  stand(contacts: Contacts): void {
    for (const m of this.flock) if (m.group.visible && m.drop < 4) contacts.put(m.at.x, m.at.y, m.at.z, 1.7 - m.drop * 0.3);
  }

  /** The nearest one still on his feet, for the flash's own aim. */
  near(at: Point, range: number): boolean {
    return this.flock.some((m) => !(m.late && !this.siege) && m.state !== 'dazed' && Math.abs(m.at.y - at.y) < 6 && Math.hypot(m.at.x - at.x, m.at.z - at.z) < range);
  }

  update(dt: number, time: number, juno: Point, noise: number, pace: number, active: boolean, particles: Particles, events: MagpieEvents): void {
    this.notice = 0;
    this.chasing = 0;
    let near: Magpie | null = null;
    let second: Magpie | null = null;
    let nearD = Infinity;
    let secondD = Infinity;
    for (const m of this.flock) {
      const dx = juno.x - m.at.x;
      const dz = juno.z - m.at.z;
      const flat = Math.hypot(dx, dz) || 0.001;
      const dy = juno.y - m.at.y;
      const far = Math.hypot(flat, dy);
      m.group.visible = far < 170 && (!m.late || this.siege);
      if (!m.group.visible) continue;
      if (far < nearD) { second = near; secondD = nearD; near = m; nearD = far; } else if (far < secondD) { second = m; secondD = far; }
      const onRoof = Math.abs(dy) < 3.5 && juno.x > m.roof.solid.x0 - 1 && juno.x < m.roof.solid.x1 + 1 && juno.z > m.roof.solid.z0 - 1 && juno.z < m.roof.solid.z1 + 1;
      const towards = Math.atan2(dx, dz);
      let off = towards - m.facing;
      off = Math.atan2(Math.sin(off), Math.cos(off));
      let sees = false;
      if (m.drop > 0) m.drop = Math.max(0, m.drop - dt * 16);
      if (active && m.drop <= 0 && far < SIGHT && Math.abs(dy) < 7) {
        sees = (Math.abs(off) < HALF_ANGLE && far < SIGHT) || flat < 2.6 || (noise > 0.4 && onRoof);
        if (sees && this.ground.sight({ x: m.at.x, y: m.at.y + 1.7, z: m.at.z }, { x: juno.x, y: juno.y + 1.2, z: juno.z }) < 0.98) sees = false;
      }
      let goX = 0;
      let goZ = 0;
      let speed = 0;
      let turnTo = m.facing;
      m.timer -= dt;
      if (m.state === 'patrol' || m.state === 'home') {
        m.seen = sees ? Math.min(1, m.seen + dt * (far < 6 ? 3.4 : 1.7) * pace) : Math.max(0, m.seen - dt * 0.6);
        const [tx, tz] = m.route[m.leg];
        const d = Math.hypot(tx - m.at.x, tz - m.at.z);
        if (d < 0.4) { m.leg = (m.leg + 1) % 4; m.timer = 1.1; m.state = 'patrol'; }
        turnTo = Math.atan2(tx - m.at.x, tz - m.at.z);
        if (m.timer <= 0 || m.state === 'home') { speed = 2.1; goX = (tx - m.at.x) / Math.max(d, 0.01); goZ = (tz - m.at.z) / Math.max(d, 0.01); }
        if (m.seen > 0.35) { turnTo = towards; speed *= 0.3; }
        if (m.seen >= 1) { m.state = 'notice'; m.timer = 0.45; events.noticed(); }
      } else if (m.state === 'notice') {
        turnTo = towards;
        if (m.timer <= 0) { m.state = 'chase'; m.timer = 6; }
      } else if (m.state === 'chase') {
        turnTo = towards;
        this.chasing += 1;
        if (sees && onRoof) m.timer = 4;
        if (m.timer <= 0 || !active) { m.state = 'home'; m.seen = 0; }
        else if (onRoof && flat < 2.1 && Math.abs(dy) < 1.8) { m.state = 'windup'; m.timer = 0.42 / pace; events.swing(); }
        else if (flat > 1.4) { speed = 6.3 * pace; goX = dx / flat; goZ = dz / flat; }
      } else if (m.state === 'windup') {
        this.chasing += 1;
        turnTo = towards;
        if (m.timer <= 0) {
          if (active && flat < 2.7 && Math.abs(dy) < 1.5) events.prod(m.at);
          m.state = 'rest';
          m.timer = 0.9;
        }
      } else if (m.state === 'rest') {
        this.chasing += 1;
        if (m.timer <= 0) { m.state = 'chase'; m.timer = 4; }
      } else {
        // Dazed: stars round his cap.
        if (Math.random() < dt * 9) {
          const a = time * 5 + m.sway;
          particles.emit({ x: m.at.x + Math.cos(a) * 0.45, y: m.at.y + 1.7, z: m.at.z + Math.sin(a) * 0.45, vx: 0, vy: 0.4, vz: 0, life: 0.6, size: 0.16, r: 1.8, g: 1.5, b: 0.7 });
        }
        if (m.timer <= 0) { m.state = 'home'; m.seen = 0; }
      }
      this.notice = Math.max(this.notice, m.state === 'patrol' || m.state === 'home' ? m.seen : m.state === 'dazed' ? 0 : 1);
      let swing = turnTo - m.facing;
      swing = Math.atan2(Math.sin(swing), Math.cos(swing));
      if (m.state !== 'dazed') m.facing += swing * Math.min(1, dt * (m.state === 'patrol' ? 2.6 : 8));
      m.moving += (speed - m.moving) * Math.min(1, dt * 8);
      m.at.x += goX * m.moving * dt;
      m.at.z += goZ * m.moving * dt;
      this.ground.push(m.at, 0.45, m.at.y);
      const s = m.roof.solid;
      m.at.x = Math.max(s.x0 + 0.9, Math.min(s.x1 - 0.9, m.at.x));
      m.at.z = Math.max(s.z0 + 0.9, Math.min(s.z1 - 0.9, m.at.z));

      m.stride += dt * m.moving * STOPS * 0.5;
      const down = m.state === 'dazed' && m.timer < 11 ? Math.min(1, m.timer * 2) : 0;
      m.group.position.set(m.at.x, m.at.y + m.drop + Math.abs(Math.sin(m.stride)) * 0.05 * Math.min(1, m.moving), m.at.z);
      m.group.rotation.set(down * -0.35, m.facing, down * Math.sin(time * 3 + m.sway) * 0.14, 'YXZ');
      m.legs[0].rotation.x = Math.sin(m.stride) * 0.6 * Math.min(1, m.moving / 2);
      m.legs[1].rotation.x = -m.legs[0].rotation.x;
      const windup = m.state === 'windup' ? -1.3 : m.state === 'rest' && m.timer > 0.6 ? 0.5 : 0;
      m.arm.rotation.x += ((m.state === 'dazed' ? 1.1 : windup) - m.arm.rotation.x) * Math.min(1, dt * 14);
      m.arm.rotation.y = m.state === 'patrol' ? Math.sin(time * 0.9 + m.sway) * 0.28 : 0;
      const heat = m.state === 'patrol' || m.state === 'home' ? m.seen : 1;
      m.beam.colour.copy(CALM).lerp(ANGRY, heat);
      m.bulb.emissive.copy(m.beam.colour);
      m.beam.strength.value = m.state === 'dazed' ? 0 : 0.34 + heat * 0.2;
      m.bulb.emissiveIntensity = m.state === 'dazed' ? 0.1 : 3;
    }
    [near, second].forEach((m, i) => {
      if (i === 1 && this.lent) return;
      const light = this.spots[i];
      light.angle = HALF_ANGLE;
      light.distance = 26;
      light.decay = 1.4;
      const d = i === 0 ? nearD : secondD;
      if (!m || m.state === 'dazed' || d > 80) { light.intensity = 0; return; }
      const yaw = m.facing + m.arm.rotation.y;
      light.color.copy(m.beam.colour);
      light.intensity = 130;
      light.position.set(m.at.x + Math.sin(yaw) * 0.9 + Math.cos(yaw) * 0.3, m.at.y + 1.55, m.at.z + Math.cos(yaw) * 0.9 - Math.sin(yaw) * 0.3);
      light.target.position.set(light.position.x + Math.sin(yaw) * 9, m.at.y + 0.2, light.position.z + Math.cos(yaw) * 9);
    });
  }
}
