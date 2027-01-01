// Life below and beyond: cars that stand dark in the streets until their
// district has power and then move off, and boats riding at anchor in the bay.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch } from './city';
import { PITCH, SPAN, districtAt, makeRng } from './layout';
import { metalSkin } from './textures';

interface Car { along: boolean; lane: number; s: number; way: number; pace: number; speed: number; stalled: boolean }

const PAINTS = [0x9a4a36, 0x3f6f73, 0xd8c9a4, 0x2c3a42, 0xb9854e, 0x5d6b66];
const HALF = PITCH * (SPAN + 0.5);

export class Traffic {
  private cars: Car[] = [];
  private bodies: THREE.InstancedMesh;
  private lamps: THREE.InstancedMesh;
  private boats: Array<{ x: number; z: number; turn: number; phase: number }> = [];
  private hulls: THREE.InstancedMesh;
  private lanterns: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();

  constructor(kit: Kit, scene: THREE.Scene) {
    const rand = makeRng(4242);
    const metal = metalSkin(kit);
    const paint = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.2, roughness: 0.32, metalness: 0.5, vertexColors: true });
    const body = new Batch();
    body.add(new THREE.BoxGeometry(2, 0.75, 4.6), 0, 0.72, 0, 0xffffff);
    body.add(new THREE.CylinderGeometry(1.1, 1.35, 0.75, 4, 1).rotateY(Math.PI / 4).scale(0.95, 1, 1.5), 0, 1.45, -0.2, 0x39454a);
    for (const [x, z] of [[-0.95, 1.5], [0.95, 1.5], [-0.95, -1.5], [0.95, -1.5]]) body.add(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 10), x, 0.42, z, 0x15191b, 0, 0, Math.PI / 2);
    const amount = kit.quality === 'low' ? 60 : 130;
    this.bodies = new THREE.InstancedMesh(body.build(paint).geometry, paint, amount);
    // Lamps, and the pool the headlamps throw on the road ahead.
    const light = new Batch();
    for (const s of [-1, 1]) {
      light.add(new THREE.BoxGeometry(0.42, 0.26, 0.1), s * 0.68, 0.8, 2.32, new THREE.Color(5, 4, 2.6));
      light.add(new THREE.BoxGeometry(0.4, 0.2, 0.1), s * 0.7, 0.82, -2.32, new THREE.Color(4.5, 0.45, 0.25));
    }
    light.add(new THREE.CircleGeometry(1.9, 14).rotateX(-Math.PI / 2).scale(1, 1, 2.1), 0, 0.06, 7, new THREE.Color(0.75, 0.56, 0.32));
    const glow = new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false });
    this.lamps = new THREE.InstancedMesh(light.build(glow).geometry, glow, amount);
    for (let i = 0; i < amount; i += 1) {
      const road = Math.floor(rand() * (SPAN * 2 + 2)) - SPAN - 0.5;
      const way = rand() < 0.5 ? 1 : -1;
      this.cars.push({ along: rand() < 0.5, lane: road * PITCH + way * 2.5, s: (rand() * 2 - 1) * HALF, way, pace: 8 + rand() * 7, speed: 0, stalled: rand() < 0.28 });
      this.bodies.setColorAt(i, new THREE.Color(PAINTS[Math.floor(rand() * PAINTS.length)]));
    }

    const hull = new Batch();
    hull.add(new THREE.CylinderGeometry(3.4, 2.4, 2.6, 12).scale(1, 1, 3.4), 0, 1, 0, 0x7a3b2c);
    hull.add(new THREE.CylinderGeometry(3.5, 3.5, 0.3, 12).scale(1, 1, 3.4), 0, 2.3, 0, 0xe2d6b8);
    hull.add(new THREE.BoxGeometry(3.4, 3, 5), 0, 3.9, -4, 0xe2d6b8);
    hull.add(new THREE.CylinderGeometry(0.8, 0.9, 3.4, 12), 0, 6.6, -4.6, 0xc4572f);
    hull.add(new THREE.CylinderGeometry(0.12, 0.16, 9, 6), 0, 7, 4, 0x2f3a3a);
    this.hulls = new THREE.InstancedMesh(hull.build(paint).geometry, paint, 9);
    const lantern = new Batch();
    lantern.add(new THREE.SphereGeometry(0.5, 8, 6), 0, 11.6, 4, new THREE.Color(4, 3, 1.7));
    for (const x of [-1, 1]) lantern.add(new THREE.BoxGeometry(0.1, 0.8, 3.4), x * 1.75, 4.2, -4, new THREE.Color(2.2, 1.5, 0.75));
    const flame = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
    this.lanterns = new THREE.InstancedMesh(lantern.build(flame).geometry, flame, 9);
    for (let i = 0; i < 9; i += 1) {
      const a = (i / 9) * Math.PI * 2 + rand() * 0.5;
      const r = HALF * 1.42 + 20 + rand() * 50;
      this.boats.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, turn: rand() * 6, phase: rand() * 6 });
    }
    for (const mesh of [this.bodies, this.lamps, this.hulls, this.lanterns]) { mesh.frustumCulled = false; scene.add(mesh); }
    this.lamps.renderOrder = 2;
  }

  update(dt: number, time: number, power: number[]): void {
    const { dummy } = this;
    dummy.rotation.set(0, 0, 0);
    this.cars.forEach((car, i) => {
      const x = car.along ? car.s : car.lane;
      const z = car.along ? car.lane : car.s;
      const on = power[districtAt(x, z)];
      car.speed += ((on > 0.6 && !car.stalled ? car.pace : 0) - car.speed) * Math.min(1, dt * 0.7);
      car.s += car.way * car.speed * dt;
      if (car.s > HALF) car.s = -HALF; else if (car.s < -HALF) car.s = HALF;
      dummy.position.set(x, 0, z);
      dummy.rotation.set(0, (car.along ? Math.PI / 2 : 0) + (car.way > 0 ? 0 : Math.PI), 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      this.bodies.setMatrixAt(i, dummy.matrix);
      // In the dark a few stand with their lamps blinking.
      const shown = on > 0.3 ? (car.stalled ? 0 : 1) : car.stalled && Math.sin(time * 4 + i) > 0.2 ? 1 : 0;
      dummy.scale.setScalar(shown);
      dummy.updateMatrix();
      this.lamps.setMatrixAt(i, dummy.matrix);
    });
    dummy.scale.setScalar(1);
    this.boats.forEach((b, i) => {
      dummy.position.set(b.x, -3 + Math.sin(time * 0.8 + b.phase) * 0.35, b.z);
      dummy.rotation.set(Math.sin(time * 0.6 + b.phase) * 0.03, b.turn + Math.sin(time * 0.1 + b.phase) * 0.2, Math.sin(time * 0.9 + b.phase) * 0.06);
      dummy.updateMatrix();
      this.hulls.setMatrixAt(i, dummy.matrix);
      this.lanterns.setMatrixAt(i, dummy.matrix);
    });
    for (const mesh of [this.bodies, this.lamps, this.hulls, this.lanterns]) mesh.instanceMatrix.needsUpdate = true;
  }
}
