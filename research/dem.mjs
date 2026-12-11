// Today's ground round Vienna, to find heights and sample profiles for
// notes/topography.md, from either of two models:
//  - Copernicus GLO-30 (30 m surface model, what tools/terrain.mjs reads): the
//    tile N48 E016 in ../.terrain-cache/, fetched by fetch.d/topography.sh or
//    here if missing;
//  - --bev: the BEV's ALS terrain model (lidar, bare earth, 1 m, edition
//    15.09.2024, CC BY 4.0, EPSG:3035), as the 5 m lon/lat extract
//    downloads/topo-bev-dtm-5m.{bin,json} that `fetch-bev` writes.
//   node research/dem.mjs at lon,lat [lon,lat ...]          height at each point
//   node research/dem.mjs top lon,lat radius_m [label]       highest cell within radius_m
//   node research/dem.mjs low lon,lat radius_m [label]       lowest cell within radius_m
//   node research/dem.mjs line lon,lat lon,lat [step_m]      heights along a line
//   node research/dem.mjs compare lon,lat [...]              GLO-30 minus BEV at each point
//   node research/dem.mjs fetch-bev                          write the BEV extract
// fetch-bev reads the window 16.12-16.44 E, 48.15-48.34 N from the federal
// Cloud-Optimised GeoTIFF by HTTP range requests (only the tiles it needs, at
// the 4 m overview), and samples it bilinearly on a 5 m grid in lon/lat
// (EPSG:3035 computed here: Snyder's ellipsoidal Lambert azimuthal
// equal-area, GRS80, 52 N 10 E, false origin 4321000 E 3210000 N).
import { fileURLToPath } from 'node:url';
import { fromFile, fromUrl } from 'geotiff';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const UA = 'battle-map-research/1.0';
export const kx = 111320 * Math.cos((48.25 * Math.PI) / 180), ky = 111200;
const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const cache = here('../.terrain-cache/');

// EPSG:3035 forward.
const A = 6378137, F = 1 / 298.257222101, E2 = 2 * F - F * F, E = Math.sqrt(E2), d2r = Math.PI / 180;
const LAT0 = 52 * d2r, LON0 = 10 * d2r, FE = 4321000, FN = 3210000;
const q = (p) => { const s = Math.sin(p); return (1 - E2) * (s / (1 - E2 * s * s) - (1 / (2 * E)) * Math.log((1 - E * s) / (1 + E * s))); };
const QP = q(Math.PI / 2), RQ = A * Math.sqrt(QP / 2), B1 = Math.asin(q(LAT0) / QP);
const DD = (A * (Math.cos(LAT0) / Math.sqrt(1 - E2 * Math.sin(LAT0) ** 2))) / (RQ * Math.cos(B1));
export function toLaea(lon, lat) {
  const b = Math.asin(q(lat * d2r) / QP), dl = lon * d2r - LON0;
  const Bq = RQ * Math.sqrt(2 / (1 + Math.sin(B1) * Math.sin(b) + Math.cos(B1) * Math.cos(b) * Math.cos(dl)));
  return [FE + Bq * DD * Math.cos(b) * Math.sin(dl), FN + (Bq / DD) * (Math.cos(B1) * Math.sin(b) - Math.sin(B1) * Math.cos(b) * Math.cos(dl))];
}

let glo;
async function gloTile() {
  if (glo) return glo;
  const name = 'Copernicus_DSM_COG_10_N48_00_E016_00_DEM', file = `${cache}${name}.tif`;
  if (!existsSync(file)) {
    mkdirSync(cache, { recursive: true });
    const url = `https://copernicus-dem-30m.s3.amazonaws.com/${name}/${name}.tif`;
    console.error(`downloading ${url}`);
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  }
  const img = await (await fromFile(file)).getImage();
  const [w0, , , n0] = img.getBoundingBox(), [rx, ry] = img.getResolution();
  return (glo = { w0, n0, rx, ry, W: img.getWidth(), H: img.getHeight(), data: await img.readRasters({ interleave: true }) });
}
let bev;
function bevGrid() {
  if (bev) return bev;
  const meta = JSON.parse(readFileSync(here('downloads/topo-bev-dtm-5m.json'), 'utf8'));
  const buf = readFileSync(here('downloads/topo-bev-dtm-5m.bin'));
  return (bev = { ...meta, data: new Float32Array(buf.buffer, buf.byteOffset, buf.length / 4) });
}
export async function height(lon, lat, model = 'glo') {
  if (model === 'bev') {
    const g = bevGrid(), x = ((lon - g.w) / (g.e - g.w)) * g.nx - 0.5, y = ((g.n - lat) / (g.n - g.s)) * g.ny - 0.5;
    const i = Math.round(x), j = Math.round(y);
    if (i < 0 || j < 0 || i >= g.nx || j >= g.ny) throw new Error(`${lon},${lat} is outside the BEV extract`);
    return g.data[j * g.nx + i];
  }
  const t = await gloTile(), i = Math.floor((lon - t.w0) / t.rx), j = Math.floor((lat - t.n0) / t.ry);
  return t.data[j * t.W + i];
}

async function fetchBev() {
  const url = 'https://data.bev.gv.at/download/ALS/DTM/20240915/ALS_DTM_CRS3035RES50000mN2800000E4750000.tif';
  const [w, s, e, n] = [16.12, 48.15, 16.44, 48.34], step = 5;   // the ground's frame (geometry.mjs), but east only to the tile's edge (E 4,800,000)
  const tiff = await fromUrl(url, { headers: { 'User-Agent': UA }, allowFullFile: false, blockSize: 1 << 16 });
  const full = await tiff.getImage(0);
  const [x0, , , y1] = full.getBoundingBox(), fullW = full.getWidth();
  const resFull = full.getResolution()[0];
  // The overview closest to 4 m without going coarser.
  let img = full, res = resFull;
  for (let k = 1; k < (await tiff.getImageCount()); k++) {
    const o = await tiff.getImage(k), r = resFull * (fullW / o.getWidth());
    if (r <= 4.01) { img = o; res = r; }
  }
  const corners = [[w, s], [w, n], [e, s], [e, n]].map(([lo, la]) => toLaea(lo, la));
  const ex = corners.map((c) => c[0]), ny_ = corners.map((c) => c[1]);
  const px0 = Math.floor((Math.min(...ex) - x0) / res) - 2, px1 = Math.ceil((Math.max(...ex) - x0) / res) + 2;
  const py0 = Math.floor((y1 - Math.max(...ny_)) / res) - 2, py1 = Math.ceil((y1 - Math.min(...ny_)) / res) + 2;
  console.error(`BEV DTM: reading ${px1 - px0} x ${py1 - py0} cells of ${res} m`);
  // In strips of 128 rows, one after another and retried: the whole window at
  // once opens hundreds of range requests together and the server drops them.
  // A dropped request can also fail outside the strip's promise; it is logged,
  // and the strip's own failure retries it.
  const dropped = (err) => console.error(`BEV DTM: a request dropped (${err?.cause?.code ?? err?.message})`);
  process.on('unhandledRejection', dropped);
  const ww = px1 - px0, win = new Float32Array(ww * (py1 - py0));
  for (let r = py0; r < py1; r += 128) {
    const r1 = Math.min(py1, r + 128);
    for (let tries = 1; ; tries++) {
      try { const [strip] = await img.readRasters({ window: [px0, r, px1, r1] }); win.set(strip, (r - py0) * ww); break; }
      catch (err) { if (tries >= 5) throw err; console.error(`BEV DTM: rows ${r}-${r1} failed (${err.cause?.code ?? err.message}), retry ${tries}`); await new Promise((ok) => setTimeout(ok, 5000 * tries)); }
    }
    console.error(`BEV DTM: ${Math.round((100 * (r1 - py0)) / (py1 - py0))}%`);
  }
  process.off('unhandledRejection', dropped);
  const nodata = Number(full.getGDALNoData() ?? -9999);
  const nx = Math.round(((e - w) * kx) / step), ny = Math.round(((n - s) * ky) / step), out = new Float32Array(nx * ny);
  for (let j = 0; j < ny; j++) {
    const lat = n - ((j + 0.5) / ny) * (n - s);
    for (let i = 0; i < nx; i++) {
      const [X, Y] = toLaea(w + ((i + 0.5) / nx) * (e - w), lat);
      const fx = (X - x0) / res - px0 - 0.5, fy = (y1 - Y) / res - py0 - 0.5, a = Math.floor(fx), b = Math.floor(fy), u = fx - a, v = fy - b;
      const at = (ii, jj) => { const z = win[jj * ww + ii]; return z === nodata || z < -1000 ? NaN : z; };
      out[j * nx + i] = at(a, b) * (1 - u) * (1 - v) + at(a + 1, b) * u * (1 - v) + at(a, b + 1) * (1 - u) * v + at(a + 1, b + 1) * u * v;
    }
  }
  writeFileSync(here('downloads/topo-bev-dtm-5m.bin'), Buffer.from(out.buffer));
  writeFileSync(here('downloads/topo-bev-dtm-5m.json'), JSON.stringify({ w, s, e, n, nx, ny, step_m: step, source: url, overview_m: res, licence: 'CC BY 4.0, BEV' }));
  console.log('downloads/topo-bev-dtm-5m.bin');
}

const ll = (s) => s.split(',').map(Number);
async function main() {
  const args = process.argv.slice(2), model = args.includes('--bev') ? 'bev' : 'glo';
  const [cmd, ...rest] = args.filter((a) => a !== '--bev');
  const r1 = (v) => Math.round(v * 10) / 10;
  if (cmd === 'fetch-bev') return fetchBev();
  if (cmd === 'at') for (const p of rest) { const [lo, la] = ll(p); console.log(p, r1(await height(lo, la, model))); }
  else if (cmd === 'compare') for (const p of rest) { const [lo, la] = ll(p); const g = await height(lo, la), b = await height(lo, la, 'bev'); console.log(p, 'GLO', r1(g), 'BEV', r1(b), 'diff', r1(g - b)); }
  else if (cmd === 'top' || cmd === 'low') {
    const [lo, la] = ll(rest[0]), R = Number(rest[1]), st = model === 'bev' ? 5 : 15;
    let best = null;
    for (let dy = -R; dy <= R; dy += st) for (let dx = -R; dx <= R; dx += st) {
      if (dx * dx + dy * dy > R * R) continue;
      const p = [lo + dx / kx, la + dy / ky], z = await height(p[0], p[1], model);
      if (!Number.isFinite(z)) continue;
      if (!best || (cmd === 'top' ? z > best.z : z < best.z)) best = { z, p };
    }
    console.log(rest[2] ?? '', cmd, best.p.map((v) => v.toFixed(5)).join(','), r1(best.z));
  } else if (cmd === 'line') {
    const [a, b] = [ll(rest[0]), ll(rest[1])], st = Number(rest[2] ?? 100);
    const L = Math.hypot((b[0] - a[0]) * kx, (b[1] - a[1]) * ky), N = Math.max(1, Math.round(L / st));
    for (let k = 0; k <= N; k++) { const t = k / N, p = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]; console.log(Math.round(t * L), p.map((v) => v.toFixed(5)).join(','), r1(await height(p[0], p[1], model))); }
  } else console.error('usage: see the header of research/dem.mjs');
}
if (process.argv[1] === fileURLToPath(import.meta.url)) await main();
