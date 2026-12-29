import { design } from '../src/gfx/design';
import { describe, it, expect } from 'vitest';
import { SPECIES } from '../src/data/species';
import { ARCHES } from '../src/data/archetypes';
import { MOVE_LIST } from '../src/data/moves';
import { drawCreature } from '../src/gfx/creature-sprite';
import { buildModel } from '../src/battle3d/models';
import { CHOREO, missing, signature, STYLE } from '../src/battle3d/choreo';
import { daylight, sunShadow } from '../src/gfx/world-fx';
import { hash } from '../src/core/rng';
import { TYPES } from '../src/data/types';
const quant = (a: ArrayLike<number>, k = 20) => { let h = 2166136261; for (let i = 0; i < a.length; i++) h = Math.imul(h ^ Math.round(a[i] * k), 16777619); return h >>> 0; };
describe('2D-Sprites', () => {
  it('jede Art hat eine eigene Zeichnung – auch ohne Farbe betrachtet', () => { const seen = new Map<string, number>(), dup: string[] = []; for (const s of SPECIES) { const p = drawCreature(s.id), k = quant(p.col, 1) + '_' + quant(p.tone, 1); if (seen.has(k)) dup.push(`${SPECIES[seen.get(k)! - 1].name}=${s.name}`); seen.set(k, s.id); } expect(dup).toEqual([]); });
  it('Schrittbilder, Rückansicht und Blinzeln unterscheiden sich vom Standbild', () => { let step = 0, back = 0, blink = 0; const pick = SPECIES.filter((_, i) => i % 9 === 0); for (const s of pick) { const a = quant(drawCreature(s.id).col, 1); if (quant(drawCreature(s.id, { step: 1 }).col, 1) !== a) step++; if (quant(drawCreature(s.id, { back: true }).col, 1) !== a) back++; if (quant(drawCreature(s.id, { blink: true }).col, 1) !== a) blink++; } expect(step / pick.length).toBeGreaterThan(0.95); expect(back / pick.length).toBeGreaterThan(0.85); expect(blink / pick.length).toBeGreaterThan(0.85); });
  it('Schillern, Sonderformen und regionale Formen sehen anders aus', () => { for (const s of SPECIES.filter(q => q.forms.length).slice(0, 250)) { const base = quant(drawCreature(s.id).render === undefined ? [] : drawCreature(s.id).ramps.flat(2), 1), sh = quant(drawCreature(s.id, { shiny: true }).ramps.flat(2), 1); expect(sh, s.name).not.toBe(base); for (const f of s.forms) { const p = drawCreature(s.id, { form: f.id }), q = drawCreature(s.id); expect(quant(p.ramps.flat(2), 1) !== base || quant(p.col, 1) !== quant(q.col, 1), `${s.name}/${f.id}`).toBe(true); } } });
});
describe('3D-Modelle', () => {
  it('alle Arten: fehlerfrei, geschlossen, im Budget und jede Form einmalig', () => {
    const seen = new Map<number, number>(), dup: string[] = [], open: string[] = []; let maxTri = 0; for (const s of SPECIES) { const m = buildModel(s.id, {}, 20), q = m.mesh, n = q.pos.length / 3; expect(q.pos.some(Number.isNaN) || q.nor.some(Number.isNaN), s.name).toBe(false); expect(q.idx.reduce((a, b) => Math.max(a, b), 0), s.name).toBeLessThan(n); maxTri = Math.max(maxTri, q.idx.length / 3); const k = quant(q.pos); if (seen.has(k)) dup.push(`${SPECIES[seen.get(k)! - 1].name}=${s.name}`); seen.set(k, s.id); /* Lippen und Rachen teilen Orte, aber keine Punkte: deshalb nach Ort verschmelzen */ const ort = new Map<string, number>(), wo = Array.from({ length: n }, (_, i) => { const k = [0, 1, 2].map(j => Math.round(q.pos[i * 3 + j] * 1e4)).join(); let z = ort.get(k); if (z === undefined) ort.set(k, (z = i)); return z; }); const E = new Map<number, number>(); for (let i = q.skin; i < q.idx.length; i += 3) for (const [a, b] of [[0, 1], [1, 2], [2, 0]]) { const x = wo[q.idx[i + a]], y = wo[q.idx[i + b]]; if (x === y) continue; const e = Math.min(x, y) * n + Math.max(x, y); E.set(e, (E.get(e) ?? 0) + 1); } if ([...E.values()].some(v => v === 1)) open.push(s.name); for (let i = 0; i < q.sw.length; i += 4) { const w = q.sw[i] + q.sw[i + 1] + q.sw[i + 2] + q.sw[i + 3]; if (Math.abs(w - 1) > 0.01) throw new Error(`Skelettgewichte ${s.name}: ${w}`); } expect(m.top, s.name).toBeGreaterThan(8); }
    expect(dup).toEqual([]); expect(open).toEqual([]); expect(maxTri).toBeLessThan(20000);
  }, 120000);
  it('Sonderformen haben eigene Netze', () => { for (const s of SPECIES.filter(q => q.forms.some(f => ['resonanz', 'boss', 'legende', 'regional'].includes(f.kind))).slice(0, 60)) { const a = quant(buildModel(s.id, {}, 18).mesh.pos); for (const f of s.forms.filter(f => ['resonanz', 'boss', 'legende', 'regional'].includes(f.kind))) expect(quant(buildModel(s.id, { form: f.id }, 18).mesh.pos), `${s.name}/${f.id}`).not.toBe(a); } });
  it('jede Entwicklungsstufe unterscheidet sich im Netz von der vorigen', () => { for (const s of SPECIES.filter(q => q.from).slice(0, 120)) expect(quant(buildModel(s.id, {}, 16).mesh.pos), s.name).not.toBe(quant(buildModel(s.from!, {}, 16).mesh.pos)); });
  it('alle Baupläne haben Augen, Kopf und bewegliche Gliedmaßen', () => { for (const a of ARCHES) { const s = SPECIES.find(q => q.arche === a.key)!, b = buildModel(s.id, {}, 16).mesh.bones.map(x => x.name); for (const n of ['root', 'body', 'head', 'eyeL', 'eyeR']) expect(b, `${a.key}: ${n}`).toContain(n); expect(b.length, a.key).toBeGreaterThan(5); } });
});
describe('Attackenregie', () => {
  it('jede Attacke hat einen Regieplan', () => expect(missing()).toEqual([]));
  it('jede Inszenierung ist einmalig', () => { const m = new Map<string, string>(); for (const q of MOVE_LIST) { const k = signature(q.id, q.type); expect(m.get(k), q.name).toBeUndefined(); m.set(k, q.name); } });
  it('kein Typ nutzt für fast alles dieselbe Wirkung', () => { for (const t of TYPES) { const L = MOVE_LIST.filter(m => m.type === t), u = new Set(L.map(m => CHOREO[m.id].act + CHOREO[m.id].fx)); expect(u.size / L.length, t).toBeGreaterThan(0.7); expect(STYLE[t], t).toBeDefined(); } });
});
describe('Tageslicht', () => {
  it('läuft ohne Sprünge durch den Tag', () => { let a = daylight(0)[1]; for (let h = 0; h <= 24; h += 0.05) { const b = daylight(h)[1]; expect(Math.abs(b - a)).toBeLessThan(0.03); a = b; } expect(daylight(12)[1]).toBeLessThan(0.02); expect(daylight(23)[1]).toBeGreaterThan(0.45); });
  it('Schatten wandern mit der Sonne', () => { expect(sunShadow(7)!.kx).toBeGreaterThan(0); expect(sunShadow(18)!.kx).toBeLessThan(0); expect(sunShadow(23)).toBeNull(); });
});
void hash;
import { person, WEAR } from '../src/gfx/person';
import { CLASSES, trainersForTest } from './people';
describe('Personen', () => {
  it('jede Trainerklasse und Hauptfigur trägt eigene Kleidung', () => { for (const k of [...CLASSES.map(c => c.id), 'prof', 'rivale', 'caspar', 'dirigent', 'mama']) expect(WEAR[k], k).toBeDefined(); });
  it('Weltfiguren verschiedener Klassen unterscheiden sich auch ohne Farbe', () => { const L = trainersForTest(); expect(new Set(L).size).toBeGreaterThan(L.length * 0.9); });
  it('alte Spielstände ohne Kleidungsangabe bekommen eine gültige Figur', () => { const p = person({ skin: 1, hair: 0, hairStyle: 1, top: '#c33', pants: '#339', hat: null }); expect(p.outfit).toBeTruthy(); expect(p.eye).toMatch(/^#/); expect(p.shoe).toMatch(/^#/); });
});

import { modelSteps } from '../src/battle3d/models';
it('Modelle entstehen in kleinen Zeitscheiben statt am Stück', () => { for (const id of [3, 200, 450, 820]) { let n = 0; const g = modelSteps(id, {}, 42); while (!g.next().done) n++; expect(n, String(id)).toBeGreaterThan(60); } });

import { EIGEN } from '../src/gfx/einzel';
import { LEGENDS, STARTERS } from '../src/data/legends';
describe('Einzelentwürfe', () => {
  const N = [...STARTERS.flatMap(s => s.names), ...LEGENDS.map(l => l.name)];
  it('jeder Starter und jede Legende hat einen eigenen Entwurf mit eigenen Merkmalen und eigener Geste', () => { expect(N.length).toBe(75); expect(Object.keys(EIGEN).sort()).toEqual([...N].sort()); const m = new Set(N.map(n => JSON.stringify(EIGEN[n].t))), g = new Set(LEGENDS.map(l => JSON.stringify(EIGEN[l.name].g))); expect(m.size).toBe(75); expect(g.size).toBe(30); for (const n of N) expect(EIGEN[n].g.t.length, n).toBeGreaterThan(0); });
  it('jede Geste bewegt Knochen, die das Modell wirklich hat', () => { for (const n of N) { const s = SPECIES.find(q => q.name === n)!, b = new Set(buildModel(s.id, {}, 14).mesh.bones.map(x => x.name)), g = EIGEN[n].g, da = g.t.filter(([k]) => (k.endsWith('*') ? b.has(k.slice(0, -1) + 'L') : b.has(k))); expect(da.length + +!!g.y + +!!g.dreh + +!!g.flug, n + ' ' + g.t.map(x => x[0]).join()).toBeGreaterThan(1); expect(da.length, n).toBeGreaterThan(0); } });
});
import { FAMILIEN } from '../src/gfx/familien';
describe('Familienentwürfe', () => {
  const N = Object.keys(EIGEN), rest = SPECIES.filter(s => !N.includes(s.name));
  it('jede der übrigen 405 Familien hat einen eigenen, einmaligen Entwurf', () => { const w = new Set(rest.filter(s => !s.from).map(s => s.name)); expect(Object.keys(FAMILIEN).sort()).toEqual([...w].sort()); expect(new Set(Object.values(FAMILIEN)).size).toBe(405); });
  it('jede Art trägt Merkmale und eine Geste, Endstufen mindestens zwei Merkmale', () => { for (const s of rest) { const e = design(s.id, {}).eigen!; expect(e.t.length, s.name).toBeGreaterThan(s.evos.length ? 0 : 1); expect(e.g.t.length, s.name).toBeGreaterThan(1); } });
});
