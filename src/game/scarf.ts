// Juno's scarf: two loose ends of cloth, each a short chain of points that hang,
// trail and snap in the wind of her own speed.
import * as THREE from 'three';

const LINKS = 9;
const LINK = 0.105;

interface Tail { now: THREE.Vector3[]; was: THREE.Vector3[]; long: number; offset: number }

export class Scarf {
  readonly mesh: THREE.Mesh;
  private tails: Tail[] = [];
  private spots = new Float32Array(2 * (LINKS + 1) * 2 * 3);
  private shape = new THREE.BufferGeometry();
  private root = new THREE.Vector3();
  private step = new THREE.Vector3();
  private side = new THREE.Vector3();
  private clock = 0;

  constructor(material: THREE.Material) {
    const index: number[] = [];
    const uvs: number[] = [];
    for (let t = 0; t < 2; t += 1) {
      this.tails.push({ now: Array.from({ length: LINKS + 1 }, () => new THREE.Vector3()), was: Array.from({ length: LINKS + 1 }, () => new THREE.Vector3()), long: t === 0 ? 1 : 0.78, offset: t === 0 ? -0.05 : 0.06 });
      const from = t * (LINKS + 1) * 2;
      for (let i = 0; i <= LINKS; i += 1) uvs.push(0, i / 4, 0.5, i / 4);
      for (let i = 0; i < LINKS; i += 1) { const a = from + i * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    }
    this.shape.setAttribute('position', new THREE.BufferAttribute(this.spots, 3).setUsage(THREE.DynamicDrawUsage));
    this.shape.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    this.shape.setIndex(index);
    this.mesh = new THREE.Mesh(this.shape, material);
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.receiveShadow = true;
    this.mesh.name = 'scarf';
  }

  /** `knot` is the back of her neck, in the world. `gust` is how hard the air moves, 0 to 1. */
  update(dt: number, knot: THREE.Object3D, gust: number): void {
    this.clock += dt;
    const turn = knot.matrixWorld.elements;
    this.side.set(turn[0], turn[1], turn[2]).normalize();
    const h = Math.min(dt, 1 / 30);
    this.tails.forEach((tail, t) => {
      this.root.setFromMatrixPosition(knot.matrixWorld).addScaledVector(this.side, tail.offset);
      // Put down somewhere new: start again from there.
      if (tail.now[0].distanceToSquared(this.root) > 9) for (let i = 0; i <= LINKS; i += 1) { tail.now[i].copy(this.root); tail.now[i].y -= i * LINK; tail.was[i].copy(tail.now[i]); }
      tail.now[0].copy(this.root);
      const flap = Math.sin(this.clock * (9 + gust * 10) + t * 2);
      for (let i = 1; i <= LINKS; i += 1) {
        const p = tail.now[i];
        this.step.subVectors(p, tail.was[i]).multiplyScalar(0.93);
        tail.was[i].copy(p);
        p.add(this.step);
        p.y -= 10 * h * h;
        // The harbour wind, and the flutter that speed puts in the cloth.
        p.x += (2.4 + Math.sin(this.clock * 1.7 + i * 0.5) * 1.6) * h * h;
        p.z += 1.2 * h * h;
        p.addScaledVector(this.side, flap * (0.8 + gust * 16) * h * h * Math.sin(i * 1.1 - this.clock * 12));
        p.y += Math.cos(this.clock * 14 - i * 1.3) * gust * 9 * h * h;
      }
      for (let pass = 0; pass < 3; pass += 1) {
        for (let i = 1; i <= LINKS; i += 1) {
          this.step.subVectors(tail.now[i], tail.now[i - 1]);
          const d = this.step.length() || 0.001;
          tail.now[i].copy(tail.now[i - 1]).addScaledVector(this.step, (LINK * tail.long) / d);
        }
      }
      for (let i = 0; i <= LINKS; i += 1) {
        const wide = 0.05 + (i / LINKS) * 0.035;
        const o = (t * (LINKS + 1) + i) * 6;
        const p = tail.now[i];
        this.spots[o] = p.x - this.side.x * wide; this.spots[o + 1] = p.y - this.side.y * wide; this.spots[o + 2] = p.z - this.side.z * wide;
        this.spots[o + 3] = p.x + this.side.x * wide; this.spots[o + 4] = p.y + this.side.y * wide; this.spots[o + 5] = p.z + this.side.z * wide;
      }
    });
    (this.shape.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    this.shape.computeVertexNormals();
  }
}
