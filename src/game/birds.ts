// Pigeons that sit along the roof edges and go up in a clatter when Juno runs at
// them, and gulls that wheel round the Harbour Beacon whatever happens below.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch } from './city';
import { makeRng, type Layout, type Point } from './layout';
import { clothSkin } from './textures';

interface Bird { home: THREE.Vector3; at: THREE.Vector3; way: THREE.Vector3; turn: number; phase: number; size: number; flap: number }
interface Flock { birds: Bird[]; centre: THREE.Vector3; up: number }

const EACH = 7;
const GULLS = 10;

export class Birds {
  private flocks: Flock[] = [];
  private gulls: Bird[] = [];
  private bodies: THREE.InstancedMesh;
  private wings: THREE.InstancedMesh[] = [];
  private dummy = new THREE.Object3D();
  private folded = new THREE.Object3D();

  constructor(kit: Kit, scene: THREE.Scene, private plan: Layout) {
    const rand = makeRng(808);
    const cloth = clothSkin(kit);
    const look = new THREE.MeshStandardMaterial({ map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.3, roughness: 0.8, vertexColors: true, side: THREE.DoubleSide });
    const body = new Batch();
    body.add(new THREE.SphereGeometry(0.14, 10, 8).scale(0.85, 0.85, 1.6), 0, 0.15, 0, 0x9aa4a8);
    body.add(new THREE.SphereGeometry(0.075, 8, 6), 0, 0.3, 0.17, 0x55707a);
    body.add(new THREE.ConeGeometry(0.022, 0.08, 5), 0, 0.29, 0.26, 0xd99a4e, Math.PI / 2);
    body.add(new THREE.BoxGeometry(0.11, 0.02, 0.2), 0, 0.15, -0.28, 0x3a474e);
    for (const s of [-1, 1]) body.add(new THREE.CylinderGeometry(0.01, 0.01, 0.09, 4), s * 0.04, 0.03, 0.02, 0xc4572f);
    const wing = (s: number): THREE.BufferGeometry => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.12, s * 0.3, 0, 0.1, 0, 0, -0.14, s * 0.3, 0, 0.1, s * 0.26, 0, -0.14, 0, 0, -0.14, s * 0.3, 0, 0.1, s * 0.62, 0, -0.08, s * 0.26, 0, -0.14], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 0.5, 0, 0, 1, 0.5, 0, 0.5, 1, 0, 1, 0.5, 0, 1, 1, 0.5, 1], 2));
      g.computeVertexNormals();
      const b = new Batch();
      b.add(g, 0, 0, 0, 0xc3cbcb);
      return b.build(look).geometry;
    };
    const perches = plan.roofs.filter((r) => r.use === 'coil' || r.use === 'start' || (r.use === 'plain' && rand() < 0.06)).slice(0, 11);
    for (const roof of perches) {
      const side = rand() < 0.5 ? 1 : -1;
      const middle = (rand() - 0.5) * (roof.w - 12);
      const birds: Bird[] = [];
      for (let i = 0; i < EACH; i += 1) {
        // On the kerb, or pecking about beside it.
        const kerb = rand() < 0.6;
        const home = new THREE.Vector3(roof.x + middle + (i - 3) * 0.8 + rand() * 0.4, roof.top + (kerb ? 0.31 : 0.01), roof.z + side * (roof.d / 2 - (kerb ? 0 : 1 + rand() * 1.6)));
        birds.push({ home, at: home.clone(), way: new THREE.Vector3(), turn: rand() * 6.3, phase: rand() * 6.3, size: 1.25 + rand() * 0.35, flap: 0 });
      }
      this.flocks.push({ birds, centre: birds[3].home, up: 0 });
    }
    for (let i = 0; i < GULLS; i += 1) this.gulls.push({ home: new THREE.Vector3(), at: new THREE.Vector3(), way: new THREE.Vector3(), turn: 0, phase: (i / GULLS) * 6.3 + rand(), size: 2 + rand() * 0.6, flap: 1 });
    const amount = this.flocks.length * EACH + GULLS;
    this.bodies = new THREE.InstancedMesh(body.build(look).geometry, look, amount);
    this.bodies.castShadow = true;
    this.wings = [new THREE.InstancedMesh(wing(-1), look, amount), new THREE.InstancedMesh(wing(1), look, amount)];
    for (const mesh of [this.bodies, ...this.wings]) { mesh.frustumCulled = false; mesh.name = 'birds'; scene.add(mesh); }
  }

  reset(): void { for (const f of this.flocks) { f.up = 0; for (const b of f.birds) { b.at.copy(b.home); b.flap = 0; } } }

  /** Moves them. Returns where a flock has just gone up, if one has. */
  update(dt: number, time: number, juno: Point, eye: Point): Point | null {
    let startled: Point | null = null;
    let n = 0;
    const show = (b: Bird, beat: number, roll: number, pitch: number) => {
      this.dummy.position.copy(b.at);
      this.dummy.rotation.set(pitch, b.turn, roll, 'YXZ');
      // One that crosses right in front of the lens is left out.
      this.dummy.scale.setScalar(Math.hypot(b.at.x - eye.x, b.at.y - eye.y, b.at.z - eye.z) < (b.size > 1.9 ? 13 : 1.2) ? 0 : b.size);
      this.dummy.updateMatrix();
      this.bodies.setMatrixAt(n, this.dummy.matrix);
      this.wings.forEach((mesh, k) => {
        const s = k === 0 ? -1 : 1;
        this.folded.position.set(s * 0.09, 0.2, 0.02);
        // Folded back along the body at rest, out and beating in the air.
        this.folded.rotation.set(0, s * (1 - b.flap) * 1.25, s * (b.flap * beat - (1 - b.flap) * 0.5));
        this.folded.scale.setScalar(0.45 + b.flap * 0.55);
        this.folded.updateMatrix();
        mesh.setMatrixAt(n, this.folded.matrix.premultiply(this.dummy.matrix));
      });
      n += 1;
    };
    for (const f of this.flocks) {
      const near = Math.hypot(f.centre.x - juno.x, f.centre.y - juno.y, f.centre.z - juno.z);
      if (f.up <= 0 && near < 8.5) {
        f.up = 9;
        startled = f.centre;
        for (const b of f.birds) {
          const dx = b.at.x - juno.x;
          const dz = b.at.z - juno.z;
          const d = Math.hypot(dx, dz) || 1;
          b.way.set((dx / d) * 5 + (Math.random() - 0.5) * 5, 5 + Math.random() * 3.5, (dz / d) * 5 + (Math.random() - 0.5) * 5);
        }
      } else if (f.up > 0) {
        f.up -= dt;
        // They come home once she has gone.
        if (f.up <= 0) { if (near < 55) f.up = 1; else for (const b of f.birds) b.at.copy(b.home); }
      }
      for (const b of f.birds) {
        const flying = f.up > 0;
        b.flap += ((flying ? 1 : 0) - b.flap) * Math.min(1, dt * 12);
        if (flying) {
          b.way.y += (1.4 - b.way.y) * Math.min(1, dt * 0.8);
          b.way.x *= 1 + dt * 0.18;
          b.way.z *= 1 + dt * 0.18;
          b.at.addScaledVector(b.way, dt);
          b.turn = Math.atan2(b.way.x, b.way.z);
          show(b, Math.sin(time * 27 + b.phase) * 0.95, 0, -0.35);
        } else {
          const peck = Math.sin(time * 1.1 + b.phase * 3) > 0.72 ? Math.abs(Math.sin(time * 9 + b.phase)) * 0.6 : 0;
          if (Math.sin(time * 0.7 + b.phase * 5) > 0.97) b.turn += dt * 4;
          show(b, 0, 0, peck);
        }
      }
    }
    this.gulls.forEach((g, i) => {
      const { beacon } = this.plan;
      const a = time * (0.2 + (i % 3) * 0.03) + g.phase;
      const r = 20 + (i % 4) * 8 + Math.sin(time * 0.3 + g.phase) * 4;
      g.at.set(beacon.x + Math.cos(a) * r, beacon.y + 3 + (i % 5) * 3 + Math.sin(time * 0.5 + g.phase) * 2.5, beacon.z + Math.sin(a) * r);
      g.turn = -a;
      // Mostly gliding, with a few beats now and then.
      const beat = 0.12 + Math.sin(time * 8 + g.phase) * 0.5 * Math.max(0, Math.sin(time * 0.6 + g.phase));
      show(g, beat, -0.35, 0);
    });
    for (const mesh of [this.bodies, ...this.wings]) mesh.instanceMatrix.needsUpdate = true;
    return startled;
  }
}
