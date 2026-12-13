'use client';

import { useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GLOW_DIR, HORIZON, SKY_TOP, SUN_COLOR, SUN_DIR } from './palette';

/**
 * A photographed cloud sky (Poly Haven's "Evening Road 01 (Pure Sky)", CC0),
 * graded to a bright late-evening orange: dusty lavender overhead, peach and
 * gold toward the horizon. Only the upper half is shipped (154 KB), cropped
 * just below the horizon, and it is turned so the brightest part of the sky
 * sits just above the word ARCHIT.
 *
 * Until the photo arrives (or if it fails) the procedural sky below shows,
 * then the photo fades in over it. scripts/sky/grade.py remakes the image.
 */
const SKY_URL = '/walk/sky-evening.jpg';
/** Share of the full panorama's height in the file (zenith to just below the horizon). */
const SKY_CROP = 0.56;
/** Where the photo's bright patch is across its width (0..1). */
const SKY_GLOW_U = 0.725;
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
          glowDir: { value: GLOW_DIR.clone() },
          time: { value: 0 },
          photo: { value: null as THREE.Texture | null },
          photoMix: { value: 0 },
          uOffset: { value: SKY_GLOW_U - Math.atan2(GLOW_DIR.x, -GLOW_DIR.z) / (Math.PI * 2) },
        },
        vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
        fragmentShader: `uniform vec3 top; uniform vec3 horizon; uniform vec3 sunDir; uniform vec3 sunColor; uniform vec3 glowDir; uniform float time; uniform sampler2D photo; uniform float photoMix; uniform float uOffset; varying vec3 vDir;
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
            // The warm glow above the letters: a wide soft wash and a brighter heart.
            float w = max(dot(d, glowDir), 0.0);
            col = mix(col, sunColor, pow(w, 5.0) * 0.55);
            col += sunColor * pow(w, 40.0) * 0.35;
            col = mix(col, sunColor, pow(g, 8.0) * 0.25);

            // A few thin, bright clouds high up, drifting slowly.
            vec2 uv = d.xz / (up + 0.12) * 0.7 + vec2(time * 0.005, time * 0.0015);
            float n = fbm(uv);
            float cover = smoothstep(0.55, 0.82, n);
            float lit = clamp((n - fbm(uv + sunDir.xz * 0.18)) * 3.0 + 0.75, 0.0, 1.0);
            vec3 cloud = mix(vec3(0.86, 0.88, 0.92), vec3(1.0, 0.99, 0.97), lit);
            cloud = mix(cloud, sunColor, pow(w, 3.0) * 0.5);
            float fade = smoothstep(0.03, 0.3, up);
            col = mix(col, cloud, cover * fade * 0.55);

            // The sun itself, high on the left.
            col += sunColor * (pow(g, 60.0) * 0.4 + smoothstep(0.9993, 0.99975, g) * 0.6);

            if (photoMix > 0.0) {
              float u = fract(atan(d.x, -d.z) / 6.2831853 + uOffset);
              float v = acos(clamp(d.y, -1.0, 1.0)) / 3.1415927 / ${SKY_CROP.toFixed(3)};
              vec3 p = texture2D(photo, vec2(u, 1.0 - min(v, 0.995))).rgb;
              // Below the horizon, melt into the haze.
              p = mix(p, horizon, smoothstep(-0.01, -0.12, d.y));
              col = mix(col, p, photoMix);
            }
            gl_FragColor = vec4(col, 1.0);
            #include <colorspace_fragment>
          }`,
      }),
    [],
  );
  useEffect(() => {
    let alive = true;
    let tex: THREE.Texture | null = null;
    new THREE.TextureLoader().load(SKY_URL, (t) => {
      if (!alive) return t.dispose();
      t.colorSpace = THREE.SRGBColorSpace;
      // No mipmaps: the photo is only ever magnified, and mip selection
      // would draw a seam where the longitude wraps.
      t.generateMipmaps = false;
      t.minFilter = THREE.LinearFilter;
      t.wrapS = THREE.RepeatWrapping;
      tex = t;
      material.uniforms.photo!.value = t;
    });
    return () => {
      alive = false;
      tex?.dispose();
    };
  }, [material]);
  useFrame((_, dt) => {
    const u = material.uniforms;
    u.time!.value += dt;
    if (u.photo!.value && u.photoMix!.value < 1) u.photoMix!.value = Math.min(1, u.photoMix!.value + dt * 1.5);
  });
  return (
    <mesh material={material} renderOrder={-1} frustumCulled={false} userData={{ noShadow: true }}>
      <sphereGeometry args={[480, 48, 24]} />
    </mesh>
  );
}
