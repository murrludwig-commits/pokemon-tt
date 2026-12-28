/** Steuert das Spiel im echten Browser über die Oberfläche – für automatische Durchläufe. */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
export const URL_ = process.env.URL || 'http://localhost:5199/';
export async function open(o = {}) {
  let pw; try { pw = require('playwright'); } catch { pw = require('/opt/node22/lib/node_modules/playwright'); }
  const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }); const c = await b.newContext({ viewport: { width: 1280, height: 720 }, ...o }); const p = await c.newPage(); p.setDefaultTimeout(10000);
  const errs = []; p.on('pageerror', e => errs.push('Seite: ' + (e.stack || e.message).slice(0, 500))); p.on('console', m => { if (m.type() === 'error') errs.push('Konsole: ' + m.text().slice(0, 500)); });
  await p.goto(URL_); await p.waitForSelector('#titel nav');
  /** Ein Bedienschritt: Dialog weiter, Auswahl nach Vorliebe, Kampfbefehl. Liefert false, wenn nichts zu tun war. */
  p.assist = false; // true: Team wird zwischendurch versorgt – prüft den Ablauf, nicht die Schwierigkeit
  p.step = (prefer = []) => p.evaluate(([prefer, assist]) => {
    if (assist) lumoria.S.party.forEach(m => { if (!lumoria.app.battle ? m.hp < lumoria.maxHp(m) : m.hp > 0 && m.hp < lumoria.maxHp(m) * 0.6) lumoria.fix(m); });
    const vis = e => e && e.offsetParent !== null, txt = e => e.textContent.trim(), pick = L => { for (const w of prefer) { const f = L.find(b => txt(b).startsWith(w)); if (f) return f; } return null; };
    const d = document.querySelector('#dialog'); if (d) { const o = [...d.querySelectorAll('.opts button')]; if (o.length) { (pick(o) ?? o.find(b => /^(Nein|Lieber nicht|Nicht)/.test(txt(b)) && /Spitznam/.test(d.textContent)) ?? o[0]).click(); return 'opt'; } d.click(); return 'dialog'; }
    const evo = document.querySelector('.evo button'); if (vis(evo) && prefer[0] === '#evo') return 'warten'; if (vis(evo)) { evo.click(); return 'evo'; }
    const win = [...document.querySelectorAll('.fenster')].pop(); if (win) { const w = [...win.querySelectorAll('main button:not(:disabled)')]; const f = pick(w) ?? (win.querySelector('header button') ? win.querySelector('header button') : w[0]); if (f) { f.click(); return 'fenster'; } }
    const k = [...document.querySelectorAll('#kommando .kn button:not(:disabled)')]; if (k.length) { const f = pick(k); if (f) { f.click(); return 'kampf'; } const att = k.filter(b => b.classList.contains('att')); if (att.length) { const s = b => (/▲/.test(txt(b)) ? 3 : /▼/.test(txt(b)) ? 1 : /✕/.test(txt(b)) ? 0 : 2); att.sort((a, b) => s(b) - s(a)); att[0].click(); return 'attacke'; } k[0].click(); return 'kampf'; }
    return false;
  }, [prefer, p.assist]);
  p.settle = async (prefer = [], max = 45000) => { max *= +(process.env.GEDULD || 2); const t = Date.now(); let idle = 0; while (Date.now() - t < max) { const r = await p.step(prefer); if (r) idle = 0; else { const busy = await p.evaluate(() => !!lumoria.app.busy || !!lumoria.app.battle); if (!busy && ++idle > 4) return true; } await p.waitForTimeout(18); } return false; };
  p.S = f => p.evaluate(f);
  p.newGame = async (name = 'Mika') => { await p.click('#titel nav button:has-text("Neues Spiel")'); await p.fill('#spielername', name); await p.click('text=Abenteuer beginnen'); await p.waitForFunction(() => window.lumoria.app.playing); await p.waitForTimeout(300); };
  p.fast = () => p.evaluate(async () => { const s = window.lumoria.settings; s.battleAnim = false; s.gfx3d = 0; s.textSpeed = 3; s.reduceMotion = true; });
  p.talkTo = async (map, find) => { const ok = await p.evaluate(([map, find]) => { const w = lumoria.app.world; if (w.m.id !== map) w.go(map); const n = w.npcs.find(n => n.id === find || n.role === find || n.name === find); if (!n) return false; for (const [d, x, y] of [[2, 0, 1], [0, 0, -1], [3, -1, 0], [1, 1, 0]]) if (w.freeAt(n.x + x, n.y + y)) { w.go(map, n.x + x, n.y + y, d); return true; } if (w.inside(n.x, n.y + 2)) { w.go(map, n.x, n.y + 2, 2); return true; } return false; }, [map, find]); if (!ok) throw new Error(`Figur ${find} auf ${map} nicht erreichbar`); await p.waitForTimeout(60); await p.keyboard.press('KeyE'); await p.waitForTimeout(80); };
  return { b, p, errs };
}
