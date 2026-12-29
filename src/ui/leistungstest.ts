/** Leistungstest: spielt auf dem Gerät kurze 3D-Szenen in beiden Stilen und schlägt die beste Einstellung vor. */
import { leistung, berichte, alsText, urteil, Bericht } from '../core/leistung';
import { settings, S } from '../systems/state';
import { applySettings } from './title';
import { h, ui, registerLayer, toast, yes } from './dom';
import { SPECIES } from '../data/species';
import { MOVES } from '../data/moves';
import type { Snap } from '../battle/engine';
const wait = (ms: number) => new Promise(ok => setTimeout(ok, ms));
const LOOK = { skin: 1, hair: 0, hairStyle: 0, top: '#c33a3a', pants: '#3a4a6a', hat: '#c33a3a' };
async function szene(real: boolean, stufe: number, sag: (t: string) => void): Promise<Bericht | null> {
  const m = await import('../battle3d/stage'), sn = (n: string): Snap => { const s = SPECIES.find(x => x.name === n)!; return { name: n, lv: 50, hp: 100, max: 100, st: null, sp: s.id, shiny: false, g: 'm', exp: 0, idx: 0 }; }; leistung.start(`Leistungstest ${real ? 'Realistisch' : 'Zeichentrick'}`); leistung.phase('Laden');
  const g = await m.openStage({ biome: 'wiese', region: 1, hall: '', type: undefined, seed: 'test', part: 'mittag', me: S?.look ?? LOOK, foe: LOOK, size: 1, quality: stufe, real, reduce: false, sfx() {}, cry() {} }); if (!g) return null; g.resize(innerWidth, innerHeight, 90, 10); const A = sn('Infernarion'), B = sn('Wipfelhorn'), C = sn('Gischtgard'); g.warm(A); g.warm(B); g.queue(C); await g.compile(); let on = true, last = performance.now(); leistung.start(`Leistungstest ${real ? 'Realistisch' : 'Zeichentrick'}`);
  const tick = (now: number) => { if (!on) return; const dt = Math.min(100, now - last), t0 = performance.now(); g.update(dt); leistung.bild(now - last, performance.now() - t0); last = now; requestAnimationFrame(tick); }; requestAnimationFrame(tick);
  try { sag('Auftritt …'); leistung.phase('Auftritt'); await g.enter(1, 0, B, true); await g.enter(0, 0, A, false); for (const [id, s] of [['flammenlanze', 0], ['wurzelramme', 1], ['glutnova', 0]] as const) { leistung.phase('Attacke ' + MOVES[id].name); sag(MOVES[id].name + ' …'); await g.move(s, 0, id, MOVES[id].type, [[1 - s, 0]], { dodge: [], block: [] }); g.hit(1 - s, 0, 1, false, 0.3); await wait(350); } leistung.phase('Einwechseln'); sag('Einwechseln …'); await g.leave(1, 0); await g.enter(1, 0, C, false); await wait(700); } finally { on = false; }
  const b = leistung.ende({ grafik: g.gpu, stufe, stil: real ? 'realistisch' : 'zeichentrick', schaerfe: g.ratio }); g.dispose(); return b;
}
/** Läuft etwa 25 Sekunden; danach Vorschlag */
export async function leistungstest(): Promise<void> {
  const t = h('b', {}, 'Leistungstest startet …'), el = h('div', { style: 'position:absolute;left:0;right:0;bottom:0;padding:18px;text-align:center;color:#fff;background:#241c3ad9;z-index:50' }, t, h('div', { style: 'font-size:.9em' }, 'Bitte nicht wegwischen, es dauert etwa 25 Sekunden.')); ui().append(el); const un = registerLayer(el); const mobil = matchMedia('(pointer:coarse)').matches; let a: Bericht | null = null, r: Bericht | null = null; const hud = document.getElementById('hud'); hud?.classList.add('weg');
  try { a = await szene(false, mobil ? 1 : 2, x => (t.textContent = 'Zeichentrick: ' + x)); if (a && a.bps >= 30) r = await szene(true, mobil ? 1 : 2, x => (t.textContent = 'Realistisch: ' + x)); } finally { un(); el.remove(); hud?.classList.remove('weg'); }
  if (!a) return void toast('Dieses Gerät bietet keine 3D-Grafik. Kämpfe laufen in 2D.'); const v = r && r.bps >= 40 && r.haenger.length < 3 ? { stil3d: 'real' as const, gfx3d: (mobil ? 1 : 2) as 1 | 2, n: 'Realistisch' } : a.bps >= 30 ? { stil3d: 'comic' as const, gfx3d: (mobil ? 1 : 2) as 1 | 2, n: 'Zeichentrick' } : { stil3d: 'comic' as const, gfx3d: 0 as const, n: 'Zeichentrick, sparsam' };
  if (await yes(`Zeichentrick: ${a.bps} Bilder je Sekunde.${r ? ` Realistisch: ${r.bps}.` : ' Realistisch wäre zu schwer.'} Empfehlung: ${v.n}. Übernehmen?`, 'Übernehmen', 'Nichts ändern')) { settings.stil3d = v.stil3d; settings.gfx3d = v.gfx3d; applySettings(); toast('Einstellung gespeichert'); }
}
export function leistungSeite(main: HTMLElement, close: () => void) {
  const L = berichte(); main.append(h('p', {}, 'Hier siehst du, wie flüssig deine letzten 3D-Kämpfe liefen. Die Werte bleiben auf deinem Gerät.'), h('div', { cls: 'reihe' }, h('button', { cls: 'haupt', click: async () => { close(); await wait(250); await leistungstest(); } }, 'Leistungstest starten')), ...(L.length ? L.map(b => { const tx = alsText(b); return h('div', { cls: 'karte', style: 'margin-top:12px' }, h('h4', {}, `${b.was}: ${b.bps} Bilder je Sekunde`), h('p', {}, urteil(b)), h('pre', { style: 'white-space:pre-wrap;user-select:text;font-size:.78em;margin:6px 0' }, tx), h('button', { cls: 'klein', click: async () => { try { await navigator.clipboard.writeText(tx); toast('Kopiert'); } catch { toast('Bitte als Bildschirmfoto schicken'); } } }, 'Text kopieren')); }) : [h('p', { cls: 'mut' }, 'Noch keine Messung. Sie entsteht nach jedem 3D-Kampf von selbst.')]));
}
