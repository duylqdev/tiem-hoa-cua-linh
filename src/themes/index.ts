// The looks the site can wear. The one in use is chosen in the admin page (saved in data/theme.json).
// To add one like Tết, Valentine or 8/3: copy themes/tet.css to themes/<name>.css and give it its own colours and pictures,
// add it here with `festive`, and add it to the "Giao diện" list in public/admin/config.yml.
import chosen from '../data/theme.json';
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
export const name = (chosen.active in themes ? chosen.active : 'pink') as keyof typeof themes;
export const theme: Theme = themes[name];
