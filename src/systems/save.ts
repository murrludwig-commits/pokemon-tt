import { State, VERSION, newBox, newState } from './state';
import { SPECIES } from '../data/species';
import { ITEMS } from '../data/items';
import { MOVES } from '../data/moves';
import { Mon, maxHp, movesAt } from './creature';
import { hash } from '../core/rng';
import { logError } from '../core/util';
export interface SaveRec { v: number; sum: number; data: string; meta: Meta }
export interface Meta { slot: number; name: string; map: string; badges: number; dex: number; playtime: number; time: number; auto: boolean; champs: number }
export interface Backend { get(k: string): Promise<SaveRec | undefined>; set(k: string, v: SaveRec): Promise<void>; del(k: string): Promise<void> }
export const memoryBackend = (): Backend & { m: Map<string, string> } => { const m = new Map<string, string>(); return { m, async get(k) { const v = m.get(k); return v ? JSON.parse(v) : undefined; }, async set(k, v) { m.set(k, JSON.stringify(v)); }, async del(k) { m.delete(k); } }; };
const lsBackend: Backend = { async get(k) { const v = localStorage.getItem('lumoria:' + k); return v ? JSON.parse(v) : undefined; }, async set(k, v) { localStorage.setItem('lumoria:' + k, JSON.stringify(v)); }, async del(k) { localStorage.removeItem('lumoria:' + k); } };
function idbBackend(): Promise<Backend> {
  return new Promise((ok, no) => { const q = indexedDB.open('lumoria', 1); q.onupgradeneeded = () => q.result.createObjectStore('saves'); q.onerror = () => no(q.error); q.onblocked = () => no(new Error('blockiert')); q.onsuccess = () => { const db = q.result, tx = <T>(m: IDBTransactionMode, f: (s: IDBObjectStore) => IDBRequest<T>) => new Promise<T>((y, n) => { const t = db.transaction('saves', m), r = f(t.objectStore('saves')); t.oncomplete = () => y(r.result); t.onerror = t.onabort = () => n(t.error); }); ok({ get: k => tx('readonly', s => s.get(k)), set: async (k, v) => { await tx('readwrite', s => s.put(v, k)); }, del: async k => { await tx('readwrite', s => s.delete(k)); } }); }; });
}
/** true, wenn der Browser dauerhaftes Speichern verweigert (z. B. privates Fenster) */
export let volatileSave = false;
let be: Backend | null = null; export const setBackend = (b: Backend) => { be = b; };
async function backend(): Promise<Backend> { if (be) return be; try { be = await Promise.race([idbBackend(), new Promise<never>((_, n) => setTimeout(() => n(new Error('Zeitüberschreitung')), 2500))]); } catch (e) { logError('IndexedDB nicht verfügbar, nutze localStorage', e); try { localStorage.setItem('lumoria:test', '1'); localStorage.removeItem('lumoria:test'); be = lsBackend; } catch { be = memoryBackend(); volatileSave = true; } } return be!; }
export const SLOTS = 4;
export const pack = (s: State, auto = false): SaveRec => { s.saved = Date.now(); const data = JSON.stringify(s); return { v: VERSION, sum: hash(data), data, meta: { slot: s.slot, name: s.name, map: s.map, badges: s.badges.length, dex: Object.keys(s.caught).length, playtime: s.playtime, time: s.saved, auto, champs: s.champs.length } }; };
/** Prüfsumme, Version und Plausibilität; repariert ältere oder beschädigte Felder statt zu verwerfen. */
export function unpack(r: SaveRec): State { if (hash(r.data) !== r.sum) throw new Error('Prüfsumme stimmt nicht'); if (r.v > VERSION) throw new Error('Spielstand stammt aus einer neueren Spielversion'); return migrate(JSON.parse(r.data)); }
export function migrate(s: State): State {
  const d = newState(s.slot ?? 0, s.name ?? 'Reisende', s.look, s.rival ?? 'Juna', s.seed); for (const k of Object.keys(d) as (keyof State)[]) if (s[k] === undefined || s[k] === null && k !== 'eggReady') (s as any)[k] = d[k]; while (s.boxes.length < 12) s.boxes.push(newBox(s.boxes.length));
  const fix = (m: Mon | null): Mon | null => { if (!m || !SPECIES[m.sp - 1]) return null; m.moves = (m.moves ?? []).filter(x => MOVES[x.id]); if (!m.moves.length) m.moves = movesAt(m.sp, m.lv); if (m.item && !ITEMS[m.item]) m.item = undefined; m.lv = Math.min(100, Math.max(1, m.lv)); const mx = maxHp(m); if (!(m.hp >= 0)) m.hp = mx; m.hp = Math.min(m.hp, mx); return m; };
  // Nachträgliche Schlüsselgegenstände: Orden, die vor der Erweiterung gewonnen wurden
  for (const [b, i] of [['2:4', 'titanensiegel'], ['3:4', 'elementkristall']]) if (s.badges?.includes(b) && !s.bag[i]) s.bag[i] = 1; if (s.flags?.einklang && !s.bag.urband) s.bag.urband = 1;
  s.party = s.party.map(fix).filter((m): m is Mon => !!m).slice(0, 6); s.boxes.forEach(b => { b.slots = b.slots.map(fix); }); s.daycare = s.daycare.map(fix); for (const k of Object.keys(s.bag)) if (!ITEMS[k] || !(s.bag[k] > 0)) delete s.bag[k]; s.v = VERSION; return s;
}
let chain: Promise<unknown> = Promise.resolve();
/** Schreibt atomar; der bisherige Stand rückt vorher in zwei Sicherungsgenerationen. */
export function save(s: State, auto = false): Promise<boolean> {
  const rec = pack(s, auto); const job = chain.then(async () => { const b = await backend(), k = 'slot' + rec.meta.slot; try { const old = await b.get(k); if (old && hash(old.data) === old.sum) { if (!auto || !(await b.get(k + '_b1')) || old.meta.time - ((await b.get(k + '_b1'))?.meta.time ?? 0) > 300000) { const o1 = await b.get(k + '_b1'); if (o1) await b.set(k + '_b2', o1); await b.set(k + '_b1', old); } } await b.set(k, rec); const chk = await b.get(k); return !!chk && chk.sum === rec.sum; } catch (e) { logError('Speichern', e); return false; } }); chain = job; return job;
}
export async function load(slot: number): Promise<{ state: State; from: string } | null> { const b = await backend(); for (const [k, n] of [['slot' + slot, 'Spielstand'], ['slot' + slot + '_b1', 'Sicherung 1'], ['slot' + slot + '_b2', 'Sicherung 2']]) { try { const r = await b.get(k); if (r) return { state: unpack(r), from: n }; } catch (e) { logError('Laden ' + n, e); } } return null; }
export async function loadBackup(slot: number, n: 1 | 2): Promise<State | null> { try { const r = await (await backend()).get(`slot${slot}_b${n}`); return r ? unpack(r) : null; } catch (e) { logError('Sicherung', e); return null; } }
export async function listSaves(): Promise<{ slot: number; meta: Meta | null; ok: boolean; backups: (Meta | null)[] }[]> { const b = await backend(); return Promise.all(Array.from({ length: SLOTS }, async (_, i) => { const r = await b.get('slot' + i).catch(() => undefined), b1 = await b.get(`slot${i}_b1`).catch(() => undefined), b2 = await b.get(`slot${i}_b2`).catch(() => undefined); return { slot: i, meta: r?.meta ?? null, ok: r ? hash(r.data) === r.sum && r.v <= VERSION : true, backups: [b1?.meta ?? null, b2?.meta ?? null] }; })); }
export async function removeSave(slot: number) { const b = await backend(); for (const x of ['', '_b1', '_b2']) await b.del('slot' + slot + x); }
const b64 = { enc: (s: string) => { const u = new TextEncoder().encode(s); let o = ''; for (let i = 0; i < u.length; i += 8192) o += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(o); }, dec: (s: string) => new TextDecoder().decode(Uint8Array.from(atob(s), c => c.charCodeAt(0))) };
export const exportCode = (s: State) => 'LUMORIA1:' + b64.enc(JSON.stringify(pack(s)));
export function importCode(c: string): State { c = c.trim(); if (!c.startsWith('LUMORIA1:')) throw new Error('Das ist kein Lumoria-Spielstand.'); return unpack(JSON.parse(b64.dec(c.slice(9)))); }
