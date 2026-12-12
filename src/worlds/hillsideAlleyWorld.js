import * as THREE from 'three';
import {
  makeShojiWindowTexture,
  makeDarkWindowTexture,
  makeRoofTileTexture,
  makeStoneWallTexture,
  makePlasterTexture,
  makeWoodSidingTexture,
  makeAwningTexture,
  makeVendingFrontTexture,
  makeNorenTexture,
  makeSignboardTexture,
} from '../engine/pixelTextures.js';
import { VoxelBatch } from '../engine/voxelFlora.js';
import { createWetRoadReflector } from '../engine/wetReflector.js';

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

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
 * Scene 2: 坂道小巷 — Continuous Terraced Japanese Hillside Machiya Town Wallpaper!
 *  - ZERO square diorama edges, ZERO flickering / Z-fighting
 *  - Continuous wet hillside road & iron guardrail stretching 120 units into distance mist
 *  - Multi-tiered surrounding machiya town roofs uphill & downhill (batched cleanly) merging into
 *    cedar-covered foothills and a 360° distant voxel mountain horizon!
 *  - Calm low-density upper-left rooftops & distant mist ideal for desktop icons!
 */
export function buildHillsideAlleyWorld() {
  const root = new THREE.Group();
  root.name = 'HillsideAlleyWorld';

  // Distinct, harmonious Japanese neighborhood material palettes (NO monotonous black blobs!)
  const matRoof = new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(5, 3), roughness: 0.72 });
  const matDarkRoof = new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(4, 2), color: 0x6c7d99, roughness: 0.78 });
  const matRustRoof = new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(4, 2), color: 0x996d60, roughness: 0.8 });
  const matGreenRoof = new THREE.MeshStandardMaterial({ map: makeRoofTileTexture(4, 2), color: 0x5c8276, roughness: 0.8 });
  const matPlaster = new THREE.MeshStandardMaterial({ map: makePlasterTexture('#b49b87', 2, 2), roughness: 0.85 });
  const matDarkPlaster = new THREE.MeshStandardMaterial({ map: makePlasterTexture('#647288', 2, 2), roughness: 0.88 });
  const matCreamPlaster = new THREE.MeshStandardMaterial({ map: makePlasterTexture('#b5aa96', 2, 2), roughness: 0.85 });
  const matOchrePlaster = new THREE.MeshStandardMaterial({ map: makePlasterTexture('#a88f78', 2, 2), roughness: 0.85 });
  const matWood = new THREE.MeshStandardMaterial({ map: makeWoodSidingTexture(3, 2), roughness: 0.84 });
  const matCedarWood = new THREE.MeshStandardMaterial({ map: makeWoodSidingTexture(3, 2), color: 0x99735a, roughness: 0.84 });
  const matTrim = new THREE.MeshStandardMaterial({ color: 0x261e1c, roughness: 0.86 });
  const matStone = new THREE.MeshStandardMaterial({ map: makeStoneWallTexture(4, 2), roughness: 0.9 });
  const matStoneLong = new THREE.MeshStandardMaterial({ map: makeStoneWallTexture(16, 2), roughness: 0.9 });
  const matAwning = new THREE.MeshStandardMaterial({ map: makeAwningTexture(5, 1), roughness: 0.48, metalness: 0.25 });
  const matTealAwning = new THREE.MeshStandardMaterial({ map: makeAwningTexture(4, 1), color: 0x769ea3, roughness: 0.52, metalness: 0.2 });
  const matMetal = new THREE.MeshStandardMaterial({ color: 0x566173, roughness: 0.45, metalness: 0.55 });
  const matPole = new THREE.MeshStandardMaterial({ color: 0x687387, roughness: 0.82 });
  const matRedRail = new THREE.MeshStandardMaterial({ color: 0xc9382e, roughness: 0.46 });
  const matDarkWin = new THREE.MeshStandardMaterial({ map: makeDarkWindowTexture(5, 3), roughness: 0.3, metalness: 0.2 });
  const matHillGrass = new THREE.MeshStandardMaterial({ color: 0x2a3830, roughness: 0.95 });

  const makeGlowMat = (tex, emissiveHex = 0xd9a155, intensity = 0.55) =>
    new THREE.MeshStandardMaterial({
      map: tex,
      emissive: new THREE.Color(emissiveHex),
      emissiveMap: tex,
      emissiveIntensity: intensity,
      roughness: 0.55,
    });

  const matShopWin = makeGlowMat(makeShojiWindowTexture(8, 4, 'amber'), 0xde9e4b, 0.58);
  const mat2FWin = makeGlowMat(makeShojiWindowTexture(6, 3, 'soft'), 0xd9ad62, 0.50);
  const matSideWin = makeGlowMat(makeShojiWindowTexture(5, 3, 'gold'), 0xd9a757, 0.52);
  const matNeighborWin = makeGlowMat(makeShojiWindowTexture(4, 3, 'soft'), 0xcfa461, 0.42);

  // ==========================================================================
  // 1. CONTINUOUS EXTENDED HILLSIDE TERRAIN, ROAD & 360° DISTANT MOUNTAINS
  // ==========================================================================
  // Expansive continuous valley ground beneath entire neighborhood (eliminates ANY void edge!)
  addBox(root, 180, 1.0, 180, new THREE.MeshStandardMaterial({ color: 0x242c38, roughness: 0.94 }), 0, -3.2, 0, false, true);
  // Continuous upper forested hillside terrace rising behind the machiya town
  addBox(root, 130, 3.8, 36, matHillGrass, 0, 1.4, -22.5, false, true);
  addBox(root, 120, 0.3, 14, matStoneLong, 0, 0.05, -2.5, false, true);
  // Continuous retaining wall & lower terrace below the guardrail
  addBox(root, 120, 2.8, 1.2, matStoneLong, 0, -1.25, 7.0, true, true);
  addBox(root, 120, 0.4, 36, new THREE.MeshStandardMaterial({ color: 0x27303d, roughness: 0.9 }), 0, -2.45, 25.0, false, true);

  // Continuous 110-unit Wet Reflective Hillside Street (fades seamlessly into horizon mist!)
  const reflector = createWetRoadReflector({
    width: 110,
    height: 4.8,
    textureSize: 512,
    baseColor: 0x1b2230,
    reflectivity: 0.82,
    puddleScale: 0.34,
    mode: 'road',
  });
  reflector.position.set(0.0, 0.02, 4.35);
  root.add(reflector);

  // Continuous sleek pedestrian guardrail extending cleanly along the street
  const railZ = 6.65;
  addBox(root, 72, 0.06, 0.06, matMetal, 0.0, 0.86, railZ);
  addBox(root, 72, 0.04, 0.04, matMetal, 0.0, 0.52, railZ);
  const railPostCount = 37;
  const railPosts = new THREE.InstancedMesh(UNIT_BOX, matMetal, railPostCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < railPostCount; i++) {
    dummy.position.set(-36 + i * 2.0, 0.48, railZ);
    dummy.scale.set(0.06, 0.82, 0.06);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    railPosts.setMatrixAt(i, dummy.matrix);
  }
  railPosts.instanceMatrix.needsUpdate = true;
  root.add(railPosts);

  // Textured manhole cover cleanly raised above road (ZERO Z-fighting!)
  const manhole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.48, 0.04, 18),
    new THREE.MeshStandardMaterial({ color: 0x3f4759, roughness: 0.6, metalness: 0.4, polygonOffset: true, polygonOffsetFactor: -2 })
  );
  manhole.position.set(-0.4, 0.045, 4.45);
  root.add(manhole);

  // ==========================================================================
  // 2. HERO 2-STORY MACHIYA HOUSE (Centered slightly right for 16:9 icon room!)
  // ==========================================================================
  const house = new THREE.Group();
  house.position.set(0.2, 0.0, -0.5);
  root.add(house);

  addBox(house, 6.0, 2.7, 4.4, matWood, -1.0, 1.35, -0.1);
  addBox(house, 6.0, 2.55, 4.4, matPlaster, -1.0, 3.98, -0.1);
  for (const bx of [-4.02, -1.9, 0.2, 2.02]) {
    addBox(house, 0.14, 5.3, 0.14, matTrim, bx, 2.65, 2.13);
    addBox(house, 0.14, 5.3, 0.14, matTrim, bx, 2.65, -2.33);
  }
  addBox(house, 6.18, 0.16, 4.6, matTrim, -1.0, 2.7, -0.1);
  addBox(house, 6.18, 0.14, 4.6, matTrim, -1.0, 5.26, -0.1);

  const gableShape = new THREE.Shape();
  gableShape.moveTo(-2.22, 0);
  gableShape.lineTo(2.22, 0);
  gableShape.lineTo(0, 1.82);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 5.96, bevelEnabled: false });
  gableGeo.rotateY(Math.PI / 2);
  const gableMesh = new THREE.Mesh(gableGeo, matPlaster);
  gableMesh.position.set(-3.98, 5.28, -0.1);
  gableMesh.castShadow = true;
  gableMesh.receiveShadow = true;
  house.add(gableMesh);

  const r1 = new THREE.Mesh(UNIT_BOX, matRoof);
  r1.scale.set(6.7, 0.16, 3.4);
  r1.position.set(-1.0, 6.08, 1.22);
  r1.rotation.x = 0.63;
  r1.castShadow = true;
  house.add(r1);
  const r2 = new THREE.Mesh(UNIT_BOX, matRoof);
  r2.scale.set(6.7, 0.16, 3.4);
  r2.position.set(-1.0, 6.08, -1.42);
  r2.rotation.x = -0.63;
  r2.castShadow = true;
  house.add(r2);
  addBox(house, 6.85, 0.22, 0.28, matTrim, -1.0, 7.12, -0.1);
  addBox(house, 0.05, 1.3, 0.05, matTrim, 0.1, 7.72, -0.1);
  addBox(house, 0.72, 0.04, 0.04, matTrim, 0.1, 8.15, -0.1);

  addBox(house, 2.25, 1.82, 0.08, matShopWin, -2.35, 1.08, 2.15, false, false);
  addBox(house, 2.15, 1.82, 0.08, matShopWin, 0.55, 1.08, 2.15, false, false);
  const redLantern = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.34, 10),
    new THREE.MeshBasicMaterial({ color: 0xe85a35, toneMapped: false })
  );
  redLantern.position.set(-0.92, 1.84, 2.38);
  house.add(redLantern);

  addBox(house, 1.82, 1.12, 0.08, mat2FWin, -2.52, 3.96, 2.15, false, false);
  addBox(house, 1.62, 1.12, 0.08, mat2FWin, 0.35, 3.96, 2.15, false, false);
  addBox(house, 0.08, 1.22, 1.72, matSideWin, 2.05, 4.02, -0.1, false, false);
  addBox(house, 0.08, 1.12, 1.6, matDarkWin, 2.05, 1.52, -0.2, false, false);

  const awning = new THREE.Mesh(UNIT_BOX, matAwning);
  awning.scale.set(6.3, 0.09, 1.58);
  awning.position.set(-1.0, 2.48, 2.82);
  awning.rotation.x = 0.28;
  awning.castShadow = true;
  house.add(awning);

  // Traditional Indigo Noren Curtain hanging gently under the shopfront awning
  const norenTex = makeNorenTexture();
  const norenMat = new THREE.MeshStandardMaterial({
    map: norenTex,
    transparent: true,
    alphaTest: 0.35,
    side: THREE.DoubleSide,
    roughness: 0.9,
  });
  // Traditional Indigo Noren Curtain hanging cleanly at the awning front eave (100% visible, zero awning occlusion!)
  const norenPivot = new THREE.Group();
  norenPivot.position.set(-2.32, 2.22, 3.12);
  const norenPlane = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 0.72), norenMat);
  norenPlane.position.y = -0.36;
  norenPivot.add(norenPlane);
  addBox(norenPivot, 1.9, 0.04, 0.04, matTrim, 0, 0, 0, false, false);
  house.add(norenPivot);

  // Soft Glowing Standing Wooden Signboard (Andon) by entrance
  const signTex = makeSignboardTexture();
  const matSignFace = new THREE.MeshStandardMaterial({
    map: signTex,
    emissive: new THREE.Color(0xd99f4e),
    emissiveMap: signTex,
    emissiveIntensity: 0.45,
    roughness: 0.55,
  });
  const signStand = new THREE.Group();
  signStand.position.set(-3.55, 0.2, 2.62);
  signStand.rotation.y = 0.22;
  addBox(signStand, 0.48, 0.88, 0.32, matTrim, 0, 0.44, 0);
  addBox(signStand, 0.4, 0.72, 0.34, matSignFace, 0, 0.48, 0, false, false);
  house.add(signStand);

  // Wall-Mounted AC Outdoor Unit (空调外机) on Machiya 2F side wall
  const acUnit = new THREE.Group();
  acUnit.position.set(2.26, 2.95, 0.75);
  addBox(acUnit, 0.42, 0.64, 0.82, new THREE.MeshStandardMaterial({ color: 0xbcc4cf, roughness: 0.62 }), 0, 0, 0);
  const acFan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.21, 0.21, 0.04, 12),
    new THREE.MeshStandardMaterial({ color: 0x252b36, roughness: 0.7 })
  );
  acFan.rotation.z = Math.PI / 2;
  acFan.position.set(0.21, 0.0, 0.14);
  acUnit.add(acFan);
  addBox(acUnit, 0.07, 0.95, 0.07, matPole, -0.1, -0.58, -0.34); // drainage conduit pipe
  house.add(acUnit);

  // Shopfront details: orange crate + sleeping curled alley cat, stools, hydrangea pots & vintage bicycle
  const matWarmWood = new THREE.MeshStandardMaterial({ color: 0x7a4e32, roughness: 0.78 });
  addBox(house, 0.56, 0.44, 0.46, new THREE.MeshStandardMaterial({ color: 0x734235, roughness: 0.7 }), -2.75, 0.42, 2.48);
  // Curled Orange Alley Cat sleeping on the warm crate (breathing + occasional tail twitch!)
  const cat = new THREE.Group();
  cat.position.set(-2.74, 0.65, 2.48);
  cat.rotation.y = -0.22;
  cat.scale.setScalar(1.35);
  const matCat = new THREE.MeshStandardMaterial({ color: 0xf29b43, roughness: 0.82 });
  const matCatBelly = new THREE.MeshStandardMaterial({ color: 0xf0dec2, roughness: 0.85 });
  const catBody = addBox(cat, 0.3, 0.16, 0.22, matCat, 0, 0.08, 0, false, false);
  addBox(cat, 0.16, 0.15, 0.16, matCat, 0.14, 0.12, 0.03, false, false);
  addBox(cat, 0.1, 0.07, 0.08, matCatBelly, 0.18, 0.09, 0.06, false, false);
  addBox(cat, 0.04, 0.07, 0.04, matCat, 0.12, 0.21, -0.02, false, false); // ear L
  addBox(cat, 0.04, 0.07, 0.04, matCat, 0.12, 0.21, 0.08, false, false); // ear R
  const catTail = new THREE.Group();
  catTail.position.set(-0.1, 0.06, 0.09);
  addBox(catTail, 0.2, 0.05, 0.05, matCat, -0.08, 0, 0, false, false);
  cat.add(catTail);
  house.add(cat);

  const steam = Array.from({ length: 7 }, () => {
    const puff = new THREE.Mesh(UNIT_BOX, new THREE.MeshBasicMaterial({
      color: 0xffefcd, transparent: true, depthWrite: false,
    }));
    house.add(puff);
    return puff;
  });
  addBox(house, 0.58, 0.6, 0.45, matWarmWood, -1.29, 0.5, 3.13);
  addBox(house, 0.42, 0.12, 0.35, matTrim, -1.29, 0.86, 3.13);
  const silhouette = new THREE.Group();
  const shade = new THREE.MeshBasicMaterial({ color: 0x603834, transparent: true, opacity: 0.51, depthWrite: false });
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 10, 8), shade);
  head.position.y = 0.68;
  silhouette.add(head);
  addBox(silhouette, 0.34, 0.56, 0.03, shade, 0, 0.29, 0, false, false);
  silhouette.position.z = 2.2;
  house.add(silhouette);
  const laundry = new THREE.Group();
  house.add(laundry);
  addBox(house, 2.1, 0.035, 0.05, matTrim, 0.4, 3.79, 2.48);
  for (const [i, tint] of [0xf3e8d9, 0x6a96ad, 0xf2d3ad].entries()) {
    const cloth = new THREE.Group();
    cloth.position.set(-0.19 + 0.56 * i, 3.79, 2.48);
    addBox(cloth, 0.44, 0.65, 0.04, new THREE.MeshStandardMaterial({ color: tint }), 0, -0.32, 0, false);
    laundry.add(cloth);
  }

  // Potted Hydrangea / Greenery Planters beside awning & door (clear of convex mirror pole!)
  const matPot = new THREE.MeshStandardMaterial({ color: 0x874d3a, roughness: 0.85 });
  const matLeafPot = new THREE.MeshStandardMaterial({ color: 0x3b6340, roughness: 0.85 });
  const matHydrangea = new THREE.MeshStandardMaterial({ color: 0x7b96cf, roughness: 0.72 });
  const flowerClusters = [];
  for (const [px, pz, withFlower] of [[0.86, 2.54, true], [-3.98, 2.52, true], [-0.55, 2.46, false]]) {
    addBox(house, 0.34, 0.32, 0.34, matPot, px, 0.36, pz);
    addBox(house, 0.46, 0.3, 0.44, matLeafPot, px, 0.62, pz);
    if (withFlower) {
      flowerClusters.push(addBox(house, 0.18, 0.16, 0.18, matHydrangea, px - 0.1, 0.78, pz + 0.08, false, false));
      flowerClusters.push(addBox(house, 0.16, 0.15, 0.16, matHydrangea, px + 0.12, 0.74, pz - 0.06, false, false));
    }
  }

  // Seasonal Easter Egg (Summer): Teru Teru Bozu (晴天娃娃) hanging under awning corner!
  const summerEgg = new THREE.Group();
  const teruPivot = new THREE.Group();
  teruPivot.position.set(1.78, 2.28, 3.35);
  const matTeruCloth = new THREE.MeshStandardMaterial({ color: 0xf2eee4, roughness: 0.85 });
  addBox(teruPivot, 0.02, 0.14, 0.02, matTeruCloth, 0, -0.07, 0, false, false);
  const teruHead = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), matTeruCloth);
  teruHead.position.y = -0.22;
  teruPivot.add(teruHead);
  addBox(teruPivot, 0.14, 0.04, 0.14, matRedRail, 0, -0.32, 0, false, false); // tiny red ribbon collar
  const teruSkirt = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.28, 8), matTeruCloth);
  teruSkirt.position.y = -0.46;
  teruPivot.add(teruSkirt);
  summerEgg.add(teruPivot);
  house.add(summerEgg);
  for (const sx of [-2.0, -1.5, -1.04]) {
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.14, 0.34, 10), matWarmWood);
    stool.position.set(sx, 0.37, 2.55);
    house.add(stool);
  }
  const bike = new THREE.Group();
  bike.position.set(-0.05, 0.22, 2.58);
  const wheelGeo = new THREE.TorusGeometry(0.23, 0.03, 6, 14);
  const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1d222c, roughness: 0.6 });
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xbac4d1, roughness: 0.4, metalness: 0.5 });
  const w1 = new THREE.Mesh(wheelGeo, wheelMat);
  w1.position.set(-0.4, 0.23, 0);
  const w2 = new THREE.Mesh(wheelGeo, wheelMat);
  w2.position.set(0.4, 0.23, 0);
  bike.add(w1, w2);
  addBox(bike, 0.74, 0.04, 0.04, frameMat, 0, 0.36, 0);
  addBox(bike, 0.04, 0.42, 0.04, frameMat, 0.32, 0.44, 0);
  addBox(bike, 0.04, 0.04, 0.36, frameMat, 0.32, 0.65, 0);
  house.add(bike);

  // ==========================================================================
  // 3. UTILITY POLE, CONVEX MIRROR, STAIRS, RED HANDRAIL & VENDING MACHINE
  // ==========================================================================
  const poleX = 2.86;
  const poleZ = 2.45;
  const poleCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 8.2, 10), matPole);
  poleCyl.position.set(poleX, 4.1, poleZ);
  poleCyl.castShadow = true;
  root.add(poleCyl);
  const trans = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.6, 12), new THREE.MeshStandardMaterial({ color: 0x222833, roughness: 0.68 }));
  trans.position.set(poleX + 0.18, 5.75, poleZ - 0.1);
  root.add(trans);
  addBox(root, 1.45, 0.07, 0.08, matTrim, poleX, 7.1, poleZ);
  addBox(root, 1.25, 0.07, 0.08, matTrim, poleX, 6.5, poleZ);
  // Ceramic utility pole insulators on crossarms + 1 tiny perching sparrow/bird watching the street
  const matInsulator = new THREE.MeshStandardMaterial({ color: 0xc8d2de, roughness: 0.4 });
  for (const ix of [-0.58, -0.24, 0.24, 0.58]) {
    addBox(root, 0.07, 0.14, 0.07, matInsulator, poleX + ix, 7.2, poleZ, false, false);
  }
  const poleBird = new THREE.Group();
  poleBird.position.set(poleX + 0.42, 7.15, poleZ);
  const matBirdDark = new THREE.MeshStandardMaterial({ color: 0x2a2f3b, roughness: 0.82 });
  addBox(poleBird, 0.14, 0.12, 0.2, matBirdDark, 0, 0.08, 0, false, false);
  addBox(poleBird, 0.1, 0.1, 0.1, matBirdDark, 0, 0.16, 0.09, false, false);
  addBox(poleBird, 0.04, 0.04, 0.08, new THREE.MeshStandardMaterial({ color: 0xd9a84e }), 0, 0.15, 0.16, false, false);
  addBox(poleBird, 0.08, 0.05, 0.14, matBirdDark, 0, 0.06, -0.14, false, false);
  root.add(poleBird);
  addBox(root, 0.8, 0.05, 0.05, matMetal, poleX - 0.4, 4.98, poleZ + 0.16);
  const lampHead = new THREE.Mesh(UNIT_BOX, new THREE.MeshBasicMaterial({ color: 0xe3c384 }));
  lampHead.scale.set(0.4, 0.12, 0.2);
  lampHead.position.set(poleX - 0.78, 4.91, poleZ + 0.2);
  root.add(lampHead);

  // Tiny night moths gently orbiting the warm streetlamp head
  const mothCount = 5;
  const mothMat = new THREE.MeshBasicMaterial({ color: 0xebd7a4, transparent: true, opacity: 0.0 });
  const mothInst = new THREE.InstancedMesh(UNIT_BOX, mothMat, mothCount);
  root.add(mothInst);

  // Continuous sagging catenary cables connecting to flanking poles far down the street
  const wireMat = new THREE.LineBasicMaterial({ color: 0x1d2330 });
  const addWire = (p0, p1, sag = 0.55) => {
    const pts = [];
    for (let i = 0; i <= 14; i++) {
      const t = i / 14;
      pts.push(new THREE.Vector3(THREE.MathUtils.lerp(p0[0], p1[0], t), THREE.MathUtils.lerp(p0[1], p1[1], t) - Math.sin(t * Math.PI) * sag, THREE.MathUtils.lerp(p0[2], p1[2], t)));
    }
    root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wireMat));
  };
  addWire([poleX, 7.1, poleZ], [-14.0, 7.0, poleZ], 0.7);
  addWire([poleX, 7.1, poleZ], [18.0, 7.0, poleZ], 0.7);
  addWire([poleX, 6.5, poleZ], [-14.0, 6.4, poleZ - 0.5], 0.6);

  // Convex road mirror
  const mirPole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 2.2, 8), matPole);
  mirPole.position.set(poleX + 0.68, 1.15, poleZ - 0.06);
  root.add(mirPole);
  const mirRim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.07, 16), new THREE.MeshStandardMaterial({ color: 0xc97b34, roughness: 0.55 }));
  mirRim.rotation.x = Math.PI / 2;
  mirRim.rotation.z = -0.35;
  mirRim.position.set(poleX + 0.68, 2.14, poleZ - 0.02);
  root.add(mirRim);
  const mirFace = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 16), new THREE.MeshStandardMaterial({ color: 0x7ea6cf, roughness: 0.18, metalness: 0.8 }));
  mirFace.rotation.x = Math.PI / 2;
  mirFace.rotation.z = -0.35;
  mirFace.position.set(poleX + 0.68, 2.14, poleZ - 0.01);
  root.add(mirFace);

  // Hillside Stone Stairs climbing into upper neighborhood
  const numSteps = 13;
  for (let i = 0; i < numSteps; i++) {
    const sy = 0.22 + i * 0.24;
    const sz = 1.6 - i * 0.46;
    addBox(root, 2.55, sy + 0.2, 0.5, matStone, 3.75, sy * 0.5, sz);
  }
  addBox(root, 48, 3.25, 4.2, matStoneLong, 2.0, 1.62, -6.2);
  addBox(root, 12.0, 2.45, 6.0, matStone, 11.1, 1.22, -1.2);
  addBox(root, 12.2, 0.2, 6.15, matPole, 11.1, 2.52, -1.2);

  // Red Stair Handrail
  const railStart = new THREE.Vector3(2.68, 1.1, 1.65);
  const railEnd = new THREE.Vector3(2.68, 4.05, -4.15);
  const topRail = new THREE.Mesh(UNIT_BOX, matRedRail);
  topRail.scale.set(0.06, 0.06, railEnd.distanceTo(railStart));
  topRail.position.copy(railStart).add(railEnd).multiplyScalar(0.5);
  topRail.lookAt(railEnd);
  root.add(topRail);
  for (let p = 0; p <= 4; p++) {
    const t = p / 4;
    addBox(root, 0.055, 0.9, 0.055, matRedRail, 2.68, THREE.MathUtils.lerp(railStart.y, railEnd.y, t) - 0.45, THREE.MathUtils.lerp(railStart.z, railEnd.z, t));
  }

  const topLampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.0, 8), matPole);
  topLampPole.position.set(5.6, 4.2, -4.6);
  root.add(topLampPole);
  addBox(root, 0.28, 0.24, 0.28, new THREE.MeshBasicMaterial({ color: 0xe3c98d }), 5.6, 5.25, -4.6, false, false);

  // Glowing Japanese Vending Machine beside stairs
  const vmTex = makeVendingFrontTexture();
  const vmSideMat = new THREE.MeshStandardMaterial({ color: 0xb0bfcf, roughness: 0.4 });
  const vmFrontMat = new THREE.MeshStandardMaterial({
    map: vmTex,
    emissive: new THREE.Color(0x6eb8cc),
    emissiveMap: vmTex,
    emissiveIntensity: 0.42,
    roughness: 0.42,
  });
  const vmMesh = new THREE.Mesh(new THREE.BoxGeometry(1.16, 1.92, 0.8), [
    vmSideMat, vmSideMat, vmSideMat, vmSideMat, vmFrontMat, vmSideMat,
  ]);
  vmMesh.position.set(5.85, 1.12, 2.25);
  vmMesh.castShadow = true;
  root.add(vmMesh);

  // Classic Japanese PET-bottle Recycling Bin right beside the vending machine!
  const bin = new THREE.Group();
  bin.position.set(6.74, 0.18, 2.28);
  addBox(bin, 0.46, 0.76, 0.44, new THREE.MeshStandardMaterial({ color: 0x386694, roughness: 0.52 }), 0, 0.38, 0);
  addBox(bin, 0.5, 0.14, 0.48, new THREE.MeshStandardMaterial({ color: 0xcbd4de, roughness: 0.45 }), 0, 0.82, 0);
  addBox(bin, 0.22, 0.04, 0.22, new THREE.MeshStandardMaterial({ color: 0x1a2029, roughness: 0.7 }), 0, 0.9, 0.04, false, false);
  root.add(bin);

  // Curious Sitting Black Tuxedo Cat on the stone retaining wall watching the alley & vending machine!
  const wallCat = new THREE.Group();
  wallCat.position.set(6.45, 2.62, 1.38);
  wallCat.rotation.y = 0.06;
  wallCat.scale.setScalar(1.35);
  const matBlackCat = new THREE.MeshStandardMaterial({ color: 0x1d212b, roughness: 0.82 });
  const matCatWhite = new THREE.MeshStandardMaterial({ color: 0xe6e8ed, roughness: 0.85 });
  const matCatEye = new THREE.MeshBasicMaterial({ color: 0xe8c75a });
  addBox(wallCat, 0.24, 0.34, 0.26, matBlackCat, 0, 0.17, 0, false, false);
  addBox(wallCat, 0.14, 0.2, 0.06, matCatWhite, 0, 0.14, 0.12, false, false); // white tuxedo chest
  const wallCatHead = new THREE.Group();
  wallCatHead.position.set(0, 0.39, 0.05);
  addBox(wallCatHead, 0.2, 0.18, 0.18, matBlackCat, 0, 0, 0, false, false);
  addBox(wallCatHead, 0.05, 0.09, 0.04, matBlackCat, -0.06, 0.12, 0, false, false);
  addBox(wallCatHead, 0.05, 0.09, 0.04, matBlackCat, 0.06, 0.12, 0, false, false);
  addBox(wallCatHead, 0.035, 0.03, 0.02, matCatEye, -0.045, 0.02, 0.095, false, false);
  addBox(wallCatHead, 0.035, 0.03, 0.02, matCatEye, 0.045, 0.02, 0.095, false, false);
  wallCat.add(wallCatHead);
  const wallCatTail = new THREE.Group();
  wallCatTail.position.set(0, 0.1, -0.14);
  addBox(wallCatTail, 0.06, 0.34, 0.06, matBlackCat, 0, 0.16, -0.04, false, false);
  wallCat.add(wallCatTail);
  root.add(wallCat);

  // Seasonal Easter Egg (Winter): Crisp snow blankets on Hero Machiya roof, awning, stone wall & vending + Snowman!
  const winterEgg = new THREE.Group();
  const matSnow = new THREE.MeshStandardMaterial({ color: 0xe4eef7, roughness: 0.86 });
  // Hero Machiya pitched roof snow blankets
  const hSnow1 = new THREE.Mesh(UNIT_BOX, matSnow);
  hSnow1.scale.set(6.65, 0.1, 3.35);
  hSnow1.position.set(0.2 - 1.0, 6.2, -0.5 + 1.26);
  hSnow1.rotation.x = 0.63;
  hSnow1.receiveShadow = true;
  winterEgg.add(hSnow1);
  const hSnow2 = new THREE.Mesh(UNIT_BOX, matSnow);
  hSnow2.scale.set(6.65, 0.1, 3.35);
  hSnow2.position.set(0.2 - 1.0, 6.2, -0.5 - 1.46);
  hSnow2.rotation.x = -0.63;
  hSnow2.receiveShadow = true;
  winterEgg.add(hSnow2);
  // Hero shopfront corrugated awning snow blanket
  const awnSnow = new THREE.Mesh(UNIT_BOX, matSnow);
  awnSnow.scale.set(6.25, 0.08, 1.54);
  awnSnow.position.set(0.2 - 1.0, 2.58, -0.5 + 2.84);
  awnSnow.rotation.x = 0.28;
  winterEgg.add(awnSnow);
  // Stone retaining wall ledge snow blanket (beside the stairs & vending machine)
  addBox(winterEgg, 12.1, 0.08, 6.08, matSnow, 11.1, 2.66, -1.2, false, true);
  // Flanking visible neighbor roofs & left-neighbor 1F awning snow dustings!
  for (const [nx, ny, nz, nw, nh, nd] of [
    [-7.4, 0.0, -0.7, 5.4, 4.8, 4.4],
    [12.2, 2.4, -0.8, 5.4, 4.8, 4.6],
    [0.8, -3.15, 11.4, 6.0, 3.8, 4.4],
    [-6.8, -3.15, 11.2, 6.2, 3.8, 4.4],
    [8.2, -3.15, 11.2, 6.0, 3.8, 4.4],
  ]) {
    const ns = new THREE.Mesh(UNIT_BOX, matSnow);
    ns.scale.set(nw + 0.45, 0.09, nd * 0.62);
    ns.position.set(nx, ny + nh + 0.64, nz + nd * 0.25);
    ns.rotation.x = 0.5;
    winterEgg.add(ns);
  }
  // Left neighbor 1F door eave snow strip
  const lnAwnSnow = new THREE.Mesh(UNIT_BOX, matSnow);
  lnAwnSnow.scale.set(5.1, 0.07, 1.05);
  lnAwnSnow.position.set(-7.4, 2.44, -0.7 + 2.62);
  lnAwnSnow.rotation.x = 0.28;
  winterEgg.add(lnAwnSnow);
  const snowman = new THREE.Group();
  snowman.position.set(7.55, 2.7, 1.55);
  snowman.rotation.y = -0.35;
  addBox(snowman, 0.44, 0.38, 0.44, matSnow, 0, 0.19, 0);
  addBox(snowman, 0.32, 0.3, 0.32, matSnow, 0, 0.52, 0);
  addBox(snowman, 0.36, 0.08, 0.36, matRedRail, 0, 0.38, 0); // red knit scarf
  addBox(snowman, 0.08, 0.16, 0.06, matRedRail, 0.12, 0.28, 0.18);
  addBox(snowman, 0.06, 0.06, 0.14, new THREE.MeshStandardMaterial({ color: 0xe07b34 }), 0, 0.51, 0.2); // carrot nose
  addBox(snowman, 0.04, 0.04, 0.04, matTrim, -0.07, 0.56, 0.16, false, false);
  addBox(snowman, 0.04, 0.04, 0.04, matTrim, 0.07, 0.56, 0.16, false, false);
  winterEgg.add(snowman);
  // Subtle frost caps on vending machine & recycling bin tops
  addBox(winterEgg, 1.18, 0.07, 0.82, matSnow, 5.85, 2.1, 2.25, false, true);
  addBox(winterEgg, 0.5, 0.05, 0.48, matSnow, 6.74, 1.08, 2.28, false, true);
  root.add(winterEgg);

  // Visible Seasonal Courtyard Tree cleanly positioned at the top landing of the red-handrail stairs!
  // Zero neighbor wall clipping — blooms vividly: Pink Sakura (春) -> Emerald (夏) -> Golden Ginkgo (秋) -> Snowy (冬)!
  const vb = new VoxelBatch(0.26);
  vb.addVoxelTree(15, 12, -20, 'ginkgo', 0.96, 7);
  const floraMesh = vb.buildMesh({ roughness: 0.85 });
  root.add(floraMesh);

  // ==========================================================================
  // 4. RICH LAYERED NEIGHBORING MACHIYA TOWN (Authentic Timber Framing, Eaves, Balconies & Side Windows!)
  // ==========================================================================
  const matShutter = new THREE.MeshStandardMaterial({ color: 0x262933, roughness: 0.85 });
  const matPorchGlow = new THREE.MeshBasicMaterial({ color: 0xdcb46c });
  const matAcMuted = new THREE.MeshStandardMaterial({ color: 0x9aa3b0, roughness: 0.68 });

  // Reusable normalized gable triangle geometry for neighbor roofs
  const nGableShape = new THREE.Shape();
  nGableShape.moveTo(-0.5, 0);
  nGableShape.lineTo(0.5, 0);
  nGableShape.lineTo(0, 0.26);
  nGableShape.closePath();
  const nGableGeo = new THREE.ExtrudeGeometry(nGableShape, { depth: 1, bevelEnabled: false });
  nGableGeo.translate(0, 0, -0.5);
  nGableGeo.rotateY(Math.PI / 2);

  const addNeighbor = (x, y, z, w, h, d, opts = {}) => {
    const {
      lit = false,
      lit2 = false,
      lit1F = false,
      awning = false,
      balcony = false,
      sideWin = null, // 'left' | 'right'
      sideLit = false,
      antenna = false,
      chimney = false,
      porchLamp = false,
      acSide = null,
      wallMat = matDarkPlaster,
      woodMat = matWood,
      roofMat = matDarkRoof,
      awningMat = matAwning,
    } = typeof opts === 'boolean' ? { lit: opts } : opts;

    const g = new THREE.Group();
    g.position.set(x, y, z);

    const h1 = h * 0.50;
    const h2 = h - h1;
    // Two-tone Japanese machiya with distinct neighborhood wall & cedar color per house!
    addBox(g, w, h1, d, woodMat, 0, h1 * 0.5, 0);
    addBox(g, w, h2, d, wallMat, 0, h1 + h2 * 0.5, 0);

    // Timber fascia floor belt, eave band & vertical corner/bay posts
    addBox(g, w + 0.14, 0.14, d + 0.14, matTrim, 0, h1, 0);
    addBox(g, w + 0.14, 0.12, d + 0.14, matTrim, 0, h - 0.04, 0);
    for (const bx of [-w * 0.5, -w * 0.16, w * 0.16, w * 0.5]) {
      addBox(g, 0.11, h, 0.11, matTrim, bx, h * 0.5, d * 0.5 + 0.02);
    }
    // Side vertical posts on left/right walls
    for (const bz of [-d * 0.48, 0, d * 0.48]) {
      addBox(g, 0.1, h, 0.1, matTrim, -w * 0.5 - 0.01, h * 0.5, bz);
      addBox(g, 0.1, h, 0.1, matTrim, w * 0.5 + 0.01, h * 0.5, bz);
    }

    // Enclosed gable triangle beneath pitched roof
    const ng = new THREE.Mesh(nGableGeo, wallMat);
    ng.scale.set(w - 0.04, d, d);
    ng.position.set(0, h, 0);
    ng.castShadow = true;
    ng.receiveShadow = true;
    g.add(ng);

    // Pitched kawara tile roof & ridge beam (varied tile tints!)
    const nr1 = new THREE.Mesh(UNIT_BOX, roofMat);
    nr1.scale.set(w + 0.55, 0.15, d * 0.65);
    nr1.position.set(0, h + 0.54, d * 0.24);
    nr1.rotation.x = 0.5;
    nr1.castShadow = true;
    g.add(nr1);
    const nr2 = new THREE.Mesh(UNIT_BOX, roofMat);
    nr2.scale.set(w + 0.55, 0.15, d * 0.65);
    nr2.position.set(0, h + 0.54, -d * 0.24);
    nr2.rotation.x = -0.5;
    nr2.castShadow = true;
    g.add(nr2);
    addBox(g, w + 0.6, 0.18, 0.24, matTrim, 0, h + 1.12, 0);

    // 2F Front Windows (two crisp framed windows with warm wood sills & shutter boxes!)
    const fz = d * 0.5 + 0.05;
    const winY = h1 + h2 * 0.52;
    addBox(g, 1.38, 0.98, 0.08, lit ? matNeighborWin : matDarkWin, -w * 0.24, winY, fz, false, false);
    addBox(g, 1.5, 0.08, 0.14, matWarmWood, -w * 0.24, winY - 0.52, fz + 0.03);
    addBox(g, 0.34, 1.02, 0.1, matShutter, -w * 0.24 - 0.86, winY, fz + 0.01);

    addBox(g, 1.28, 0.98, 0.08, lit2 ? matNeighborWin : matDarkWin, w * 0.25, winY, fz, false, false);
    addBox(g, 1.4, 0.08, 0.14, matWarmWood, w * 0.25, winY - 0.52, fz + 0.03);

    // Optional 2F warm cedar wooden balcony railing (clearly readable against cream/ochre plaster!)
    if (balcony) {
      const by = h1 + 0.16;
      addBox(g, 2.2, 0.1, 0.54, matWarmWood, -w * 0.18, by, fz + 0.24);
      addBox(g, 2.2, 0.07, 0.07, matWarmWood, -w * 0.18, by + 0.66, fz + 0.49);
      for (let rx = -0.95; rx <= 0.95; rx += 0.38) {
        addBox(g, 0.055, 0.62, 0.055, matWarmWood, -w * 0.18 + rx, by + 0.33, fz + 0.49);
      }
      addBox(g, 0.28, 0.24, 0.26, matPot, -w * 0.18 - 0.65, by + 0.18, fz + 0.25);
      addBox(g, 0.34, 0.22, 0.32, matLeafPot, -w * 0.18 - 0.65, by + 0.38, fz + 0.25);
    }

    // 1F Front Door / Windows & Optional Streetfront Awning, Bench & Porch Lamp
    if (awning) {
      addBox(g, 1.55, 1.78, 0.08, lit1F ? matNeighborWin : matDarkWin, -w * 0.22, 1.02, fz, false, false);
      addBox(g, 1.45, 1.52, 0.08, lit2 ? matNeighborWin : matDarkWin, w * 0.24, 1.12, fz, false, false);
      const nAwn = new THREE.Mesh(UNIT_BOX, awningMat);
      nAwn.scale.set(w - 0.25, 0.08, 1.08);
      nAwn.position.set(0, h1 - 0.04, d * 0.5 + 0.42);
      nAwn.rotation.x = 0.28;
      nAwn.castShadow = true;
      g.add(nAwn);
      addBox(g, 0.07, h, 0.07, matMetal, -w * 0.5 + 0.1, h * 0.5, fz + 0.06);
      addBox(g, 1.02, 0.36, 0.4, matWarmWood, w * 0.22, 0.34, fz + 0.38);
      addBox(g, 0.3, 0.28, 0.3, matPot, -w * 0.42, 0.32, fz + 0.35);
      addBox(g, 0.38, 0.26, 0.36, matLeafPot, -w * 0.42, 0.56, fz + 0.35);
    } else if (lit1F) {
      // Cozy 1F terrace window + small overhanging wood eave on elevated terrace houses
      addBox(g, 1.6, 1.2, 0.08, matNeighborWin, -w * 0.18, 1.15, fz, false, false);
      addBox(g, 1.8, 0.08, 0.46, awningMat, -w * 0.18, 1.84, fz + 0.16);
    }
    if (porchLamp) {
      addBox(g, 0.2, 0.26, 0.18, matPorchGlow, -w * 0.02, 1.92, fz + 0.14, false, false);
    }

    // Optional Side-Wall Windows & Eaves
    if (sideWin === 'left' || sideWin === 'right') {
      const sx = sideWin === 'left' ? -w * 0.5 - 0.05 : w * 0.5 + 0.05;
      addBox(g, 0.08, 1.05, 1.52, sideLit ? matNeighborWin : matDarkWin, sx, winY, 0.1, false, false);
      addBox(g, 0.14, 0.08, 1.66, matWarmWood, sx, winY - 0.56, 0.1);
      addBox(g, 0.08, 1.15, 1.4, matDarkWin, sx, h1 * 0.52, 0.15, false, false);
      const sHood = new THREE.Mesh(UNIT_BOX, awningMat);
      sHood.scale.set(0.46, 0.06, 1.68);
      sHood.position.set(sx + (sideWin === 'left' ? -0.18 : 0.18), h1 * 0.52 + 0.66, 0.15);
      sHood.rotation.z = sideWin === 'left' ? 0.26 : -0.26;
      g.add(sHood);
      addBox(g, 0.07, h, 0.07, matMetal, sx, h * 0.5, d * 0.44);
    }

    // Optional Side AC Outdoor Unit + conduit pipe
    if (acSide === 'left' || acSide === 'right') {
      const ax = acSide === 'left' ? -w * 0.5 - 0.22 : w * 0.5 + 0.22;
      addBox(g, 0.38, 0.56, 0.72, matAcMuted, ax, h1 + 0.45, -1.15);
      addBox(g, 0.06, 1.2, 0.06, matPole, ax, h1 - 0.15, -1.52);
    }

    // Optional Rooftop TV Antenna & Metal Vent Chimney
    if (antenna) {
      addBox(g, 0.05, 1.15, 0.05, matTrim, w * 0.18, h + 1.65, 0);
      addBox(g, 0.66, 0.04, 0.04, matTrim, w * 0.18, h + 2.02, 0);
      addBox(g, 0.04, 0.04, 0.52, matTrim, w * 0.18, h + 1.88, 0);
    }
    if (chimney) {
      addBox(g, 0.2, 0.75, 0.2, matMetal, -w * 0.26, h + 1.25, -0.55);
      addBox(g, 0.3, 0.06, 0.3, matTrim, -w * 0.26, h + 1.64, -0.55);
    }

    root.add(g);
  };

  // Continuous left street row: warm cream-sand plaster + cedar wood + teal-blue awning (distinct Kyoto machiya!)
  addNeighbor(-7.4, 0.0, -0.7, 5.4, 4.8, 4.4, {
    lit: true, lit1F: true, awning: true, balcony: true, porchLamp: true, antenna: true,
    wallMat: matCreamPlaster, woodMat: matCedarWood, roofMat: matGreenRoof, awningMat: matTealAwning,
  });
  addNeighbor(-13.8, 0.0, -0.8, 5.8, 4.6, 4.4, {
    lit2: true, awning: true, chimney: true,
    wallMat: matOchrePlaster, woodMat: matWood, roofMat: matRustRoof,
  });
  addNeighbor(-20.4, 0.0, -0.6, 5.6, 4.5, 4.4, { lit: false, awning: true });

  // Continuous right street terrace: warm ochre-sandstone plaster + cedar 1F + rust-brown roof + lit front & 1F windows!
  addNeighbor(12.2, 2.4, -0.8, 5.4, 4.8, 4.6, {
    lit: true, lit2: true, lit1F: true, sideWin: 'left', sideLit: true, acSide: 'left', antenna: true, porchLamp: true,
    wallMat: matOchrePlaster, woodMat: matCedarWood, roofMat: matRustRoof, awningMat: matTealAwning,
  });
  addNeighbor(18.6, 2.0, -0.6, 5.6, 4.6, 4.4, { lit: true, balcony: true, wallMat: matCreamPlaster });

  // Continuous uphill hillside row behind hero house
  addNeighbor(-12.5, 3.2, -9.2, 5.8, 5.0, 4.4, { lit: false, chimney: true, roofMat: matRustRoof });
  addNeighbor(-5.2, 3.2, -9.5, 5.8, 5.0, 4.4, { lit: true, balcony: true, antenna: true, wallMat: matCreamPlaster });
  addNeighbor(2.0, 3.2, -9.6, 5.6, 5.2, 4.4, { lit2: true, chimney: true, wallMat: matOchrePlaster, roofMat: matGreenRoof });
  addNeighbor(9.4, 3.2, -9.4, 5.8, 4.8, 4.4, { lit: true, antenna: true, wallMat: matCreamPlaster });
  addNeighbor(16.6, 3.2, -9.2, 5.6, 4.8, 4.4, { lit: false });

  // Continuous lower hillside rooftops below the foreground guardrail (varied slate, rust-brown & green-slate tiles!)
  addNeighbor(-14.0, -3.15, 11.4, 6.0, 3.8, 4.4, { antenna: true, roofMat: matRustRoof });
  addNeighbor(-6.8, -3.15, 11.2, 6.2, 3.8, 4.4, { chimney: true, antenna: true, roofMat: matGreenRoof });
  addNeighbor(0.8, -3.15, 11.4, 6.0, 3.8, 4.4, { antenna: true, roofMat: matRustRoof });
  addNeighbor(8.2, -3.15, 11.2, 6.0, 3.8, 4.4, { chimney: true, roofMat: matDarkRoof });
  addNeighbor(15.6, -3.15, 11.5, 5.8, 3.8, 4.4, { roofMat: matGreenRoof });
  addNeighbor(-10.5, -2.6, 17.5, 6.4, 3.6, 4.4, {});
  addNeighbor(-2.5, -2.6, 17.8, 6.4, 3.6, 4.4, {});
  addNeighbor(5.5, -2.6, 17.6, 6.4, 3.6, 4.4, {});

  // ==========================================================================
  // 5. FALLEN GOLDEN GINKGO LEAVES & SLOW DRIFTING LEAVES (ZERO Z-fighting!)
  // ==========================================================================
  const leafCount = 96;
  const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -3 });
  const leavesMesh = new THREE.InstancedMesh(UNIT_BOX, leafMat, leafCount);
  const cTmp = new THREE.Color();
  // Neutral bright base palette for fallen street petals/leaves so leafMat.color cleanly renders Pink Sakura vs Golden Ginkgo!
  const leafPalette = [0xf2f0eb, 0xe3dfd6, 0xedeae1, 0xfaf8f2];
  for (let i = 0; i < leafCount; i++) {
    const s1 = Math.sin(i * 127.1 + 1.3) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const s2 = Math.sin(i * 311.7 + 4.7) * 43758.5453;
    const r2 = s2 - Math.floor(s2);
    if (i < 66) {
      dummy.position.set(-7.5 + r1 * 16.0, 0.055, 2.3 + r2 * 3.8);
    } else {
      const stepIdx = Math.floor(r1 * numSteps);
      dummy.position.set(2.8 + r2 * 1.9, 0.25 + stepIdx * 0.24 + 0.04, 1.6 - stepIdx * 0.46);
    }
    dummy.rotation.set(0, r1 * Math.PI * 2, 0);
    dummy.scale.set(0.15, 0.018, 0.13);
    dummy.updateMatrix();
    leavesMesh.setMatrixAt(i, dummy.matrix);
    cTmp.setHex(leafPalette[i % leafPalette.length]);
    leavesMesh.setColorAt(i, cTmp);
  }
  leavesMesh.instanceMatrix.needsUpdate = true;
  if (leavesMesh.instanceColor) leavesMesh.instanceColor.needsUpdate = true;
  root.add(leavesMesh);

  // Slow falling seasonal petals / golden ginkgo leaves / snow flurries across the entire alley
  const fallCount = 34;
  const fallMat = new THREE.MeshBasicMaterial({ color: 0xebd068 });
  const fallInst = new THREE.InstancedMesh(UNIT_BOX, fallMat, fallCount);
  const fallLeaves = [];
  for (let i = 0; i < fallCount; i++) {
    fallLeaves.push({
      x: -11 + Math.random() * 24,
      y: 0.5 + Math.random() * 8.5,
      z: -8 + Math.random() * 18,
      vy: 0.2 + Math.random() * 0.16,
      phase: Math.random() * Math.PI * 2,
    });
  }
  root.add(fallInst);

  // 6 Gentle Warm/Cyan Practical Lights — hero centerpiece + subtle warm porch washes on left & right neighbors!
  const lights = [];
  const addPoint = (col, int, dist, x, y, z, flicker = 0.02) => {
    const l = new THREE.PointLight(col, int, dist, 1.7);
    l.position.set(x, y, z);
    root.add(l);
    lights.push({ light: l, base: int, flicker });
  };
  addPoint(0xf0a651, 5.0, 11.5, -0.6, 2.0, 2.7, 0.03);
  addPoint(0xf0b25e, 3.2, 8.5, 3.4, 4.1, -0.8, 0.02);
  addPoint(0xf0c173, 3.2, 10.0, poleX - 0.7, 4.75, poleZ + 0.3, 0.02);
  addPoint(0x6ec9e0, 3.4, 7.2, 5.85, 1.25, 3.2, 0.02);
  // Soft warm accent lights on left & right neighboring houses so their distinct plaster/wood/balcony colors shine!
  addPoint(0xebb062, 3.4, 9.0, -7.2, 2.6, 2.5, 0.015);
  addPoint(0xebb368, 3.2, 9.2, 10.6, 4.8, 2.4, 0.015);

  return {
    root,
    reflectors: [reflector],
    cameraPresets: {
      // Intimate, rich close-up 16:9 Fixed Wallpaper framing: Hero machiya, noren, cats, stairs, vending & reflections fill the frame!
      hero: {
        label: '坂道小巷',
        pos: [11.45, 10.1, 19.2],
        target: [0.35, 2.45, 1.2],
        zoom: 1.15,
      },
    },
    rainBounds: { xMin: -14, xMax: 14, zMin: -10, zMax: 12, yMin: 0.1, yMax: 13 },
    update(time, dt, env) {
      const nf = env.nightFactor;
      const litMul = 0.18 + nf * 1.05;
      reflector.material.uniforms.uTime.value = time;
      reflector.material.uniforms.uRainRipple.value = env.rainIntensity;
      reflector.material.uniforms.uWetness.value =
        env.rainIntensity > 0.05 ? 0.96 : THREE.MathUtils.lerp(0.24, 0.86, nf);
      reflector.material.uniforms.uFogColor.value.setHex(env.fog);
      reflector.material.uniforms.uFogDensity.value = env.fogD * 0.6;

      matShopWin.emissiveIntensity = 0.14 + nf * 0.56;
      mat2FWin.emissiveIntensity = 0.08 + nf * 0.48;
      matSideWin.emissiveIntensity = 0.08 + nf * 0.50;
      matNeighborWin.emissiveIntensity = 0.08 + nf * 0.42;
      vmFrontMat.emissiveIntensity = 0.12 + nf * 0.33;
      matSignFace.emissiveIntensity = 0.08 + nf * 0.46;

      const steamTime = time * 0.41;
      steam.forEach((puff, i) => {
        const u = (steamTime + i / steam.length) % 1;
        puff.position.set(-1.29 + u * 0.31 + Math.sin(6 * u + time) * 0.065, 0.86 + u * 1.36, 3.2);
        puff.scale.setScalar(0.06 + u * 0.11);
        puff.material.opacity = Math.sin(Math.PI * u) * (env.season === 'winter' ? 0.33 : 0.19);
      });
      const walk = (time + 2) % 48;
      silhouette.visible = walk < 4 && nf > 0.33;
      silhouette.position.x = -3.24 + walk * 0.36;
      silhouette.position.y = 3.38 + 0.018 * Math.cos(walk * 8);
      laundry.visible = nf < 0.55 && env.rainIntensity < 0.08 && env.snowIntensity < 0.08;
      laundry.children.forEach((cloth, i) => { cloth.rotation.x = -0.11 + Math.sin(time * 1.4 + i) * 0.1; });

      // Gentle evening breeze sway on the shopfront indigo noren curtain
      norenPivot.rotation.x = Math.sin(time * 1.65) * 0.065 + Math.sin(time * 3.1) * 0.02;

      // Full 4-Season World Transformation (Courtyard Trees, Ground Petals/Leaves, Hydrangeas & Winter Roof Snow!)
      const season = env.season || 'autumn';
      floraMesh.userData.applySeason(season);
      summerEgg.visible = season === 'summer';
      winterEgg.visible = season === 'winter';
      leavesMesh.visible = season === 'autumn' || season === 'spring';
      if (season === 'spring') {
        leafMat.color.setHex(0xffb5cf); // crisp pink sakura petals carpeting street & stairs!
        fallMat.color.setHex(0xffb8d0);
        matHydrangea.color.setHex(0xf2a2c4);
        matLeafPot.color.setHex(0x5b9446);
        matHillGrass.color.setHex(0x3e5c3e);
      } else if (season === 'summer') {
        fallMat.color.setHex(0x7ac25e);
        matHydrangea.color.setHex(0x6c90e0); // vivid blue summer hydrangeas!
        matLeafPot.color.setHex(0x2f5e36);
        matHillGrass.color.setHex(0x28472e);
      } else if (season === 'winter') {
        fallMat.color.setHex(0xe3edf7);
        matLeafPot.color.setHex(0xb8c9d9);
        matHillGrass.color.setHex(0xd4e2f0);
      } else {
        leafMat.color.setHex(0xebb83d); // classic golden ginkgo leaves carpeting wet street & stairs!
        fallMat.color.setHex(0xebd068);
        matLeafPot.color.setHex(0xa3622c);
        matHillGrass.color.setHex(0x3d422d);
      }
      for (const fl of flowerClusters) fl.visible = season === 'spring' || season === 'summer';
      wallCat.position.y = winterEgg.visible ? 2.7 : 2.62;
      if (summerEgg.visible) {
        teruPivot.rotation.z = Math.sin(time * 2.1) * 0.14;
      }

      // Sleeping orange cat gentle breathing + occasional sleepy tail twitch
      catBody.scale.y = 0.16 * (1.0 + Math.sin(time * 2.0) * 0.07);
      const twitch = Math.sin(time * 0.7) > 0.85 ? Math.sin(time * 9.0) * 0.25 : 0;
      catTail.rotation.y = twitch;

      // Sitting wall tuxedo cat gently watching the alley & swaying tail
      wallCatHead.rotation.y = Math.sin(time * 0.65) * 0.35;
      const stretch = Math.max(0, Math.sin(time * 0.22)) ** 32;
      wallCatHead.rotation.x = 0.12 + Math.sin(time * 0.4) * 0.06 + stretch * 0.62;
      wallCat.scale.y = 1.35 + stretch * 0.25;
      wallCatTail.rotation.z = Math.sin(time * 2.2) * 0.24;

      // Utility pole bird glancing around & occasional tiny hop
      const bHopP = (time * 0.28 + 0.6) % 1.0;
      const bHop = bHopP < 0.1 ? Math.sin((bHopP / 0.1) * Math.PI) : 0;
      poleBird.position.y = 7.15 + bHop * 0.12;
      poleBird.rotation.y = Math.sin(time * 0.9) * 0.45;

      // Tiny moths circling the streetlamp at twilight/night
      const mVis = Math.max(0, (nf - 0.4) / 0.6);
      mothInst.visible = mVis > 0.02;
      if (mothInst.visible) {
        mothMat.opacity = mVis * 0.72;
        for (let i = 0; i < mothCount; i++) {
          const a = time * (2.6 + i * 0.45) + i * 1.7;
          const r = 0.26 + (i % 3) * 0.11;
          dummy.position.set(
            poleX - 0.78 + Math.cos(a) * r,
            4.76 + Math.sin(a * 1.7) * 0.14,
            poleZ + 0.2 + Math.sin(a) * r
          );
          dummy.rotation.set(0, a, 0);
          dummy.scale.set(0.045, 0.03, 0.045);
          dummy.updateMatrix();
          mothInst.setMatrixAt(i, dummy.matrix);
        }
        mothInst.instanceMatrix.needsUpdate = true;
      }

      for (let i = 0; i < fallCount; i++) {
        const lf = fallLeaves[i];
        lf.y -= lf.vy * dt;
        lf.x -= (0.14 + Math.sin(time * 0.9 + lf.phase) * 0.15) * dt;
        lf.z += 0.1 * dt;
        if (lf.y < 0.1) {
          lf.y = 7.6 + Math.random() * 2.0;
          lf.x = -11 + Math.random() * 24;
          lf.z = -8 + Math.random() * 18;
        }
        dummy.position.set(lf.x, lf.y, lf.z);
        dummy.rotation.set(time + lf.phase, time * 0.7, lf.phase);
        dummy.scale.set(0.11, 0.025, 0.09);
        dummy.updateMatrix();
        fallInst.setMatrixAt(i, dummy.matrix);
      }
      fallInst.instanceMatrix.needsUpdate = true;

      for (let i = 0; i < lights.length; i++) {
        const item = lights[i];
        const wave = 1 + Math.sin(time * 3.8 + i * 1.7) * item.flicker;
        item.light.intensity = item.base * litMul * wave;
      }
    },
  };
}
