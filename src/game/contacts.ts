// The dark patch under everything that stands on a roof. Soft, cheap, and there
// at every quality, so that nothing floats when the shadows are off. Juno's own
// patch stays on the roof below her while she flies: it shows where she would land.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

function patchTexture(kit: Kit): THREE.CanvasTexture {
  const canvas = kit.canvas2d(64, 64);
  const c = canvas.getContext('2d') as CanvasRenderingContext2D;
  const spot = c.createRadialGradient(32, 32, 3, 32, 32, 32);
  spot.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
  spot.addColorStop(0.45, 'rgba(0, 0, 0, 0.55)');
  spot.addColorStop(1, 'rgba(0, 0, 0, 0)');
  c.fillStyle = spot;
  c.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(canvas);
}

export interface Patch { x: number; y: number; z: number; wide: number; deep: number }

export class Contacts {
  private moving: THREE.InstancedMesh;
  private dummy = new THREE.Object3D();
  private used = 0;

  constructor(kit: Kit, scene: THREE.Scene, still: Patch[], private most = 32) {
    const map = patchTexture(kit);
    const look = new THREE.MeshBasicMaterial({ map, transparent: true, opacity: 0.72, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const shape = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const laid = new THREE.InstancedMesh(shape, look, Math.max(1, still.length));
    still.forEach((p, i) => {
      this.dummy.position.set(p.x, p.y + 0.035, p.z);
      this.dummy.scale.set(p.wide, 1, p.deep);
      this.dummy.updateMatrix();
      laid.setMatrixAt(i, this.dummy.matrix);
    });
    laid.count = still.length;
    laid.frustumCulled = false;
    this.moving = new THREE.InstancedMesh(shape, look, most);
    this.moving.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.moving.frustumCulled = false;
    for (const mesh of [laid, this.moving]) { mesh.renderOrder = 1; scene.add(mesh); }
  }

  begin(): void { this.used = 0; }

  put(x: number, y: number, z: number, size: number): void {
    if (this.used >= this.most) return;
    this.dummy.position.set(x, y + 0.045, z);
    this.dummy.scale.set(size, 1, size);
    this.dummy.updateMatrix();
    this.moving.setMatrixAt(this.used, this.dummy.matrix);
    this.used += 1;
  }

  end(): void {
    this.moving.count = this.used;
    this.moving.instanceMatrix.needsUpdate = true;
  }
}
