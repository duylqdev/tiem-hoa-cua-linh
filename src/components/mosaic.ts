// Mixed-size tiles that always fill the grid with no holes.
// Each band is a small rectangle drawn with letters; a letter is one tile.
// The gallery is a stack of bands whose tile counts add up to the number of posts.
const BANDS: Record<number, string[]> = {
  2: ['aa/aa', 'ab/ab', 'ab/ac', 'aa/aa/bc/bd', 'ab/ac/dc/de'],
  3: ['aaa/aaa', 'aab/aab', 'aab/aac', 'aab/aab/cdd', 'aab/aac/dee', 'aab/aac/def'],
  4: ['aaaa/aaaa', 'aabb/aabb', 'aabc/aabc', 'aabc/aabd', 'aabb/aacd/eecd', 'aabc/aade/ffde', 'abbc/abbd/effg'],
};

const split = (n: number, max: number, rnd: () => number): number[] => {
  if (n <= max) return n ? [n] : [];
  const min = Math.min(3, max);
  const options = Array.from({ length: max - min + 1 }, (_, i) => min + i).filter((k) => n - k === 0 || n - k >= min);
  const k = options[Math.floor(rnd() * options.length)] ?? min;
  return [k, ...split(n - k, max, rnd)];
};

/** Returns one CSS grid-area per tile. */
export function mosaic(count: number, cols: 2 | 3 | 4, seed = 7): string[] {
  let s = seed * 9301 + count * 49297 + cols;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const areas: string[] = [];
  let top = 1;
  split(count, BANDS[cols].length, rnd).forEach((k, band) => {
    let rows = BANDS[cols][k - 1].split('/');
    if (band % 2) rows = rows.map((r) => [...r].reverse().join(''));
    for (const letter of 'abcdefg'.slice(0, k)) {
      const ys = rows.flatMap((r, y) => (r.includes(letter) ? [y] : []));
      const row = rows[ys[0]];
      const x = row.indexOf(letter), x2 = row.lastIndexOf(letter);
      areas.push(`${top + ys[0]} / ${x + 1} / ${top + ys[ys.length - 1] + 1} / ${x2 + 2}`);
    }
    top += rows.length;
  });
  return areas;
}
