// Checks battle.yaml for what the build cannot: enemy units close but neither
// engaged, friendly blocks lying over each other, moves between track points
// faster than a horse trots, and events far from the person they happen to.
// Prints each; none under a heading is clean.
//   node research/check.mjs
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { kx as KX, ky as KY } from './dem.mjs';
const b = parse(readFileSync(new URL('../battle.yaml', import.meta.url), 'utf8'));
const m = (t) => { const s = String(t); return +s.slice(11, 13) * 60 + +s.slice(14, 16); };
const hm = (t) => `${String(t / 60 | 0).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;
const enemies = (a, c) => (a === 'ot') !== (c === 'ot');
const DEF = { infantry: [100, 10], cavalry: [100, 15], dragoons: [100, 15], artillery: [60, 30] };
/** Where a unit is at minute t: centre, facing, frontage and depth (each between its points), state. */
const pos = (u, t) => {
  const tr = u.track; if (t < m(tr[0].t)) return null; let i = 0; while (i < tr.length - 1 && m(tr[i + 1].t) <= t) i++;
  const a = tr[i], c = tr[i + 1], d = DEF[u.type] || [100, 15];
  const fr = (p) => p.frontage_m ?? d[0], dp = (p) => p.depth_m ?? d[1];
  if (!c) return { x: a.at[0], y: a.at[1], f: a.facing, w: fr(a), h: dp(a), s: a.state };
  const k = (t - m(a.t)) / (m(c.t) - m(a.t)), turn = ((c.facing - a.facing + 540) % 360) - 180;
  return { x: a.at[0] + (c.at[0] - a.at[0]) * k, y: a.at[1] + (c.at[1] - a.at[1]) * k, f: a.facing + turn * k, w: fr(a) + (fr(c) - fr(a)) * k, h: dp(a) + (dp(c) - dp(a)) * k, s: a.state };
};
/** The block's corners in metres. */
const corners = (p) => { const r = (p.f * Math.PI) / 180, fx = Math.sin(r), fy = Math.cos(r), sx = fy, sy = -fx, cx = p.x * KX, cy = p.y * KY;
  return [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([a, c]) => [cx + (sx * a * p.w) / 2 + (fx * c * p.h) / 2, cy + (sy * a * p.w) / 2 + (fy * c * p.h) / 2]); };
/** Whether two blocks overlap by more than `slack` metres (separating axes). */
const overlap = (p, q, slack = 5) => {
  const A = corners(p), B = corners(q);
  for (const P of [A, B]) for (let i = 0; i < 2; i++) {
    const [x0, y0] = P[i], [x1, y1] = P[i + 1], ax = y0 - y1, ay = x1 - x0, L = Math.hypot(ax, ay);
    const pa = A.map(([x, y]) => (x * ax + y * ay) / L), pb = B.map(([x, y]) => (x * ax + y * ay) / L);
    if (Math.max(...pa) < Math.min(...pb) + slack || Math.max(...pb) < Math.min(...pa) + slack) return false;
  }
  return true;
};
const close = new Map(), over = new Map();
for (let t = m(b.start); t <= m(b.end); t += 2) for (let i = 0; i < b.units.length; i++) for (let j = i + 1; j < b.units.length; j++) {
  const u = b.units[i], v = b.units[j];
  const p = pos(u, t), q = pos(v, t); if (!p || !q || p.s === 'gone' || q.s === 'gone') continue;
  if (enemies(u.side, v.side)) {
    if (u.type === 'artillery' && v.type === 'artillery') continue;
    if ([p.s, q.s].some((s) => s === 'engaged' || s === 'routed' || s === 'destroyed')) continue;
    const d = Math.hypot((p.x - q.x) * KX, (p.y - q.y) * KY);
    if (d < 120) { const k = `${u.id} × ${v.id}`; const c = close.get(k); if (!c || d < c.d) close.set(k, { d: Math.round(d), t: hm(t), s: `${p.s}/${q.s}` }); }
  } else if (overlap(p, q)) { const k = `${u.id} × ${v.id}`; const o = over.get(k); if (!o) over.set(k, { from: hm(t), to: hm(t), min: 2 }); else { o.to = hm(t); o.min += 2; } }
}
console.log('enemy units within 120 m, neither engaged:'); for (const [k, v] of close) console.log(' ', k, v);
// Passing through each other on the march for a few minutes is allowed: friendly lines did let each other through.
console.log('friendly blocks over each other for more than 10 minutes:'); for (const [k, v] of over) if (v.min > 10) console.log(' ', k, v);
console.log('fast moves between track points (m/min > 250):');
for (const u of b.units) for (let i = 1; i < u.track.length; i++) { const a = u.track[i - 1], c = u.track[i]; const d = Math.hypot((c.at[0] - a.at[0]) * KX, (c.at[1] - a.at[1]) * KY), dt = m(c.t) - m(a.t); if (d / Math.max(dt, 0.5) > 250) console.log(' ', u.id, hm(m(a.t)), '→', hm(m(c.t)), Math.round(d), 'm', dt, 'min'); }
console.log('events more than 120 m from their person:');
const unitAt = (id, t) => pos(b.units.find((u) => u.id === id), t);
const personAt = (p, t) => { const tr = p.track; let i = 0; while (i < tr.length - 1 && m(tr[i + 1].t) <= t) i++;
  const P = (k, tt) => k.with ? unitAt(k.with, tt) : { x: k.at[0], y: k.at[1] };
  const a = tr[i], c = tr[i + 1]; if (t < m(a.t)) return null; if (!c || a.with && c.with) return P(a, t);
  const pa = P(a, Math.max(t, m(a.t))), pc = P(c, m(c.t)); const f = (t - m(a.t)) / (m(c.t) - m(a.t)); return { x: pa.x + (pc.x - pa.x) * f, y: pa.y + (pc.y - pa.y) * f }; };
for (const p of b.people) for (const e of p.events || []) { if (!e.at) continue; const q = personAt(p, m(e.t)); if (!q) { console.log(' ', p.id, hm(m(e.t)), 'not yet on the field'); continue; }
  const d = Math.hypot((q.x - e.at[0]) * KX, (q.y - e.at[1]) * KY); if (d > 120) console.log(' ', p.id, hm(m(e.t)), e.kind, Math.round(d), 'm'); }
console.log('units standing in the Danube (any corner, every 2 minutes):');
const inRing = (pt, r) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const [xi, yi] = r[i], [xj, yj] = r[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c; } return c; };
const river = b.terrain.features.filter((f) => f.kind === 'water').flatMap((f) => [f.polygons]);
const wet = (pt) => river.some((rings) => rings.reduce((n, r) => n + (inRing(pt, r) ? 1 : 0), 0) % 2 === 1);
for (const u of b.units) { const hits = []; for (let t = m(b.start); t <= m(b.end); t += 2) { const p = pos(u, t); if (!p || p.s === 'gone') continue; if (corners(p).some(([x, y]) => wet([x / KX, y / KY]))) hits.push(t); }
  if (hits.length) console.log(' ', u.id, hm(hits[0]), '–', hm(hits.at(-1)), hits.length * 2, 'min'); }
console.log('units formed at a point yet elsewhere at the next (over 150 m):');
for (const u of b.units) for (let i = 1; i < u.track.length; i++) { const a = u.track[i - 1], c = u.track[i]; if (a.state !== 'formed') continue; const d = Math.hypot((c.at[0] - a.at[0]) * KX, (c.at[1] - a.at[1]) * KY), dt = m(c.t) - m(a.t); if (d > 150) console.log(' ', u.id, hm(m(a.t)), a.state, '→', hm(m(c.t)), Math.round(d), 'm'); }
