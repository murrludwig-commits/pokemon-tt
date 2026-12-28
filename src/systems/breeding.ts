import { speciesOf } from '../data/species';
import { MOVES } from '../data/moves';
import { Rng, live } from '../core/rng';
import { Mon, makeMon, movesAt } from './creature';
export const baseForm = (sp: number) => { let s = speciesOf(sp); while (s.from) s = speciesOf(s.from); return s.id; };
/** Verträglichkeit in Prozent je Prüfschritt (alle 128 Schritte) */
export function compat(a?: Mon, b?: Mon): { p: number; text: string } {
  if (!a || !b) return { p: 0, text: 'Es werden zwei Lumis benötigt.' };
  const x = speciesOf(a.sp), y = speciesOf(b.sp), prim = (m: Mon) => speciesOf(m.sp).name === 'Primaro';
  if (prim(a) !== prim(b)) { const o = prim(a) ? y : x; return o.egg === 'Unbekannt' ? { p: 0, text: 'Diese beiden interessieren sich nicht füreinander.' } : { p: 40, text: 'Primaro passt sich seinem Partner an.' }; }
  if (x.egg === 'Unbekannt' || y.egg === 'Unbekannt') return { p: 0, text: 'Legendäre Lumis legen keine Eier.' };
  if (x.egg !== y.egg) return { p: 0, text: `Zuchtgruppen „${x.egg}“ und „${y.egg}“ passen nicht zusammen.` };
  if (a.g === '-' || b.g === '-') return x.fam === y.fam ? { p: 25, text: 'Sie teilen denselben Ursprung.' } : { p: 0, text: 'Geschlechtslose Lumis brauchen die eigene Familie.' };
  if (a.g === b.g) return { p: 0, text: 'Beide haben dasselbe Geschlecht.' };
  return x.fam === y.fam ? { p: 70, text: 'Sie verstehen sich prächtig!' } : { p: 45, text: 'Sie verstehen sich gut.' };
}
export function makeEgg(a: Mon, b: Mon, o: { rng?: Rng; shinyMul?: number } = {}): Mon {
  const r = o.rng ?? live, prim = (m: Mon) => speciesOf(m.sp).name === 'Primaro', mother = prim(a) ? b : prim(b) ? a : a.g === 'w' ? a : b, father = mother === a ? b : a;
  const sp = baseForm(mother.sp), e = makeMon(sp, 1, { rng: r, shinyMul: (o.shinyMul ?? 1) * (a.shiny || b.shiny ? 4 : 1) * 2 });
  const n = a.item === 'erbband' || b.item === 'erbband' ? 5 : 3; for (const i of r.shuffle([0, 1, 2, 3, 4, 5]).slice(0, n)) e.iv[i] = r.pick([a, b]).iv[i];
  const ew = [a, b].filter(m => m.item === 'ewigstein'); if (ew.length) e.nat = r.pick(ew).nat;
  const herb = a.item === 'duftkraut' || b.item === 'duftkraut'; e.ab = mother.ab === 2 ? (herb || r.chance(0.6) ? 2 : r.int(0, 1)) : herb && father.ab === 2 ? 2 : r.chance(0.8) ? mother.ab : 1 - mother.ab;
  const s = speciesOf(sp), known = [...a.moves, ...b.moves].map(m => m.id), own = movesAt(sp, 1).map(m => m.id), inh = [...s.eggMoves.filter(m => known.includes(m)), ...s.learn.map(l => l[1]).filter(m => a.moves.some(k => k.id === m) && b.moves.some(k => k.id === m))];
  e.moves = [...new Set([...own, ...inh])].slice(-4).map(id => ({ id, pp: MOVES[id].pp }));
  if (mother.form?.startsWith('region') && s.forms.some(f => f.id === mother.form)) e.form = mother.form;
  e.egg = s.hatch; e.bred = true; e.fr = 120; return e;
}
