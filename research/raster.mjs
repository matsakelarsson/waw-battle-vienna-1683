// A grid of cells over a lon/lat window, for outlines no dataset holds whole:
// the Franziszeischer Kataster's thousands of parcels dissolved into areas of one
// kind (vineyards, woods, fields...). Mark polygons on it, find the connected
// cells, and trace a set of cells back into a ring. Adapted from the Gettysburg
// research (waw-battle-gettysburg-1863/research/raster.mjs). Used by kataster.mjs.
import { kx, ky } from './dem.mjs';

export class Grid {
  /** A window w..e, s..n (degrees) in cells of `d` metres. */
  constructor({ w, e, s, n }, d) {
    Object.assign(this, { w, s, d });
    this.nx = Math.ceil(((e - w) * kx) / d); this.ny = Math.ceil(((n - s) * ky) / d);
    this.v = new Uint8Array(this.nx * this.ny);
  }
  x(lon) { return ((lon - this.w) * kx) / this.d; }
  y(lat) { return ((lat - this.s) * ky) / this.d; }
  /** The lon/lat of cell corner (i, j). */
  corner(i, j) { return [this.w + (i * this.d) / kx, this.s + (j * this.d) / ky]; }
  set(i, j, v = 1) { if (i >= 0 && j >= 0 && i < this.nx && j < this.ny) this.v[j * this.nx + i] = v; }
  get(i, j) { return i >= 0 && j >= 0 && i < this.nx && j < this.ny ? this.v[j * this.nx + i] : 0; }
  /** Marks every cell within `r` metres of the polyline. */
  line(pts, r, v = 1) {
    const rc = r / this.d, R = Math.ceil(rc);
    for (let k = 1; k < pts.length; k++) {
      const ax = this.x(pts[k - 1][0]), ay = this.y(pts[k - 1][1]), bx = this.x(pts[k][0]), by = this.y(pts[k][1]);
      const n = Math.ceil(Math.hypot(bx - ax, by - ay) * 2) + 1;
      for (let t = 0; t <= n; t++) {
        const cx = ax + ((bx - ax) * t) / n, cy = ay + ((by - ay) * t) / n;
        for (let j = Math.floor(cy - R); j <= Math.ceil(cy + R); j++) for (let i = Math.floor(cx - R); i <= Math.ceil(cx + R); i++)
          if (Math.hypot(i + 0.5 - cx, j + 0.5 - cy) <= Math.max(rc, 0.75)) this.set(i, j, v);
      }
    }
  }
  /** Marks every cell whose centre is inside the ring. */
  polygon(ring, v = 1) {
    const xs = ring.map((p) => this.x(p[0])), ys = ring.map((p) => this.y(p[1]));
    for (let j = Math.max(0, Math.floor(Math.min(...ys))); j <= Math.min(this.ny - 1, Math.ceil(Math.max(...ys))); j++) {
      const yc = j + 0.5, cuts = [];
      for (let a = 0, b = xs.length - 1; a < xs.length; b = a++) if ((ys[a] > yc) !== (ys[b] > yc)) cuts.push(xs[a] + ((yc - ys[a]) * (xs[b] - xs[a])) / (ys[b] - ys[a]));
      cuts.sort((p, q) => p - q);
      for (let c = 0; c + 1 < cuts.length; c += 2) for (let i = Math.max(0, Math.ceil(cuts[c] - 0.5)); i <= Math.min(this.nx - 1, Math.floor(cuts[c + 1] - 0.5)); i++) this.set(i, j, v);
    }
  }
  /** Labels the 4-connected runs of cells holding `v`: { label, parts: [{ id, cells, edge }] }. */
  components(v = 0) {
    const { nx, ny } = this, label = new Int32Array(nx * ny), parts = [];
    for (let s = 0; s < nx * ny; s++) {
      if (this.v[s] !== v || label[s]) continue;
      const id = parts.length + 1, stack = [s]; let cells = 0, edge = false; label[s] = id;
      while (stack.length) {
        const c = stack.pop(), i = c % nx, j = (c / nx) | 0; cells++;
        if (i === 0 || j === 0 || i === nx - 1 || j === ny - 1) edge = true;
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const I = i + di, J = j + dj, k = J * nx + I;
          if (I >= 0 && J >= 0 && I < nx && J < ny && this.v[k] === v && !label[k]) { label[k] = id; stack.push(k); }
        }
      }
      parts.push({ id, cells, edge, ha: (cells * this.d * this.d) / 1e4 });
    }
    return { label, parts };
  }
  /** The component's outer ring in lon/lat, along the cell edges. */
  outline(label, id) {
    const { nx, ny } = this, inC = (i, j) => i >= 0 && j >= 0 && i < nx && j < ny && label[j * nx + i] === id;
    const next = new Map(), key = (i, j) => j * (nx + 1) + i;
    // Each cell edge with the outside on its right, so that the loops run anticlockwise.
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      if (!inC(i, j)) continue;
      if (!inC(i, j - 1)) next.set(key(i, j), [i + 1, j]);
      if (!inC(i + 1, j)) next.set(key(i + 1, j), [i + 1, j + 1]);
      if (!inC(i, j + 1)) next.set(key(i + 1, j + 1), [i, j + 1]);
      if (!inC(i - 1, j)) next.set(key(i, j + 1), [i, j]);
    }
    let best = null, bestA = 0;
    const seen = new Set();
    for (const start of next.keys()) {
      if (seen.has(start)) continue;
      const loop = []; let k = start, guard = 0;
      while (!seen.has(k) && guard++ < 1e7) {
        seen.add(k); const i = k % (nx + 1), j = Math.floor(k / (nx + 1)); loop.push([i, j]);
        const n = next.get(k); if (!n) break; k = key(n[0], n[1]);
      }
      let a = 0; for (let p = 0; p < loop.length; p++) { const [x0, y0] = loop[p], [x1, y1] = loop[(p + 1) % loop.length]; a += x0 * y1 - x1 * y0; }
      if (a > bestA) { bestA = a; best = loop; }
    }
    return best ? best.map(([i, j]) => this.corner(i, j)) : null;
  }
}
