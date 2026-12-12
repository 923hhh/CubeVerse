import * as THREE from 'three';

/**
 * Upgraded Crisp Pixel-Art Water & Wet-Asphalt Mirror Reflector!
 * Fixes the "fake grey blotchy water" & flickering issues:
 *  - Clean pixelated shimmer ripples (no huge muddy noise blobs!)
 *  - Jewel-toned translucent water mode (pond) vs. dark glossy tarmac mode (road)
 *  - Sparkling specular pixel highlights + gentle edge clarity
 *  - Updates cleanly every frame with zero stale-frame flickering!
 */
export function createWetRoadReflector({
  width = 24,
  height = 10,
  textureSize = 512,
  baseColor = 0x1b3a5c,
  reflectivity = 0.68,
  puddleScale = 0.25,
  mode = 'pond', // 'pond' = jewel mirror water, 'road' = rain-slicked asphalt
} = {}) {
  const geo = new THREE.PlaneGeometry(width, height);
  const renderTarget = new THREE.WebGLRenderTarget(textureSize, textureSize, {
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    depthBuffer: true,
    stencilBuffer: false,
  });

  const textureMatrix = new THREE.Matrix4();
  const biasMatrix = new THREE.Matrix4().set(
    0.5, 0.0, 0.0, 0.5,
    0.0, 0.5, 0.0, 0.5,
    0.0, 0.0, 0.5, 0.5,
    0.0, 0.0, 0.0, 1.0
  );

  const orthoVirtual = new THREE.OrthographicCamera();
  const perspVirtual = new THREE.PerspectiveCamera();

  const camWorldPos = new THREE.Vector3();
  const camForward = new THREE.Vector3();
  const lookTarget = new THREE.Vector3();
  const reflPos = new THREE.Vector3();
  const reflTarget = new THREE.Vector3();
  const mirrorWorldPos = new THREE.Vector3();
  const clipPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);

  const material = new THREE.ShaderMaterial({
    transparent: mode === 'pond',
    uniforms: {
      color: { value: new THREE.Color(baseColor) },
      tDiffuse: { value: renderTarget.texture },
      textureMatrix: { value: textureMatrix },
      uTime: { value: 0 },
      uWetness: { value: reflectivity },
      uPuddleScale: { value: puddleScale },
      uRainRipple: { value: 0.4 },
      uIsPond: { value: mode === 'pond' ? 1.0 : 0.0 },
      uFogColor: { value: new THREE.Color(0xcfdde8) },
      uFogDensity: { value: 0.013 },
    },
    vertexShader: /* glsl */ `
      uniform mat4 textureMatrix;
      varying vec4 vUv;
      varying vec3 vWorldPos;
      varying float vCamDist;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vUv = textureMatrix * wp;
        vec4 mvPos = viewMatrix * wp;
        vCamDist = length(mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 color;
      uniform sampler2D tDiffuse;
      uniform float uTime;
      uniform float uWetness;
      uniform float uPuddleScale;
      uniform float uRainRipple;
      uniform float uIsPond;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec4 vUv;
      varying vec3 vWorldPos;
      varying float vCamDist;

      float hash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        // Snap world coords to fine HD-2D pixel water grid (7.5 cells/m) for crisp pixel-art water ripples & glints!
        vec2 wp = floor(vWorldPos.xz * 7.5) / 7.5;

        // Crisp subtle horizontal pixel wavelets
        float wave1 = sin(wp.x * 2.8 + wp.y * 1.4 + uTime * 2.0);
        float wave2 = cos(wp.x * 1.6 - wp.y * 3.1 - uTime * 1.65);
        float ripple = (wave1 + wave2) * 0.5;

        // Pixel-snapped expanding raindrop impact rings when raining or storming!
        float rainRings = 0.0;
        if (uRainRipple > 0.25) {
          float rate = mix(0.9, 1.45, clamp(uRainRipple - 0.5, 0.0, 1.0));
          vec2 cell1 = floor(wp * 0.68);
          vec2 loc1 = fract(wp * 0.68) - 0.5;
          float rnd1 = hash21(cell1);
          float ph1 = fract(uTime * rate * (0.75 + rnd1 * 0.45) + rnd1 * 6.28);
          float r1 = smoothstep(0.068, 0.0, abs(length(loc1) - ph1 * 0.44)) * (1.0 - ph1);

          vec2 cell2 = floor(wp * 0.98 + 11.3);
          vec2 loc2 = fract(wp * 0.98 + 11.3) - 0.5;
          float rnd2 = hash21(cell2);
          float ph2 = fract(uTime * rate * (0.85 + rnd2 * 0.4) + rnd2 * 9.1);
          float r2 = smoothstep(0.068, 0.0, abs(length(loc2) - ph2 * 0.42)) * (1.0 - ph2);

          rainRings = min(1.0, r1 + r2 * 0.85) * smoothstep(0.25, 0.9, uRainRipple);
        }

        float distAmt = mix(0.0020, 0.0048, clamp(uRainRipple, 0.0, 1.2));
        // Displace each reflected scanline sideways, leaving the shoreline still.
        float row = floor(gl_FragCoord.y);
        float drift = sin(row * 1.63 + uTime * 0.94) * sin(row * 0.58 - uTime * 0.63);
        ripple += uIsPond * floor(drift * 5.0 + 0.5) * 0.55;
        vec2 projUv = clamp(
          vUv.xy / max(0.0001, vUv.w) + vec2((ripple + rainRings * 1.1) * distAmt, (wave2 - rainRings * 0.9) * distAmt * 0.85),
          0.001,
          0.999
        );

        vec3 refl = texture2D(tDiffuse, projUv).rgb;
        float luma = dot(refl, vec3(0.299, 0.587, 0.114));

        vec3 outCol;
        float outAlpha = 1.0;

        if (uIsPond > 0.5) {
          float centerDepth = smoothstep(3.5, 18.0, length(wp));
          vec3 waterBase = color * mix(1.06, 0.86, centerDepth) * (0.92 + ripple * 0.025);
          vec3 boostedRefl = refl * (1.02 + smoothstep(0.32, 1.0, luma) * 0.26);
          outCol = mix(waterBase, boostedRefl, clamp(uWetness * 0.78, 0.40, 0.83));

          // Crisp sparkling pixel water glints!
          vec2 streak = vec2(floor((gl_FragCoord.x + drift * 4.0) / 6.0), row);
          float glint = step(0.98, hash21(streak)) * smoothstep(0.1, 0.95, wave1);
          outCol += vec3(0.52, 0.68, 0.86) * glint * 0.18;
          outCol += vec3(0.70, 0.82, 0.96) * rainRings * 0.42;
          outAlpha = 0.96;
        } else {
          float p = noise(vWorldPos.xz * uPuddleScale) * 0.7 + noise(vWorldPos.xz * uPuddleScale * 2.4) * 0.3;
          float wetMask = smoothstep(0.25, 0.62, p);
          vec3 asphalt = color * mix(1.06, 0.58, wetMask);
          vec3 boostedRefl = refl * (1.0 + smoothstep(0.3, 1.0, luma) * 0.26);
          float reflMix = mix(0.22, 0.86, wetMask) * uWetness;
          outCol = mix(asphalt, boostedRefl, clamp(reflMix, 0.0, 0.90));
          outCol += vec3(0.62, 0.74, 0.88) * rainRings * wetMask * 0.34;
        }

        // Seamless exponential distance fog dissolving water/road edge into horizon sky!
        float fogDist = max(0.0, vCamDist - 12.0);
        float fogFactor = 1.0 - exp(-pow(fogDist * uFogDensity, 2.0));
        outCol = mix(outCol, uFogColor, clamp(fogFactor, 0.0, 1.0));

        gl_FragColor = vec4(outCol, outAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, material);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = mode === 'pond' ? 1 : -1;

  mesh.onBeforeRender = function (renderer, scene, camera) {
    if (camera === orthoVirtual || camera === perspVirtual) return;

    mesh.getWorldPosition(mirrorWorldPos);
    const planeY = mirrorWorldPos.y;

    camera.getWorldPosition(camWorldPos);
    camera.getWorldDirection(camForward);
    lookTarget.copy(camWorldPos).addScaledVector(camForward, 10);

    reflPos.set(camWorldPos.x, 2 * planeY - camWorldPos.y, camWorldPos.z);
    reflTarget.set(lookTarget.x, 2 * planeY - lookTarget.y, lookTarget.z);

    let vCam;
    if (camera.isOrthographicCamera) {
      vCam = orthoVirtual;
      vCam.left = camera.left;
      vCam.right = camera.right;
      vCam.top = camera.top;
      vCam.bottom = camera.bottom;
      vCam.zoom = camera.zoom;
      vCam.near = camera.near;
      vCam.far = camera.far;
    } else {
      vCam = perspVirtual;
      vCam.fov = camera.fov;
      vCam.aspect = camera.aspect;
      vCam.near = camera.near;
      vCam.far = camera.far;
    }

    vCam.position.copy(reflPos);
    vCam.up.set(0, 1, 0);
    vCam.lookAt(reflTarget);
    vCam.updateMatrixWorld();
    vCam.updateProjectionMatrix();

    textureMatrix.copy(biasMatrix);
    textureMatrix.multiply(vCam.projectionMatrix);
    textureMatrix.multiply(vCam.matrixWorldInverse);

    const prevRT = renderer.getRenderTarget();
    const prevClips = renderer.clippingPlanes;
    const prevLocalClip = renderer.localClippingEnabled;

    clipPlane.set(new THREE.Vector3(0, 1, 0), -planeY + 0.01);
    renderer.clippingPlanes = [clipPlane];
    renderer.localClippingEnabled = true;

    mesh.visible = false;
    renderer.setRenderTarget(renderTarget);
    renderer.clear();
    renderer.render(scene, vCam);
    mesh.visible = true;

    renderer.clippingPlanes = prevClips;
    renderer.localClippingEnabled = prevLocalClip;
    renderer.setRenderTarget(prevRT);
  };

  return mesh;
}
