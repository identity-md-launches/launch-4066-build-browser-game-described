// Juno Vale, line-rigger: coral overalls with a cream yoke, a cream helmet with
// goggles and a lamp, a plait, a teal scarf (its ends are in scarf.ts), and a
// striped sailcloth wing that folds onto her back.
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
  /** Where the scarf's loose ends are tied, and the cloth they are made of. */
  knot: THREE.Object3D;
  cloth: THREE.Material;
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
  const ribbon = fabric(0x24a39c);
  ribbon.side = THREE.DoubleSide;
  const skin = fabric(0xb87552, 0.7);
  const boot = fabric(0x3a2f2c, 0.6);
  const sailor = fabric(0xf3e6c8, 0.85);
  sailor.side = THREE.DoubleSide;
  const leather = fabric(0x7a4e33, 0.55);
  const hair = fabric(0x2b1d1a, 0.5);
  const glass = new THREE.MeshStandardMaterial({ color: 0x1b4b4c, map: metal.map, roughness: 0.06, metalness: 0.7 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xf3e6c8, map: metal.map, roughness: 0.3, metalness: 0.12 });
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

  // Overalls: one turned shape from hip to shoulder, flattened front to back.
  const cut = [[0.02, -0.06], [0.17, -0.05], [0.2, 0.02], [0.185, 0.12], [0.18, 0.2], [0.205, 0.32], [0.225, 0.42], [0.2, 0.5], [0.12, 0.555], [0.06, 0.58]].map(([r, y]) => new THREE.Vector2(r, y));
  const torso = part(new THREE.LatheGeometry(new THREE.SplineCurve(cut).getPoints(22), 22), coral, body);
  torso.scale.set(1.08, 1, 0.74);
  // A cream yoke across the chest, a belt with pouches, and braces.
  part(new THREE.CylinderGeometry(0.212, 0.226, 0.1, 22, 1, true), sailor, body, 0, 0.43, 0).scale.set(1.1, 1, 0.77);
  part(new THREE.CylinderGeometry(0.212, 0.208, 0.085, 20), boot, body, 0, 0.03, 0).scale.z = 0.78;
  part(new THREE.BoxGeometry(0.085, 0.07, 0.03), brass, body, 0, 0.03, 0.165);
  for (const s of [-1, 1]) {
    part(new THREE.BoxGeometry(0.045, 0.5, 0.02), boot, body, s * 0.105, 0.29, 0.155).rotation.x = -0.06;
    part(new THREE.BoxGeometry(0.045, 0.5, 0.02), boot, body, s * 0.105, 0.29, -0.15).rotation.x = 0.06;
    part(new THREE.BoxGeometry(0.1, 0.13, 0.075), leather, body, s * 0.205, -0.01, 0.05);
    part(new THREE.BoxGeometry(0.105, 0.04, 0.082), boot, body, s * 0.205, 0.045, 0.05);
    part(new THREE.SphereGeometry(0.024, 8, 6), brass, body, s * 0.105, 0.4, 0.172);
  }
  const head = new THREE.Group();
  head.position.y = 0.66;
  body.add(head);
  part(new THREE.CylinderGeometry(0.055, 0.065, 0.12, 12), skin, head, 0, -0.06, 0);
  part(new THREE.SphereGeometry(0.13, 20, 16), skin, head, 0, 0.06, 0.012).scale.set(0.94, 1.08, 1);
  part(new THREE.SphereGeometry(0.02, 8, 6), skin, head, 0, 0.035, 0.142);
  // Dark hair, tied in a plait that hangs out from under the helmet.
  part(new THREE.SphereGeometry(0.137, 18, 12), hair, head, 0, 0.06, -0.022);
  const plait = new THREE.Group();
  plait.position.set(0, 0.0, -0.13);
  head.add(plait);
  for (let i = 0; i < 5; i += 1) part(new THREE.SphereGeometry(0.042 - i * 0.004, 10, 8), i === 4 ? coral : hair, plait, 0, -i * 0.06, -i * 0.012).scale.set(1.1, 1, 0.9);
  // The helmet: a shell with a ridge, a brim deeper in front, and straps.
  part(new THREE.SphereGeometry(0.172, 26, 14, 0, Math.PI * 2, 0, HALF_PI * 1.04), cream, head, 0, 0.09, -0.008).scale.set(0.98, 0.98, 1.08);
  part(new THREE.TorusGeometry(0.168, 0.016, 8, 22, Math.PI), coral, head, 0, 0.095, -0.008).rotation.y = HALF_PI;
  part(new THREE.CylinderGeometry(0.2, 0.212, 0.022, 26), cream, head, 0, 0.09, 0.018).scale.set(0.94, 1, 1.12);
  for (const s of [-1, 1]) {
    part(new THREE.BoxGeometry(0.014, 0.16, 0.022), boot, head, s * 0.124, 0.02, 0.02).rotation.x = -0.25;
    part(new THREE.TorusGeometry(0.046, 0.015, 8, 18), brass, head, s * 0.054, 0.066, 0.13).rotation.y = s * 0.22;
    part(new THREE.SphereGeometry(0.041, 12, 8), glass, head, s * 0.054, 0.066, 0.122).scale.z = 0.45;
  }
  part(new THREE.BoxGeometry(0.264, 0.032, 0.012), boot, head, 0, 0.068, 0.105);
  part(new THREE.CylinderGeometry(0.046, 0.056, 0.075, 16), brass, head, 0, 0.19, 0.15).rotation.x = HALF_PI;
  part(new THREE.SphereGeometry(0.042, 14, 10), lens, head, 0, 0.19, 0.188).scale.z = 0.5;
  // The scarf's wrap. Its loose ends are in scarf.ts.
  part(new THREE.TorusGeometry(0.112, 0.05, 10, 20), teal, body, 0, 0.565, 0).rotation.x = HALF_PI + 0.12;
  const knot = new THREE.Object3D();
  knot.position.set(0, 0.57, -0.13);
  body.add(knot);

  const limb = (x: number, y: number, upper: number, lower: number, thick: number, material: THREE.Material, end: THREE.Material, foot: boolean) => {
    const root = new THREE.Group();
    root.position.set(x, y, 0);
    body.add(root);
    // Joints are balls a little wider than the limb, so that nothing gapes when it bends.
    part(new THREE.SphereGeometry(thick * 1.18, 14, 10), material, root);
    part(new THREE.CylinderGeometry(thick * 1.12, thick * 0.9, upper, 14), material, root, 0, -upper / 2, 0);
    const joint = new THREE.Group();
    joint.position.y = -upper;
    root.add(joint);
    part(new THREE.SphereGeometry(thick * 0.93, 12, 10), material, joint);
    part(new THREE.CylinderGeometry(thick * 0.92, thick * 0.72, lower * 0.8, 14), material, joint, 0, -lower * 0.4, 0);
    if (foot) {
      // Knee pad, tall boot with a turned cuff, toe and heel.
      part(new THREE.SphereGeometry(0.072, 12, 8), brass, joint, 0, -0.005, 0.045).scale.set(0.9, 1.15, 0.55);
      part(new THREE.CylinderGeometry(0.084, 0.07, 0.2, 14), end, joint, 0, -lower + 0.13, 0);
      part(new THREE.TorusGeometry(0.08, 0.018, 8, 16), leather, joint, 0, -lower + 0.225, 0).rotation.x = HALF_PI;
      part(new THREE.CapsuleGeometry(0.06, 0.12, 5, 12), end, joint, 0, -lower + 0.01, 0.055).rotation.x = HALF_PI;
      part(new THREE.BoxGeometry(0.125, 0.03, 0.27), leather, joint, 0, -lower - 0.045, 0.045);
    } else {
      // A gauntlet and a closed hand.
      part(new THREE.CylinderGeometry(0.062, 0.046, 0.11, 12), leather, joint, 0, -lower * 0.74, 0);
      part(new THREE.SphereGeometry(0.052, 12, 10), leather, joint, 0, -lower, 0.005).scale.set(0.85, 1.15, 1);
      part(new THREE.CapsuleGeometry(0.016, 0.035, 4, 8), leather, joint, x > 0 ? -0.045 : 0.045, -lower + 0.01, 0.025);
    }
    return { root, joint };
  };
  const armL = limb(-0.245, 0.455, 0.27, 0.27, 0.058, coral, boot, false);
  const armR = limb(0.245, 0.455, 0.27, 0.27, 0.058, coral, boot, false);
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
  const sailSpots = cloak.attributes.position as THREE.BufferAttribute;
  const rest = Float32Array.from(spots);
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
  let airborne = 0;
  let dip = 0;
  const ease = (object: THREE.Object3D, x: number, z: number, rate: number) => {
    object.rotation.x += (x - object.rotation.x) * rate;
    object.rotation.z += (z - object.rotation.z) * rate;
  };
  return {
    group, wrist, tips, knot, cloth: ribbon,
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
      // Knees take the landing, and the shoulders turn against the hips as she runs.
      if (stance === 'ground' && airborne > 0.25 && pose.rolling <= 0) dip = Math.min(1, 0.35 + airborne * 0.35);
      airborne = stance === 'ground' || stance === 'crank' ? 0 : airborne + dt;
      dip = Math.max(0, dip - dt * 3.6);
      const sink = Math.sin(Math.min(1, dip) * Math.PI * 0.5);
      body.position.y -= sink * 0.26;
      body.rotation.x += sink * 0.45;
      legL.root.rotation.x -= sink * 0.8; legR.root.rotation.x -= sink * 0.6;
      legL.joint.rotation.x += sink * 1.3; legR.joint.rotation.x += sink * 1.1;
      body.rotation.y = stance === 'ground' ? swing * 0.16 * pace : 0;
      head.rotation.y = stance === 'ground' ? -swing * 0.13 * pace + (pace < 0.05 ? Math.sin(time * 0.5) * 0.35 * Math.max(0, Math.sin(time * 0.23)) : 0) : 0;
      plait.rotation.x = 0.1 + pace * 0.5 + (gliding || stance === 'zip' ? 1.1 : 0) + Math.sin(time * 7 + stride) * 0.1;
      plait.rotation.z = Math.sin(stride * 0.5) * 0.25 * pace;
      // The sail fills and ripples with the air going past.
      const flow = sailSpots;
      for (let i = 0; i < flow.count; i += 1) {
        const x = rest[i * 3];
        const z = rest[i * 3 + 2];
        const loose = Math.min(1, Math.max(0, (0.9 - z) * 0.55)) * Math.min(1, 1.25 - Math.abs(x) * 0.24);
        flow.setY(i, rest[i * 3 + 1] + Math.sin(time * 17 + z * 4.5 + Math.abs(x) * 2.2) * 0.022 * loose + loose * 0.05 * Math.max(0, pose.pitch + 0.3));
      }
      flow.needsUpdate = wing.visible;
      group.visible = pose.hurt <= 0 || kit.reducedMotion || Math.floor(time * 14) % 2 === 0;
    },
  };
}
