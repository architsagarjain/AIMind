'use client';

import { useMemo } from 'react';
import * as THREE from 'three';
import { HORIZON, SKY_TOP, SUN_COLOR, SUN_DIR } from './palette';

/**
 * A clear, sunlit sky: soft blue overhead fading to a warm haze at the
 * horizon, with a low sun ahead and to the left. The sun is a bright core
 * inside a wide, soft glow, so it reads as light in the air rather than a
 * sticker. No clouds.
 */
export function Sky() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        fog: false,
        uniforms: {
          top: { value: new THREE.Color(SKY_TOP) },
          horizon: { value: new THREE.Color(HORIZON) },
          sunDir: { value: SUN_DIR.clone() },
          sunColor: { value: new THREE.Color(SUN_COLOR) },
        },
        vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunColor; varying vec3 vDir;
          void main(){
            vec3 d = normalize(vDir);
            float h = smoothstep(0.0, 0.6, d.y);
            float g = max(dot(d, sunDir), 0.0);
            // The horizon warms on the sun's side.
            vec3 base = mix(horizon, top, h);
            base = mix(base, sunColor, pow(g, 3.0) * 0.35 * (1.0 - h * 0.5));
            // Wide glow, then a soft-edged core.
            vec3 col = base + sunColor * (pow(g, 24.0) * 0.45 + smoothstep(0.9993, 0.99975, g) * 0.9);
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  return (
    <mesh material={material} renderOrder={-1} frustumCulled={false}>
      <sphereGeometry args={[480, 48, 24]} />
    </mesh>
  );
}
