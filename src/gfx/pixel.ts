/** Kleiner Software-Rasterer: Formen mit Normalen → 5 Tonstufen je Farbe → Pixelkunst mit Kontur. */
export type RGB = [number, number, number];
export const hex = (h: string): RGB => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
export function toHsl([r, g, b]: RGB): [number, number, number] { r /= 255; g /= 255; b /= 255; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn; if (!d) return [0, 0, l]; const s = d / (1 - Math.abs(2 * l - 1)), h = mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return [h * 60, s, l]; }
export function fromHsl(h: number, s: number, l: number): RGB { h = ((h % 360) + 360) % 360; s = Math.max(0, Math.min(1, s)); l = Math.max(0, Math.min(1, l)); const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2, [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]; return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)]; }
const toward = (h: number, t: number, a: number) => { let d = ((t - h + 540) % 360) - 180; return h + Math.max(-a, Math.min(a, d)); };
/** Farbrampe dunkel → hell; Schatten wandern ins Blaue, Lichter ins Warme. Index 0 = Kontur */
export function ramp(c: string | RGB, hue = 0): RGB[] { const [h0, s, l] = toHsl(typeof c === 'string' ? hex(c) : c), h = h0 + hue; return [fromHsl(toward(h, 255, 24), Math.min(0.7, s * 0.85 + 0.08), l * 0.26 + 0.02), fromHsl(toward(h, 255, 18), s * 0.95, l * 0.55), fromHsl(toward(h, 250, 8), s, l * 0.78), fromHsl(h, s, l), fromHsl(toward(h, 52, 10), Math.min(1, s * 1.02), Math.min(0.94, l + (1 - l) * 0.28)), fromHsl(toward(h, 52, 18), s * 0.9, Math.min(0.98, l + (1 - l) * 0.6))]; }
export class Pix {
  tone: Uint8Array; col: Uint8Array; part: Uint8Array; n = 0; ramps: RGB[][] = []; s: number; ox = 0; oy = 0;
  constructor(public w: number, public h: number, scale = 1) { this.tone = new Uint8Array(w * h); this.col = new Uint8Array(w * h).fill(255); this.part = new Uint8Array(w * h); this.s = scale; }
  add(c: string | RGB, hue = 0) { this.ramps.push(ramp(c, hue)); return this.ramps.length - 1; }
  put(x: number, y: number, c: number, t: number, p = this.n) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; this.col[i] = c; this.tone[i] = t; this.part[i] = p; }
  private lit(nx: number, ny: number, bias = 0) { const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), l = -nx * 0.42 - ny * 0.66 + nz * 0.55 + bias; return l > 0.9 ? 5 : l > 0.52 ? 4 : l > 0.08 ? 3 : l > -0.3 ? 2 : 1; }
  /** Ellipse mit Kugelschattierung */
  ell(cx: number, cy: number, rx: number, ry: number, c: number, o: { rot?: number; bias?: number; clip?: number; flat?: number } = {}) {
    this.n = (this.n + 1) & 255 || 1; const s = this.s; cx = (cx + this.ox) * s; cy = (cy + this.oy) * s; rx *= s; ry *= s; const R = Math.max(rx, ry) + 1, co = Math.cos(-(o.rot ?? 0)), si = Math.sin(-(o.rot ?? 0));
    for (let y = Math.floor(cy - R); y <= cy + R; y++) for (let x = Math.floor(cx - R); x <= cx + R; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * co - dy * si) / rx, v = (dx * si + dy * co) / ry; if (u * u + v * v > 1) continue; if (o.clip !== undefined && (x < 0 || y < 0 || x >= this.w || y >= this.h || this.col[y * this.w + x] !== o.clip)) continue; const nx = u * co + v * si, ny = -u * si + v * co; this.put(x, y, c, o.flat ?? this.lit(nx, ny, o.bias)); }
  }
  /** Verjüngte Kapsel für Gliedmaßen, Hälse und Schweife */
  cap(x1: number, y1: number, r1: number, x2: number, y2: number, r2: number, c: number, o: { bias?: number; join?: boolean } = {}) {
    if (!o.join) this.n = (this.n + 1) & 255 || 1; const s = this.s; x1 = (x1 + this.ox) * s; x2 = (x2 + this.ox) * s; y1 = (y1 + this.oy) * s; y2 = (y2 + this.oy) * s; r1 = Math.max(0.6, r1 * s); r2 = Math.max(0.5, r2 * s); const R = Math.max(r1, r2) + 1, dx = x2 - x1, dy = y2 - y1, L = dx * dx + dy * dy || 1;
    for (let y = Math.floor(Math.min(y1, y2) - R); y <= Math.max(y1, y2) + R; y++) for (let x = Math.floor(Math.min(x1, x2) - R); x <= Math.max(x1, x2) + R; x++) { const px = x + 0.5, py = y + 0.5, t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / L)), qx = px - x1 - dx * t, qy = py - y1 - dy * t, r = r1 + (r2 - r1) * t; if (qx * qx + qy * qy <= r * r) this.put(x, y, c, this.lit(qx / r, qy / r, o.bias)); }
  }
  /** Kurve aus Kapseln */
  curve(p: [number, number, number][], c: number, o: { bias?: number } = {}) { this.n = (this.n + 1) & 255 || 1; for (let i = 0; i < p.length - 1; i++) { const a = p[i], b = p[i + 1]; for (let k = 0; k < 4; k++) { const t = k / 4, u = (k + 1) / 4; this.cap(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u, c, { ...o, join: true }); } } }
  /** Vieleck mit Verlauf von Licht (oben links) zu Schatten */
  poly(pts: [number, number][], c: number, o: { tone?: number; from?: number; to?: number } = {}) {
    this.n = (this.n + 1) & 255 || 1; const s = this.s, P = pts.map(([x, y]) => [(x + this.ox) * s, (y + this.oy) * s]), y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1])), x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0]));
    for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) { const px = x + 0.5, py = y + 0.5; let ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if (P[i][1] > py !== P[j][1] > py && px < ((P[j][0] - P[i][0]) * (py - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) ins = !ins; if (!ins) continue; const t = ((px - x0) / (x1 - x0 || 1)) * 0.45 + ((py - y0) / (y1 - y0 || 1)) * 0.55, a = o.from ?? 4, b = o.to ?? 2; this.put(x, y, c, o.tone ?? Math.round(a + (b - a) * t)); }
  }
  /** Färbt vorhandene Pixel einer Farbe um (Streifen, Flecken) und behält die Schattierung */
  tint(f: (x: number, y: number) => boolean, from: number, to: number) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const i = y * this.w + x; if (this.col[i] === from && f(x / this.s - this.ox, y / this.s - this.oy)) this.col[i] = to; } }
  /** Teile gleicher Farbe zusammenfassen, damit im Gesicht keine Innenkonturen entstehen */
  unify(c: number) { this.n = (this.n + 1) & 255 || 1; for (let i = 0; i < this.col.length; i++) if (this.col[i] === c) this.part[i] = this.n; }
  px(x: number, y: number, c: number, t: number) { this.put((x + this.ox) * this.s, (y + this.oy) * this.s, c, t); }
  /** Block in Pixeln des Zielbilds */
  blk(x: number, y: number, w: number, h: number, c: number, t: number) { const X = Math.round((x + this.ox) * this.s), Y = Math.round((y + this.oy) * this.s); for (let j = 0; j < Math.max(1, Math.round(h * this.s)); j++) for (let i = 0; i < Math.max(1, Math.round(w * this.s)); i++) this.put(X + i, Y + j, c, t); }
  render(o: { flip?: boolean; outline?: boolean } = {}): ImageData {
    const { w, h } = this, im = new ImageData(w, h), d = im.data, out = new Int16Array(w * h).fill(-1);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (this.col[i] !== 255) { let t = this.tone[i]; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (this.col[j] !== 255 && this.part[j] !== this.part[i] && this.part[j] > this.part[i] && t > 1 && this.col[j] < 200) { t = Math.max(1, t - (this.col[j] === this.col[i] ? 2 : 1)); break; } } out[i] = this.col[i] * 8 + t; } else if (o.outline !== false) for (const [a, b] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const j = Y * w + X; if (this.col[j] !== 255) { out[i] = this.col[j] * 8; break; } } }
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = out[y * w + x]; if (v < 0) continue; const c = this.ramps[v >> 3][v & 7], k = (y * w + (o.flip ? w - 1 - x : x)) * 4; d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = 255; } return im;
  }
}
export function canvas(w: number, h: number): HTMLCanvasElement { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
export function toCanvas(im: ImageData) { const c = canvas(im.width, im.height); c.getContext('2d')!.putImageData(im, 0, 0); return c; }
