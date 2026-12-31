// How Juno moves: running and rolling on the roofs, the wing, and the line.
// It knows about solids and input. It knows nothing of generators or Magpies.
import * as THREE from 'three';
import type { InputState } from '../platform/kit/types';
import { EDGE, type Ground, type Point, type Solid } from './layout';

export const RUN = 8.6;
export const GRAPPLE_RANGE = 52;
export const DASH_CHARGES = 2;
const RADIUS = 0.45;
const GRAVITY = 27;
const JUMP = 11.2;
const DASH_RECHARGE = 3.4;
const FASTEST = 33;

export type Mode = 'ground' | 'air' | 'glide' | 'zip';
export type MoveEvent = 'jump' | 'open' | 'close' | 'land' | 'thud' | 'bump' | 'throw' | 'catch' | 'dash' | 'ready' | 'step' | 'nohook';

export class Mover {
  readonly at = new THREE.Vector3();
  readonly velocity = new THREE.Vector3();
  mode: Mode = 'ground';
  heading = 0;
  pitch = -0.12;
  bank = 0;
  airspeed = 0;
  rolling = 0;
  charges = DASH_CHARGES;
  recharge = 0;
  /** How far she fell onto the roof she just landed on, for hard landings. */
  impact = 0;
  /** The ledge a line would catch right now. */
  aim: { point: Point; solid: Solid } | null = null;
  line: Point | null = null;
  /** 0 to 1: how much warm air is under the wing. */
  lift = 0;
  private hooked: Solid | null = null;
  private zipFor = 0;
  private cool = 0;
  private coyote = 0;
  private wish = 0;
  private stepIn = 0;
  private aimIn = 0;
  /** Seconds since the wing opened. A second press in a hurry must not shut it again. */
  private openFor = 0;

  constructor(private ground: Ground, private tell: (event: MoveEvent) => void) {}

  reset(x: number, y: number, z: number, heading: number): void {
    this.at.set(x, y, z);
    this.velocity.set(0, 0, 0);
    this.mode = 'ground';
    this.heading = heading;
    this.pitch = -0.12; this.bank = 0; this.airspeed = 0; this.rolling = 0;
    this.charges = DASH_CHARGES; this.recharge = 0; this.impact = 0;
    this.aim = null; this.line = null; this.hooked = null; this.lift = 0;
    this.zipFor = 0; this.cool = 0; this.coyote = 0; this.wish = 0; this.aimIn = 0;
  }

  /** Knocks her about: a balloon's shock, a Magpie's prod. */
  shove(x: number, y: number, z: number): void {
    if (this.mode === 'zip') { this.line = null; this.hooked = null; }
    if (this.mode === 'glide') { this.airspeed = Math.max(9, this.airspeed * 0.6); this.velocity.set(x, y, z); return; }
    this.velocity.set(x, y, z);
    this.mode = 'air';
    this.coyote = 0;
  }

  /** One step. `yaw` and `look` are the camera's. Returns how far the camera should turn with the wing. */
  step(dt: number, input: InputState, yaw: number, look: number, eye: Point, aimDirection: Point, rising: number, frozen: boolean): number {
    let turn = 0;
    const forwardX = -Math.sin(yaw);
    const forwardZ = -Math.cos(yaw);
    let wantX = forwardX * input.move.y + Math.cos(yaw) * input.move.x;
    let wantZ = forwardZ * input.move.y - Math.sin(yaw) * input.move.x;
    if (frozen) { wantX = 0; wantZ = 0; }
    const want = Math.hypot(wantX, wantZ);
    this.cool = Math.max(0, this.cool - dt);
    this.rolling = Math.max(0, this.rolling - dt);
    this.wish = Math.max(0, this.wish - dt);
    this.lift += (rising - this.lift) * Math.min(1, dt * 4);
    if (this.charges < DASH_CHARGES) {
      this.recharge += dt;
      if (this.recharge >= DASH_RECHARGE) { this.recharge = 0; this.charges += 1; this.tell('ready'); }
    }

    // Where the line would go. A few looks a second is plenty, and cheap.
    this.aimIn -= dt;
    if (this.aimIn <= 0) {
      this.aimIn = 0.07;
      this.aim = this.mode === 'zip' ? null : this.ground.ledge(this.at, eye, aimDirection, GRAPPLE_RANGE);
    }
    if (input.pressed('primary') && this.mode !== 'zip') {
      if (this.aim && this.cool <= 0) {
        this.line = this.aim.point;
        this.hooked = this.aim.solid;
        this.mode = 'zip';
        this.zipFor = 0;
        this.rolling = 0;
        this.tell('throw');
      } else {
        this.tell('nohook');
      }
    }

    const feet = this.at.y;
    if (this.mode === 'zip' && this.line && this.hooked) {
      this.zipFor += dt;
      const dx = this.line.x - this.at.x;
      const dy = this.line.y + 0.5 - this.at.y;
      const dz = this.line.z - this.at.z;
      const far = Math.hypot(dx, dy, dz) || 1;
      const flat = Math.hypot(dx, dz);
      const speed = Math.min(36, 12 + this.zipFor * 70);
      this.velocity.set((dx / far) * speed, (dy / far) * speed, (dz / far) * speed);
      if (flat > 0.4) this.heading = Math.atan2(dx, dz);
      if (input.pressed('jump')) {
        // Let go early and keep the speed.
        this.line = null; this.hooked = null; this.cool = 0.35;
        this.openWing();
      } else if (far < 1.5 || (flat < 1.1 && dy < 0.6) || this.zipFor > 2.6) {
        const s = this.hooked;
        const done = far < 4;
        this.line = null; this.hooked = null; this.cool = 0.35;
        if (done) {
          // Over the edge and onto the roof.
          const inX = Math.min(s.x1 - 0.7, Math.max(s.x0 + 0.7, this.at.x));
          const inZ = Math.min(s.z1 - 0.7, Math.max(s.z0 + 0.7, this.at.z));
          const wayX = inX - this.at.x;
          const wayZ = inZ - this.at.z;
          this.at.set(inX, s.top + 0.1, inZ);
          const n = Math.hypot(wayX, wayZ) || 1;
          this.velocity.set((wayX / n) * 6, 5.5, (wayZ / n) * 6);
          this.mode = 'air';
          this.coyote = 0.2;
          this.tell('catch');
        } else {
          this.velocity.multiplyScalar(0.5);
          this.mode = 'air';
        }
      }
    } else if (this.mode === 'glide') {
      turn = -input.move.x * 1.75 * dt;
      const dive = Math.max(-0.95, Math.min(0.34, -0.13 - (look - 0.2) * 0.95 - Math.max(0, input.move.y) * 0.05 + Math.max(0, -input.move.y) * 0.34));
      this.pitch += (dive - this.pitch) * Math.min(1, dt * 5);
      this.airspeed += (-Math.sin(this.pitch) * 24 - this.airspeed * this.airspeed * 0.0092) * dt;
      if (this.airspeed < 9.5) this.pitch = Math.min(this.pitch, -0.2);
      this.airspeed = Math.max(7, Math.min(FASTEST, this.airspeed));
      if (input.pressed('dash') && this.charges > 0) {
        this.charges -= 1;
        this.airspeed = Math.min(FASTEST, this.airspeed + 12);
        this.rolling = 0;
        this.pitch = Math.max(this.pitch, 0.12);
        this.tell('dash');
      }
      let swing = Math.atan2(forwardX, forwardZ) - this.heading;
      swing = Math.atan2(Math.sin(swing), Math.cos(swing));
      this.heading += swing * Math.min(1, dt * 7);
      this.bank += (Math.max(-0.75, Math.min(0.75, swing * 1.4 + input.move.x * 0.5)) - this.bank) * Math.min(1, dt * 7);
      const flat = Math.cos(this.pitch) * this.airspeed;
      const ease = Math.min(1, dt * 7);
      this.velocity.x += (Math.sin(this.heading) * flat - this.velocity.x) * ease;
      this.velocity.z += (Math.cos(this.heading) * flat - this.velocity.z) * ease;
      this.velocity.y += (Math.sin(this.pitch) * this.airspeed + this.lift * 13 - this.velocity.y) * ease;
      this.openFor += dt;
      if (input.pressed('jump') && this.openFor > 0.4) { this.mode = 'air'; this.tell('close'); }
    } else {
      if (input.pressed('jump')) this.wish = 0.13;
      if (this.mode === 'ground') this.coyote = 0.12; else this.coyote = Math.max(0, this.coyote - dt);
      if (input.pressed('dash') && this.charges > 0 && !frozen) {
        this.charges -= 1;
        this.rolling = 0.32;
        const dirX = want > 0.2 ? wantX / want : Math.sin(this.heading);
        const dirZ = want > 0.2 ? wantZ / want : Math.cos(this.heading);
        this.velocity.x = dirX * 19;
        this.velocity.z = dirZ * 19;
        this.tell('dash');
      }
      if (this.rolling <= 0) {
        const grip = Math.min(1, dt * (this.mode === 'ground' ? 13 : 3.2));
        this.velocity.x += (wantX * RUN - this.velocity.x) * grip;
        this.velocity.z += (wantZ * RUN - this.velocity.z) * grip;
      }
      if (this.wish > 0 && this.coyote > 0 && !frozen) {
        this.velocity.y = JUMP;
        this.mode = 'air';
        this.wish = 0; this.coyote = 0;
        this.tell('jump');
      } else if (this.mode === 'air' && input.pressed('jump')) {
        this.openWing();
        this.wish = 0;
      }
      this.velocity.y = Math.max(-44, this.velocity.y - GRAVITY * dt);
      const speed = Math.hypot(this.velocity.x, this.velocity.z);
      if (speed > 0.6 && want > 0.1) {
        let swing = Math.atan2(this.velocity.x, this.velocity.z) - this.heading;
        swing = Math.atan2(Math.sin(swing), Math.cos(swing));
        this.heading += swing * Math.min(1, dt * 13);
      }
      this.bank += (0 - this.bank) * Math.min(1, dt * 9);
      if (this.mode === 'ground' && speed > 2) {
        this.stepIn -= dt * speed;
        if (this.stepIn <= 0) { this.stepIn = 2.6; this.tell('step'); }
      }
    }

    // The harbour wind turns her back at the edge of the quay.
    if (Math.abs(this.at.x) > EDGE) this.velocity.x -= Math.sign(this.at.x) * (Math.abs(this.at.x) - EDGE) * 6 * dt + Math.sign(this.at.x) * 20 * dt;
    if (Math.abs(this.at.z) > EDGE) this.velocity.z -= Math.sign(this.at.z) * (Math.abs(this.at.z) - EDGE) * 6 * dt + Math.sign(this.at.z) * 20 * dt;

    this.at.x += this.velocity.x * dt;
    this.at.z += this.velocity.z * dt;
    const wall = this.ground.push(this.at, RADIUS, feet);
    if (wall && this.mode !== 'zip') {
      const into = -(this.velocity.x * wall.nx + this.velocity.z * wall.nz);
      const short = wall.solid.top - feet;
      if (into > 0.5 && this.mode !== 'ground' && short < 2.8) {
        // Close enough to the top: scramble over.
        this.at.x -= wall.nx * 0.9;
        this.at.z -= wall.nz * 0.9;
        this.at.y = wall.solid.top;
        this.velocity.set(-wall.nx * 5, 2, -wall.nz * 5);
        this.mode = 'air';
        this.coyote = 0.2;
        this.tell('catch');
      } else {
        if (into > 0) { this.velocity.x += wall.nx * into; this.velocity.z += wall.nz * into; }
        if (this.mode === 'glide' && into > 5) {
          this.mode = 'air';
          this.velocity.x += wall.nx * 6;
          this.velocity.z += wall.nz * 6;
          this.velocity.y = Math.min(this.velocity.y, 1);
          this.tell('bump');
        }
      }
    }
    const before = this.at.y;
    this.at.y += this.velocity.y * dt;
    const floor = this.ground.floor(this.at.x, this.at.z, before);
    if (this.at.y <= floor) {
      this.at.y = floor;
      if (this.mode !== 'ground' && this.velocity.y <= 0) {
        this.impact = -this.velocity.y;
        if (this.mode === 'glide') this.airspeed = 0;
        if (this.mode === 'zip') { this.line = null; this.hooked = null; }
        this.mode = 'ground';
        this.tell(this.impact > 27 ? 'thud' : 'land');
      }
      this.velocity.y = 0;
    } else if (this.mode === 'ground' && this.at.y > floor + 0.35) {
      this.mode = 'air';
    }
    return turn;
  }

  private openWing(): void {
    const flat = Math.hypot(this.velocity.x, this.velocity.z);
    this.airspeed = Math.max(13, Math.min(FASTEST, flat + Math.max(0, -this.velocity.y) * 0.5));
    this.pitch = Math.max(-0.5, Math.min(0.2, Math.atan2(this.velocity.y, Math.max(6, flat))));
    this.mode = 'glide';
    this.openFor = 0;
    this.rolling = 0;
    this.tell('open');
  }
}
