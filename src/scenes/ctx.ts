import type { World } from './overworld';
import type { BattleScene } from './battle-scene';
import { logError } from '../core/util';
import { say } from '../ui/dom';
/** Gemeinsamer Zustand der laufenden Szene. Module greifen darüber aufeinander zu, ohne sich gegenseitig zu importieren. */
export const app = { world: null as World | null, battle: null as BattleScene | null, W: 320, H: 180, scale: 3, busy: 0, playing: false, openMenu: () => {}, openMap: () => {}, toTitle: () => {}, autosave: (_why?: string) => {} };
/** Führt eine Ereignisfolge aus; währenddessen steht die Welt still. Verhindert doppelte Auslösung. */
export async function run(f: () => Promise<unknown>): Promise<void> {
  if (app.busy) return; app.busy++;
  try { await f(); } catch (e) { logError('Ereignis', e); await say('Da ist etwas schiefgegangen. Dein Spielstand ist sicher; der Fehler steht in den Einstellungen im Fehlerprotokoll.'); }
  finally { app.busy--; }
}
