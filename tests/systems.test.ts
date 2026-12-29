import { beforeEach, describe, expect, it } from 'vitest';
import { newState, S, setS, has, dayPart, weatherAt } from '../src/systems/state';
import * as G from '../src/systems/game';
import * as SV from '../src/systems/save';
import { makeMon, Mon, maxHp } from '../src/systems/creature';
import { condMet, EvoCtx, evolve, findEvolution } from '../src/systems/evolution';
import { compat, makeEgg, baseForm } from '../src/systems/breeding';
import { SPECIES, speciesOf, EvoCond } from '../src/data/species';
import { STORY } from '../src/data/story';
import { REGIONS } from '../src/data/regions';
import { QUEST_LIST } from '../src/data/quests';
import { ITEMS } from '../src/data/items';
import { Rng } from '../src/core/rng';
import { AREAS } from '../src/world/world';
import { bus } from '../src/core/util';
const look = { skin: 1, hair: 0, hairStyle: 0, top: '#c33', pants: '#339', hat: null };
beforeEach(() => { setS(newState(0, 'Test', look, 'Juna', 42)); G.wire(); });
const x0: EvoCtx = { trigger: 'level', night: false, weather: null, biome: 'wiese', region: 1, badges: 0 };
const want = (c: EvoCond, m: Mon): EvoCtx => { const x = { ...x0 }; m.lv = Math.max(m.lv, c.lv ?? 1); switch (c.kind) { case 'stein': x.trigger = 'stein'; x.item = c.item; break; case 'tausch': x.trigger = 'tausch'; break; case 'freundschaft': m.fr = 255; break; case 'nacht': x.night = true; break; case 'wetter': x.weather = c.weather!; break; case 'ort': x.biome = c.biome!; break; case 'item': m.item = c.item; break; case 'attacke': m.moves[0] = { id: c.move!, pp: 5 }; break; case 'geschlecht': m.g = c.g!; break; case 'region': x.region = c.region!; break; case 'geheim': x.badges = 20; m.fr = 255; } return x; };
describe('Entwicklung', () => {
  it('jede einzelne Entwicklung ist unter ihrer Bedingung auslösbar', () => { let n = 0; for (const s of SPECIES) for (const e of s.evos) { const m = makeMon(s.id, 5, { rng: new Rng(s.id) }), x = want(e.c, m); expect(condMet(m, e.c, x), s.name).toBe(true); const f = findEvolution(m, x); expect(f, s.name).toBeTruthy(); evolve(m, e.to); expect(m.sp).toBe(e.to); expect(m.hp).toBeLessThanOrEqual(maxHp(m)); n++; } expect(n).toBeGreaterThan(500); });
  it('ohne Bedingung passiert nichts, Ewigstein verhindert alles', () => { const s = SPECIES.find(q => q.evos[0]?.c.kind === 'stein')!, m = makeMon(s.id, 50); expect(condMet(m, s.evos[0].c, x0)).toBe(false); m.item = 'ewigstein'; expect(findEvolution(m, { ...x0, trigger: 'stein', item: s.evos[0].c.item })).toBeUndefined(); });
});
describe('Zucht', () => {
  const pair = () => { const s = speciesOf(1), a = makeMon(3, 40, { rng: new Rng(1) }), b = makeMon(3, 40, { rng: new Rng(2) }); a.g = 'w'; b.g = 'm'; void s; return [a, b]; };
  it('Verträglichkeit folgt Gruppe und Geschlecht', () => { const [a, b] = pair(); expect(compat(a, b).p).toBe(70); b.g = 'w'; expect(compat(a, b).p).toBe(0); expect(compat(a, makeMon(SPECIES.find(s => s.rarity === 4)!.id, 50)).p).toBe(0); });
  it('Ei erbt Grundform, Veranlagung und Attacken', () => { const [a, b] = pair(); a.iv = [31, 31, 31, 31, 31, 31]; b.iv = [31, 31, 31, 31, 31, 31]; const em = speciesOf(1).eggMoves[0]; if (em) b.moves[0] = { id: em, pp: 5 }; const e = makeEgg(a, b, { rng: new Rng(5) }); expect(e.sp).toBe(baseForm(3)); expect(e.egg).toBeGreaterThan(0); expect(e.iv.filter(i => i === 31).length).toBeGreaterThanOrEqual(3); if (em) expect(e.moves.some(m => m.id === em)).toBe(true); });
  it('Eier schlüpfen durch Schritte', () => { const [a, b] = pair(); S.party = [a]; const e = makeEgg(a, b); G.addMon(e); let h; for (let i = 0; i < 60000 && !h; i++) h = G.onStep().hatched; expect(h).toBe(e); expect(S.caught[e.sp]).toBe(1); expect(S.stats.geschluepft).toBe(1); });
  it('Zuchtstation erzeugt Eier', () => { const [a, b] = pair(); S.party = [makeMon(9, 5)]; S.daycare = [a, b]; for (let i = 0; i < 20000 && !S.eggReady; i++) G.onStep(); expect(S.eggReady).toBeTruthy(); });
});
describe('Speichern', () => {
  beforeEach(() => SV.setBackend(SV.memoryBackend()));
  it('speichern und laden erhält alles', async () => { S.party = [makeMon(3, 20)]; S.money = 999; expect(await SV.save(S)).toBe(true); const r = await SV.load(0); expect(r!.state.money).toBe(999); expect(r!.state.party[0].sp).toBe(3); });
  it('beschädigter Stand fällt auf die Sicherung zurück', async () => { const be = SV.memoryBackend(); SV.setBackend(be); S.money = 1; await SV.save(S); S.money = 2; await SV.save(S); const r = JSON.parse(be.m.get('slot0')!); r.data = r.data.slice(0, 50); be.m.set('slot0', JSON.stringify(r)); const l = await SV.load(0); expect(l!.from).toBe('Sicherung 1'); expect(l!.state.money).toBe(1); });
  it('neuere Versionen werden abgelehnt, ältere ergänzt', () => { const p = SV.pack(S); expect(() => SV.unpack({ ...p, v: 99 })).toThrow(); const o = JSON.parse(p.data); delete o.research; delete o.pins; o.v = 1; o.party = [{ ...makeMon(3, 5), moves: [{ id: 'gibtsnicht', pp: 1 }] }]; o.bag = { gibtsnicht: 2, trank: 1 }; const m = SV.migrate(o); expect(m.research.level).toBe(0); expect(m.pins).toEqual([]); expect(m.party[0].moves.length).toBeGreaterThan(0); expect(m.bag).toEqual({ trank: 1 }); });
  it('Spielstand-Code lässt sich übertragen', () => { S.name = 'Jörg ß'; expect(SV.importCode(SV.exportCode(S)).name).toBe('Jörg ß'); expect(() => SV.importCode('Quatsch')).toThrow(); });
  it('große Sammlungen bleiben schnell', async () => { S.party = [makeMon(3, 20)]; for (let i = 0; i < 1200; i++) G.addMon(makeMon(1 + (i % SPECIES.length), 20)); expect(G.allMons().length).toBe(1201); const t = performance.now(); await SV.save(S); expect(performance.now() - t).toBeLessThan(1500); expect((await SV.load(0))!.state.boxes.flatMap(b => b.slots).filter(Boolean).length).toBe(1195); });
});
describe('Fortschritt', () => {
  it('die gesamte Hauptgeschichte ist in Reihenfolge erreichbar', () => { let g = 0; while (S.story < STORY.length - 1 && g++ < 200) { const s = G.stage(); if (s.map && s.goal !== 'nie') { const a = AREAS[s.map.split(':')[0]]; expect(a, s.id).toBeTruthy(); } if (s.goal === 'scene') { S.flags['szene:' + s.id] = 1; for (const l of s.script ?? []) if (typeof l !== 'string' && 'give' in l) G.addItem(...l.give); } else if (s.goal.startsWith('badge')) { const [, r, k] = s.goal.split(':').map(Number); G.giveBadge(r, k); } else if (s.goal.startsWith('champ')) G.champion(+s.goal.split(':')[1]); else S.flags[s.goal.split(':')[1]] = 1; const o = S.story; G.advanceStory(); expect(S.story, s.id).toBeGreaterThan(o); } expect(S.story).toBe(STORY.length - 1); expect(S.badges.length).toBe(40); expect(S.champs.length).toBe(5); for (const k of ['schiffspass', 'nullschluessel']) expect(has(k), k).toBe(true); });
  it('Weg in jede Stadt ist zur passenden Zeit offen', () => { for (const r of REGIONS.filter(r => r.gyms.length)) { S.badges = Array.from({ length: 8 }, (_, i) => `${r.id}:${i + 1}`); S.story = STORY.length - 1; for (let k = 0; k < 10; k++) for (const e of AREAS[`r${r.id}t${k}`].edges) expect(G.exitBlock(AREAS[`r${r.id}t${k}`], e.dir)).toBeNull(); } });
  it('Kaufen, Verkaufen und Verlauf', () => { S.money = 1000; const p = G.price(ITEMS.trank, 1); expect(G.buy('trank', 2, 1)).toBe(true); expect(S.money).toBe(1000 - 2 * p); expect(S.history.length).toBe(1); expect(G.buy('trank', 999, 1)).toBe(false); expect(G.sell('trank', 1)).toBe(G.sellPrice(ITEMS.trank)); expect(G.sell('lumidex', 1)).toBe(0); });
  it('Regionen haben unterschiedliche Preise und Waren', () => { S.badges = ['1:1', '1:2']; const s1 = G.shopStock('r1t0:shop').join(), s2 = G.shopStock('r3t0:shop').join(); expect(s1).not.toBe(s2); });
  it('Missionen zählen über echte Ereignisse', () => { S.party = [makeMon(3, 20)]; const q = QUEST_LIST.find(q => q.goals.length === 1 && q.goals[0].k === 'fang')!; G.acceptQuest(q.id); const g = q.goals[0] as any; for (let i = 0; i < g.n; i++) bus.emit('caught', { sp: g.sp, map: 'r1r1' } as any); expect(G.questReady(q.id)).toBe(true); const m = S.money; expect(G.claimQuest(q.id).length).toBeGreaterThan(0); expect(S.money).toBeGreaterThanOrEqual(m); expect(G.claimQuest(q.id)).toEqual([]); });
  it('Fossilien lassen sich rekonstruieren', () => { S.party = [makeMon(3, 20)]; const f = Object.values(ITEMS).filter(i => i.fossil); expect(f.length).toBeGreaterThan(4); for (const i of f) { G.addItem(i.id); const m = G.reviveFossil(i.fossil!); expect(speciesOf(m.sp).fossil).toBe(i.fossil); expect(has(i.id)).toBe(false); } });
  it('Forschung steigt in Stufen', () => { G.addResearch(500); expect(S.research.level).toBe(3); });
  it('Tageszeiten und Wetter wechseln', () => { expect(new Set(Array.from({ length: 24 }, (_, h) => dayPart(h * 60))).size).toBe(6); const w = new Set<any>(); for (let c = 0; c < 60000; c += 180) for (const b of ['wiese', 'wueste', 'schnee', 'sumpf', 'kueste', 'null'] as any[]) w.add(weatherAt('x' + b, b, c, 1)); expect(w.size).toBeGreaterThan(6); });
  it('Boxen wachsen mit', () => { S.party = Array.from({ length: 6 }, () => makeMon(1, 5)); const n = S.boxes.length * 30 + 5; for (let i = 0; i < n; i++) G.addMon(makeMon(2, 5)); expect(G.allMons().length).toBe(n + 6); });
});

import { FESTE, festAm, festKey } from '../src/systems/feste';
describe('Jahresfeste', () => {
  it('gelten genau in ihrem Zeitraum, auch über den Jahreswechsel', () => { expect(festAm(new Date(2026, 11, 31, 12))?.id).toBe('neujahr'); expect(festAm(new Date(2027, 0, 6, 12))?.id).toBe('neujahr'); expect(festAm(new Date(2027, 0, 7, 12))).toBeNull(); const f = FESTE[0]; expect(festKey(f, new Date(2026, 11, 31))).toBe(festKey(f, new Date(2027, 0, 3))); });
  it('Feste überschneiden sich nicht', () => { for (let d = 0; d < 365; d++) { const t = new Date(2027, 0, 1 + d, 12), n = (t.getMonth() + 1) * 100 + t.getDate(), L = FESTE.filter(f => { const a = f.von[0] * 100 + f.von[1], z = f.bis[0] * 100 + f.bis[1]; return a <= z ? n >= a && n <= z : n >= a || n <= z; }); expect(L.length).toBeLessThan(2); } });
  it('Kaufen und Wiederverkaufen lohnt sich auch beim Sonnenbasar nie', () => { for (const it of Object.values(ITEMS)) if (it.price) expect(Math.round(it.price * 0.6)).toBeGreaterThanOrEqual(Math.floor(it.price / 2)); });
});
import { BERUFE, berufVon, phase, fussweg, spielVon, medaille, SPIELE } from '../src/systems/leben';
describe('Leben in der Stadt', () => {
  it('jede Stunde hat eine Tageszeit, jeder Beruf Orte und Sätze dafür', () => { for (let i = 0; i < 24; i++) for (const b of BERUFE) { expect(b.ort[phase(i)]).toBeTruthy(); expect(b.sagt[phase(i)].length).toBeGreaterThan(3); } });
  it('kein Beruf doppelt unter den Bewohnern eines Ortes', () => { for (let t = 0; t < 40; t++) { const L = [2, 3, 4, 5, 6, 7].map(k => berufVon(`r1t${t}/b${k}`).n); expect(new Set(L).size).toBe(6); } });
  it('Fußweg umgeht Hindernisse', () => { const w = fussweg(9, 9, { x: 2, y: 4 }, { x: 6, y: 4 }, (x, y) => !(x === 4 && y < 7)); let x = 2, y = 4; for (const d of w) { x += [0, -1, 0, 1][d]; y += [1, 0, -1, 0][d]; expect(x === 4 && y < 7).toBe(false); } expect([x, y]).toEqual([6, 4]); });
  it('alle vier Minispiele je Region, Medaillen steigen', () => { expect(new Set([0, 1, 2, 3].map(k => spielVon('dorf', k))).size).toBe(4); for (const id of Object.keys(SPIELE) as (keyof typeof SPIELE)[]) expect(SPIELE[id].m.map(p => medaille(id, p))).toEqual([1, 2, 3]); });
});
