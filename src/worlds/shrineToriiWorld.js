import * as THREE from 'three';
import {
  makeShojiWindowTexture,
  makeRoofTileTexture,
  makeStoneWallTexture,
  makePlasterTexture,
  makeWoodSidingTexture,
  makeToriiPlaqueTexture,
  makeLanternWindowTexture,
  makeEmaRackTexture,
  makeFlagstoneTexture,
  makeOmikujiTexture,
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
 * Scene 1: 鸟居神社 — Expansive Continuous Lakeside Voxel Sanctuary Wallpaper!
 *  - ZERO square plinth cutaway walls, ZERO floating slab edges
 *  - Continuous mirror lake stretching 160x160 seamlessly into distance fog & 360° voxel mountains
 *  - Organic stepped mossy shoreline peninsula merging into rolling cedar-forested hills
 *  - 16:9 Wallpaper composition: Shrine weighted gracefully center-right, leaving calm open lake
 *    and misty distant mountains on the left/top-left for desktop icons!
 */
export function buildShrineToriiWorld() {
  const root = new THREE.Group();
  root.name = 'ShrineToriiWorld';

  // Vibrant hero materials against darker lakeside backdrop for strong focal pop
  const matVermilion = new THREE.MeshStandardMaterial({ color: 0xc9362a, roughness: 0.52, metalness: 0.06 });
  const matBlackBase = new THREE.MeshStandardMaterial({ color: 0x1d222c, roughness: 0.72 });
  const matGold = new THREE.MeshStandardMaterial({ color: 0xd4aa4e, roughness: 0.46, metalness: 0.5 });
  const matStone = new THREE.MeshStandardMaterial({ map: makeStoneWallTexture(4, 2), roughness: 0.9 });
  const matMossStone = new THREE.MeshStandardMaterial({ map: makeStoneWallTexture(2, 2), color: 0x85948b, roughness: 0.92 });
  const matFlagstone = new THREE.MeshStandardMaterial({ map: makeFlagstoneTexture(2, 4), roughness: 0.65 });
  const matRoof = new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(5, 3), roughness: 0.72 });
  const matWoodDark = new THREE.MeshStandardMaterial({ map: makeWoodSidingTexture(3, 2), roughness: 0.85 });
  const matPlaster = new THREE.MeshStandardMaterial({ map: makePlasterTexture('#e3dcd0', 2, 2), roughness: 0.86 });
  const matTrim = new THREE.MeshStandardMaterial({ color: 0x261f1d, roughness: 0.86 });
  const matRope = new THREE.MeshStandardMaterial({ color: 0xc9a870, roughness: 0.9 });
  const matWhitePaper = new THREE.MeshStandardMaterial({ color: 0xf5f1e6, roughness: 0.8 });

  const toriiPlaqueMat = new THREE.MeshStandardMaterial({
    map: makeToriiPlaqueTexture(),
    emissive: 0xe6b85c,
    emissiveMap: makeToriiPlaqueTexture(),
    emissiveIntensity: 0.3,
    roughness: 0.4,
  });
  const lanternWinTex = makeLanternWindowTexture();
  const matLanternWin = new THREE.MeshStandardMaterial({
    map: lanternWinTex,
    emissive: new THREE.Color(0xde9e47),
    emissiveMap: lanternWinTex,
    emissiveIntensity: 0.68,
    roughness: 0.5,
  });
  const shrineShojiTex = makeShojiWindowTexture(8, 3, 'amber');
  const matShrineShoji = new THREE.MeshStandardMaterial({
    map: shrineShojiTex,
    emissive: new THREE.Color(0xd99b4a),
    emissiveMap: shrineShojiTex,
    emissiveIntensity: 0.58,
    roughness: 0.55,
  });
  const emaMat = new THREE.MeshStandardMaterial({ map: makeEmaRackTexture(), roughness: 0.8 });
  const omikujiMat = new THREE.MeshStandardMaterial({ map: makeOmikujiTexture(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.85 });
  const matBamboo = new THREE.MeshStandardMaterial({ color: 0x6f8c4a, roughness: 0.78 });
  const matWaterGlow = new THREE.MeshBasicMaterial({ color: 0x5ec2b8, transparent: true, opacity: 0.82 });

  // ==========================================================================
  // 1. CONTINUOUS EXPANSIVE MIRROR LAKE + 360° DISTANT MOUNTAINS & FORESTS
  // ==========================================================================
  // Subtle dark lakebed far beneath water + 160x160 fog-faded mirror lake surface!
  addBox(root, 180, 0.4, 180, new THREE.MeshStandardMaterial({ color: 0x162433, roughness: 0.95 }), 0, -0.8, 0, false, false);

  const lake = createWetRoadReflector({
    width: 170,
    height: 170,
    textureSize: 512,
    baseColor: 0x264866,
    reflectivity: 0.78,
    puddleScale: 0.14,
    mode: 'pond',
  });
  lake.position.set(0.0, 0.0, 0.0);
  root.add(lake);

  // ==========================================================================
  // 2. FLOATING WATER-TORII SANCTUARY ISLANDS, VOXEL TREES & CEDAR ISLETS
  // ==========================================================================
  const vb = new VoxelBatch(S);

  // Main Sanctuary Stone Island surrounded 360° by open mirror lake water!
  vb.box(-20, 0, -24, 22, 6, -6, 0x4b5361, 0.05);
  vb.box(-19, 6, -23, 21, 6, -7, 0x576368, 0.04, 'ground', 'mid');
  // Left mossy cove terrace expanded cleanly forward-left for an unobstructed Chozuya purification well!
  vb.box(-26, 0, -6, -10, 2, 8, 0x4b545e, 0.05);
  vb.box(-25, 2, -5, -11, 2, 7, 0x526452, 0.04, 'ground', 'top');
  // Right mossy terrace for Ema, Omikuji & Bridge shore
  vb.box(9, 0, -9, 24, 2, 7, 0x4b545e, 0.05);
  vb.box(10, 2, -8, 23, 2, 6, 0x526452, 0.04, 'ground', 'top');
  // Natural stepped mossy rock islet on front-right for Drum Bridge landing (extended right so tree clears the red arch!)
  vb.box(15, 0, 15, 30, 2, 24, 0x4b545e, 0.05);
  vb.box(16, 2, 16, 29, 2, 23, 0x4d634d, 0.04, 'ground', 'top');

  // Two small natural mossy islets in the rear-flanking open water for outer cedar spires
  vb.box(-33, 0, -21, -27, 2, -15, 0x4b545e, 0.05);
  vb.box(-32, 2, -20, -28, 2, -16, 0x4d634d, 0.04, 'ground', 'top');
  vb.box(27, 0, -19, 33, 2, -13, 0x4b545e, 0.05);
  vb.box(28, 2, -18, 32, 2, -14, 0x4d634d, 0.04, 'ground', 'top');

  // Scattered organic mossy lake rocks emerging naturally from open water (front & rear flanks)
  for (const [bx, bz] of [
    [-25, 11], [-21, 17], [-13, 22], [29, 14], [25, 4],
    [-29, -8], [28, -4], [-16, -29], [16, -29],
  ]) {
    vb.box(bx, 0, bz, bx + 2, 1, bz + 2, 0x626b78, 0.06);
    vb.set(bx + 1, 2, bz + 1, 0x4c664a, 0.05, 'ground', 'top');
  }

  // Hero Uniform-Voxel Trees — positioned to frame WITHOUT blocking Chozuya or Drum Bridge!
  vb.addVoxelTree(-16, 7, -14, 'maple', 1.12, 1);
  vb.addVoxelTree(16, 7, -14, 'maple', 1.15, 2);
  vb.addVoxelTree(-24, 3, -4, 'maple', 0.92, 3); // frames behind Chozuya cleanly
  vb.addVoxelTree(28, 3, 17, 'maple', 0.78, 4); // sits cleanly right of Drum Bridge so full red arch is 100% unobstructed!

  vb.addVoxelTree(-22, 7, -21, 'pine', 1.2, 5);
  vb.addVoxelTree(-10, 7, -23, 'pine', 1.25, 6);
  vb.addVoxelTree(11, 7, -23, 'pine', 1.22, 7);
  vb.addVoxelTree(22, 7, -21, 'pine', 1.15, 8);
  vb.addVoxelTree(-30, 3, -18, 'pine', 1.16, 9);
  vb.addVoxelTree(30, 3, -16, 'pine', 1.12, 10);

  const floraMesh = vb.buildMesh({ roughness: 0.88, metalness: 0.03 });
  root.add(floraMesh);

  // ==========================================================================
  // 3. STEPPING-STONE CAUSEWAY, STAIRS & VERMILION TORII GATES
  // ==========================================================================
  for (let i = 0; i < 8; i++) {
    const sz = (6.0 + i * 3.1) * S;
    addBox(root, 2.2, 0.14, 0.62, matFlagstone, (i % 2 === 0 ? 0.04 : -0.04), 0.04, sz, true, true);
  }
  const stairSteps = 8;
  for (let i = 0; i < stairSteps; i++) {
    const sy = 0.22 + i * 0.21;
    const sz = 1.25 - i * 0.4;
    addBox(root, 3.2, sy + 0.12, 0.45, matStone, 0.0, sy * 0.5, sz, true, true);
  }
  addBox(root, 0.32, 1.45, 3.6, matMossStone, -1.75, 0.72, -0.35);
  addBox(root, 0.32, 1.45, 3.6, matMossStone, 1.75, 0.72, -0.35);

  const shideList = [];
  function makeToriiGate(x, y, z, scale = 1.0, withShimenawa = false) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);

    const span = 1.85;
    const pillarH = 4.65;
    for (const side of [-1, 1]) {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.52, 10), matBlackBase);
      base.position.set(side * span, 0.26, 0);
      base.castShadow = true;
      g.add(base);

      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.23, pillarH, 10), matVermilion);
      pil.position.set(side * (span - 0.07), pillarH * 0.5 + 0.26, 0);
      pil.rotation.z = side * 0.03;
      pil.castShadow = true;
      g.add(pil);
    }

    addBox(g, span * 2 + 1.2, 0.26, 0.24, matVermilion, 0, 3.92, 0);
    addBox(g, 0.2, 0.38, 0.3, matBlackBase, -span + 0.1, 3.92, 0);
    addBox(g, 0.2, 0.38, 0.3, matBlackBase, span - 0.1, 3.92, 0);
    addBox(g, span * 2 + 1.55, 0.26, 0.34, matVermilion, 0, 4.82, 0);
    addBox(g, span * 2 + 1.45, 0.22, 0.46, matBlackBase, 0, 5.05, 0);

    for (const side of [-1, 1]) {
      const wr = new THREE.Mesh(UNIT_BOX, matVermilion);
      wr.scale.set(0.88, 0.24, 0.36);
      wr.position.set(side * (span + 0.94), 4.94, 0);
      wr.rotation.z = side * 0.26;
      g.add(wr);
      const wc = new THREE.Mesh(UNIT_BOX, matBlackBase);
      wc.scale.set(0.98, 0.2, 0.48);
      wc.position.set(side * (span + 0.98), 5.16, 0);
      wc.rotation.z = side * 0.28;
      g.add(wc);
    }

    addBox(g, 0.56, 0.8, 0.16, toriiPlaqueMat, 0, 4.38, 0.06);

    if (withShimenawa) {
      for (let i = 0; i < 11; i++) {
        const t = i / 10;
        const rx = THREE.MathUtils.lerp(-span + 0.22, span - 0.22, t);
        const sag = Math.sin(t * Math.PI);
        const seg = new THREE.Mesh(new THREE.SphereGeometry(0.08 + sag * 0.09, 8, 8), matRope);
        seg.scale.set(1.35, 0.85, 0.85);
        seg.position.set(rx, 3.72 - sag * 0.3, 0.14);
        g.add(seg);
      }
      for (const sx of [-1.05, -0.35, 0.35, 1.05]) {
        const shide = new THREE.Group();
        shide.position.set(sx, 3.44 - (Math.abs(sx) < 0.5 ? 0.1 : 0), 0.15);
        addBox(shide, 0.11, 0.16, 0.03, matWhitePaper, 0, 0, 0, false, false);
        addBox(shide, 0.11, 0.16, 0.03, matWhitePaper, 0.06, -0.12, 0, false, false);
        addBox(shide, 0.11, 0.16, 0.03, matWhitePaper, 0, -0.24, 0, false, false);
        g.add(shide);
        shideList.push(shide);
      }
    }
    root.add(g);
  }

  makeToriiGate(0.0, 0.0, 3.9, 1.04, true);
  makeToriiGate(0.0, 0.7, 0.25, 0.72, false);
  makeToriiGate(0.0, 1.48, -1.45, 0.72, false);

  // ==========================================================================
  // 4. STONE ETERNAL LANTERNS, MAIN HALL, CHOZUYA, EMA & DRUM BRIDGE
  // ==========================================================================
  function makeStoneToro(x, y, z, scale = 1.0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.scale.setScalar(scale);
    const b = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.22, 6), matMossStone);
    b.position.y = 0.11;
    g.add(b);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.88, 8), matMossStone);
    s.position.y = 0.66;
    g.add(s);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.2, 0.22, 6), matMossStone);
    m.position.y = 1.2;
    g.add(m);
    addBox(g, 0.42, 0.48, 0.42, matLanternWin, 0, 1.54, 0, false, false);
    const r = new THREE.Mesh(new THREE.ConeGeometry(0.56, 0.34, 6), matMossStone);
    r.position.y = 1.94;
    r.rotation.y = Math.PI / 6;
    g.add(r);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 8), matMossStone);
    f.position.y = 2.18;
    g.add(f);
    root.add(g);
  }

  addBox(root, 1.05, 0.36, 1.05, matMossStone, -2.75, 0.04, 4.35);
  makeStoneToro(-2.75, 0.22, 4.35, 0.96);
  addBox(root, 1.05, 0.36, 1.05, matMossStone, 2.75, 0.04, 4.35);
  makeStoneToro(2.75, 0.22, 4.35, 0.96);

  makeStoneToro(-2.3, 0.65, 1.15, 0.86);
  makeStoneToro(2.3, 0.65, 1.15, 0.86);
  makeStoneToro(-3.1, 1.82, -2.35, 0.92);
  makeStoneToro(3.1, 1.82, -2.35, 0.92);
  // Lone lakeside lantern anchoring the lower-left mirror reflection
  addBox(root, 1.2, 0.36, 1.2, matMossStone, -5.8, 0.04, 5.1);
  makeStoneToro(-5.8, 0.22, 5.1, 0.92);

  // Shrine Main Hall
  const shrine = new THREE.Group();
  shrine.position.set(0.0, 1.82, -5.2);
  root.add(shrine);

  addBox(shrine, 7.8, 0.46, 4.4, matWoodDark, 0, 0.23, 0);
  for (let i = 0; i < 3; i++) addBox(shrine, 2.3, 0.15, 0.32, matWoodDark, 0, 0.07 + i * 0.15, 2.65 - i * 0.28);
  addBox(shrine, 2.8, 0.08, 0.08, matVermilion, -2.4, 0.9, 2.15);
  addBox(shrine, 2.8, 0.08, 0.08, matVermilion, 2.4, 0.9, 2.15);
  for (const rx of [-3.8, -1.2, 1.2, 3.8]) {
    addBox(shrine, 0.1, 0.5, 0.1, matVermilion, rx, 0.7, 2.15);
    addBox(shrine, 0.12, 0.12, 0.12, matGold, rx, 1.0, 2.15);
  }
  addBox(shrine, 6.8, 2.85, 3.6, matPlaster, 0, 1.88, -0.25);
  for (const px of [-3.4, -1.7, 1.7, 3.4]) addBox(shrine, 0.18, 2.95, 0.18, matVermilion, px, 1.92, 1.58);
  addBox(shrine, 3.2, 1.95, 0.1, matShrineShoji, 0, 1.72, 1.56, false, false);
  addBox(shrine, 1.35, 1.5, 0.1, matShrineShoji, -2.55, 1.88, 1.56, false, false);
  addBox(shrine, 1.35, 1.5, 0.1, matShrineShoji, 2.55, 1.88, 1.56, false, false);
  addBox(shrine, 0.1, 1.5, 1.9, matShrineShoji, 3.42, 1.88, -0.25, false, false);
  addBox(shrine, 1.3, 0.48, 0.56, matWoodDark, 0, 0.72, 1.95);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 10), matGold);
  bell.position.set(0, 2.75, 1.92);
  shrine.add(bell);
  addBox(shrine, 0.14, 1.45, 0.14, matWhitePaper, 0, 1.95, 1.92);
  for (const lx of [-1.95, 1.95]) {
    addBox(shrine, 0.3, 0.38, 0.3, matLanternWin, lx, 2.8, 2.15, false, false);
    addBox(shrine, 0.38, 0.08, 0.38, matBlackBase, lx, 3.02, 2.15);
  }
  const rFront = new THREE.Mesh(UNIT_BOX, matRoof);
  rFront.scale.set(9.2, 0.18, 3.7);
  rFront.position.set(0, 4.15, 1.1);
  rFront.rotation.x = 0.5;
  rFront.castShadow = true;
  shrine.add(rFront);
  const rBack = new THREE.Mesh(UNIT_BOX, matRoof);
  rBack.scale.set(9.2, 0.18, 3.7);
  rBack.position.set(0, 4.15, -1.6);
  rBack.rotation.x = -0.5;
  rBack.castShadow = true;
  shrine.add(rBack);
  addBox(shrine, 6.8, 1.2, 1.6, matTrim, 0, 3.95, -0.25);
  addBox(shrine, 9.4, 0.28, 0.38, matBlackBase, 0, 5.1, -0.25);
  addBox(shrine, 9.5, 0.1, 0.42, matGold, 0, 5.22, -0.25);
  for (const side of [-1, 1]) {
    const cA = new THREE.Mesh(UNIT_BOX, matGold);
    cA.scale.set(0.12, 1.4, 0.14);
    cA.position.set(side * 3.4, 5.5, -0.25);
    cA.rotation.x = 0.46;
    shrine.add(cA);
    const cB = new THREE.Mesh(UNIT_BOX, matGold);
    cB.scale.set(0.12, 1.4, 0.14);
    cB.position.set(side * 3.4, 5.5, -0.25);
    cB.rotation.x = -0.46;
    shrine.add(cB);
  }
  for (let kx = -2.1; kx <= 2.1; kx += 1.05) {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.82, 8), matGold);
    log.rotation.x = Math.PI / 2;
    log.position.set(kx, 5.34, -0.25);
    shrine.add(log);
  }

  // Sculpted Kitsune Foxes (nudged clear of inner Torii pillars), open-view Chozuya with bamboo ladles, Omikuji & Ema
  for (const side of [-1, 1]) {
    const fox = new THREE.Group();
    fox.position.set(side < 0 ? -2.45 : 2.15, 1.82, -2.1);
    addBox(fox, 0.62, 0.36, 0.62, matMossStone, 0, 0.18, 0);
    addBox(fox, 0.3, 0.56, 0.36, matPlaster, 0, 0.64, 0);
    addBox(fox, 0.24, 0.24, 0.28, matPlaster, 0, 1.02, 0.05);
    addBox(fox, 0.12, 0.1, 0.18, matPlaster, 0, 0.99, 0.22); // snout
    addBox(fox, 0.07, 0.16, 0.07, matPlaster, -0.08, 1.2, 0.02); // left ear
    addBox(fox, 0.07, 0.16, 0.07, matPlaster, 0.08, 1.2, 0.02); // right ear
    addBox(fox, 0.16, 0.44, 0.16, matPlaster, 0, 0.68, -0.22); // curled upright tail
    addBox(fox, 0.28, 0.2, 0.07, matVermilion, 0, 0.78, 0.2); // red yodarekake bib
    root.add(fox);
  }

  // Chozuya purification well positioned cleanly in the open left lakeside cove (ZERO Torii/lantern occlusion!)
  const chozuya = new THREE.Group();
  chozuya.position.set(-5.6, 0.72, 1.15);
  root.add(chozuya);
  for (const [px, pz] of [[-0.95, -0.8], [0.95, -0.8], [-0.95, 0.8], [0.95, 0.8]]) addBox(chozuya, 0.14, 2.05, 0.14, matWoodDark, px, 1.02, pz);
  const cz1 = new THREE.Mesh(UNIT_BOX, matRoof);
  cz1.scale.set(2.7, 0.12, 1.45);
  cz1.position.set(0, 2.26, 0.5);
  cz1.rotation.x = 0.45;
  chozuya.add(cz1);
  const cz2 = new THREE.Mesh(UNIT_BOX, matRoof);
  cz2.scale.set(2.7, 0.12, 1.45);
  cz2.position.set(0, 2.26, -0.5);
  cz2.rotation.x = -0.45;
  chozuya.add(cz2);
  addBox(chozuya, 1.35, 0.62, 1.0, matMossStone, 0, 0.31, 0);
  addBox(chozuya, 1.08, 0.08, 0.74, matWaterGlow, 0, 0.63, 0, false, false);
  // Bamboo water spout (kakei), crossbars & tiny bamboo ladles (hishaku)
  addBox(chozuya, 0.09, 0.45, 0.09, matBamboo, 0, 0.72, -0.42);
  addBox(chozuya, 0.08, 0.08, 0.56, matBamboo, 0, 0.9, -0.18);
  addBox(chozuya, 1.18, 0.05, 0.05, matBamboo, 0, 0.69, 0.22);
  addBox(chozuya, 0.13, 0.11, 0.13, matBamboo, -0.28, 0.74, 0.22); // ladle cup 1
  addBox(chozuya, 0.38, 0.03, 0.03, matBamboo, -0.05, 0.74, 0.22); // handle 1
  addBox(chozuya, 0.13, 0.11, 0.13, matBamboo, 0.32, 0.74, 0.22); // ladle cup 2
  const waterStream = addBox(chozuya, 0.05, 0.26, 0.05, matWaterGlow, 0, 0.76, 0.04, false, false);

  // Omikuji tied paper fortune rack cleanly placed beside Ema rack facing camera (zero edge-on occlusion!)
  const omikuji = new THREE.Group();
  omikuji.position.set(5.65, 0.72, -1.65);
  omikuji.rotation.y = 0.58;
  root.add(omikuji);
  addBox(omikuji, 0.09, 1.38, 0.09, matWoodDark, -0.68, 0.69, 0);
  addBox(omikuji, 0.09, 1.38, 0.09, matWoodDark, 0.68, 0.69, 0);
  addBox(omikuji, 1.52, 0.08, 0.12, matWoodDark, 0, 1.38, 0);
  const omikujiPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.72), omikujiMat);
  omikujiPlane.position.set(0, 0.92, 0);
  omikuji.add(omikujiPlane);

  // Lakeside Lily Pads, Pink Lotus Buds & Reeds (batched cleanly near mossy rocks!)
  const matLily = new THREE.MeshStandardMaterial({ color: 0x3b6e44, roughness: 0.75 });
  const matLotus = new THREE.MeshStandardMaterial({ color: 0xe68ca5, roughness: 0.62 });
  const matReed = new THREE.MeshStandardMaterial({ color: 0x38593c, roughness: 0.88 });
  const lilySpots = [
    [-4.3, 4.9, 0.52, true],
    [-4.9, 4.4, 0.38, false],
    [-3.7, 5.5, 0.44, false],
    [3.8, 6.2, 0.5, true],
    [4.4, 6.7, 0.36, false],
    [2.6, 5.6, 0.42, false],
    [-6.6, 3.8, 0.48, true],
    [-7.1, 4.4, 0.36, false],
  ];
  const lotusBuds = [];
  for (const [lx, lz, ls, hasLotus] of lilySpots) {
    addBox(root, ls, 0.04, ls * 0.92, matLily, lx, 0.03, lz, false, true);
    if (hasLotus) {
      lotusBuds.push(addBox(root, 0.14, 0.12, 0.14, matLotus, lx, 0.1, lz, false, false));
    }
  }
  const reedSpots = [
    [-6.2, 2.2], [-6.5, 2.5], [-5.9, 2.6], [-3.4, 3.2], [-3.6, 3.5],
    [3.2, 2.6], [3.5, 2.9], [7.2, 3.4], [7.5, 3.7], [7.0, 4.0],
  ];
  for (let i = 0; i < reedSpots.length; i++) {
    const [rx, rz] = reedSpots[i];
    const rh = 0.65 + (i % 3) * 0.22;
    addBox(root, 0.06, rh, 0.06, matReed, rx, rh * 0.5, rz, false, false);
  }

  const ema = new THREE.Group();
  ema.position.set(4.5, 0.72, -0.25);
  ema.rotation.y = -0.28;
  root.add(ema);
  addBox(ema, 0.12, 1.85, 0.12, matWoodDark, -1.0, 0.92, 0);
  addBox(ema, 0.12, 1.85, 0.12, matWoodDark, 1.0, 0.92, 0);
  addBox(ema, 1.9, 0.92, 0.1, emaMat, 0, 1.12, 0);
  addBox(ema, 2.4, 0.12, 0.65, matRoof, 0, 1.9, 0);

  const bridge = new THREE.Group();
  bridge.position.set(5.4, 0.22, 3.6);
  root.add(bridge);
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    const bz = THREE.MathUtils.lerp(-1.8, 1.8, t);
    const arch = Math.sin(t * Math.PI) * 0.78;
    const slope = Math.cos(t * Math.PI) * 0.38;
    const plank = new THREE.Mesh(UNIT_BOX, matWoodDark);
    plank.scale.set(1.75, 0.12, 0.48);
    plank.position.set(0, arch, bz);
    plank.rotation.x = -slope;
    bridge.add(plank);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(UNIT_BOX, matVermilion);
      rail.scale.set(0.08, 0.09, 0.5);
      rail.position.set(side * 0.84, arch + 0.58, bz);
      rail.rotation.x = -slope;
      bridge.add(rail);
      if (i % 2 === 0) addBox(bridge, 0.08, 0.56, 0.08, matVermilion, side * 0.84, arch + 0.28, bz);
      if (i === 0 || i === 4 || i === 8) addBox(bridge, 0.12, 0.12, 0.12, matGold, side * 0.84, arch + 0.66, bz);
    }
  }

  // ==========================================================================
  // 5. ANIMATED SHRINE ANIMALS (White Heron & Torii Sparrows) & SEASONAL EGGS
  // ==========================================================================
  // Graceful White Heron (白鹭) standing clearly in open front-center mirror lake (zero lantern/islet occlusion!)
  const heron = new THREE.Group();
  heron.position.set(2.35, 0.04, 6.45);
  heron.rotation.y = -2.05;
  const matHeronWhite = new THREE.MeshStandardMaterial({ color: 0xedeae4, roughness: 0.72 });
  const matHeronLeg = new THREE.MeshStandardMaterial({ color: 0x2a2d36, roughness: 0.8 });
  const matHeronBeak = new THREE.MeshStandardMaterial({ color: 0xd9a13b, roughness: 0.55 });
  addBox(heron, 0.04, 0.42, 0.04, matHeronLeg, -0.06, 0.21, 0, false, false);
  addBox(heron, 0.04, 0.42, 0.04, matHeronLeg, 0.06, 0.21, 0, false, false);
  const heronBody = new THREE.Group();
  heronBody.position.set(0, 0.46, 0);
  addBox(heronBody, 0.2, 0.18, 0.42, matHeronWhite, 0, 0, 0, false, false);
  addBox(heronBody, 0.14, 0.12, 0.16, matHeronWhite, 0, -0.02, -0.24, false, false); // tail
  const heronNeck = new THREE.Group();
  heronNeck.position.set(0, 0.06, 0.18);
  addBox(heronNeck, 0.07, 0.34, 0.07, matHeronWhite, 0, 0.17, 0.02, false, false);
  addBox(heronNeck, 0.11, 0.11, 0.16, matHeronWhite, 0, 0.36, 0.07, false, false);
  addBox(heronNeck, 0.04, 0.04, 0.2, matHeronBeak, 0, 0.35, 0.22, false, false);
  heronBody.add(heronNeck);
  heron.add(heronBody);
  root.add(heron);

  // Two tiny Shrine Sparrows perched on the main Torii top lintel (gentle bobbing & hops)
  const matSparrowBrown = new THREE.MeshStandardMaterial({ color: 0x7a5138, roughness: 0.85 });
  const matSparrowCream = new THREE.MeshStandardMaterial({ color: 0xe6dac8, roughness: 0.85 });
  const sparrows = [];
  for (const [sx, rotY, phase] of [[-1.18, 0.35, 0.4], [1.22, -0.45, 2.7]]) {
    const sp = new THREE.Group();
    sp.position.set(sx, 5.42, 3.9);
    sp.rotation.y = rotY;
    addBox(sp, 0.13, 0.11, 0.18, matSparrowBrown, 0, 0.07, 0, false, false);
    addBox(sp, 0.11, 0.07, 0.12, matSparrowCream, 0, 0.04, 0.02, false, false);
    addBox(sp, 0.09, 0.09, 0.09, matSparrowBrown, 0, 0.14, 0.08, false, false);
    addBox(sp, 0.04, 0.03, 0.06, matHeronBeak, 0, 0.13, 0.14, false, false);
    addBox(sp, 0.07, 0.04, 0.11, matSparrowBrown, 0, 0.08, -0.12, false, false);
    root.add(sp);
    sparrows.push({ mesh: sp, baseX: sx, baseY: 5.42, baseRot: rotY, phase });
  }

  // Seasonal Easter Egg 1 (Spring): Floating delicate pink sakura petals on the mirror lake
  const springGroup = new THREE.Group();
  const matSakuraPetal = new THREE.MeshBasicMaterial({ color: 0xf2b3c8 });
  for (const [px, pz, s] of [
    [-2.8, 5.6, 0.12], [-1.9, 6.4, 0.1], [-4.1, 6.2, 0.13], [1.6, 6.1, 0.11],
    [2.5, 5.2, 0.1], [-0.9, 7.1, 0.12], [0.8, 6.9, 0.09], [-5.2, 4.9, 0.11],
  ]) {
    addBox(springGroup, s, 0.02, s * 0.85, matSakuraPetal, px, 0.025, pz, false, false);
  }
  root.add(springGroup);

  // Seasonal Easter Egg 2 (Summer): Japanese glass Furin wind chime hanging from open Chozuya front eave
  const summerGroup = new THREE.Group();
  const furinPivot = new THREE.Group();
  furinPivot.position.set(-4.68, 1.88, 1.85);
  addBox(furinPivot, 0.02, 0.18, 0.02, matWhitePaper, 0, -0.09, 0, false, false);
  const furinBell = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0x8fd6e8, transparent: true, opacity: 0.82, roughness: 0.2 })
  );
  furinBell.position.y = -0.22;
  furinPivot.add(furinBell);
  addBox(furinPivot, 0.08, 0.34, 0.02, matVermilion, 0, -0.48, 0, false, false); // fluttering red tanzaku strip
  summerGroup.add(furinPivot);
  root.add(summerGroup);

  // Seasonal Easter Egg 3 (Winter): Full crisp snow blankets on Shrine roof, Chozuya, Ema, Torii & Lanterns + Kadomatsu!
  const winterGroup = new THREE.Group();
  const matSnowCap = new THREE.MeshStandardMaterial({ color: 0xe4eef7, roughness: 0.86 });
  // Pitched Shrine Main Hall roof snow blankets
  const shSnowF = new THREE.Mesh(UNIT_BOX, matSnowCap);
  shSnowF.scale.set(9.1, 0.1, 3.62);
  shSnowF.position.set(0.0, 1.82 + 4.28, -5.2 + 1.14);
  shSnowF.rotation.x = 0.5;
  shSnowF.receiveShadow = true;
  winterGroup.add(shSnowF);
  const shSnowB = new THREE.Mesh(UNIT_BOX, matSnowCap);
  shSnowB.scale.set(9.1, 0.1, 3.62);
  shSnowB.position.set(0.0, 1.82 + 4.28, -5.2 - 1.64);
  shSnowB.rotation.x = -0.5;
  shSnowB.receiveShadow = true;
  winterGroup.add(shSnowB);
  // Chozuya pitched roof snow blankets (aligned with relocated Chozuya at -5.6, 0.72, 1.15)
  const czSnowF = new THREE.Mesh(UNIT_BOX, matSnowCap);
  czSnowF.scale.set(2.68, 0.09, 1.44);
  czSnowF.position.set(-5.6, 0.72 + 2.36, 1.15 + 0.52);
  czSnowF.rotation.x = 0.45;
  winterGroup.add(czSnowF);
  const czSnowB = new THREE.Mesh(UNIT_BOX, matSnowCap);
  czSnowB.scale.set(2.68, 0.09, 1.44);
  czSnowB.position.set(-5.6, 0.72 + 2.36, 1.15 - 0.52);
  czSnowB.rotation.x = -0.45;
  winterGroup.add(czSnowB);
  // Ema rack roof snow cap
  const emaSnow = new THREE.Mesh(UNIT_BOX, matSnowCap);
  emaSnow.scale.set(2.42, 0.08, 0.66);
  emaSnow.position.set(4.5, 0.72 + 1.99, -0.25);
  emaSnow.rotation.y = -0.28;
  winterGroup.add(emaSnow);
  // Crisp snow lintel caps on all 3 Torii gates & stone lanterns
  addBox(winterGroup, 5.2, 0.1, 0.44, matSnowCap, 0.0, 5.41, 3.9, false, true);
  addBox(winterGroup, 3.65, 0.08, 0.34, matSnowCap, 0.0, 4.46, 0.25, false, true);
  addBox(winterGroup, 3.65, 0.08, 0.34, matSnowCap, 0.0, 5.24, -1.45, false, true);
  for (const [lx, ly, lz] of [
    [-2.75, 2.22, 4.35], [2.75, 2.22, 4.35], [-5.8, 2.14, 5.1],
    [-2.3, 2.52, 1.15], [2.3, 2.52, 1.15], [-3.1, 3.82, -2.35], [3.1, 3.82, -2.35],
  ]) {
    addBox(winterGroup, 0.62, 0.08, 0.62, matSnowCap, lx, ly, lz, false, true);
  }
  // Twin New Year Kadomatsu (pine + 3 cut bamboo stalks) flanking the upper Shrine stairs!
  for (const side of [-1, 1]) {
    const km = new THREE.Group();
    km.position.set(side * 1.85, 1.82, -2.75);
    addBox(km, 0.36, 0.38, 0.36, matRope, 0, 0.19, 0);
    addBox(km, 0.09, 0.72, 0.09, matBamboo, 0, 0.56, 0);
    addBox(km, 0.08, 0.56, 0.08, matBamboo, -0.09, 0.48, 0.05);
    addBox(km, 0.08, 0.52, 0.08, matBamboo, 0.09, 0.46, 0.05);
    addBox(km, 0.42, 0.22, 0.42, matReed, 0, 0.42, 0);
    winterGroup.add(km);
  }
  root.add(winterGroup);

  // ==========================================================================
  // 6. SLOW FLOATING WATER LANTERNS, KOI & SEASONAL DRIFTING PARTICLES
  // ==========================================================================
  const floatingLanterns = [];
  const waterLanternMat = new THREE.MeshBasicMaterial({ color: 0xd9aa5d });
  for (const cfg of [
    { cx: -2.4, cz: 6.2, rx: 1.2, rz: 0.6, speed: 0.15, phase: 0.3 },
    { cx: 1.9, cz: 6.8, rx: 1.1, rz: 0.6, speed: -0.14, phase: 2.1 },
    { cx: -5.4, cz: 3.6, rx: 1.0, rz: 0.6, speed: 0.16, phase: 3.8 },
    { cx: -8.6, cz: 8.4, rx: 1.4, rz: 0.8, speed: -0.12, phase: 5.1 },
  ]) {
    const wl = new THREE.Group();
    addBox(wl, 0.36, 0.05, 0.36, matWoodDark, 0, 0.03, 0, false, false);
    addBox(wl, 0.24, 0.28, 0.24, waterLanternMat, 0, 0.19, 0, false, false);
    root.add(wl);
    floatingLanterns.push({ mesh: wl, ...cfg });
  }

  const kois = [];
  const koiCols = [0xd9593b, 0xe8a238, 0xede8df, 0xc9422c];
  for (let i = 0; i < 4; i++) {
    const koi = new THREE.Group();
    const kMat = new THREE.MeshStandardMaterial({ color: koiCols[i], emissive: koiCols[i], emissiveIntensity: 0.25 });
    addBox(koi, 0.12, 0.04, 0.32, kMat, 0, 0, 0, false, false);
    const tail = addBox(koi, 0.08, 0.03, 0.14, kMat, 0, 0, -0.2, false, false);
    root.add(koi);
    kois.push({
      mesh: koi,
      tail,
      cx: i % 2 === 0 ? -3.4 : 1.8,
      cz: 5.2 + (i - 1.5) * 0.85,
      rx: 1.3,
      rz: 0.85,
      speed: (i % 2 === 0 ? 1 : -1) * (0.32 + i * 0.05),
      phase: i * 1.6,
    });
  }

  // Slow drifting seasonal leaves / sakura petals / winter flurries across the entire frame
  const leafCount = 40;
  const leafMat = new THREE.MeshBasicMaterial({ color: 0xd14c38 });
  const leafInst = new THREE.InstancedMesh(UNIT_BOX, leafMat, leafCount);
  const leaves = [];
  for (let i = 0; i < leafCount; i++) {
    leaves.push({
      x: -14 + Math.random() * 28,
      y: 0.3 + Math.random() * 9.0,
      z: -11 + Math.random() * 24,
      vy: 0.22 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
    });
  }
  const dummy = new THREE.Object3D();
  root.add(leafInst);

  // Dusk & Night Spirit Fireflies gently drifting over the lake & crimson maples (1 InstancedMesh!)
  const fireflyCount = 16;
  const fireflyMat = new THREE.MeshBasicMaterial({ color: 0xd9e878, transparent: true, opacity: 0.0 });
  const fireflyInst = new THREE.InstancedMesh(UNIT_BOX, fireflyMat, fireflyCount);
  const fireflies = [];
  for (let i = 0; i < fireflyCount; i++) {
    fireflies.push({
      bx: -6.2 + (i % 5) * 3.1 + (Math.random() - 0.5) * 1.4,
      by: 0.65 + (i % 4) * 0.75 + Math.random() * 0.6,
      bz: -3.2 + Math.floor(i / 4) * 2.8 + (Math.random() - 0.5) * 1.4,
      sp: 0.45 + Math.random() * 0.4,
      ph: Math.random() * Math.PI * 2,
    });
  }
  root.add(fireflyInst);

  // 4 Gentle Warm Practical Lights illuminating Torii, Sanctuary & Bridge without glare
  const lights = [];
  const addPoint = (col, int, dist, x, y, z, flicker = 0.04) => {
    const l = new THREE.PointLight(col, int, dist, 1.7);
    l.position.set(x, y, z);
    root.add(l);
    lights.push({ light: l, base: int, flicker });
  };
  addPoint(0xf0a952, 5.2, 12.5, 0.0, 2.5, 3.8, 0.04);
  addPoint(0xf0b25c, 4.6, 11.5, 0.0, 4.0, -2.2, 0.03);
  addPoint(0x5ec9be, 2.2, 5.5, -5.6, 1.6, 1.15, 0.03);
  addPoint(0xf0a952, 3.2, 8.0, 5.2, 2.2, 3.2, 0.04);

  const lakeDay = new THREE.Color(0x214569);
  const lakeSunset = new THREE.Color(0x42304d);
  const lakeNight = new THREE.Color(0x091224);

  return {
    root,
    reflectors: [lake],
    cameraPresets: {
      // Intimate, rich close-up 16:9 Fixed Wallpaper framing: floating water Torii, shrine & reflections fill the frame!
      hero: {
        label: '鸟居神社',
        pos: [16.0, 9.8, 17.2],
        target: [0.25, 3.24, -0.38],
        zoom: 1.03,
      },
    },
    rainBounds: { xMin: -14, xMax: 12, zMin: -10, zMax: 14, yMin: 0.1, yMax: 13 },
    update(time, dt, env) {
      const nf = env.nightFactor;
      const litMul = 0.24 + nf * 1.0;

      lake.material.uniforms.uTime.value = time;
      lake.material.uniforms.uRainRipple.value = Math.max(0.14, env.rainIntensity);
      lake.material.uniforms.uWetness.value = THREE.MathUtils.lerp(0.86, 0.95, nf);
      lake.material.uniforms.uFogColor.value.setHex(env.fog);
      lake.material.uniforms.uFogDensity.value = env.fogD * 0.65;

      const c = lake.material.uniforms.color.value;
      if (nf < 0.6) c.copy(lakeDay).lerp(lakeSunset, nf / 0.6);
      else c.copy(lakeSunset).lerp(lakeNight, (nf - 0.6) / 0.4);

      matLanternWin.emissiveIntensity = 0.16 + nf * 0.68;
      matShrineShoji.emissiveIntensity = 0.10 + nf * 0.56;

      waterStream.scale.x = 0.88 + Math.sin(time * 12) * 0.14;
      waterStream.scale.z = 0.88 + Math.cos(time * 10) * 0.14;

      for (let i = 0; i < shideList.length; i++) {
        shideList[i].rotation.z = Math.sin(time * 1.8 + i * 0.9) * 0.07;
      }

      // Full 4-Season World Transformation (Trees, Pines, Mossy Shore, Hills, Lake Tint & Roof Snow!)
      const season = env.season || 'autumn';
      floraMesh.userData.applySeason(season);
      springGroup.visible = season === 'spring';
      summerGroup.visible = season === 'summer';
      winterGroup.visible = season === 'winter';
      for (const lb of lotusBuds) lb.visible = season === 'spring' || season === 'summer';

      if (season === 'spring') {
        leafMat.color.setHex(0xffb5cf);
        matLily.color.setHex(0x4a824e);
        matReed.color.setHex(0x5b9146);
        lakeDay.setHex(0x2d5c87);
      } else if (season === 'summer') {
        leafMat.color.setHex(0x6fa354);
        matLily.color.setHex(0x367340);
        matReed.color.setHex(0x2f5e39);
        lakeDay.setHex(0x1a5680);
      } else if (season === 'winter') {
        leafMat.color.setHex(0xe3edf7);
        matLily.color.setHex(0x4c5c58);
        matReed.color.setHex(0x95a4b3);
        lakeDay.setHex(0x40607a);
      } else {
        leafMat.color.setHex(0xd64532);
        matLily.color.setHex(0x4a5e3c);
        matReed.color.setHex(0x997838);
        lakeDay.setHex(0x24425e);
      }

      if (summerGroup.visible) {
        furinPivot.rotation.z = Math.sin(time * 2.4) * 0.14 + Math.sin(time * 5.2) * 0.04;
      }

      // White Heron gentle water-pecking cycle
      const peckCycle = (time * 0.16) % 1.0;
      const peckDip = peckCycle > 0.72 && peckCycle < 0.88 ? Math.sin(((peckCycle - 0.72) / 0.16) * Math.PI) : 0;
      heronBody.rotation.x = peckDip * 0.55;
      heronNeck.rotation.x = peckDip * 0.65 + Math.sin(time * 1.1) * 0.05;
      heronNeck.rotation.y = Math.sin(time * 0.55) * 0.22;

      // Tiny Torii Sparrows occasional gentle hops & head tilts
      for (const sp of sparrows) {
        const hopPhase = (time * 0.35 + sp.phase) % 1.0;
        const hop = hopPhase < 0.12 ? Math.sin((hopPhase / 0.12) * Math.PI) : 0;
        sp.mesh.position.y = sp.baseY + (winterGroup.visible ? 0.08 : 0) + hop * 0.14;
        sp.mesh.position.x = sp.baseX + Math.sin(time * 0.35 + sp.phase) * 0.08;
        sp.mesh.rotation.y = sp.baseRot + Math.sin(time * 1.4 + sp.phase) * 0.25;
      }

      const ffBase = season === 'summer' ? 1.0 : season === 'winter' ? 0.0 : 0.78;
      const ffVis = Math.max(0, (nf - 0.35) / 0.65) * ffBase;
      fireflyInst.visible = ffVis > 0.02;
      if (fireflyInst.visible) {
        fireflyMat.opacity = ffVis * 0.85;
        for (let i = 0; i < fireflyCount; i++) {
          const ff = fireflies[i];
          const pulse = 0.45 + 0.55 * Math.sin(time * 2.6 + ff.ph);
          const sc = 0.065 * pulse;
          dummy.position.set(
            ff.bx + Math.sin(time * ff.sp + ff.ph) * 0.75,
            ff.by + Math.sin(time * ff.sp * 1.4 + ff.ph) * 0.32,
            ff.bz + Math.cos(time * ff.sp * 0.8 + ff.ph) * 0.65
          );
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(sc, sc, sc);
          dummy.updateMatrix();
          fireflyInst.setMatrixAt(i, dummy.matrix);
        }
        fireflyInst.instanceMatrix.needsUpdate = true;
      }

      for (const wl of floatingLanterns) {
        const a = time * wl.speed + wl.phase;
        wl.mesh.position.set(wl.cx + Math.cos(a) * wl.rx, 0.02 + Math.sin(time * 1.6 + wl.phase) * 0.015, wl.cz + Math.sin(a) * wl.rz);
        wl.mesh.rotation.y = a * 0.4;
      }

      for (const k of kois) {
        const a = time * k.speed + k.phase;
        k.mesh.position.set(k.cx + Math.cos(a) * k.rx, 0.02, k.cz + Math.sin(a * 1.5) * k.rz);
        k.mesh.rotation.y = Math.atan2(-Math.sin(a) * k.rx * k.speed, Math.cos(a * 1.5) * k.rz * k.speed * 1.5);
        k.tail.rotation.y = Math.sin(time * 7 + k.phase) * 0.35;
      }

      for (let i = 0; i < leafCount; i++) {
        const lf = leaves[i];
        lf.y -= lf.vy * dt;
        lf.x += Math.sin(time * 0.9 + lf.phase) * 0.22 * dt;
        lf.z += 0.12 * dt;
        if (lf.y < 0.05) {
          lf.y = 7.8 + Math.random() * 2.4;
          lf.x = -14 + Math.random() * 28;
          lf.z = -11 + Math.random() * 24;
        }
        dummy.position.set(lf.x, lf.y, lf.z);
        dummy.rotation.set(time + lf.phase, time * 0.8, lf.phase);
        dummy.scale.set(0.11, 0.03, 0.09);
        dummy.updateMatrix();
        leafInst.setMatrixAt(i, dummy.matrix);
      }
      leafInst.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < lights.length; i++) {
        const item = lights[i];
        const flicker = 1 + Math.sin(time * 4.5 + i * 2.3) * item.flicker;
        item.light.intensity = item.base * litMul * flicker;
      }
    },
  };
}
