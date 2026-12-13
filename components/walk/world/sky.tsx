'use client';

import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HORIZON, SKY_TOP, SUN_COLOR, SUN_DIR } from './palette';

/**
 * The sky: blue-grey overhead, pale at the horizon, with slow soft clouds
 * and the sun breaking through on the left. Clouds are procedural noise on a
 * plane high above, so there is nothing to download; they thin out toward
 * the horizon and melt into the haze, and their sides facing the sun are lit.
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
          time: { value: 0 },
        },
        vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunColor; uniform float time; varying vec3 vDir;
          float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
          float noise(vec2 p){
            vec2 i = floor(p); vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
          }
          float fbm(vec2 p){
            float v = 0.0; float a = 0.5;
            for (int i = 0; i < 5; i++){ v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
            return v;
          }
          void main(){
            vec3 d = normalize(vDir);
            float up = max(d.y, 0.0);
            float h = smoothstep(0.0, 0.55, up);
            float g = max(dot(d, sunDir), 0.0);
            vec3 col = mix(horizon, top, h);
            // The sky warms and brightens a little around the sun.
            col = mix(col, sunColor, pow(g, 6.0) * 0.35);

            // Clouds on a plane overhead, drifting slowly.
            vec2 uv = d.xz / (up + 0.12) * 0.9 + vec2(time * 0.006, time * 0.002);
            float n = fbm(uv);
            float cover = smoothstep(0.42, 0.74, n);
            // Lit from the sun's side: sample a step toward the sun.
            float lit = clamp((n - fbm(uv + sunDir.xz * 0.18)) * 3.0 + 0.55, 0.0, 1.0);
            vec3 cloud = mix(vec3(0.42, 0.47, 0.55), vec3(0.97, 0.97, 0.96), lit);
            cloud = mix(cloud, sunColor, pow(g, 4.0) * 0.4);
            float fade = smoothstep(0.015, 0.22, up);
            col = mix(col, cloud, cover * fade * 0.92);

            // The sun: a soft glow and a bright core showing through.
            col += sunColor * (pow(g, 40.0) * 0.5 + smoothstep(0.9993, 0.99975, g) * 0.8) * (1.0 - cover * 0.6);
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  useFrame((_, dt) => {
    material.uniforms.time!.value += dt;
  });
  return (
    <mesh material={material} renderOrder={-1} frustumCulled={false} userData={{ noShadow: true }}>
      <sphereGeometry args={[480, 48, 24]} />
    </mesh>
  );
}
