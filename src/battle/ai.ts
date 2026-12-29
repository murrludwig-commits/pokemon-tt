import type { Battle, Action, Unit } from './engine';
import { MOVES, Move } from '../data/moves';
import { statsOf } from '../systems/creature';
import { effectiveness } from '../data/types';
import { ITEMS } from '../data/items';
import type { Trans } from './rules';
/** Kampf-KI. Stufen: 0 wild (zufällig) · 1 Anfänger · 2 fortgeschritten · 3 Profi · 4 Meister */
function worth(b: Battle, u: Unit, mv: Move, t: Unit, tier: number): number {
  const f = mv.fx;
  if (mv.cat !== 'x') {
    let d = b.damage(u, t, mv, { r: 0.92 }) * b.accuracy(u, t, mv); if (f.hits) d *= f.hits[0] === f.hits[1] ? f.hits[0] : 3; if (f.chg && f.wx !== b.weather) d *= 0.5; if (f.rch) d *= 0.6; let v = Math.min(1.2, d / Math.max(1, t.m.hp)) * 100;
    if (tier >= 3 && d >= t.m.hp) v += 40 + (f.pr ? 20 : 0); if (tier >= 2 && f.dr && u.m.hp < u.max * 0.6) v += 8; if (tier >= 3 && f.rec && u.m.hp < u.max * 0.25) v -= 25; if (f.adj && b.units(u.s).length > 1) v -= 25; if (f.st && !t.m.st) v += f.st[1] / 10; return v;
  }
  if (tier < 2) return tier ? 12 : 20; const hp = u.m.hp / u.max, early = b.turnNo < 4;
  if (f.st) return b.canStatus(t, f.st[0]) ? (tier >= 3 ? 48 : 34) * (mv.acc / 100 || 1) : -10; if (f.heal || f.rest) return hp < 0.4 ? 65 : hp < 0.6 ? 30 : -10; if (f.protect) return u.v.protN ? -10 : t.m.st === 'tox' || t.v.leech ? 40 : 6;
  if (f.self) { const sum = f.self.reduce((a, [k]) => a + u.st[k], 0); return hp > 0.7 && sum < 3 ? 38 + (tier >= 3 ? 8 : 0) : 2; } if (f.foe) return f.foe.reduce((a, [k]) => a + t.st[k], 0) > -2 ? 24 : 0; if (f.cnf) return t.v.cnf ? -5 : 30; if (f.leech) return t.v.leech || t.types.includes('flora') ? -10 : 38;
  if (f.haz) return b.sides[1 - u.s].haz.has(f.haz) || b.bench(1 - u.s).length < 2 ? -10 : early ? 42 : 15; if (f.scr) return b.sides[u.s].scr[f.scr] ? -10 : early ? 36 : 12; if (f.w) return b.weather === f.w ? -10 : 26; if (f.t) return b.terrain === f.t ? -10 : 24; if (f.cure) return b.sides[u.s].cfg.party.filter(m => m.st).length * 18; if (f.ally) return b.units(u.s).length > 1 ? 30 : -5; return 5;
}
const threat = (b: Battle, a: Unit, d: Unit) => Math.max(0, ...a.m.moves.map((_, i) => b.damage(a, d, b.moveOf(a, i), { r: 0.92 })));
export function bestMove(b: Battle, u: Unit, tier: number): { i: number; target?: [number, number]; v: number } {
  const us = b.usable(u); if (!us.length) return { i: 0, v: 1 }; const opts: { i: number; target?: [number, number]; v: number }[] = [];
  for (const { m, i } of us) { const mv = b.moveOf(u, i), foes = b.units(1 - u.s); for (const t of mv.fx.all || mv.fx.adj ? foes.slice(0, 1) : foes) { let v = worth(b, u, mv, t, tier); if (mv.fx.all || mv.fx.adj) v = foes.reduce((a, x) => a + worth(b, u, mv, x, tier) * (foes.length > 1 ? 0.75 : 1), 0); opts.push({ i, target: [t.s, t.p], v: v + b.rng.next() * [80, 40, 16, 6, 2][tier] }); } }
  if (tier === 0) return b.rng.pick(opts); return opts.sort((a, c) => c.v - a.v)[0];
}
/** Verwandlung im passenden Moment: Resonanz früh, Titanform gegen starke oder am Ende, Elementarform wenn der Typ hilft */
function chooseTrans(b: Battle, u: Unit, f: Unit, tier: number): Trans | undefined {
  const L = b.transOf(u); if (!L.length || u.m.hp < u.max * 0.4) return; const last = b.bench(u.s).length === 0; if (L.includes('einklang')) return 'einklang'; if (L.includes('resonanz') && (tier < 3 || last || b.turnNo > 1)) return 'resonanz';
  if (L.includes('titan') && (last || tier < 3 || threat(b, u, f) < f.m.hp || b.rng.chance(0.25))) return 'titan'; if (L.includes('kristall')) { const c = b.coreOf(u); if (c && effectiveness(c, f.types) >= 1 && (last || b.rng.chance(0.5))) return 'kristall'; } return;
}
export function chooseActions(b: Battle, s: number): Action[] {
  const sd = b.sides[s], tier = Math.min(4, sd.cfg.ai ?? 0), taken = new Set<number>();
  return sd.active.map((u): Action => {
    if (!u || !u.alive) return { k: 'none' }; const foes = b.units(1 - s); if (!foes.length) return { k: 'none' }; const f = foes[u.p] ?? foes[0];
    if (tier >= 2 && sd.items.length && u.m.hp < u.max * 0.3) { const it = sd.items.find(i => (ITEMS[i].heal ?? 0) > 0); if (it && (tier < 3 || threat(b, f, u) < u.max * 0.6)) return { k: 'item', id: it, to: u.idx }; }
    if (tier >= 3 && !b.cfg.rules?.noSwitch && u.v.bind <= 0) {
      const mine = threat(b, u, f) / f.m.hp, theirs = threat(b, f, u) / u.m.hp;
      if (mine < 0.25 && theirs > 0.6 && b.rng.chance(tier === 4 ? 0.7 : 0.45)) { const c = b.bench(s).filter(i => !taken.has(i)).map(i => { const m = sd.cfg.party[i], t = f.types; return { i, v: Math.max(...m.moves.map(x => (MOVES[x.id].pow ? effectiveness(MOVES[x.id].type, t) : 0))) - Math.max(...t.map(q => effectiveness(q, u.types && b.sides[s].cfg.party[i] ? monT(m) : u.types))) }; }).sort((a, c) => c.v - a.v)[0]; if (c && c.v >= 1) { taken.add(c.i); return { k: 'switch', to: c.i }; } }
    }
    const m = bestMove(b, u, tier); return { k: 'move', i: m.i, target: m.target, trans: chooseTrans(b, u, f, tier) };
  });
}
import { monTypes as monT } from '../systems/creature';
export function chooseReplacement(b: Battle, s: number): number {
  const c = b.bench(s), sd = b.sides[s], tier = sd.cfg.ai ?? 0; if (tier < 2 || !b.units(1 - s).length) return c[0]; const f = b.units(1 - s)[0];
  return c.map(i => { const m = sd.cfg.party[i]; const off = Math.max(0, ...m.moves.map(x => { const v = MOVES[x.id]; return v.pow * effectiveness(v.type, f.types) * (monT(m).includes(v.type) ? 1.5 : 1); })), def = Math.max(...f.types.map(q => effectiveness(q, monT(m)))); return { i, v: off - def * 60 + statsOf(m)[5] / 10 }; }).sort((a, d) => d.v - a.v)[0].i;
}
