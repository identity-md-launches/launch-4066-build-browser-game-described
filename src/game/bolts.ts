// Lightning: jagged ribbons of light between two points, for skims, arcs, the
// airship's strikes and a mooring letting go. One mesh, one draw call.
import * as THREE from 'three';
import type { Point } from './layout';

const BOLTS = 18;
const STEPS = 11;

interface Bolt { from: THREE.Vector3; to: THREE.Vector3; life: number; full: number; wide: number; colour: THREE.Color; jag: number; next: number; offsets: Float32Array }

export class Bolts {
  readonly mesh: THREE.Mesh;
  private pool: Bolt[] = [];
  private spots = new Float32Array(BOLTS * STEPS * 6 * 3);
  private tints = new Float32Array(BOLTS * STEPS * 6 * 3);
  private shape = new THREE.BufferGeometry();
  private a = new THREE.Vector3();
  private b = new THREE.Vector3();
  private along = new THREE.Vector3();
  private side = new THREE.Vector3();
  private lift = new THREE.Vector3();
  private eye = new THREE.Vector3();

  /** `strength` is how bright a fresh bolt is. Kept low: several at once add up. */
  constructor(private strength: number) {
    for (let i = 0; i < BOLTS; i += 1) this.pool.push({ from: new THREE.Vector3(), to: new THREE.Vector3(), life: 0, full: 1, wide: 0.1, colour: new THREE.Color(), jag: 1, next: 0, offsets: new Float32Array((STEPS + 1) * 2) });
    this.shape.setAttribute('position', new THREE.BufferAttribute(this.spots, 3).setUsage(THREE.DynamicDrawUsage));
    this.shape.setAttribute('color', new THREE.BufferAttribute(this.tints, 3).setUsage(THREE.DynamicDrawUsage));
    this.mesh = new THREE.Mesh(this.shape, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 7;
    this.mesh.visible = false;
  }

  strike(from: Point, to: Point, colour: THREE.ColorRepresentation, wide = 0.12, life = 0.32, jag = 3.2): void {
    const bolt = this.pool.reduce((best, one) => (one.life < best.life ? one : best));
    bolt.from.set(from.x, from.y, from.z);
    bolt.to.set(to.x, to.y, to.z);
    bolt.life = life;
    bolt.full = life;
    bolt.wide = wide;
    bolt.jag = Math.min(jag, bolt.from.distanceTo(bolt.to) * 0.07 + 0.12);
    bolt.next = 0;
    bolt.colour.set(colour);
  }

  clear(): void {
    for (const bolt of this.pool) bolt.life = 0;
    this.mesh.visible = false;
  }

  update(dt: number, camera: THREE.Vector3): void {
    let any = false;
    this.spots.fill(0);
    this.pool.forEach((bolt, index) => {
      if (bolt.life <= 0) return;
      bolt.life -= dt;
      bolt.next -= dt;
      any = true;
      if (bolt.next <= 0) {
        // A new path a few times in its short life.
        bolt.next = 0.07;
        for (let k = 0; k <= STEPS; k += 1) {
          const loose = k === 0 || k === STEPS ? 0 : 1;
          bolt.offsets[k * 2] = (Math.random() - 0.5) * 2 * bolt.jag * loose;
          bolt.offsets[k * 2 + 1] = (Math.random() - 0.5) * 2 * bolt.jag * loose;
        }
      }
      const glow = Math.max(0, bolt.life / bolt.full) * this.strength;
      this.along.subVectors(bolt.to, bolt.from).normalize();
      this.eye.subVectors(camera, bolt.from).normalize();
      this.side.crossVectors(this.along, this.eye).normalize();
      this.lift.crossVectors(this.side, this.along);
      for (let k = 0; k < STEPS; k += 1) {
        this.joint(bolt, k, this.a);
        this.joint(bolt, k + 1, this.b);
        const o = (index * STEPS + k) * 18;
        const { side, a, b } = this;
        const w = bolt.wide;
        const corners: Array<[THREE.Vector3, number]> = [[a, -w], [b, -w], [b, w], [a, -w], [b, w], [a, w]];
        corners.forEach(([p, s], c) => {
          this.spots[o + c * 3] = p.x + side.x * s;
          this.spots[o + c * 3 + 1] = p.y + side.y * s;
          this.spots[o + c * 3 + 2] = p.z + side.z * s;
          this.tints[o + c * 3] = bolt.colour.r * glow;
          this.tints[o + c * 3 + 1] = bolt.colour.g * glow;
          this.tints[o + c * 3 + 2] = bolt.colour.b * glow;
        });
      }
    });
    this.mesh.visible = any;
    if (!any) return;
    (this.shape.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    (this.shape.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }

  private joint(bolt: Bolt, k: number, into: THREE.Vector3): void {
    into.lerpVectors(bolt.from, bolt.to, k / STEPS).addScaledVector(this.side, bolt.offsets[k * 2]).addScaledVector(this.lift, bolt.offsets[k * 2 + 1]);
  }
}
