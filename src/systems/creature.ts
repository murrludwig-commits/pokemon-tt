import { baseOf, speciesOf, typesOf, formOf, Species } from '../data/species';
import { MOVES, Status } from '../data/moves';
import { Rng, live } from '../core/rng';
import { ITEMS } from '../data/items';
import { TYPES } from '../data/types';
export interface MoveSlot { id: string; pp: number }
export interface Mon {
  uid: number; sp: number; form?: string; nick?: string; lv: number; exp: number; iv: number[]; ev: number[]; nat: number; ab: number; moves: MoveSlot[]; hp: number; st: Status | null; slp?: number;
  item?: string; shiny: boolean; g: 'm' | 'w' | '-'; fr: number; map: string; metLv: number; ball: string; fav?: boolean; egg?: number; bred?: boolean; boss?: boolean; ot?: string; date?: number;
}
/** 25 Wesenszüge: Zeile = gesteigerter Wert, Spalte = gesenkter Wert */
export const NATURES = ['Ausgeglichen', 'Verwegen', 'Hitzig', 'Störrisch', 'Mutig', 'Kühn', 'Bodenständig', 'Verschmitzt', 'Lässig', 'Locker', 'Verträumt', 'Sanftmütig', 'Offen', 'Zurückhaltend', 'Ruhig', 'Still', 'Besonnen', 'Vorsichtig', 'Eigenwillig', 'Forsch', 'Scheu', 'Hastig', 'Froh', 'Naiv', 'Ernsthaft'];
export const natureMod = (n: number, stat: number) => { const up = Math.floor(n / 5), dn = n % 5; if (up === dn || stat === 0) return 1; return stat - 1 === up ? 1.1 : stat - 1 === dn ? 0.9 : 1; };
export const natureText = (n: number) => { const L = ['Angriff', 'Verteidigung', 'Spezial-Angriff', 'Spezial-Vert.', 'Initiative'], u = Math.floor(n / 5), d = n % 5; return u === d ? 'keine Änderung' : `+${L[u]}, −${L[d]}`; };
export const expFor = (sp: Species, lv: number) => (lv <= 1 ? 0 : Math.floor(sp.growth * 0.8 * lv ** 3));
export function statsOf(m: Mon, form = m.form): number[] {
  const b = baseOf(m.sp, form), out = b.map((x, i) => { const core = Math.floor(((2 * x + m.iv[i] + Math.floor(m.ev[i] / 4)) * m.lv) / 100); return i === 0 ? core + m.lv + 10 : Math.floor((core + 5) * natureMod(m.nat, i)); });
  if (form?.startsWith('titan')) out[0] = Math.round(out[0] * 1.4);
  if (m.boss) out[0] = Math.round(out[0] * 1.5);
  return out;
}
export const maxHp = (m: Mon) => statsOf(m)[0];
export const abilityOf = (m: Mon) => formOf(m.sp, m.form)?.ability ?? speciesOf(m.sp).abilities[m.ab];
export const monName = (m: Mon) => (m.egg !== undefined ? 'Ei' : m.nick || (m.form && !['alt'].includes(m.form) && !m.form.startsWith('region') ? speciesOf(m.sp).name : speciesOf(m.sp).name));
export const monTypes = (m: Mon) => typesOf(m.sp, m.form);
export const maxPp = (id: string) => MOVES[id]?.pp ?? 1;
let uidc = 0;
export const setUid = (n: number) => { uidc = Math.max(uidc, n); };
export const newUid = () => ++uidc;
export function movesAt(sp: number, lv: number): MoveSlot[] {
  const l = speciesOf(sp).learn.filter(x => x[0] <= lv).map(x => x[1]).slice(-4); if (!l.some(id => MOVES[id].pow)) l[0] = speciesOf(sp).learn.find(x => MOVES[x[1]].pow)![1];
  return l.map(id => ({ id, pp: MOVES[id].pp }));
}
export interface MakeOpt { rng?: Rng; shiny?: boolean; shinyMul?: number; ivMin?: number; form?: string; item?: string; map?: string; ball?: string; boss?: boolean; hidden?: boolean; ot?: string; ev?: number }
export const SHINY_BASE = 1 / 1024;
export function makeMon(sp: number, lv: number, o: MakeOpt = {}): Mon {
  const r = o.rng ?? live, s = speciesOf(sp); lv = Math.max(1, Math.min(100, Math.round(lv)));
  const iv = [0, 0, 0, 0, 0, 0].map(() => r.int(o.ivMin ?? 0, 31)); if (s.rarity >= 4) for (const i of r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, 3)) iv[i] = 31;
  const m: Mon = {
    uid: newUid(), sp, form: o.form, lv, exp: expFor(s, lv), iv, ev: Array(6).fill(o.ev ?? 0), nat: r.int(0, 24), ab: o.hidden || r.chance(0.04) ? 2 : r.int(0, 1), moves: movesAt(sp, lv), hp: 1, st: null, item: o.item,
    shiny: o.shiny ?? r.chance(SHINY_BASE * (o.shinyMul ?? 1)), g: s.female < 0 ? '-' : r.chance(s.female) ? 'w' : 'm', fr: 70, map: o.map ?? '', metLv: lv, ball: o.ball ?? 'prisma', boss: o.boss, ot: o.ot, date: Date.now(),
  };
  m.hp = maxHp(m); return m;
}
export function healMon(m: Mon) { m.hp = maxHp(m); m.st = null; m.slp = 0; m.moves.forEach(x => (x.pp = maxPp(x.id))); }
/** Erfahrung geben; liefert die erreichten Level und neu lernbare Attacken. */
export function gainExp(m: Mon, n: number): { levels: number[]; learn: string[] } {
  const s = speciesOf(m.sp), levels: number[] = [], learn: string[] = []; if (m.lv >= 100 || m.egg !== undefined) return { levels, learn };
  m.exp += Math.max(1, Math.floor(n));
  while (m.lv < 100 && m.exp >= expFor(s, m.lv + 1)) { const old = maxHp(m); m.lv++; if (m.hp > 0) m.hp += maxHp(m) - old; m.fr = Math.min(255, m.fr + 3); levels.push(m.lv); s.learn.filter(l => l[0] === m.lv && !m.moves.some(x => x.id === l[1])).forEach(l => learn.push(l[1])); }
  if (m.lv >= 100) m.exp = expFor(s, 100);
  return { levels, learn };
}
export function teach(m: Mon, move: string, slot?: number): boolean {
  if (m.moves.some(x => x.id === move)) return false; const ms = { id: move, pp: maxPp(move) };
  if (m.moves.length < 4) m.moves.push(ms); else if (slot !== undefined) m.moves[slot] = ms; else return false; return true;
}
export function addEv(m: Mon, i: number, n: number) { const total = m.ev.reduce((a, b) => a + b, 0), add = Math.min(n, 252 - m.ev[i], 510 - total); if (add <= 0) return 0; const old = maxHp(m); m.ev[i] += add; if (m.hp > 0) m.hp += maxHp(m) - old; return add; }
export function setForm(m: Mon, form?: string) { const old = maxHp(m); m.form = form; const n = maxHp(m); m.hp = m.hp <= 0 ? 0 : Math.max(1, Math.round((m.hp / old) * n)); }
/** Element- und Zeitformen passen sich außerhalb des Kampfes an. */
export function refreshForm(m: Mon, night: boolean) {
  const s = speciesOf(m.sp);
  if (s.name === 'Primaro') { const b = m.item ? ITEMS[m.item]?.boost : undefined, f = b && b !== 'neutral' && TYPES.includes(b) ? 'element_' + b : undefined; if (m.form !== f) setForm(m, f); }
  else if (s.forms.some(f => f.id === 'nacht')) { const f = night ? 'nacht' : undefined; if (m.form !== f) setForm(m, f); }
}
