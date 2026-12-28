/** Übergänge zwischen 2D-Welt und 3D-Kampf: Pixelblenden, die exakt den Bildschirm decken, während im Hintergrund geladen wird. */
import { h, ui } from '../ui/dom';
import { settings } from '../systems/state';
export type Wipe = 'wild' | 'trainer' | 'boss' | 'arena' | 'zurueck';
const ORDER: Record<Wipe, (x: number, y: number, W: number, H: number) => number> = {
  wild: (x, y, W, H) => { const a = Math.atan2(y - H / 2, x - W / 2) / 6.283 + 0.5, r = Math.hypot(x - W / 2, y - H / 2) / Math.hypot(W / 2, H / 2); return (a * 0.55 + (1 - r) * 0.45 + 1) % 1; }, trainer: (x, y, W, H) => (y & 2 ? x / W : 1 - x / W) * 0.75 + (y / H) * 0.25, boss: (x, y, W, H) => Math.min(1, Math.abs(((x * 7 + y * 13) % 11) / 11 - 0.5) + Math.hypot(x - W / 2, y - H / 2) / W), arena: (x, y, W, H) => (Math.abs(x - W / 2) / W + Math.abs(y - H / 2) / H), zurueck: (x, y, W, H) => 1 - Math.hypot(x - W / 2, y - H / 2) / Math.hypot(W / 2, H / 2) };
export class Transition {
  private cv = h('canvas', { cls: 'blende', 'aria-hidden': 'true' }) as HTMLCanvasElement; private el = h('div', { cls: 'uebergang' }, this.cv); private note = h('div', { cls: 'ladehinweis' }, 'Kampfplatz wird aufgebaut …'); private dead = false;
  constructor(private kind: Wipe, private color = '#241b3a') {}
  private run(d: number, inv: boolean): Promise<void> {
    const c = this.cv, B = 16, W = Math.ceil(innerWidth / B), H = Math.ceil(innerHeight / B), x = c.getContext('2d')!; c.width = W; c.height = H; const f = ORDER[this.kind], ord = new Float32Array(W * H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) ord[j * W + i] = f(i, j, W, H); let lo = 9, hi = -9; for (const v of ord) { lo = Math.min(lo, v); hi = Math.max(hi, v); } if (settings.reduceMotion || !settings.battleAnim) d = Math.min(d, 160);
    return new Promise(ok => { const t0 = performance.now(); let fin = false; const done = () => { if (fin) return; fin = true; x.clearRect(0, 0, W, H); if (!inv) { x.fillStyle = this.color; x.fillRect(0, 0, W, H); } ok(); }, st = () => { if (this.dead) return done(); const k = Math.min(1, (performance.now() - t0) / d), e = k * 1.25; x.clearRect(0, 0, W, H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const q = (ord[j * W + i] - lo) / (hi - lo || 1), v = (e - q) / 0.25; if (inv ? v >= 1 : v <= 0) continue; const a = inv ? 1 - Math.max(0, v) : Math.min(1, v); x.fillStyle = a >= 1 ? this.color : v < 0.35 && !inv ? '#fff6d8' : this.color; x.globalAlpha = a > 0.5 ? 1 : a * 2; x.fillRect(i, j, 1, 1); } x.globalAlpha = 1; if (k < 1) requestAnimationFrame(st); else done(); }; st(); setTimeout(done, d + 400); });
  }
  async cover(d = 460) { ui().append(this.el); await this.run(d, false); setTimeout(() => { if (!this.dead && this.el.isConnected && !this.open) this.el.append(this.note); }, 450); }
  private open = false;
  async reveal(d = 420) { this.open = true; this.note.remove(); await this.run(d, true); this.dead = true; this.el.remove(); }
}
