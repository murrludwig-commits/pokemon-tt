/**
 * Automatischer Durchlauf im echten Browser. Aufruf: npm run e2e [-- Szenario …]
 * Braucht einen laufenden Server (npm run dev oder npm run preview; Adresse über URL=…).
 */
import { writeFileSync } from 'node:fs';
import { open } from './driver.mjs';
const out = [], fail = [];
const ok = (s, t, v, extra = '') => { out.push({ szenario: s, pruefung: t, ok: !!v }); if (!v) fail.push(`${s}: ${t} ${extra}`); };
const begin = async o => { const g = await open(o); await g.p.newGame(); await g.p.settle(); await g.p.fast(); await g.p.talkTo('r1t0:labor', 'prof'); await g.p.settle(['Ja, ', 'Nein']); return g; };
/** Starkes Team und Fortschritt bis vor einen Abschnitt der Geschichte */
const boost = (p, upTo = 1) => p.evaluate(upTo => {
  const L = window.lumoria, S = L.S; S.party = [1040, 1036, 1030, 3, 6, 9].map(sp => { const m = L.make(sp, 100); m.iv = m.iv.map(() => 31); m.ev = m.ev.map(() => 85); const ty = L.types(sp); const mv = L.moves.filter(v => v.pow >= 70 && v.pow <= 100 && v.acc >= 95 && !v.fx.rch && !v.fx.chg && !v.fx.rec); m.moves = [...mv.filter(v => ty.includes(v.type)).slice(0, 2), ...mv.filter((v, i) => i % 23 === sp % 23)].slice(0, 4).map(v => ({ id: v.id, pp: v.pp })); L.fix(m); return m; }); S.story = upTo; const st = L.story;
  for (let i = 0; i < upTo; i++) { const g = st[i].goal; if (g.startsWith('badge:')) S.badges.push(g.slice(6)); if (g.startsWith('champ:')) S.champs.push(+g.slice(6)); for (const [it, n] of st[i].reward ?? []) S.bag[it] = (S.bag[it] ?? 0) + n; } S.badges = [...new Set(S.badges)]; S.money = 500000;
}, upTo);
const heal = p => p.evaluate(() => lumoria.S.party.forEach(m => lumoria.fix(m)));

const story = (part, half = 0) => async () => {
  const s = `Geschichte ${part}${half ? (half === 1 ? 'a' : 'b') : ''}`, { b, p, errs } = await begin(); const idx = await p.evaluate(r => { const st = lumoria.story; const a = st.findIndex((x, i) => i > 0 && x.region === r && i < 66), z = st.findIndex((x, i) => i >= a && x.region !== r); return [a, r === 6 ? st.length - 1 : r === 5 ? st.findIndex(x => x.id === 'nullherz') : z]; }, part);
  if (part === 6) idx[0] = await p.evaluate(() => lumoria.story.findIndex(x => x.id === 'nullherz')); const mid = (idx[0] + idx[1]) >> 1; if (half === 1) idx[1] = mid; if (half === 2) idx[0] = mid; await boost(p, idx[0]); p.assist = true;
  for (let i = idx[0], tries = 0; i < idx[1];) {
    await heal(p); const st = await p.evaluate(i => { const q = lumoria.story[i]; return { id: q.id, map: q.map, goal: q.goal, title: q.title, npc: q.npc?.name }; }, i);
    try {
      if (st.goal === 'scene') await p.talkTo(st.map, 'story');
      else if (st.goal.startsWith('badge')) { const [, r, k] = st.goal.split(':'); await p.evaluate(([r, k]) => { const w = lumoria.app.world; w.go(`r${r}t${k}:gym`); for (const n of w.npcs) if (n.role === 'trainer') { lumoria.S.beaten[n.id] = 1; } w.go(`r${r}t${k}:gym`); }, [r, k]); await p.talkTo(`r${r}t${k}:gym`, 'leiter'); }
      else if (st.goal.startsWith('champ')) await p.talkTo(st.map, 'liga');
      else await p.talkTo(st.map, 'weltstadion');
    } catch (e) { ok(s, `${st.title}: Figur erreichbar`, false, e.message); break; }
    const fin = await p.settle(['Ja', 'Ich bin bereit', 'Weiter zum', 'Annehmen', 'Kampf'], 120000); const now = await p.evaluate(() => lumoria.S.story);
    if (now > i) { ok(s, `Abschnitt „${st.title}“ spielbar`, true); i = now; tries = 0; } else if (++tries > 2 || !fin) { ok(s, `Abschnitt „${st.title}“ spielbar`, false, fin ? 'kein Fortschritt' : 'hängt: ' + (await p.evaluate(() => document.querySelector('#ui')?.innerText.slice(0, 300)))); await p.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/e2e-${part}.png` }); break; }
  }
  ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};

const services = half => async () => {
  const s = 'Dienste ' + half, { b, p, errs } = await begin(); await boost(p, 68); p.assist = true; await p.evaluate(() => { const S = lumoria.S; for (let i = 0; i < 20; i++) S.box?.[0]; for (let i = 1; i < 300; i++) S.caught[i] = S.seen[i] = 1; Object.assign(S.bag, { nugget: 9, fossil1: 1 }); for (const m of lumoria.maps()) S.visited[m.split(':')[0]] = 1; });
  const all = await p.evaluate(() => { const o = new Map(); for (const id of lumoria.maps()) for (const n of lumoria.getMap(id).npcs) if (!['trainer', 'wache'].includes(n.role) && !o.has(n.role)) o.set(n.role, id); return [...o]; }); const L = all.filter((_, i) => i % 3 === half);
  for (const [role, map] of L) {
    let bad = ''; const before = errs.length; for (let k = 0; k < 3 && !bad; k++) {
      await heal(p); try { await p.talkTo(map, role); } catch (e) { bad = e.message; break; }
      const t = Date.now(); let n = 0, idle = 0; while (Date.now() - t < 14000) {
        const r = await p.evaluate(([k, n]) => { const vis = e => e && e.offsetParent !== null && !e.disabled; const d = document.querySelector('#dialog'); if (d) { const o = [...d.querySelectorAll('.opts button')]; if (o.length) o[Math.min(o.length - 1, n > 22 ? o.length - 1 : (k + (n >> 2)) % o.length)].click(); else d.click(); return 1; }
          const w = [...document.querySelectorAll('.fenster')].pop(); if (w) { const close = w.querySelector('header button'), B = [...w.querySelectorAll('main button')].filter(vis); if (n > 26 || !B.length) { (close ?? B[B.length - 1])?.click(); return 1; } B[(k * 7 + n * 3) % B.length].click(); return 1; }
          const c = [...document.querySelectorAll('#kommando .kn button:not(:disabled)')]; if (c.length) { (c.find(b => b.classList.contains('att')) ?? c[0]).click(); return 1; } const e = document.querySelector('.evo button'); if (e) { e.click(); return 1; } return 0; }, [k, n]);
        if (r) { n++; idle = 0; } else { const busy = await p.evaluate(() => !!lumoria.app.busy || !!lumoria.app.battle); if (!busy && ++idle > 3) break; } await p.waitForTimeout(25); if (await p.evaluate(() => !!lumoria.app.battle)) await p.settle(['Ja', 'Weiter', 'Kampf'], 120000);
      }
      if (await p.evaluate(() => !!lumoria.app.busy)) { await p.settle(['Nein', 'Auf Wiedersehen', 'Zurück'], 15000); if (await p.evaluate(() => !!lumoria.app.busy)) bad = 'hängt: ' + (await p.evaluate(() => document.querySelector('#ui')?.innerText.slice(0, 200))); }
    }
    ok(s, `Rolle „${role}“ (${map}) bedienbar`, !bad && errs.length === before, bad + errs.slice(before, before + 2).join(' | ')); if (bad) break;
  }
  await b.close();
};

const battles = async () => {
  const s = 'Kämpfe', { b, p, errs } = await begin(); await boost(p, 30);
  for (const [kind, size, o] of [['wild', 1, {}], ['wild', 2, {}], ['wild', 3, {}], ['trainer', 2, {}], ['arena', 1, {}], ['liga', 1, {}], ['turnier', 2, {}], ['boss', 1, { boss: true }]]) for (const weather of kind === 'wild' ? ['regen', 'sonne', 'sandsturm', 'schnee', 'nebel', 'gewitter'].slice(0, size === 1 ? 6 : 1) : [null]) {
    await heal(p); await p.evaluate(([kind, size, weather]) => { const L = lumoria; L.S.bag.prismakern = 1; const cfg = L.battleCfg(kind, { party: Array.from({ length: size + (kind === 'trainer' ? 1 : 0) }, (_, i) => L.make(40 + size * 9 + i * 50, 45)), name: 'Test', ai: 3 }, { size, weather }); L.run(() => L.battle(cfg)).then(() => 0); }, [kind, size, weather]);
    await p.waitForTimeout(100); const f = await p.settle(['Kampf', 'Nein'], 40000); ok(s, `${kind} ${size}er${weather ? ' bei ' + weather : ''} läuft bis zum Ende`, f && !errs.length, errs[0] ?? 'hängt'); if (!f) break;
  }
  await p.evaluate(() => { const L = lumoria; L.S.bag.meisterprisma = 3; L.S.party = L.S.party.slice(0, 2); const cfg = L.battleCfg('wild', { party: [L.make(31, 12)], name: '' }); L.run(() => L.battle(cfg)); }); await p.waitForSelector('#kommando button:has-text("Tasche")', { timeout: 20000 }); const n0 = await p.evaluate(() => lumoria.S.party.length); await p.click('#kommando button:has-text("Tasche")'); await p.waitForTimeout(200); await p.click('.fenster main button:has-text("Urprisma"), .fenster main button:has-text("Meisterprisma"), .fenster main button:has-text("prisma")'); await p.settle(['Nein'], 30000);
  ok(s, 'Fang über die Tasche landet im Team', (await p.evaluate(() => lumoria.S.party.length)) === n0 + 1 || (await p.evaluate(() => !!lumoria.S.caught[31])));
  await p.evaluate(() => { const L = lumoria; const cfg = L.battleCfg('wild', { party: [L.make(31, 12)], name: '' }); L.run(() => L.battle(cfg)); }); await p.waitForSelector('#kommando button:has-text("Flucht")', { timeout: 20000 }); await p.click('#kommando button:has-text("Flucht")'); ok(s, 'Flucht beendet den Kampf', await p.settle([], 20000));
  await p.evaluate(() => { const L = lumoria, m = L.make(4, 15); L.S.party.unshift(m); const cfg = L.battleCfg('wild', { party: [L.make(300, 40)], name: '' });  L.run(() => L.battle(cfg)); }); await p.settle(['Ja', 'Kampf'], 40000);
  ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};

const evolution = async () => {
  const s = 'Entwicklung', { b, p, errs } = await begin();
  // Entwicklung nach dem Kampf: einmal bestätigen, einmal abbrechen
  for (const take of [true, false]) {
    await p.evaluate(() => { const L = lumoria, m = L.make(4, 30); m.moves = [{ id: 'wuchtschlag', pp: 15 }]; L.fix(m); L.S.party = [m]; m.exp = L.expFor(4, 31) - 1; L.run(() => L.battle(L.battleCfg('wild', { party: [L.make(22, 5)], name: '' }))); });
    for (let i = 0; i < 900 && !(await p.$('.evo button')); i++) { await p.step(['#evo', 'Kampf', 'Nein']); await p.waitForTimeout(20); }
    const has = await p.$('.evo button'); ok(s, `Entwicklungsfrage erscheint (${take ? 'Ja' : 'Nein'})`, has, await p.evaluate(() => JSON.stringify([lumoria.S.party.map(m => [m.sp, m.lv, m.hp, m.exp]), lumoria.app.busy, lumoria.S.map, document.querySelector('#ui').innerText.slice(0, 200)]))); if (!has) continue;
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/evo.png' }); const B = await p.$$('.evo button'); await B[take ? 0 : B.length - 1].click(); await p.settle(['Nein'], 30000);
    const sp = await p.evaluate(() => lumoria.S.party[0].sp); ok(s, take ? 'Entwicklung bestätigt' : 'Entwicklung abgebrochen', take ? sp === 5 : sp === 4, 'Art ' + sp);
  }
  ok(s, 'keine Laufzeitfehler', !errs.length, errs[0]); await b.close();
};

const menus = async () => {
  const s = 'Menüs', { b, p, errs } = await begin(); await boost(p, 50); await p.evaluate(() => { const L = lumoria, S = L.S; for (let i = 1; i < 400; i++) { S.seen[i] = 1; if (i % 2) S.caught[i] = 1; } for (let i = 0; i < 70; i++) L.addMon(L.make(1 + ((i * 13) % 1000), 5 + i)); L.items.forEach(i => { S.bag[i] = 3; }); });
  for (const name of ['Team', 'Lumidex', 'Tasche', 'Karte', 'Missionen', 'Trainerkarte', 'Sammlungen', 'Erfolge', 'Einstellungen', 'Speichern', 'Hilfe']) {
    const e0 = errs.length; await p.evaluate(() => document.querySelector('#hud button:last-of-type').click()); await p.waitForTimeout(80); const btn = await p.$(`.menue button:has-text("${name}")`); if (!btn) { ok(s, `Menüpunkt ${name}`, false, 'fehlt'); await p.keyboard.press('Escape'); continue; } await btn.click(); await p.waitForTimeout(120); const len = await p.evaluate(() => [...document.querySelectorAll('.fenster')].pop()?.innerText.length ?? 0); let clicks = 0;
    for (let n = 0; n < 60; n++) { const r = await p.evaluate(n => { const d = document.querySelector('#dialog'); if (d) { const o = [...d.querySelectorAll('.opts button')]; (o[o.length - 1] ?? d).click(); return 1; } const w = [...document.querySelectorAll('.fenster')].pop(); if (!w || w.classList.contains('menue')) return 0; const B = [...w.querySelectorAll('main button:not(:disabled), main select, main input[type=range], main input[type=checkbox]')].filter(e => e.offsetParent !== null && !/titel|löschen|Laden|Freilassen/i.test(e.textContent)); if (!B.length || (document.querySelectorAll('.fenster').length > 2 && n % 4 === 3)) { w.querySelector('header button')?.click(); return 1; } const e = B[(n * 11) % B.length]; if (e.tagName === 'SELECT') { e.selectedIndex = (n * 5) % e.options.length; e.dispatchEvent(new Event('change', { bubbles: true })); } else e.click(); return 1; }, n); if (!r) break; clicks++; await p.waitForTimeout(20); }
    for (let n = 0; n < 20; n++) { const m = await p.evaluate(() => { const d = document.querySelector('#dialog'); if (d) { const o = [...d.querySelectorAll('.opts button')]; (o[o.length - 1] ?? d).click(); return 1; } const w = [...document.querySelectorAll('.fenster')].pop(); if (!w) { const h = document.querySelector('.menue .haupt'); if (h) { h.click(); return 1; } return 0; } (w.querySelector('header button') ?? w.querySelector('main button:last-of-type'))?.click(); return 1; }); if (!m) break; await p.waitForTimeout(30); }
    if (!(await p.evaluate(() => lumoria.app.playing))) { ok(s, `Menüpunkt ${name} bleibt im Spiel`, false); break; }
    await p.evaluate(() => { lumoria.settings.textSpeed = 3; lumoria.settings.battleAnim = false; }); ok(s, `Menüpunkt ${name} hat Inhalt und reagiert (${clicks} Bedienungen)`, len > 30 && clicks > 0 && errs.length === e0, `Länge ${len} ` + errs.slice(e0, e0 + 2).join(' | '));
  }
  await b.close();
};

const saving = async () => {
  const s = 'Speichern', { b, p, errs } = await begin(); await p.evaluate(async () => { const S = lumoria.S; S.money = 4321; S.name = 'Prüfung'; lumoria.app.world.go('r1t1'); await lumoria.save(); }); await p.reload(); await p.waitForSelector('#titel nav button:has-text("Fortsetzen")'); await p.click('#titel nav button:has-text("Fortsetzen")'); await p.waitForFunction(() => lumoria.app.playing); const r = await p.evaluate(() => [lumoria.S.name, lumoria.S.money, lumoria.S.map, lumoria.S.party.length]); ok(s, 'Fortsetzen nach Neuladen stellt den Stand her', r[0] === 'Prüfung' && r[1] === 4321 && r[2] === 'r1t1' && r[3] === 1, JSON.stringify(r));
  await p.evaluate(() => { lumoria.S.money = 777; lumoria.app.world.go('r1t0'); }); await p.waitForTimeout(700); const c = p.context(); const p2 = await c.newPage(); await p.close({ runBeforeUnload: false }); await p2.goto(process.env.URL || 'http://localhost:5199/'); await p2.click('#titel nav button:has-text("Fortsetzen")'); await p2.waitForFunction(() => lumoria.app.playing); ok(s, 'Autosave überlebt das Schließen des Tabs', (await p2.evaluate(() => lumoria.S.money)) === 777); ok(s, 'keine Laufzeitfehler', !errs.length, errs[0]); await b.close();
};

const touch = (name, w, h) => async () => {
  const s = `Touch ${name}`, { b, p, errs } = await begin({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
  await p.evaluate(() => lumoria.app.world.go('r1t0')); await p.waitForTimeout(500); const j = await p.$('#joy'); ok(s, 'Steuerkreuz sichtbar', j && (await j.isVisible())); const x0 = await p.evaluate(() => [lumoria.app.world.p.x, lumoria.app.world.p.y]);
  if (j) { const q = await j.boundingBox(), cdp = await p.context().newCDPSession(p), cx = q.x + q.width / 2, cy = q.y + q.height / 2; await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx + 45, y: cy }] }); await p.waitForTimeout(900); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300); }
  const x1 = await p.evaluate(() => [lumoria.app.world.p.x, lumoria.app.world.p.y]); ok(s, 'Steuerkreuz bewegt die Figur', x1[0] > x0[0], JSON.stringify([x0, x1]));
  await p.settle(); await p.waitForTimeout(300);
  { const cdp = await p.context().newCDPSession(p), T = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] }), W = p.viewportSize(), J = await (await p.$('#joy')).boundingBox(), X = J.x + J.width / 2, Y = J.y + J.height / 2, pos = () => p.evaluate(() => { const q = lumoria.app.world.p; return [q.x, q.y, q.dir]; }), spot = () => p.evaluate(() => { const w = lumoria.app.world, m = w.m; for (let y = 4; y < m.h - 4; y++) for (let x = 4; x < m.w - 5; x++) { let ok = true; for (let b = -2; b <= 2; b++) for (let a = -2; a <= 3; a++) if (!w.freeAt(x + a, y + b) || m.warps.some(q => q.x === x + a && q.y === y + b)) ok = false; if (ok) { w.npcs = []; w.go(m.id, x, y); w.npcs = []; return true; } } return false; });
    await p.settle(); await spot(); const a = await pos(); await T('touchStart', X + J.width * 0.62, Y - 10); await p.waitForTimeout(350); await T('touchEnd'); await p.waitForTimeout(250); const b = await pos(); ok(s, 'Steuerkreuz: rechts daneben tippen läuft auch nach rechts', b[0] > a[0], JSON.stringify([a, b]));
    await spot(); await T('touchStart', X, Y); await T('touchMove', X + 40, Y); await p.waitForFunction(() => lumoria.app.world.p.moving); const wait = p.evaluate(() => new Promise(r => { let t0 = 0; const on = () => { t0 ||= performance.now(); }; addEventListener('pointermove', on, { capture: true }); const f = () => { if (t0 && lumoria.app.world.p.dir === 0) r(Math.round(performance.now() - t0)); else requestAnimationFrame(f); }; f(); setTimeout(() => r(-1), 2000); })); await p.waitForTimeout(30); await T('touchMove', X + 4, Y + J.height * 0.36); const lag = await wait; await T('touchEnd'); ok(s, 'Richtungswechsel im Laufen kommt schnell an', lag >= 0 && lag < 190, lag + ' ms'); console.log(`${s}: Richtungswechsel nach ${lag} ms`); await p.waitForTimeout(300); }
   await p.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/t-${w}-welt.png` });
  const wide = async t => ok(s, `${t} passt in die Breite`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll('.fenster main')].every(m => m.scrollWidth <= m.clientWidth + 1)));
  await p.settle(); // ein laufendes Jahresfest kann hier sein Geschenk überreichen
  await p.tap('#hud button:has-text("Menü")'); await p.waitForTimeout(250); await p.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/t-${w}-menue.png` }); for (const t of ['Lumidex', 'Tasche', 'Karte', 'Trainerkarte', 'Einstellungen', 'Team']) { await p.tap(`.menue button:has-text("${t}")`); await p.waitForTimeout(250); await wide(t); await p.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/t-${w}-${t}.png` }); await p.tap('.fenster header button'); await p.waitForTimeout(80); } await p.tap('.menue .haupt');
  await p.evaluate(() => { const L = lumoria; L.S.party[0].hp = 21; L.run(() => L.battle(L.battleCfg('wild', { party: [L.make(22, 3)], name: '' }))); }); await p.waitForSelector('#kommando button:has-text("Kampf")', { timeout: 20000 }); await p.waitForTimeout(300); await p.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/t-${w}-kampf.png` }); await p.tap('#kommando button:has-text("Kampf")'); await p.waitForTimeout(150); await p.screenshot({ path: `${process.env.SHOTS ?? '/tmp'}/t-${w}-att.png` }); ok(s, 'Attacken liegen im Bild', await p.evaluate(() => [...document.querySelectorAll('#kommando button')].every(e => { const r = e.getBoundingClientRect(); return r.bottom <= innerHeight + 1 && r.right <= innerWidth + 1 && r.height >= 30; }))); ok(s, 'Kampf per Tippen spielbar', await p.settle(['Kampf', 'Nein'], 30000));
  ok(s, 'keine Laufzeitfehler', !errs.length, errs[0]); await b.close();
};

const liga5 = async () => {
  const s = 'Welten-Liga', { b, p, errs } = await begin(); await boost(p, await p.evaluate(() => lumoria.story.findIndex(x => x.id === 'liga5'))); p.assist = true; const n = await p.evaluate(() => lumoria.S.story); let seen = 0;
  for (let t = 0; t < 4 && (await p.evaluate(() => lumoria.S.story)) === n; t++) { await p.talkTo('r5t9:liga', 'liga'); const f = await p.settle(['Ja', 'Ich bin bereit', 'Weiter zum', 'Kampf'], 100000); seen++; if (process.env.LOG) console.log(t, f, await p.evaluate(() => [lumoria.S.map, JSON.stringify(lumoria.S.stats), document.querySelector('#ui').innerText.slice(0, 150)])); }
  ok(s, 'Fünf Kämpfe in Folge bis zum Champion', (await p.evaluate(() => lumoria.S.champs.includes(5))), seen + ' Versuche'); ok(s, 'keine Laufzeitfehler', !errs.length, errs[0]); await b.close();
};

/** Alle Kapitel der Organisationen einschließlich ihrer Wachen, je Lauf ein Teil */
const saga = teil => async () => {
  const s = `Kapitel ${teil}`, { b, p, errs } = await begin(); await boost(p, await p.evaluate(() => lumoria.story.length - 1)); await p.evaluate(() => { const S = lumoria.S; S.flags.finale = 1; for (const x of lumoria.story) S.flags['szene:' + x.id] = 1; for (const i of ['axt', 'hammer', 'surfbrett', 'kletter', 'taucher', 'laterne']) S.bag[i] = 1; }); p.assist = true; const L = await p.evaluate(() => lumoria.kapitel.map(k => [k.id, k.map, k.title, k.org])), orgs = { a: ['wurzel', 'kartell'], b: ['konsortium', 'riss'], c: ['forte', 'stille'] }[teil];
  for (const [id, map, title, org] of L) { if (!orgs.includes(org)) { continue; } await heal(p); try { await p.evaluate(m => { lumoria.app.world.go(m); for (const n of lumoria.app.world.npcs) if (n.role === 'trainer') { n.beaten = true; lumoria.S.beaten[n.id] = 1; } }, map); const w = await p.evaluate(() => lumoria.app.world.npcs.filter(n => n.role === 'orga').map(n => n.id)); if (w.length) { await p.talkTo(map, w[0]); await p.settle(['Kampf'], 60000); ok(s, `Wache bei „${title}“ besiegt`, await p.evaluate(i => !!lumoria.S.beaten[i], w[0])); } await heal(p); await p.talkTo(map, 'kap:' + id); } catch (e) { ok(s, `${title}: Figur erreichbar`, false, e.message); break; } const f = await p.settle(['Ja', 'Kampf'], 120000), d = await p.evaluate(i => !!lumoria.S.flags['kap:' + i], id); ok(s, `Kapitel „${title}“ spielbar`, d, f ? 'nicht abgeschlossen' : 'hängt'); if (!d) break; }
  if (teil === 'c') { ok(s, 'Band der Ersten erhalten', await p.evaluate(() => lumoria.S.bag.urband > 0)); ok(s, 'Portal zur Verklungenen Stadt', await p.evaluate(() => { const w = lumoria.app.world; w.go('r6z'); return w.m.warps.some(q => q.to === 'r6v'); })); }
  ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};
const geheim = async () => {
  const s = 'Geheimes', { b, p, errs } = await begin(); await boost(p, await p.evaluate(() => lumoria.story.length - 1)); await p.evaluate(() => { const S = lumoria.S; S.flags.finale = S.flags.weltmeister = S.flags.einklang = 1; for (let i = 1; i <= 400; i++) S.caught[i] = 1; for (const i of ['axt', 'hammer', 'surfbrett', 'kletter', 'taucher', 'laterne', 'titanensiegel', 'elementkristall']) S.bag[i] = 1; S.clock = Math.floor(S.clock / 1440) * 1440 + 1430; }); p.assist = true;
  for (const [id, map, name] of await p.evaluate(() => lumoria.titanen.map(e => [e.id, e.map, e.name]))) for (let t = 0; t < 3; t++) { if (t && (await p.evaluate(i => !!lumoria.S.flags['echo:' + i], id))) break; await heal(p); await p.evaluate(m => { const w = lumoria.app.world; w.go(m); w.npcs = []; const l = w.legend; if (l) { const q = [[0, 1, 2], [0, -1, 0], [-1, 0, 3], [1, 0, 1]].find(([a, c]) => w.freeAt(l.x + a, l.y + c, true)); w.go(m, l.x + q[0], l.y + q[1], q[2]); w.npcs = []; } }, map); await p.waitForTimeout(80); await p.keyboard.press('KeyE'); await p.waitForTimeout(80); await p.settle(['Ich bin bereit', 'Kampf'], 60000); if (t < 2 && !(await p.evaluate(i => !!lumoria.S.flags['echo:' + i], id))) continue; ok(s, `Titan ${name} erscheint und ist besiegbar`, await p.evaluate(i => !!lumoria.S.flags['echo:' + i], id)); }
  for (const [id, map, name] of await p.evaluate(() => lumoria.geheime.map(g => [g.id, g.map, g.name]))) { let done = false; for (let t = 0; t < 4 && !done; t++) { await heal(p); await p.evaluate(i => { const S = lumoria.S; S.clock = Math.floor(S.clock / 1440) * 1440 + 1430; delete S.flags['geheimTag:' + i]; lumoria.app.world.go('r1t1'); }, id); try { await p.talkTo(map, 'geheim:' + id); } catch (e) { ok(s, `${name} erscheint`, false, e.message); break; } await p.settle(['Annehmen', 'Kampf'], 90000); done = await p.evaluate(i => !!lumoria.S.flags['geheim:' + i], id); } ok(s, `Geheimer Champion ${name} ist besiegbar`, done); }
  ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};
const wettbewerbe = (von, bis) => async () => {
  const s = `Wettbewerbe ${von + 1}–${bis}`, { b, p, errs } = await begin(); await boost(p, await p.evaluate(() => lumoria.story.length - 1)); await p.evaluate(() => { const S = lumoria.S; S.flags.finale = S.flags.weltmeister = S.flags['geheim:holm'] = 1; lumoria.app.world.go('r1t8:kampfarena'); }); p.assist = true;
  for (const [id, name] of (await p.evaluate(() => lumoria.cups.map(c => [c.id, c.name]))).slice(von, bis)) { let r = null; for (let t = 0; t < 4 && r !== true; t++) { await heal(p); await p.evaluate(i => { window.__cup = null; lumoria.run(async () => { window.__cup = await lumoria.cup(i); }); }, id); await p.settle(['Antreten', 'Zum ersten Kampf', 'Zur Siegerehrung', 'Weiter', 'Kampf'], 120000); r = await p.evaluate(() => window.__cup); if (r === null) break; } ok(s, `${name}: Turnierbaum bis zum Sieg spielbar`, r === true, String(r)); }
  ok(s, 'Siege und Punkte gespeichert', await p.evaluate(() => lumoria.S.stats.cups > 2 && Object.values(lumoria.S.ranks).some(x => x > 0))); ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};
const verwandlung = async () => {
  const s = 'Verwandlungen', { b, p, errs } = await begin(); await boost(p, 60); await p.evaluate(() => { const S = lumoria.S; for (const i of ['prismakern', 'titanensiegel', 'elementkristall', 'urband']) S.bag[i] = 1; });
  for (const [k, sp, form] of [['Resonanz', 3, 'resonanz'], ['Titanform', 6, 'titan'], ['Elementarform', 9, 'kristall_'], ['Einklang', 0, 'einklang']]) { await p.evaluate(sp => { const L = lumoria, N = n => { for (let i = 1; i <= 1044; i++) { const m = L.make(i, 5); if (L.name(i) === n) return i; } }; L.S.party = sp ? [L.make(sp, 100)] : [L.make(N('Aurelion'), 100), L.make(N('Nihilith'), 100)]; L.S.party.forEach(L.fix); L.run(() => L.battle(L.battleCfg('trainer', { party: [L.make(300, 60), L.make(420, 60)], name: 'Test', ai: 2 }))); }, sp); await p.waitForSelector('#kommando button:has-text("Kampf")', { timeout: 30000 }); await p.click('#kommando button:has-text("Kampf")'); const kn = await p.$(`#kommando .verw:has-text("${k}")`); ok(s, `${k}: Schaltfläche vorhanden`, !!kn); if (!kn) { await p.settle([], 30000); continue; } await kn.click(); ok(s, `${k}: Vor- und Nachteil werden erklärt`, /\+ .*−/.test(await p.innerText('#kommando .text'))); await p.click('#kommando .att'); await p.waitForTimeout(60); const t = await p.waitForFunction(f => lumoria.S.party.some(m => (m.form ?? '').startsWith(f)), form, { timeout: 15000 }).then(() => true, () => false); ok(s, `${k}: Gestalt wechselt im Kampf`, t); await p.settle(['Kampf'], 60000); ok(s, `${k}: danach wieder normale Gestalt`, await p.evaluate(() => lumoria.S.party.every(m => !/resonanz|titan|kristall|einklang/.test(m.form ?? '')))); }
  await p.evaluate(() => { document.querySelectorAll('.menue').forEach(m => m.remove()); }); ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};
const raetsel = async () => {
  const s = 'Arenarätsel', { b, p, errs } = await begin(); await boost(p, 60); await p.evaluate(() => { lumoria.S.badges = []; }); const seen = {};
  for (let r = 1; r <= 5; r++) for (let k = 1; k <= 8; k++) for (const sec of [0, 1]) { const q = await p.evaluate(([r, k, sec]) => { const w = lumoria.app.world; w.go(`r${r}t${k}:gym`); w.npcs = []; const R = w.plan()[sec]; return { p: R.p, sol: R.sol, knobs: R.knobs }; }, [r, k, sec]); if ((seen[q.p] ?? 0) >= 2 || ['eis', 'strom', 'tele'].includes(q.p)) continue; seen[q.p] = (seen[q.p] ?? 0) + 1;
    for (const i of q.sol) { const [x, y] = q.knobs[i]; await p.evaluate(([x, y]) => { const w = lumoria.app.world, z = [[0, 1, 2], [0, -1, 0], [-1, 0, 3], [1, 0, 1]].find(([a, c]) => w.freeAt(x + a, y + c)); w.p.x = w.p.fx = x + z[0]; w.p.y = w.p.fy = y + z[1]; w.p.dir = z[2]; w.p.moving = false; }, [x, y]); await p.waitForTimeout(40); await p.keyboard.press('KeyE'); await p.waitForTimeout(60); await p.settle(['Ja'], 8000); } ok(s, `${q.p} (${r}:${k}) öffnet das Tor`, await p.evaluate(c => lumoria.app.world.gateOpen(6 + c), sec)); }
  const rutsch = await p.evaluate(async () => { const w = lumoria.app.world, out = {}; for (let r = 1; r <= 5; r++) for (let k = 1; k <= 8; k++) { w.go(`r${r}t${k}:gym`); w.npcs = []; for (const R of w.plan()) { if (!['eis', 'strom', 'tele'].includes(R.p) || out[R.p]) continue; const t = R.tiles.find(q => q.k === R.p || (R.p === 'tele' && q.k === 'tele')); w.p.x = w.p.fx = t.x; w.p.y = w.p.fy = t.y; w.p.moving = false; w.p.dir = 2; const a = t.x + ',' + t.y; w.arrive(); await new Promise(r => setTimeout(r, 1500)); out[R.p] = a !== w.p.x + ',' + w.p.y || (R.p !== 'tele' && !w.p.moving); } } return out; }); for (const k of ['eis', 'strom', 'tele']) ok(s, `${k}: Feld bewegt die Figur`, rutsch[k]);
  ok(s, 'keine Laufzeitfehler', !errs.length, errs.slice(0, 3).join(' | ')); await b.close();
};
const ALL = { liga5, g1a: story(1, 1), g1b: story(1, 2), g2a: story(2, 1), g2b: story(2, 2), g3a: story(3, 1), g3b: story(3, 2), g4a: story(4, 1), g4b: story(4, 2), g5a: story(5, 1), g5b: story(5, 2), g6: story(6), sagaA: saga('a'), sagaB: saga('b'), sagaC: saga('c'), geheim, cupsA: wettbewerbe(0, 4), cupsB: wettbewerbe(4, 9), cupsC: wettbewerbe(9, 13), verwandlung, raetsel, d0: services(0), d1: services(1), d2: services(2), kampf: battles, evo: evolution, menue: menus, speichern: saving, hoch: touch('Hochformat', 390, 844), quer: touch('Querformat', 844, 390), tablet: touch('Tablet', 820, 1180) };
const want = process.argv.slice(2).filter(a => ALL[a]), voll = !want.length, Q = voll ? Object.keys(ALL) : [...want], t0 = Date.now(); const N = +(process.env.N || 4);
await Promise.all(Array.from({ length: N }, async () => { while (Q.length) { const k = Q.shift(), t = Date.now(); try { await ALL[k](); } catch (e) { ok(k, 'Szenario läuft durch', false, (e.stack || e.message).slice(0, 400)); } console.log(`${k}: ${((Date.now() - t) / 1000).toFixed(0)} s`); } }));
for (const f of fail) console.log('✗ ' + f); console.log(`${out.length - fail.length}/${out.length} Prüfungen bestanden in ${((Date.now() - t0) / 1000).toFixed(0)} s`);
if (process.env.ERGEBNIS) writeFileSync(process.env.ERGEBNIS, JSON.stringify(out)); if (voll) writeFileSync(new URL('../docs/e2e-ergebnis.json', import.meta.url), JSON.stringify({ gesamt: out.length, bestanden: out.length - fail.length, pruefungen: out }, null, 1)); process.exit(fail.length ? 1 : 0);
