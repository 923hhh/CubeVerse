import * as THREE from 'three';

/**
 * Ultra-lightweight Procedural Sky Gradient Dome (1 sphere, 1 draw call).
 * Renders smoothly into both the main camera AND planar mirror water reflections!
 */
export function createSkyDome() {
  const geo = new THREE.SphereGeometry(95, 20, 14);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uTopColor: { value: new THREE.Color(0x0b1120) },
      uMidColor: { value: new THREE.Color(0x131b30) },
      uBottomColor: { value: new THREE.Color(0x1a243b) },
      uSunDir: { value: new THREE.Vector3(-0.6, 0.25, -0.75).normalize() },
      uSunColor: { value: new THREE.Color(0xffd28a) },
      uSunGlow: { value: 0.0 },
      uStarVis: { value: 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uBottomColor;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform float uSunGlow;
      uniform float uStarVis;
      uniform float uTime;
      varying vec3 vDir;

      float starHash(vec2 p) {
        p = fract(p * vec2(234.34, 435.345));
        p += dot(p, p + 34.23);
        return fract(p.x * p.y);
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y * 1.45, -0.2, 1.0);
        vec3 col = mix(uBottomColor, uMidColor, smoothstep(-0.08, 0.28, h));
        col = mix(col, uTopColor, smoothstep(0.24, 0.85, h));

        if (uSunGlow > 0.01) {
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunDot, 10.0) * 0.42 * uSunGlow;
          col += uSunColor * smoothstep(0.992, 0.9985, sunDot) * 1.15 * uSunGlow;
        }

        // Sparse delicate twinkling pixel stars on clear nights (zero extra draw calls!)
        if (uStarVis > 0.01 && d.y > 0.04) {
          vec2 skyUv = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0))) * 46.0;
          vec2 cell = floor(skyUv);
          float rnd = starHash(cell);
          if (rnd > 0.986) {
            vec2 f = fract(skyUv) - 0.5;
            float starDot = step(length(f), 0.22);
            float twinkle = 0.55 + 0.45 * sin(uTime * (1.8 + rnd * 3.0) + rnd * 40.0);
            col += vec3(0.76, 0.85, 0.98) * starDot * twinkle * uStarVis * smoothstep(0.04, 0.25, d.y) * 0.65;
          }
        }

        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = -10;

  return {
    mesh,
    setColors({ top, mid, bottom, sunDir, sunColor = 0xffe4a8, sunGlow = 0.0, starVisibility = 0.0 }, time = 0) {
      mat.uniforms.uTopColor.value.setHex(top);
      mat.uniforms.uMidColor.value.setHex(mid);
      mat.uniforms.uBottomColor.value.setHex(bottom);
      if (sunDir) mat.uniforms.uSunDir.value.set(...sunDir).normalize();
      mat.uniforms.uSunColor.value.setHex(sunColor);
      mat.uniforms.uSunGlow.value = sunGlow;
      mat.uniforms.uStarVis.value = starVisibility;
      mat.uniforms.uTime.value = time;
    },
  };
}
