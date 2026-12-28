import { describe, expect, it } from 'vitest';
import { TYPES, effectiveness, eff1 } from '../src/data/types';
import { MOVES, MOVE_LIST } from '../src/data/moves';
import { ABILITIES } from '../src/data/abilities';
import { ITEMS } from '../src/data/items';
import { SPECIES, speciesOf } from '../src/data/species';
import { TABLES, PLACES, obtainable } from '../src/world/encounters';
import { AREAS } from '../src/world/world';
import { getMap } from '../src/world/mapgen';
import { REGIONS } from '../src/data/regions';
import { gymTrainer, eliteTrainer, champTrainer, CLASSES, fieldTrainer } from '../src/data/trainers';
import { QUEST_LIST, timedQuests, goalText, goalMax } from '../src/data/quests';
import { ACHS } from '../src/data/achievements';
import { STORY, Line } from '../src/data/story';
import { LEGENDS } from '../src/data/legends';
import { TRACKS, compose } from '../src/audio/audio';

describe('Typen', () => {
  it('18 Typen mit nur gültigen Faktoren', () => { expect(TYPES.length).toBe(18); for (const a of TYPES) for (const b of TYPES) expect([0, 0.5, 1, 2]).toContain(eff1(a, b)); });
  it('jeder Typ hat Stärken und Schwächen', () => { for (const a of TYPES) { expect(TYPES.some(b => eff1(b, a) > 1), a).toBe(true); expect(a === 'neutral' || TYPES.some(b => eff1(a, b) > 1), a).toBe(true); } });
  it('Doppeltypen multiplizieren', () => { for (const a of TYPES) for (const b of TYPES) for (const c of TYPES) if (b !== c) expect(effectiveness(a, [b, c])).toBe(eff1(a, b) * eff1(a, c)); });
});
describe('Attacken und Fähigkeiten', () => {
  it('Attacken sind vollständig und eindeutig', () => { expect(MOVE_LIST.length).toBeGreaterThan(250); expect(new Set(MOVE_LIST.map(m => m.name)).size).toBe(MOVE_LIST.length); for (const m of MOVE_LIST) { expect(m.desc.length, m.name).toBeGreaterThan(8); expect(m.pp).toBeGreaterThan(0); expect(m.anim).toBeTruthy(); expect(m.cat === 'x' ? m.pow === 0 : m.pow > 0 || Object.keys(m.fx).length > 0, m.name).toBe(true); } });
  it('jeder Typ hat physische, spezielle und Statusattacken', () => { for (const t of TYPES) for (const c of ['p', 's', 'x']) expect(MOVE_LIST.some(m => m.type === t && m.cat === c), t + c).toBe(true); });
  it('Fähigkeiten haben Wirkung und Grenze', () => { for (const a of Object.values(ABILITIES)) { expect(a.desc.length).toBeGreaterThan(8); expect(a.limit).toBeTruthy(); expect(Object.keys(a.fx).length, a.name).toBeGreaterThan(0); } });
});
describe('Kreaturen', () => {
  it('über 1000 mit eindeutigen Namen und Nummern', () => { expect(SPECIES.length).toBeGreaterThan(1000); expect(new Set(SPECIES.map(s => s.name)).size).toBe(SPECIES.length); SPECIES.forEach((s, i) => expect(s.id).toBe(i + 1)); });
  it('Aussehen (Bauplan und Zufallswert) ist nie doppelt', () => expect(new Set(SPECIES.map(s => `${s.arche}|${s.seed}|${s.stage}|${s.types}|${s.id - s.fam}`)).size).toBe(SPECIES.length));
  it('jeder Datensatz ist vollständig', () => { for (const s of SPECIES) { expect(s.types.length === 1 || (s.types.length === 2 && s.types[0] !== s.types[1]), s.name).toBe(true); expect(s.base.length).toBe(6); s.base.forEach(b => expect(b).toBeGreaterThan(0)); s.abilities.forEach(a => expect(ABILITIES[a], s.name + a).toBeTruthy()); expect(s.desc.length).toBeGreaterThan(15); expect(s.lore.length).toBeGreaterThan(15); expect(s.height).toBeGreaterThan(0); expect(s.weight).toBeGreaterThan(0); expect(s.learn.some(l => l[0] <= 1), s.name).toBe(true); s.learn.forEach(l => expect(MOVES[l[1]], s.name + l[1]).toBeTruthy()); s.eggMoves.forEach(m => expect(MOVES[m]).toBeTruthy()); expect(s.catchRate).toBeGreaterThan(0); expect(s.catchHint).toBeTruthy(); expect(s.egg).toBeTruthy(); } });
  it('Entwicklungen zeigen auf echte Arten und sind schlüssig', () => { for (const s of SPECIES) for (const e of s.evos) { const t = speciesOf(e.to); expect(t.from, s.name).toBe(s.id); expect(t.stage).toBe(s.stage + 1); if (e.c.item) expect(ITEMS[e.c.item]).toBeTruthy(); if (e.c.move) { expect(MOVES[e.c.move]).toBeTruthy(); expect(s.learn.some(l => l[1] === e.c.move), s.name).toBe(true); } } });
  it('alle 13 Entwicklungsarten kommen vor', () => { const k = new Set(SPECIES.flatMap(s => s.evos.map(e => e.c.kind))); for (const x of ['level', 'stein', 'freundschaft', 'tausch', 'tag', 'nacht', 'wetter', 'ort', 'item', 'attacke', 'geschlecht', 'region', 'geheim']) expect(k.has(x as any), x).toBe(true); });
  it('alle Formenarten kommen vor', () => { const k = new Set(SPECIES.flatMap(s => s.forms.map(f => f.kind))); for (const x of ['resonanz', 'regional', 'alternativ', 'element', 'zeit', 'wetter', 'boss']) expect(k.has(x as any), x).toBe(true); });
  it('jede Art ist erhältlich', () => expect(SPECIES.filter(s => !obtainable(s.id)).map(s => s.name)).toEqual([]));
  it('Fundorte nennen echte Gebiete', () => { for (const p of Object.values(PLACES)) for (const x of p) expect(AREAS[x.area]).toBeTruthy(); for (const t of Object.values(TABLES)) for (const s of t) expect(s.w).toBeGreaterThan(0); });
});
describe('Trainer', () => {
  it('alle 40 Arenen, 20 Elite-Kämpfe und 5 Champions sind besetzt', () => { for (const r of REGIONS.filter(r => r.gyms.length)) { expect(r.gyms.length).toBe(8); r.gyms.forEach((g, i) => { const t = gymTrainer(r.id, i + 1); expect(t.party.length).toBeGreaterThan(1); expect(t.party.filter(m => speciesOf(m.sp).types.includes(g.type)).length, g.name).toBeGreaterThan(t.party.length / 2 - 0.1); if (i) expect(t.party.at(-1)!.lv).toBeGreaterThanOrEqual(gymTrainer(r.id, i).party.at(-1)!.lv); }); for (let i = 0; i < 4; i++) expect(eliteTrainer(r.id, i).party.length).toBeGreaterThanOrEqual(4); expect(champTrainer(r.id).party.length).toBeGreaterThanOrEqual(5); } });
  it('Trainer unterwegs sind reproduzierbar', () => { const a = fieldTrainer('r1r1/0'), b = fieldTrainer('r1r1/0'); expect(a.name).toBe(b.name); expect(a.party.map(m => [m.sp, m.lv, m.iv])).toEqual(b.party.map(m => [m.sp, m.lv, m.iv])); });
  it('jede Trainerklasse hat Texte', () => { for (const c of CLASSES) expect(c.lines.length, c.id).toBeGreaterThan(0); });
});
describe('Geschichte und Missionen', () => {
  const walk = (L: Line[], f: (l: Exclude<Line, string>) => void) => { for (const l of L) if (typeof l !== 'string') { f(l); if ('choice' in l) l.opts.forEach(o => walk(o.lines, f)); if ('ifset' in l) { walk(l.lines, f); walk(l.other ?? [], f); } } };
  it('Abschnitte liegen auf echten Karten', () => { expect(new Set(STORY.map(s => s.id)).size).toBe(STORY.length); for (const s of STORY) if (s.map) { expect(getMap(s.map).id).toBe(s.map); if (s.goal === 'scene') expect(s.script?.length, s.id).toBeGreaterThan(1); s.reward?.forEach(([i]) => expect(ITEMS[i], i).toBeTruthy()); } });
  it('Entscheidungen haben spätere Folgen', () => { const set = new Set<string>(), used = new Set<string>(); for (const s of STORY) walk(s.script ?? [], l => { if ('choice' in l) l.opts.forEach(o => set.add(o.set)); if ('ifset' in l) used.add(l.ifset); }); expect(set.size).toBeGreaterThan(3); expect([...used].filter(u => set.has(u)).length).toBeGreaterThan(1); });
  it('Missionen haben echte Auftraggeber, Ziele und Lohn', () => { expect(QUEST_LIST.length).toBeGreaterThan(100); for (const q of QUEST_LIST) { expect(q.goals.length).toBeGreaterThan(0); q.goals.forEach(g => { expect(goalText(g).length, q.id).toBeGreaterThan(4); expect(goalMax(g)).toBeGreaterThan(0); if (g.k === 'item') expect(ITEMS[g.id], g.id).toBeTruthy(); }); expect(q.reward.money > 0 || q.reward.items.length > 0).toBe(true); q.reward.items.forEach(([i]) => expect(ITEMS[i], i).toBeTruthy()); const m = getMap(q.map); expect(q.giver === 'brett' || m.npcs.some(n => n.id === q.giver), `${q.id} ${q.giver}`).toBe(true); } });
  it('Tages- und Wochenmissionen wechseln', () => { const a = timedQuests('2026-1-1', '2026-1', 1), b = timedQuests('2026-1-2', '2026-1', 1); expect(a.some(q => q.kind === 'tag') && a.some(q => q.kind === 'woche')).toBe(true); expect(a.map(q => q.text)).not.toEqual(b.map(q => q.text)); });
  it('Legendäre haben Ort, Geschichte und Bedingung', () => { for (const l of LEGENDS) { expect(getMap(l.at).legend, l.name).toBeTruthy(); expect(l.lore.length).toBeGreaterThan(20); expect(l.req).toBeTypeOf('string'); } });
  it('Erfolge sind eindeutig', () => { expect(ACHS.length).toBeGreaterThan(100); expect(new Set(ACHS.map(a => a.id)).size).toBe(ACHS.length); });
});
describe('Musik', () => { it('jedes Stück ist eine andere, spielbare Komposition', () => { const k = Object.keys(TRACKS); expect(k.length).toBeGreaterThan(18); expect(new Set(k.map(x => JSON.stringify(compose(x)))).size).toBe(k.length); }); it('jede Karte verlangt ein vorhandenes Stück', () => { for (const a of Object.keys(AREAS)) expect(TRACKS[getMap(a).music], getMap(a).music).toBeTruthy(); }); });
