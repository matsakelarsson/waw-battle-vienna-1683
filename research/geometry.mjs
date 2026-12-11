// The ground and the period features of battle.yaml, from the notes of
// research (topography.md): the 1829 Kataster's cover (notes/kataster-1829.geojson)
// read back to 1683, the city's works, the Danube of 1829, the streams, the
// old roads, the villages' houses, and what the sources add (the camp, the
// glacis, the woods of the ridges the Kataster did not survey).
// Writes downloads/geometry.json: { areas, features, excludes }, each a list
// of YAML flow lines for assemble.mjs. Needs downloads/topo-bev-dtm-5m.* (fetch.sh).
//   node research/geometry.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { contours } from 'd3-contour';
import YAML from 'yaml';
import { kx, ky } from './dem.mjs';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const { view } = YAML.parse(readFileSync(here('battle.in.yaml'), 'utf8').split('\n').find((l) => l.startsWith('view:')));
const [lon0, lat0] = view.center;
const W = lon0 - (view.size_km[0] * 500) / kx, E = lon0 + (view.size_km[0] * 500) / kx;
const S = lat0 - (view.size_km[1] * 500) / ky, N = lat0 + (view.size_km[1] * 500) / ky;
const kat = JSON.parse(readFileSync(here('notes/kataster-1829.geojson'), 'utf8')).features;
const osm = JSON.parse(readFileSync(here('notes/osm-features.geojson'), 'utf8')).features;
const layer = (l) => osm.filter((f) => f.properties.layer === l);
const q = JSON.stringify;
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
const flat = (pts) => `[${pts.map((p) => `[${r5(p).join(', ')}]`).join(', ')}]`;
const many = (list) => `[${list.join(', ')}]`;
const inFrame = ([x, y], m = 0) => x > W - m && x < E + m && y > S - m && y < N + m;

// ---- A 10 m grid over the view, for the areas worked out from others.
const CELL = 10, NX = Math.round(((E - W) * kx) / CELL), NY = Math.round(((N - S) * ky) / CELL);
const gx = (lon) => ((lon - W) / (E - W)) * NX, gy = (lat) => ((N - lat) / (N - S)) * NY;
const back = ([x, y]) => [W + (x / NX) * (E - W), N - (y / NY) * (N - S)];
const grid = () => new Uint8Array(NX * NY);
/** Fill rings into a grid (even-odd across the rings, cell centres). */
function fill(g, rings, v = 1) {
  const ys = rings.flatMap((r) => r.map((p) => gy(p[1])));
  const j0 = Math.max(0, Math.floor(Math.min(...ys))), j1 = Math.min(NY - 1, Math.ceil(Math.max(...ys)));
  for (let j = j0; j <= j1; j++) {
    const yc = j + 0.5, xs = [];
    for (const ring of rings) for (let i = 0, k = ring.length - 1; i < ring.length; k = i++) {
      const ya = gy(ring[k][1]), yb = gy(ring[i][1]);
      if ((ya > yc) !== (yb > yc)) { const xa = gx(ring[k][0]), xb = gx(ring[i][0]); xs.push(xa + ((yc - ya) / (yb - ya)) * (xb - xa)); }
    }
    xs.sort((a, b) => a - b);
    for (let k = 0; k + 1 < xs.length; k += 2) for (let i = Math.max(0, Math.ceil(xs[k] - 0.5)); i <= Math.min(NX - 1, Math.floor(xs[k + 1] - 0.5)); i++) g[j * NX + i] = v;
  }
}
/** Distance in cells to the nearest set cell (two-pass chamfer, 3-4 weights / 3). */
function distance(g) {
  const d = new Float32Array(NX * NY).fill(1e9);
  for (let i = 0; i < g.length; i++) if (g[i]) d[i] = 0;
  const pass = (dirs, fwd) => {
    for (let jj = 0; jj < NY; jj++) { const j = fwd ? jj : NY - 1 - jj;
      for (let ii = 0; ii < NX; ii++) { const i = fwd ? ii : NX - 1 - ii; let v = d[j * NX + i];
        for (const [di, dj, w] of dirs) { const a = i + di, b = j + dj; if (a >= 0 && b >= 0 && a < NX && b < NY) v = Math.min(v, d[b * NX + a] + w); }
        d[j * NX + i] = v; } }
  };
  pass([[-1, 0, 1], [0, -1, 1], [-1, -1, 1.4142], [1, -1, 1.4142]], true);
  pass([[1, 0, 1], [0, 1, 1], [1, 1, 1.4142], [-1, 1, 1.4142]], false);
  return d;
}
/** Douglas–Peucker in metres; a closed ring is split at its far point, so both halves simplify. */
function simplify(pts, tol) {
  const n = pts.length, closed = n > 3 && pts[0][0] === pts[n - 1][0] && pts[0][1] === pts[n - 1][1];
  if (closed) {
    let far = 1, fd = -1;
    for (let i = 1; i < n - 1; i++) { const d = Math.hypot((pts[i][0] - pts[0][0]) * kx, (pts[i][1] - pts[0][1]) * ky); if (d > fd) { fd = d; far = i; } }
    return [...simplifyOpen(pts.slice(0, far + 1), tol).slice(0, -1), ...simplifyOpen(pts.slice(far), tol)];
  }
  return simplifyOpen(pts, tol);
}
function simplifyOpen(pts, tol) {
  if (pts.length < 4) return pts;
  const m = pts.map(([x, y]) => [x * kx, y * ky]), keep = new Uint8Array(pts.length); keep[0] = keep[pts.length - 1] = 1;
  const st = [[0, pts.length - 1]];
  while (st.length) { const [a, b] = st.pop(); let best = 0, k = -1;
    const [ax, ay] = m[a], [bx, by] = m[b], L = Math.hypot(bx - ax, by - ay) || 1;
    for (let i = a + 1; i < b; i++) { const dd = Math.abs((bx - ax) * (ay - m[i][1]) - (ax - m[i][0]) * (by - ay)) / L; if (dd > best) { best = dd; k = i; } }
    if (best > tol) { keep[k] = 1; st.push([a, k], [k, b]); } }
  return pts.filter((_, i) => keep[i]);
}
const ringArea = (r) => { let s = 0; for (let i = 0, k = r.length - 1; i < r.length; k = i++) s += (r[k][0] * kx) * (r[i][1] * ky) - (r[i][0] * kx) * (r[k][1] * ky); return Math.abs(s / 2); };
/** The set cells of a grid as polygons (each [outer, holes…]) of at least minHa. */
function polygons(g, minHa = 0.5, tol = 6) {
  const [mp] = contours().size([NX, NY]).thresholds([0.5])(Float64Array.from(g));
  return mp.coordinates.map((poly) => poly.map((ring) => simplify(ring.map(back), tol)).filter((r) => r.length >= 4 && ringArea(r) > 100))
    .filter((poly) => poly.length && ringArea(poly[0]) / 1e4 >= minHa);
}
const centroid = (ring) => { let x = 0, y = 0; for (const p of ring) { x += p[0]; y += p[1]; } return [x / ring.length, y / ring.length]; };
const at = (g, [lon, lat]) => { const i = Math.floor(gx(lon)), j = Math.floor(gy(lat)); return i >= 0 && j >= 0 && i < NX && j < NY ? g[j * NX + i] : 0; };
const ringsOf = (f) => (f.geometry.type === 'Polygon' ? f.geometry.coordinates : f.geometry.coordinates.flat());

// ---- The city: its works (OGD STADTBEFESTIGOGD), what they enclose, and the glacis round them.
const works = grid();
for (const f of layer('fortification')) if (f.geometry.type !== 'Point') fill(works, ringsOf(f).slice(0, 1));
// The city: inside the convex hull of all the works (the bastioned trace is near enough convex; the
// counterscarp layer has gaps, so a flood from outside would leak in).
const hull = (() => {
  const pts = layer('fortification').flatMap((f) => ringsOf(f)[0]).map(([x, y]) => [x * kx, y * ky]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], hi = [];
  for (const p of pts) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (const p of pts.reverse()) { while (hi.length >= 2 && cross(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
  return [...lo.slice(0, -1), ...hi.slice(0, -1)].map(([x, y]) => [x / kx, y / ky]);
})();
const city = grid();
fill(city, [hull]);
const GLACIS_M = 450;
const dCity = distance(city);
const glacis = grid();
for (let c = 0; c < glacis.length; c++) glacis[c] = !city[c] && dCity[c] * CELL <= GLACIS_M ? 1 : 0;

// ---- The Danube of 1829 (OGD HISTGEWAESSEROGD), and the camp (topography.md 7).
// All the pieces of the river, each a polygon with its islands as holes.
const danube = layer('historic-water').filter((f) => f.properties.name === 'Donau').flatMap((f) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates));
const water = grid();
for (const poly of danube) fill(water, poly);
// The camp's outline is a reading of the sources, not a survey: behind the Ottoman front
// Heiligenstadt–Währing–Hernals–Ottakring, from the Danube arm round the city's west and south.
const CAMP = [[16.3655, 48.2395], [16.3500, 48.2390], [16.3420, 48.2340], [16.3360, 48.2285], [16.3260, 48.2228], [16.3180, 48.2178], [16.3080, 48.2100],
  [16.3000, 48.2030], [16.2950, 48.1940], [16.3900, 48.1940], [16.3900, 48.2050], [16.3840, 48.2120], [16.3745, 48.2190], [16.3685, 48.2265], [16.3660, 48.2330]];
const camp = grid();
fill(camp, [CAMP]);
for (let c = 0; c < camp.length; c++) if (city[c] || glacis[c] || water[c]) camp[c] = 0;

// ---- The Kataster's cover (topography.md 6), read back to 1683.
const KIND = { vineyard: 'vineyard', woods: 'woods', fields: 'stubble', meadow: 'meadow', pasture: 'pasture', gardens: 'gardens', marsh: 'marsh', heath: 'heath' };
const TEXT = {
  vineyard: 'Vineyards on the slopes between the villages and the woods, walled and terraced, the vines on stakes and the grapes nearly ripe: the Ottoman foot fought from behind their walls and in the sunken lanes between them.',
  woods: 'The Wienerwald: oak and beech on the ridges, cut by steep ravines; the allied columns came down through it on forest tracks.',
  stubble: 'Fields of the plain, the grain long harvested: open, firm going.',
  meadow: 'Meadow along the brooks, mown for hay.',
  pasture: 'Grazed grassland.',
  gardens: 'Gardens and orchards round the houses, walled or fenced.',
  marsh: 'Wet ground by the water.',
  heath: 'Waste ground, scrub and gravel.',
};
const KAT = 'Franziszeischer Kataster 1829 (OGD Stadt Wien FRANZKATOGD, CC BY 4.0), read back to 1683 (topography.md 6)';
const covered = grid();
const areas = [];
const byKind = {};
for (const f of kat) {
  const k = f.properties.kind; if (k === 'water') continue;
  fill(covered, f.geometry.coordinates);
  if (k === 'built') continue;
  const outer = f.geometry.coordinates[0], c = centroid(outer);
  if (!inFrame(c) || at(camp, c) || at(glacis, c) || at(city, c) || at(water, c)) continue;
  (byKind[KIND[k]] ??= []).push(f.geometry.coordinates);
}
const poly = (rings) => many(rings.map((r) => flat(r)));
for (const [kind, list] of Object.entries(byKind)) for (const rings of list) areas.push(`      - { kind: ${kind}, polygons: ${poly(rings)}, text: ${q(TEXT[kind])}, source: ${q(KAT)} }`);

// Woods where the Kataster has no parcels on the high ground (topography.md 6: forest outside the surveyed parishes).
const bev = JSON.parse(readFileSync(here('downloads/topo-bev-dtm-5m.json'), 'utf8'));
const zb = readFileSync(here('downloads/topo-bev-dtm-5m.bin')), Z = new Float32Array(zb.buffer, zb.byteOffset, zb.length / 4);
const height = ([lon, lat]) => { const i = Math.floor(((lon - bev.w) / (bev.e - bev.w)) * bev.nx), j = Math.floor(((bev.n - lat) / (bev.n - bev.s)) * bev.ny); return i < 0 || j < 0 || i >= bev.nx || j >= bev.ny ? NaN : Z[j * bev.nx + i]; };
const WOODS_ABOVE = 330;
const fillWoods = grid();
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const c = j * NX + i; if (covered[c] || water[c] || camp[c] || city[c] || glacis[c]) continue; if (height(back([i + 0.5, j + 0.5])) >= WOODS_ABOVE) fillWoods[c] = 1; }
for (const p of polygons(fillWoods, 2, 10)) areas.push(`      - { kind: woods, polygons: ${poly(p)}, text: ${q(TEXT.woods)}, source: "The ground above ${WOODS_ABOVE} m that the 1829 Kataster did not survey (BEV terrain model, research/geometry.mjs)", estimate: true, why: "Forest outside the surveyed parishes: the Josephine survey of the 1770s and the 1872 survey show forest there, and the Kataster has 70-100 % woods above 400 m (topography.md 6)" }`);

// ---- Features.
const features = [];
// The Danube (OGD, from the 1829 Kataster).
/** A ring clipped to a box (Sutherland-Hodgman). */
const clipRing = (ring, [x0, y0, x1, y1]) => {
  let pts = ring;
  for (const [inside, cut] of [[(p) => p[0] >= x0, (a, b) => [x0, a[1] + ((b[1] - a[1]) * (x0 - a[0])) / (b[0] - a[0])]], [(p) => p[0] <= x1, (a, b) => [x1, a[1] + ((b[1] - a[1]) * (x1 - a[0])) / (b[0] - a[0])]],
    [(p) => p[1] >= y0, (a, b) => [a[0] + ((b[0] - a[0]) * (y0 - a[1])) / (b[1] - a[1]), y0]], [(p) => p[1] <= y1, (a, b) => [a[0] + ((b[0] - a[0]) * (y1 - a[1])) / (b[1] - a[1]), y1]]]) {
    const out = [];
    for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if (inside(a)) { out.push(a); if (!inside(b)) out.push(cut(a, b)); } else if (inside(b)) out.push(cut(a, b)); }
    pts = out; if (!pts.length) break;
  }
  return pts.length >= 3 ? [...pts, pts[0]] : [];
};
const BOX = [W - 0.01, S - 0.01, E + 0.01, N + 0.01];
const dRings = danube.flat().map((r) => clipRing(simplify(r, 4), BOX)).filter((r) => r.length >= 4 && ringArea(r) > 200);
features.push(`    - { kind: water, name: Danube, aliases: ["the Danube", "Danube arm", "the Danube arm"], polygons: ${poly(dRings)}, text: "The Danube before its regulation, in many arms among wooded islands. Its western arm, the Wiener Arm (later the Donaukanal), left the river at Nussdorf and ran along the foot of the hills to the city: the left wing's flank all day. The bridges had been burnt in July.", source: "OGD Stadt Wien HISTGEWAESSEROGD (CC BY 4.0), the Danube of 1829 from the Kataster; Hohensinner et al. 2013 (topography.md 3)", estimate: true, why: "No survey of 1683: the river of 1829 is drawn. The Wiener Arm's head at Nussdorf was cut straight in 1700-03 and the main arms have wandered since 1683" }`);
// Streams (OSM), grouped by name; the Danube and the canal are the water above.
const streams = new Map();
for (const f of layer('stream')) { const n = f.properties.name; if (/^Don/.test(n)) continue; if (!streams.has(n)) streams.set(n, []); for (const l of f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates) if (l.some((p) => inFrame(p, 0.01))) streams.get(n).push(simplify(l, 3)); }
const STREAM = { 'Wien': 'Wien river', 'Alsbach': 'Als', 'Schreiberbach': 'Schreiberbach' };
for (const [n, ls] of streams) if (ls.length) features.push(`    - { kind: stream, name: ${q(STREAM[n] || n)}, lines: ${many(ls.map(flat))}, source: "OpenStreetMap, today's courses and the old ones where piped; Hohensinner 2019's courses of about 1780 agree in the valleys (topography.md 8)" }`);
// The old roads (OSM): today's streets on the village roads' lines.
const ROADS = {
  'Heiligenstädter Straße': ['road', 'Klosterneuburg road', 'The road from the city along the foot of the hills to Nussdorf and Klosterneuburg.'],
  'Kahlenberger Straße': ['road', 'Kahlenbergerdorf road', null],
  'Nußdorfer Straße': ['road', 'Nussdorf road', null],
  'Döblinger Hauptstraße': ['road', 'Döbling road', null],
  'Grinzinger Straße': ['road', 'Grinzing road', null],
  'Sieveringer Straße': ['road', 'Sievering road', null],
  'Krottenbachstraße': ['road', 'Krottenbach road', null],
  'Währinger Straße': ['road', 'Währing road', null],
  'Gersthofer Straße': ['road', 'Gersthof road', null],
  'Pötzleinsdorfer Straße': ['road', 'Pötzleinsdorf road', null],
  'Alser Straße': ['road', 'Hernals road', null], 'Hernalser Hauptstraße': ['road', 'Hernals road', null],
  'Dornbacher Straße': ['road', 'Dornbach road', null],
  'Ottakringer Straße': ['road', 'Ottakring road', null],
  'Salmannsdorfer Straße': ['road', 'Salmannsdorf road', null], 'Neustift am Walde': ['road', 'Neustift road', null],
  'Cobenzlgasse': ['track', 'Track up from Grinzing', 'A sunken lane up through the vineyards to the ridge.'], 'Himmelstraße': ['track', 'Track up from Grinzing', null],
  'Agnesgasse': ['track', 'Track up from Sievering', 'A sunken lane up through the vineyards to the ridge.'],
  'Wildgrubensteig': ['track', 'Wildgrube', 'The track down the ravine of the Schreiberbach between the Kahlenberg and the Nussberg.'], 'Forstweg Wildgrube': ['track', 'Wildgrube', null],
  'Hohlweggasse': ['track', 'Hohlweg', null],
};
const roads = new Map();
for (const f of layer('old-road')) { const r = ROADS[f.properties.name]; if (!r) continue; const key = r[1]; if (!roads.has(key)) roads.set(key, { kind: r[0], text: null, lines: [] }); const e = roads.get(key); e.text ??= r[2];
  for (const l of f.geometry.type === 'LineString' ? [f.geometry.coordinates] : f.geometry.coordinates) if (l.some((p) => inFrame(p))) e.lines.push(simplify(l, 3)); }
for (const [name, e] of roads) if (e.lines.length) features.push(`    - { kind: ${e.kind}, name: ${q(name)}, lines: ${many(e.lines.map(flat))}${e.text ? `, text: ${q(e.text)}` : ''}, source: "Today's street on the old village road's line (OpenStreetMap; topography.md 8)", estimate: true, why: "That each keeps its 1683 line is read from the 1770s and 1872 surveys, not measured" }`);
// The city's works (OGD): the bastions and curtains as its wall, the counterscarp as the ditch's outer edge.
const RAVELINS = [[16.36076, 48.20752], [16.35915, 48.21127]];   // the Burg and Löwel ravelins stood in 1683; most others were built after (topography.md 7)
const near = (a, b, m) => Math.hypot((a[0] - b[0]) * kx, (a[1] - b[1]) * ky) < m;
const wallLines = [], ditch = [], ravelins = [];
for (const f of layer('fortification')) {
  if (f.geometry.type === 'Point') continue;
  const p = f.properties, ring = simplify(ringsOf(f)[0], 1.5);
  if (p.work === 'Bastion' || (p.work === 'Kurtine' && p.part === 'Umrissfläche')) wallLines.push({ name: p.name, ring });
  else if (p.work === 'Kontereskarpe') ditch.push(ring);
  else if (p.work === 'Erdwerk' && p.part === 'Umrissfläche' && RAVELINS.some((r) => ring.some((x) => near(x, r, 120)))) ravelins.push(ring);
}
const BASTION = { 'Löwelbastion': 'Löwel bastion', 'Burgbastion': 'Burg bastion', 'Mölkerbastion': 'Mölker bastion', 'Elendbastion': 'Elend bastion', 'Neutorbastion': 'Neutor bastion', 'Gonzagabastion': 'Gonzaga bastion', 'Kärntnerbastion': 'Kärntner bastion', 'Wasserkunstbastion': 'Wasserkunst bastion', 'Braunbastion': 'Braun bastion', 'Dominikanerbastion': 'Dominikaner bastion', 'Biberbastion': 'Biber bastion' };
const BASTION_TEXT = { 'Burg bastion': 'The bastion before the Hofburg: with the Löwel bastion the front the Ottomans attacked for two months. Its face was breached by mines in early September.', 'Löwel bastion': 'The Löwel (Löbel) bastion, the other bastion of the attacked front, mined and breached in early September.', 'Mölker bastion': 'From here the garrison signalled to the relief army with rockets on the nights before the battle.' };
const SRC_WORKS = 'OGD Stadt Wien STADTBEFESTIGOGD (CC BY 4.0), checked against Suttinger 1684 (topography.md 7)';
const seen = new Set();
for (const w of wallLines) {
  const name = BASTION[w.name];
  if (name && !seen.has(name)) { seen.add(name); const same = wallLines.filter((x) => BASTION[x.name] === name);
    features.push(`    - { kind: wall, name: ${q(name)}, lines: ${many(same.map((x) => flat([...x.ring])))}${BASTION_TEXT[name] ? `, text: ${q(BASTION_TEXT[name])}` : ''}, source: ${q(SRC_WORKS)} }`); }
}
features.push(`    - { kind: wall, name: "City walls", named: false, lines: ${many(wallLines.filter((x) => !BASTION[x.name]).map((x) => flat(x.ring)))}, text: "The curtains between the bastions, finished in 1672.", source: ${q(SRC_WORKS)} }`);
features.push(`    - { kind: wall, name: "Ravelins", named: false, aliases: ["Burg ravelin", "the ravelin"], lines: ${many(ravelins.map(flat))}, text: "The outworks before the attacked front, between the Burg and Löwel bastions: the Burg ravelin was fought over from July to September and was a heap of rubble by the 12th.", source: ${q(SRC_WORKS)}, estimate: true, why: "Which ravelins stood in 1683 is checked only for the attacked front" }`);
features.push(`    - { kind: moat, name: "City ditch", named: false, aliases: ["the ditch", "counterscarp", "the counterscarp"], lines: ${many(ditch.map(flat))}, text: "The dry ditch round the works, with its counterscarp: Lorraine reached it about half past seven in the evening.", source: ${q(SRC_WORKS)} }`);
// The Ottoman approaches (topography.md 7): parallels and zigzags before the Löwel and Burg bastions
// and the ravelin between, laid out as on Suttinger's trench plan (Wien Museum 59011), not fitted to it.
{
  const LOW = [16.36037, 48.20978], BURG = [16.36287, 48.20553];
  const f = [(BURG[0] - LOW[0]) * kx, (BURG[1] - LOW[1]) * ky], L = Math.hypot(...f), o = [f[1] / L, -f[0] / L];   // away from the city
  const P = (t, d) => [LOW[0] + (f[0] * t + o[0] * d) / kx, LOW[1] + (f[1] * t + o[1] * d) / ky];
  const lines = [];
  for (const [d, t0, t1] of [[70, -0.1, 1.05], [150, -0.25, 1.2], [240, -0.35, 1.3], [340, -0.4, 1.35]]) {
    const pts = []; for (let k = 0; k <= 12; k++) { const t = t0 + ((t1 - t0) * k) / 12; pts.push(P(t, d + 12 * Math.sin(k * 1.7))); } lines.push(pts);
  }
  for (const t of [0.05, 0.45, 0.85]) { const z = []; for (let k = 0; k <= 8; k++) z.push(P(t + (k % 2 ? 0.06 : -0.06), 40 + k * 45)); lines.push(z); }
  features.push(`    - { kind: earthwork, name: "Ottoman approaches", aliases: ["the approaches", "approaches", "the trenches", "trenches"], lines: ${many(lines.map(flat))}, text: "The trenches of the siege: parallels and zigzag approaches dug from mid-July up to the counterscarp of the Burg and Löwel bastions and the Burg ravelin, with mines under the works. They were held through the battle and left at dusk.", source: "Suttinger's trench plan (Wien Museum 59011, CC0); True Relation 1683 (topography.md 7)", estimate: true, why: "Laid out from the plan by eye: four parallels and three approaches, not every trench" }`);
}
// The city's blocks and the villages' houses (the Kataster's buildings: the village cores of 1829 are the streets of 1683).
const VILLAGES = { Kahlenbergerdorf: [16.35505, 48.27471], Nussdorf: [16.36455, 48.25905], Heiligenstadt: [16.35671, 48.2549], Grinzing: [16.34062, 48.2563], Sievering: [16.32105, 48.25208],
  'Neustift am Walde': [16.3019, 48.25099], Salmannsdorf: [16.29162, 48.25468], Pötzleinsdorf: [16.31024, 48.24159], Oberdöbling: [16.34335, 48.24025], Unterdöbling: [16.34862, 48.24779],
  Gersthof: [16.32374, 48.23414], Weinhaus: [16.33215, 48.22966], Währing: [16.34432, 48.22621], Hernals: [16.33118, 48.21834], Dornbach: [16.29462, 48.2311], Ottakring: [16.30904, 48.21369], Josefsdorf: [16.33616, 48.27506] };
const BURNT = new Set(['Kahlenbergerdorf', 'Nussdorf', 'Heiligenstadt', 'Grinzing', 'Sievering', 'Oberdöbling', 'Unterdöbling', 'Währing', 'Hernals', 'Weinhaus', 'Gersthof', 'Dornbach', 'Ottakring', 'Pötzleinsdorf']);
// The houses: the Kataster's building parcels (downloads/ogd, raw), joined where they touch into blocks.
const raw = JSON.parse(readFileSync(here('downloads/ogd/franz-kataster-1829.json'), 'utf8')).features;
const houses = grid();
for (const f of raw) if (['Stein', 'Holz', 'Oefftl', 'Kirche', 'Militaer'].includes(f.properties.TYP)) { const r = f.geometry.coordinates[0]; if (!r.some((p) => inFrame(p))) continue; fill(houses, [r]);
  const c = centroid(r), i = Math.floor(gx(c[0])), j = Math.floor(gy(c[1])); if (i >= 0 && j >= 0 && i < NX && j < NY) houses[j * NX + i] = 1; }   // a house smaller than a cell
const joined = grid(), dh = distance(houses);
for (let c = 0; c < joined.length; c++) joined[c] = dh[c] <= 1 ? 1 : 0;
let cityBlocks = 0; const vb = {}; const villageInCamp = grid();
for (const p of polygons(joined, 0.03, 3)) {
  const ring = p[0], c = centroid(ring);
  if (at(city, c)) { if (!at(works, c)) { features.push(`    - { kind: block, settlement: Vienna, polygon: ${flat(ring)}, source: ${q(KAT)} }`); cityBlocks++; } continue; }
  let best = null, bd = 450;
  for (const [n, v] of Object.entries(VILLAGES)) { const d = Math.hypot((c[0] - v[0]) * kx, (c[1] - v[1]) * ky); if (d < bd) { bd = d; best = n; } }
  if (!best || at(glacis, c) || (at(camp, c) && bd > 300)) continue;   // a village at the camp's front keeps its houses
  if (at(camp, c)) fill(villageInCamp, [ring]);
  vb[best] = (vb[best] || 0) + 1;
  features.push(`    - { kind: block, settlement: ${q(best)}, polygon: ${flat(ring)}, ${BURNT.has(best) ? 'text: "Burnt by the Ottomans in July 1683: walls and ruins.", ' : ''}source: ${q(KAT)}, estimate: true, why: "The houses of 1829 on the village's old streets" }`);
}
// The camp keeps 60 m clear of the villages at its front (Währing, Hernals: walls and ruins, held by the Ottoman foot).
{ const dv = distance(villageInCamp); for (let c = 0; c < camp.length; c++) if (dv[c] * CELL <= 60) camp[c] = 0; }
// The camp and the glacis, last so they lie over the cover round them.
for (const p of polygons(camp, 1, 12)) areas.push(`      - { kind: camp, label: "Ottoman camp", aliases: ["the camp", "camp"], polygons: ${poly(p)}, text: "The Ottoman camp: some 25,000 tents in an arc round the city's west and south, over the burnt suburbs and the gardens, with the horse lines and the baggage; the grand vizier's tent on the Schmelz. 'He had neither dug in … nor drawn his camp together' (Sobieski, letter VIII).", source: "Kriegsjahr 1883, pp. 152-153, 245; Sobieski, letter VIII (chronology.md A8; topography.md 7)", estimate: true, why: "No map of 1683 in hand draws the tents; the outline is read from the sources: behind the front Heiligenstadt–Währing–Hernals–Ottakring, from the Danube arm round to the south" }`);
for (const p of polygons(glacis, 1, 8)) areas.push(`      - { kind: pasture, label: "Glacis", aliases: ["the glacis", "glacis"], polygons: ${poly(p)}, text: "The glacis: the open belt round the walls, cleared of the suburbs' houses by the defenders in July and swept by the guns; after two months of siege, dust, craters and the Ottoman approaches.", source: "Suttinger 1684; Hohensinner 2013, figs. 3-4; de.wikipedia 'Wiener Stadtmauern' (topography.md 7)", estimate: true, why: "Drawn ${GLACIS_M} m wide from the outermost works, as on the period plans" }`);

process.stderr.write(`city blocks ${cityBlocks}; village blocks ${JSON.stringify(vb)}\n`);

// ---- Modern works left out of the relief (topography.md 9).
const excludes = [];
const WIDTH = { railway: 30, motorway: 40, trunk: 30, embankment: 20, dyke: 30 };
for (const f of layer('modern')) {
  const k = f.properties.kind, n = f.properties.name;
  if (f.geometry.type === 'Polygon') { if (ringsOf(f)[0].some((p) => inFrame(p, 0.03))) excludes.push(`      - { name: ${q(`${n} (${k})`)}, polygon: ${flat(simplify(ringsOf(f)[0], 3))}, source: "OpenStreetMap (notes/osm-features.geojson)", why: "A modern work, left out of the relief and filled in from the ground round it (topography.md 9)" }`); continue; }
  if (!WIDTH[k]) continue;
  const l = f.geometry.coordinates; if (!l.some((p) => inFrame(p, 0.03))) continue;
  excludes.push(`      - { name: ${q(`${n} (${k})`)}, line: ${flat(simplify(l, 5))}, width_m: ${WIDTH[k]}, source: "OpenStreetMap (notes/osm-features.geojson)", why: "A modern work, left out of the relief and filled in from the ground round it (topography.md 9)" }`);
}
writeFileSync(here('downloads/geometry.json'), JSON.stringify({ areas, features, excludes }));
process.stderr.write(`areas ${areas.length}, features ${features.length}, excludes ${excludes.length}\n`);
