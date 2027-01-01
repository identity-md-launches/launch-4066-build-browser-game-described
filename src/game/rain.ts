// Rain round the player, thicker as the storm closes in. The drops live in a
// box that travels with the camera; the shader wraps them, so nothing is moved
// from here but the clock.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

const VERTEX = `
attribute float aEnd;
attribute float aPick;
uniform float uTime;
uniform float uAmount;
uniform vec3 uEye;
uniform vec3 uDrift;
varying float vShow;
void main() {
  vec3 box = vec3(46.0, 34.0, 46.0);
  vec3 fall = vec3(5.0, -38.0, 2.0);
  vec3 p = mod(position * box + fall * uTime * (0.85 + aPick * 0.3) - uEye, box) - box * 0.5;
  // What is seen is the drop's path past a moving eye, so speed leans the rain over.
  p += uEye + (fall - uDrift * 1.25) * aEnd * 0.026;
  float far = length(p - uEye);
  vShow = step(aPick, uAmount) * smoothstep(1.5, 5.0, far) * smoothstep(24.0, 12.0, far) * (1.0 - aEnd * 0.8);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const FRAGMENT = `
varying float vShow;
void main() { gl_FragColor = vec4(vec3(0.5, 0.72, 0.74) * vShow * 0.34, 1.0); }`;

export interface Rain { update(time: number, eye: THREE.Vector3, amount: number, drift: THREE.Vector3): void }

export function buildRain(kit: Kit, scene: THREE.Scene): Rain {
  const drops = kit.quality === 'low' ? 500 : kit.quality === 'medium' ? 1300 : 2200;
  const spots = new Float32Array(drops * 6);
  const ends = new Float32Array(drops * 2);
  const picks = new Float32Array(drops * 2);
  for (let i = 0; i < drops; i += 1) {
    const at = [Math.random(), Math.random(), Math.random()];
    spots.set(at, i * 6);
    spots.set(at, i * 6 + 3);
    ends[i * 2 + 1] = 1;
    picks.fill(i / drops, i * 2, i * 2 + 2);
  }
  const shape = new THREE.BufferGeometry();
  shape.setAttribute('position', new THREE.BufferAttribute(spots, 3));
  shape.setAttribute('aEnd', new THREE.BufferAttribute(ends, 1));
  shape.setAttribute('aPick', new THREE.BufferAttribute(picks, 1));
  const uniforms = { uTime: { value: 0 }, uAmount: { value: 0 }, uEye: { value: new THREE.Vector3() }, uDrift: { value: new THREE.Vector3() } };
  const lines = new THREE.LineSegments(shape, new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  lines.frustumCulled = false;
  lines.renderOrder = 5;
  scene.add(lines);
  return {
    update(time, eye, amount, drift) {
      lines.visible = amount > 0.01;
      uniforms.uTime.value = time;
      uniforms.uAmount.value = kit.reducedMotion ? amount * 0.4 : amount;
      uniforms.uEye.value.copy(eye);
      uniforms.uDrift.value.copy(drift);
    },
  };
}
