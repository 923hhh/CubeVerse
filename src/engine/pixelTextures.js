import * as THREE from 'three';

function makeCanvasTex(w, h, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  drawFn(ctx, w, h);

  const tex = new THREE.CanvasTexture(c);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Glowing warm Japanese wooden lattice window (shoji / machiya)
 */
export function makeShojiWindowTexture(cols = 6, rows = 4, warmStyle = 'gold') {
  const pw = 8;
  const ph = 8;
  const w = cols * pw + 2;
  const h = rows * ph + 2;

  return makeCanvasTex(w, h, (ctx) => {
    // Outer dark timber frame
    ctx.fillStyle = '#241c1a';
    ctx.fillRect(0, 0, w, h);

    // Warm glowing interior gradient (brighter toward center/bottom like indoor lamp)
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    if (warmStyle === 'amber') {
      grad.addColorStop(0, '#ffd485');
      grad.addColorStop(0.55, '#ffe8aa');
      grad.addColorStop(1, '#ffbc6b');
    } else if (warmStyle === 'soft') {
      grad.addColorStop(0, '#ffe8b8');
      grad.addColorStop(0.5, '#fff5d4');
      grad.addColorStop(1, '#ffd98c');
    } else {
      grad.addColorStop(0, '#ffdf96');
      grad.addColorStop(0.45, '#fff4cf');
      grad.addColorStop(1, '#ffd07d');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(1, 1, w - 2, h - 2);

    // Subtle lived-in indoor silhouettes (warm paper shadows of shoji furniture / lamp depth)
    ctx.fillStyle = 'rgba(120, 62, 22, 0.16)';
    ctx.fillRect(2, Math.floor(h * 0.66), Math.floor(w * 0.34), Math.ceil(h * 0.32));
    ctx.fillStyle = 'rgba(130, 72, 26, 0.12)';
    ctx.fillRect(Math.floor(w * 0.62), Math.floor(h * 0.52), Math.floor(w * 0.24), Math.ceil(h * 0.46));

    // Subtle interior pixel texture / warm paper variation
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        const frac = n - Math.floor(n);
        if (frac > 0.78) {
          ctx.fillStyle = 'rgba(255, 255, 240, 0.14)';
          ctx.fillRect(x, y, 1, 1);
        } else if (frac < 0.16) {
          ctx.fillStyle = 'rgba(180, 105, 40, 0.14)';
          ctx.fillRect(x, y, 1, 1);
        }
      }
    }

    // Crisp 1px dark wooden mullions
    ctx.fillStyle = '#332520';
    for (let c = 1; c < cols; c++) {
      const mx = 1 + c * pw;
      // Slightly thicker center sliding-door seam
      ctx.fillRect(mx, 1, c === Math.floor(cols / 2) ? 2 : 1, h - 2);
    }
    for (let r = 1; r < rows; r++) {
      const my = 1 + r * ph;
      ctx.fillRect(1, my, w - 2, 1);
    }
  });
}

/**
 * Unlit moonlit glass window with thin mullions
 */
export function makeDarkWindowTexture(cols = 4, rows = 3) {
  const pw = 8;
  const ph = 8;
  const w = cols * pw + 2;
  const h = rows * ph + 2;

  return makeCanvasTex(w, h, (ctx) => {
    ctx.fillStyle = '#181d29';
    ctx.fillRect(0, 0, w, h);

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#2a374e');
    grad.addColorStop(0.5, '#1d2638');
    grad.addColorStop(1, '#141a26');
    ctx.fillStyle = grad;
    ctx.fillRect(1, 1, w - 2, h - 2);

    // Subtle glass reflection diagonal
    ctx.fillStyle = 'rgba(145, 180, 225, 0.13)';
    for (let i = 0; i < w; i++) {
      ctx.fillRect(i, Math.max(1, (i % h) - 2), 2, 1);
    }

    ctx.fillStyle = '#141822';
    for (let c = 1; c < cols; c++) ctx.fillRect(1 + c * pw, 1, 1, h - 2);
    for (let r = 1; r < rows; r++) ctx.fillRect(1, 1 + r * ph, w - 2, 1);
  });
}

/**
 * Slate-indigo Japanese kawara roof tiles
 */
export function makeRoofTileTexture(repeatX = 4, repeatY = 3) {
  return makeCanvasTex(
    32,
    32,
    (ctx, w, h) => {
      ctx.fillStyle = '#283347';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = '#334059';
        ctx.fillRect(x, 0, 2, h);
        ctx.fillStyle = '#1e2738';
        ctx.fillRect(x + 2, 0, 1, h);
      }
      for (let y = 0; y < h; y += 8) {
        ctx.fillStyle = 'rgba(12, 16, 26, 0.45)';
        ctx.fillRect(0, y, w, 1);
        ctx.fillStyle = 'rgba(130, 160, 210, 0.12)';
        ctx.fillRect(0, y + 1, w, 1);
      }
      // Subtle pixel weathering
      for (let i = 0; i < 65; i++) {
        const px = Math.floor(((Math.sin(i * 41.2) * 0.5 + 0.5) * w)) % w;
        const py = Math.floor(((Math.cos(i * 19.7) * 0.5 + 0.5) * h)) % h;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.12)';
        ctx.fillRect(px, py, 1, 1);
      }
    },
    repeatX,
    repeatY
  );
}

/**
 * Japanese cut-stone retaining wall (ishigaki)
 */
export function makeStoneWallTexture(repeatX = 3, repeatY = 2) {
  return makeCanvasTex(
    48,
    32,
    (ctx, w, h) => {
      ctx.fillStyle = '#1d222d';
      ctx.fillRect(0, 0, w, h);
      const rowH = 8;
      for (let row = 0; row < h / rowH; row++) {
        const y = row * rowH;
        const offset = (row % 2) * 6;
        for (let x = -offset; x < w; x += 12) {
          const seed = Math.sin((x + 17) * 13.7 + row * 31.3) * 43758.54;
          const v = seed - Math.floor(seed);
          const shade = Math.round(46 + v * 22);
          ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 12})`;
          ctx.fillRect(x + 1, y + 1, 10, rowH - 2);
          // Subtle top bevel highlight
          ctx.fillStyle = 'rgba(170, 195, 225, 0.12)';
          ctx.fillRect(x + 1, y + 1, 10, 1);
          // Occasional mossy crevice tint
          if (v > 0.78) {
            ctx.fillStyle = 'rgba(72, 102, 74, 0.28)';
            ctx.fillRect(x + 2, y + rowH - 3, 5, 2);
          }
        }
      }
    },
    repeatX,
    repeatY
  );
}

/**
 * Textured Japanese warm plaster wall
 */
export function makePlasterTexture(baseHex = '#6c686d', repeatX = 2, repeatY = 2) {
  return makeCanvasTex(
    32,
    32,
    (ctx, w, h) => {
      ctx.fillStyle = baseHex;
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const n = Math.sin(x * 19.3 + y * 47.1) * 43758.5453;
          const f = n - Math.floor(n);
          if (f > 0.72) {
            ctx.fillStyle = 'rgba(255, 245, 232, 0.07)';
            ctx.fillRect(x, y, 1, 1);
          } else if (f < 0.24) {
            ctx.fillStyle = 'rgba(15, 18, 28, 0.09)';
            ctx.fillRect(x, y, 1, 1);
          }
        }
      }
    },
    repeatX,
    repeatY
  );
}

/**
 * Vertical dark wooden siding planks
 */
export function makeWoodSidingTexture(repeatX = 3, repeatY = 2) {
  return makeCanvasTex(
    32,
    32,
    (ctx, w, h) => {
      ctx.fillStyle = '#2d2628';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = x % 8 === 0 ? '#362d2f' : '#2f272a';
        ctx.fillRect(x, 0, 3, h);
        ctx.fillStyle = '#1b1618';
        ctx.fillRect(x + 3, 0, 1, h);
      }
    },
    repeatX,
    repeatY
  );
}

/**
 * Corrugated metal storefront awning
 */
export function makeAwningTexture(repeatX = 4, repeatY = 1) {
  return makeCanvasTex(
    24,
    24,
    (ctx, w, h) => {
      ctx.fillStyle = '#555d6e';
      ctx.fillRect(0, 0, w, h);
      for (let x = 0; x < w; x += 3) {
        ctx.fillStyle = '#6b7485';
        ctx.fillRect(x, 0, 1, h);
        ctx.fillStyle = '#3b4252';
        ctx.fillRect(x + 2, 0, 1, h);
      }
    },
    repeatX,
    repeatY
  );
}

/**
 * Glowing Japanese Vending Machine Front Display (cool cyan-white backlight + colorful drinks)
 */
export function makeVendingFrontTexture() {
  return makeCanvasTex(24, 40, (ctx, w, h) => {
    // White-silver metallic body
    ctx.fillStyle = '#dce6f2';
    ctx.fillRect(0, 0, w, h);

    // Lower slate/blue skirt
    ctx.fillStyle = '#485f7a';
    ctx.fillRect(0, 26, w, 14);
    ctx.fillStyle = '#253245';
    ctx.fillRect(3, 30, 14, 6); // pickup flap
    ctx.fillStyle = '#c9413b';
    ctx.fillRect(19, 27, 3, 4); // red coin return accent

    // Bright glowing display showcase window!
    ctx.fillStyle = '#ebfaff';
    ctx.fillRect(2, 3, w - 4, 21);

    // 3 backlit shelves of colorful Japanese drinks
    const drinkColors = [
      ['#ff5e5b', '#ff8c42', '#ffd166', '#4cc9f0', '#4895ef', '#52b788', '#e63946', '#72efdd'],
      ['#38b6ff', '#f72585', '#ffbe0b', '#80ed99', '#ff595e', '#4cc9f0', '#ff9f1c', '#4361ee'],
      ['#52b788', '#ff6b6b', '#ffd166', '#4ea8de', '#f15bb5', '#00bbf9', '#fee440', '#9b5de5'],
    ];

    for (let row = 0; row < 3; row++) {
      const sy = 5 + row * 6;
      // Shelf shadow line
      ctx.fillStyle = '#9ec5d6';
      ctx.fillRect(3, sy + 4, w - 6, 1);
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = drinkColors[row][i];
        ctx.fillRect(3 + i * 2 + (i > 3 ? 1 : 0), sy, 2, 3);
      }
    }

    // Glowing cyan price button strip under display
    ctx.fillStyle = '#8ef0ff';
    ctx.fillRect(3, 22, w - 6, 1);
  });
}

/**
 * Shrine Torii plaque texture: black lacquer with gold border & stylized shrine seal
 */
export function makeToriiPlaqueTexture() {
  return makeCanvasTex(16, 24, (ctx, w, h) => {
    ctx.fillStyle = '#d9a441'; // gold frame
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#171920'; // black lacquer core
    ctx.fillRect(2, 2, w - 4, h - 4);
    // Stylized golden calligraphy strokes
    ctx.fillStyle = '#f2c864';
    ctx.fillRect(5, 5, 6, 2);
    ctx.fillRect(7, 5, 2, 13);
    ctx.fillRect(4, 10, 8, 2);
    ctx.fillRect(5, 16, 6, 2);
  });
}

/**
 * Japanese Stone Lantern (Toro / 长明灯) glowing paper-lattice firebox window
 */
export function makeLanternWindowTexture() {
  return makeCanvasTex(12, 14, (ctx, w, h) => {
    ctx.fillStyle = '#474f5e'; // mossy stone frame
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 2, 0, h - 2);
    g.addColorStop(0, '#ffe49e');
    g.addColorStop(0.55, '#fff5cc');
    g.addColorStop(1, '#ff9d3b');
    ctx.fillStyle = g;
    ctx.fillRect(2, 2, w - 4, h - 4);
    // Thin wooden lattice crossbars
    ctx.fillStyle = '#3b2d24';
    ctx.fillRect(5, 2, 2, h - 4);
    ctx.fillRect(2, 6, w - 4, 1);
  });
}

/**
 * Japanese Ema wooden prayer plaques rack texture
 */
export function makeEmaRackTexture() {
  return makeCanvasTex(32, 16, (ctx, w, h) => {
    ctx.fillStyle = '#1c181a';
    ctx.fillRect(0, 0, w, h);
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 5; col++) {
        const x = 1 + col * 6;
        const y = 1 + row * 7;
        ctx.fillStyle = (row + col) % 3 === 0 ? '#e8c48e' : '#d6b078';
        ctx.fillRect(x, y + 1, 5, 5);
        ctx.fillRect(x + 1, y, 3, 1); // pentagonal top
        // Tiny red ribbon string & ink stroke
        ctx.fillStyle = '#c43b2b';
        ctx.fillRect(x + 2, y, 1, 1);
        ctx.fillStyle = '#3b2c24';
        ctx.fillRect(x + 1, y + 3, 3, 1);
      }
    }
  });
}

/**
 * Wet mossy shrine flagstone paving texture
 */
export function makeFlagstoneTexture(repeatX = 2, repeatY = 6) {
  return makeCanvasTex(
    32,
    32,
    (ctx, w, h) => {
      ctx.fillStyle = '#1c232e';
      ctx.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 8) {
        const off = (y / 8) % 2 === 0 ? 0 : 6;
        for (let x = -off; x < w; x += 16) {
          const s = Math.sin((x + 5) * 17.3 + y * 31.1) * 43758.54;
          const v = s - Math.floor(s);
          const c = Math.round(52 + v * 20);
          ctx.fillStyle = `rgb(${c}, ${c + 5}, ${c + 12})`;
          ctx.fillRect(x + 1, y + 1, 14, 6);
          ctx.fillStyle = 'rgba(180, 210, 240, 0.14)';
          ctx.fillRect(x + 1, y + 1, 14, 1);
          if (v > 0.72) {
            ctx.fillStyle = 'rgba(72, 110, 74, 0.35)';
            ctx.fillRect(x + 2, y + 5, 4, 2);
          }
        }
      }
    },
    repeatX,
    repeatY
  );
}

/**
 * Traditional indigo Japanese shopfront Noren curtain (3 split panels with white crests)
 */
export function makeNorenTexture() {
  return makeCanvasTex(30, 14, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    const panels = [
      [0, 9],
      [10, 10],
      [21, 9],
    ];
    for (const [px, pw] of panels) {
      ctx.fillStyle = '#24344d';
      ctx.fillRect(px, 0, pw, h);
      // Subtle woven indigo stripes & bottom hem shadow
      ctx.fillStyle = '#2e4261';
      ctx.fillRect(px + 1, 1, pw - 2, h - 3);
      ctx.fillStyle = '#182438';
      ctx.fillRect(px, h - 2, pw, 2);
      // Crisp white traditional mon crest in center of each cloth panel
      const cx = px + Math.floor(pw / 2);
      ctx.fillStyle = '#ebe3d3';
      ctx.fillRect(cx - 1, 4, 3, 1);
      ctx.fillRect(cx - 2, 5, 1, 3);
      ctx.fillRect(cx + 2, 5, 1, 3);
      ctx.fillRect(cx - 1, 8, 3, 1);
      ctx.fillRect(cx, 6, 1, 1);
    }
    // Top bamboo rod sleeves
    ctx.fillStyle = '#161f30';
    ctx.fillRect(0, 0, w, 2);
  });
}

/**
 * Japanese rural railway station nameboard (Enoden-inspired green band + crisp kanji pixel strokes)
 */
export function makeStationSignTexture() {
  return makeCanvasTex(32, 14, (ctx, w, h) => {
    // Frame border
    ctx.fillStyle = '#3c4552';
    ctx.fillRect(0, 0, w, h);
    // Warm enamel white board
    ctx.fillStyle = '#ebe5d8';
    ctx.fillRect(1, 1, w - 2, h - 2);
    // Classic Japanese rural green railway stripe
    ctx.fillStyle = '#2f6b4f';
    ctx.fillRect(1, 8, w - 2, 3);
    // Yellow station dot & direction arrow on stripe
    ctx.fillStyle = '#e8c55a';
    ctx.fillRect(14, 9, 4, 1);
    ctx.fillStyle = '#dce8df';
    ctx.fillRect(4, 9, 3, 1);
    ctx.fillRect(25, 9, 3, 1);
    // Stylized dark station name kanji strokes above band
    ctx.fillStyle = '#1e242e';
    for (const sx of [8, 14, 20]) {
      ctx.fillRect(sx, 3, 4, 1);
      ctx.fillRect(sx + 1, 4, 2, 3);
      ctx.fillRect(sx, 6, 4, 1);
    }
    // Tiny romaji tick dots below band
    ctx.fillStyle = '#525b69';
    ctx.fillRect(10, 12, 12, 1);
  });
}

/**
 * Warm paper Izakaya / Tea House wooden standing signboard (andon)
 */
export function makeSignboardTexture() {
  return makeCanvasTex(14, 22, (ctx, w, h) => {
    ctx.fillStyle = '#2e211b';
    ctx.fillRect(0, 0, w, h);
    const g = ctx.createLinearGradient(0, 2, 0, h - 2);
    g.addColorStop(0, '#f2d399');
    g.addColorStop(0.5, '#fae3b4');
    g.addColorStop(1, '#e6b873');
    ctx.fillStyle = g;
    ctx.fillRect(2, 2, w - 4, h - 4);
    // Vertical dark ink calligraphy strokes + red stamp seal
    ctx.fillStyle = '#261b16';
    ctx.fillRect(6, 4, 2, 3);
    ctx.fillRect(5, 8, 4, 2);
    ctx.fillRect(6, 11, 2, 4);
    ctx.fillStyle = '#b83228';
    ctx.fillRect(8, 16, 2, 2);
  });
}

/**
 * Japanese Shrine Omikuji tied paper fortunes rack texture
 */
export function makeOmikujiTexture() {
  return makeCanvasTex(28, 14, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    // Horizontal dark strings
    ctx.fillStyle = '#2b2421';
    ctx.fillRect(0, 3, w, 1);
    ctx.fillRect(0, 9, w, 1);
    // Dense tied white folded fortune strips
    for (let x = 2; x < w - 2; x += 2) {
      const h1 = 4 + (x % 3);
      ctx.fillStyle = x % 4 === 0 ? '#edeae1' : '#dcd7cc';
      ctx.fillRect(x, 3, 1, h1);
      const h2 = 3 + ((x + 1) % 3);
      ctx.fillStyle = (x + 2) % 4 === 0 ? '#f0ede4' : '#d6d1c5';
      ctx.fillRect(x, 9, 1, h2);
    }
  });
}
