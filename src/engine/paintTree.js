// All trees grow from the middle of the lower edge of the canvas.
export function paintTree(ctx, pine, seed, colors) {
  let state = seed * 9173 + 173;
  const rand = () => (state = Math.imul(1664525, state) + 1013904223 >>> 0) / 4294967296;
  const [deep, dark, mid, light, tip] = colors;
  const line = (x, y, X, Y, width, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(X, Y);
    ctx.stroke();
  };
  const dab = (x, y, size, color) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.ceil(size * 1.35), Math.ceil(size));
  };
  const lean = rand() * 12 - 6;
  if (pine) {
    // A winding spine and downward-sloping sprays, with gaps between the branch tips.
    const axis = y => 64 + lean * (1 - y / 144) + 1.2 * Math.sin(y * 0.08);
    for (let y = 144; y > 6; y -= 2) line(axis(y), y, axis(y-2), y-2, 1 + y / 32, '#483034');
    for (let i = 0; i < 68; i++) {
      const y = 104 - i * 1.48 + rand() * 3;
      const side = i % 2 ? 1 : -1;
      const length = (4 + y * 0.38) * (0.52 + 0.53 * rand());
      const dip = 2 + length * (0.22 + 0.29 * rand());
      const shade = i % 5 < 2 ? dark : deep;
      const sun = side < 0 || rand() > 0.42;
      for (let j = 0; j <= length; j++) {
        const u = j / length;
        const x = axis(y) + side * j;
        const h = y + dip * (1 - (1 - u) ** 1.6) - 2 * u ** 6;
        const fringe = (3 + rand() * 8) * (1 - u * 0.9);
        line(x, h, x + side * fringe * 0.48, h + fringe, 1.8, shade);
        line(x, h + 0.5, x + side * 2, h - 1 - rand() * 4, 1.5, sun ? mid : dark);
        if (rand() > 0.43) dab(x, h - rand() * 4, 1 + rand(), sun ? light : mid);
        if (rand() > 0.88) dab(x - 1, h - 3, 1, tip);
      }
    }
    return;
  }

  // Branches fork under a single broad canopy. Light falls across the whole crown.
  function limb(x, y, X, Y, thick) {
    const mx = (x + X) / 2 + rand() * 8 - 4;
    const my = (y + Y) / 2 + rand() * 7 - 3;
    line(x, y, mx, my, thick, '#402832');
    line(mx, my, X, Y, thick * 0.72, '#402832');
    line(x - thick * 0.29, y, mx - thick * 0.29, my, thick * 0.24, '#885345');
  }
  limb(64, 145, 64 + lean, 112, 10);
  const boughs = [[-38,83,18], [31,81,21], [-22,69,27], [14,62,29], [-6,48,25], [39,72,16], [-33,58,14]];
  for (const [offset, y] of boughs) {
    const x = 64 + offset;
    limb(64 + lean, 115, x, y, 4.7);
    limb((x + 64 + lean) / 2, (y + 115) / 2, x - 9, y - 4, 2.4);
  }
  const sprays = [];
  for (const [offset, level, span] of boughs) {
    const cy = level + rand() * 10 - 5;
    const cx = offset + 64 + rand() * 7 - 3;
    for (let i = 0; i < 45; i++) {
      const u = rand() * 2 - 1;
      const x = cx + u * span;
      const y = cy + (rand() - 0.6) * Math.sqrt(1 - u*u) * span * 1.12 + 3 * Math.sin(x * 0.2);
      sprays.push([x, y, 3 + rand() * 6]);
    }
  }
  // Interlocking, broken-edged leaf masses; no radial shading on individual tufts.
  sprays.sort((a,b) => b[1] - a[1]);
  for (const [x,y,r] of sprays) {
    const value = (99 - y - x * 0.14) / 56 + 0.25 * Math.sin(x * 0.14 + y * 0.21);
    const k = Math.max(0, Math.min(3, Math.floor(value * 3.2 + rand())));
    for (let i = 0; i < 14; i++) {
      const dx = (rand() * 2 - 1) * r;
      const dy = (rand() - 0.5) * r;
      dab(x + dx, y + dy, 1 + rand() * 3.4, colors[k]);
      if (i % 2 === 0) dab(x + dx - 2, y + dy - 2, 1 + rand(), colors[k + 1]);
    }
  }
  for (const [x,y,r] of sprays) {
    if (rand() < 0.3) dab(x + rand() * r, y - r, 1.3, rand() < 0.4 ? tip : light);
  }
}
