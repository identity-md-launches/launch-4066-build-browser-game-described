// The things a run is about: the three rooftop generators, the copper coils the
// Magpies pulled out of them, the battery cells, and the Harbour Beacon.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch } from './city';
import type { Layout, Point } from './layout';
import type { Particles } from './particles';
import { glowTexture, metalSkin } from './textures';

export interface Generator {
  at: Point;
  district: number;
  running: boolean;
  /** Coils fitted, 0 to 2. */
  fitted: number;
  /** 0 to 1: how far the crank has got it. */
  charge: number;
}

export interface Pickup { at: Point; taken: boolean }

export interface Machines {
  generators: Generator[];
  coils: Array<Pickup & { district: number }>;
  cells: Pickup[];
  beaconLit: boolean;
  /** 0 to 1: how far round the Beacon's own crank is. */
  beaconCharge: number;
  reset(): void;
  update(dt: number, time: number, juno: Point, ready: boolean, particles: Particles): void;
}

/** Fades a shape's vertex colours from 1 at height 0 to nothing at `height`, for shafts of light. */
function fadeUp(shape: THREE.BufferGeometry, height: number, power: number): void {
  const place = shape.attributes.position as THREE.BufferAttribute;
  const fade = new Float32Array(place.count * 3);
  for (let i = 0; i < place.count; i += 1) fade.fill(Math.pow(Math.max(0, 1 - place.getY(i) / height), power), i * 3, i * 3 + 3);
  shape.setAttribute('color', new THREE.BufferAttribute(fade, 3));
}

/** Shafts are for finding things from afar: they thin out as she comes near. */
const thin = (at: Point, juno: Point): number => Math.min(1, Math.max(0, (Math.hypot(at.x - juno.x, at.y - juno.y, at.z - juno.z) - 14) / 40));

export function buildMachines(kit: Kit, scene: THREE.Scene, plan: Layout): Machines {
  const metal = metalSkin(kit);
  const paint = new THREE.MeshStandardMaterial({ map: metal.map, bumpMap: metal.bump, bumpScale: 0.4, roughness: 0.45, metalness: 0.5, vertexColors: true });
  const copper = new THREE.MeshStandardMaterial({ color: 0xf0935a, map: metal.map, bumpMap: metal.bump, bumpScale: 0.8, roughness: 0.28, metalness: 0.9 });
  const shaft = (color: number, radius: number, height: number, opacity: number) => {
    const material = new THREE.MeshBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, vertexColors: true, fog: false });
    const shape = new THREE.CylinderGeometry(radius, radius * 0.7, height, 16, 6, true).translate(0, height / 2, 0);
    fadeUp(shape, height, 2);
    const mesh = new THREE.Mesh(shape, material);
    mesh.renderOrder = 3;
    return { mesh, material };
  };

  const generators: Generator[] = [];
  const engines = plan.generators.map((spot, index) => {
    const group = new THREE.Group();
    group.name = `generator-${index}`;
    group.position.set(spot.x, spot.y, spot.z);
    const b = new Batch();
    b.add(new THREE.BoxGeometry(5.4, 0.5, 3.4), 0, 0.25, 0, 0x3d5557);
    b.add(new THREE.CylinderGeometry(1.15, 1.15, 2.6, 28), -0.5, 1.6, 0, 0x2f8f88, 0, 0, Math.PI / 2);
    for (const x of [-1.6, -0.9, -0.2, 0.5]) b.add(new THREE.TorusGeometry(1.17, 0.07, 6, 30), x, 1.6, 0, 0xe9dfc4, 0, Math.PI / 2);
    b.add(new THREE.BoxGeometry(1.1, 1.7, 1.8), 2, 1.3, 0, 0xc4572f);
    b.add(new THREE.BoxGeometry(0.9, 0.4, 0.6), -0.5, 2.8, 0, 0xc4572f);
    b.add(new THREE.CylinderGeometry(0.14, 0.18, 2.6, 10), 2.2, 3.2, -0.5, 0x4a5a5a);
    b.add(new THREE.CylinderGeometry(0.22, 0.14, 0.4, 10), 2.2, 4.6, -0.5, 0xc98a55);
    for (const z of [-1.2, 1.2]) b.add(new THREE.BoxGeometry(2.2, 0.5, 0.3), -0.5, 0.65, z, 0x28393b);
    group.add(b.build(paint));
    // The flywheel and its crank handle, turning on the end of the drum.
    const spokes = new Batch();
    spokes.add(new THREE.TorusGeometry(1.25, 0.15, 10, 34), 0, 0, 0, 0xe9dfc4);
    for (let i = 0; i < 3; i += 1) spokes.add(new THREE.BoxGeometry(2.4, 0.16, 0.12), 0, 0, 0, 0xc98a55, 0, 0, (i / 3) * Math.PI);
    spokes.add(new THREE.CylinderGeometry(0.09, 0.09, 0.6, 10), 0.95, 0, 0.32, 0xc4572f, Math.PI / 2);
    const wheel = spokes.build(paint);
    const mount = new THREE.Group();
    mount.position.set(-2.15, 1.6, 0);
    mount.rotation.y = -Math.PI / 2;
    mount.add(wheel);
    group.add(mount);
    // Two sockets for the coils, empty at first.
    const fitted = [0.52, -0.52].map((z) => {
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.13, 8, 20), copper);
      coil.position.set(2, 2.25, z);
      coil.rotation.x = Math.PI / 2;
      coil.castShadow = true;
      group.add(coil);
      return coil;
    });
    const dial = new THREE.MeshStandardMaterial({ color: 0x442018, map: metal.map, emissive: 0xff5a30, emissiveIntensity: 2, roughness: 0.3 });
    for (const [x, y, z, r] of [[2, 1.6, 0.93, 0.32], [2, 1.6, -0.93, 0.32], [-0.5, 3.12, 0, 0.2]]) {
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 10), dial);
      lamp.position.set(x, y, z);
      if (z !== 0) lamp.scale.z = 0.3;
      group.add(lamp);
    }
    const light = new THREE.PointLight(0xff6a3a, 30, 34, 1.5);
    light.position.set(0, 5, 0);
    group.add(light);
    const column = shaft(0xff7a48, 0.7, 60, 0.3);
    column.mesh.position.y = 3;
    group.add(column.mesh);
    scene.add(group);
    generators.push({ at: { x: spot.x, y: spot.y, z: spot.z }, district: spot.district, running: false, fitted: 0, charge: 0 });
    return { wheel, fitted, dial, light, column, spin: 0 };
  });

  const coils = plan.coils.map((spot) => ({ at: { x: spot.x, y: spot.y, z: spot.z }, taken: false, district: spot.district }));
  const spool = new Batch();
  for (let i = 0; i < 4; i += 1) spool.add(new THREE.TorusGeometry(0.4, 0.12, 8, 24), 0, (i - 1.5) * 0.17, 0, 0xffffff, Math.PI / 2);
  const spoolShape = spool.build(copper).geometry;
  const crate = new Batch();
  crate.add(new THREE.BoxGeometry(1.3, 0.7, 1.3), 0, 0.35, 0, 0x7f6a4a);
  crate.add(new THREE.BoxGeometry(1.4, 0.12, 1.4), 0, 0.72, 0, 0x4b4a3e);
  const crateShape = crate.build(paint).geometry;
  const coilMeshes = coils.map((c, i) => {
    const box = new THREE.Mesh(crateShape, paint);
    box.position.set(c.at.x, c.at.y, c.at.z);
    box.castShadow = true;
    box.receiveShadow = true;
    const mesh = new THREE.Mesh(spoolShape, copper);
    mesh.name = `coil-${i}`;
    mesh.castShadow = true;
    const column = shaft(0xffb070, 0.45, 34, 0.34);
    column.mesh.position.set(c.at.x, c.at.y + 0.8, c.at.z);
    scene.add(box, mesh, column.mesh);
    return { mesh, column };
  });

  const cells = plan.cells.map((spot) => ({ at: { x: spot.x, y: spot.y, z: spot.z }, taken: false }));
  const cellPaint = new THREE.MeshStandardMaterial({ map: metal.map, color: 0xf3e6c8, emissive: 0xffc45a, emissiveIntensity: 0.9, roughness: 0.4, metalness: 0.3, vertexColors: true });
  const jar = new Batch();
  jar.add(new THREE.CylinderGeometry(0.22, 0.22, 0.55, 14), 0, 0, 0, 0xffd27a);
  jar.add(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 14), 0, 0.3, 0, 0x4a3a2c);
  jar.add(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 14), 0, -0.3, 0, 0x4a3a2c);
  jar.add(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 10), 0, 0.4, 0, 0xe0a060);
  const jarShape = jar.build(cellPaint).geometry;
  const haloMaterial = new THREE.SpriteMaterial({ map: glowTexture(kit), color: 0xffb858, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false });
  const cellMeshes = cells.map(() => {
    const mesh = new THREE.Mesh(jarShape, cellPaint);
    mesh.name = 'cell';
    mesh.castShadow = true;
    const halo = new THREE.Sprite(haloMaterial);
    halo.scale.setScalar(2);
    mesh.add(halo);
    scene.add(mesh);
    return mesh;
  });

  // The Harbour Beacon: a lantern room with a great lens on the tallest tower.
  const beacon = new THREE.Group();
  beacon.name = 'beacon';
  beacon.position.set(plan.beacon.x, plan.beacon.y, plan.beacon.z);
  const frame = new Batch();
  frame.add(new THREE.CylinderGeometry(3.6, 4, 0.8, 8), 0, 3.6, 0, 0xc98a55);
  for (let i = 0; i < 8; i += 1) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    frame.add(new THREE.CylinderGeometry(0.13, 0.13, 6.4, 8), Math.cos(a) * 3.3, 7, Math.sin(a) * 3.3, 0x35575a);
  }
  for (const [x, z] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) frame.add(new THREE.CylinderGeometry(0.2, 0.26, 3.6, 8), x, 1.7, z, 0x35575a);
  frame.add(new THREE.ConeGeometry(4.3, 3.4, 8), 0, 11.8, 0, 0x2f8f88);
  frame.add(new THREE.SphereGeometry(0.5, 14, 10), 0, 13.8, 0, 0xe0a060);
  frame.add(new THREE.CylinderGeometry(0.07, 0.07, 5, 6), 0, 16, 0, 0xc4572f);
  beacon.add(frame.build(paint));
  const lensPaint = new THREE.MeshStandardMaterial({ color: 0xffefcf, map: metal.map, emissive: 0xffc870, emissiveIntensity: 0.05, roughness: 0.12, metalness: 0.2 });
  const profile = Array.from({ length: 15 }, (_, i) => { const t = (i / 14) * 2 - 1; return new THREE.Vector2(1.5 * Math.sqrt(1 - t * t * 0.75) + (i % 2) * 0.16, t * 2.1); });
  const lens = new THREE.Mesh(new THREE.LatheGeometry(profile, 28), lensPaint);
  lens.position.y = 7;
  lens.castShadow = true;
  beacon.add(lens);
  const sweep = new THREE.Group();
  sweep.position.y = 7;
  const rayMaterial = new THREE.MeshBasicMaterial({ color: 0xffd08a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, vertexColors: true, fog: false });
  const ray = new THREE.CylinderGeometry(16, 1.4, 230, 28, 8, true).translate(0, 115, 0);
  fadeUp(ray, 231, 1.3);
  for (const s of [-1, 1]) {
    const half = new THREE.Mesh(ray, rayMaterial);
    half.rotation.z = s * (Math.PI / 2 + 0.04);
    half.renderOrder = 6;
    sweep.add(half);
  }
  beacon.add(sweep);
  const guide = shaft(0xffd08a, 2.2, 90, 0);
  guide.mesh.position.y = 13;
  beacon.add(guide.mesh);
  const beaconLight = new THREE.PointLight(0xffc47a, 0, 120, 1.2);
  beaconLight.position.y = 7;
  beacon.add(beaconLight);
  scene.add(beacon);

  let shine = 0;
  const machines: Machines = {
    generators, coils, cells, beaconLit: false, beaconCharge: 0,
    reset() {
      for (const g of generators) { g.running = false; g.fitted = 0; g.charge = 0; }
      for (const c of coils) c.taken = false;
      for (const c of cells) c.taken = false;
      machines.beaconLit = false;
      machines.beaconCharge = 0;
      shine = 0;
    },
    update(dt, time, juno, ready, particles) {
      generators.forEach((g, i) => {
        const e = engines[i];
        e.spin += ((g.running ? 9 : g.charge * 7) - e.spin) * Math.min(1, dt * 2.5);
        e.wheel.rotation.z += e.spin * dt;
        e.fitted.forEach((coil, k) => { coil.visible = g.fitted > k; });
        const red = 0.55 + 0.45 * Math.sin(time * 3 + i);
        if (g.running) {
          e.dial.emissive.setRGB(0.25, 1, 0.82);
          e.dial.emissiveIntensity = 2.4;
          e.light.color.setRGB(1, 0.76, 0.46);
          e.light.intensity = 190;
        } else {
          e.dial.emissive.setRGB(1, 0.35 + g.charge * 0.4, 0.18);
          e.dial.emissiveIntensity = 0.6 + red * 1.8 + g.charge * 2;
          e.light.color.setRGB(1, 0.42 + g.charge * 0.3, 0.2);
          e.light.intensity = 26 + red * 26 + g.charge * 90;
        }
        e.column.mesh.visible = !g.running;
        e.column.material.opacity = (0.2 + red * 0.12) * thin(g.at, juno);
        const heat = g.running ? 5 : g.charge * 22;
        if (Math.random() < dt * heat && Math.hypot(g.at.x - juno.x, g.at.z - juno.z) < 90) {
          particles.emit({ x: g.at.x - 0.5 + (Math.random() - 0.5) * 2.4, y: g.at.y + 2.7, z: g.at.z + (Math.random() - 0.5), vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 4, vz: (Math.random() - 0.5) * 4, life: 0.7, size: 0.14, r: 2.4, g: 1.4, b: 0.5, lift: -9 });
        }
      });
      coils.forEach((c, i) => {
        const m = coilMeshes[i];
        m.mesh.visible = !c.taken;
        m.column.mesh.visible = !c.taken;
        m.column.material.opacity = 0.34 * thin(c.at, juno);
        m.mesh.position.set(c.at.x, c.at.y + 1.5 + Math.sin(time * 2 + i) * 0.12, c.at.z);
        m.mesh.rotation.set(0.35, time * 1.3 + i, 0);
      });
      cells.forEach((c, i) => {
        const m = cellMeshes[i];
        m.visible = !c.taken && Math.hypot(c.at.x - juno.x, c.at.z - juno.z) < 190;
        m.position.set(c.at.x, c.at.y + 0.95 + Math.sin(time * 2.4 + i) * 0.12, c.at.z);
        m.rotation.y = time + i;
      });
      shine += ((machines.beaconLit ? 1 : 0) - shine) * Math.min(1, dt * 1.4);
      const pulse = ready && !machines.beaconLit ? 0.5 + 0.5 * Math.sin(time * 3) : 0;
      lensPaint.emissiveIntensity = 0.05 + pulse * 1.6 + machines.beaconCharge * 3 + shine * 5;
      rayMaterial.opacity = shine * 0.3;
      sweep.visible = shine > 0.01;
      sweep.rotation.y = time * (kit.reducedMotion ? 0.15 : 0.45);
      guide.mesh.visible = ready && !machines.beaconLit;
      guide.material.opacity = 0.16 + pulse * 0.16;
      beaconLight.intensity = pulse * 60 + machines.beaconCharge * 240 + shine * 900;
      lens.rotation.y += dt * (0.3 + machines.beaconCharge * 5 + shine * 1.5);
    },
  };
  return machines;
}
