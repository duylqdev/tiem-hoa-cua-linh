// Draws the flat 2D pictures of the Christmas and Tết themes into public/themes: node scripts/draw-themes.mjs
import { writeFileSync } from 'node:fs';
const { sin, cos, PI, hypot, abs } = Math;
let seed = 1;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const any = (a, b) => a + rnd() * (b - a);
const n = (v) => +v.toFixed(1);
const save = (file, w, h, body) => { const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body.replace(/\n\s*/g, '')}</svg>\n`; writeFileSync(`public/themes/${file}.svg`, svg); console.log(file, `${Math.round(svg.length / 1024)} KB`); };
const line = (d, colour, width, more = '') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const fill = (d, colour, more = '') => `<path d="${d}" fill="${colour}" ${more}/>`;
const dot = (x, y, r, colour) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${colour}"/>`;
const oval = (x, y, a, b, colour, turn = 0) => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${a}" ry="${b}" fill="${colour}"${turn ? ` transform="rotate(${turn} ${n(x)} ${n(y)})"` : ''}/>`;
const bar = (x, y, w, h, colour, r = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${colour}"/>`;

/* ---------- Christmas ---------- */
const RED = '#d92b3c', DEEP = '#b21c2f', WHITE = '#fff', SHADE = '#dfe8f0', GOLD = '#f6bd42', AMBER = '#dd9422', INK = '#33202b', GREEN = '#1f8a5b';
save('christmas/santa', 280, 329, `
  <clipPath id="c"><path d="M140 148C92 148 74 192 64 272Q140 298 216 272C206 192 188 148 140 148Z"/></clipPath>
  ${oval(140, 317, 122, 12, '#f7fbfd')}
  ${fill('M96 262H184V296H96Z', DEEP)}
  ${fill('M92 292H134V314H80Q78 296 92 292ZM146 292H188Q202 296 200 314H146Z', INK)}
  <g clip-path="url(#c)">${bar(60, 140, 160, 160, RED, 0)}${fill('M172 140Q196 210 188 300H230V140Z', DEEP)}${line('M140 170V290', WHITE, 18)}${line('M56 224Q140 250 224 224', INK, 20)}</g>
  ${line('M68 272Q140 298 212 272', WHITE, 24)}${line('M150 294Q184 290 212 275', SHADE, 8)}
  ${bar(120, 222, 40, 32, GOLD, 6)}${bar(129, 230, 22, 16, INK, 3)}
  ${line('M196 178Q246 208 208 236', DEEP, 38)}${line('M194 176Q238 206 204 232', RED, 32)}
  ${line('M200 222L212 244', WHITE, 18)}${oval(192, 243, 17, 14, GREEN, 20)}${oval(196, 229, 6, 10, GREEN, 60)}
  ${dot(140, 112, 44, '#f9cda9')}
  ${fill('M94 104C88 150 100 186 140 200C180 186 192 150 186 104C180 118 172 126 158 128H122C108 126 100 118 94 104Z', WHITE)}
  ${fill('M150 197C180 184 192 150 186 104C184 110 181 115 177 119C182 150 172 180 150 197Z', SHADE)}
  ${dot(108, 122, 9, '#f2968c')}${dot(172, 122, 9, '#f2968c')}
  ${fill('M140 134C128 122 108 126 102 144C116 150 132 148 140 140C148 148 164 150 178 144C172 126 152 122 140 134Z', WHITE, `stroke="${SHADE}" stroke-width="2.5"`)}
  ${oval(140, 126, 11, 9, '#ee7d72')}
  ${dot(122, 110, 5, INK)}${dot(158, 110, 5, INK)}${dot(123.5, 108, 1.6, WHITE)}${dot(159.5, 108, 1.6, WHITE)}
  ${line('M113 99Q121 94 129 98M151 98Q159 94 167 99', WHITE, 5)}
  ${fill('M96 84C98 32 150 4 190 34C214 46 226 66 226 88L204 82C200 70 194 64 184 64V84Z', RED)}
  ${fill('M150 16C166 16 178 24 190 34C214 46 226 66 226 88L204 82C200 70 194 64 184 64C178 40 168 26 150 16Z', DEEP)}
  ${dot(216, 94, 15, WHITE)}${bar(88, 74, 104, 25, WHITE, 12.5)}${line('M110 93H176', SHADE, 5)}`);
save('christmas/arm', 280, 329, `${line('M92 184L48 122', DEEP, 38)}${line('M90 182L48 122', RED, 32)}
  ${oval(32, 86, 16, 21, GREEN, -18)}${oval(50, 90, 7, 13, GREEN, 38)}${line('M32 118L58 101', WHITE, 19)}`);

seed = 9;
{
  // Each tier: top, bottom, half width
  const tiers = [[216, 306, 116], [156, 242, 94], [104, 182, 72], [56, 126, 50]], C = 140;
  const tier = ([a, b, w], i) => {
    const lobes = 6 - i, step = (2 * w) / lobes; let hem = '';
    for (let k = 0; k < lobes; k++) hem += `q${n(-step / 2)} 17 ${n(-step)} 0`;
    const shape = `M${C} ${a}Q${C + w * .45} ${n(a + (b - a) * .62)} ${C + w} ${b}${hem}Q${n(C - w * .45)} ${n(a + (b - a) * .62)} ${C} ${a}Z`;
    // snow on the tips of the tier
    let snow = ''; for (const s of [-1, 1]) snow += fill(`M${C + s * w} ${b}Q${n(C + s * w * .62)} ${n(b - 22)} ${n(C + s * w * .42)} ${n(a + (b - a) * .52)}Q${n(C + s * w * .5)} ${n(b - 12)} ${n(C + s * w * .6)} ${n(b - 9)}Q${n(C + s * w * .72)} ${n(b + 5)} ${n(C + s * w * .8)} ${n(b - 1)}Q${n(C + s * w * .92)} ${n(b + 10)} ${C + s * w} ${b}Z`, WHITE);
    return fill(shape, i % 2 ? '#219160' : '#1c8056') + `<clipPath id="t${i}"><path d="${shape}"/></clipPath><g clip-path="url(#t${i})">${fill(`M${C + 14} ${a}Q${C + w * .3} ${b - 20} ${C + w * .24} ${b + 20}H${C + w + 5}V${a}Z`, '#125f40', 'opacity=".45"')}</g>` + snow
      + line(`M${n(C - w * .56)} ${n(b - 25)}Q${C} ${n(b + 2)} ${n(C + w * .56)} ${n(b - 25)}`, GOLD, 4);
  };
  const ball = (x, y, c, r = 9) => `${bar(x - 3, y - r - 4, 6, 6, AMBER, 1.5)}${dot(x, y, r, c)}${oval(x - r * .35, y - r * .35, r * .26, r * .36, '#ffffffb0', 35)}`;
  const gift = (x, y, w, h, c, d, r) => `${bar(x, y, w, h, c, 3)}${bar(x + w * .72, y, w * .28, h, d, 3)}${bar(x + w / 2 - 5, y, 10, h, r, 0)}${bar(x - 4, y - 5, w + 8, 13, c, 3)}${bar(x + w / 2 - 5, y - 5, 10, 13, r, 0)}${oval(x + w / 2 - 10, y - 11, 11, 6, r, 25)}${oval(x + w / 2 + 10, y - 11, 11, 6, r, -25)}${dot(x + w / 2, y - 7, 4.5, r)}`;
  let star = ''; for (let i = 0; i < 10; i++) { const r = i % 2 ? 11 : 26, a = (i * PI) / 5; star += `${i ? 'L' : 'M'}${n(C + sin(a) * r)} ${n(42 - cos(a) * r)}`; }
  save('christmas/tree', 280, 378, `${oval(140, 363, 134, 15, '#f7fbfd')}${bar(124, 300, 32, 60, '#8a4f2d', 4)}${bar(142, 300, 14, 60, '#6c3a20', 3)}
    ${tiers.map(tier).join('')}
    ${ball(84, 288, RED)}${ball(140, 293, '#4a90d9')}${ball(196, 288, GOLD)}${ball(104, 226, GOLD)}${ball(150, 233, RED)}${ball(188, 224, '#4a90d9')}${ball(116, 170, '#4a90d9')}${ball(162, 170, GOLD)}${ball(140, 118, RED)}
    ${fill(`${star}Z`, GOLD, `stroke="${GOLD}" stroke-width="5" stroke-linejoin="round"`)}${fill(`M${C} 16L146.500 33L165 34L151 45L155 63L${C} 53Z`, AMBER, 'opacity=".55"')}
    ${gift(38, 318, 56, 46, RED, DEEP, GOLD)}${gift(196, 310, 48, 54, '#4a90d9', '#336fb0', GOLD)}${gift(154, 334, 38, 31, GOLD, AMBER, RED)}`);
}
save('christmas/bell', 168, 185, `<g transform="rotate(16 84 92)">${dot(84, 158, 13, AMBER)}
  ${fill('M84 48C54 48 46 74 44 104C42 126 36 134 24 144H144C132 134 126 126 124 104C122 74 114 48 84 48Z', GOLD)}
  ${fill('M94 49C116 52 122 76 124 104C126 126 132 134 144 144H108C112 112 110 74 94 49Z', AMBER)}${bar(18, 138, 132, 15, GOLD, 7.5)}${line('M64 76Q58 90 57 110', '#ffe3a3', 7)}
  ${fill('M84 42C66 10 34 14 30 32C28 50 58 56 84 42Z', RED)}${fill('M84 42C102 10 134 14 138 32C140 50 110 56 84 42Z', RED)}${fill('M84 42C68 28 52 26 46 34C50 44 66 46 84 42ZM84 42C100 28 116 26 122 34C118 44 102 46 84 42Z', DEEP)}
  ${line('M80 48L66 74M88 48L102 74', RED, 11)}${dot(84, 43, 11, DEEP)}</g>`);
{
  const hook = 'M58 168V62C58 14 122 14 122 62V72', stripes = Array.from({ length: 13 }, (_, i) => `M20 ${i * 24 - 60}l120 -56`).join('');
  save('christmas/cane', 141, 185, `<g transform="rotate(-14 70 92)"><mask id="m"><path d="${hook}" fill="none" stroke="#fff" stroke-width="27" stroke-linecap="round"/></mask>
    <g mask="url(#m)">${bar(20, 0, 130, 185, WHITE, 0)}${line(stripes.replace(/M20 (-?\d+)/g, (_, y) => `M20 ${+y + 60}`), RED, 12)}${line('M67 172V64C67 30 112 30 113 62', '#7a1020', 7, 'opacity=".16"')}</g>
    ${fill('M58 116C38 92 16 96 10 108C14 126 38 128 58 116ZM58 116C78 92 100 96 106 108C102 126 78 128 58 116Z', GREEN)}${dot(52, 114, 8, RED)}${dot(66, 114, 8, DEEP)}</g>`);
}

/* ---------- Tết ---------- */
const LUCKY = '#cf2030', DARK = '#a51322', WOOD = '#6e4130', LEAF = '#6faa3c', PINE = '#3f7f3a';
// Blossoms are drawn once and placed many times
const blossom = (id, petal, edge, heart) => `<g id="${id}">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-6" rx="4.700" ry="5.400" fill="${petal}" transform="rotate(${a})"/>`).join('')}${[36, 108, 180, 252, 324].map((a) => `<path d="M0 0V-5" stroke="${edge}" stroke-width="1.200" transform="rotate(${a})"/>`).join('')}<circle r="2.400" fill="${heart}"/></g>`.replace(/\.(\d)00/g, '.$1');
const PEACH = [blossom('a', '#f27a9b', '#d64773', '#ffd56b'), blossom('b', '#f9a8bd', '#e2638a', '#ffd56b'), blossom('d', '#e45a83', '#b93160', '#ffd56b')].join('');
const MAI = [blossom('a', '#fcc419', '#e08a00', '#c9500c'), blossom('b', '#ffd84d', '#eba000', '#c9500c'), blossom('d', '#f4ab0b', '#c97800', '#a83c08')].join('');
const spot = (id, x, y, s) => `<use href="#${id}" transform="translate(${n(x)} ${n(y)})rotate(${Math.round(any(0, 72))})scale(${n(s * 10) / 10})"/>`.replace(/scale\(([\d.]+)\)/, (_, v) => `scale(${(+v).toFixed(2)})`);
const leaf = (x, y, l, turn, c) => `<path d="M0 0Q${n(l * .5)} ${n(-l * .36)} ${n(l)} 0Q${n(l * .5)} ${n(l * .36)} 0 0Z" fill="${c}" transform="translate(${n(x)} ${n(y)})rotate(${Math.round(turn)})"/>`;
const envelope = (x, y, s, turn) => `<g transform="translate(${x} ${y})rotate(${turn})scale(${s})">${line('M0 -30V-19', GOLD, 2)}${bar(-13, -19, 26, 38, LUCKY, 3)}${fill('M-13 -16V-10L0 0L13 -10V-16A3 3 0 0 0 10 -19H-10A3 3 0 0 0 -13 -16Z', DARK)}${dot(0, 1, 6, GOLD)}${bar(-2, -1, 4, 4, LUCKY, 0)}</g>`;

const plant = ({ file, defs, start, trunk, limbs, lean, reach, buds, leaves, pot, foot, hang }) => {
  seed = start; let wood = '', back = '', front = '', twigs = '';
  const at = (t) => { const f = t * (trunk.length - 1), i = Math.min(trunk.length - 2, Math.floor(f)), k = f - i; return [trunk[i][0] + (trunk[i + 1][0] - trunk[i][0]) * k, trunk[i][1] + (trunk[i + 1][1] - trunk[i][1]) * k]; };
  for (let i = 0; i < trunk.length - 1; i++) wood += line(`M${trunk[i]}L${trunk[i + 1]}`, WOOD, n(15 - i * 2.1));
  wood += line(`M${trunk.slice(0, 4).map(([x, y]) => `${x + 3} ${y}`).join('L')}`, '#54301f', 4);
  for (let i = 0; i < limbs; i++) {
    const t = .24 + .76 * (i / (limbs - 1)), side = i % 2 ? 1 : -1, [x, y] = at(t), len = reach(t) * any(.88, 1.1), up = lean(t) + any(-.1, .1);
    const p = (k) => [x + side * len * k * cos(up), y - len * k * sin(up) - sin(k * PI) * len * .1]; // rises, then arches a little
    let d = `M${n(x)} ${n(y)}`; for (let k = 1; k <= 5; k++) d += `L${p(k / 5).map((v) => n(v + (k < 5 ? any(-2.5, 2.5) : 0))).join(' ')}`;
    twigs += line(d, WOOD, n(6.5 - t * 3));
    const many = Math.round(len / 6.2);
    for (let k = 0; k < many; k++) {
      const [bx, by] = p(.16 + .9 * (k / many)), off = any(-1, 1) * (13 + 6 * sin((k / many) * PI)), fx = bx + any(-5, 5), fy = by + off, kind = rnd();
      if (abs(off) > 6) twigs += line(`M${n(bx)} ${n(by)}L${n(fx)} ${n(fy)}`, WOOD, 1.8);
      if (kind < .74) { const f = spot(rnd() < .45 ? 'a' : rnd() < .6 ? 'b' : 'd', fx, fy, any(.72, 1.12)); rnd() < .3 ? back += f : front += f; }
      else if (kind < .74 + leaves) front += leaf(fx, fy, any(9, 14), any(-150, -30), rnd() < .6 ? LEAF : PINE);
      else front += dot(fx, fy, n(any(2.4, 3.6)), buds);
    }
  }
  save(file, 280, 378, `<defs>${defs}</defs>${oval(140, 364, 130, 12, DARK)}${oval(140, 361, 130, 12, LUCKY)}<ellipse cx="140" cy="361" rx="120" ry="8.500" fill="none" stroke="${GOLD}" stroke-width="2"/>${back}${wood}${twigs}${front}${hang}${pot}${foot}`);
};
const zigzag = [[140, 296], [150, 262], [128, 226], [147, 186], [132, 144], [142, 108], [138, 80]];
plant({ file: 'tet/dao', defs: PEACH, start: 14, trunk: zigzag, limbs: 17, lean: (t) => .08 + t * .8, reach: (t) => 126 - 50 * t, buds: '#c92a5a', leaves: .1,
  hang: envelope(66, 208, .9, -6) + envelope(212, 192, .9, 7) + envelope(146, 128, .8, -4),
  pot: `${fill('M96 298H184C194 322 182 346 170 358H110C98 346 86 322 96 298Z', '#f4f7fb')}${fill('M160 298H184C194 322 182 346 170 358H148C164 340 168 318 160 298Z', '#d5dfec')}${bar(90, 290, 100, 13, '#2f6db5', 6)}${line('M106 312H174M112 351H168', '#2f6db5', 3)}${[116, 140, 164].map((x) => `<g transform="translate(${x} 331)scale(.85)"><circle r="10" fill="none" stroke="#2f6db5" stroke-width="3"/><circle r="4" fill="#2f6db5"/></g>`).join('')}`,
  foot: `${bar(34, 318, 50, 44, '#4f8f3a', 5)}${fill('M66 318H79A5 5 0 0 1 84 323V357A5 5 0 0 1 79 362H66Z', '#3c7430')}${line('M50 318V362M68 318V362M34 332H84M34 348H84', '#f3e2ae', 2.5)}${bar(46, 330, 26, 20, LUCKY, 2)}${dot(59, 340, 5.5, GOLD)}
    <clipPath id="w"><ellipse cx="222" cy="338" rx="33" ry="26"/></clipPath>${oval(222, 338, 33, 26, '#3f8f45')}<g clip-path="url(#w)">${line('M194 338Q222 304 250 338M190 344Q222 330 254 344M196 354Q222 356 248 354', '#1d5b2c', 5)}</g>${line('M222 313Q222 305 229 303', PINE, 4)}` });
plant({ file: 'tet/mai', defs: MAI, start: 37, trunk: zigzag.map(([x, y]) => [280 - x, y]), limbs: 18, lean: (t) => .34 + t * .62, reach: (t) => 116 - 46 * t * t, buds: '#a9b83a', leaves: .16,
  hang: envelope(72, 190, .9, 5) + envelope(206, 214, .9, -7) + envelope(134, 134, .8, 4),
  pot: `${fill('M92 298H188L174 358H106Z', LUCKY)}${fill('M160 298H188L174 358H152Z', DARK)}${bar(86, 288, 108, 15, GOLD, 5)}${bar(102, 352, 76, 8, GOLD, 4)}${fill('M140 309L156 328L140 347L124 328Z', GOLD)}${dot(140, 328, 7, LUCKY)}`,
  foot: `${[[44, 349], [74, 349], [59, 326]].map(([x, y]) => `${dot(x, y, 15, '#f58a1f')}${oval(x - 5, y - 5, 3, 4.5, '#ffc078', 35)}${leaf(x, y - 13, 13, -25, PINE)}`).join('')}
    ${[[196, 344], [206, 325]].map(([x, y]) => `${bar(x, y, 54, 18, '#4f8f3a', 9)}${bar(x + 2, y + 11, 50, 7, '#3c7430', 4)}${line(`M${x + 14} ${y + 1}V${y + 17}M${x + 27} ${y + 1}V${y + 17}M${x + 40} ${y + 1}V${y + 17}`, '#f3e2ae', 2.5)}`).join('')}` });

const WOOL = '#fffaf0', TINT = '#ecdcc6', HORN = '#a9764a', CLOTH = '#f3b32f';
save('tet/goat', 280, 329, `<defs>${PEACH}</defs>${oval(140, 319, 104, 9, DARK)}${oval(140, 316, 104, 9, LUCKY)}
  ${line('M118 272V298M162 272V298', TINT, 26)}${fill('M100 300Q102 288 118 288T136 300V314H100ZM144 300Q146 288 162 288T180 300V314H144Z', INK)}
  <clipPath id="r"><path d="M112 160Q140 148 168 160C184 196 198 244 204 284Q140 304 76 284C82 244 96 196 112 160Z"/></clipPath>
  <g clip-path="url(#r)">${bar(70, 140, 140, 170, LUCKY, 0)}${fill('M166 140C176 200 182 250 178 310H220V140Z', DARK)}
    ${[[112, 214], [146, 232], [104, 256], [138, 272], [172, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${GOLD}" stroke-width="2.500"/><circle cx="${x}" cy="${y}" r="3.500" fill="${GOLD}"/>`).join('')}${line('M70 286Q140 306 210 286', GOLD, 9)}</g>
  ${line('M140 166Q168 176 176 208', GOLD, 3)}${dot(153, 171, 4, GOLD)}${dot(167, 185, 4, GOLD)}${dot(175, 203, 4, GOLD)}
  ${line('M120 160Q140 170 160 160', CLOTH, 13)}
  ${line('M178 178Q206 196 212 218', DARK, 38)}${line('M176 176Q204 194 210 214', LUCKY, 32)}${line('M196 228L228 212', GOLD, 8)}${line('M224 246V196', WOOD, 5)}${dot(220, 234, 14, WOOL)}
  <use href="#b" transform="translate(224 186)scale(1.900)"/>${dot(231, 214, 4, '#c92a5a')}
  ${line('M112 62C96 34 72 30 58 46', HORN, 17)}${line('M168 62C184 34 208 30 222 46', HORN, 17)}${line('M100 43L90 53M84 33L79 46M69 34L70 47M180 43L190 53M196 33L201 46M211 34L210 47', '#85582f', 3)}
  ${fill('M94 104C70 88 46 94 38 112C54 126 78 126 96 118Z', WOOL)}${fill('M186 104C210 88 234 94 242 112C226 126 202 126 184 118Z', TINT)}${fill('M88 107C74 99 58 101 51 111C62 118 76 118 88 114ZM192 107C206 99 222 101 229 111C218 118 204 118 192 114Z', '#f5b5ac')}
  ${fill('M128 152Q132 184 142 190Q150 180 154 152Z', TINT)}
  ${fill('M140 56C104 56 88 82 90 108C92 134 114 160 140 160C166 160 188 134 190 108C192 82 176 56 140 56Z', WOOL)}
  ${oval(140, 134, 29, 23, '#fbdcc4')}${fill('M128 122Q140 116 152 122Q150 132 140 133Q130 132 128 122Z', '#e98078')}${line('M140 133V139M127 140Q133 148 140 140Q147 148 153 140', INK, 3)}
  ${dot(114, 106, 8, INK)}${dot(166, 106, 8, INK)}${dot(117, 103, 2.8, WHITE)}${dot(169, 103, 2.8, WHITE)}${oval(102, 124, 9, 6, '#f7b3a8')}${oval(178, 124, 9, 6, '#f7b3a8')}
  ${dot(126, 88, 11, WOOL)}${dot(140, 91, 12, WOOL)}${dot(154, 88, 11, WOOL)}
  ${line('M104 78Q140 92 176 78', '#d8921a', 15)}${line('M104 73Q140 87 176 73', CLOTH, 13)}${line('M106 61Q140 75 174 61', '#d8921a', 13)}${line('M107 57Q140 70 173 57', CLOTH, 11)}${fill('M110 50Q140 32 170 50Q140 64 110 50Z', LUCKY)}`.replace(/\.(\d)00"/g, '.$1"'));
save('tet/arm', 280, 329, `${line('M104 184L54 154', DARK, 36)}${line('M102 182L54 154', LUCKY, 30)}${line('M40 166L58 136', GOLD, 8)}${envelope(28, 104, 1.45, -14).replace(line('M0 -30V-19', GOLD, 2), '')}${dot(36, 141, 14, WOOL)}${line('M27 134Q35 128 43 133', TINT, 3)}`);
save('tet/lantern', 168, 220, `${line('M84 6V26', AMBER, 5)}${bar(54, 24, 60, 14, GOLD, 5)}${oval(84, 84, 72, 52, LUCKY)}${fill('M84 32A72 52 0 0 1 84 136C124 128 124 40 84 32Z', DARK, 'opacity=".55"')}${oval(48, 66, 9, 17, '#f0606a', 28)}
  ${line('M84 34C36 40 36 128 84 134M84 34C132 40 132 128 84 134M84 34V134', GOLD, 3)}${bar(54, 130, 60, 14, GOLD, 5)}${line('M84 144V160', AMBER, 5)}${dot(84, 162, 9, GOLD)}${fill('M75 168H93L98 214H70Z', LUCKY)}${line('M80 174L78 212M88 174L90 212', DARK, 3)}`);
save('tet/lixi', 150, 196, `<g transform="rotate(11 75 98)">${bar(28, 24, 94, 150, LUCKY, 8)}${bar(35, 31, 80, 136, 'none', 5).replace('/>', ` stroke="${GOLD}" stroke-width="3"/>`)}${fill('M28 32A8 8 0 0 1 36 24H114A8 8 0 0 1 122 32V48L75 82L28 48Z', DARK)}${line('M30 49L75 82L120 49', GOLD, 4)}${dot(75, 104, 27, GOLD)}<g transform="translate(75 104)scale(2.05)">${blossom('q', '#d8283a', '#a51322', '#ffe08a').replace(' id="q"', '')}</g>${line('M56 148H94', GOLD, 4)}</g>`);

// Blossom branches that rest along the top of a picture
const bough = (path, { every, size, thick }) => {
  let wood = '', twig = '', back = '', front = ''; const mai = MAI.replace(/id="(\w)"/g, 'id="m$1"');
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, ay] = path[i], [bx, by] = path[i + 1], l = hypot(bx - ax, by - ay), nx = (by - ay) / l, ny = -(bx - ax) / l;
    wood += line(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`, WOOD, n(thick(i / path.length)));
    for (let s = any(0, every); s < l; s += every * any(.6, 1.4)) {
      const x = ax + (bx - ax) * s / l, y = ay + (by - ay) * s / l, side = rnd() < .66 ? 1 : -1, o = side * any(3, side > 0 ? 16 : 20), ex = x + nx * o + any(-7, 7), ey = y + ny * o, kind = rnd();
      twig += line(`M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}`, WOOD, 2.2);
      if (kind < .64) { const f = spot((rnd() < .13 ? 'm' : '') + (rnd() < .45 ? 'a' : rnd() < .6 ? 'b' : 'd'), ex, ey, size * any(.75, 1.15)); rnd() < .3 ? back += f : front += f; }
      else if (kind < .82) front += leaf(ex, ey, 14 * size, side > 0 ? any(-150, -30) : any(30, 150), rnd() < .6 ? LEAF : PINE);
      else front += dot(ex, ey, n(3.6 * size), '#c92a5a');
    }
  }
  return `<defs>${PEACH}${mai}</defs>${back}${wood}${twig}${front}`;
};
seed = 51;
save('tet/branch', 900, 70, bough(Array.from({ length: 31 }, (_, i) => [i * 31 - 10, 34 + 5 * sin(i * 1.1) + any(-2, 2)]), { every: 15, size: 1, thick: () => 6 }));
seed = 77;
save('tet/hex', 336, 385, bough(Array.from({ length: 15 }, (_, i) => { const x = 14 + i * 22; return [x, 21 + abs(x - 168) * .577 + any(-2, 2)]; }), { every: 10, size: 1.15, thick: (t) => 6 - t * 2.500 }));

// A row of scallops for the edge of a coloured band
const scallop = (file, colour) => save(file, 36, 16, `${fill('M0 0H36V3A18 13 0 0 1 0 3Z', colour)}${line('M0 3A18 11 0 0 0 36 3M9 0A9 6 0 0 0 27 0', GOLD, 2)}`);
scallop('tet/edge', LUCKY); scallop('tet/edge-footer', '#8a0f1d'); scallop('tet/edge-gold', '#f9d98f');
save('tet/string', 120, 18, line('M0 2Q60 26 120 2', '#7a1a12', 2));
