/** Deterministischer Zufall: gleiche Saat ⇒ gleiche Welt, gleiche Kämpfe, gleiche Wesen. */
export class Rng {
  constructor(public s: number) { this.s = s >>> 0 || 1; }
  next(): number {
    let t = (this.s = (this.s + 0x6d2b79f5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  /** Ganzzahl von a bis b (inklusive) */
  int(a: number, b: number) { return a + Math.floor(this.next() * (b - a + 1)); }
  chance(p: number) { return this.next() < p; }
  pick<T>(a: readonly T[]): T { return a[Math.floor(this.next() * a.length)]; }
  shuffle<T>(a: T[]): T[] {
    for (let i = a.length - 1; i > 0; i--) { const j = this.int(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  weighted<T>(a: readonly T[], w: (t: T) => number): T {
    const sum = a.reduce((s, t) => s + w(t), 0);
    let r = this.next() * sum;
    for (const t of a) { r -= w(t); if (r <= 0) return t; }
    return a[a.length - 1];
  }
}
export function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995); h ^= h >>> 15;
  return h >>> 0;
}
export const rngOf = (key: string) => new Rng(hash(key));
/** Globaler, nicht reproduzierter Zufall (z. B. Begegnungen). In Tests austauschbar. */
export const live = new Rng((Date.now() ^ (Math.random() * 1e9)) >>> 0);
