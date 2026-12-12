import './styles/main.css';
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

import { buildShrineToriiWorld } from './worlds/shrineToriiWorld.js';
import { buildHillsideAlleyWorld } from './worlds/hillsideAlleyWorld.js';
import { buildCountrysideWorld } from './worlds/countrysideWorld.js';
import { createPixelGradePass } from './engine/pixelPostPass.js';
import { createSkyDome } from './engine/skyDome.js';
import { RealTimeWeatherSystem } from './engine/realTimeWeather.js';
import { createLandscape, landscapeNames } from './landscapes/index.js';
import { RainSoundscape } from './audio/rainAudio.js';

const canvas = document.getElementById('voxel-canvas');

// Keep the pixel grid stable across 720p, 1080p, 1440p and 4K desktops.
function getRenderSize() {
  const scale = Math.max(1, Math.round(window.innerHeight / 360));
  return {
    w: Math.round(window.innerWidth / scale),
    h: Math.round(window.innerHeight / scale),
  };
}

const ORTHO_FRUSTUM = 12.6;
let aspect;
let view;
function createView() {
  const initSize = getRenderSize();

  // 1. Renderer (Crisp un-blurred pixel raster + high-res 2048 PBR lighting & shadows underneath!)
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
  renderer.toneMappingExposure = 0.98;

  // 2. Scene, Studio Miniature IBL Environment & Gradient Sky Dome
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f1729);
  scene.fog = new THREE.FogExp2(0x0f1729, 0.0085);
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const studioEnvRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = studioEnvRT.texture;
  scene.environmentIntensity = 0.36;
  pmremGenerator.dispose();
  const skyDome = createSkyDome();
  scene.add(skyDome.mesh);

  // 3. FIXED, UNMOVABLE Isometric Wallpaper Camera (Zero OrbitControls — Pure Locked Wallpaper Frame!)
  aspect = window.innerWidth / window.innerHeight;

  const camera = new THREE.OrthographicCamera(
    (-ORTHO_FRUSTUM * aspect) / 2,
    (ORTHO_FRUSTUM * aspect) / 2,
    ORTHO_FRUSTUM / 2,
    -ORTHO_FRUSTUM / 2,
    0.1,
    160
  );

  // 4. Crisp Pixel-Raster HDR Post-Processing Composer (zero MSAA blur, soft HD-2D lantern bloom!)
  const composerRT = new THREE.WebGLRenderTarget(initSize.w, initSize.h, {
    type: THREE.HalfFloatType,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    samples: 0,
  });
  const composer = new EffectComposer(renderer, composerRT);
  composer.addPass(new RenderPass(scene, camera));

  const bloomPass = new UnrealBloomPass(new THREE.Vector2(initSize.w, initSize.h), 0.16, 0.32, 0.88);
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
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.left = -16;
  sunLight.shadow.camera.right = 16;
  sunLight.shadow.camera.top = 16;
  sunLight.shadow.camera.bottom = -16;
  sunLight.shadow.camera.near = 2;
  sunLight.shadow.camera.far = 64;
  sunLight.shadow.bias = -0.00035;
  sunLight.shadow.normalBias = 0.018;
  sunLight.shadow.radius = 2.0;
  scene.add(sunLight);

  const rimLight = new THREE.DirectionalLight(0x4f78cf, 0.5);
  rimLight.position.set(-16, 12, -16);
  scene.add(rimLight);

  const rainSystem = createRainSystem();
  const snowSystem = createSnowSystem();
  scene.add(rainSystem.mesh);
  scene.add(snowSystem.mesh);
  return { renderer, scene, camera, composer, bloomPass, skyDome, ambientLight, hemiLight, sunLight, rimLight, rainSystem, snowSystem };
}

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
  const maxCount = 350;
  const geo = new THREE.BoxGeometry(0.036, 0.49, 0.036);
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
      mat.opacity = isStorm ? 0.37 : 0.23;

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
  const count = 270;
  const geo = new THREE.BoxGeometry(0.095, 0.095, 0.095);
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

// 7. Fixed-Frame Wallpaper Worlds (Lazy-Built on Demand!)
const preview = new URLSearchParams(location.search);
const envSystem = new RealTimeWeatherSystem();
const audio = new RainSoundscape();

const WORLD_ORDER = ['shrine', 'hillside', 'countryside', ...Object.keys(landscapeNames)];
const WORLD_NAMES = {
  shrine: '湖上神社',
  hillside: '坂道小巷',
  countryside: '田园电车',
  ...landscapeNames,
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
let landscape;
let transition;
let sceneTime = 0;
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
  const { camera } = view;
  camera.position.set(...preset.pos);
  camera.lookAt(...preset.target);
  camera.zoom = preset.zoom * Math.min(1, aspect / 1.6);
  camera.updateProjectionMatrix();
}

function loadWorld(id) {
  if (!WORLD_ORDER.includes(id)) return;
  if (activeWorld) activeWorld.root.visible = false;
  transition?.remove();
  currentWorldId = id;
  sceneTime = 0;
  const flat = Object.hasOwn(landscapeNames, id);
  canvas.hidden = flat;
  canvas.style.display = flat ? 'none' : 'block';
  if (flat && !landscape) landscape = createLandscape();
  if (landscape) landscape.canvas.style.display = flat ? 'block' : 'none';
  if (flat) {
    activeWorld = null;
  } else {
    view ??= createView();
    const { scene, renderer } = view;
    if (!worldCache[id]) {
      worldCache[id] = worldBuilders[id]();
      scene.add(worldCache[id].root);
    }
    activeWorld = worldCache[id];
    activeWorld.root.visible = true;
    lockFixedCamera(activeWorld.cameraPresets.hero);
    renderer.shadowMap.needsUpdate = true;
    lastShadowSunPos.set(999, 999, 999);
  }
  titleTimer = 0;

  if (window.location.hash !== `#${id}`) {
    history.replaceState(null, '', `#${id}`);
  }
}

const initialHash = window.location.hash.replace('#', '');
loadWorld(WORLD_ORDER.includes(initialHash) ? initialHash : 'shrine');

// Invisible Wallpaper Controls (Camera is 100% LOCKED — mouse cannot move/break framing!)
// 1–8 / ← → : switch scenes
// T : 切换时间 (实时同步 → 清晨 → 正午 → 夕阳 → 蓝调 → 深夜)
// W : 切换天气 (实时天气 → 晴 → 阴 → 雨 → 雷雨 → 雪)
// S : 切换季节彩蛋 (实时月份 → 春 → 夏 → 秋 → 冬)
// M : 雨声开关
window.addEventListener('keydown', (e) => {
  if (e.key >= '1' && e.key <= '8') {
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

window.addEventListener('one-cubic:shadow-dirty', () => {
  if (view) view.renderer.shadowMap.needsUpdate = true;
  lastShadowSunPos.set(999, 999, 999);
});

// Clean inspection hook for deterministic preview & QA across time/season/weather
window.__oneCubic = {
  loadWorld,
  setTimePreset(id) {
    const map = { auto: 0, dawn: 1, noon: 2, sunset: 3, bluehour: 4, night: 5 };
    if (Object.hasOwn(map, id)) {
      envSystem.timePresetIdx = map[id];
      envSystem.displayHour = envSystem.getActiveHour();
      lastShadowSunPos.set(999, 999, 999);
      if (view) view.renderer.shadowMap.needsUpdate = true;
      titleTimer = 0;
    }
  },
  setWeather(mode) {
    const map = { auto: 0, clear: 1, cloudy: 2, rain: 3, storm: 4, snow: 5 };
    if (Object.hasOwn(map, mode)) {
      envSystem.weatherModeIdx = map[mode];
      titleTimer = 0;
    }
  },
  setSeason(season) {
    const map = { auto: 0, spring: 1, summer: 2, autumn: 3, winter: 4 };
    if (Object.hasOwn(map, season)) {
      envSystem.seasonModeIdx = map[season];
      titleTimer = 0;
    }
  },
  isModelLoaded() {
    return Boolean(activeWorld?.modelState?.loaded);
  },
};

if (preview.get('preview') === 'spring-sunset') {
  window.__oneCubic.setSeason('spring');
  window.__oneCubic.setWeather('clear');
  window.__oneCubic.setTimePreset('sunset');
} else {
  window.__oneCubic.setSeason(preview.get('season'));
  window.__oneCubic.setWeather(preview.get('weather'));
  window.__oneCubic.setTimePreset(preview.get('time'));
}

window.addEventListener('hashchange', () => {
  const h = window.location.hash.replace('#', '');
  if (WORLD_ORDER.includes(h) && h !== currentWorldId) loadWorld(h);
});

window.addEventListener('resize', () => {
  if (!view) return;
  const { camera, renderer, composer, bloomPass } = view;
  const s = getRenderSize();
  aspect = window.innerWidth / window.innerHeight;

  camera.left = (-ORTHO_FRUSTUM * aspect) / 2;
  camera.right = (ORTHO_FRUSTUM * aspect) / 2;
  camera.top = ORTHO_FRUSTUM / 2;
  camera.bottom = -ORTHO_FRUSTUM / 2;
  if (activeWorld) lockFixedCamera(activeWorld.cameraPresets.hero);

  renderer.setSize(s.w, s.h, false);
  composer.setSize(s.w, s.h);
  bloomPass.setSize(s.w, s.h);
});

// 8. Main Fixed-Camera Wallpaper Loop
let lastFrame = 0;
let lastEnv;
let lastWorld;
function fadeFromPreviousFrame() {
  transition?.remove();
  const source = activeWorld ? canvas : landscape.canvas;
  // WebGL discards its drawing buffer after presentation. Redraw once before changing the scene.
  if (activeWorld) view.composer.render();
  const frame = document.createElement('canvas');
  frame.width = source.width;
  frame.height = source.height;
  frame.getContext('2d').drawImage(source, 0, 0);
  frame.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;image-rendering:pixelated';
  document.body.appendChild(frame);
  transition = frame;
  frame.animate([{opacity:1}, {opacity:0}], 650).onfinish = () => {
    frame.remove();
    if (transition === frame) transition = null;
  };
}
function animate(now = 0) {
  requestAnimationFrame(animate);
  if (document.hidden || now - lastFrame < 32) return;
  const dt = Math.min((now - lastFrame) / 1000, 0.1);
  lastFrame = now;
  sceneTime += dt;
  const elapsed = sceneTime;
  const env = envSystem.evaluate(dt);
  if (lastWorld === currentWorldId && (env.season !== lastEnv.season ||
      env.weather !== lastEnv.weather || (!activeWorld && Math.abs(env.hour - lastEnv.hour) > 0.1))) {
    fadeFromPreviousFrame();
  }
  if (activeWorld && env.season !== lastEnv?.season) view.renderer.shadowMap.needsUpdate = true;
  lastEnv = env;
  lastWorld = currentWorldId;
  const worldAudioState = activeWorld
    ? renderWorld(elapsed, dt, env)
    : landscape.render(currentWorldId, elapsed, env);

  if (env.lightningTriggered) audio.triggerLightningThunder();
  audio.setRainFactor(env.rainIntensity);
  audio.update(dt, {
    worldId: currentWorldId,
    season: env.season,
    nightFactor: env.nightFactor,
    ...worldAudioState,
  });
  titleTimer -= dt;
  if (titleTimer <= 0) {
    titleTimer = 1;
    updateDocumentTitle(env);
  }
}

function renderWorld(elapsed, dt, env) {
  const { renderer, scene, camera, composer, bloomPass, skyDome, ambientLight, hemiLight, sunLight, rimLight, rainSystem, snowSystem } = view;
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
  scene.environmentIntensity = THREE.MathUtils.lerp(0.50, 0.20, env.nightFactor);
  bloomPass.strength = env.bloom * 0.65;
  bloomPass.threshold = env.bloomThr;

  if (sunLight.position.distanceToSquared(lastShadowSunPos) > 0.7) {
    lastShadowSunPos.copy(sunLight.position);
    renderer.shadowMap.needsUpdate = true;
  }

  const worldAudioState = activeWorld.update(elapsed, dt, env) || {};
  const heroTarget = activeWorld.cameraPresets.hero.target;
  rainSystem.update(dt, camera, heroTarget, env.rainIntensity);
  snowSystem.update(elapsed, dt, camera, heroTarget, env.snowIntensity);

  composer.render();
  return worldAudioState;
}

animate();
