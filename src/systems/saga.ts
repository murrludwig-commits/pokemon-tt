/** Kapitel der Organisationen, Begegnungen mit Arenaleitungen, geheime Champions, verborgene Titanen und dauerhafte Folgen von Entscheidungen. */
import { S, isNight } from './state';
import { KAPITEL, Kapitel, ORGA, FOLGEN, Orga } from '../data/orden';
import { REGIONS } from '../data/regions';
import { FIGUR, figur } from '../data/figuren';
import { GEHEIME, Geheim, ECHOS, Echo } from '../data/geheim';
import type { FoeDef } from '../data/story';
import { dress } from '../gfx/person';
import { randomLook } from '../data/trainers';
import { Rng, hash } from '../core/rng';
import { AREAS } from '../world/world';
export type Cond = (c?: string) => boolean;
export const kapDone = (id: string) => !!S.flags['kap:' + id];
/** Offene Kapitel: das vorherige ist geschafft und die Voraussetzung erfüllt */
export const offeneKapitel = (cond: Cond): Kapitel[] => KAPITEL.filter(k => !kapDone(k.id) && cond(k.need) && KAPITEL.every(q => q.org !== k.org || q.nr >= k.nr || kapDone(q.id)));
export const orgaStand = (o: string) => { const L = KAPITEL.filter(k => k.org === o), d = L.filter(k => kapDone(k.id)).length; return { d, n: L.length, aktiv: d > 0 && d < 4 }; };
/** Mitglieder einer Organisation bewachen den Schauplatz des nächsten Kapitels */
export function wachen(map: string, cond: Cond): { id: string; o: Orga; foe: FoeDef; f: boolean }[] {
  const out: { id: string; o: Orga; foe: FoeDef; f: boolean }[] = []; if (map.includes(':') || !AREAS[map] || AREAS[map].kind === 'stadt') return out; for (const k of offeneKapitel(cond)) { if (k.map !== map || k.nr > 3 || k.org === 'stille') continue; const o = ORGA[k.org]; for (let i = 0; i < (k.nr === 3 ? 3 : 1); i++) { const id = `orga:${k.id}:${i}`; if (S.beaten[id]) continue; const r = new Rng(hash(id)), f = r.chance(0.5), a = AREAS[map]; out.push({ id, o, f, foe: { name: o.grunt[f ? 1 : 0], cls: 'orga_' + o.id, look: uniform(o, r, f), lv: Math.min(96, a.lv + 3), n: 2 + (a.region > 2 ? 1 : 0), types: o.types, ai: a.region > 1 ? 3 : 2, region: a.region } }); } } return out;
}
export function uniform(o: Orga, r: Rng, f: boolean) { const O: Record<string, [string, string, string]> = { wurzel: ['weste', 'krempe', 'blume'], kartell: ['mantel', 'stirnband', 'schal'], konsortium: ['uniform', 'muetze', 'fliege'], riss: ['kittel', '', 'schutzbrille'], forte: ['leder', 'stirnband', 'kopfhoerer'], stille: ['mantel', 'kapuze', 'handschuhe'] }, [out, hat, acc] = O[o.id]; return dress(randomLook(r, f, { top: o.farben[0], pants: '#3a3a44', skirt: false, outfit: out, acc, ...(hat && hat !== 'kapuze' ? { hat: o.farben[1], hatK: hat } : hat ? { hatK: hat, extra: 'maske' } : {}) }), 'x'); }
/** Arenaleitungen, Top Vier und Champions unterwegs. Stufe 1: nach dem Orden bzw. vor der Liga, Stufe 2: nach dem Finale */
export function treffen(map: string): { name: string; stufe: 1 | 2; text: string }[] {
  const out: { name: string; stufe: 1 | 2; text: string }[] = []; for (const R of REGIONS) { const add = (name: string, ready: boolean) => { const f = figur(name), n = S.flags['treff:' + name] ?? 0; if (f.treff !== map) return; if (n < 1 && ready) out.push({ name, stufe: 1, text: f.t1 }); else if (n === 1 && S.flags.finale) out.push({ name, stufe: 2, text: f.t2 }); }; R.gyms.forEach((g, i) => add(g.name, S.badges.includes(`${R.id}:${i + 1}`))); R.e4.forEach(g => add(g.name, S.badges.includes(`${R.id}:8`))); add(R.champ.name, S.badges.filter(b => b.startsWith(R.id + ':')).length >= 5); } return out.slice(0, 3);
}
export const treffAnzahl = () => Object.keys(FIGUR).reduce((a, n) => a + Math.min(2, S.flags['treff:' + n] ?? 0), 0);
export const geheimBereit = (g: Geheim, cond: Cond) => g.need.every(n => cond(n));
export const geheimeHier = (map: string, cond: Cond): Geheim[] => GEHEIME.filter(g => g.map === map && geheimBereit(g, cond) && (!g.night || isNight()));
export const echoHier = (map: string, cond: Cond): Echo | undefined => ECHOS.find(e => e.map === map && cond(e.need) && !S.flags['echo:' + e.id]);
/** Dauerhafte Wirkung deiner Entscheidungen */
export const folge = (k: 'preis' | 'exp' | 'schiller', region: number): number => FOLGEN.some(f => { const [a, b] = f.set.split('='); return f.k === k && f.region === region && S.choices[a] === b; }) ? { preis: 0.9, exp: 1.15, schiller: 1.3 }[k] : 1;
