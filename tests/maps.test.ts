import { describe, expect, it } from 'vitest';
import { allMapIds, getMap, PASSALL, GMap } from '../src/world/mapgen';
import { AREAS } from '../src/world/world';
function flood(m: GMap, sx: number, sy: number, pass: (c: number) => boolean) { const d = new Uint8Array(m.w * m.h), q = [sy * m.w + sx]; d[q[0]] = 1; const warp = new Set(m.warps.map(w => w.y * m.w + w.x)); while (q.length) { const p = q.pop()!, x = p % m.w, y = (p / m.w) | 0; if (warp.has(p)) continue; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= m.w || Y >= m.h) continue; const n = Y * m.w + X; if (!d[n] && (pass(m.c[n]) || warp.has(n))) { d[n] = 1; q.push(n); } } const w = m.trig.find(t => t.kind === 'tele' && t.x === x && t.y === y); if (w) { const n = w.to![1] * m.w + w.to![0]; if (!d[n]) { d[n] = 1; q.push(n); } } } return d; }
const near = (m: GMap, d: Uint8Array, x: number, y: number) => [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => d[(y + b) * m.w + x + a]);
describe('Karten', () => {
  const ids = allMapIds();
  it('erzeugt über 400 Karten', () => expect(ids.length).toBeGreaterThan(400));
  it.each(ids)('%s ist vollständig begehbar', id => {
    const m = getMap(id), at = (x: number, y: number) => y * m.w + x, free = flood(m, m.start.x, m.start.y, c => c === 0), all = flood(m, m.start.x, m.start.y, PASSALL), a = AREAS[id];
    expect(m.c[at(m.start.x, m.start.y)]).toBe(0);
    for (const w of m.warps) { expect(all[at(w.x, w.y)], `Übergang ${w.to}`).toBe(1); if (!w.need && (!a || a.kind !== 'route') && w.kind !== 'tauchen') expect(free[at(w.x, w.y)], `frei ${w.to}`).toBe(1); }
    for (const [d, g] of Object.entries(m.gates)) { expect(all[at(g!.x, g!.y)], 'Tor ' + d).toBe(1); if (a && !a.loop) expect(free[at(g!.x, g!.y)], 'Haupttor ' + d).toBe(1); }
    for (const i of m.items) { expect(m.c[at(i.x, i.y)]).toBe(0); expect(all[at(i.x, i.y)], `Item ${i.id}`).toBe(1); }
    for (const n of m.npcs) expect(near(m, all, n.x, n.y) || n.role !== 'trainer' && (all[at(n.x, n.y)] || near(m, all, n.x, n.y + 1)), `NPC ${n.id}`).toBeTruthy();
    for (const t of m.trig) if (t.kind !== 'eis' && t.kind !== 'strom') expect(near(m, all, t.x, t.y), `Punkt ${t.kind}`).toBe(true);
    if (m.legend) expect(all[at(m.legend.x, m.legend.y)]).toBe(1);
  });
  it('Verbindungen sind beidseitig', () => { for (const a of Object.values(AREAS)) for (const e of a.edges) expect(AREAS[e.to].edges.some(x => x.to === a.id)).toBe(true); });
});

import { gymPlan, solve, isField, PUZZLE_NAME } from '../src/world/gyms';
import { REGIONS } from '../src/data/regions';
describe('Arenarätsel', () => {
  const all = REGIONS.flatMap(r => r.gyms.map((_, i) => [r.id, i + 1] as [number, number]));
  it('alle 80 Räume sind lösbar, niemand kann stecken bleiben', () => { for (const [r, k] of all) for (const R of gymPlan(r, k)) { if (R.p === 'eis' || R.p === 'strom') { const n = solve(R.tiles, R.y0); expect(n, `${r}:${k} ${R.p}`).toBeGreaterThan(2); } else if (R.p === 'tele') expect(solve(R.tiles, R.y0), `${r}:${k} tele`).toBeGreaterThan(1); else { expect(R.knobs.length).toBeGreaterThan(2); expect(R.sol.length).toBeGreaterThan(0); } if (R.p === 'lichter') { const s = [...R.start]; for (const i of R.sol) for (const j of [i - 1, i, i + 1]) if (j >= 0 && j < 5) s[j] = !s[j]; expect(s.every(Boolean)).toBe(true); } expect(R.hint.length).toBeGreaterThan(10); } });
  it('alle acht Rätselarten kommen vor, keine Region wiederholt eine Kombination', () => { const u = new Set(all.flatMap(([r, k]) => gymPlan(r, k).map(R => R.p))); expect(u.size).toBe(Object.keys(PUZZLE_NAME).length); for (const r of REGIONS) { const L = r.gyms.map((g, i) => gymPlan(r.id, i + 1).map(R => R.p).join('+') + g.type); expect(new Set(L).size).toBe(8); } void isField; });
});
