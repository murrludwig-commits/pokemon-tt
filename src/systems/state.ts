import type { Mon } from './creature';
import type { DayPart } from '../data/species';
import type { Weather } from '../data/moves';
import { hash, Rng } from '../core/rng';
import type { Biome } from '../data/regions';
export const VERSION = 3;
export interface Look { skin: number; hair: number; hairStyle: number; top: string; pants: string; hat: string | null; skirt?: boolean; extra?: string; /** Schnitt, Kopfbedeckung, Beiwerk, Alter – siehe gfx/person.ts */ outfit?: string; hatK?: string; acc?: string; age?: string }
export interface Box { name: string; bg: number; slots: (Mon | null)[] }
export interface QuestState { id: string; n: number[]; done?: boolean; claimed?: boolean }
export interface Settings { music: number; sfx: number; amb: number; textSpeed: number; battleAnim: boolean; follower: boolean; difficulty: 0 | 1 | 2; zoom: number; reduceMotion: boolean; bigText: boolean; contrast: boolean; keys: Record<string, string>; touch: 'auto' | 'an' | 'aus'; touchScale: number; touchSwap: boolean; joyScale: number; pad: 'kreuz' | 'frei' | 'fest'; autosave: boolean; fps: boolean; gfx3d: 'auto' | 0 | 1 | 2; stil3d: 'auto' | 'comic' | 'real' }
export const DEFAULT_KEYS: Record<string, string> = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD', a: 'KeyE', b: 'ShiftLeft', menu: 'KeyM', bike: 'KeyR', map: 'KeyK' };
export const defaultSettings = (): Settings => ({ music: 50, sfx: 70, amb: 50, textSpeed: 2, battleAnim: true, gfx3d: 'auto', stil3d: 'auto', follower: true, difficulty: 1, zoom: 0, reduceMotion: false, bigText: false, contrast: false, keys: { ...DEFAULT_KEYS }, touch: 'auto', touchScale: 100, touchSwap: false, joyScale: 100, pad: 'kreuz', autosave: true, fps: false });
export interface State {
  v: number; slot: number; name: string; look: Look; rival: string; money: number; badges: string[]; champs: number[]; flags: Record<string, number>; map: string; x: number; y: number; dir: number; lastHeal: string; ret: Record<string, [string, number, number]>;
  party: Mon[]; boxes: Box[]; curBox: number; bag: Record<string, number>; seen: Record<number, 1>; caught: Record<number, 1>; forms: Record<string, 1>; shinies: Record<number, 1>; story: number; quests: Record<string, QuestState>;
  visited: Record<string, 1>; beaten: Record<string, number>; taken: Record<string, 1>; clock: number; playtime: number; steps: number; bike: boolean; surf: boolean; repel: number; lure: number;
  daycare: (Mon | null)[]; daySteps: number; eggReady: Mon | null; ach: Record<string, number>; stats: Record<string, number>; research: { points: number; level: number; tasks: Record<string, number> }; tower: { best: number; cur: number; pts: number }; ranks: Record<string, number>; history: { id: string; n: number; p: number; t: number }[]; uid: number; seed: number; saved: number; choices: Record<string, string>; pins: string[]; follow: number; lastDay: string; lastWeek: string;
}
export const BOX_SIZE = 30;
export const newBox = (i: number): Box => ({ name: `Box ${i + 1}`, bg: i % 8, slots: Array(BOX_SIZE).fill(null) });
export function newState(slot: number, name: string, look: Look, rival: string, seed = (Date.now() ^ hash(name)) >>> 0): State {
  return { v: VERSION, slot, name, look, rival, money: 3000, badges: [], champs: [], flags: {}, map: 'r1t0:heim', x: 5, y: 5, dir: 0, lastHeal: 'r1t0:heim', ret: { 'r1t0:heim': ['r1t0', 0, 0] }, party: [], boxes: Array.from({ length: 12 }, (_, i) => newBox(i)), curBox: 0, bag: { schuhe: 1 }, seen: {}, caught: {}, forms: {}, shinies: {}, story: 0, quests: {}, visited: {}, beaten: {}, taken: {}, clock: 8 * 60, playtime: 0, steps: 0, bike: false, surf: false, repel: 0, lure: 0, daycare: [null, null], daySteps: 0, eggReady: null, ach: {}, stats: {}, research: { points: 0, level: 0, tasks: {} }, tower: { best: 0, cur: 0, pts: 0 }, ranks: {}, history: [], uid: 0, seed, saved: 0, choices: {}, pins: [], follow: 0, lastDay: '', lastWeek: '' };
}
export let S: State = null as any;
export const setS = (s: State) => { S = s; };
export let settings: Settings = defaultSettings();
export const setSettings = (s: Settings) => { settings = s; };
export const stat = (k: string, n = 1) => { S.stats[k] = (S.stats[k] ?? 0) + n; };
export const has = (id: string) => (S.bag[id] ?? 0) > 0;
/* Zeit: 1 echte Sekunde = 1 Spielminute (ein Tag dauert 24 Minuten) */
export const hourOf = (c = S.clock) => Math.floor(c / 60) % 24, dayOf = (c = S.clock) => Math.floor(c / 1440);
export function dayPart(c = S.clock): DayPart { const h = hourOf(c); return h >= 5 && h < 8 ? 'morgen' : h < 5 || h >= 21 ? 'nacht' : h < 11 ? 'vormittag' : h < 14 ? 'mittag' : h < 18 ? 'nachmittag' : 'abend'; }
export const PART_NAME: Record<DayPart, string> = { morgen: 'Morgen', vormittag: 'Vormittag', mittag: 'Mittag', nachmittag: 'Nachmittag', abend: 'Abend', nacht: 'Nacht' };
export const isNight = (c = S.clock) => dayPart(c) === 'nacht';
const W: Partial<Record<Biome, [Weather | null, number][]>> = { wiese: [[null, 60], ['sonne', 18], ['regen', 14], ['gewitter', 5], ['nebel', 3]], wald: [[null, 58], ['regen', 20], ['nebel', 12], ['sonne', 6], ['gewitter', 4]], kueste: [[null, 52], ['sonne', 24], ['regen', 12], ['gewitter', 9], ['nebel', 3]], wueste: [[null, 45], ['sonne', 30], ['sandsturm', 25]], schnee: [[null, 45], ['schnee', 45], ['nebel', 10]], vulkan: [[null, 70], ['sonne', 22], ['gewitter', 8]], gebirge: [[null, 58], ['gewitter', 14], ['nebel', 12], ['schnee', 8], ['sonne', 8]], sumpf: [[null, 35], ['nebel', 40], ['regen', 20], ['gewitter', 5]], stadt: [[null, 66], ['regen', 20], ['nebel', 8], ['gewitter', 6]] };
/** Wetter ist für Gebiet und Dreistundenblock festgelegt – vorhersehbar für den Wetterbericht. */
export function weatherAt(area: string, biome: Biome, c = S.clock, seed = S.seed): Weather | null {
  const t = W[biome]; if (!t) return biome === 'null' ? 'sternenregen' : null; const r = new Rng(hash(area + Math.floor(c / 180) + seed)); if (isNight(c) && r.chance(0.06)) return 'sternenregen'; const w = r.weighted(t, x => x[1])[0]; return w === 'sonne' && isNight(c) ? null : w;
}
