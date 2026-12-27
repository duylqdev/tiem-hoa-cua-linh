// The days the themes are for, all in Vietnam time. Used by the site, its countdown and the daily job on GitHub.

/** Mùng 1 Tết. Add later years here. */
export const tet = [
  ['2027-02-06', 'Tết Đinh Mùi'], ['2028-01-26', 'Tết Mậu Thân'], ['2029-02-13', 'Tết Kỷ Dậu'], ['2030-02-02', 'Tết Canh Tuất'], ['2031-01-23', 'Tết Tân Hợi'],
  ['2032-02-11', 'Tết Nhâm Tý'], ['2033-01-31', 'Tết Quý Sửu'], ['2034-02-19', 'Tết Giáp Dần'], ['2035-02-08', 'Tết Ất Mão'], ['2036-01-28', 'Tết Bính Thìn'],
];

/** A theme starts this many days before its event. */
export const DAYS_BEFORE = 10;

// theme, its day each year (or 'tet'), how many days it stays afterwards,
// and for how many of those it is kept even when the next event is near (that event still gets its own day)
const events = [
  { theme: 'christmas', day: '12-25', after: 6 }, // until New Year's Eve
  { theme: 'tet', day: 'tet', after: 6, keep: 4 }, // until mùng 7, and at least until mùng 5
  { theme: 'valentine', day: '02-14', after: 0 },
  { theme: 'women', day: '03-08', after: 0 },
  { theme: 'children', day: '06-01', after: 0 },
  { theme: 'vietwomen', day: '10-20', after: 0 }, // Vietnamese Women's Day
  { theme: 'teachers', day: '11-20', after: 0 }, // Vietnamese Teachers' Day
];

/** Today in Vietnam, like 2027-02-06 */
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
export const daysUntil = (date, now) => Math.round((Date.parse(date) - Date.parse(now)) / 864e5);

/** The theme of the event on or around a day, or null. First today's event, then one being kept, then the nearest to come, then the one just past. */
export const eventTheme = (now) => {
  const year = +now.slice(0, 4);
  const near = events.flatMap(({ theme, day, after, keep = 0 }) =>
    (day === 'tet' ? tet.map(([date]) => date) : [year - 1, year, year + 1].map((y) => `${y}-${day}`))
      .map((date) => ({ theme, keep, left: daysUntil(date, now) })).filter(({ left }) => left <= DAYS_BEFORE && left >= -after));
  const ahead = near.filter(({ left }) => left >= 0).sort((a, b) => a.left - b.left);
  const past = near.filter(({ left }) => left < 0).sort((a, b) => b.left - a.left);
  const kept = ahead[0]?.left !== 0 && past.find(({ left, keep }) => left >= -keep);
  return (kept || ahead[0] || past[0])?.theme ?? null;
};
