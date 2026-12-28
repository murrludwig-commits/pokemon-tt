import { speciesOf, Evo, EvoCond, formOf } from '../data/species';
import { MOVES, Weather, WEATHER_NAME } from '../data/moves';
import { ITEMS } from '../data/items';
import { Biome, BIOME_NAME, regionName } from '../data/regions';
import { Mon, maxHp, abilityOf } from './creature';
export interface EvoCtx { trigger: 'level' | 'stein' | 'tausch'; item?: string; night: boolean; weather: Weather | null; biome: Biome; region: number; badges: number }
export function condText(c: EvoCond): string {
  const lv = c.lv ? `ab Level ${c.lv}` : 'Levelaufstieg';
  switch (c.kind) {
    case 'level': return `Ab Level ${c.lv}`; case 'stein': return `Mit ${ITEMS[c.item!].name}`; case 'freundschaft': return 'Hohe Freundschaft, dann Levelaufstieg'; case 'tausch': return 'Durch Tausch (Tauschkontor im Heilzentrum)';
    case 'tag': return `Tagsüber ${lv}`; case 'nacht': return `Nachts ${lv}`; case 'wetter': return `Bei ${WEATHER_NAME[c.weather!]} ${lv}`; case 'ort': return `Im Gebiet „${BIOME_NAME[c.biome!]}“ ${lv}`;
    case 'item': return `Trägt ${ITEMS[c.item!].name}, ${lv}`; case 'attacke': return `Beherrscht ${MOVES[c.move!].name}, Levelaufstieg`; case 'geschlecht': return `Nur ${c.g === 'w' ? '♀' : '♂'}, ${lv}`;
    case 'region': return `In ${regionName(c.region!)}, ${lv}`; case 'geheim': return 'Geheim: erst nach 20 Orden, bei höchster Freundschaft';
  }
}
export function condMet(m: Mon, c: EvoCond, x: EvoCtx): boolean {
  if (c.lv && m.lv < c.lv) return false; if (c.kind === 'stein') return x.trigger === 'stein' && x.item === c.item; if (c.kind === 'tausch') return x.trigger === 'tausch'; if (x.trigger !== 'level') return false;
  switch (c.kind) {
    case 'level': return true; case 'freundschaft': return m.fr >= 180; case 'tag': return !x.night; case 'nacht': return x.night; case 'wetter': return x.weather === c.weather || (c.weather === 'regen' && x.weather === 'gewitter');
    case 'ort': return x.biome === c.biome; case 'item': return m.item === c.item; case 'attacke': return m.moves.some(k => k.id === c.move); case 'geschlecht': return m.g === c.g; case 'region': return x.region === c.region; case 'geheim': return x.badges >= 20 && m.fr >= 220;
  }
  return false;
}
/** Prüft Sonderbedingungen zuerst, damit Verzweigungen nicht vom einfachen Levelweg verdeckt werden. */
export function findEvolution(m: Mon, x: EvoCtx): Evo | undefined {
  if (m.egg !== undefined || m.item === 'ewigstein') return; const e = speciesOf(m.sp).evos;
  return [...e].sort((a, b) => +(a.c.kind === 'level') - +(b.c.kind === 'level')).find(v => condMet(m, v.c, x));
}
export function evolve(m: Mon, to: number) {
  const old = maxHp(m), ab = m.ab, c = speciesOf(m.sp).evos.find(e => e.to === to)?.c; m.sp = to; m.ab = ab;
  if (m.form && !formOf(to, m.form)) m.form = undefined; if (c?.kind === 'item') m.item = undefined;
  if (m.hp > 0) m.hp = Math.max(1, m.hp + maxHp(m) - old); m.fr = Math.min(255, m.fr + 10); return abilityOf(m);
}
export function chainOf(id: number): number[][] { let s = speciesOf(id); while (s.from) s = speciesOf(s.from); const rows: number[][] = [[s.id]]; let cur = [s.id]; while (true) { const n = cur.flatMap(i => speciesOf(i).evos.map(e => e.to)); if (!n.length) return rows; rows.push(n); cur = n; } }
