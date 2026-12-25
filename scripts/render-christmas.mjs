// Models and renders the 3D figures of the Christmas theme.
// node scripts/render-christmas.mjs [size, e.g. .3 for a quick look] [output folder]
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import os from 'node:os';
import sharp from 'sharp';

const { sin, cos, abs, min, max, sqrt, hypot, PI, floor, atan2, pow } = Math;
const clamp = (v, a = 0, b = 1) => min(b, max(a, v));
// Shapes: distance from a point to a surface
const ball = (x, y, z, r) => hypot(x, y, z) - r;
const egg = (x, y, z, a, b, c) => { const k = hypot(x / a, y / b, z / c), g = hypot(x / a / a, y / b / b, z / c / c); return g ? (k * (k - 1)) / g : -min(a, b, c); };
const rod = (x, y, z, ax, ay, az, bx, by, bz, r, s = r) => { const X = bx - ax, Y = by - ay, Z = bz - az, t = clamp(((x - ax) * X + (y - ay) * Y + (z - az) * Z) / (X * X + Y * Y + Z * Z)); return hypot(x - ax - X * t, y - ay - Y * t, z - az - Z * t) - (r + (s - r) * t); };
const ring = (x, y, z, R, r) => hypot(hypot(x, z) - R, y) - r;
const box = (x, y, z, a, b, c, r = .03) => { const X = abs(x) - a + r, Y = abs(y) - b + r, Z = abs(z) - c + r; return hypot(max(X, 0), max(Y, 0), max(Z, 0)) + min(max(X, Y, Z), 0) - r; };
const melt = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25; };
const cut = (a, b, k) => -melt(-a, -b, k);
const fur = (x, y, z) => .018 * sin(x * 27 + sin(y * 19)) * sin(y * 25 + sin(z * 21)) * sin(z * 26 + sin(x * 17));

// Materials: colour, shine, sharpness of the shine
const M = {
  red: [[.70, .022, .045], .25, 18], fur: [[.93, .94, .97], .05, 6], skin: [[.93, .56, .42], .18, 16], pink: [[.88, .33, .28], .2, 16],
  black: [[.022, .018, .02], .8, 50], gold: [[.93, .43, .035], 1.1, 40], green: [[.02, .24, .10], .3, 18], pine: [[.018, .17, .065], .1, 8],
  snow: [[.90, .94, 1], .1, 8], wood: [[.22, .09, .035], .1, 8], blue: [[.05, .22, .62], 1.2, 60], ruby: [[.75, .015, .05], 1.2, 60], glow: [[1, .78, .35], .5, 20, .8], candy: [[.93, .93, .93], .9, 60], white: [[.92, .92, .92], .5, 30],
};
let best, mat;
const put = (d, m) => { if (d < best) { best = d; mat = m; } };

const coat = (x, y, z) => melt(egg(x, y - 1.42, z, .94, .95, .82), rod(x, y, z, 0, .8, 0, 0, 1.2, 0, .8, .84), .3);
const mound = (x, y, z, w) => put(egg(x, y + .13, z, w, .26, w * .62) + fur(x * .3, y * .3, z * .3), 'snow');

const scenes = {
  santa: { w: 3.7, h: 4.35, cx: .12, cy: 2, turn: .28, size: [560, 658], pivot: [-.74, 1.98, 0], map(x, y, z) {
    mound(x, y, z, 1.72);
    const X = abs(x);
    put(min(egg(X - .42, y - .24, z - .2, .33, .22, .48), rod(X, y, z, .42, .3, .02, .42, .6, 0, .28)), 'black');
    const body = coat(x, y, z);
    put(body, 'red');
    const wrap = ring(x, y - .72, z / .9, .84, .17); put(wrap * .9 + fur(x, y, z), 'fur');
    if (z > 0 && y > .62) put(cut(body - .055, X - .13, .05) + fur(x, y, z), 'fur');
    put(cut(body - .06, abs(y - 1.32) - .13, .04), 'black');
    { const d = body - .1; put(max(cut(d, box(x, y - 1.32, 0, .27, .22, 1), .04), -box(x, y - 1.32, 0, .16, .11, 2, .02), -z), 'gold'); }
    put(ball(x, y - 2.62, z - .04, .55), 'skin');
    put(ball(X - .33, y - 2.62, z - .43, .15), 'pink');
    { let b = melt(egg(x, y - 2.22, z - .3, .57, .55, .34), egg(x, y - 1.86, z - .5, .33, .42, .24), .25); b = melt(b, egg(X - .47, y - 2.52, z - .12, .17, .4, .26), .15); put((b + .028 * sin(x * 17 + sin(y * 6) * 1.4) * sin(y * 5 + 1)) * .85, 'fur'); }
    { const c = cos(.35), s = sin(.35), u = (X - .2) * c - (y - 2.47) * s, v = (X - .2) * s + (y - 2.47) * c; put(egg(u, v, z - .62, .27, .105, .13), 'white'); }
    put(ball(x, y - 2.63, z - .67, .125), 'pink');
    put(egg(X - .2, y - 2.79, z - .54, .062, .08, .05), 'black');
    { const u = y - 2.95 + (X - .2) * .25; put(egg(X - .22, u, z - .5, .14, .045, .07), 'white'); }
    put(ring(x, y - 3.02, z - .02, .46, .165) + fur(x, y, z), 'fur');
    { let h = rod(x, y, z, 0, 3.02, 0, .08, 3.42, -.02, .47, .35); h = melt(h, rod(x, y, z, .08, 3.42, -.02, .36, 3.74, 0, .35, .21), .12); h = melt(h, rod(x, y, z, .36, 3.74, 0, .74, 3.58, .1, .2, .1), .1); put(h, 'red'); }
    put(ball(x - .84, y - 3.42, z - .13, .18) + fur(x, y, z) * 1.3, 'fur');
    { let a = rod(x, y, z, .74, 1.98, 0, 1.12, 1.55, .22, .27, .25); a = melt(a, rod(x, y, z, 1.12, 1.55, .22, .86, 1.3, .66, .25, .22), .08); put(a, 'red'); }
    put(rod(x, y, z, .86, 1.3, .68, .82, 1.26, .74, .235) + fur(x, y, z), 'fur');
    put(melt(ball(x - .7, y - 1.18, z - .9, .19), ball(x - .74, y - 1.36, z - .96, .09), .1), 'green');
  } },
  arm: { like: 'santa', map(x, y, z) {
    put(rod(x, y, z, -.7, 1.95, 0, -1.22, 2.5, .1, .27, .22), 'red');
    put(rod(x, y, z, -1.22, 2.52, .1, -1.27, 2.57, .11, .245) + fur(x, y, z), 'fur');
    put(melt(rod(x, y, z, -1.38, 2.74, .12, -1.45, 2.95, .12, .18, .19), rod(x, y, z, -1.3, 2.78, .16, -1.14, 2.94, .2, .09, .08), .08), 'green');
  } },
  tree: { w: 3.7, h: 5, cx: 0, cy: 2.33, turn: -.3, size: [560, 757], map(x, y, z) {
    mound(x, y, z, 1.78);
    const r = hypot(x, z), a = atan2(z, x);
    put(max(r - .2, abs(y - .4) - .5), 'wood');
    let t = 9;
    [[.62, 1.35, 1.42], [1.35, 1.2, 1.16], [2.02, 1.1, .9], [2.62, 1.05, .64]].forEach(([y0, h, R], i) => {
      const lobe = cos(a * (9 - i) + i * 1.7), k = clamp((y - y0) / h, -.3, 1), wide = R * pow(1 - max(k, 0), .85) * (1 + .1 * lobe * (1 - k));
      const d = cut((r - wide) * .62, (y0 + .1 * lobe * -1 + .16 * (1 - r / R) - y) * .8, .14); t = min(t, d);
    });
    put(t + .012 * sin(a * 38 + y * 9) * sin(y * 40) * min(1, r * 2), 'pine');
    if (t < .5) for (const [u, v, w, m, s] of baubles) put(ball(x - u, y - v, z - w, s), m);
    { const u = x, v = y - 3.86, q = atan2(u, v), n = (2 * PI) / 5, f = ((q + n / 2 + 20 * PI) % n) - n / 2, l = hypot(u, v), px = l * cos(f), py = abs(l * sin(f)); put(max((px - .36) * .32 + py * .95 - .0, abs(z) - .13 + l * .3, l - .4) * .8, 'gold'); }
    for (const [u, w, s, h, m, m2, yaw] of [[-.95, .75, .34, .3, 'ruby', 'gold', .3], [.98, .7, .28, .36, 'blue', 'white', -.35], [.18, 1.02, .24, .2, 'gold', 'ruby', .1]]) {
      const c = cos(yaw), n = sin(yaw), X = (x - u) * c - (z - w) * n, Z = (x - u) * n + (z - w) * c, Y = y - .08 - h;
      if (hypot(X, Y, Z) > 1) continue;
      put(box(X, Y, Z, s, h, s), m); put(min(box(X, Y, Z, .055, h + .015, s + .015), box(X, Y, Z, s + .015, h + .015, .055)), m2);
      put(min(egg(abs(X) - .1, Y - h - .07, Z, .12, .07, .06), ball(X, Y - h - .04, Z, .055)), m2);
    }
  } },
  bell: { w: 2.5, h: 2.75, cx: 0, cy: .1, turn: 0, tilt: -.12, lean: .28, size: [168, 185], map(x, y, z) {
    const r = hypot(x, z), k = clamp((y + .95) / 1.6), wide = .98 - .5 * pow(k, .55) - .1 * k;
    put(cut(cut((r - wide) * .75, abs(y + .15) - .8, .3), -(hypot(r, y + 1.05) - .45), .08), 'gold');
    put(ring(x, y + .9, z, .93, .1), 'gold'); put(ring(x, y + .42, z, .73, .035), 'gold');
    put(ball(x, y + 1.02, z, .2), 'gold');
    const X = abs(x), c = cos(.45), s = sin(.45), u = (X - .5) * c + (y - .85) * s, v = -(X - .5) * s + (y - .85) * c;
    put(cut(egg(u, v, z - .15, .5, .27, .24), -egg(u - .08, v, z - .42, .26, .12, .2), .06), 'red');
    put(ball(x, y - .74, z - .28, .19), 'red');
    put(rod(x, y, z, .1 * (x < 0 ? -1 : 1), .62, .42, .42 * (x < 0 ? -1 : 1), .12, .66, .1, .13), 'red');
  } },
  cane: { w: 2.1, h: 2.75, cx: .3, cy: .1, turn: 0, tilt: -.1, lean: -.3, size: [141, 185], map(x, y, z) {
    let d, s;
    if (y < .55) { d = rod(x, y, z, 0, -1.15, 0, 0, .55, 0, .21); s = y; } else { d = hypot(hypot(x - .45, y - .55) - .45, z) - .21; s = .55 + .45 * (PI - atan2(y - .55, x - .45)); }
    { const e = ball(x - .9, y - .53, z, .21); if (e < d) { d = e; s = .55 + .45 * PI; } }
    const spin = atan2(z, y < .55 ? x : .45 - hypot(x - .45, y - .55));
    put(d, sin(s * 10.5 + spin) > .05 ? 'ruby' : 'candy');
    const X = abs(x), c = cos(.35), n = sin(.35), u = (X - .36) * c + (y + .1) * n, v = -(X - .36) * n + (y + .1) * c;
    put(egg(u, v, z - .2, .36, .2, .17), 'green'); put(ball(x, y + .12, z - .3, .15), 'green');
  } },
};
const baubles = [];
[[.8, 1.27, 8], [1.12, .98, 7], [1.55, 1.0, 7], [1.85, .74, 6], [2.22, .74, 6], [2.5, .5, 5], [2.85, .5, 5], [3.18, .31, 4]].forEach(([y, r, n], j) => {
  for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + j * .9; const lamp = j % 2; baubles.push([cos(a) * r, y, sin(a) * r, lamp ? 'glow' : ['ruby', 'gold', 'blue'][(i + j) % 3], lamp ? .06 : .135]); }
});

const L = (() => { const v = [-.5, .75, .62], l = hypot(...v); return v.map((c) => c / l); })();
const H = (() => { const v = [L[0], L[1], L[2] + 1], l = hypot(...v); return v.map((c) => c / l); })();

function render(name, scale, rows) {
  const own = scenes[name], sc = own.like ? { ...scenes[own.like], map: own.map } : own;
  const W = Math.round(sc.size[0] * scale) * 2, Hh = Math.round(sc.size[1] * scale) * 2, step = sc.w / W;
  const ct = cos(sc.turn), st = sin(sc.turn), tl = sc.tilt ?? .14, cq = cos(tl), sq = sin(tl), cl = cos(sc.lean ?? 0), sl = sin(sc.lean ?? 0);
  // View space (x right, y up, z towards the viewer) to the model's own space
  const at = (x, y, z) => { const X = x * cl - y * sl, Y0 = x * sl + y * cl, Y = Y0 * cq + z * sq, Z = -Y0 * sq + z * cq; best = 9; mat = 'red'; sc.map(X * ct + Z * st, Y, -X * st + Z * ct); return best; };
  const out = [];
  for (const row of rows) {
    const line = new Float32Array(W * 4), y = sc.cy + sc.h / 2 - (row + .5) * step;
    for (let i = 0; i < W; i++) {
      const x = sc.cx - sc.w / 2 + (i + .5) * step; let z = 3, d = 0, hit = false;
      for (let k = 0; k < 110 && z > -3; k++) { d = at(x, y, z); if (d < .0025) { hit = true; break; } z -= d * .85; }
      if (!hit) continue;
      const m = M[mat], name2 = mat, e = .004, n = [at(x + e, y, z) - at(x - e, y, z), at(x, y + e, z) - at(x, y - e, z), at(x, y, z + e) - at(x, y, z - e)], l = hypot(...n) || 1; n[0] /= l; n[1] /= l; n[2] /= l;
      let shade = 1; for (let t = .05, k = 0; k < 22 && t < 2.6; k++) { const q = at(x + n[0] * .02 + L[0] * t, y + n[1] * .02 + L[1] * t, z + n[2] * .02 + L[2] * t); shade = min(shade, (9 * q) / t); if (shade < .02) break; t += clamp(q, .03, .25); }
      let ao = 0; for (let k = 1; k <= 4; k++) { const q = .07 * k; ao += (q - at(x + n[0] * q, y + n[1] * q, z + n[2] * q)) / (1 << k); } ao = clamp(1 - 3.4 * ao, .25);
      shade = clamp(shade); let [c, shine, sharp2, glow = 0] = m;
      if (name2 === 'pine') { // snow settles on the broad slopes, not on every needle
        const E = .09, u = at(x, y + E, z) - at(x, y - E, z), v = hypot(u, at(x + E, y, z) - at(x - E, y, z), at(x, y, z + E) - at(x, y, z - E)) || 1, s = clamp((u / v - .6 + .3 * sin(x * 6.1 + z * 5) * sin(y * 5.3 + x * 3.7) + .12 * sin(x * 17) * sin(y * 15 + z * 13)) * 5) * .95; c = c.map((v, q) => v + (M.snow[0][q] - v) * s); }
      const key = max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) * shade, sky = .5 + .5 * n[1], fill = max(0, n[0] * .75 + n[2] * .55), rim = pow(1 - max(0, n[2]), 3), hi = pow(max(0, n[0] * H[0] + n[1] * H[1] + n[2] * H[2]), sharp2) * shine * shade;
      const mirror = shine > .7 ? pow(clamp(.5 + .5 * sin(n[1] * 5 + n[0] * 2)), 4) * .22 * shine : 0; // a hint of a room in shiny things
      const light = [2.35 * key + ao * (.42 * sky + .2 * fill + .16), 2.2 * key + ao * (.45 * sky + .19 * fill + .15), 2.0 * key + ao * (.56 * sky + .2 * fill + .17)];
      for (let q = 0; q < 3; q++) { const v = c[q] * light[q] * .72 + hi * .8 * (name2 === 'gold' ? c[q] + .25 : 1) + mirror * (c[q] + .1) + rim * ao * .2 * (c[q] * .6 + .25) + glow * c[q]; line[i * 4 + q] = pow(clamp(v * (1 + v * .12) / (1 + v * .45) * 1.12), 1 / 2.2); }
      line[i * 4 + 3] = 1;
    }
    out.push([row, line]);
  }
  return out;
}

if (isMainThread) {
  const scale = +(process.argv[2] ?? 1), dir = process.argv[3] ?? 'public/themes/christmas', crew = max(2, min(12, os.cpus().length - 2)), t0 = Date.now();
  const s = scenes.santa, only = process.argv[4]?.split(',');
  for (const name of Object.keys(scenes)) {
    if (only && !only.includes(name)) continue;
    const size = (scenes[name].like ? s : scenes[name]).size, w = Math.round(size[0] * scale), h = Math.round(size[1] * scale), W = w * 2, H2 = h * 2, small = Buffer.alloc(w * h * 4), big = new Float32Array(W * H2 * 4);
    await Promise.all(Array.from({ length: crew }, (_, i) => new Promise((ok, no) => {
      const rows = []; for (let r = i; r < H2; r += crew) rows.push(r);
      const wk = new Worker(new URL(import.meta.url), { workerData: { name, scale, rows } });
      wk.on('error', no); wk.on('message', (m) => { for (const [r, l] of m) big.set(l, r * W * 4); ok(); });
    })));
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = [0, 0, 0, 0]; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const o = ((y * 2 + j) * W + x * 2 + i) * 4; for (let q = 0; q < 4; q++) c[q] += big[o + q]; }
      for (let q = 0; q < 3; q++) small[(y * w + x) * 4 + q] = c[3] ? (c[q] / c[3]) * 255 : 0; small[(y * w + x) * 4 + 3] = c[3] * 63.75;
    }
    const info = await sharp(small, { raw: { width: w, height: h, channels: 4 } }).webp({ quality: 86, alphaQuality: 95 }).toFile(`${dir}/${name}.webp`);
    console.log(name, w, h, `${Math.round(info.size / 1024)} KB`, `${((Date.now() - t0) / 1000).toFixed(1)}s`);
  }
} else parentPort.postMessage(render(workerData.name, workerData.scale, workerData.rows));
