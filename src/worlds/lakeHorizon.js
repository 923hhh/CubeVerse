import * as THREE from 'three';

// A vertical strip at the far shore, also visible in the lake's reflection.
export function createLakeHorizon({ pos, target }) {
  const uniforms = {
    sky: { value: new THREE.Color() },
    mist: { value: new THREE.Color() },
    stars: { value: 0 },
    time: { value: 0 },
    hour: { value: 0 },
    clear: { value: 0 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 p;
      void main() {
        p = position.xy + vec2(0.0, 7.0);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 p;
      uniform vec3 sky, mist;
      uniform float stars, time, hour, clear;

      float hash(float i) {
        return fract(sin(i * 71.31) * 4375.13);
      }
      float ridge(float x) {
        return mix(hash(floor(x)), hash(floor(x) + 1.0), fract(x));
      }
      void main() {
        vec2 q = floor(p * 20.0) / 20.0;
        float x = q.x, y = q.y;
        vec3 col = mix(mist, sky, smoothstep(1.75, 5.7, y));
        if (hash(q.x * 3.0 + q.y * 117.0) > 0.996) col += stars * 0.55;

        float day = (hour - 5.5) / 13.3;
        bool moon = day < 0.0 || day > 1.0;
        vec2 orb = moon ? vec2(-7.7, 3.95) : vec2(10.1 - 20.2 * day, 1.35 + 6.35 * sin(day * 3.14159));
        float d = length(q - orb);
        col += (moon ? vec3(0.40,0.50,0.75) : vec3(2.1,1.42,0.60)) *
          (step(d, 0.44) + 0.25 * exp(-d * 1.3)) * clear;
        float wind = x - floor(time * 1.2) / 20.0;
        // Broken cloud shelves, distant peaks and a darker wooded shoreline.
        float cloud = 3.44 + 0.94 * ridge(wind * 0.28) + 0.57 * ridge(wind * 0.85) + 0.19 * ridge(wind * 3.0);
        if (y > 4.13 && y < cloud)
          col = mix(col, mist * 1.45, 0.76);
        if (y > 3.88 && y < 4.0 && ridge(wind * 0.34) > 0.65) col = mix(col, mist, 0.6);
        float farHill = 1.15 + 2.25 * ridge(x * 0.18 + 2.1) + 0.40 * ridge(x) + 0.13 * ridge(x * 4.0);
        float nearHill = 0.42 + 1.48 * ridge(x * 0.22 + 7.2) + 0.19 * ridge(x * 2.3);
        if (y < farHill) col = mix(mist, sky, 0.52) * vec3(0.62, 0.72, 0.85);
        if (y < nearHill) col = mix(mist, sky, 0.7) * vec3(0.32, 0.53, 0.65);
        float trees = 0.15 + 0.53 * ridge(x * 0.47) + 0.3 * ridge(x * 8.0);
        if (y < trees) col = sky * vec3(0.27, 0.54, 0.37);
        float flight = mod(time + 6.0, 74.0);
        if (flight < 23.0 && clear > 0.5) {
          for (int i = 0; i < 3; i++) {
            float k = float(i);
            vec2 bird = q - vec2(flight * 1.35 - 14.0 - k * 0.59, 3.66 + sin(flight * 0.54 + k) * 0.35);
            float wing = abs(bird.x) * (0.28 + 0.52 * sin(time * 6.0 + k)) - bird.x * bird.x * 1.8;
            if (abs(bird.x) < 0.21 && abs(bird.y - wing) < 0.037) col *= 0.15;
          }
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(100, 14), material);
  const direction = new THREE.Vector3(pos[0] - target[0], 0, pos[2] - target[2]).normalize();
  mesh.rotation.y = Math.atan2(direction.x, direction.z);
  mesh.position.set(target[0], 7, target[2]).addScaledVector(direction, -20);
  return {
    mesh,
    update(env, time) {
      const { mid, bottom, starVisibility } = env.sky;
      uniforms.time.value = time;
      uniforms.hour.value = env.displayHour;
      uniforms.clear.value = env.weather === 'clear' ? 1 : 0;
      uniforms.sky.value.setHex(mid);
      uniforms.mist.value.setHex(bottom);
      uniforms.stars.value = starVisibility;
    },
  };
}
