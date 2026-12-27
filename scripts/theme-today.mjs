// Run every day by .github/workflows/theme.yml. When the event of the day changes, src/data/today.json changes too,
// and saving it to GitHub makes Cloudflare build the site again with the right theme.
// The month is there so that something is saved at least monthly: GitHub stops daily jobs after 60 days without a change.
import { readFileSync, writeFileSync } from 'node:fs';
import { eventTheme, today } from '../src/themes/calendar.mjs';
const file = new URL('../src/data/today.json', import.meta.url), now = today();
const next = JSON.stringify({ month: now.slice(0, 7), event: eventTheme(now) }, null, 2) + '\n';
let old = ''; try { old = readFileSync(file, 'utf8').replace(/\r\n/g, '\n'); } catch {}
if (next !== old) writeFileSync(file, next);
console.log(now, next !== old ? 'changed:' : 'no change:', next);
