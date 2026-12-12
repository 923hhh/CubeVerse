import * as THREE from 'three';

const UNIT_BOX = new THREE.BoxGeometry(1, 1, 1);

function hash3(x, y, z) {
  const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

/**
 * High-speed Uniform Voxel Batcher (MagicaVoxel / Image-3 aesthetic!).
 * Accumulates crisp uniform 1x1x1 cubes snapped on a fine 3D voxel grid,
 * applies subtle per-voxel top-lit / bottom-shaded tinting, and bakes everything
 * into ONE single InstancedMesh draw call!
 */
export const SEASON_PALETTES = {
  spring: {
    canopy: { top: 0xffe8f2, mid: 0xffb3cf, low: 0xe37da5, deep: 0xb5537c },
    canopy_alt: { top: 0xfff0f6, mid: 0xffc4db, low: 0xeb8fb3, deep: 0xbf6389 },
    // Fresh sunlit tender spring-sprout spires (bright vivid spring lime-green!)
    pine: { top: 0xa2db69, mid: 0x62a84c, low: 0x407a39, deep: 0x285229 },
    ground: { top: 0x628c50, mid: 0x527a44, low: 0x45693a, deep: 0x395730 },
  },
  summer: {
    canopy: { top: 0x7ac252, mid: 0x4c913b, low: 0x2f6b2b, deep: 0x1e4a20 },
    canopy_alt: { top: 0x94cf5d, mid: 0x5ea342, low: 0x3b7830, deep: 0x255424 },
    // Deep, cool, lush midsummer emerald-teal Japanese cedar spires
    pine: { top: 0x2e7a52, mid: 0x1c593f, low: 0x123d30, deep: 0x0b2621 },
    ground: { top: 0x47733e, mid: 0x3a6134, low: 0x2f522b, deep: 0x254223 },
  },
  autumn: {
    canopy: { top: 0xff7b42, mid: 0xd93226, low: 0x9e1b22, deep: 0x5c1019 },
    canopy_alt: { top: 0xffe670, mid: 0xf2b632, low: 0xcf781f, deep: 0x823f16 },
    // Noble evergreen shrine Sugi cedars & pines (deep emerald-pine contrasting vividly with fiery autumn maples!)
    pine: { top: 0x438a62, mid: 0x296346, low: 0x1a4533, deep: 0x0f2b21 },
    ground: { top: 0x696d42, mid: 0x575c38, low: 0x474c2f, deep: 0x3a3e27 },
  },
  winter: {
    canopy: { top: 0xf0f6fc, mid: 0xd2dfed, low: 0x90a1b5, deep: 0x534c52 },
    canopy_alt: { top: 0xeaf2fa, mid: 0xc5d5e6, low: 0x8294a8, deep: 0x4c454a },
    // Crisp snow-blanketed winter conifer spires
    pine: { top: 0xf0f6fc, mid: 0xc2d4e6, low: 0x344f54, deep: 0x192b33 },
    ground: { top: 0xe2ecf5, mid: 0xd4e1ed, low: 0xbac9d9, deep: 0x9eb0c4 },
  },
};

function applyJitter(hex, ix, iy, iz, jitter) {
  let c = typeof hex === 'string' ? parseInt(hex.replace('#', ''), 16) : hex;
  if (jitter > 0) {
    const h = (hash3(ix, iy, iz) - 0.5) * 2 * jitter;
    const r = THREE.MathUtils.clamp(Math.round(((c >> 16) & 255) * (1 + h)), 0, 255);
    const g = THREE.MathUtils.clamp(Math.round(((c >> 8) & 255) * (1 + h)), 0, 255);
    const b = THREE.MathUtils.clamp(Math.round((c & 255) * (1 + h)), 0, 255);
    c = (r << 16) | (g << 8) | b;
  }
  return c;
}

export class VoxelBatch {
  constructor(voxelSize = 0.28) {
    this.s = voxelSize;
    this.map = new Map();
  }

  set(gx, gy, gz, hex, jitter = 0.04, role = null, tier = 'mid') {
    const ix = Math.round(gx);
    const iy = Math.round(gy);
    const iz = Math.round(gz);
    const key = `${ix},${iy},${iz}`;
    const c = applyJitter(hex, ix, iy, iz, jitter);
    this.map.set(key, { x: ix, y: iy, z: iz, hex: c, jitter, role, tier });
  }

  clear(gx, gy, gz) {
    this.map.delete(`${Math.round(gx)},${Math.round(gy)},${Math.round(gz)}`);
  }

  has(gx, gy, gz) {
    return this.map.has(`${Math.round(gx)},${Math.round(gy)},${Math.round(gz)}`);
  }

  box(x0, y0, z0, x1, y1, z1, hex, jitter = 0.04, role = null, tier = 'mid') {
    const ax = Math.min(Math.round(x0), Math.round(x1));
    const bx = Math.max(Math.round(x0), Math.round(x1));
    const ay = Math.min(Math.round(y0), Math.round(y1));
    const by = Math.max(Math.round(y0), Math.round(y1));
    const az = Math.min(Math.round(z0), Math.round(z1));
    const bz = Math.max(Math.round(z0), Math.round(z1));
    for (let z = az; z <= bz; z++) {
      for (let y = ay; y <= by; y++) {
        for (let x = ax; x <= bx; x++) {
          this.set(x, y, z, hex, jitter, role, tier);
        }
      }
    }
  }

  /**
   * Builds a fine-grid uniform voxel tree (Sakura, Crimson Maple, Japanese Pine, Summer Ginkgo)
   * directly into the batch — crisp individual voxel cubes with sunlit top & shaded undersides!
   */
  addVoxelTree(cx, cy, cz, style = 'sakura', scale = 1.0, seed = 1) {
    const palettes = {
      sakura: {
        trunk: 0x4d3025,
        barkHi: 0x633f30,
        top: 0xffe3ef,
        mid: 0xffa6c9,
        low: 0xe06d9d,
        deep: 0xb84b7a,
      },
      maple: {
        trunk: 0x36221c,
        barkHi: 0x4a3028,
        top: 0xff703d,
        mid: 0xd93829,
        low: 0xa62022,
        deep: 0x6e141c,
      },
      pine: {
        trunk: 0x3b2820,
        barkHi: 0x4f362b,
        top: 0x386e4c,
        mid: 0x25523c,
        low: 0x1a3d30,
        deep: 0x122b24,
      },
      summer: {
        trunk: 0x4a3428,
        barkHi: 0x5e4334,
        top: 0x8cc255,
        mid: 0x5c9442,
        low: 0x3d6e35,
        deep: 0x294d28,
      },
      ginkgo: {
        trunk: 0x4f3d32,
        barkHi: 0x665042,
        top: 0xffe066,
        mid: 0xf2bc38,
        low: 0xd49226,
        deep: 0xa66a1c,
      },
    };
    const pal = palettes[style] || palettes.sakura;

    if (style === 'pine') {
      // Sculpted tiered voxel Japanese cedar spire
      const h = Math.round(14 * scale);
      for (let y = 0; y < h; y++) {
        this.set(cx, cy + y, cz, y % 2 === 0 ? pal.trunk : pal.barkHi, 0.03);
      }
      for (let tier = 0; tier < 6; tier++) {
        const ty = cy + Math.round((4 + tier * 2.1) * scale);
        const r = Math.max(1, Math.round((3.4 - tier * 0.5) * scale));
        for (let dz = -r; dz <= r; dz++) {
          for (let dx = -r; dx <= r; dx++) {
            const d = Math.hypot(dx, dz);
            if (d <= r + 0.2) {
              const tName = d < r * 0.55 ? 'top' : d < r * 0.85 ? 'mid' : 'low';
              const col = pal[tName];
              this.set(cx + dx, ty, cz + dz, col, 0.05, 'pine', tName);
              if (d <= r * 0.7 && hash3(cx + dx + seed, ty, cz + dz) > 0.35) {
                this.set(cx + dx, ty + 1, cz + dz, pal.top, 0.04, 'pine', 'top');
              }
            }
          }
        }
      }
      this.set(cx, cy + h, cz, pal.top, 0.03, 'pine', 'top');
      this.set(cx, cy + h + 1, cz, pal.top, 0.03, 'pine', 'top');
      return;
    }

    // Gnarled spreading voxel trunk + roots (Image-3 sakura & maple aesthetic!)
    const trunkH = Math.round(6.5 * scale);
    // Flared roots
    this.set(cx - 1, cy, cz, pal.trunk, 0.04);
    this.set(cx + 1, cy, cz, pal.trunk, 0.04);
    this.set(cx, cy, cz + 1, pal.trunk, 0.04);
    for (let y = 0; y < trunkH; y++) {
      const leanX = y > 3 ? Math.round((seed % 2 === 0 ? 1 : -1) * (y - 3) * 0.35) : 0;
      this.set(cx + leanX, cy + y, cz, y % 2 === 0 ? pal.trunk : pal.barkHi, 0.04);
      if (y < 3) this.set(cx + 1, cy + y, cz, pal.trunk, 0.04);
    }

    // 4 Spreading voxel branches
    const branchTips = [
      [Math.round(3.6 * scale), trunkH + Math.round(2.4 * scale), Math.round(1.6 * scale)],
      [Math.round(-3.5 * scale), trunkH + Math.round(2.1 * scale), Math.round(-1.2 * scale)],
      [Math.round(1.2 * scale), trunkH + Math.round(2.8 * scale), Math.round(-3.2 * scale)],
      [Math.round(-1.5 * scale), trunkH + Math.round(1.8 * scale), Math.round(3.3 * scale)],
      [0, trunkH + Math.round(4.0 * scale), 0],
    ];

    for (const [tx, ty, tz] of branchTips) {
      const steps = 6;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        this.set(
          cx + tx * t,
          cy + trunkH * 0.72 + (ty - trunkH * 0.72) * t,
          cz + tz * t,
          pal.trunk,
          0.03
        );
      }
    }

    // Airy layered voxel canopy puffs around each branch tip!
    const puffs = [
      [0, trunkH + Math.round(4.4 * scale), 0, 3.0 * scale, 1.8 * scale],
      [Math.round(3.6 * scale), trunkH + Math.round(2.7 * scale), Math.round(1.6 * scale), 2.8 * scale, 1.6 * scale],
      [Math.round(-3.5 * scale), trunkH + Math.round(2.4 * scale), Math.round(-1.2 * scale), 2.7 * scale, 1.5 * scale],
      [Math.round(1.2 * scale), trunkH + Math.round(3.1 * scale), Math.round(-3.2 * scale), 2.5 * scale, 1.5 * scale],
      [Math.round(-1.5 * scale), trunkH + Math.round(2.1 * scale), Math.round(3.3 * scale), 2.6 * scale, 1.5 * scale],
    ];

    const canopyRole = style === 'ginkgo' || (style === 'summer' && seed % 2 === 0) ? 'canopy_alt' : 'canopy';
    for (let pIdx = 0; pIdx < puffs.length; pIdx++) {
      const [px, py, pz, rx, ry] = puffs[pIdx];
      const irx = Math.ceil(rx);
      const iry = Math.ceil(ry);
      for (let dz = -irx; dz <= irx; dz++) {
        for (let dy = -iry; dy <= iry; dy++) {
          for (let dx = -irx; dx <= irx; dx++) {
            const d = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) + (dz * dz) / (rx * rx);
            const n = hash3(cx + px + dx + seed * 7, cy + py + dy, cz + pz + dz + pIdx * 5);
            if (d <= 0.72 + n * 0.42) {
              // Top-lit gradient just like MagicaVoxel!
              let tName = 'mid';
              if (dy >= iry - 1 && n > 0.25) tName = 'top';
              else if (dy <= -iry + 1) tName = n > 0.5 ? 'low' : 'deep';
              else if (dy > 0 && n > 0.65) tName = 'top';
              this.set(cx + px + dx, cy + py + dy, cz + pz + dz, pal[tName], 0.04, canopyRole, tName);
            }
          }
        }
      }
    }
  }

  /**
   * Builds a clean, layered architectural diorama plinth (earth + stone foundation + grass/pavement rim)
   * with an optional recessed pond cutout so water NEVER floats in thin air!
   */
  addDioramaPlinth({
    halfW = 28,
    halfD = 28,
    depth = 7,
    topColor = 0x6ea64b,
    topColorAlt = 0x5c9140,
    earthColor = 0x8f5634,
    stoneColor = 0x4b5161,
    pondCheck = null,
    pondDepth = 2,
    pondFloorColor = 0x29445c,
  } = {}) {
    for (let z = -halfD; z <= halfD; z++) {
      for (let x = -halfW; x <= halfW; x++) {
        const isEdge = x === -halfW || x === halfW || z === -halfD || z === halfD;
        const inPond = pondCheck ? pondCheck(x, z) && !isEdge : false;
        const h = hash3(x, 0, z);

        if (isEdge) {
          // Outer cutaway geological strata (MagicaVoxel Image-3 base!)
          for (let y = -depth; y <= 0; y++) {
            let col = stoneColor;
            if (y === 0) col = h > 0.45 ? topColor : topColorAlt;
            else if (y === -1 && h > 0.52) col = topColorAlt; // overhanging moss lip
            else if (y >= -depth + 2) col = earthColor;
            else col = stoneColor;
            this.set(x, y, z, col, 0.05);
          }
        } else if (inPond) {
          // Recessed pond bed underneath translucent mirror water
          this.set(x, -pondDepth, z, pondFloorColor, 0.06);
        } else {
          // Top walkable ground surface (only 1 layer thick for speed!)
          this.set(x, 0, z, h > 0.5 ? topColor : topColorAlt, 0.04);
        }
      }
    }
  }

  buildMesh({ roughness = 0.84, metalness = 0.04, castShadow = true, receiveShadow = true } = {}) {
    const entries = Array.from(this.map.values());
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness,
      metalness,
    });
    const inst = new THREE.InstancedMesh(UNIT_BOX, mat, entries.length);
    inst.castShadow = castShadow;
    inst.receiveShadow = receiveShadow;

    const dummy = new THREE.Object3D();
    const col = new THREE.Color();
    const s = this.s;
    const aos = new Float32Array(entries.length);

    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      // Baked MagicaVoxel-style contact AO: top cover + upper-diagonal & lateral cavity occlusion!
      let occ = 0;
      if (this.has(e.x, e.y + 1, e.z)) occ += 0.16;
      if (this.has(e.x + 1, e.y + 1, e.z)) occ += 0.045;
      if (this.has(e.x - 1, e.y + 1, e.z)) occ += 0.045;
      if (this.has(e.x, e.y + 1, e.z + 1)) occ += 0.045;
      if (this.has(e.x, e.y + 1, e.z - 1)) occ += 0.045;
      const sideNeighbors =
        (this.has(e.x + 1, e.y, e.z) ? 1 : 0) +
        (this.has(e.x - 1, e.y, e.z) ? 1 : 0) +
        (this.has(e.x, e.y, e.z + 1) ? 1 : 0) +
        (this.has(e.x, e.y, e.z - 1) ? 1 : 0);
      if (sideNeighbors >= 3) occ += 0.05;
      const ao = Math.max(0.72, 1.0 - occ);
      aos[i] = ao;

      dummy.position.set(e.x * s, e.y * s, e.z * s);
      dummy.scale.set(s * 1.005, s * 1.005, s * 1.005);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);

      col.setHex(e.hex).multiplyScalar(ao);
      inst.setColorAt(i, col);
    }

    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;

    // Instant, zero-extra-drawcall seasonal recoloring for canopies, pines & mossy ground tops!
    let appliedSeason = null;
    inst.userData.applySeason = (season) => {
      if (season === appliedSeason) return;
      appliedSeason = season;
      const sp = SEASON_PALETTES[season];
      if (!sp) return;
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        if (!e.role || !sp[e.role]) continue;
        const baseHex = sp[e.role][e.tier] ?? sp[e.role].mid;
        const jHex = applyJitter(baseHex, e.x, e.y, e.z, e.jitter);
        col.setHex(jHex).multiplyScalar(aos[i]);
        inst.setColorAt(i, col);
      }
      if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    };

    return inst;
  }
}
