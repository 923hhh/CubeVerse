import './styles/main.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';

import { buildShrineToriiWorld } from './worlds/shrineToriiWorld.js';
import { buildHillsideAlleyWorld } from './worlds/hillsideAlleyWorld.js';
import { buildCountrysideWorld } from './worlds/countrysideWorld.js';
import { createPixelGradePass } from './engine/pixelPostPass.js';
import { createSkyDome } from './engine/skyDome.js';
import { RealTimeWeatherSystem } from './engine/realTimeWeather.js';
import { RainSoundscape } from './audio/rainAudio.js';

const canvas = document.getElementById('voxel-canvas');

// Crisp Native Pixel-Art Scale: ~1/2.0 CSS resolution for ultra-clean pixels & locked 60 FPS!
const PIXEL_SCALE = 2.0;
function getRenderSize() {
  return {
    w: Math.max(320, Math.round(window.innerWidth / PIXEL_SCALE)),
    h: Math.max(180, Math.round(window.innerHeight / PIXEL_SCALE)),
  };
}

const initSize = getRenderSize();

// 1. Renderer
const renderer = new THREE.WebGLRenderer({
  canvas,
  antialias: false,
  powerPreference: 'high-performance',
  stencil: false,
});
renderer.setPixelRatio(1);
renderer.setSize(initSize.w, initSize.h, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.94;

// 2. Scene & Gradient Sky Dome
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0f1729);
scene.fog = new THREE.FogExp2(0x0f1729, 0.0085);
const skyDome = createSkyDome();
scene.add(skyDome.mesh);

// 3. FIXED, UNMOVABLE Isometric Wallpaper Camera (Zero OrbitControls — Pure Locked Wallpaper Frame!)
const ORTHO_FRUSTUM = 12.6;
let aspect = window.innerWidth / window.innerHeight;

const camera = new THREE.OrthographicCamera(
  (-ORTHO_FRUSTUM * aspect) / 2,
  (ORTHO_FRUSTUM * aspect) / 2,
  ORTHO_FRUSTUM / 2,
  -ORTHO_FRUSTUM / 2,
  0.1,
  160
);

// 4. Lightweight Post-Processing Composer
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(new THREE.Vector2(initSize.w, initSize.h), 0.12, 0.25, 0.92);
composer.addPass(bloomPass);
composer.addPass(new OutputPass());
composer.addPass(createPixelGradePass());
composer.setSize(initSize.w, initSize.h);

// 5. Global Lights (driven smoothly by RealTimeWeatherSystem)
const ambientLight = new THREE.AmbientLight(0x354975, 0.72);
scene.add(ambientLight);

const hemiLight = new THREE.HemisphereLight(0x5273b5, 0x141824, 0.65);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0x7da8eb, 1.0);
sunLight.position.set(16, 22, 14);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(1024, 1024);
sunLight.shadow.camera.left = -20;
sunLight.shadow.camera.right = 20;
sunLight.shadow.camera.top = 20;
sunLight.shadow.camera.bottom = -20;
sunLight.shadow.camera.near = 2;
sunLight.shadow.camera.far = 68;
sunLight.shadow.bias = -0.0006;
sunLight.shadow.normalBias = 0.03;
scene.add(sunLight);

const rimLight = new THREE.DirectionalLight(0x4f78cf, 0.5);
rimLight.position.set(-16, 12, -16);
scene.add(rimLight);

// 6. Global Full-Frustum 3D Weather Particle Systems (100% Edge-to-Edge Coverage on ALL 3 Scenes + True 3D Depth!)
const _camRight = new THREE.Vector3();
const _camUp = new THREE.Vector3();
const _camBack = new THREE.Vector3();
const _anchor = new THREE.Vector3();
const _slantQuat = new THREE.Quaternion();
const _camBasis = new THREE.Matrix4();

function getCameraFrustumBasis(cam, targetArr) {
  cam.updateMatrixWorld();
  _camRight.setFromMatrixColumn(cam.matrixWorld, 0).normalize();
  _camUp.setFromMatrixColumn(cam.matrixWorld, 1).normalize();
  _camBack.setFromMatrixColumn(cam.matrixWorld, 2).normalize();
  _anchor.set(targetArr[0], targetArr[1], targetArr[2]);
  const halfW = (cam.right - cam.left) / (2 * cam.zoom);
  const halfH = (cam.top - cam.bottom) / (2 * cam.zoom);
  return { halfW, halfH };
}

function createRainSystem() {
  const maxCount = 340;
  const geo = new THREE.BoxGeometry(0.042, 1.05, 0.042);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xd6e8fa,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, maxCount);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10; // render cleanly AFTER transparent lake/paddy water (renderOrder=1)!

  const drops = [];
  for (let i = 0; i < maxCount; i++) {
    drops.push({
      u: (Math.random() * 2 - 1) * 1.15,
      v: (Math.random() * 2 - 1) * 1.18,
      d: -6.5 + Math.random() * 15.5, // true 3D depth: behind & in front of architecture!
      speed: 1.05 + Math.random() * 0.52,
      len: 0.78 + Math.random() * 0.52,
    });
  }
  const dummy = new THREE.Object3D();

  return {
    mesh,
    update(dt, cam, targetArr, intensity) {
      mesh.visible = intensity > 0.02;
      if (!mesh.visible) return;
      const { halfW, halfH } = getCameraFrustumBasis(cam, targetArr);
      const isStorm = intensity > 1.15;
      const activeCount = Math.min(maxCount, Math.round(maxCount * (isStorm ? 1.0 : 0.72)));
      mesh.count = activeCount;
      mat.opacity = isStorm ? 0.56 : 0.44;

      const speedMul = isStorm ? 1.45 : 1.0;
      const windU = isStorm ? 0.42 : 0.11;
      // Align raindrop strictly to screen-vertical + subtle wind slant in 3D space!
      _camBasis.makeBasis(_camRight, _camUp, _camBack);
      dummy.quaternion.setFromRotationMatrix(_camBasis);
      _slantQuat.setFromAxisAngle(new THREE.Vector3(0, 0, 1), isStorm ? -0.24 : -0.09);
      dummy.quaternion.multiply(_slantQuat);

      for (let i = 0; i < activeCount; i++) {
        const p = drops[i];
        p.v -= p.speed * speedMul * dt;
        p.u -= windU * dt;
        if (p.v < -1.18) {
          p.v += 2.36;
          p.u = (Math.random() * 2 - 1) * 1.18;
          p.d = -6.5 + Math.random() * 15.5;
        }
        if (p.u < -1.18) p.u += 2.36;

        dummy.position
          .copy(_anchor)
          .addScaledVector(_camRight, p.u * halfW)
          .addScaledVector(_camUp, p.v * halfH)
          .addScaledVector(_camBack, p.d);
        // Keep every raindrop in air above water/ground (y >= 0.25) along the exact ortho view ray!
        if (dummy.position.y < 0.25 && _camBack.y > 0.05) {
          dummy.position.addScaledVector(_camBack, (0.25 - dummy.position.y) / _camBack.y);
        }
        dummy.scale.set(1, p.len * (isStorm ? 1.24 : 1.0), 1);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

function createSnowSystem() {
  const count = 260;
  const geo = new THREE.BoxGeometry(0.115, 0.115, 0.115);
  const mat = new THREE.MeshBasicMaterial({
    color: 0xf5f9ff,
    transparent: true,
    opacity: 0.92,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10;

  const flakes = [];
  for (let i = 0; i < count; i++) {
    flakes.push({
      u: (Math.random() * 2 - 1) * 1.15,
      v: (Math.random() * 2 - 1) * 1.15,
      d: -6.5 + Math.random() * 15.5,
      vy: 0.11 + Math.random() * 0.09,
      sc: 0.72 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    });
  }
  const dummy = new THREE.Object3D();

  return {
    mesh,
    update(time, dt, cam, targetArr, intensity) {
      mesh.visible = intensity > 0.02;
      if (!mesh.visible) return;
      const { halfW, halfH } = getCameraFrustumBasis(cam, targetArr);
      for (let i = 0; i < count; i++) {
        const f = flakes[i];
        f.v -= f.vy * dt;
        f.u += (-0.028 + Math.sin(time * 1.1 + f.phase) * 0.042) * dt;
        if (f.v < -1.15) {
          f.v += 2.3;
          f.u = (Math.random() * 2 - 1) * 1.15;
          f.d = -6.5 + Math.random() * 15.5;
        }
        if (f.u < -1.16) f.u += 2.32;
        if (f.u > 1.16) f.u -= 2.32;

        dummy.position
          .copy(_anchor)
          .addScaledVector(_camRight, f.u * halfW)
          .addScaledVector(_camUp, f.v * halfH)
          .addScaledVector(_camBack, f.d);
        if (dummy.position.y < 0.25 && _camBack.y > 0.05) {
          dummy.position.addScaledVector(_camBack, (0.25 - dummy.position.y) / _camBack.y);
        }
        dummy.rotation.set(time * 0.7 + f.phase, time * 0.55, 0);
        dummy.scale.setScalar(f.sc);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}

const rainSystem = createRainSystem();
const snowSystem = createSnowSystem();
scene.add(rainSystem.mesh);
scene.add(snowSystem.mesh);

// 7. Fixed-Frame Wallpaper Worlds (Lazy-Built on Demand!)
const envSystem = new RealTimeWeatherSystem();
const audio = new RainSoundscape();

const WORLD_ORDER = ['shrine', 'hillside', 'countryside'];
const WORLD_NAMES = {
  shrine: '鸟居神社',
  hillside: '坂道小巷',
  countryside: '田园电车',
};
const WEATHER_NAMES = {
  clear: '晴',
  cloudy: '阴',
  rain: '雨',
  storm: '雷雨',
  snow: '雪',
};
const SEASON_NAMES = {
  spring: '春',
  summer: '夏',
  autumn: '秋',
  winter: '冬',
};

const worldBuilders = {
  shrine: buildShrineToriiWorld,
  hillside: buildHillsideAlleyWorld,
  countryside: buildCountrysideWorld,
};
const worldCache = {};
let currentWorldId = 'shrine';
let activeWorld = null;
let titleTimer = 0;
const lastShadowSunPos = new THREE.Vector3(999, 999, 999);

function updateDocumentTitle(env) {
  const hh = String(Math.floor(env.hour)).padStart(2, '0');
  const mm = String(Math.floor((env.hour % 1) * 60)).padStart(2, '0');
  const wName = WEATHER_NAMES[env.weather] || '';
  const sName = SEASON_NAMES[env.season] || '';
  document.title = `一立方 · ${WORLD_NAMES[currentWorldId]} · ${sName} · ${hh}:${mm} ${wName}`;
}

function lockFixedCamera(preset) {
  camera.position.set(...preset.pos);
  camera.lookAt(...preset.target);
  camera.zoom = preset.zoom;
  camera.updateProjectionMatrix();
}

function loadWorld(id) {
  if (!worldBuilders[id]) return;
  if (activeWorld) activeWorld.root.visible = false;

  if (!worldCache[id]) {
    worldCache[id] = worldBuilders[id]();
    scene.add(worldCache[id].root);
  }
  currentWorldId = id;
  activeWorld = worldCache[id];
  activeWorld.root.visible = true;

  lockFixedCamera(activeWorld.cameraPresets.hero);
  renderer.shadowMap.needsUpdate = true;
  lastShadowSunPos.set(999, 999, 999);
  titleTimer = 0;

  if (window.location.hash !== `#${id}`) {
    history.replaceState(null, '', `#${id}`);
  }
}

const initialHash = window.location.hash.replace('#', '');
loadWorld(worldBuilders[initialHash] ? initialHash : 'shrine');

// Invisible Wallpaper Controls (Camera is 100% LOCKED — mouse cannot move/break framing!)
// 1-3 / ← → : 切换 3 个固定视角壁纸场景 (1鸟居神社 2坂道小巷 3田园电车)
// T : 切换时间 (实时同步 → 清晨 → 正午 → 夕阳 → 蓝调 → 深夜)
// W : 切换天气 (实时天气 → 晴 → 阴 → 雨 → 雷雨 → 雪)
// S : 切换季节彩蛋 (实时月份 → 春 → 夏 → 秋 → 冬)
// M : 雨声开关
window.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '3') {
    const targetId = WORLD_ORDER[Number(e.key) - 1];
    if (targetId && targetId !== currentWorldId) loadWorld(targetId);
  } else if (e.key === 'ArrowRight') {
    const idx = (WORLD_ORDER.indexOf(currentWorldId) + 1) % WORLD_ORDER.length;
    loadWorld(WORLD_ORDER[idx]);
  } else if (e.key === 'ArrowLeft') {
    const idx = (WORLD_ORDER.indexOf(currentWorldId) - 1 + WORLD_ORDER.length) % WORLD_ORDER.length;
    loadWorld(WORLD_ORDER[idx]);
  } else if (e.key === 't' || e.key === 'T') {
    envSystem.cycleTime();
    lastShadowSunPos.set(999, 999, 999);
    titleTimer = 0;
  } else if (e.key === 'w' || e.key === 'W') {
    envSystem.cycleWeather();
    titleTimer = 0;
  } else if (e.key === 's' || e.key === 'S') {
    envSystem.cycleSeason();
    titleTimer = 0;
  } else if (e.key === 'm' || e.key === 'M') {
    audio.toggle();
  }
});

window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (worldBuilders[h] && h !== currentWorldId) loadWorld(h);
});

window.addEventListener('resize', () => {
  const s = getRenderSize();
  aspect = window.innerWidth / window.innerHeight;

  camera.left = (-ORTHO_FRUSTUM * aspect) / 2;
  camera.right = (ORTHO_FRUSTUM * aspect) / 2;
  camera.top = ORTHO_FRUSTUM / 2;
  camera.bottom = -ORTHO_FRUSTUM / 2;
  camera.updateProjectionMatrix();

  renderer.setSize(s.w, s.h, false);
  composer.setSize(s.w, s.h);
  bloomPass.setSize(s.w, s.h);
});

// 8. Main Fixed-Camera Wallpaper Loop
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.elapsedTime;

  const env = envSystem.evaluate(dt);

  skyDome.setColors(env.sky, elapsed);
  scene.background.setHex(env.fog);
  scene.fog.color.setHex(env.fog);
  scene.fog.density = env.fogD;

  ambientLight.color.setHex(env.amb);
  ambientLight.intensity = env.ambI;
  hemiLight.color.setHex(env.hemiSky);
  hemiLight.groundColor.setHex(env.hemiGnd);
  hemiLight.intensity = env.hemiI;
  sunLight.color.setHex(env.sunCol);
  sunLight.intensity = env.sunI;
  sunLight.position.set(...env.sunPos);
  rimLight.color.setHex(env.rimCol);
  rimLight.intensity = env.rimI;
  bloomPass.strength = env.bloom;
  bloomPass.threshold = env.bloomThr;

  if (sunLight.position.distanceToSquared(lastShadowSunPos) > 0.7) {
    lastShadowSunPos.copy(sunLight.position);
    renderer.shadowMap.needsUpdate = true;
  }

  const worldAudioState = activeWorld.update(elapsed, dt, env) || {};
  const heroTarget = activeWorld.cameraPresets.hero.target;
  rainSystem.update(dt, camera, heroTarget, env.rainIntensity);
  snowSystem.update(elapsed, dt, camera, heroTarget, env.snowIntensity);

  if (env.lightningTriggered) audio.triggerLightningThunder();
  audio.setRainFactor(env.rainIntensity);
  audio.update(dt, {
    worldId: currentWorldId,
    season: env.season,
    nightFactor: env.nightFactor,
    trainPresence: worldAudioState.trainPresence || 0,
    crossingActive: Boolean(worldAudioState.crossingActive),
  });

  titleTimer -= dt;
  if (titleTimer <= 0) {
    titleTimer = 1.0;
    updateDocumentTitle(env);
  }

  composer.render();
}

animate();
