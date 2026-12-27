// The looks the site can wear. With `auto` on, an event's theme shows around its day (see calendar.mjs);
// the rest of the time, or with `auto` off, it is the one chosen in the admin page (saved in data/theme.json).
// To add one like Tết, Valentine or 8/3: copy themes/tet.css to themes/<name>.css and give it its own colours and pictures,
// add it here with `festive`, add it to the "Giao diện" list in public/admin/config.yml,
// and give it a day in calendar.mjs.
import chosen from '../data/theme.json';
import { eventTheme, today } from './calendar.mjs';
import './christmas.css';
import './festive.css';
import './tet.css';
import './valentine.css';
import './women.css';

// falling: what drifts over the page. Festive ones also have a greeting (from data/theme.json) and the day it counts down to:
// 'tet' for the lunar new year, or a month and day with its name.
interface Theme { bar: string; falling: 'petals' | 'snow' | 'blossoms' | 'hearts' | 'spring'; festive?: { greeting: string; day: 'tet' | [string, string] } }
const themes = {
  pink: { bar: '#fff0f3', falling: 'petals' },
  christmas: { bar: '#f7fbfd', falling: 'snow' },
  tet: { bar: '#cf2030', falling: 'blossoms', festive: { greeting: chosen.greeting, day: 'tet' } },
  valentine: { bar: '#d92e69', falling: 'hearts', festive: { greeting: chosen.greetingValentine, day: ['02-14', 'Valentine'] } },
  women: { bar: '#cdb8ee', falling: 'spring', festive: { greeting: chosen.greetingWomen, day: ['03-08', '8/3'] } },
} satisfies Record<string, Theme>;
// THEME_DATE=2027-02-06 npm run build shows how the site will look on that day
const wanted = (chosen.auto && eventTheme(process.env.THEME_DATE || today())) || chosen.active;
export const name = (wanted in themes ? wanted : 'pink') as keyof typeof themes;
export const theme: Theme = themes[name];
