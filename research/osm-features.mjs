// Today's ground round Vienna and the Kahlenberg, and the city's historic layers,
// gathered for the map of 12 September 1683. Reads the extracts in downloads/
// (sh research/fetch.d/topography.sh):
//   osm-named.json, osm-water.json, osm-roads.json, osm-modern.json  OpenStreetMap (ODbL)
//   ogd/stadtbefestigung.json  the city's fortification (Stadt Wien OGD, CC BY 4.0)
//   ogd/hist-gewaesser.json    streams of about 1780 (Hohensinner 2019) and the
//                              Danube and Wienfluss of 1829 (Stadt Wien OGD, CC BY 4.0)
// Prints GeoJSON (lon/lat, 5 decimals, lines simplified to about 5 m) of the
// features inside the view and a margin; every feature carries `layer`, `name`,
// `source` (with the OSM or OGD id) and, where it applies, `note`.
//   node research/osm-features.mjs > research/notes/osm-features.geojson
// notes/topography.md says which of these stand for the ground of 1683.
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { kx, ky } from './dem.mjs';

const dl = (f) => fileURLToPath(new URL(`downloads/${f}`, import.meta.url));
const BOX = { w: 16.10, e: 16.57, s: 48.14, n: 48.35 };   // the ground's frame (geometry.mjs) and a margin
const inBox = ([lon, lat]) => lon >= BOX.w && lon <= BOX.e && lat >= BOX.s && lat <= BOX.n;
const osm = (f) => (existsSync(dl(f)) ? JSON.parse(readFileSync(dl(f), 'utf8')).elements : (console.error(`missing downloads/${f}`), []));
const r5 = (p) => [+p[0].toFixed(5), +p[1].toFixed(5)];
function simplify(p, tol = 5) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)]; let best = 0, k = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const ax = (b[0] - a[0]) * kx, ay = (b[1] - a[1]) * ky, qx = (p[i][0] - a[0]) * kx, qy = (p[i][1] - a[1]) * ky;
    const L = ax * ax + ay * ay, t = L ? Math.max(0, Math.min(1, (qx * ax + qy * ay) / L)) : 0, d = Math.hypot(qx - t * ax, qy - t * ay);
    if (d > best) { best = d; k = i; }
  }
  return best > tol ? [...simplify(p.slice(0, k + 1), tol).slice(0, -1), ...simplify(p.slice(k), tol)] : [a, b];
}
const line = (e) => simplify(e.geometry.map((g) => [g.lon, g.lat])).map(r5);
const centre = (e) => (e.type === 'node' ? [e.lon, e.lat] : e.center ? [e.center.lon, e.center.lat]
  : e.geometry ? [e.geometry.reduce((s, g) => s + g.lon, 0) / e.geometry.length, e.geometry.reduce((s, g) => s + g.lat, 0) / e.geometry.length]
  : e.bounds ? [(e.bounds.minlon + e.bounds.maxlon) / 2, (e.bounds.minlat + e.bounds.maxlat) / 2] : null);
const out = [];
const add = (layer, name, geometry, source, extra = {}) => out.push({ type: 'Feature', properties: { layer, name, source, ...extra }, geometry });
const src = (e) => `OSM ${e.type} ${e.id} (ODbL)`;

// Peaks, villages and churches: points.
for (const e of osm('osm-named.json')) {
  const t = e.tags ?? {}, c = centre(e);
  if (!c || !inBox(c)) continue;
  if (t.natural === 'peak' && t.name) add('peak', t.name, { type: 'Point', coordinates: r5(c) }, src(e), t.ele ? { ele: +t.ele } : {});
  else if (['village', 'suburb', 'quarter', 'hamlet', 'town'].includes(t.place) && t.name) add('place', t.name, { type: 'Point', coordinates: r5(c) }, src(e), { place: t.place });
  else if (t.amenity === 'place_of_worship' && t.religion === 'christian' && t.name) add('church', t.name, { type: 'Point', coordinates: r5(c) }, src(e));
  else if (t.historic === 'castle' && t.name) add('castle', t.name, { type: 'Point', coordinates: r5(c) }, src(e));
}

// The streams of the Wienerwald's eastern slope, today's line (many run in culverts now).
const STREAMS = new Set(['Schreiberbach', 'Krottenbach', 'Krottenbach (alter Verlauf)', 'Alsbach', 'Alsbach (alter Verlauf)', 'Dornbach',
  'Währinger Bach', 'Nesselbach', 'Erbsenbach', 'Halterbach', 'Wien', 'Weidlingbach', 'Kierlingbach', 'Donaukanal', 'Donau', 'Mauerbach', 'Liesing', 'Liesingbach']);
for (const e of osm('osm-water.json')) {
  const t = e.tags ?? {};
  if (e.type !== 'way' || !e.geometry || !STREAMS.has(t.name) || !t.waterway) continue;
  if (!e.geometry.some((g) => inBox([g.lon, g.lat]))) continue;
  add('stream', t.name, { type: 'LineString', coordinates: line(e) }, src(e),
    { culvert: t.tunnel === 'culvert' || t.location === 'underground', ...(['Donau', 'Donaukanal'].includes(t.name) ? { note: 'regulated 1870-75 (Danube) and 1700-03 (Donaukanal); not the 1683 line' } : {}) });
}

// Roads whose names and lines go back to the village roads: candidates for the roads of 1683.
const ROADS = new Map(Object.entries({
  'Heiligenstädter Straße': 'Vienna to Nussdorf and Klosterneuburg along the Danube',
  'Kahlenberger Straße': 'Nussdorf to Kahlenbergerdorf below the Nussberg and Leopoldsberg',
  'Grinzinger Straße': 'Heiligenstadt to Grinzing', 'Cobenzlgasse': 'Grinzing up towards the Kahlenberg (Am Cobenzl)',
  'Himmelstraße': 'Grinzing up to the ridge', 'Sieveringer Straße': 'Döbling to Sievering', 'Krottenbachstraße': 'along the Krottenbach',
  'Pötzleinsdorfer Straße': 'Währing to Pötzleinsdorf', 'Gersthofer Straße': 'through Gersthof', 'Währinger Straße': 'Schottentor to Währing',
  'Hernalser Hauptstraße': 'Alser Straße to Hernals and Dornbach', 'Alser Straße': 'Schottentor to the Als', 'Döblinger Hauptstraße': 'through Ober- and Unterdöbling',
  'Nußdorfer Straße': 'Vienna to Nussdorf', 'Ottakringer Straße': 'to Ottakring', 'Dornbacher Straße': 'Dornbach to Neuwaldegg',
  'Neustift am Walde': 'through Neustift', 'Salmannsdorfer Straße': 'to Salmannsdorf', 'Agnesgasse': 'Sievering up to the Agnesbründl',
  'Hohlweggasse': 'a sunken lane by name', 'Wildgrubensteig': 'the Wildgrube below the Kahlenberg', 'Forstweg Wildgrube': 'the Wildgrube below the Kahlenberg',
  // Beyond the view, in the ground's frame: the high roads out of the city, and the main streets of villages.
  'Linzer Straße': 'the road west to Linz, from the early Middle Ages (Wien Geschichte Wiki)', 'Triester Straße': 'the road south to Wiener Neustadt, Roman and medieval (de.wikipedia)',
  'Simmeringer Hauptstraße': 'the road south-east through Simmering to Schwechat (Wien Geschichte Wiki)', 'Meidlinger Hauptstraße': "Meidling's village street",
  'Hietzinger Hauptstraße': 'Hietzing to St. Veit',
}));
for (const e of osm('osm-roads.json')) {
  const t = e.tags ?? {};
  if (e.type !== 'way' || !e.geometry || !ROADS.has(t.name) || !e.geometry.some((g) => inBox([g.lon, g.lat]))) continue;
  add('old-road', t.name, { type: 'LineString', coordinates: line(e) }, src(e), { note: ROADS.get(t.name), highway: t.highway });
}

// Modern works the relief should not show, or should be smoothed over.
for (const e of osm('osm-modern.json')) {
  const t = e.tags ?? {};
  const kind = t.landuse === 'quarry' || t.landuse === 'landfill' ? t.landuse : t.man_made === 'embankment' || t.man_made === 'dyke' ? t.man_made
    : ['rail', 'subway'].includes(t.railway) ? 'railway' : ['motorway', 'trunk'].includes(t.highway) ? t.highway : t.place === 'island' ? 'island' : null;
  if (!kind || !e.geometry || !e.geometry.some((g) => inBox([g.lon, g.lat]))) continue;
  const closed = e.geometry.length > 3 && e.geometry[0].lon === e.geometry.at(-1).lon && e.geometry[0].lat === e.geometry.at(-1).lat && ['quarry', 'landfill', 'island'].includes(kind);
  add('modern', t.name ?? kind, closed ? { type: 'Polygon', coordinates: [line(e)] } : { type: 'LineString', coordinates: line(e) }, src(e), { kind });
}

// The city's fortification and the historic waters from Vienna's open data.
const ogd = (f, layer, name, source) => {
  if (!existsSync(dl(f))) return console.error(`missing downloads/${f}`);
  for (const x of JSON.parse(readFileSync(dl(f), 'utf8')).features) {
    const polys = x.geometry.type === 'Polygon' ? [x.geometry.coordinates] : x.geometry.coordinates;
    for (const p of polys) {
      if (!p[0].some(inBox)) continue;
      add(layer, name(x.properties), { type: 'Polygon', coordinates: p.map((r) => simplify(r, 2).map(r5)) }, `${source}, object ${x.properties.OBJECTID ?? x.properties.OBJECTID_1}`, layer === 'fortification'
        ? { work: x.properties.ANSPRACHE, part: x.properties.FLAECHENTYP, note: 'the layer spans the 16th to 19th centuries; check each work against Suttinger 1684' }
        : { year: x.properties.HIST, after: x.properties.QUELLE });
    }
  }
};
ogd('ogd/stadtbefestigung.json', 'fortification', (p) => p.OBJEKT, 'Stadt Wien OGD STADTBEFESTIGOGD (CC BY 4.0)');
ogd('ogd/hist-gewaesser.json', 'historic-water', (p) => p.BACH, 'Stadt Wien OGD HISTGEWAESSEROGD (CC BY 4.0)');

console.log(JSON.stringify({ type: 'FeatureCollection', features: out }));
