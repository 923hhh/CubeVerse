import * as THREE from 'three';
import {
  makeRoofTileTexture,
  makeShojiWindowTexture,
  makePlasterTexture,
  makeWoodSidingTexture,
  makeAwningTexture,
  makeStationSignTexture,
} from '../engine/pixelTextures.js';
import { VoxelBatch } from '../engine/voxelFlora.js';
import { createWetRoadReflector } from '../engine/wetReflector.js';

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);
const S = 0.28;

function addBox(parent, w, h, d, mat, x, y, z, cast = true, recv = true) {
  const mesh = new THREE.Mesh(UNIT_BOX, mat);
  mesh.scale.set(w, h, d);
  mesh.position.set(x, y, z);
  mesh.castShadow = cast;
  mesh.receiveShadow = recv;
  parent.add(mesh);
  return mesh;
}

/**
 * Scene 3: 田园电车 — Continuous Expansive Japanese Rural Valley Wallpaper!
 *  - ZERO square plinth walls, ZERO mid-air train clipping
 *  - 170x170 continuous flooded mirror rice valley fading naturally into misty horizon mountains
 *  - Continuous single-track railway & power lines running 120 units across the valley
 *  - Slow, meditative 2-car vintage Enoden local train gliding from horizon mist to horizon mist
 *  - Calm open mirror rice paddies on the left & upper-left for clean desktop icon placement!
 */
export function buildCountrysideWorld() {
  const root = new THREE.Group();
  root.name = 'CountrysideWorld';

  // Richer Japanese rural palette with stronger foreground/background separation
  const matGrass = new THREE.MeshStandardMaterial({ color: 0x3b5733, roughness: 0.94 });
  const matDike = new THREE.MeshStandardMaterial({ color: 0x567342, roughness: 0.92 });
  const matGravel = new THREE.MeshStandardMaterial({ color: 0x595459, roughness: 0.95 });
  const matRoad = new THREE.MeshStandardMaterial({ color: 0x32313b, roughness: 0.86 });
  const matRail = new THREE.MeshStandardMaterial({ color: 0xbab4ab, roughness: 0.46, metalness: 0.52 });
  const matSleeper = new THREE.MeshStandardMaterial({ color: 0x453329, roughness: 0.9 });
  const matRoof = new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(5, 3), roughness: 0.72 });
  const matPlaster = new THREE.MeshStandardMaterial({ map: makePlasterTexture('#efe4d5', 2, 2), roughness: 0.86 });
  const matWood = new THREE.MeshStandardMaterial({ map: makeWoodSidingTexture(3, 2), roughness: 0.85 });
  const matTrim = new THREE.MeshStandardMaterial({ color: 0x261d1a, roughness: 0.86 });
  const matPole = new THREE.MeshStandardMaterial({ color: 0x5e5b66, roughness: 0.84 });
  const matYellow = new THREE.MeshStandardMaterial({ color: 0xf0c646, roughness: 0.44 });
  const matBlack = new THREE.MeshStandardMaterial({ color: 0x1e1c24, roughness: 0.68 });
  const matWhite = new THREE.MeshStandardMaterial({ color: 0xf2ebe0, roughness: 0.45 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xd1382e, roughness: 0.46 });
  const matAwning = new THREE.MeshStandardMaterial({ map: makeAwningTexture(4, 1), roughness: 0.5 });

  const shojiTex = makeShojiWindowTexture(6, 3, 'amber');
  const matWarmWin = new THREE.MeshStandardMaterial({
    map: shojiTex,
    emissive: 0xd99b4a,
    emissiveMap: shojiTex,
    emissiveIntensity: 0.55,
    roughness: 0.56,
  });

  // ==========================================================================
  // 1. CONTINUOUS 170x170 FLOODED MIRROR RICE VALLEY + 360° DISTANT MOUNTAINS
  // ==========================================================================
  addBox(root, 180, 0.4, 180, new THREE.MeshStandardMaterial({ color: 0x2d4234, roughness: 0.96 }), 0, -0.5, 0, false, false);

  const paddyWater = createWetRoadReflector({
    width: 170,
    height: 170,
    textureSize: 512,
    baseColor: 0x4b708c,
    reflectivity: 0.8,
    puddleScale: 0.12,
    mode: 'pond',
  });
  paddyWater.position.set(0.0, 0.0, 0.0);
  root.add(paddyWater);

  // Continuous village grassy embankment behind the tracks (z = -38..-1.2)
  addBox(root, 130, 0.65, 36.0, matGrass, 0, 0.25, -19.2, false, true);

  // Instanced Continuous Earthen Paddy Dikes (Aze) stretching across the entire valley floor!
  const dikeSpecs = [];
  for (let z = 5.4; z <= 32.0; z += 5.4) dikeSpecs.push([0, 0.09, z, 96, 0.22, 0.52]);
  for (let x = -28; x <= 32; x += 8.5) {
    if (Math.abs(x - 3.6) < 2.5) continue;
    dikeSpecs.push([x, 0.09, 17.0, 0.52, 0.22, 32.0]);
  }
  const dikeInst = new THREE.InstancedMesh(UNIT_BOX, matDike, dikeSpecs.length);
  const dummy = new THREE.Object3D();
  dikeSpecs.forEach(([x, y, z, w, h, d], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    dikeInst.setMatrixAt(i, dummy.matrix);
  });
  dikeInst.instanceMatrix.needsUpdate = true;
  root.add(dikeInst);

  // Instanced Emerald Rice Shoots across the visible & mid-distance flooded paddies!
  const roadX = 3.6;
  const riceCoords = [];
  for (let rx = -18.5; rx <= 18.5; rx += 1.05) {
    if (Math.abs(rx - roadX) < 1.8) continue;
    for (let rz = 1.9; rz <= 18.0; rz += 1.05) {
      if (Math.abs((rz % 5.4) - 0.0) < 0.45) continue;
      riceCoords.push([rx, rz]);
    }
  }
  const riceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.88 });
  const riceInst = new THREE.InstancedMesh(UNIT_BOX, riceMat, riceCoords.length);
  const cTmp = new THREE.Color();
  // Neutral luminance variation so riceMat.color cleanly tints Spring/Summer/Golden-Autumn/Winter!
  const ricePal = [0xd6ded0, 0xe8eee0, 0xc5cfbe, 0xf2f5eb];
  riceCoords.forEach(([rx, rz], i) => {
    dummy.position.set(rx + ((i % 3) - 1) * 0.06, 0.14, rz);
    dummy.scale.set(0.11, 0.26 + (i % 3) * 0.04, 0.11);
    dummy.rotation.set(0, (i % 4) * 0.4, 0);
    dummy.updateMatrix();
    riceInst.setMatrixAt(i, dummy.matrix);
    cTmp.setHex(ricePal[i % ricePal.length]);
    riceInst.setColorAt(i, cTmp);
  });
  riceInst.instanceMatrix.needsUpdate = true;
  if (riceInst.instanceColor) riceInst.instanceColor.needsUpdate = true;
  root.add(riceInst);

  // Hero Uniform-Voxel Trees framing the Kominka, station & hillside (transform vividly across all 4 seasons!)
  const vb = new VoxelBatch(S);
  vb.addVoxelTree(-36, 2, -16, 'pine', 1.15, 14);
  vb.addVoxelTree(-28, 2, -22, 'summer', 1.12, 13);
  vb.addVoxelTree(-22, 2, -11, 'ginkgo', 0.92, 15);
  vb.addVoxelTree(-26, 2, -14, 'summer', 1.05, 11);
  vb.addVoxelTree(-18, 2, -16, 'summer', 1.12, 1);
  vb.addVoxelTree(-10, 2, -24, 'pine', 1.22, 2);
  vb.addVoxelTree(2, 2, -28, 'pine', 1.18, 16);
  vb.addVoxelTree(10, 2, -21, 'summer', 1.1, 3);
  vb.addVoxelTree(24, 2, -16, 'summer', 1.12, 4);
  vb.addVoxelTree(26, 2, -9, 'ginkgo', 0.96, 5);
  vb.addVoxelTree(38, 2, -22, 'summer', 1.1, 12);
  const floraMesh = vb.buildMesh({ roughness: 0.88, metalness: 0.02 });
  root.add(floraMesh);

  // ==========================================================================
  // 2. CONTINUOUS SINGLE-TRACK RAILWAY, VILLAGE ROAD & FUMIKIRI CROSSING
  // ==========================================================================
  addBox(root, 120, 0.34, 2.1, matGravel, 0, 0.24, 0.0, false, true);
  addBox(root, 120, 0.07, 0.07, matRail, 0, 0.45, -0.46, false, true);
  addBox(root, 120, 0.07, 0.07, matRail, 0, 0.45, 0.46, false, true);

  const tieCount = 96;
  const tiesInst = new THREE.InstancedMesh(UNIT_BOX, matSleeper, tieCount);
  for (let i = 0; i < tieCount; i++) {
    dummy.position.set(-34 + i * 0.72, 0.42, 0);
    dummy.scale.set(0.15, 0.05, 1.4);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    tiesInst.setMatrixAt(i, dummy.matrix);
  }
  tiesInst.instanceMatrix.needsUpdate = true;
  root.add(tiesInst);

  // Continuous village tarmac lane extending far across the paddies & behind the village!
  addBox(root, 2.3, 0.34, 80.0, matRoad, roadX, 0.24, 4.0, false, true);
  // Crisp white painted country road edge lines & low wooden bridge curbs across the paddy lane
  const matRoadLine = new THREE.MeshStandardMaterial({ color: 0xc9c4b8, roughness: 0.78 });
  addBox(root, 0.08, 0.02, 24.0, matRoadLine, roadX - 0.98, 0.42, 11.5, false, true);
  addBox(root, 0.08, 0.02, 24.0, matRoadLine, roadX + 0.98, 0.42, 11.5, false, true);
  for (let bz = 3.2; bz <= 12.2; bz += 3.0) {
    for (const side of [-1, 1]) {
      addBox(root, 0.09, 0.56, 0.09, matWhite, roadX + side * 1.18, 0.56, bz);
      addBox(root, 0.1, 0.1, 0.1, matRed, roadX + side * 1.18, 0.8, bz, false, false);
    }
  }

  // Fumikiri Crossing Gates & Flashing Red Warning Lamps
  const matRedOff = new THREE.MeshStandardMaterial({ color: 0x4d1818, roughness: 0.4 });
  const matRedOn = new THREE.MeshBasicMaterial({ color: 0xff3b3b, toneMapped: false });
  const crossingLamps = [];
  const crossingArms = [];

  function addCrossingPost(px, pz, armDir) {
    const post = new THREE.Group();
    post.position.set(px, 0.41, pz);
    root.add(post);
    for (let s = 0; s < 6; s++) addBox(post, 0.11, 0.38, 0.11, s % 2 === 0 ? matYellow : matBlack, 0, 0.19 + s * 0.38, 0);
    const xb1 = new THREE.Mesh(UNIT_BOX, matYellow);
    xb1.scale.set(0.8, 0.09, 0.05);
    xb1.position.set(0, 2.3, 0.09);
    xb1.rotation.z = 0.6;
    const xb2 = new THREE.Mesh(UNIT_BOX, matYellow);
    xb2.scale.set(0.8, 0.09, 0.05);
    xb2.position.set(0, 2.3, 0.09);
    xb2.rotation.z = -0.6;
    post.add(xb1, xb2);

    const lampL = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), matRedOn);
    lampL.position.set(-0.2, 1.82, 0.1);
    const lampR = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), matRedOff);
    lampR.position.set(0.2, 1.82, 0.1);
    post.add(lampL, lampR);
    crossingLamps.push({ lampL, lampR });

    const pivot = new THREE.Group();
    pivot.position.set(0, 0.85, 0);
    for (let b = 0; b < 6; b++) {
      addBox(pivot, 0.36, 0.065, 0.065, b % 2 === 0 ? matYellow : matBlack, armDir * (0.22 + b * 0.36), 0, 0, false, false);
    }
    post.add(pivot);
    crossingArms.push({ pivot, armDir });
  }
  addCrossingPost(roadX - 1.3, 1.32, 1);
  addCrossingPost(roadX + 1.3, -1.32, -1);

  // ==========================================================================
  // 3. UNMANNED STATION, KOMINKA FARMHOUSE & CONTINUOUS UTILITY POLE CORRIDOR
  // ==========================================================================
  const st = new THREE.Group();
  st.position.set(-2.4, 0.4, -1.95);
  root.add(st);
  addBox(st, 5.2, 0.36, 1.5, matGravel, 0, 0.18, 0);
  addBox(st, 5.2, 0.04, 0.1, matYellow, 0, 0.37, 0.62, false, true);
  addBox(st, 2.8, 1.65, 0.1, matWood, -0.4, 1.18, -0.58);
  addBox(st, 0.1, 1.65, 0.96, matWood, -1.75, 1.18, -0.14);
  addBox(st, 0.1, 1.65, 0.96, matWood, 0.95, 1.18, -0.14);
  const stRoof = new THREE.Mesh(UNIT_BOX, matAwning);
  stRoof.scale.set(3.2, 0.1, 1.48);
  stRoof.position.set(-0.4, 2.06, -0.06);
  stRoof.rotation.x = -0.14;
  st.add(stRoof);
  addBox(st, 1.8, 0.2, 0.38, matWood, -0.4, 0.56, -0.3);
  const stLamp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), new THREE.MeshBasicMaterial({ color: 0xdec281 }));
  stLamp.position.set(-0.4, 1.82, 0.12);
  st.add(stLamp);
  // Timetable noticeboard inside shelter
  addBox(st, 0.76, 0.52, 0.04, new THREE.MeshStandardMaterial({ color: 0x2f5e46, roughness: 0.75 }), -0.4, 1.28, -0.5, false, false);
  // Authentic Japanese green-band Station Nameboard (shifted slightly left so Fumikiri X-sign never overlaps it!)
  const stationSignMat = new THREE.MeshStandardMaterial({ map: makeStationSignTexture(), roughness: 0.55 });
  addBox(st, 0.07, 1.25, 0.07, matPole, 1.22, 0.96, -0.18);
  addBox(st, 1.22, 0.56, 0.07, stationSignMat, 1.22, 1.42, -0.18, false, false);

  // Commuter vintage bicycle parked clearly visible in open space beside the left edge of the station!
  const stBike = new THREE.Group();
  stBike.position.set(-5.15, 0.56, -1.78);
  stBike.rotation.y = 0.26;
  const wheelGeo = new THREE.TorusGeometry(0.22, 0.03, 6, 12);
  const bWheelMat = new THREE.MeshStandardMaterial({ color: 0x1e222b, roughness: 0.65 });
  const bFrameMat = new THREE.MeshStandardMaterial({ color: 0x5c82a3, roughness: 0.45, metalness: 0.45 });
  const bw1 = new THREE.Mesh(wheelGeo, bWheelMat);
  bw1.position.set(-0.38, 0.22, 0);
  const bw2 = new THREE.Mesh(wheelGeo, bWheelMat);
  bw2.position.set(0.38, 0.22, 0);
  stBike.add(bw1, bw2);
  addBox(stBike, 0.72, 0.04, 0.04, bFrameMat, 0, 0.34, 0);
  addBox(stBike, 0.04, 0.4, 0.04, bFrameMat, 0.3, 0.42, 0);
  addBox(stBike, 0.04, 0.04, 0.34, bFrameMat, 0.3, 0.62, 0);
  root.add(stBike);

  const farm = new THREE.Group();
  farm.position.set(-0.6, 0.52, -5.6);
  root.add(farm);
  addBox(farm, 5.6, 2.2, 3.8, matPlaster, 0, 1.1, 0);
  addBox(farm, 5.7, 0.64, 3.9, matWood, 0, 0.32, 0);
  addBox(farm, 4.0, 1.38, 0.1, matWarmWin, 0, 1.14, 1.92, false, false);
  addBox(farm, 0.1, 1.28, 1.8, matWarmWin, 2.82, 1.14, 0.15, false, false);
  const r1 = new THREE.Mesh(UNIT_BOX, matRoof);
  r1.scale.set(6.6, 0.15, 3.1);
  r1.position.set(0, 3.02, 1.08);
  r1.rotation.x = 0.5;
  r1.castShadow = true;
  farm.add(r1);
  const r2 = new THREE.Mesh(UNIT_BOX, matRoof);
  r2.scale.set(6.6, 0.15, 3.1);
  r2.position.set(0, 3.02, -1.08);
  r2.rotation.x = -0.5;
  r2.castShadow = true;
  farm.add(r2);
  addBox(farm, 6.75, 0.2, 0.26, matTrim, 0, 3.84, 0);
  // Small metal hearth stovepipe chimney on farmhouse roof (emits gentle rising smoke wisps!)
  addBox(farm, 0.22, 0.92, 0.22, matBlack, -1.65, 3.85, -0.65);
  addBox(farm, 0.34, 0.08, 0.34, matBlack, -1.65, 4.35, -0.65);

  // Roadside Stone Jizo Statue (地藏菩萨) with red bib beneath the golden ginkgo tree
  const jizo = new THREE.Group();
  jizo.position.set(5.45, 0.52, -2.05);
  jizo.rotation.y = -0.35;
  const matJizoStone = new THREE.MeshStandardMaterial({ color: 0x79808a, roughness: 0.92 });
  addBox(jizo, 0.62, 0.26, 0.62, matJizoStone, 0, 0.13, 0);
  addBox(jizo, 0.32, 0.48, 0.28, matJizoStone, 0, 0.48, 0);
  const jizoHead = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 8), matJizoStone);
  jizoHead.position.set(0, 0.84, 0);
  jizo.add(jizoHead);
  addBox(jizo, 0.26, 0.22, 0.06, matRed, 0, 0.56, 0.15, false, false); // red yodarekake bib
  addBox(jizo, 0.28, 0.1, 0.28, matRed, 0, 0.95, 0, false, false); // tiny knit cap
  root.add(jizo);

  // Soft Rising Hearth Smoke Wisps above farmhouse chimney (10 instanced voxel puffs!)
  const smokeCount = 10;
  const smokeMat = new THREE.MeshBasicMaterial({ color: 0xd9d4cc, transparent: true, opacity: 0.22, depthWrite: false });
  const smokeInst = new THREE.InstancedMesh(UNIT_BOX, smokeMat, smokeCount);
  root.add(smokeInst);

  // ==========================================================================
  // 3B. ANIMATED RURAL ANIMALS (Shiba Inu, Paddy Herons, Wire Birds) & SEASONAL EGGS
  // ==========================================================================
  // Friendly Shiba Inu (柴犬) sitting in the open yard in front of the Kominka — clear of the postbox & watching the train!
  const shiba = new THREE.Group();
  shiba.position.set(0.05, 0.54, -2.85);
  shiba.rotation.y = 0.22;
  const matShibaTan = new THREE.MeshStandardMaterial({ color: 0xd18a43, roughness: 0.82 });
  const matShibaCream = new THREE.MeshStandardMaterial({ color: 0xf2e4cc, roughness: 0.85 });
  addBox(shiba, 0.3, 0.36, 0.38, matShibaTan, 0, 0.24, 0);
  addBox(shiba, 0.22, 0.26, 0.14, matShibaCream, 0, 0.2, 0.16, false, false); // cream chest
  addBox(shiba, 0.08, 0.22, 0.08, matShibaCream, -0.09, 0.11, 0.12, false, false); // front paws
  addBox(shiba, 0.08, 0.22, 0.08, matShibaCream, 0.09, 0.11, 0.12, false, false);
  addBox(shiba, 0.32, 0.06, 0.3, matRed, 0, 0.42, 0.04, false, false); // red collar
  const shibaHead = new THREE.Group();
  shibaHead.position.set(0, 0.52, 0.08);
  addBox(shibaHead, 0.28, 0.24, 0.26, matShibaTan, 0, 0, 0, false, false);
  addBox(shibaHead, 0.16, 0.11, 0.14, matShibaCream, 0, -0.04, 0.14, false, false); // snout
  addBox(shibaHead, 0.06, 0.05, 0.05, matBlack, 0, -0.02, 0.21, false, false); // nose
  addBox(shibaHead, 0.07, 0.11, 0.05, matShibaTan, -0.09, 0.15, 0, false, false); // ear L
  addBox(shibaHead, 0.07, 0.11, 0.05, matShibaTan, 0.09, 0.15, 0, false, false); // ear R
  shiba.add(shibaHead);
  const shibaTail = new THREE.Group();
  shibaTail.position.set(0, 0.28, -0.2);
  addBox(shibaTail, 0.09, 0.22, 0.12, matShibaTan, 0, 0.1, -0.04, false, false);
  addBox(shibaTail, 0.09, 0.1, 0.1, matShibaCream, 0, 0.2, 0.02, false, false); // curled tail tip
  shiba.add(shibaTail);
  root.add(shiba);

  // Two Graceful White Paddy Herons (稻田白鹭) wading clearly in open mirror paddy water (clear of dikes!)
  const matHeronW = new THREE.MeshStandardMaterial({ color: 0xedeae4, roughness: 0.72 });
  const matHeronB = new THREE.MeshStandardMaterial({ color: 0xd9a13b, roughness: 0.55 });
  const paddyHerons = [];
  for (const [hx, hz, rotY, phase] of [[-3.7, 3.85, 0.8, 0.2], [-2.1, 7.65, -0.55, 3.4]]) {
    const hGrp = new THREE.Group();
    hGrp.position.set(hx, 0.02, hz);
    hGrp.rotation.y = rotY;
    addBox(hGrp, 0.04, 0.44, 0.04, matBlack, -0.05, 0.22, 0, false, false);
    addBox(hGrp, 0.04, 0.44, 0.04, matBlack, 0.05, 0.22, 0, false, false);
    const hBody = new THREE.Group();
    hBody.position.set(0, 0.48, 0);
    addBox(hBody, 0.19, 0.17, 0.4, matHeronW, 0, 0, 0, false, false);
    const hNeck = new THREE.Group();
    hNeck.position.set(0, 0.06, 0.17);
    addBox(hNeck, 0.07, 0.32, 0.07, matHeronW, 0, 0.16, 0.02, false, false);
    addBox(hNeck, 0.1, 0.1, 0.15, matHeronW, 0, 0.34, 0.07, false, false);
    addBox(hNeck, 0.04, 0.04, 0.18, matHeronB, 0, 0.33, 0.2, false, false);
    hBody.add(hNeck);
    hGrp.add(hBody);
    root.add(hGrp);
    paddyHerons.push({ body: hBody, neck: hNeck, phase });
  }

  // Three tiny Swallows/Sparrows perched peacefully on the overhead power line between x=-5.6 and x=+6.8!
  const wireBirds = [];
  const matSwallow = new THREE.MeshStandardMaterial({ color: 0x262d3d, roughness: 0.78 });
  for (const [tWire, phase] of [[0.28, 0.5], [0.48, 2.1], [0.68, 4.2]]) {
    const bx = THREE.MathUtils.lerp(-5.6, 6.8, tWire);
    const by = 6.2 - Math.sin(tWire * Math.PI) * 0.48;
    const bird = new THREE.Group();
    bird.position.set(bx, by + 0.04, -2.32);
    bird.rotation.y = phase > 3 ? -0.35 : 0.3;
    addBox(bird, 0.12, 0.1, 0.16, matSwallow, 0, 0.06, 0, false, false);
    addBox(bird, 0.09, 0.08, 0.08, matSwallow, 0, 0.12, 0.08, false, false);
    addBox(bird, 0.06, 0.04, 0.13, matSwallow, 0, 0.05, -0.12, false, false);
    root.add(bird);
    wireBirds.push({ mesh: bird, baseY: by + 0.04, baseRot: bird.rotation.y, phase });
  }

  // Seasonal Easter Egg (Summer): Station shelter Furin wind chime
  const summerEgg = new THREE.Group();
  const stFurin = new THREE.Group();
  stFurin.position.set(-1.35, 2.28, -1.25);
  addBox(stFurin, 0.02, 0.14, 0.02, matWhite, 0, -0.07, 0, false, false);
  const fBell = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x8cd4e6, transparent: true, opacity: 0.85, roughness: 0.2 })
  );
  fBell.position.y = -0.2;
  stFurin.add(fBell);
  addBox(stFurin, 0.07, 0.3, 0.02, matRed, 0, -0.44, 0, false, false);
  summerEgg.add(stFurin);
  root.add(summerEgg);

  // Seasonal Easter Egg (Winter): Crisp snow blankets on Kominka roof, shed, station & postbox + Snowman!
  const winterEgg = new THREE.Group();
  const matSnow = new THREE.MeshStandardMaterial({ color: 0xe4eef7, roughness: 0.86 });
  // Kominka Farmhouse pitched roof snow blankets
  const fSnow1 = new THREE.Mesh(UNIT_BOX, matSnow);
  fSnow1.scale.set(6.55, 0.1, 3.05);
  fSnow1.position.set(-0.6, 0.52 + 3.14, -5.6 + 1.12);
  fSnow1.rotation.x = 0.5;
  fSnow1.receiveShadow = true;
  winterEgg.add(fSnow1);
  const fSnow2 = new THREE.Mesh(UNIT_BOX, matSnow);
  fSnow2.scale.set(6.55, 0.1, 3.05);
  fSnow2.position.set(-0.6, 0.52 + 3.14, -5.6 - 1.12);
  fSnow2.rotation.x = -0.5;
  fSnow2.receiveShadow = true;
  winterEgg.add(fSnow2);
  // Station shelter pitched roof snow blanket & red postbox cap
  const stSnow = new THREE.Mesh(UNIT_BOX, matSnow);
  stSnow.scale.set(3.18, 0.08, 1.46);
  stSnow.position.set(-2.8, 0.4 + 2.15, -2.01);
  stSnow.rotation.x = -0.14;
  winterEgg.add(stSnow);
  addBox(winterEgg, 0.4, 0.06, 0.36, matSnow, roadX - 1.5, 1.43, -1.95, false, true); // postbox snow cap
  const cSnowman = new THREE.Group();
  cSnowman.position.set(6.35, 0.52, -2.25);
  cSnowman.rotation.y = -0.4;
  addBox(cSnowman, 0.42, 0.36, 0.42, matSnow, 0, 0.18, 0);
  addBox(cSnowman, 0.3, 0.28, 0.3, matSnow, 0, 0.5, 0);
  addBox(cSnowman, 0.34, 0.07, 0.34, matRed, 0, 0.36, 0);
  addBox(cSnowman, 0.05, 0.05, 0.12, new THREE.MeshStandardMaterial({ color: 0xe07b34 }), 0, 0.49, 0.18);
  winterEgg.add(cSnowman);
  root.add(winterEgg);

  // Delicate Seasonal Drifting Petals / Autumn Leaves / Snow Flurries across the entire valley
  const driftCount = 30;
  const driftMat = new THREE.MeshBasicMaterial({ color: 0xf2adc6 });
  const driftInst = new THREE.InstancedMesh(UNIT_BOX, driftMat, driftCount);
  const drifts = [];
  for (let i = 0; i < driftCount; i++) {
    drifts.push({
      x: -14 + Math.random() * 28,
      y: 0.6 + Math.random() * 7.8,
      z: -10 + Math.random() * 22,
      vy: 0.2 + Math.random() * 0.18,
      ph: Math.random() * Math.PI * 2,
    });
  }
  root.add(driftInst);

  // Twilight & Night Fireflies drifting gently above the flooded mirror rice paddies!
  const ffCount = 16;
  const ffMat = new THREE.MeshBasicMaterial({ color: 0xdce876, transparent: true, opacity: 0.0 });
  const ffInst = new THREE.InstancedMesh(UNIT_BOX, ffMat, ffCount);
  const fireflies = [];
  for (let i = 0; i < ffCount; i++) {
    fireflies.push({
      bx: -8.5 + (i % 5) * 4.0 + (Math.random() - 0.5) * 1.5,
      by: 0.55 + (i % 3) * 0.42 + Math.random() * 0.35,
      bz: 2.2 + Math.floor(i / 5) * 3.4 + (Math.random() - 0.5) * 1.2,
      sp: 0.42 + Math.random() * 0.38,
      ph: Math.random() * Math.PI * 2,
    });
  }
  root.add(ffInst);

  // Rustic timber garden fence along the hillside beside the station (clean open framing!)
  for (let fx = -10.5; fx <= -4.5; fx += 1.2) {
    addBox(root, 0.09, 0.62, 0.09, matWood, fx, 0.86, -3.55);
  }
  addBox(root, 6.2, 0.08, 0.06, matWood, -7.5, 1.02, -3.55);
  addBox(root, 6.2, 0.08, 0.06, matWood, -7.5, 0.72, -3.55);

  // Subtle distant village farmhouse silhouette further right along the foothills
  addBox(root, 4.4, 1.9, 3.2, matPlaster, 14.2, 1.45, -8.8);
  addBox(root, 5.2, 0.9, 3.8, matRoof, 14.2, 2.8, -8.8);

  // Red Postbox
  addBox(root, 0.1, 0.56, 0.1, matBlack, roadX - 1.5, 0.72, -1.95);
  addBox(root, 0.38, 0.48, 0.34, matRed, roadX - 1.5, 1.16, -1.95);

  // Continuous Wooden Utility Poles & Sagging Power Lines — cleanly clear of station shelter roof & Fumikiri post!
  const poles = [-26, -18, -11.5, -5.6, 6.8, 14.5, 22, 30];
  const wireMat = new THREE.LineBasicMaterial({ color: 0x26212c });
  for (let p = 0; p < poles.length; p++) {
    const px = poles[p];
    addBox(root, 0.14, 6.4, 0.14, matPole, px, 3.6, -2.32);
    addBox(root, 1.05, 0.06, 0.06, matTrim, px, 6.2, -2.32);
    if (p < poles.length - 1) {
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const t = i / 10;
        pts.push(new THREE.Vector3(THREE.MathUtils.lerp(px, poles[p + 1], t), 6.2 - Math.sin(t * Math.PI) * 0.48, -2.32));
      }
      root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
    }
  }

  // ==========================================================================
  // 4. SLOW, CALM 2-CAR ENODEN LOCAL TRAIN (Glides seamlessly into horizon mist!)
  // ==========================================================================
  const train = new THREE.Group();
  const matTrainGreen = new THREE.MeshStandardMaterial({ color: 0x2b6147, roughness: 0.48 });
  const matTrainCream = new THREE.MeshStandardMaterial({ color: 0xede4ce, roughness: 0.5 });
  const matTrainWin = new THREE.MeshBasicMaterial({ color: 0xdcc082 });
  const matHeadLight = new THREE.MeshBasicMaterial({ color: 0xebdfb8 });
  const matTailLight = new THREE.MeshBasicMaterial({ color: 0xd94338 });
  const matRoofAc = new THREE.MeshStandardMaterial({ color: 0x9aa2ad, roughness: 0.65 });

  function makeCar(ox, isFront) {
    const car = new THREE.Group();
    car.position.x = ox;
    addBox(car, 4.8, 0.64, 1.4, matTrainGreen, 0, 0.58, 0, false, true);
    addBox(car, 4.8, 0.68, 1.38, matTrainCream, 0, 1.24, 0, false, true);
    addBox(car, 4.9, 0.14, 1.44, matPole, 0, 1.65, 0, false, true);
    addBox(car, 4.2, 0.24, 1.12, matBlack, 0, 0.18, 0, false, false);
    // Roof AC boxes & brass trim stripe
    addBox(car, 1.15, 0.18, 0.86, matRoofAc, -0.75, 1.8, 0, false, false);
    addBox(car, 4.82, 0.06, 1.42, matYellow, 0, 0.9, 0, false, false);
    if (isFront) {
      addBox(car, 0.08, 0.5, 1.12, matTrainWin, 2.41, 1.22, 0, false, false);
      addBox(car, 0.09, 0.16, 0.54, matBlack, 2.42, 1.54, 0, false, false); // destination headsign
      addBox(car, 0.09, 0.18, 0.2, matHeadLight, 2.43, 0.76, 0, false, false);
      addBox(car, 0.58, 0.05, 0.8, matBlack, 1.0, 2.18, 0, false, false);
      addBox(car, 0.05, 0.48, 0.05, matBlack, 1.0, 1.94, -0.22, false, false);
      addBox(car, 0.05, 0.48, 0.05, matBlack, 1.0, 1.94, 0.22, false, false);
    } else {
      addBox(car, 0.08, 0.5, 1.12, matTrainWin, -2.41, 1.22, 0, false, false);
      addBox(car, 0.09, 0.12, 0.14, matTailLight, -2.43, 0.72, -0.42, false, false);
      addBox(car, 0.09, 0.12, 0.14, matTailLight, -2.43, 0.72, 0.42, false, false);
    }
    for (let w = -2; w <= 2; w++) addBox(car, 0.7, 0.48, 1.42, matTrainWin, w * 0.88, 1.22, 0, false, false);
    return car;
  }
  train.add(makeCar(2.6, true));
  train.add(makeCar(-2.6, false));
  addBox(train, 0.48, 1.1, 1.05, matBlack, 0, 0.98, 0, false, false);
  train.position.set(-20, 0.42, 0.0);
  root.add(train);

  // 3 Gentle Atmospheric Practical Lights (zero whiteout glare on farmhouse windows!)
  const lights = [];
  const addPoint = (col, int, dist, x, y, z) => {
    const l = new THREE.PointLight(col, int, dist, 1.7);
    l.position.set(x, y, z);
    root.add(l);
    lights.push({ light: l, base: int });
  };
  addPoint(0xf0ab54, 4.4, 11.5, -0.6, 2.2, -3.1);
  addPoint(0xf0cc7d, 3.0, 8.0, -2.6, 2.2, -1.6);
  const trainLight = new THREE.PointLight(0xf0cf82, 3.2, 8.5, 1.7);
  trainLight.position.set(2.4, 1.3, 0);
  train.add(trainLight);

  const paddyDay = new THREE.Color(0x285078);
  const paddySunset = new THREE.Color(0x593646);
  const paddyNight = new THREE.Color(0x0b1526);

  return {
    root,
    reflectors: [paddyWater],
    cameraPresets: {
      // Tight, centered 16:9 Fixed Wallpaper framing: Kominka, Station, Fumikiri & Passing Enoden Train take center stage!
      hero: {
        label: '田园电车',
        pos: [14.8, 11.2, 16.0],
        target: [0.45, 1.65, -1.35],
        zoom: 1.20,
      },
    },
    rainBounds: { xMin: -16, xMax: 16, zMin: -12, zMax: 16, yMin: 0.2, yMax: 13 },
    update(time, dt, env) {
      const nf = env.nightFactor;
      const litMul = 0.2 + nf * 1.05;
      paddyWater.material.uniforms.uTime.value = time;
      paddyWater.material.uniforms.uRainRipple.value = Math.max(0.14, env.rainIntensity);
      paddyWater.material.uniforms.uWetness.value = THREE.MathUtils.lerp(0.86, 0.95, nf);
      paddyWater.material.uniforms.uFogColor.value.setHex(env.fog);
      paddyWater.material.uniforms.uFogDensity.value = env.fogD * 0.6;

      const c = paddyWater.material.uniforms.color.value;
      if (nf < 0.6) c.copy(paddyDay).lerp(paddySunset, nf / 0.6);
      else c.copy(paddySunset).lerp(paddyNight, (nf - 0.6) / 0.4);

      matWarmWin.emissiveIntensity = 0.08 + nf * 0.54;

      // Graceful 18-second valley crossing cycle so the Enoden train is prominently visible in the focused frame!
      const phase = ((time + 5.0) % 18.0) / 18.0;
      const tx = THREE.MathUtils.lerp(-24, 24, phase);
      train.position.x = tx;

      const warningActive = Math.abs(tx - roadX) < 10.5;
      const targetAngle = warningActive ? 0 : 1.32;
      for (const arm of crossingArms) {
        arm.pivot.rotation.z += (arm.armDir * targetAngle - arm.pivot.rotation.z) * Math.min(1, dt * 3.8);
      }
      const blink = Math.floor(time * 2.8) % 2 === 0;
      for (const cl of crossingLamps) {
        cl.lampL.material = warningActive && blink ? matRedOn : matRedOff;
        cl.lampR.material = warningActive && !blink ? matRedOn : matRedOff;
      }

      trainLight.intensity = 0.6 + nf * 2.8;
      for (const l of lights) l.light.intensity = l.base * litMul;

      // Full 4-Season World Transformation (Village Trees, Grass Embankment, Dikes, Rice Ears, Water & Snow Roofs!)
      const season = env.season || 'summer';
      floraMesh.userData.applySeason(season);
      summerEgg.visible = season === 'summer';
      winterEgg.visible = season === 'winter';
      if (season === 'spring') {
        matGrass.color.setHex(0x528044);
        matDike.color.setHex(0x63914e);
        riceMat.color.setHex(0x93cf63); // fresh tender spring shoots
        paddyDay.setHex(0x30638f);
        driftInst.visible = true;
        driftMat.color.setHex(0xffb5cf); // pink sakura petals
      } else if (season === 'autumn') {
        matGrass.color.setHex(0x616336);
        matDike.color.setHex(0x78723e);
        riceMat.color.setHex(0xf0be42); // rich golden harvest rice ears!
        paddyDay.setHex(0x2a4d6e);
        driftInst.visible = true;
        driftMat.color.setHex(0xd95632); // fiery autumn leaves
      } else if (season === 'winter') {
        matGrass.color.setHex(0xd6e3f0); // snow-covered village hillside!
        matDike.color.setHex(0xdde8f2); // snow-blanketed paddy dikes!
        riceMat.color.setHex(0x7d725b); // quiet winter stubble
        paddyDay.setHex(0x456580); // frosty winter mirror water
        driftInst.visible = true;
        driftMat.color.setHex(0xe3edf7); // crisp winter snowflakes
      } else {
        matGrass.color.setHex(0x345c2d);
        matDike.color.setHex(0x47733a);
        riceMat.color.setHex(0x528f3d); // lush emerald summer rice
        paddyDay.setHex(0x1f5987);
        driftInst.visible = false; // clean serene summer air
      }

      if (summerEgg.visible) {
        stFurin.rotation.z = Math.sin(time * 2.5) * 0.15 + Math.sin(time * 5.0) * 0.04;
      }

      if (driftInst.visible) {
        for (let i = 0; i < driftCount; i++) {
          const d = drifts[i];
          d.y -= d.vy * dt;
          d.x += (0.28 + Math.sin(time * 0.9 + d.ph) * 0.18) * dt;
          if (d.y < 0.06 || d.x > 16) {
            d.y = 7.2 + Math.random() * 2.0;
            d.x = -14 + Math.random() * 28;
            d.z = -10 + Math.random() * 22;
          }
          dummy.position.set(d.x, d.y, d.z);
          dummy.rotation.set(time + d.ph, time * 0.7, d.ph);
          dummy.scale.set(0.1, 0.025, 0.08);
          dummy.updateMatrix();
          driftInst.setMatrixAt(i, dummy.matrix);
        }
        driftInst.instanceMatrix.needsUpdate = true;
      }

      // Friendly Shiba Inu watches the passing Enoden train & wags tail faster when train is near!
      const trainNear = Math.abs(tx - 0.05) < 11.0;
      const lookAngle = trainNear
        ? THREE.MathUtils.clamp(Math.atan2(tx - 0.05, 2.85) - 0.22, -0.75, 0.75)
        : Math.sin(time * 0.5) * 0.22;
      shibaHead.rotation.y += (lookAngle - shibaHead.rotation.y) * Math.min(1, dt * 4.5);
      shibaHead.rotation.z = trainNear ? 0.08 : 0;
      const wagSpeed = trainNear ? 12.0 : 4.2;
      shibaTail.rotation.z = Math.sin(time * wagSpeed) * (trainNear ? 0.34 : 0.18);

      // Wading Paddy Herons gentle pecking & surveying
      for (const h of paddyHerons) {
        const p = (time * 0.14 + h.phase) % 1.0;
        const dip = p > 0.74 && p < 0.88 ? Math.sin(((p - 0.74) / 0.14) * Math.PI) : 0;
        h.body.rotation.x = dip * 0.52;
        h.neck.rotation.x = dip * 0.62 + Math.sin(time * 1.1 + h.phase) * 0.05;
        h.neck.rotation.y = Math.sin(time * 0.5 + h.phase) * 0.24;
      }

      // Tiny power-line swallows occasional gentle hop & glance
      for (const wb of wireBirds) {
        const hp = (time * 0.25 + wb.phase) % 1.0;
        const hop = hp < 0.1 ? Math.sin((hp / 0.1) * Math.PI) : 0;
        wb.mesh.position.y = wb.baseY + hop * 0.1;
        wb.mesh.rotation.y = wb.baseRot + Math.sin(time * 1.2 + wb.phase) * 0.25;
      }

      // Gentle slow-rising kitchen chimney smoke wisps (slightly fuller in winter!)
      smokeMat.opacity = season === 'winter' ? 0.3 : 0.2;
      for (let i = 0; i < smokeCount; i++) {
        const p = (time * 0.24 + i / smokeCount) % 1.0;
        const sc = 0.14 + p * 0.32;
        const fadeScale = p < 0.15 ? p / 0.15 : 1.0 - Math.max(0, (p - 0.65) / 0.35);
        const sFinal = sc * Math.max(0.01, fadeScale);
        dummy.position.set(
          -2.25 + p * 1.45 + Math.sin(time * 1.1 + i) * 0.16,
          4.95 + p * 2.6,
          -6.25 - p * 0.45 + Math.cos(time * 0.9 + i) * 0.12
        );
        dummy.rotation.set(time * 0.25 + i, time * 0.2, 0);
        dummy.scale.set(sFinal, sFinal * 0.78, sFinal);
        dummy.updateMatrix();
        smokeInst.setMatrixAt(i, dummy.matrix);
      }
      smokeInst.instanceMatrix.needsUpdate = true;

      // Soft twilight & night paddy fireflies (brightest in summer, hidden in winter!)
      const ffBase = season === 'summer' ? 1.0 : season === 'winter' ? 0.0 : 0.78;
      const ffVis = Math.max(0, (nf - 0.35) / 0.65) * ffBase;
      ffInst.visible = ffVis > 0.02;
      if (ffInst.visible) {
        ffMat.opacity = ffVis * 0.82;
        for (let i = 0; i < ffCount; i++) {
          const ff = fireflies[i];
          const pulse = 0.45 + 0.55 * Math.sin(time * 2.5 + ff.ph);
          const sc = 0.06 * pulse;
          dummy.position.set(
            ff.bx + Math.sin(time * ff.sp + ff.ph) * 0.72,
            ff.by + Math.sin(time * ff.sp * 1.4 + ff.ph) * 0.28,
            ff.bz + Math.cos(time * ff.sp * 0.8 + ff.ph) * 0.65
          );
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(sc, sc, sc);
          dummy.updateMatrix();
          ffInst.setMatrixAt(i, dummy.matrix);
        }
        ffInst.instanceMatrix.needsUpdate = true;
      }

      // Report live train proximity & crossing warning state for synced soundscape!
      const trainPresence = Math.max(0, 1 - Math.abs(tx - 0.5) / 14.0);
      return { trainPresence, crossingActive: warningActive };
    },
  };
}
