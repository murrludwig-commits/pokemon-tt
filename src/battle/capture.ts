import { speciesOf } from '../data/species';
import { ITEMS } from '../data/items';
import { Weather } from '../data/moves';
import { DayPart } from '../data/species';
import { Mon, maxHp, monTypes } from '../systems/creature';
import { Rng } from '../core/rng';
export interface CatchCtx { turn: number; night: boolean; part: DayPart; weather: Weather | null; biome: string; water: boolean; caught: boolean; region: number; abMul?: number }
export function ballBonus(ball: string, m: Mon, c: CatchCtx): number {
  const s = speciesOf(m.sp), t = monTypes(m);
  switch (ball) {
    case 'nachtprisma': return c.night || c.biome === 'hoehle' || c.biome === 'null' ? 3 : 1; case 'morgenprisma': return c.part === 'morgen' || c.part === 'vormittag' ? 2.5 : 1; case 'tauchprisma': return c.water || c.biome === 'wasser' ? 3.5 : 1;
    case 'netzprisma': return t.includes('flut') || t.includes('chitin') ? 3.5 : 1; case 'eilprisma': return c.turn <= 1 ? 5 : 1; case 'geduldsprisma': return Math.min(4, 1 + c.turn * 0.3); case 'sammlerprisma': return c.caught ? 3.5 : 1;
    case 'nestprisma': return Math.max(1, (41 - m.lv) / 10); case 'wetterprisma': return c.weather ? 3 : 1; case 'schwerprisma': return s.weight >= 100 ? 3 : 0.8; case 'mondprisma': return m.st === 'slp' ? 4 : 1; case 'legendenprisma': return s.rarity >= 4 ? 3 : 1;
  }
  if (ball.startsWith('regionprisma')) return s.region === +ball.slice(-1) ? 2.5 : 1;
  return ITEMS[ball].ball ?? 1;
}
export function catchValue(ball: string, m: Mon, c: CatchCtx): number {
  if (ball === 'meisterprisma') return 255; const mx = maxHp(m), st = m.st === 'slp' || m.st === 'frz' ? 2.5 : m.st ? 1.5 : 1;
  return ((3 * mx - 2 * m.hp) / (3 * mx)) * speciesOf(m.sp).catchRate * ballBonus(ball, m, c) * st * (c.abMul ?? 1);
}
/** Gesamtwahrscheinlichkeit 0–1 (wird im Kampf als Einschätzung angezeigt) */
export const catchChance = (ball: string, m: Mon, c: CatchCtx) => { const a = catchValue(ball, m, c); return a >= 255 ? 1 : (a / 255) ** 0.75; };
export function throwBall(ball: string, m: Mon, c: CatchCtx, r: Rng): { shakes: number; caught: boolean } { const p = catchChance(ball, m, c), each = p ** 0.25; let shakes = 0; for (let i = 0; i < 4; i++) { if (r.next() < each) shakes++; else return { shakes, caught: false }; } return { shakes, caught: true }; }
