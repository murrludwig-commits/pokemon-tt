import { leistung, berichte } from './core/leistung';
import './ui/style.css';
import { app, run } from './scenes/ctx';
import { World } from './scenes/overworld';
import { CREDITS, fight } from './scenes/flow';
import { allMapIds, getMap } from './world/mapgen';
import { makeMon, healMon, maxHp, expFor, Mon } from './systems/creature';
import { KAPITEL } from './data/orden';
import { ECHOS, GEHEIME } from './data/geheim';
import { CUPS } from './data/cups';
import { STORY } from './data/story';
import { ITEMS } from './data/items';
import { MOVE_LIST } from './data/moves';
import { S, setS, settings, State } from './systems/state';
import { save } from './systems/save';
import { wire, checkAch, refreshTimed, stage, fillName, battleCfg, addMon } from './systems/game';
import { initInput, setUiMode, held, isTouch } from './core/input';
import { title, loadSettings, setStart, savesMenu, settingsMenu, helpMenu, applySettings } from './ui/title';
import { teamMenu, bagMenu, dexMenu, questMenu, cardMenu, collectMenu, achMenu } from './ui/menus';
import { mapMenu } from './ui/map';
import { h, ui, toast, yes, say, windowsOpen, registerLayer, closeAll } from './ui/dom';
import { bus, logError } from './core/util';
import { creatureSprite } from './gfx/creature-sprite';
import { SPECIES } from './data/species';
import { audio } from './audio/audio';
import { canvas } from './gfx/pixel';
import { Rng } from './core/rng';
void CREDITS;
const cv = document.getElementById('spiel') as HTMLCanvasElement, cx = cv.getContext('2d', { alpha: false })!;
/* ---------- Bildgröße: ganzzahlige Pixelvergrößerung ---------- */
function resize() { const d = Math.min(3, devicePixelRatio || 1), w = innerWidth * d, ht = innerHeight * d; app.scale = Math.max(1, Math.floor(Math.min(w / 216, ht / 176)) + settings.zoom); app.W = Math.max(120, Math.ceil(w / app.scale)); app.H = Math.max(100, Math.ceil(ht / app.scale)); cv.width = app.W; cv.height = app.H; cv.style.width = (app.W * app.scale) / d + 'px'; cv.style.height = (app.H * app.scale) / d + 'px'; cx.imageSmoothingEnabled = false; app.battle?.resize(app.W, app.H); }
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 200));
/* ---------- Statusanzeige ---------- */
let hud: HTMLElement | null = null, hudSig = ''; const fps = h('div', { id: 'fps' });
function drawHud() { const vis = app.playing && !app.battle; if (!hud) { hud = h('div', { id: 'hud' }, h('div', { cls: 'ort' }), h('div', { cls: 'hudb' }, h('button', { cls: 'klein', click: () => app.openMap(), 'aria-label': 'Karte' }, 'Karte'), h('button', { cls: 'klein', click: () => app.openMenu(), 'aria-label': 'Menü' }, 'Menü'))); ui().prepend(hud); } hud.style.display = vis ? '' : 'none'; const t = document.getElementById('touch'); if (t) t.style.display = vis && !windowsOpen() ? '' : 'none'; if (!vis) return; const [a, b, c] = app.world!.hudText(), s = a + b + c; if (s !== hudSig) { hudSig = s; hud.firstElementChild!.replaceChildren(h('b', {}, a), h('span', {}, b), h('em', {}, '➤ ' + fillName(c))); } }
/* ---------- Spielmenü ---------- */
const menuShown = () => !!document.querySelector('.menue');
app.openMenu = () => { if (menuShown() || app.busy || app.battle || windowsOpen()) return; audio.sfx('ok'); let un = () => {}; const close = () => un(); const go = (t: string, f: () => unknown) => h('button', { click: async () => { await f(); if (!el.isConnected) return; (el.querySelector('button') as HTMLElement)?.focus(); } }, t);
  const el = h('div', { cls: 'menue', role: 'menu', 'aria-label': 'Spielmenü' }, go('Team', () => teamMenu()), S.flags.starter !== undefined ? go('Lumidex', () => dexMenu()) : null, go('Tasche', () => bagMenu()), go('Karte', () => mapMenu()), go('Missionen', () => questMenu()), S.badges.length ? go('Chronik', async () => (await import('./ui/chronik')).chronik()) : null, go('Trainerkarte', () => cardMenu()), go('Sammlungen', () => collectMenu()), go('Erfolge', () => achMenu()), go('Einstellungen', () => settingsMenu()), go('Hilfe', () => helpMenu()), go('Speichern', () => savesMenu(false)), h('button', { click: async () => { if (await yes('Speichern und zum Hauptmenü zurückkehren?', 'Zum Hauptmenü', 'Weiterspielen')) { await save(S); close(); app.toTitle(); } } }, 'Hauptmenü'), h('button', { cls: 'haupt', click: close }, 'Weiterspielen')); ui().append(el); un = registerLayer(el, close); (el.querySelector('button') as HTMLElement).focus(); };
app.openMap = () => { if (app.busy || app.battle || windowsOpen()) return; void mapMenu(); };
/* ---------- Speichern ---------- */
let lastSave = 0, saving = false;
app.autosave = () => { if (!settings.autosave || !app.playing || app.battle || saving) return; saving = true; lastSave = performance.now(); void save(S, true).then(ok => { saving = false; if (!ok) toast('Automatisches Speichern ist fehlgeschlagen.'); }); };
const emergency = () => { if (app.playing && !app.battle && S) void save(S, true); }; addEventListener('pagehide', emergency); document.addEventListener('visibilitychange', () => { if (document.hidden) emergency(); else last = performance.now(); });
addEventListener('error', e => logError('Laufzeit', e.error ?? e.message)); addEventListener('unhandledrejection', e => logError('Zusage', e.reason));
/* ---------- Spielstart ---------- */
setStart(() => { wire(); bus.on('toast', ({ text, icon }) => toast(text, icon)); refreshTimed(); app.world = new World(); app.playing = true; app.battle = null; app.busy = 0; hudSig = ''; if (!S.flags.start_text) { S.flags.start_text = 1; void run(async () => { await say([`Ein neuer Morgen in Tauheim. Draußen singen die Lumis, wie sie es immer getan haben.`, `Nur heute klingt es leiser als sonst, ${S.name}.`]); toast(isTouch() ? 'Steuerkreuz: laufen · A: ansprechen' : 'Pfeiltasten: laufen · E oder Leertaste: ansprechen · M: Menü'); }); } });
app.toTitle = () => { app.playing = false; app.world = null; app.battle = null; closeAll(); void title(); };
/* ---------- Titelhintergrund ---------- */
const hill = (() => { let c: HTMLCanvasElement | null = null, k = ''; return (W: number, H: number) => { if (c && k === W + '|' + H) return c; k = W + '|' + H; c = canvas(W, H); const x = c.getContext('2d')!, r = new Rng(9), sky = ['#2f3a78', '#4a4a92', '#7a5aa0', '#b46a98', '#e88a82', '#f8b878']; sky.forEach((q, i) => { x.fillStyle = q; x.fillRect(0, (i * H * 0.62) / 6, W, H); }); x.fillStyle = '#fff6d8'; for (let i = 0; i < 60; i++) x.fillRect(r.int(0, W), r.int(0, H * 0.25), 1, 1); x.beginPath(); x.arc(W * 0.7, H * 0.5, H * 0.09, 0, 7); x.fillStyle = '#fff0c0'; x.fill(); [['#6a4a88', 0.52, 0.09, 0.03], ['#4a4478', 0.6, 0.06, 0.045], ['#2f4a5a', 0.7, 0.05, 0.03], ['#234a3a', 0.8, 0.03, 0.05]].forEach(([q, y, a, f], i) => { x.fillStyle = q as string; for (let X = 0; X < W; X++) { const v = H * (y as number) - Math.sin(X * (f as number) + i * 2) * H * (a as number) - Math.sin(X * (f as number) * 2.7 + i) * H * (a as number) * 0.4; x.fillRect(X, Math.round(v), 1, H); } }); return c; }; })();
let tt = 0; const tp = Array.from({ length: 26 }, (_, i) => ({ x: (i * 0.618) % 1, y: (i * 0.37) % 1, s: 0.4 + ((i * 0.77) % 1) })), pal = [9, 6, 3, 1043, 60, 212].map(i => SPECIES[(i - 1) % SPECIES.length].id);
function drawTitle(dt: number) { tt += dt; const { W, H } = app; cx.drawImage(hill(W, H), 0, 0); for (const p of tp) { const q = (p.y + tt * 0.00003 * p.s) % 1; cx.fillStyle = `rgba(255,240,180,${Math.sin(q * 3.14) * 0.9})`; cx.fillRect(Math.round(((p.x + Math.sin(tt / 2200 + p.s * 9) * 0.02 + 1) % 1) * W), Math.round(H - q * H), 2, 2); } const n = Math.min(pal.length, Math.max(3, Math.floor(W / 76))); for (let i = 0; i < n; i++) { const wide = W > H * 1.3 && n >= 4, u = (i + 0.5) / n, X = (wide ? (u < 0.5 ? u * 0.62 : 1 - (1 - u) * 0.62) : u) * W - 32, Y = H * 0.86 - 58 + Math.sin(tt / 600 + i * 1.3) * 1.5 + (i % 2) * 8; cx.drawImage(creatureSprite(pal[i], { flip: i < n / 2, blink: Math.floor(tt / 110 + i * 13) % 47 === 0 }), Math.round(X), Math.round(Y)); } }
/* ---------- Hauptschleife ---------- */
let last = performance.now(), acc = 0, fr = 0, ft = 0;
function frame(now: number) {
  requestAnimationFrame(frame); const roh = now - last, dt = Math.min(100, roh); last = now; try {
    if (app.battle) { const t0 = performance.now(); app.battle.update(dt); app.battle.draw(cx); leistung.bild(roh, performance.now() - t0); } else if (app.world && app.playing) { app.world.update(dt); if (app.world) { app.world.draw(cx, app.W, app.H); } } else drawTitle(dt);
    if (app.playing && S) { acc += dt; S.playtime += dt / 1000; if (!app.battle && !windowsOpen()) S.clock += dt / 1000; if (acc > 1000) { acc = 0; refreshTimed(); if (!app.battle && !app.busy) { checkAch(); if (now - lastSave > 60000) app.autosave('Zeit'); } } } if (fr % 6 === 0) drawHud(); fr++; if (settings.fps) { ft += dt; if (!fps.isConnected) ui().append(fps); if (fr % 30 === 0) { fps.textContent = `${Math.round(30000 / ft)} B/s · ${app.W}×${app.H}`; ft = 0; } } else if (fps.isConnected) fps.remove();
  } catch (e) { if (errs++ < 5) logError('Bild', e); }
}
let errs = 0;
/* ---------- Maus: Klick in die Welt ---------- */
cv.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' && isTouch()) return; const w = app.world; if (!w || !app.playing || app.battle || app.busy || windowsOpen()) return; const r = cv.getBoundingClientRect(), [ox, oy] = w.cam(app.W, app.H); const c = { x: Math.floor((((e.clientX - r.left) / r.width) * app.W + ox) / 16), y: Math.floor((((e.clientY - r.top) / r.height) * app.H + oy) / 16) }; w.walkTo(c.x, c.y); });
/* ---------- Start ---------- */
setUiMode(() => !app.playing || !!app.battle || !!app.busy); loadSettings(); initInput(); resize(); applySettings(false);
void title();
requestAnimationFrame(frame);
/** Prüfzugang für automatische Tests */
(window as any).lumoria = { spielen: async (id: string) => (await import('./ui/minispiele')).spielen(id as never), leistung: { berichte, test: async () => (await import('./ui/leistungstest')).leistungstest() }, app, held, get settings() { return settings; }, get S(): State { return S; }, run, save: () => save(S), maps: allMapIds, getMap, battle: fight, make: makeMon, story: STORY, moves: MOVE_LIST, types: (id: number) => SPECIES[id - 1].types, name: (id: number) => SPECIES[id - 1].name, battleCfg, addMon, items: Object.keys(ITEMS), fix: (m: Mon) => healMon(m), maxHp, kapitel: KAPITEL, titanen: ECHOS, geheime: GEHEIME, cups: CUPS, cup: async (id: string) => (await import('./ui/cups')).cupRun(CUPS.find(c => c.id === id)!, (l, o) => say(l, 'Leitung', null, o)), expFor: (sp: number, lv: number) => expFor(SPECIES[sp - 1], lv) };
