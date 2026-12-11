// The land use of the Franziszeischer Kataster (1829) for the frame, from
// Vienna's open data (downloads/ogd/franz-kataster-1829.json, layer FRANZKATOGD,
// CC BY 4.0, Stadt Wien - data.wien.gv.at; fetch.d/topography.sh): some 70,000
// parcels, each with its use (TYP). The parcels are drawn on a 10 m grid, merged
// by kind (vineyard, woods, fields, meadow, pasture, gardens, built, water,
// marsh, heath), and each run of joined cells of at least MIN_HA is traced back
// into a polygon (with its holes) and simplified to about 8 m.
//   node research/kataster.mjs stats      area of each kind in the view, and the
//                                          heights (BEV terrain model) its cells
//                                          stand at, by 25 m band
//   node research/kataster.mjs geojson > research/notes/kataster-1829.geojson
// The Kataster is 146 years after the battle: notes/topography.md, section 6,
// says what of it can stand for 1683 and what cannot (the Linienwall of 1704,
// the suburbs built after 1683, the Danube arms).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { Grid } from './raster.mjs';
import { kx, ky, height } from './dem.mjs';

const dl = (f) => fileURLToPath(new URL(`downloads/${f}`, import.meta.url));
// The view proposed in notes/topography.md, section 1, and a margin.
export const VIEW = { w: 16.2694, e: 16.3966, s: 48.1985, n: 48.2975 };
const BOX = { w: 16.10, e: 16.57, s: 48.14, n: 48.35 };   // the ground's frame (geometry.mjs) and a margin
const CELL = 10, MIN_HA = { vineyard: 0.5, woods: 1, fields: 2, meadow: 1, pasture: 1, gardens: 0.5, built: 0.5, water: 0.2, marsh: 0.2, heath: 0.5 };
export const KIND = {
  Wein: 'vineyard', Laubwald: 'woods', Mischwald: 'woods', Nadelwald: 'woods',
  Acker: 'fields', WieseT: 'meadow', WieseO: 'meadow', Auwiese: 'meadow', Weideland: 'pasture',
  Obstgarten: 'gardens', Gemuese: 'gardens', Ziergarten: 'gardens', Park: 'gardens', Friedhof: 'gardens',
  Stein: 'built', Holz: 'built', Oefftl: 'built', Kirche: 'built', Militaer: 'built', Brunnen: 'built', Bruecke: 'built',
  Fluss: 'water', Bach: 'water', Kanal: 'water', Teich: 'water', Sumpf: 'marsh',
  Oedland: 'heath', Schotter: 'heath', Felsen: 'heath', Steinbruch: 'heath', Ziegelgrube: 'heath', Lehmgrube: 'heath',
  // Holz is wooden buildings (median 35 m2), not woods. Boeschung (banks),
  // Graben, Erddamm, Steindamm, Linienwall: lines, left out.
};
const KINDS = [...new Set(Object.values(KIND))];
const CODE = Object.fromEntries(KINDS.map((k, i) => [k, i + 1]));

function load() {
  const g = new Grid(BOX, CELL), typ = new Map();
  const data = JSON.parse(readFileSync(dl('ogd/franz-kataster-1829.json'), 'utf8'));
  // Larger parcels first, so that a house or a pond inside a field keeps its own kind.
  const feats = data.features.filter((f) => KIND[f.properties.TYP]).map((f) => {
    const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
    const ring = polys.flatMap((p) => p[0]);
    const xs = ring.map((p) => p[0]), ys = ring.map((p) => p[1]);
    return { f, polys, size: (Math.max(...xs) - Math.min(...xs)) * (Math.max(...ys) - Math.min(...ys)) };
  }).sort((a, b) => b.size - a.size);
  for (const { f, polys } of feats) {
    typ.set(f.properties.TYP, (typ.get(f.properties.TYP) ?? 0) + 1);
    for (const p of polys) g.polygon(p[0], CODE[KIND[f.properties.TYP]]);
  }
  return { g, typ, n: data.features.length };
}

// Every loop of cell edges round the cells holding `id` in `label`, with its signed area.
function loops(g, label, id) {
  const { nx, ny } = g, inC = (i, j) => i >= 0 && j >= 0 && i < nx && j < ny && label[j * nx + i] === id;
  const next = new Map(), key = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    if (!inC(i, j)) continue;
    if (!inC(i, j - 1)) next.set(key(i, j), [i + 1, j]);
    if (!inC(i + 1, j)) next.set(key(i + 1, j), [i + 1, j + 1]);
    if (!inC(i, j + 1)) next.set(key(i + 1, j + 1), [i, j + 1]);
    if (!inC(i - 1, j)) next.set(key(i, j + 1), [i, j]);
  }
  const seen = new Set(), out = [];
  for (const start of next.keys()) {
    if (seen.has(start)) continue;
    const loop = []; let k = start;
    while (!seen.has(k)) { seen.add(k); loop.push([k % (nx + 1), Math.floor(k / (nx + 1))]); const n = next.get(k); if (!n) break; k = key(n[0], n[1]); }
    let a = 0; for (let p = 0; p < loop.length; p++) { const [x0, y0] = loop[p], [x1, y1] = loop[(p + 1) % loop.length]; a += x0 * y1 - x1 * y0; }
    out.push({ loop, area: a / 2 });
  }
  return out;
}
function simplify(p, tol) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)]; let best = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const ax = (b[0] - a[0]) * kx, ay = (b[1] - a[1]) * ky, qx = (p[i][0] - a[0]) * kx, qy = (p[i][1] - a[1]) * ky;
    const L = ax * ax + ay * ay, t = L ? Math.max(0, Math.min(1, (qx * ax + qy * ay) / L)) : 0, d = Math.hypot(qx - t * ax, qy - t * ay);
    if (d > best) { best = d; k = i; }
  }
  return best > tol ? [...simplify(p.slice(0, k + 1), tol).slice(0, -1), ...simplify(p.slice(k), tol)] : [a, b];
}
const r5 = (p) => p.map((v) => +v.toFixed(5));
function ring(g, loop) {
  const pts = loop.map(([i, j]) => g.corner(i, j));
  // Split the closed loop at its far point so that both halves simplify well.
  let far = 0, d = 0;
  for (let i = 1; i < pts.length; i++) { const e = Math.hypot((pts[i][0] - pts[0][0]) * kx, (pts[i][1] - pts[0][1]) * ky); if (e > d) { d = e; far = i; } }
  const s = [...simplify(pts.slice(0, far + 1), 8).slice(0, -1), ...simplify([...pts.slice(far), pts[0]], 8)];
  return s.map(r5);
}

async function main() {
  const mode = process.argv[2];
  const { g, typ, n } = load();
  if (mode === 'stats') {
    console.log(`${n} parcels in the box; by use: ${[...typ].sort((a, b) => b[1] - a[1]).map(([t, c]) => `${t} ${c}`).join(', ')}`);
    const area = {}, bands = {};
    const inView = (i, j) => { const [lon, lat] = g.corner(i + 0.5, j + 0.5); return lon >= VIEW.w && lon <= VIEW.e && lat >= VIEW.s && lat <= VIEW.n; };
    for (let j = 0; j < g.ny; j += 1) for (let i = 0; i < g.nx; i += 1) {
      const v = g.get(i, j); if (!v || !inView(i, j)) continue;
      const k = KINDS[v - 1]; area[k] = (area[k] ?? 0) + (CELL * CELL) / 1e4;
      if ((i + j) % 3) continue; // a sample of a third of the cells is plenty for the heights
      const [lon, lat] = g.corner(i + 0.5, j + 0.5), z = await height(lon, lat, 'bev');
      if (!Number.isFinite(z)) continue;
      const b = Math.floor(z / 25) * 25; bands[k] ??= {}; bands[k][b] = (bands[k][b] ?? 0) + 1;
    }
    console.log('\narea in the view (ha):', Object.entries(area).sort((a, b) => b[1] - a[1]).map(([k, a]) => `${k} ${Math.round(a)}`).join(', '));
    const all = [...new Set(Object.values(bands).flatMap((b) => Object.keys(b).map(Number)))].sort((a, b) => a - b);
    console.log('\nshare of each 25 m height band (BEV terrain model, m above the Adriatic) held by each kind, in the view:');
    console.log('band     ' + KINDS.map((k) => k.slice(0, 8).padStart(9)).join(''));
    for (const b of all) {
      const tot = KINDS.reduce((s, k) => s + (bands[k]?.[b] ?? 0), 0);
      if (tot < 30) continue;
      console.log(`${String(b).padStart(3)}-${String(b + 25).padEnd(4)}` + KINDS.map((k) => `${Math.round((100 * (bands[k]?.[b] ?? 0)) / tot)}%`.padStart(9)).join('') + `   (${Math.round((tot * 3 * CELL * CELL) / 1e4)} ha)`);
    }
    return;
  }
  if (mode !== 'geojson') { console.error('usage: node research/kataster.mjs stats|geojson'); process.exit(1); }
  const features = [];
  for (const kind of KINDS) {
    const k = new Grid(BOX, CELL);
    for (let s = 0; s < g.v.length; s++) k.v[s] = g.v[s] === CODE[kind] ? 1 : 0;
    const { label, parts } = k.components(1);
    for (const part of parts) {
      if (part.ha < MIN_HA[kind]) continue;
      const ls = loops(k, label, part.id).filter((l) => Math.abs(l.area) * CELL * CELL >= 2000);
      const outer = ls.filter((l) => l.area > 0).sort((a, b) => b.area - a.area)[0];
      if (!outer) continue;
      const holes = ls.filter((l) => l.area < 0 && Math.abs(l.area) * CELL * CELL >= 5000);
      features.push({ type: 'Feature', properties: { kind, ha: Math.round(part.ha * 10) / 10, source: 'Franziszeischer Kataster 1829, OGD Stadt Wien FRANZKATOGD (CC BY 4.0), dissolved on a 10 m grid by research/kataster.mjs' },
        geometry: { type: 'Polygon', coordinates: [ring(k, outer.loop), ...holes.map((h) => ring(k, h.loop))] } });
    }
  }
  console.log(JSON.stringify({ type: 'FeatureCollection', features }));
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
