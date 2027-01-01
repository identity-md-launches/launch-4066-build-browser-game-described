// The night over Halden Quay: a painted dome with cloud and stars, the moon that
// lights the roofs, the haze, and the small bright room every surface reflects.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { layMist } from './haze';

export const HAZE = new THREE.Color(0x12333b);
const MOON = new THREE.Vector3(-0.55, 0.62, -0.56).normalize();

const VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`;

const FRAGMENT = `
uniform float uTime;
uniform float uFlash;
uniform float uWarm;
uniform vec3 uHaze;
uniform vec3 uMoon;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
// Stars need a hash with no grain in it, or they fall into lines.
float scatter(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloud(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1 + 7.0) * 0.27 + noise(p * 4.3 + 3.0) * 0.15 + noise(p * 9.1) * 0.08; }
void main() {
  vec3 d = normalize(vDir);
  float up = max(0.0, d.y);
  vec3 col = mix(uHaze, vec3(0.008, 0.028, 0.052), smoothstep(0.0, 0.55, up));
  vec2 cell = floor(d.xz / (0.25 + up) * 90.0);
  float star = step(0.9965, scatter(cell)) * smoothstep(0.12, 0.5, up);
  col += star * vec3(0.7, 0.85, 0.9) * (0.5 + 0.5 * sin(uTime * 2.0 + scatter(cell + 3.0) * 40.0));
  float m = dot(d, uMoon);
  col += vec3(1.5, 1.42, 1.2) * smoothstep(0.99885, 0.9991, m) * (0.75 + 0.25 * noise(d.xy * 70.0));
  col += vec3(0.22, 0.3, 0.3) * pow(max(0.0, m), 48.0);
  float c = cloud(d.xz / (0.18 + up) * 1.5 + vec2(uTime * 0.012, uTime * 0.005));
  float cover = smoothstep(0.5, 0.82, c) * smoothstep(0.0, 0.16, up);
  vec3 lit = mix(vec3(0.028, 0.075, 0.09), vec3(0.16, 0.22, 0.23), pow(max(0.0, m), 5.0));
  lit += vec3(0.11, 0.05, 0.02) * uWarm * (1.0 - smoothstep(0.0, 0.5, up));
  lit += vec3(0.4, 0.62, 0.62) * uFlash * smoothstep(0.5, 0.9, c);
  col = mix(col, lit, cover * 0.85);
  col += vec3(0.07, 0.032, 0.012) * uWarm * (1.0 - smoothstep(0.0, 0.25, up));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Sky {
  /** Keeps the dome and the moon's shadow round the player. warm is how much of the city is lit, 0 to 1. */
  update(dt: number, at: THREE.Vector3, camera: THREE.Vector3, warm: number): void;
  /** True on the frame lightning strikes. */
  struck(): boolean;
}

/** What polished things see: a teal night with a moon and a band of warm windows. */
function reflections(kit: Kit): THREE.Texture {
  const scene = new THREE.Scene();
  const dome = new THREE.SphereGeometry(20, 24, 12);
  const colours = new Float32Array(dome.attributes.position.count * 3);
  for (let i = 0; i < dome.attributes.position.count; i += 1) {
    const t = Math.min(1, Math.max(0, dome.attributes.position.getY(i) / 40 + 0.5));
    colours[i * 3] = 0.03 + t * 0.07;
    colours[i * 3 + 1] = 0.07 + t * 0.17;
    colours[i * 3 + 2] = 0.09 + t * 0.21;
  }
  dome.setAttribute('color', new THREE.BufferAttribute(colours, 3));
  scene.add(new THREE.Mesh(dome, new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true })));
  const lamp = (x: number, y: number, z: number, radius: number, r: number, g: number, b: number) => {
    const material = new THREE.MeshBasicMaterial();
    material.color.setRGB(r, g, b);
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 8), material);
    mesh.position.set(x, y, z);
    scene.add(mesh);
  };
  lamp(-10, 12, -10, 3, 5, 6.4, 6);
  lamp(12, -2, 6, 2.4, 7, 3.4, 1.4);
  lamp(-4, -3, 14, 2, 5, 2.6, 1.2);
  lamp(6, 3, -16, 1.6, 3.4, 2.2, 1.1);
  lamp(15, 9, -4, 1.4, 1.6, 3.6, 3.4);
  const maker = new THREE.PMREMGenerator(kit.renderer);
  const texture = maker.fromScene(scene, 0.05).texture;
  maker.dispose();
  return texture;
}

export function buildSky(kit: Kit, scene: THREE.Scene): Sky {
  layMist();
  const uniforms = {
    uTime: { value: 0 }, uFlash: { value: 0 }, uWarm: { value: 0 },
    uHaze: { value: HAZE.clone() }, uMoon: { value: MOON.clone() },
  };
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(800, 40, 24),
    new THREE.ShaderMaterial({ uniforms, vertexShader: VERTEX, fragmentShader: FRAGMENT, side: THREE.BackSide, depthWrite: false, fog: false }),
  );
  dome.renderOrder = -10;
  dome.frustumCulled = false;
  scene.add(dome);
  const fog = new THREE.FogExp2(HAZE.getHex(), kit.quality === 'low' ? 0.0052 : 0.0042);
  scene.fog = fog;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.75;

  const fill = new THREE.HemisphereLight(0x8fc6cc, 0x3a2c26, 0.95);
  scene.add(fill);
  const moon = new THREE.DirectionalLight(0xc9ece6, 2.5);
  const detail = kit.quality === 'high' ? 2048 : 1024;
  moon.shadow.mapSize.set(detail, detail);
  const reach = kit.quality === 'high' ? 62 : 48;
  moon.shadow.camera.left = -reach;
  moon.shadow.camera.right = reach;
  moon.shadow.camera.top = reach;
  moon.shadow.camera.bottom = -reach;
  moon.shadow.camera.near = 1;
  moon.shadow.camera.far = 260;
  moon.shadow.bias = -0.0006;
  moon.shadow.normalBias = 0.06;
  scene.add(moon, moon.target);

  let flash = 0;
  let nextStrike = 7;
  let hit = false;
  const warmHaze = new THREE.Color(0x2c3230);
  return {
    update(dt, at, camera, warm) {
      hit = false;
      moon.castShadow = kit.quality !== 'low';
      uniforms.uTime.value += dt;
      nextStrike -= dt;
      if (nextStrike <= 0) { nextStrike = 13 + Math.random() * 16; flash = 1; hit = true; }
      flash = Math.max(0, flash - dt * 1.9);
      const shown = kit.reducedMotion ? 0 : flash * (0.6 + 0.4 * Math.sin(flash * 40));
      uniforms.uFlash.value = shown;
      uniforms.uWarm.value = warm;
      uniforms.uHaze.value.copy(HAZE).lerp(warmHaze, warm * 0.55);
      fog.color.copy(uniforms.uHaze.value);
      fill.intensity = 0.95 + shown * 1.1 + warm * 0.25;
      dome.position.copy(camera);
      // Steps of a few metres keep the shadow edges from crawling.
      const x = Math.round(at.x / 4) * 4;
      const y = Math.round(at.y / 4) * 4;
      const z = Math.round(at.z / 4) * 4;
      moon.target.position.set(x, y, z);
      moon.position.set(x + MOON.x * 130, y + MOON.y * 130, z + MOON.z * 130);
    },
    struck: () => hit,
  };
}
