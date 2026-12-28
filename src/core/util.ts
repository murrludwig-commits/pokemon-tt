export const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
export const slug = (s: string) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
export const fmt = (n: number) => Math.round(n).toLocaleString('de-DE');
export function dateKey(d = new Date()) { return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; }
export function weekKey(d = new Date()) {
  const t = new Date(d.getFullYear(), d.getMonth(), d.getDate()); t.setDate(t.getDate() - ((t.getDay() + 6) % 7));
  return 'W' + dateKey(t);
}
/** Einfaches typisiertes Ereignissystem – verbindet die Module ohne direkte Abhängigkeiten. */
export interface GameEvents {
  caught: { sp: number; shiny: boolean; map: string };
  seen: { sp: number };
  trainerBeaten: { id: string; cls: string; map: string };
  badge: { id: string };
  champion: { region: number };
  mapEntered: { id: string };
  evolved: { from: number; to: number };
  hatched: { sp: number; shiny: boolean };
  itemGained: { id: string; n: number };
  questDone: { id: string };
  battleWon: { kind: string; turns: number };
  talked: { npc: string; map: string };
  steps: { n: number };
  toast: { text: string; icon?: string };
  research: { points: number };
  tournament: { id: string };
  fished: { sp: number };
}
type H<T> = (p: T) => void;
class Bus {
  private m = new Map<string, H<any>[]>();
  on<K extends keyof GameEvents>(k: K, h: H<GameEvents[K]>) { (this.m.get(k) ?? this.m.set(k, []).get(k)!).push(h); }
  emit<K extends keyof GameEvents>(k: K, p: GameEvents[K]) { this.m.get(k)?.forEach(h => { try { h(p); } catch (e) { logError('Ereignis ' + k, e); } }); }
  clear() { this.m.clear(); }
}
export const bus = new Bus();
/** Fehlerprotokoll – im Spiel unter Einstellungen einsehbar. */
export const errorLog: string[] = [];
export function logError(where: string, e: unknown) {
  errorLog.push(`${new Date().toISOString()} [${where}] ${e instanceof Error ? e.message : String(e)}`);
  if (errorLog.length > 50) errorLog.shift();
  if (typeof console !== 'undefined') console.error(where, e);
}
