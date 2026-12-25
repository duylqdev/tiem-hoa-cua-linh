// Draws the snow that rests on pictures and edges in the Christmas theme: node scripts/make-snow.mjs
import sharp from 'sharp';
let seed = 11;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);

// Uneven snow depth along an edge, repeating every `period`: soft mounds at random places.
const depth = (period, base, extra, step) => {
  const count = Math.round(period / step);
  const mounds = Array.from({ length: count }, (_, i) => ({ at: ((i + .2 + rnd() * .6) / count) * period, wide: step * (.3 + rnd() * .3), high: extra * (.25 + rnd() * .75) }));
  return (s) => base + Math.max(...mounds.map(({ at, wide, high }) => {
    let d = Math.abs((((s - at) % period) + period) % period); d = Math.min(d, period - d);
    return high * Math.exp(-((d / wide) ** 2));
  }));
};
const blur = (src, w, h, r) => {
  let a = src;
  for (let pass = 0; pass < 3; pass++) for (const across of [true, false]) {
    const out = new Float32Array(w * h), [n, m, dn, dm] = across ? [w, h, 1, w] : [h, w, w, 1];
    for (let j = 0; j < m; j++) {
      let sum = 0; const at = (i) => a[j * dm + Math.max(0, Math.min(n - 1, i)) * dn];
      for (let i = -r; i <= r; i++) sum += at(i);
      for (let i = 0; i < n; i++) { out[j * dm + i * dn] = sum / (2 * r + 1); sum += at(i + r + 1) - at(i - r); }
    }
    a = out;
  }
  return a;
};
const draw = async (file, w, h, inside, shadow = .4, cut = { left: 0, top: 0, width: w, height: h }) => {
  const raw = new Float32Array(w * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) raw[y * w + x] = inside(x, y) ? 1 : 0;
  const round = blur(raw, w, h, 3), mask = round.map((v) => { const t = Math.max(0, Math.min(1, (v - .36) / .28)); return t * t * (3 - 2 * t); });
  const near = blur(mask, w, h, 4), far = blur(mask, w, h, 11), dark = blur(mask, w, h, 5);
  const px = Buffer.alloc(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x, up = Math.max(0, y - 2) * w + x, dn = Math.min(h - 1, y + 2) * w + x;
    const slope = (near[dn] - near[up]) * 2.2 + (far[dn] - far[up]) * 5; // below 0: the snow turns away from the light
    const shade = Math.max(0, Math.min(1, -slope * .75)), light = Math.max(0, Math.min(1, slope)), grain = (rnd() - .5) * 7;
    const s = mask[i], sh = dark[Math.max(0, y - 9) * w + x] * shadow * (1 - s), alpha = s + sh;
    [[247, 158, 255, 8], [251, 190, 255, 32], [253, 216, 255, 30]].forEach(([mid, low, high, under], c) => {
      const snow = mid + (low - mid) * shade + (high - mid) * light + grain;
      px[i * 4 + c] = alpha ? Math.max(0, Math.min(255, (snow * s + under * sh) / alpha)) : 0;
    });
    px[i * 4 + 3] = Math.round(alpha * 255);
  }
  const { size } = await sharp(px, { raw: { width: w, height: h, channels: 4 } }).extract(cut).webp({ quality: 82, alphaQuality: 90 }).toFile(`public/themes/christmas/${file}.webp`);
  console.log(file, w, h, `${Math.round(size / 1024)} KB`);
};

// Around a rectangular picture: four strips, drawn at 3x, that repeat along its edges and overlap at the corners.
{
  const L = 660, across = { left: L / 2, top: 0, width: L }, down = { left: 0, top: L / 2, height: L };
  const top = depth(L, 22, 62, 66), roof = depth(L, 14, 22, 130), left = depth(L, 5, 24, 90), right = depth(L, 5, 24, 90), low = depth(L, 12, 40, 110), under = depth(L, 7, 11, 80);
  await draw('top', L * 2, 150, (x, y) => y - 42 > -roof(x) && y - 42 < top(x), .4, { ...across, height: 150 });
  await draw('bottom', L * 2, 108, (x, y) => 84 - y > -under(x) && 84 - y < low(x), .4, { ...across, height: 108 });
  await draw('left', 72, L * 2, (x, y) => x > 6 && x - 18 < left(y), 0, { ...down, width: 72 });
  await draw('right', 72, L * 2, (x, y) => x < 66 && 54 - x < right(y), 0, { ...down, width: 72 });
}
// Around a honeycomb cell: the photo is 600 wide with 36 to spare on every side.
{
  const w = 672, h = 770, W = 600, H = 698, m = 36, k = (H / 4) / (W / 2);
  const top = depth(W, 30, 66, 62), roof = depth(W, 10, 14, 120), l = depth(H, 8, 24, 80), r = depth(H, 8, 24, 80), low = depth(W, 16, 36, 90);
  await draw('hex', w, h, (px, py) => {
    const x = px - m, y = py - m, a = Math.abs(x - W / 2), up = y - a * k, down = H - a * k - y; // depth below the top edges, height above the bottom ones
    if (x < -12 || x > W + 12 || up < -roof(x) || down < -12) return false;
    return up < top(x) || down < low(x) || x < l(y) || W - x < r(y);
  });
}
// Along the top of a band of colour; repeats sideways.
{
  const L = 1320, top = depth(L, 26, 74, 74), roof = depth(L, 14, 26, 190);
  const wide = L * 2; // drawn twice as wide, then one clean repeat is cut out
  await draw('ledge', wide, 180, (x, y) => y - 50 > -roof(x) && y - 50 < top(x), .3, { left: L / 2, top: 0, width: L, height: 180 });
}
