// Light you can see in the air: torch beams, the searchlight, the Beacon's rays
// and the columns over things worth finding. The edges of a shaft are soft,
// because light that grazes its side adds up to less, and it thins out close to
// the camera so that nobody is ever walled in by one.
import * as THREE from 'three';

const VERTEX = `
attribute float aFade;
varying float vFade;
varying vec3 vSide;
varying vec3 vEye;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vFade = aFade;
  vSide = normalMatrix * normal;
  vEye = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;
const FRAGMENT = `
uniform vec3 uColour;
uniform float uStrength;
uniform float uSoft;
varying float vFade;
varying vec3 vSide;
varying vec3 vEye;
void main() {
  float face = abs(dot(normalize(vSide), normalize(vEye)));
  float near = smoothstep(0.6, 7.0, length(vEye));
  gl_FragColor = vec4(uColour * uStrength * vFade * pow(face, uSoft) * near, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export interface Shaft {
  material: THREE.ShaderMaterial;
  colour: THREE.Color;
  strength: { value: number };
}

export function shaftLook(colour: THREE.ColorRepresentation, strength: number, soft = 1.6): Shaft {
  const tint = new THREE.Color(colour);
  const power = { value: strength };
  const material = new THREE.ShaderMaterial({
    uniforms: { uColour: { value: tint }, uStrength: power, uSoft: { value: soft } },
    vertexShader: VERTEX, fragmentShader: FRAGMENT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
  });
  return { material, colour: tint, strength: power };
}

/** Gives a shape its fade: `level` is asked for each point's brightness, 0 to 1. */
export function fadeShape(shape: THREE.BufferGeometry, level: (x: number, y: number, z: number) => number): THREE.BufferGeometry {
  const place = shape.attributes.position as THREE.BufferAttribute;
  const fade = new Float32Array(place.count);
  for (let i = 0; i < place.count; i += 1) fade[i] = Math.max(0, level(place.getX(i), place.getY(i), place.getZ(i)));
  shape.setAttribute('aFade', new THREE.BufferAttribute(fade, 1));
  return shape;
}
