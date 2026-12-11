// Writes battle.yaml: battle.in.yaml with @@AREAS@@, @@FEATURES@@ and
// @@EXCLUDES@@ filled in from geometry.mjs (the 1829 cover, the city's works,
// the Danube, the streams, roads and houses, the camp and the glacis;
// topography.md 3-9) and the units from units.mjs, put before the people.
// Needs downloads/ (fetch.sh).
//   node research/assemble.mjs && node research/check.mjs
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
const here = (f) => new URL(f, import.meta.url);
const run = (f) => execFileSync('node', [fileURLToPath(here(f))], { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'inherit'] });
run('geometry.mjs');
const { areas, features, excludes } = JSON.parse(readFileSync(here('downloads/geometry.json'), 'utf8'));
let s = readFileSync(here('battle.in.yaml'), 'utf8');
for (const [k, v] of [['EXCLUDES', excludes], ['AREAS', areas], ['FEATURES', features]]) {
  if (!s.includes(`@@${k}@@`)) throw new Error(`battle.in.yaml has no @@${k}@@`);
  s = s.replace(`@@${k}@@`, () => v.join('\n'));
}
if (/@@[^@]+@@/.test(s)) throw new Error(`an unknown placeholder: ${/@@[^@]+@@/.exec(s)[0]}`);
const units = run('units.mjs').trimEnd();
if (!s.includes('\npeople:\n')) throw new Error('battle.in.yaml has no people: the units go before them');
s = s.replace('\npeople:\n', () => `\nunits:\n${units}\n\npeople:\n`);
writeFileSync(here('../battle.yaml'), s);
console.log('written', s.split('\n').length, 'lines,', Math.round(s.length / 1024), 'KB');
