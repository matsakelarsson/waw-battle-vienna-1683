// Fits a period map's pixels to lon/lat on control points: places drawn on the
// map that can still be found today (a church, a castle, a bastion's salient
// from Vienna's fortification layer). Reads research/fits/<map>.json:
//   { image, note, control: [{ name, px: [x, y], lonlat: [lon, lat], ref }] }
// (px in the full image in downloads/maps/; ref is the modern position's source,
// an OSM element or an OGD feature). Writes nothing; prints the fit.
//   node research/fit.mjs <map>                  residuals of the affine, (with 8+
//                                                points) second-order and thin-plate
//                                                spline fits, their RMS, and
//                                                leave-one-out errors
//   node research/fit.mjs <map> px x,y [...]     pixels -> [lon, lat] (best fit)
//   node research/fit.mjs <map> ll lon,lat [...] lon/lat -> pixels
//   node research/fit.mjs all                    the summary line of every map
// Leave-one-out (each point predicted from a fit on the others) is the honest
// error between control points; the RMS on the points themselves flatters a
// second-order fit, and a thin-plate spline has none on them at all. The "best"
// fit is the one with the lowest leave-one-out RMS.
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const here = (f) => fileURLToPath(new URL(f, import.meta.url));
const lat0 = 48.25, lon0 = 16.33, kx = 111320 * Math.cos((lat0 * Math.PI) / 180), ky = 111200, S = 1000;
const terms = { 1: ([u, v]) => [1, u, v], 2: ([u, v]) => [1, u, v, u * u, u * v, v * v] };

function lsq(A, b) {
  const n = A[0].length, M = Array.from({ length: n }, () => Array(n + 1).fill(0));
  for (let r = 0; r < A.length; r++) for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += A[r][i] * A[r][j]; M[i][n] += A[r][i] * b[r]; }
  for (let i = 0; i < n; i++) {
    let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
    [M[i], M[p]] = [M[p], M[i]];
    for (let k = 0; k < n; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j <= n; j++) M[k][j] -= f * M[i][j]; }
  }
  return M.map((r, i) => r[n] / r[i]);
}
const toM = ([lon, lat]) => [((lon - lon0) * kx) / S, ((lat - lat0) * ky) / S];
const toLL = ([x, y]) => [+(lon0 + (x * S) / kx).toFixed(5), +(lat0 + (y * S) / ky).toFixed(5)];
const P = (p) => [p[0] / S, p[1] / S];
// Thin-plate spline: passes through every control point and bends least
// between them (a rubber sheet), for maps whose scale changes across the sheet.
function tps(from, to) {
  const n = from.length, U = (r2) => (r2 > 0 ? r2 * Math.log(r2) / 2 : 0);
  const A = Array.from({ length: n + 3 }, () => Array(n + 3).fill(0));
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) A[i][j] = U((from[i][0] - from[j][0]) ** 2 + (from[i][1] - from[j][1]) ** 2);
    A[i][n] = A[n][i] = 1; A[i][n + 1] = A[n + 1][i] = from[i][0]; A[i][n + 2] = A[n + 2][i] = from[i][1];
  }
  const solve = (b) => { // Gauss-Jordan on a copy
    const M = A.map((r, i) => [...r, b[i]]), m = n + 3;
    for (let i = 0; i < m; i++) {
      let p = i; for (let k = i + 1; k < m; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
      [M[i], M[p]] = [M[p], M[i]];
      for (let k = 0; k < m; k++) if (k !== i) { const f = M[k][i] / M[i][i]; for (let j = i; j <= m; j++) M[k][j] -= f * M[i][j]; }
    }
    return M.map((r, i) => r[m] / r[i]);
  };
  const cx = solve([...to.map((t) => t[0]), 0, 0, 0]), cy = solve([...to.map((t) => t[1]), 0, 0, 0]);
  return ([u, v]) => {
    let x = cx[n] + cx[n + 1] * u + cx[n + 2] * v, y = cy[n] + cy[n + 1] * u + cy[n + 2] * v;
    for (let i = 0; i < n; i++) { const k = U((u - from[i][0]) ** 2 + (v - from[i][1]) ** 2); x += cx[i] * k; y += cy[i] * k; }
    return [x, y];
  };
}
function make(from, to, order) {
  if (order === 'tps') return tps(from, to);
  const f = terms[order], A = from.map(f), cx = lsq(A, to.map((t) => t[0])), cy = lsq(A, to.map((t) => t[1]));
  return (q) => { const t = f(q); return [t.reduce((s, x, i) => s + x * cx[i], 0), t.reduce((s, x, i) => s + x * cy[i], 0)]; };
}
const rms = (a) => Math.sqrt(a.reduce((s, v) => s + v * v, 0) / a.length);

export function load(name) {
  const m = JSON.parse(readFileSync(here(`fits/${name}.json`), 'utf8'));
  const pts = m.control.filter((c) => !c.skip);
  const px = pts.map((c) => P(c.px)), ll = pts.map((c) => toM(c.lonlat));
  const res = {};
  for (const order of [1, 2, 'tps']) {
    if (order === 2 && pts.length < 8) continue;
    const fwd = make(px, ll, order);
    const resid = pts.map((c, i) => { const [x, y] = fwd(px[i]); return [(x - ll[i][0]) * S, (y - ll[i][1]) * S]; });
    const loo = pts.map((c, i) => {
      const keep = pts.map((_, k) => k).filter((k) => k !== i), f = make(keep.map((k) => px[k]), keep.map((k) => ll[k]), order);
      const [x, y] = f(px[i]); return Math.hypot((x - ll[i][0]) * S, (y - ll[i][1]) * S);
    });
    res[order] = { fwd, inv: make(ll, px, order), resid, loo, rms: rms(resid.map(([a, b]) => Math.hypot(a, b))), looRms: rms(loo) };
  }
  const best = Object.keys(res).reduce((a, b) => (res[b].looRms < res[a].looRms ? b : a), '1');
  return {
    meta: m, pts, res, best,
    pxToLonLat: (p) => toLL(res[best].fwd(P(p))),
    lonLatToPx: (q) => res[best].inv(toM(q)).map((v) => Math.round(v * S)),
  };
}

function report(name) {
  const f = load(name);
  console.log(`${name}: ${f.meta.image} (${f.pts.length} control points)`);
  if (f.meta.note) console.log(`  ${f.meta.note}`);
  for (const order of Object.keys(f.res)) {
    const r = f.res[order];
    console.log(`\n  order ${order} (${{ 1: 'affine', 2: 'second-order polynomial', tps: 'thin-plate spline, exact at the points' }[order]}): RMS ${Math.round(r.rms)} m, leave-one-out RMS ${Math.round(r.looRms)} m`);
    console.log('    point                                         east  north   loo');
    f.pts.forEach((c, i) => console.log(`    ${c.name.slice(0, 44).padEnd(44)} ${String(Math.round(r.resid[i][0])).padStart(5)} ${String(Math.round(r.resid[i][1])).padStart(6)} ${String(Math.round(r.loo[i])).padStart(5)}`));
  }
  console.log(`\n  best (lower leave-one-out RMS): order ${f.best}`);
}
function summary(name) {
  const f = load(name), r1 = f.res[1], r2 = f.res[2], rt = f.res.tps;
  console.log(`${name.padEnd(24)} n=${String(f.pts.length).padStart(2)}  affine RMS ${String(Math.round(r1.rms)).padStart(4)} m (loo ${String(Math.round(r1.looRms)).padStart(4)})` +
    (r2 ? `  order 2 RMS ${String(Math.round(r2.rms)).padStart(4)} m (loo ${String(Math.round(r2.looRms)).padStart(4)})` : '') +
    `  tps loo ${String(Math.round(rt.looRms)).padStart(4)} m  best ${f.best}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [name, mode, ...xs] = process.argv.slice(2);
  if (!name) console.error('usage: node research/fit.mjs <map>|all [px x,y ... | ll lon,lat ...]');
  else if (name === 'all') for (const f of readdirSync(here('fits')).filter((f) => f.endsWith('.json')).sort()) summary(f.replace(/\.json$/, ''));
  else if (!mode) report(name);
  else {
    const f = load(name), pts = xs.map((s) => s.split(',').map(Number));
    console.log(JSON.stringify(pts.map(mode === 'px' ? f.pxToLonLat : f.lonLatToPx)));
  }
}
