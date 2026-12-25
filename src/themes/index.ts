// The looks the site can wear. The one in use is chosen in the admin page (saved in data/theme.json).
// To add one: write themes/<name>.css with every rule under .theme-<name>, add it here,
// and add it to the "Giao diện" list in public/admin/config.yml.
import chosen from '../data/theme.json';
import './christmas.css';
import './tet.css';

const themes = {
  pink: { bar: '#fff0f3', falling: 'petals' },
  christmas: { bar: '#f7fbfd', falling: 'snow' },
  tet: { bar: '#cf2030', falling: 'blossoms' },
};
export const name = (chosen.active in themes ? chosen.active : 'pink') as keyof typeof themes;
export const theme = themes[name];
