// Juno Vale, line-rigger: coral overalls, cream helmet with goggles, a teal
// scarf, and a striped sailcloth wing that folds onto her back.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { clothSkin, metalSkin, sailTexture } from './textures';

export type Stance = 'ground' | 'air' | 'glide' | 'zip' | 'crank';

export interface JunoPose {
  stance: Stance;
  time: number;
  /** 0 to 1, how fast she is running. */
  pace: number;
  /** Radians the wing is pitched (up is positive) and banked. */
  pitch: number;
  bank: number;
  rolling: number;
  hurt: number;
}

export interface Juno {
  group: THREE.Group;
  /** Where the line leaves her wrist, and the two wing tips, in the world. */
  wrist: THREE.Object3D;
  tips: THREE.Object3D[];
  /** Turns the helmet lamp's lens on (1) or down (0). */
  lamp(level: number): void;
  update(dt: number, pose: JunoPose): void;
}

const HALF_PI = Math.PI / 2;

export function buildJuno(kit: Kit): Juno {
  const cloth = clothSkin(kit);
  const metal = metalSkin(kit);
  const fabric = (color: number, roughness = 0.82) => new THREE.MeshStandardMaterial({ color, map: cloth.map, bumpMap: cloth.bump, bumpScale: 0.6, roughness });
  const coral = fabric(0xe8633c);
  const teal = fabric(0x1f8f8b);
  const skin = fabric(0xb87552, 0.7);
  const boot = fabric(0x3a2f2c, 0.6);
  const cream = new THREE.MeshStandardMaterial({ color: 0xf3e6c8, map: metal.map, roughness: 0.36, metalness: 0.15 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd99a4e, map: metal.map, bumpMap: metal.bump, bumpScale: 0.3, roughness: 0.34, metalness: 0.8 });
  const lens = new THREE.MeshStandardMaterial({ color: 0xfff2cc, map: metal.map, emissive: 0xffe2a4, emissiveIntensity: 2, roughness: 0.2 });
  const sail = new THREE.MeshStandardMaterial({ map: sailTexture(kit), bumpMap: cloth.bump, bumpScale: 0.4, roughness: 0.7, side: THREE.DoubleSide, emissive: 0xe8633c, emissiveIntensity: 0.03 });

  const group = new THREE.Group();
  group.name = 'juno';
  const body = new THREE.Group();
  body.position.y = 0.9;
  group.add(body);
  const part = (geometry: THREE.BufferGeometry, material: THREE.Material, holder: THREE.Object3D, x = 0, y = 0, z = 0): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    holder.add(mesh);
    return mesh;
  };

  part(new THREE.CapsuleGeometry(0.19, 0.3, 6, 14), coral, body, 0, 0.26, 0).scale.set(1.12, 1, 0.82);
  part(new THREE.CylinderGeometry(0.215, 0.2, 0.13, 16), boot, body, 0, 0.02, 0).scale.z = 0.85;
  for (const s of [-1, 1]) {
    part(new THREE.BoxGeometry(0.05, 0.46, 0.05), brass, body, s * 0.12, 0.3, 0.135).rotation.x = -0.05;
    part(new THREE.BoxGeometry(0.09, 0.12, 0.07), brass, body, s * 0.22, 0, 0.04);
  }
  const head = new THREE.Group();
  head.position.y = 0.66;
  body.add(head);
  part(new THREE.SphereGeometry(0.135, 18, 14), skin, head, 0, 0.06, 0.01);
  part(new THREE.SphereGeometry(0.175, 20, 10, 0, Math.PI * 2, 0, HALF_PI * 1.05), cream, head, 0, 0.09, -0.01);
  part(new THREE.CylinderGeometry(0.2, 0.21, 0.025, 20), cream, head, 0, 0.09, 0.02);
  part(new THREE.TorusGeometry(0.055, 0.018, 8, 14), brass, head, -0.055, 0.055, 0.135);
  part(new THREE.TorusGeometry(0.055, 0.018, 8, 14), brass, head, 0.055, 0.055, 0.135);
  part(new THREE.CylinderGeometry(0.05, 0.06, 0.07, 14), lens, head, 0, 0.19, 0.16).rotation.x = HALF_PI;
  part(new THREE.TorusGeometry(0.125, 0.05, 8, 16), teal, body, 0, 0.55, 0).rotation.x = HALF_PI;
  const tails = [-0.05, 0.06].map((x, i) => {
    const tail = new THREE.Group();
    tail.position.set(x, 0.55, -0.12);
    body.add(tail);
    part(new THREE.BoxGeometry(0.1, 0.62 - i * 0.12, 0.018), teal, tail, 0, -0.29 + i * 0.05, 0);
    return tail;
  });

  const limb = (x: number, y: number, upper: number, lower: number, thick: number, material: THREE.Material, end: THREE.Material, foot: boolean) => {
    const root = new THREE.Group();
    root.position.set(x, y, 0);
    body.add(root);
    part(new THREE.CapsuleGeometry(thick, upper - thick, 4, 10), material, root, 0, -upper / 2, 0);
    const joint = new THREE.Group();
    joint.position.y = -upper;
    root.add(joint);
    part(new THREE.CapsuleGeometry(thick * 0.86, lower - thick, 4, 10), material, joint, 0, -lower / 2, 0);
    part(foot ? new THREE.BoxGeometry(0.13, 0.11, 0.27) : new THREE.SphereGeometry(0.062, 10, 8), end, joint, 0, -lower, foot ? 0.055 : 0);
    if (foot) part(new THREE.CylinderGeometry(0.09, 0.085, 0.16, 12), end, joint, 0, -lower + 0.13, 0);
    return { root, joint };
  };
  const armL = limb(-0.26, 0.46, 0.27, 0.27, 0.06, coral, boot, false);
  const armR = limb(0.26, 0.46, 0.27, 0.27, 0.06, coral, boot, false);
  const legL = limb(-0.11, 0, 0.42, 0.42, 0.085, coral, boot, true);
  const legR = limb(0.11, 0, 0.42, 0.42, 0.085, coral, boot, true);
  // The line reel on her right wrist.
  part(new THREE.CylinderGeometry(0.075, 0.075, 0.09, 14), brass, armR.joint, 0.05, -0.17, 0).rotation.z = HALF_PI;
  const wrist = new THREE.Object3D();
  wrist.position.set(0, -0.3, 0.05);
  armR.joint.add(wrist);

  // Folded on her back: a roll of sailcloth across two straps.
  const pack = new THREE.Group();
  pack.position.set(0, 0.32, -0.24);
  body.add(pack);
  part(new THREE.CapsuleGeometry(0.085, 0.72, 5, 12), sail, pack).rotation.z = 0.5;
  part(new THREE.BoxGeometry(0.24, 0.3, 0.1), brass, pack, 0, -0.02, 0.05);

  // Open: a broad kite with a keel, spars and a control bar.
  const wing = new THREE.Group();
  wing.position.y = 2.15;
  group.add(wing);
  const nose: [number, number, number] = [0, 0.05, 1.45];
  const spots: number[] = [];
  const uvs: number[] = [];
  const point = (s: number, side: number, back: number): [number, number, number] => {
    // s runs from keel to tip, back from the leading edge to the trailing one.
    const x = side * s * 3.3;
    const lead = nose[2] - s * 2.2;
    const trail = -0.75 - s * 0.35 + Math.sin(s * Math.PI * 4) * 0.08;
    return [x, 0.05 + s * 0.42 + Math.sin(back * Math.PI) * 0.2 * (1 - s * 0.6), lead + (trail - lead) * back];
  };
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i += 1) {
      for (let k = 0; k < 4; k += 1) {
        const quad: Array<[number, number]> = [[i, k], [i + 1, k], [i + 1, k + 1], [i, k], [i + 1, k + 1], [i, k + 1]];
        for (const [a, b] of quad) { spots.push(...point(a / 8, side, b / 4)); uvs.push((a / 8) * 1.0, b / 4); }
      }
    }
  }
  const cloak = new THREE.BufferGeometry();
  cloak.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3));
  cloak.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  cloak.computeVertexNormals();
  part(cloak, sail, wing);
  const spar = (a: THREE.Vector3, b: THREE.Vector3, thick: number) => {
    const mesh = part(new THREE.CylinderGeometry(thick, thick, a.distanceTo(b), 7), brass, wing);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  };
  const tips = [-1, 1].map((side) => {
    const tip = new THREE.Vector3(...point(1, side, 0));
    spar(new THREE.Vector3(...nose), tip, 0.03);
    spar(new THREE.Vector3(0, 0, 0.35), new THREE.Vector3(side * 0.42, -0.95, 0.42), 0.022);
    const marker = new THREE.Object3D();
    marker.position.copy(tip);
    wing.add(marker);
    return marker;
  });
  spar(new THREE.Vector3(...nose), new THREE.Vector3(0, 0.05, -0.85), 0.03);
  spar(new THREE.Vector3(-0.42, -0.95, 0.42), new THREE.Vector3(0.42, -0.95, 0.42), 0.024);

  let open = 0;
  let lean = 0;
  let stride = 0;
  let roll = 0;
  const ease = (object: THREE.Object3D, x: number, z: number, rate: number) => {
    object.rotation.x += (x - object.rotation.x) * rate;
    object.rotation.z += (z - object.rotation.z) * rate;
  };
  return {
    group, wrist, tips,
    lamp(level) { lens.emissiveIntensity = 0.15 + level * 1.3; },
    update(dt, pose) {
      const { stance, time, pace } = pose;
      const quick = Math.min(1, dt * 14);
      const gliding = stance === 'glide';
      open += ((gliding ? 1 : 0) - open) * Math.min(1, dt * (gliding ? 11 : 16));
      wing.visible = open > 0.03;
      const pop = open + Math.sin(open * Math.PI) * 0.14;
      wing.scale.set(0.06 + pop * 0.94, 0.4 + pop * 0.6, 0.3 + pop * 0.7);
      wing.rotation.set(-pose.pitch * 0.9, 0, 0);
      wing.position.y = 1.2 + open * 0.75 + (gliding ? Math.sin(time * 9) * 0.012 : 0);
      pack.visible = open < 0.4;
      lean += ((gliding ? 1.18 - pose.pitch * 0.8 : stance === 'zip' ? 0.35 : stance === 'air' ? 0.12 : pace * 0.22) - lean) * quick;
      roll = pose.rolling > 0 ? roll + dt * 21 : 0;
      body.rotation.x = lean + roll;
      body.position.y = 0.9 - (pose.rolling > 0 ? 0.35 : 0) + (stance === 'ground' ? Math.abs(Math.sin(stride)) * 0.05 * pace : 0);
      group.rotation.z = pose.bank;
      head.rotation.x = gliding ? -0.85 : -lean * 0.6;
      stride += dt * (4 + pace * 9);
      const swing = Math.sin(stride);
      if (stance === 'crank') {
        const t = time * 9;
        ease(armL.root, -1.25 + Math.sin(t) * 0.45, 0.25, quick);
        ease(armR.root, -1.25 + Math.sin(t) * 0.45, -0.25, quick);
        ease(armL.joint, -0.5 + Math.cos(t) * 0.35, 0, quick);
        ease(armR.joint, -0.5 + Math.cos(t) * 0.35, 0, quick);
        ease(legL.root, -0.3, 0, quick); ease(legR.root, 0.25, 0, quick);
        ease(legL.joint, 0.3, 0, quick); ease(legR.joint, 0.1, 0, quick);
        body.rotation.x = 0.28 + Math.sin(t) * 0.1;
      } else if (gliding) {
        ease(armL.root, -2.3, 0.18, quick); ease(armR.root, -2.3, -0.18, quick);
        ease(armL.joint, -0.35, 0, quick); ease(armR.joint, -0.35, 0, quick);
        const kick = Math.sin(time * 3) * 0.05;
        ease(legL.root, 0.12 + kick, 0.04, quick); ease(legR.root, 0.12 - kick, -0.04, quick);
        ease(legL.joint, 0.22, 0, quick); ease(legR.joint, 0.3, 0, quick);
      } else if (stance === 'zip') {
        ease(armR.root, -2.75, -0.1, quick); ease(armR.joint, 0, 0, quick);
        ease(armL.root, 0.5, 0.5, quick); ease(armL.joint, -0.8, 0, quick);
        ease(legL.root, -0.7, 0, quick); ease(legL.joint, 1.3, 0, quick);
        ease(legR.root, 0.3, 0, quick); ease(legR.joint, 0.5, 0, quick);
      } else if (stance === 'air' || pose.rolling > 0) {
        ease(armL.root, -0.5, 0.9, quick); ease(armR.root, -0.5, -0.9, quick);
        ease(armL.joint, -0.7, 0, quick); ease(armR.joint, -0.7, 0, quick);
        ease(legL.root, -0.9, 0, quick); ease(legL.joint, 1.2, 0, quick);
        ease(legR.root, -0.1, 0, quick); ease(legR.joint, 0.8, 0, quick);
      } else {
        const still = Math.sin(time * 1.8) * 0.03;
        ease(armL.root, swing * 0.95 * pace + still, 0.13, quick); ease(armR.root, -swing * 0.95 * pace + still, -0.13, quick);
        ease(armL.joint, -0.2 - pace * 0.9, 0, quick); ease(armR.joint, -0.2 - pace * 0.9, 0, quick);
        ease(legL.root, -swing * 0.95 * pace, 0, quick); ease(legR.root, swing * 0.95 * pace, 0, quick);
        ease(legL.joint, Math.max(0, Math.cos(stride)) * 1.35 * pace, 0, quick);
        ease(legR.joint, Math.max(0, -Math.cos(stride)) * 1.35 * pace, 0, quick);
      }
      tails.forEach((tail, i) => {
        const wind = gliding || stance === 'zip' ? 0.25 : stance === 'air' ? 1.4 : 0.35 + pace * 1.1;
        tail.rotation.x = wind + Math.sin(time * (gliding ? 15 : 6) + i * 1.7) * 0.16;
        tail.rotation.z = Math.sin(time * 5 + i) * 0.12;
      });
      group.visible = pose.hurt <= 0 || kit.reducedMotion || Math.floor(time * 14) % 2 === 0;
    },
  };
}
