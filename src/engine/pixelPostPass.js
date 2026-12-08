import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

/**
 * Ultra-Lightweight Pixel-Art Grading Pass (runs directly at native half-res pixel buffer!).
 * Adds subtle 4x4 ordered Bayer dithering in twilight shadows + warm gallery vignette.
 */
export function createPixelGradePass() {
  return new ShaderPass({
    uniforms: {
      tDiffuse: { value: null },
      uDither: { value: 0.014 },
      uVignette: { value: 0.36 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform float uDither;
      uniform float uVignette;
      varying vec2 vUv;

      float bayer4(vec2 p) {
        vec2 m = mod(floor(p), 4.0);
        int idx = int(m.x) + int(m.y) * 4;
        if (idx == 0) return 0.0 / 16.0;
        if (idx == 1) return 8.0 / 16.0;
        if (idx == 2) return 2.0 / 16.0;
        if (idx == 3) return 10.0 / 16.0;
        if (idx == 4) return 12.0 / 16.0;
        if (idx == 5) return 4.0 / 16.0;
        if (idx == 6) return 14.0 / 16.0;
        if (idx == 7) return 6.0 / 16.0;
        if (idx == 8) return 3.0 / 16.0;
        if (idx == 9) return 11.0 / 16.0;
        if (idx == 10) return 1.0 / 16.0;
        if (idx == 11) return 9.0 / 16.0;
        if (idx == 12) return 15.0 / 16.0;
        if (idx == 13) return 7.0 / 16.0;
        if (idx == 14) return 13.0 / 16.0;
        return 5.0 / 16.0;
      }

      void main() {
        vec4 texel = texture2D(tDiffuse, vUv);
        vec3 col = texel.rgb + (bayer4(gl_FragCoord.xy) - 0.5) * uDither;

        // Soft highlight preservation & balanced pixel-art saturation (zero blown-out glare)
        col = col / (1.0 + max(col - 0.85, 0.0) * 0.45);
        float luma = dot(col, vec3(0.299, 0.587, 0.114));
        col = mix(vec3(luma), col, 1.08);

        // Soft cinematic focal vignette pulling attention toward the hero subject
        vec2 dist = (vUv - vec2(0.5, 0.5)) * vec2(1.42, 1.52);
        col *= clamp(1.0 - dot(dist, dist) * uVignette, 0.58, 1.0);

        gl_FragColor = vec4(max(col, 0.0), texel.a);
      }
    `,
  });
}
