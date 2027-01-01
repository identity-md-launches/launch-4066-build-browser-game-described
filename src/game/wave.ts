// The lights of a district do not all come on at once: power runs out from the
// generator, street by street, with a bright edge. Each lit material is given
// the place the power came from and how far it has got.
import * as THREE from 'three';

/** x and z of the source, how far the power has run, and how bright its edge is. */
export interface Wave { value: THREE.Vector4 }

export const ASLEEP = -40;
export const AWAKE = 420;

export function newWave(x: number, z: number, edge: number): Wave {
  return { value: new THREE.Vector4(x, z, ASLEEP, edge) };
}

/** `dim` is the share of its light a material keeps while its district is dark. */
export function carry(material: THREE.MeshStandardMaterial, wave: Wave, dim: number): void {
  const floor = { value: dim };
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uWave = wave;
    shader.uniforms.uDim = floor;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpot;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = position;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vSpot;\nuniform vec4 uWave;\nuniform float uDim;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  vec3 waveCell = floor(vSpot / vec3(3.0, 3.5, 3.0));
  float waveLate = fract(sin(dot(waveCell, vec3(12.9, 78.2, 37.7))) * 4375.5) * 26.0;
  float waveGap = uWave.z - distance(vSpot.xz, uWave.xy) - waveLate;
  float waveOn = smoothstep(0.0, 5.0, waveGap);
  totalEmissiveRadiance *= mix(uDim, 1.0, waveOn) + waveOn * uWave.w * exp(-waveGap * 0.09);`);
  };
}
