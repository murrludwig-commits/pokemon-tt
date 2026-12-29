import { AREA_LIST, Area, AREAS } from './world';
import { FAMILIES, SPECIES, speciesOf, Species } from '../data/species';
import { rngOf, Rng } from '../core/rng';
import type { Weather } from '../data/moves';
import type { Biome } from '../data/regions';
export type Method = 'gras' | 'wasser' | 'angel';
export interface Slot { sp: number; w: number; m: Method; time?: 'tag' | 'nacht'; weather?: Weather; form?: string }
export const TABLES: Record<string, Slot[]> = {};
/** Alle Fundorte je Art (auch höhere Stufen) */
export const PLACES: Record<number, { area: string; m: Method; time?: string; weather?: Weather }[]> = {};
const RW = [40, 22, 9, 3, 0, 0], WATER: Biome[] = ['kueste', 'sumpf', 'wasser'];
const wild = AREA_LIST.filter(a => a.kind !== 'stadt' && a.kind !== 'zone' && a.kind !== 'heiligtum' && a.kind !== 'versteck'); wild.forEach(a => (TABLES[a.id] = []));
const aquatic = (s: Species) => ['fisch', 'hai', 'rochen', 'qualle', 'seedrache', 'krabbe', 'schildkroete'].includes(s.arche);
const early = (a: Area) => a.region === 1 && (a.route ?? 9) <= 2;
for (let reg = 1; reg <= 5; reg++) {
  const r = rngOf('begegnung' + reg), areas = wild.filter(a => a.region === reg), fams = FAMILIES.filter(f => { const s = speciesOf(f[0]); return s.region === reg && !s.tags.includes('legende') && !s.tags.includes('fossil') && !s.tags.includes('starter'); });
  const load = (a: Area) => TABLES[a.id].length;
  for (const f of r.shuffle([...fams])) {
    const s = speciesOf(f[0]), n = s.rarity <= 1 ? 3 : 2, aq = aquatic(s); let pool = areas.filter(a => s.biomes.includes(a.biome) && (aq || a.biome !== 'wasser')); if (pool.length < n) pool = areas.filter(a => a.biome !== 'wasser' || aq);
    if (s.rarity >= 2) pool = pool.filter(a => !early(a)).concat(pool.length < 2 ? areas.filter(a => a.kind === 'geheim' || a.kind === 'insel') : []);
    pool.sort((a, b) => load(a) - load(b) + r.next() - 0.5);
    for (const a of pool.slice(0, n)) { const m: Method = aq && a.biome !== 'wasser' && a.kind !== 'hoehle' ? (r.chance(0.5) ? 'wasser' : 'angel') : 'gras'; const x = r.next(); TABLES[a.id].push({ sp: s.id, w: RW[s.rarity], m, ...(x < 0.14 ? { time: 'nacht' as const } : x < 0.24 ? { time: 'tag' as const } : x < 0.3 && s.rarity >= 1 ? { weather: r.pick(a.biome === 'schnee' ? ['schnee', 'nebel'] : a.biome === 'wueste' ? ['sandsturm', 'sonne'] : ['regen', 'nebel', 'gewitter']) as Weather } : {}) }); }
  }
  // Starterfamilien leben versteckt; Regionalformen der Vorregion wandern ein
  const st = FAMILIES.filter(f => speciesOf(f[0]).region === reg && speciesOf(f[0]).tags.includes('starter')); st.forEach((f, i) => { const a = areas.filter(a => a.kind === 'geheim' || a.kind === 'insel'); TABLES[a[i % a.length].id].push({ sp: f[0], w: 4, m: 'gras' }); });
  for (const f of FAMILIES) { const s = speciesOf(f[0]); if (!s.forms.some(x => x.id === 'region' + reg)) continue; const pool = areas.filter(a => a.kind !== 'unterwasser' && !early(a)).sort((a, b) => load(a) - load(b)); TABLES[r.pick(pool.slice(0, 6)).id].push({ sp: s.id, w: 14, m: 'gras', form: 'region' + reg }); }
  // Jede Fläche braucht mindestens fünf Landbegegnungen ohne Bedingung; Gewässer ebenfalls
  const commons = fams.filter(f => speciesOf(f[0]).rarity <= 1);
  for (const a of areas) { const t = TABLES[a.id]; let g = 0; while (t.filter(x => x.m === 'gras' && !x.time && !x.weather).length < 5 && g++ < 60) { const c = speciesOf(r.pick(commons)[0]); if (!t.some(x => x.sp === c.id) && (a.biome === 'wasser' ? aquatic(c) || g > 40 : !aquatic(c))) t.push({ sp: c.id, w: RW[c.rarity], m: 'gras' }); } for (const m of ['wasser', 'angel'] as Method[]) { g = 0; while (t.filter(x => x.m === m && !x.time && !x.weather).length < 2 && g++ < 60) { const c = speciesOf(r.pick(fams)[0]); if (aquatic(c) && !t.some(x => x.sp === c.id && x.m === m)) t.push({ sp: c.id, w: RW[c.rarity], m }); } } }
}
{ // Nullraum: seltene Arten aller Regionen
  const r = rngOf('nullraum'), rare = FAMILIES.filter(f => { const s = speciesOf(f[0]); return s.rarity >= 2 && s.rarity < 4 && !s.tags.includes('fossil'); }); for (let i = 0; i < 5; i++) for (const f of r.shuffle([...rare]).slice(0, 14)) TABLES['r6m' + i].push({ sp: f[0], w: 10, m: 'gras' });
}
{ // Verklungene Stadt: Klang-, Licht- und Geisterwesen aller Regionen
  const r = rngOf('klangstadt'), L = FAMILIES.filter(f => { const s = speciesOf(f[0]); return s.rarity >= 1 && s.rarity < 4 && !s.tags.length && s.types.some(t => ['licht', 'spuk', 'psyche', 'metall', 'neutral'].includes(t)); }); for (const id of ['r6v', 'r6vb1', 'r6vb2']) for (const f of r.shuffle([...L]).slice(0, 12)) TABLES[id].push({ sp: f[0], w: RW[speciesOf(f[0]).rarity] + 6, m: 'gras' });
}
for (const [area, t] of Object.entries(TABLES)) for (const s of t) (PLACES[s.sp] ??= []).push({ area, m: s.m, time: s.time, weather: s.weather });
/** Wilde Wesen erscheinen auf hohem Level bereits entwickelt. */
export function matured(sp: number, lv: number, r: Rng): number {
  let s = speciesOf(sp); for (let g = 0; g < 2 && s.evos.length; g++) { const e = r.pick(s.evos), need = (e.c.kind === 'level' ? e.c.lv! : Math.max(e.c.lv ?? 0, s.stage === 1 ? 26 : 42)) + 3; if (lv >= need && r.chance(e.c.kind === 'geheim' ? 0.05 : 0.6)) s = speciesOf(e.to); else break; } return s.id;
}
export function rollEncounter(area: string, m: Method, night: boolean, weather: Weather | null, r: Rng, lure = false): { sp: number; lv: number; form?: string } | null {
  const t = (TABLES[area] ?? []).filter(s => s.m === m && (!s.time || (s.time === 'nacht') === night) && (!s.weather || s.weather === weather)); if (!t.length) return null; const s = r.weighted(t, x => (lure && x.w < 15 ? x.w * 3 : x.w) * (x.time || x.weather ? 1.5 : 1));
  const lv = Math.max(2, Math.min(95, AREAS[area].lv + r.int(-1, 2))); const sp = matured(s.sp, lv, r); let form = s.form; if (!form && speciesOf(sp).forms.some(f => f.id === 'alt') && r.chance(0.05)) form = 'alt'; return { sp, lv, form };
}
export const obtainable = (id: number) => { const s = SPECIES[id - 1]; let b = s; while (b.from) b = speciesOf(b.from); return !!PLACES[b.id] || b.tags.includes('fossil') || b.tags.includes('legende') || b.tags.includes('starter'); };
