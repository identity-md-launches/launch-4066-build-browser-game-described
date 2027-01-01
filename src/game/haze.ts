// Mist that lies in the streets. three's own fog only knows distance, so its two
// shader pieces are replaced here with ones that also know height: the deeper a
// thing stands between the towers, the more mist is in front of it. Every lit
// material in the game gets it, and it costs a few sums for each pixel.
import * as THREE from 'three';

/** Metres over which the mist thins to about a third. */
const DEPTH = '17.0';
/** How thick it is at street level. */
const THICK = '0.021';

export function layMist(): void {
  THREE.ShaderChunk.fog_pars_vertex = `
#ifdef USE_FOG
  varying float vFogDepth;
  varying float vFogHigh;
#endif`;
  THREE.ShaderChunk.fog_vertex = `
#ifdef USE_FOG
  vFogDepth = length( mvPosition.xyz );
  vFogHigh = dot( viewMatrix[ 1 ].xyz, mvPosition.xyz ) + cameraPosition.y;
#endif`;
  THREE.ShaderChunk.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying float vFogHigh;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif`;
  THREE.ShaderChunk.fog_fragment = `
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  float mistEye = exp( - clamp( cameraPosition.y, 0.0, 400.0 ) / ${DEPTH} );
  float mistEnd = exp( - clamp( vFogHigh, 0.0, 400.0 ) / ${DEPTH} );
  float mistRise = vFogHigh - cameraPosition.y;
  float mistMean = abs( mistRise ) < 0.5 ? mistEye : ( mistEye - mistEnd ) * ${DEPTH} / mistRise;
  float mist = 1.0 - exp( - ${THICK} * max( 0.0, mistMean ) * vFogDepth );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * 1.5 + vec3( 0.004, 0.01, 0.012 ), mist * 0.82 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`;
}
