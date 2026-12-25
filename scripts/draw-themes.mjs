// Draws the flat 2D pictures of the Christmas, Tết, Valentine and 8/3 themes into public/themes: node scripts/draw-themes.mjs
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
    ${fill(`${star}Z`, GOLD, `stroke="${GOLD}" stroke-width="5" stroke-linejoin="round"`)}${fill(`M${C} 16L146.5 33L165 34L151 45L155 63L${C} 53Z`, AMBER, 'opacity=".55"')}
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
const blossom = (id, petal, edge, heart) => `<g id="${id}">${[0, 72, 144, 216, 288].map((a) => `<ellipse cy="-6" rx="4.7" ry="5.4" fill="${petal}" transform="rotate(${a})"/>`).join('')}${[36, 108, 180, 252, 324].map((a) => `<path d="M0 0V-5" stroke="${edge}" stroke-width="1.2" transform="rotate(${a})"/>`).join('')}<circle r="2.4" fill="${heart}"/></g>`.replace(/\.(\d)00/g, '.$1');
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
  save(file, 280, 378, `<defs>${defs}</defs>${oval(140, 364, 130, 12, DARK)}${oval(140, 361, 130, 12, LUCKY)}<ellipse cx="140" cy="361" rx="120" ry="8.5" fill="none" stroke="${GOLD}" stroke-width="2"/>${back}${wood}${twigs}${front}${hang}${pot}${foot}`);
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
    ${[[112, 214], [146, 232], [104, 256], [138, 272], [172, 262]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${GOLD}" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="3.5" fill="${GOLD}"/>`).join('')}${line('M70 286Q140 306 210 286', GOLD, 9)}</g>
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
const TET = { defs: PEACH + MAI.replace(/id="(\w)"/g, 'id="m$1"'), pick: () => (rnd() < .13 ? 'm' : '') + (rnd() < .45 ? 'a' : rnd() < .6 ? 'b' : 'd'), stem: WOOD, bud: '#c92a5a' };
const bough = (path, { every, size, thick, defs, pick, stem, bud } = {}) => {
  let wood = '', twig = '', back = '', front = '';
  for (let i = 0; i < path.length - 1; i++) {
    const [ax, ay] = path[i], [bx, by] = path[i + 1], l = hypot(bx - ax, by - ay), nx = (by - ay) / l, ny = -(bx - ax) / l;
    wood += line(`M${n(ax)} ${n(ay)}L${n(bx)} ${n(by)}`, stem, n(thick(i / path.length)));
    for (let s = any(0, every); s < l; s += every * any(.6, 1.4)) {
      const x = ax + (bx - ax) * s / l, y = ay + (by - ay) * s / l, side = rnd() < .66 ? 1 : -1, o = side * any(3, side > 0 ? 16 : 20), ex = x + nx * o + any(-7, 7), ey = y + ny * o, kind = rnd();
      twig += line(`M${n(x)} ${n(y)}L${n(ex)} ${n(ey)}`, stem, 2.2);
      if (kind < .64) { const f = spot(pick(), ex, ey, size * any(.75, 1.15)); rnd() < .3 ? back += f : front += f; }
      else if (kind < .82) front += leaf(ex, ey, 14 * size, side > 0 ? any(-150, -30) : any(30, 150), rnd() < .6 ? LEAF : PINE);
      else front += dot(ex, ey, n(3.6 * size), bud);
    }
  }
  return `<defs>${defs}</defs>${back}${wood}${twig}${front}`;
};
seed = 51;
save('tet/branch', 900, 70, bough(Array.from({ length: 31 }, (_, i) => [i * 31 - 10, 34 + 5 * sin(i * 1.1) + any(-2, 2)]), { ...TET, every: 15, size: 1, thick: () => 6 }));
seed = 77;
save('tet/hex', 336, 385, bough(Array.from({ length: 15 }, (_, i) => { const x = 14 + i * 22; return [x, 21 + abs(x - 168) * .577 + any(-2, 2)]; }), { ...TET, every: 10, size: 1.15, thick: (t) => 6 - t * 2.5 }));

// A row of scallops for the edge of a coloured band
const scallop = (file, colour, trim = GOLD) => save(file, 36, 16, `${fill('M0 0H36V3A18 13 0 0 1 0 3Z', colour)}${line('M0 3A18 11 0 0 0 36 3M9 0A9 6 0 0 0 27 0', trim, 2)}`);
scallop('tet/edge', LUCKY); scallop('tet/edge-footer', '#8a0f1d'); scallop('tet/edge-gold', '#f9d98f');
save('tet/string', 120, 18, line('M0 2Q60 26 120 2', '#7a1a12', 2));

/* ---------- Shared by Valentine and 8/3 ---------- */
const along = (step = 31) => Array.from({ length: 31 }, (_, i) => [i * step - 10, 34 + 5 * sin(i * 1.1) + any(-2, 2)]);
const gable = () => Array.from({ length: 15 }, (_, i) => { const x = 14 + i * 22; return [x, 21 + abs(x - 168) * .577 + any(-2, 2)]; });
const garland = (dir, start, look) => {
  seed = start; save(dir + '/branch', 900, 70, bough(along(), { ...look, every: 15, size: 1, thick: () => 5 }));
  seed = start + 30; save(dir + '/hex', 336, 385, bough(gable(), { ...look, every: 10, size: 1.15, thick: (t) => 5 - t * 2 }));
};
const heart = (x, y, s, colour, turn = 0) => '<path d="M0 34C-46 4 -40 -32 -18 -32C-8 -32 -2 -26 0 -18C2 -26 8 -32 18 -32C40 -32 46 4 0 34Z" fill="' + colour + '" transform="translate(' + n(x) + ' ' + n(y) + ')rotate(' + turn + ')scale(' + s + ')"/>';
const halfHeart = (x, y, s, colour, turn = 0) => '<path d="M0 34C46 4 40 -32 18 -32C12 -32 7 -30 4 -26C24 -20 24 8 0 34Z" fill="' + colour + '" transform="translate(' + n(x) + ' ' + n(y) + ')rotate(' + turn + ')scale(' + s + ')"/>';
const fullHeart = (x, y, s, [a, b], turn = 0) => heart(x, y, s, a, turn) + halfHeart(x, y, s, b, turn) + '<ellipse cx="-20" cy="-17" rx="5" ry="8" fill="#ffffff90" transform="translate(' + n(x) + ' ' + n(y) + ')rotate(' + turn + ')scale(' + s + ')rotate(35 -20 -17)"/>';
const gift = (x, y, w, h, c, d, r) => bar(x, y, w, h, c, 4) + bar(x + w * .7, y, w * .3, h, d, 4) + bar(x + w / 2 - 6, y, 12, h, r, 0) + bar(x - 5, y - 7, w + 10, 16, c, 4) + bar(x + w / 2 - 6, y - 7, 12, 16, r, 0);
const bow = (x, y, s, a, b) => '<g transform="translate(' + x + ' ' + y + ')scale(' + s + ')">' + fill('M0 0C-14 -20 -38 -18 -36 0C-38 18 -14 18 0 0ZM0 0C14 -20 38 -18 36 0C38 18 14 18 0 0Z', a) + fill('M0 0C-12 -9 -24 -8 -26 0C-24 8 -12 8 0 0ZM0 0C12 -9 24 -8 26 0C24 8 12 8 0 0Z', b) + line('M-4 4L-16 28M4 4L16 28', a, 8) + dot(0, 0, 7, b) + '</g>';

/* ---------- Valentine ---------- */
const ROSE = '#ee3f74', BERRY = '#c4245a', BLUSH = '#ffb3c9', PALE = '#ffe3ec', PLUM = '#4a1240';
const rose = (id, a, b, c) => '<g id="' + id + '">' + [0, 72, 144, 216, 288].map((q) => '<circle cy="-5.5" r="5.5" fill="' + a + '" transform="rotate(' + q + ')"/>').join('') + '<circle r="6.8" fill="' + b + '"/><path d="M-4.5 1C-4 -5 4 -5.5 4.5 -1C5 4 -2 5 -2 1C-2 -2 2 -2 2 .5" fill="none" stroke="' + c + '" stroke-width="1.7" stroke-linecap="round"/></g>';
garland('valentine', 91, { defs: rose('a', ROSE, '#e22d65', '#8f1340') + rose('b', '#ffc2d4', '#ff9dba', '#d9517f') + '<path id="d" d="M0 8C-11 1 -9 -8 -4 -8C-2 -8 0 -6 0 -4C0 -6 2 -8 4 -8C9 -8 11 1 0 8Z" fill="#ff6f98"/>', pick: () => (rnd() < .45 ? 'a' : rnd() < .7 ? 'b' : 'd'), stem: '#e8b75a', bud: '#ffd98a' });
save('valentine/heart', 168, 220, line('M84 0V58', '#e8b75a', 5) + bow(84, 60, .8, PALE, BLUSH) + fullHeart(84, 134, 1.75, [ROSE, BERRY]));
save('valentine/letter', 150, 196, line('M75 0L36 62M75 0L114 62', '#e8b75a', 4) + '<g transform="rotate(-6 75 110)">' + bar(12, 58, 126, 92, PALE, 8) + fill('M12 66L75 112L138 66V142A8 8 0 0 1 130 150H20A8 8 0 0 1 12 142Z', '#ffd0de') + fill('M20 58H130A8 8 0 0 1 138 66L75 116L12 66A8 8 0 0 1 20 58Z', '#fff4f7') + line('M13 67L75 115L137 67', BLUSH, 3) + '</g>' + fullHeart(75, 114, .62, [ROSE, BERRY]));
{
  const FURB = '#c98a55', FURD = '#a96c3c', MUZ = '#f3d5ae';
  save('valentine/left', 280, 378, oval(140, 364, 130, 12, '#d9527f') + oval(140, 361, 130, 12, '#ef7fa3')
    + oval(76, 312, 34, 40, FURD, 20) + oval(204, 312, 34, 40, FURD, -20)
    + oval(140, 268, 74, 84, FURB) + fill('M160 187C206 200 226 270 204 316C194 338 176 348 156 351C190 310 190 230 160 187Z', FURD) + oval(140, 284, 44, 54, MUZ)
    + dot(84, 78, 27, FURB) + dot(196, 78, 27, FURD) + dot(84, 80, 15, '#f2a7a0') + dot(196, 80, 15, '#e59389')
    + oval(140, 128, 76, 68, FURB) + fill('M170 65C214 82 228 130 206 164C196 182 178 192 158 194C196 164 200 104 170 65Z', FURD)
    + oval(140, 152, 36, 28, MUZ) + fill('M128 138Q140 131 152 138Q152 150 140 152Q128 150 128 138Z', '#4b2a20') + line('M140 152V160M128 162Q134 170 140 161Q146 170 152 162', '#4b2a20', 3.5)
    + dot(108, 122, 8.5, INK) + dot(172, 122, 8.5, INK) + dot(111, 119, 3, WHITE) + dot(175, 119, 3, WHITE) + oval(92, 144, 12, 8, '#f0938a') + oval(188, 144, 12, 8, '#e5837a')
    + bow(140, 200, .95, ROSE, BERRY)
    + oval(78, 336, 32, 30, FURB) + oval(202, 336, 32, 30, FURB) + [78, 202].map((x) => oval(x, 341, 14, 12, MUZ) + dot(x - 15, 322, 5, MUZ) + dot(x, 317, 5, MUZ) + dot(x + 15, 322, 5, MUZ)).join(''));
  save('valentine/left-move', 280, 378, fullHeart(140, 270, 1.62, [ROSE, BERRY]) + line('M76 236Q70 262 88 276', FURB, 34) + line('M204 236Q210 262 192 276', FURD, 34) + oval(91, 278, 17, 16, FURB) + oval(189, 278, 17, 16, FURB));
}
save('valentine/right', 280, 378, oval(140, 364, 130, 12, '#d9527f') + oval(140, 361, 130, 12, '#ef7fa3') + gift(98, 292, 84, 68, PALE, '#ffc9d9', ROSE) + bow(140, 284, .75, ROSE, BERRY)
  + gift(38, 326, 44, 36, '#e8b75a', '#cf9a3d', WHITE) + bow(60, 318, .45, WHITE, PALE) + '<g transform="translate(206 338)">' + line('M0 18L34 -14M10 20L46 2', '#5d9a4a', 4) + '</g>'
  + '<defs>' + rose('a', ROSE, '#e22d65', '#8f1340') + '</defs><use href="#a" transform="translate(243 321)scale(1.300)"/><use href="#a" transform="translate(254 342)scale(1.200)"/>');
{
  const put = [[86, 118, 1.15, [ '#ff86a9', '#ee6390'], -10], [198, 112, 1.2, ['#fff0f5', '#ffd0de'], 10], [60, 186, .9, ['#fff0f5', '#ffd0de'], -14], [222, 182, .95, [ROSE, BERRY], 14], [140, 60, 1.25, [ROSE, BERRY], 0], [142, 152, 1.35, ['#e8b75a', '#cf9a3d'], 2]];
  save('valentine/right-move', 280, 378, put.map(([x, y, s]) => line('M' + x + ' ' + n(y + 34 * s) + 'Q' + n((x + 140) / 2 + (x - 140) * .3) + ' 250 140 284', BERRY, 1.8)).join('') + put.map(([x, y, s, c, t]) => fill('M' + (x - 5) + ' ' + n(y + 34 * s + 7) + 'h10l-5 -9Z', c[1]) + fullHeart(x, y, s, c, t)).join(''));
}
{
  const bird = (a, b, c) => fill('M40 236L6 288L30 292L66 262Z', b) + oval(88, 214, 54, 60, a) + fill('M88 154A54 60 0 0 1 88 274C62 274 58 250 84 240C110 230 112 180 88 154Z', c) + fill('M34 206C44 192 78 196 84 222C82 254 50 262 38 246Z', b) + line('M46 236Q58 240 68 232M44 222Q58 226 70 218', a, 3)
    + dot(108, 192, 7, INK) + dot(110.500, 189.500, 2.4, WHITE) + oval(100, 210, 8, 5.5, '#ff8fae') + fill('M126 194L144 204L126 212Z', '#f6bd42') + line('M80 272V288M98 272V288', '#e39a2d', 5) + line('M84 154Q80 140 70 138M88 154Q90 140 84 132', b, 5);
  save('valentine/guest', 280, 329, line('M8 292Q140 304 272 290', WOOD, 13) + line('M214 298Q238 312 258 310', WOOD, 6) + leaf(258, 308, 18, -30, LEAF) + leaf(30, 286, 16, -140, LEAF) + bird('#ff9dba', '#ee5f8c', PALE) + '<g transform="matrix(-1 0 0 1 280 0)">' + bird('#a9c8f5', '#6d9ae0', '#eaf2ff') + '</g>');
  save('valentine/guest-move', 280, 329, fullHeart(140, 92, 1.25, [ROSE, BERRY]) + fullHeart(196, 50, .45, ['#ff86a9', '#ee6390'], 14) + fullHeart(88, 44, .36, [BLUSH, '#ff9dba'], -14));
}
save('valentine/string', 120, 18, line('M0 2Q60 26 120 2', '#8c1040', 2));
scallop('valentine/edge', '#d92e69', PALE); scallop('valentine/edge-about', '#ff9fbd', WHITE); scallop('valentine/edge-footer', '#b01a50', BLUSH);

/* ---------- 8/3 ---------- */
const VIOLET = '#8a5cc0', LILAC = '#c4a6ea', DUSK = '#6b429c', SUN = '#f7cf4e', STEM = '#6b9e4c', MOSS = '#4e7f3a';
const daisy = '<g id="a">' + Array.from({ length: 9 }, (_, i) => '<ellipse cy="-7" rx="2.6" ry="4.8" fill="#fff" stroke="#e3dff0" stroke-width=".5" transform="rotate(' + i * 40 + ')"/>').join('') + '<circle r="3.6" fill="' + SUN + '"/></g>';
const SPRING = daisy + blossom('b', '#c4a6ea', '#8a5cc0', '#f7cf4e') + blossom('d', '#ffb0c4', '#e56a8d', '#fff2b8');
garland('women', 141, { defs: SPRING, pick: () => (rnd() < .45 ? 'a' : rnd() < .6 ? 'b' : 'd'), stem: STEM, bud: SUN });
const tulip = (x, y, s, turn, [a, b, c]) => '<g transform="translate(' + n(x) + ' ' + n(y) + ')rotate(' + n(turn) + ')scale(' + s + ')">' + fill('M-16 -30C-10 -24 -6 -24 0 -36C6 -24 10 -24 16 -30C22 -8 14 8 0 8C-14 8 -22 -8 -16 -30Z', a) + fill('M16 -30C22 -8 14 8 0 8C10 -2 12 -16 10 -25Z', b) + fill('M0 -36C10 -22 10 -4 0 8C-10 -4 -10 -22 0 -36Z', c) + '</g>';
const TULIPS = [['#f27a9b', '#d9557c', '#f9a0b8'], ['#a77bd8', '#8a5cc0', '#c4a6ea'], ['#f7cf4e', '#e3b02c', '#ffe48a'], ['#ff9f7d', '#e97c5a', '#ffbda4']];
const wing = (a, b) => fill('M0 0C-10 -34 -52 -44 -56 -20C-58 2 -28 12 0 4Z', a) + fill('M0 2C-26 8 -44 24 -34 38C-22 48 -4 26 0 8Z', b) + dot(-38, -18, 7, '#ffffffa0') + dot(-26, 26, 4.5, '#ffffffa0');
const butterfly = (x, y, s, turn, a, b) => '<g transform="translate(' + x + ' ' + y + ')rotate(' + turn + ')scale(' + s + ')">' + wing(a, b) + '<g transform="scale(-1 1)">' + wing(a, b) + '</g>' + line('M0 -12V24', PLUM, 6) + line('M0 -14Q-4 -28 -13 -30M0 -14Q4 -28 13 -30', PLUM, 2.5) + '</g>';
save('women/butterfly', 168, 220, butterfly(84, 100, 1.35, 10, VIOLET, '#f49ab4'));
save('women/tag', 150, 196, line('M75 0V52', VIOLET, 4) + '<g transform="rotate(7 75 100)">' + fill('M75 40L122 72V176A10 10 0 0 1 112 186H38A10 10 0 0 1 28 176V72Z', '#fffdf4') + fill('M75 40L122 72V176A10 10 0 0 1 112 186H100V57Z', '#f3ead0') + dot(75, 66, 7, LILAC) + '<circle cx="53" cy="113" r="9.5" fill="none" stroke="' + VIOLET + '" stroke-width="6.5"/><circle cx="53" cy="136" r="12" fill="none" stroke="' + VIOLET + '" stroke-width="6.5"/>' + line('M83 101L70 150', '#f27a9b', 5) + line('M88 108Q96 100 104 107Q109 118 96 123Q112 125 109 139Q101 153 87 144', VIOLET, 6.5) + line('M46 168H104', SUN, 5) + '</g>');
save('women/flag', 168, 220, fill('M20 6H148L84 176Z', LILAC) + fill('M84 176L148 6H110Z', '#ae8bdb') + line('M20 6H148', WHITE, 9) + '<g transform="translate(82 62)scale(2.600)">' + daisy.replace(' id="a"', '') + '</g>');
seed = 33;
{
  let stems = '', heads = ''; const base = [140, 262];
  [[-62, 150], [62, 152], [-44, 196], [44, 200], [-78, 104], [78, 108], [-24, 226], [22, 232], [-54, 122], [52, 126], [-14, 168], [16, 160], [0, 122]].forEach(([deg, l], i) => {
    const a = (deg * PI) / 180, x = base[0] + sin(a) * l * .74, y = base[1] - cos(a) * l;
    stems += line('M' + n(base[0] + sin(a) * 16) + ' 268Q' + n(base[0] + sin(a) * l * .3) + ' ' + n(y + l * .4) + ' ' + n(x) + ' ' + n(y), i % 2 ? STEM : MOSS, 4.5);
    heads += tulip(x, y, 1.02, deg * .75, TULIPS[i % 4]);
  });
  let leaves = ''; for (const [t, l] of [[-150, 92], [-30, 92], [-122, 120], [-58, 118], [-100, 96], [-78, 100]]) leaves += leaf(140, 268, l, t, l > 95 ? STEM : MOSS);
  let mimosa = ''; for (const [sx, tx, ty] of [[-1, 50, 226], [1, 232, 230], [-1, 92, 116], [1, 190, 120]]) { mimosa += line('M140 266Q' + (140 + sx * 30) + ' ' + (ty + 20) + ' ' + tx + ' ' + ty, MOSS, 3); for (let i = 0; i < 13; i++) mimosa += dot(tx + any(-17, 17), ty + any(-17, 17), n(any(4, 6)), rnd() < .6 ? SUN : '#ffe07a'); }
  save('women/left', 280, 378, oval(140, 364, 130, 12, '#b9d6ab') + oval(140, 361, 130, 12, '#cfe6c3') + stems + leaves + mimosa + heads
    + fill('M100 260H180C184 280 202 296 202 322C202 348 184 360 164 360H116C96 360 78 348 78 322C78 296 96 280 100 260Z', '#fffdf8') + fill('M156 260H180C184 280 202 296 202 322C202 348 184 360 164 360H146C172 346 176 296 156 260Z', '#e9e0f4') + bar(94, 252, 92, 14, LILAC, 7) + line('M84 306Q140 322 196 306', VIOLET, 5) + bow(140, 315, .55, VIOLET, DUSK)
    + gift(216, 330, 40, 32, SUN, '#e3b02c', WHITE) + bow(236, 322, .42, '#f27a9b', '#d9557c'));
}
save('women/left-move', 280, 378, butterfly(50, 62, .52, -18, VIOLET, '#f49ab4'));
{
  const SKIN = '#f9d0ae', HAIR = '#2d2030', DRESS = '#a77bd8', FOLD = '#8a5cc0';
  save('women/right', 280, 378, oval(140, 364, 118, 12, '#b9d6ab') + oval(140, 361, 118, 12, '#cfe6c3')
    + fill('M106 92C96 150 98 190 92 226C110 236 126 226 132 212H150C158 226 172 234 188 224C182 190 184 150 174 92Z', HAIR)
    + fill('M110 226H172L182 352H146L141 262L136 352H100Z', '#fffdf8') + fill('M150 226H172L182 352H164Z', '#e9e4f2') + bar(102, 348, 34, 10, '#f27a9b', 5) + bar(147, 348, 34, 10, '#f27a9b', 5)
    + fill('M112 152Q140 142 168 152C172 178 160 192 162 206C168 250 176 296 184 336Q140 350 96 336C104 296 112 250 118 206C120 192 108 178 112 152Z', DRESS) + fill('M152 147Q162 149 168 152C172 178 160 192 162 206C168 250 176 296 184 336Q172 340 158 342C158 290 150 200 152 147Z', FOLD)
    + '<defs>' + SPRING + '</defs>' + [[112, 312, 1.1], [132, 326, 1.2], [152, 314, 1], [122, 290, .8], [168, 326, .8]].map(([x, y, s], i) => '<use href="#' + (i % 2 ? 'd' : 'a') + '" transform="translate(' + x + ' ' + y + ')scale(' + s + ')"/>').join('')
    + bar(130, 130, 20, 24, '#eebb95', 6) + fill('M126 144Q140 154 154 144V154Q140 162 126 154Z', FOLD)
    + oval(140, 110, 30, 33, SKIN) + fill('M110 112C108 84 122 74 142 76C164 76 174 90 170 112C164 104 158 98 150 88C140 98 122 100 110 112Z', HAIR)
    + line('M122 113Q127 109 132 113M148 113Q153 109 158 113', INK, 3) + oval(120, 122, 6.5, 4.5, '#f7a59b') + oval(160, 122, 6.5, 4.5, '#f7a59b') + line('M133 126Q140 133 147 126', '#d0485f', 3.5)
    + fill('M66 92L140 34L214 92Q140 112 66 92Z', '#f8e6b4') + fill('M140 34L214 92Q190 99 162 101Z', '#ebd08c') + line('M84 82Q140 98 196 82M102 66Q140 78 178 66M120 52Q140 59 160 52', '#dcbc72', 2) + line('M68 92Q140 112 212 92', '#d1ab5c', 3)
    + line('M112 100Q114 142 138 148', '#f27a9b', 2.5)
    + line('M164 164Q196 196 206 214', FOLD, 21) + line('M204 214L186 228', FOLD, 18)
    + '<g transform="translate(176 196)rotate(14)">' + fill('M-26 -8L0 66L26 -8Z', '#ffe1ea') + fill('M6 48L26 -8H8Z', '#ffc9d9') + tulip(-17, -8, .72, -18, TULIPS[0]) + tulip(17, -8, .72, 18, TULIPS[2]) + tulip(0, -14, .8, 0, TULIPS[3]) + '<use href="#a" transform="translate(-9 2)scale(1.050)"/><use href="#a" transform="translate(10 4)scale(.950)"/>' + bow(1, 34, .42, VIOLET, DUSK) + '</g>' + dot(178, 230, 9, SKIN) + dot(172, 226, 4.5, SKIN));
  save('women/right-move', 280, 378, line('M118 164L80 172', DRESS, 21) + line('M80 172L58 138', DRESS, 18) + line('M52 126L48 116', SKIN, 11) + oval(47, 112, 9, 11, SKIN, -20) + line('M41 106L36 96M46 103L44 91M52 105L54 94M55 114L62 107', SKIN, 5));
}
save('women/guest', 280, 329, oval(140, 317, 84, 9, '#b9d6ab') + line('M126 230L112 312M154 230L168 312M140 230V316', MOSS, 7)
  + '<defs>' + SPRING + '</defs>' + [[60, 112, -34], [220, 112, 34], [98, 74, -16], [182, 74, 16], [140, 58, 0]].map(([x, y, t], i) => line('M140 210L' + x + ' ' + y, STEM, 5) + tulip(x, y, 1.35, t, TULIPS[i % 4])).join('')
  + [[62, 150, -160], [218, 150, -20], [118, 92, -110], [164, 92, -70]].map(([x, y, t]) => leaf(x, y, 34, t, STEM)).join('') + [[80, 146], [118, 124], [162, 124], [200, 146], [140, 150]].map(([x, y], i) => '<use href="#' + (i % 2 ? 'b' : 'a') + '" transform="translate(' + x + ' ' + y + ')scale(2)"/>').join('')
  + fill('M44 146Q90 186 140 164Q190 186 236 146L160 262H120Z', '#fff6da') + fill('M140 164Q190 186 236 146L160 262H146Z', '#f6e3ab') + line('M44 146Q90 186 140 164Q190 186 236 146', WHITE, 5) + bow(140, 250, 1.15, VIOLET, DUSK));
save('women/guest-move', 280, 329, butterfly(226, 36, .62, 16, VIOLET, '#f49ab4'));
save('women/string', 120, 18, line('M0 2Q60 26 120 2', WHITE, 3) + line('M0 2Q60 26 120 2', VIOLET, 1.5));
scallop('women/edge', '#cdb8ee', WHITE); scallop('women/edge-about', '#fbeaa8', '#e3b02c'); scallop('women/edge-footer', '#3d2560', LILAC);
