/** Gemeinsamer Entwurf einer Kreatur: 2D-Sprite und 3D-Kampfmodell lesen dieselben Merkmale, damit beide dasselbe Wesen zeigen. */
import { speciesOf, typesOf, formOf } from '../data/species';
import { ARCHE, Plan } from '../data/archetypes';
import { T } from '../data/types';
import { Rng, hash } from '../core/rng';
import { EIGEN, Eigen } from './einzel';
import { hex, toHsl, fromHsl, RGB } from './pixel';
/** Je Typ drei Farbklänge: Haupt, Bauch, Akzent */
export const PAL: Record<T, [string, string, string][]> = {
  neutral: [['#b98d62', '#f0dfc0', '#7c4f38'], ['#a9a29a', '#ece6dc', '#6d5a78'], ['#d8b48a', '#fff2dc', '#b0563e']], glut: [['#e2602c', '#f8d890', '#f5b52c'], ['#c93a34', '#f5c08a', '#ffd23e'], ['#8a3a34', '#e89060', '#ff7a2a']], flut: [['#3a86cf', '#d5ecf5', '#f09a4a'], ['#2fa3b5', '#e5f5e2', '#29557f'], ['#4a62c4', '#c5dcf7', '#7de0dc']], flora: [['#5ea84a', '#e6eeb0', '#e8718c'], ['#3f8a5c', '#d5e8a5', '#f2c545'], ['#93b040', '#f5f0c0', '#8a5a34']], blitz: [['#efc12f', '#fff3c0', '#3c4c7a'], ['#e8a02c', '#fbeab0', '#4aa8d8'], ['#6e78c8', '#e8e8f8', '#ffd93c']], frost: [['#8ccfe6', '#f3fbff', '#5876c4'], ['#a9b8ea', '#ffffff', '#4bb3c2'], ['#5fa7c9', '#e2f4fa', '#e8f0ff']], kraft: [['#b8543c', '#eec8a0', '#3e3a4c'], ['#8f6b52', '#e8c9a0', '#c9372c'], ['#d08a4c', '#f8e0b8', '#7a2f3a']], gift: [['#8e53b0', '#e5c2e8', '#94c93d'], ['#6a4a9a', '#c9b0e0', '#e85aa0'], ['#5f8a4a', '#d5e07a', '#a045b5']], erde: [['#b07a42', '#ecd3a0', '#6a4632'], ['#c99a58', '#f5e4b8', '#8a4a34'], ['#8a5c40', '#d8b088', '#dba53c']], wind: [['#8fb2e2', '#ffffff', '#4f6bb0'], ['#e8e6f0', '#ffffff', '#d8644a'], ['#6f94b8', '#e8eef0', '#f0c050']], psyche: [['#df6f9f', '#fbdce8', '#6f5ac0'], ['#b77ad6', '#f3e0fa', '#f5c84c'], ['#6fb0c8', '#e5f0f8', '#e0609a']], chitin: [['#8a9c32', '#e5e0a0', '#c44a34'], ['#3f7a6a', '#b8d8a8', '#e0a030'], ['#a8562f', '#e8c078', '#4a5a34']], fels: [['#9a8768', '#d5c8a8', '#5f7a84'], ['#7d7a80', '#c8c4c0', '#c98a4a'], ['#a8705a', '#dcc0a4', '#5a5460']], spuk: [['#6a5aa0', '#c5b8e8', '#e8609a'], ['#4e4a72', '#a8a4d0', '#7de0c0'], ['#8a86b0', '#e5e0f5', '#c04a6a']], drache: [['#4a57c4', '#e8c88a', '#d9482f'], ['#2f8a7c', '#f0dca0', '#c84a34'], ['#8a3a5c', '#e8c0a0', '#e8a83a']], schatten: [['#4a4458', '#9a8ea8', '#d8404a'], ['#3a4a5e', '#8aa0b0', '#e8b83a'], ['#5c3f4e', '#b08a90', '#9a6ae0']], metall: [['#8d9fae', '#dfe7ec', '#c94f3a'], ['#6a7f94', '#c8d4dc', '#4ac0d0'], ['#a8967a', '#e8dcc0', '#5a6a8a']], licht: [['#f3cf7c', '#fffbe8', '#e8799a'], ['#f0b0c0', '#fff5f5', '#7a9ae0'], ['#e8e0d0', '#ffffff', '#e0a830']],
};
/** Persönliche Merkmale einer Familie, zusätzlich zum Bauplan */
export const EXTRAS = ['stirnmal', 'wangen', 'brauen', 'bart', 'kamm', 'schulter', 'plumen'] as const;
export type Extra = (typeof EXTRAS)[number];
export interface Prop { head: number; body: number; leg: number; ear: number; tail: number; slim: number }
export type Surface = 'fell' | 'schuppen' | 'feder' | 'stein' | 'metall' | 'chitin' | 'blatt' | 'schleim' | 'geist' | 'haut' | 'kristall';
export interface Design { /** Einzelentwurf für Starter und Legenden */ eigen?: Eigen;
  id: number; arche: string; plan: Plan; L: Record<string, number>; st: number; stage: number; types: T[]; leg: boolean; kind: string; shiny: boolean;
  base: { M: string; B: string; A: string; X: string }; hue: { M: number; B: number; A: number; X: number };
  prop: Prop; extras: Extra[]; shape: number; pat: number; patF: number; patG: number; mood: number; r: Rng; seed: number; surface: Surface; height: number; weight: number;
}
export interface DesignOpt { shiny?: boolean; form?: string; female?: boolean }
const SURF: Partial<Record<string, Surface>> = { echse: 'schuppen', drache: 'schuppen', schlange: 'schuppen', seedrache: 'schuppen', fisch: 'schuppen', hai: 'haut', rochen: 'haut', golem: 'stein', kristall: 'kristall', zahnrad: 'metall', ruestung: 'metall', kaefer: 'chitin', spinne: 'fell', biene: 'fell', falter: 'fell', krabbe: 'chitin', schildkroete: 'schuppen', schleim: 'schleim', qualle: 'schleim', pilz: 'haut', blume: 'blatt', baum: 'blatt', geist: 'geist', laterne: 'metall', spatz: 'feder', eule: 'feder', adler: 'feder', kranich: 'feder', pinguin: 'feder', nashorn: 'haut', mammut: 'fell', kobold: 'haut', kaempfer: 'haut' };
const shade = (c: string, t: number) => '#' + [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16); return Math.round(t < 0 ? v * (1 + t) : v + (255 - v) * t).toString(16).padStart(2, '0'); }).join('');
/** Behutsame Abwandlungen, die zum Tier passen: Ohren und Schweife wechseln nur innerhalb verwandter Formen. */
const EAR: Record<number, number[]> = { 1: [1, 1, 2], 2: [2, 2, 1, 3], 3: [3, 3, 2], 4: [4, 4, 1] }, TAIL: Record<number, number[]> = { 1: [1, 1, 2, 4], 2: [2, 2, 3], 3: [3, 3, 2], 4: [4, 4, 1] };
export function design(id: number, o: DesignOpt = {}): Design {
  const s = speciesOf(id), ar = ARCHE[s.arche], types = typesOf(id, o.form), f = formOf(id, o.form), r = new Rng(s.seed), leg = s.rarity >= 4, fr = new Rng(hash('bau' + s.fam)), kind = f?.kind ?? '';
  let [m, b, a] = PAL[types[0]][Math.floor(r.next() * 3)]; const pure = kind === 'kristall' || kind === 'geheim', hue = pure ? (r.next() * 0) : (r.next() - 0.5) * 26 + (o.shiny ? 140 + new Rng(s.seed ^ 77).next() * 80 : 0) + (kind === 'alternativ' ? 55 : 0), t2 = types[1] ?? types[0], x = types[1] ? PAL[t2][s.fam % 3][0] : a; let hueE = hue;
  if (kind === 'titan') { m = shade(m, -0.12); a = '#f0502a'; } if (kind === 'kristall') { const P = PAL[types[0]][0]; m = shade(P[0], 0.18); b = shade(P[0], 0.62); a = shade(P[0], 0.4); } if (kind === 'geheim') { m = '#f0d890'; b = '#fffbe8'; a = '#5a4aa0'; }
  if (kind === 'zeit') { m = '#4a4668'; b = '#8a86b8'; } if (o.female && s.female > 0 && s.fam % 4 === 0) a = PAL[types[0]][(s.fam + 1) % 3][2];
  const L: Record<string, number> = { ...ar.look }, fixed = leg || s.tags.includes('starter');
  const e1 = fr.next(), e2 = fr.next(); if (!fixed && ar.plan === 'quad') { const E = EAR[L.ear], Q = TAIL[L.tail]; if (E) L.ear = E[Math.floor(e1 * E.length)]; if (Q) L.tail = Q[Math.floor(e2 * Q.length)]; }
  if (L.horn === undefined && leg && ar.plan === 'quad') L.horn = 2; if (leg && ar.plan === 'quad' && types.includes('wind')) L.wing = 2;
  if (['resonanz', 'legende', 'titan', 'geheim'].includes(kind) && ar.plan === 'quad') { L.horn = Math.max(2, L.horn ?? 0); L.spikes ??= types.includes('fels') || types.includes('metall') ? 2 : 0; if (!L.spikes) delete L.spikes; }
  const br = s.from ? Math.max(0, speciesOf(s.from).evos.findIndex(e => e.to === id)) : 0; const ex = [...EXTRAS], xr = br && !f ? new Rng(hash('zweig' + s.fam + br)) : f && !['resonanz', 'boss', 'titan', 'kristall', 'geheim'].includes(f.kind) ? new Rng(hash('bau' + s.fam + f.id)) : fr; const v = (a0: number, z: number) => a0 + (z - a0) * fr.next(), prop: Prop = { head: v(0.9, 1.14), body: v(0.88, 1.14), leg: v(0.82, 1.2), ear: v(0.8, 1.32), tail: v(0.82, 1.24), slim: v(0.9, 1.12) };
  if (br) for (const k of Object.keys(prop) as (keyof Prop)[]) prop[k] *= 0.92 + ((hash(k + s.fam + br) % 100) / 100) * 0.17;
  if (kind === 'titan') { prop.body *= 1.12; prop.leg *= 1.12; prop.head *= 0.9; prop.tail *= 1.1; prop.slim *= 1.08; }
  const st = leg ? 3 : s.maxStage === 1 ? 2 : s.maxStage === 2 && s.stage === 2 ? 3 : s.stage; for (let i = ex.length - 1; i > 0; i--) { const j = Math.floor(xr.next() * (i + 1)); [ex[i], ex[j]] = [ex[j], ex[i]]; }
  const mood = r.int(0, 3), pat = r.int(0, 6);
  const ei: Eigen | undefined = EIGEN[s.name]; if (ei) { if (ei.L) for (const [k, v] of Object.entries(ei.L)) { if (v || k === 'ear' || k === 'tail') L[k] = v; else delete L[k]; } if (ei.P) for (const k of Object.keys(prop) as (keyof Prop)[]) prop[k] = (ei.P[k] ?? 1) * (kind === 'titan' ? (k === 'head' ? 0.92 : 1.1) : 1); ex.length = 0; if (ei.f && !['titan', 'kristall', 'geheim', 'zeit', 'regional', 'alternativ'].includes(kind) && types[0] === s.types[0]) { [m, b, a] = ei.f; hueE = o.shiny ? hue : 0; } }
  return { id, eigen: ei, arche: s.arche, plan: ar.plan, L, st, stage: s.stage, types, leg, kind, shiny: !!o.shiny, base: { M: m, B: b, A: a, X: hueE !== hue || (ei?.f && m === ei.f[0]) ? ei!.f![3] ?? x : x }, hue: { M: hueE, B: hueE * 0.5, A: hueE, X: hueE * 0.6 }, prop, extras: ex.slice(0, st), shape: xr.int(0, 2), pat: ei?.pat ?? pat, patF: 0.55 + r.next() * 0.35, patG: r.next() * 6, mood: ei?.mood ?? mood, r, seed: s.seed, surface: kind === 'kristall' ? 'kristall' : SURF[s.arche] ?? 'fell', height: s.height, weight: s.weight };
}
/** Fertige Farbe eines Farbplatzes einschließlich Farbverschiebung (Schillern, Formen, Einzelton) */
export function tint(d: Design, k: 'M' | 'B' | 'A' | 'X'): RGB { const [h, s, l] = toHsl(hex(d.base[k])); return fromHsl(h + d.hue[k], s, l); }
