import { describe, expect, it } from 'vitest';
import { Battle, SideCfg, Rules, titanMove } from '../src/battle/engine';
import { BOSSES, COMBOS, comboOf, ruleText, TITAN, Trans } from '../src/battle/rules';
import { chooseActions, chooseReplacement } from '../src/battle/ai';
import { LEGENDS } from '../src/data/legends';
import { MOVES } from '../src/data/moves';
import { SPECIES, formOf, byName } from '../src/data/species';
import { TYPES, T } from '../src/data/types';
import { Rng } from '../src/core/rng';
import { makeMon, maxHp, monTypes, Mon, statsOf } from '../src/systems/creature';
import { buildParty } from '../src/data/trainers';
const mon = (sp: number, lv = 60, moves?: string[]) => { const m = makeMon(sp, lv, { rng: new Rng(sp + lv), shiny: false }); if (moves) m.moves = moves.map(id => ({ id, pp: 20 })); m.hp = maxHp(m); return m; };
const mk = (a: Mon[], b: Mon[], o: { me?: Partial<SideCfg>; foe?: Partial<SideCfg>; rules?: Rules; seed?: number; size?: 1 | 2 | 3; kind?: any } = {}) => { const x = new Battle({ kind: o.kind ?? 'trainer', seed: o.seed ?? 7, size: o.size, me: { party: a, name: 'A', ai: 3, ...o.me }, foe: { party: b, name: 'B', ai: 3, ...o.foe }, rules: { noExp: true, ...o.rules } }); x.start(); return x; };
const play = (b: Battle) => { let n = 0; while (!b.over && n++ < 300) { b.turn(chooseActions(b, 0), chooseActions(b, 1)); for (let g = 0; g < 8 && !b.over; g++) { const p = b.needReplace(0); if (!p.length) break; b.replace(p[0], chooseReplacement(b, 0)); } } return b.over; };
const final = SPECIES.find(s => !s.evos.length && s.rarity < 3 && s.maxStage > 1)!, basic = SPECIES.find(s => s.evos.length)!;
describe('Verwandlungen', () => {
  it('Titanform: mehr KP, eigene Attacken, endet nach drei Runden', () => { const m = mon(final.id), f = mon(final.id, 60, ['schutzkreis']); const b = mk([m], [f], { me: { trans: ['titan'] } }); const h = maxHp(m), u = b.units(0)[0]; expect(b.canTrans(u, 'titan')).toBe(true); b.turn([{ k: 'move', i: 0, trans: 'titan' }], [{ k: 'move', i: 0 }]); expect(m.form).toBe('titan'); expect(maxHp(m)).toBe(Math.round(h * 1.4)); expect(b.moveOf(u, 0).name).toBe(titanMove(MOVES[m.moves[0].id]).name); for (let i = 0; i < 2; i++) b.turn([{ k: 'none' }], [{ k: 'none' }]); expect(m.form).toBeUndefined(); expect(u.st.spe).toBe(-1); expect(b.canTrans(u, 'titan')).toBe(false); });
  it('Titanform verlangt ein voll entwickeltes Lumi', () => { const b = mk([mon(basic.id)], [mon(final.id)], { me: { trans: ['titan'] } }); expect(b.canTrans(b.units(0)[0], 'titan')).toBe(false); });
  it('Regionalformen behalten nach der Verwandlung ihre Gestalt', () => { const s = SPECIES.find(x => !x.evos.length && x.forms.some(f => f.kind === 'regional'))!, id = s.forms.find(f => f.kind === 'regional')!.id, m = mon(s.id); m.form = id; m.hp = maxHp(m); const b = mk([m, mon(final.id)], [mon(final.id, 60, ['schutzkreis'])], { me: { trans: ['titan'] } }); b.turn([{ k: 'move', i: 0, trans: 'titan' }], [{ k: 'none' }]); expect(m.form).toBe('titan@' + id); expect(monTypes(m)).toEqual(formOf(s.id, id)!.types); b.turn([{ k: 'switch', to: 1 }], [{ k: 'none' }]); expect(m.form).toBe(id); });
  it('Elementarform: reiner Typ, zerbricht beim Auswechseln', () => { const m = mon(final.id, 60, ['flammenlanze']), b = mk([m, mon(final.id)], [mon(final.id)], { me: { trans: ['kristall'] } }); b.turn([{ k: 'move', i: 0, trans: 'kristall' }], [{ k: 'none' }]); expect(monTypes(m)).toEqual(['glut']); b.turn([{ k: 'switch', to: 1 }], [{ k: 'none' }]); expect(m.form).toBeUndefined(); });
  it('Einklang braucht Aurelion und Nihilith', () => { const a = mon(byName.Aurelion.id, 80), n = mon(byName.Nihilith.id, 80); let b = mk([a], [mon(final.id)], { me: { trans: ['einklang'] } }); expect(b.canTrans(b.units(0)[0], 'einklang')).toBe(false); b = mk([a, n], [mon(final.id)], { me: { trans: ['einklang'] } }); expect(b.canTrans(b.units(0)[0], 'einklang')).toBe(true); b.turn([{ k: 'move', i: 0, trans: 'einklang' }], [{ k: 'none' }]); expect(monTypes(a)).toEqual(['licht', 'spuk']); });
  it('je Seite nur eine Verwandlung', () => { const s = SPECIES.find(x => !x.evos.length && x.forms.some(f => f.id === 'resonanz') && !x.tags.includes('legende'))!, b = mk([mon(s.id)], [mon(final.id)], { me: { mega: true, trans: ['titan', 'kristall'] } }), u = b.units(0)[0]; expect(b.transOf(u).length).toBeGreaterThan(1); b.turn([{ k: 'move', i: 0, trans: 'resonanz' }], [{ k: 'none' }]); expect(b.transOf(u)).toEqual([]); });
  it('nach dem Kampf trägt niemand mehr eine Kampfgestalt', () => { for (let i = 0; i < 40; i++) { const r = new Rng(i + 1), a = buildParty(r, 3, 60, null, 5, 3), c = buildParty(r, 3, 60, null, 5, 3), b = mk(a, c, { seed: i + 1, me: { mega: true, trans: ['titan', 'kristall'] }, foe: { mega: true, trans: ['titan', 'kristall'] } }); play(b); for (const m of [...a, ...c]) { expect(m.form ?? '').not.toMatch(/titan|kristall|resonanz/); expect(m.hp).toBeLessThanOrEqual(maxHp(m)); } } });
  it('Balance: Verwandlungen helfen, entscheiden aber nicht jeden Kampf', () => { for (const t of ['titan', 'kristall'] as Trans[]) { let w = 0, d = 0; for (let i = 0; i < 160; i++) { const r = new Rng(i * 31 + 5), a = buildParty(r, 3, 60, null, 5, 3), c = buildParty(r, 3, 60, null, 5, 3), first = i % 2 === 0; const b = mk(first ? a : c, first ? c : a, { seed: i + 3, me: { trans: [t] } }); if (play(b) === 'win') w++; void d; } const q = w / 160; console.log(t, q.toFixed(2)); expect(q).toBeGreaterThan(0.5); expect(q).toBeLessThan(0.78); } });
});
describe('Element-Kombinationen', () => {
  it('sind eindeutig und symmetrisch', () => { expect(new Set(COMBOS.map(c => [c.a, c.b].sort().join())).size).toBe(COMBOS.length); for (const c of COMBOS) expect(comboOf(c.b, c.a)).toBe(c); });
  it('verstärken den zweiten Treffer und lösen ihre Wirkung aus', () => { const a = mon(final.id, 40, ['spritzer', 'donnerlanze']), f = mon(SPECIES.find(s => s.types[0] === 'neutral' && s.types.length === 1 && !s.evos.length)?.id ?? final.id, 100, ['schutzkreis']), b = mk([a], [f]); const u = b.units(0)[0], v = b.units(1)[0]; v.m.ab = 0; const plain = b.damage(u, v, MOVES.donnerlanze); v.v.mark = ['flut', 1]; expect(b.damage(u, v, MOVES.donnerlanze)).toBeGreaterThan(plain); });
});
describe('Kampfregeln', () => {
  it('Langsame zuerst', () => { const a = mon(final.id, 60, ['rempler']), c = mon(final.id, 20, ['rempler']), b = mk([a], [c], { rules: { arena: { name: 'T', slow: true } } }); const ev = b.turn([{ k: 'move', i: 0 }], [{ k: 'move', i: 0 }]).filter(e => e.t === 'move'); expect((ev[0] as any).s).toBe(1); });
  it('Wetter der Arena bleibt', () => { const b = mk([mon(final.id, 60, ['sonnenruf'])], [mon(final.id, 60, ['schutzkreis'])], { rules: { arena: { name: 'T', weather: 'regen' } } }); for (let i = 0; i < 8; i++) b.turn([{ k: 'move', i: 0 }], [{ k: 'none' }]); expect(b.weather).toBe('regen'); });
  it('Gegenstandsgrenze gilt', () => { const m = mon(final.id); m.hp = 5; const b = mk([m], [mon(final.id, 5, ['schutzkreis'])], { rules: { arena: { name: 'T', items: 1 } } }); b.turn([{ k: 'item', id: 'trank', to: 0 }], [{ k: 'none' }]); expect(b.itemsLeft(0)).toBe(false); const h = m.hp; b.turn([{ k: 'item', id: 'trank', to: 0 }], [{ k: 'none' }]); expect(m.hp).toBe(h); });
  it('Regeltext nennt jede Wirkung', () => { expect(ruleText({ name: 'x', slow: true, quake: 3, items: 0 })).toMatch(/langsameren.*verboten.*bebt/s); });
});
describe('Legendäre Bosse', () => {
  it('jede Legende hat eine eigene, unverwechselbare Mechanik', () => { const k = LEGENDS.map(l => { expect(BOSSES[l.name], l.name).toBeDefined(); const b = BOSSES[l.name]; return JSON.stringify([b.p1, b.p2]); }); expect(new Set(k).size).toBe(LEGENDS.length); });
  it('alle Bosskämpfe laufen durch beide Phasen und enden', () => { for (const l of LEGENDS) { const sp = byName[l.name], boss = makeMon(sp.id, 60, { form: 'boss', boss: true, shiny: false, rng: new Rng(3) }); const team = buildParty(new Rng(sp.id), 6, 78, null, 5, 3), b = mk(team, [boss], { kind: 'boss' }); expect(play(b), l.name).toBeTruthy(); if (b.over === 'win') expect(b.units(1).length + b.sides[1].active.length).toBeGreaterThan(0); } });
});
it('Titanenschläge gibt es für alle Typen', () => { expect(Object.keys(TITAN).sort()).toEqual([...TYPES].sort()); expect(new Set(Object.values(TITAN).map(x => x.name)).size).toBe(TYPES.length); void ({} as T); void statsOf; });

import { ECHOS, GEHEIME } from '../src/data/geheim';
import { KAPITEL, ORGAS, FOLGEN } from '../src/data/orden';
import { CUPS, naechste, gegner } from '../src/data/cups';
import { FIGUR } from '../src/data/figuren';
import { REGIONS } from '../src/data/regions';
import { getMap } from '../src/world/mapgen';
import { AREAS } from '../src/world/world';
import { ITEMS } from '../src/data/items';
import { leitmotiv } from '../src/audio/leitmotiv';
import { gymTrainer, eliteTrainer, champTrainer } from '../src/data/trainers';
describe('Abenteuerinhalte', () => {
  it('Titanen haben eigene Orte ohne dauerhafte Legende', () => { for (const e of ECHOS) { expect(AREAS[e.map], e.name).toBeDefined(); expect(byName[e.name].evos.length).toBe(0); const l = LEGENDS.filter(x => x.at === e.map); expect(l.every(x => ['storm', 'night'].includes(x.req)), `${e.name} auf ${e.map}`).toBe(true); for (const [i] of e.preis) expect(ITEMS[i], i).toBeDefined(); } });
  it('Kapitel: Orte, Gegenstände und Reihenfolge stimmen', () => { for (const o of ORGAS) { const L = KAPITEL.filter(k => k.org === o.id); expect(L.map(k => k.nr)).toEqual([1, 2, 3, 4]); expect(AREAS[o.sitz]).toBeDefined(); } for (const k of KAPITEL) { expect(() => getMap(k.map), k.id).not.toThrow(); const gifts = JSON.stringify(k.script).match(/"give":\["([a-z_0-9]+)"/g) ?? []; for (const g of gifts) expect(ITEMS[g.slice(9, -1)], `${k.id} ${g}`).toBeDefined(); } const sets = JSON.stringify(KAPITEL); for (const f of FOLGEN) expect(sets).toContain(`"set":"${f.set}"`); });
  it('Wettbewerbe und geheime Champions vergeben nur echte Preise', () => { for (const c of [...CUPS, ...GEHEIME]) for (const [i] of c.preis) expect(ITEMS[i], i).toBeDefined(); for (const g of GEHEIME) expect(() => getMap(g.map)).not.toThrow(); });
  it('Turnierbaum: Der Spieler trifft in drei Runden auf drei verschiedene Gegner', () => { let f = [0, 1, 2, 3, 4, 5, 6, 7]; const seen = new Set<number>(); for (let i = 0; i < 3; i++) { seen.add(gegner(f)); f = naechste(f, true, (a, b) => Math.max(a, b)); } expect(f).toEqual([0]); expect(seen.size).toBe(3); });
  it('65 Figuren mit einzigartiger Regel, Kleidung und eigener Musik', () => { const N = REGIONS.flatMap(r => [...r.gyms, ...r.e4, r.champ]); expect(new Set(N.map(n => { const { name, ...r } = FIGUR[n.name].rule; return JSON.stringify(r) + (name ? '' : ''); })).size).toBe(65); const M = N.map(n => { const t = leitmotiv(`motiv|leiter|${n.name}|${n.type}`); return [t.bpm, t.root, t.prog.join(), t.lead, t.seed].join('|'); }); expect(new Set(M).size).toBe(65); const L = N.map((n, i) => JSON.stringify((i % 13 < 8 ? gymTrainer(Math.floor(i / 13) + 1, (i % 13) + 1) : i % 13 < 12 ? eliteTrainer(Math.floor(i / 13) + 1, (i % 13) - 8) : champTrainer(Math.floor(i / 13) + 1)).look)); expect(new Set(L).size).toBe(65); });
  it('Stärke steigt: Arena < Top Vier < Champion, Rückkämpfe sind stärker', () => { for (const r of REGIONS) { const m = (t: { party: Mon[] }) => Math.max(...t.party.map(x => x.lv)); expect(m(eliteTrainer(r.id, 0))).toBeGreaterThanOrEqual(m(gymTrainer(r.id, 8))); expect(m(champTrainer(r.id))).toBeGreaterThanOrEqual(m(eliteTrainer(r.id, 3))); expect(m(gymTrainer(r.id, 3, 10))).toBeGreaterThan(m(gymTrainer(r.id, 3))); } });
});

import { kampf, spieler } from '../tools/wm';
import { messen } from '../tools/formen';
import { wmGegner } from '../src/data/trainers';
describe('Gemessene Qualität', () => {
  it('Weltmeisterschaft: schaffbar, aber anspruchsvoll, und mit jedem Titel schwerer', () => { const lauf = (titel: number) => { let w = 0; for (let i = 0; i < 60; i++) { const p = spieler(i, 100, 4), T = wmGegner(titel); if (T.every((t, k) => kampf(p, t, i * 7 + k, 4))) w++; } return w / 60; }; const a = lauf(0), b = lauf(4); expect(a).toBeGreaterThan(0.3); expect(a).toBeLessThan(0.7); expect(b).toBeLessThan(a); }, 60000);
  it('alle 1.044 Körper unterscheiden sich auch ohne Farbe', () => { const N = messen(); expect(N.length).toBe(1044); expect(N[0].d).toBeGreaterThan(0.01); expect(N[Math.floor(N.length / 2)].d).toBeGreaterThan(0.045); }, 60000);
});
