import { TYPE_COLOR } from '../data/types';
import { app } from './ctx';
import { evoFx } from '../gfx/world-fx';
import { ramp } from '../gfx/pixel';
import { Transition } from './transition';
import type { Hall } from '../battle3d/arena';
import { BattleScene, learnMove, eggSprite } from './battle-scene';
import { Battle, Cfg } from '../battle/engine';
import { Trainer, champTrainer, eliteTrainer } from '../data/trainers';
import { S, stat, isNight, settings } from '../systems/state';
import { afterBattle, addMon, addItem, battleCfg, trainerCfg, foeTrainer, healAll, stage, advanceStory, fillName, weather, champion, checkAch, earn, legendMon } from '../systems/game';
import { findEvolution, evolve, condText } from '../systems/evolution';
import { Mon, makeMon, monName, monTypes, abilityOf, natureText, NATURES } from '../systems/creature';
import { speciesOf, Evo } from '../data/species';
import { ABILITIES } from '../data/abilities';
import { ITEMS } from '../data/items';
import { CAST, Line, Stage } from '../data/story';
import { STARTERS } from '../data/legends';
import { REGIONS } from '../data/regions';
import { areaOf } from '../world/world';
import { getMap } from '../world/mapgen';
import { creatureSprite } from '../gfx/creature-sprite';
import { portrait } from '../gfx/human';
import { white } from './battle-scene';
import { audio } from '../audio/audio';
import { bus, fmt } from '../core/util';
import { say, ask, askText, fade, wait, h, ui, openWin, copyCanvas, typ, registerLayer, toast, yes } from '../ui/dom';
export interface FightOpt { trainer?: Trainer; loseOk?: boolean; keepMusic?: boolean; color?: string; noMoney?: boolean; stay?: boolean }
/** Kompletter Kampf: Übergang, Szene, Abrechnung, Fang, Entwicklung, Niederlage. */
export async function fight(cfg: Cfg, o: FightOpt = {}): Promise<Battle> {
  const m = getMap(S.map), lv = new Map(S.party.map(p => [p.uid, p.lv])), biome = m.indoor ? 'stadt' : S.surf && m.biome !== 'wasser' ? 'kueste' : m.biome;
  const col = o.color ?? (m.style === 'gym' ? { neutral: '#8a7a5a' }[REGIONS[m.area.region - 1]?.gyms[(m.area.town ?? 1) - 1]?.type as 'neutral'] ?? '#5a6a9a' : '#6a5a9a');
  const st = m.style, gymT = st === 'gym' ? REGIONS[m.area.region - 1]?.gyms[(m.area.town ?? 1) - 1]?.type : undefined, hall: Hall = cfg.kind === 'liga' ? 'liga' : cfg.kind === 'arena' || st === 'gym' ? 'arena' : cfg.kind === 'turnier' ? 'stadion' : st === 'versteck' ? 'versteck' : m.indoor ? 'haus' : '';
  audio.sfx('ausruf'); const tr = new Transition(cfg.kind === 'boss' ? 'boss' : hall === 'arena' || hall === 'liga' ? 'arena' : o.trainer ? 'trainer' : 'wild', cfg.kind === 'boss' ? '#3a0c30' : '#241b3a'); await tr.cover();
  const sc = new BattleScene(cfg, { biome, indoor: m.indoor || m.style === 'versteck', trainer: o.trainer, color: col, region: m.area.region, hall, type: gymT ?? (o.trainer && cfg.kind === 'arena' ? speciesOf(cfg.foe.party[0].sp).types[0] : undefined), seed: S.map }); app.battle = sc; sc.resize(app.W, app.H); await sc.prepare(); void tr.reveal();
  const b = await sc.run(); const money = S.money, res = afterBattle(b, o.trainer);
  if (o.loseOk && res.lost) { S.money = money; res.lines = []; }
  if (o.trainer && b.over === 'win') { S.beaten[o.trainer.id] = Math.max(1, Math.round(S.clock)); bus.emit('trainerBeaten', { id: o.trainer.id, cls: o.trainer.cls, map: S.map }); }
  if (res.lines.length) { await sc.type(res.lines.join('\n')); await sc.click(); }
  const back = new Transition('zurueck'); await back.cover(380); { sc.destroy(); app.battle = null; if (res.lost && !o.loseOk && !o.stay) await blackout(); audio.ambient(''); app.world?.refreshMusic(); } await back.reveal(360);
  if (b.over === 'caught' && b.caughtMon) await caught(b.caughtMon);
  if (!res.lost || o.loseOk) for (const p of [...S.party]) if (p.egg === undefined && p.hp > 0 && p.lv > (lv.get(p.uid) ?? p.lv)) await tryEvolve(p);
  checkAch(); return b;
}
async function blackout() { app.world?.go(S.lastHeal, undefined, undefined, 0, true); toast('Du bist zum letzten Rastplatz zurückgekehrt. Dein Team ist geheilt.', '♥'); }
async function caught(m: Mon) {
  const sp = speciesOf(m.sp), l = sp.name; m.map = S.map.split(':')[0]; m.boss = undefined; const r = addMon(m); bus.emit('caught', { sp: m.sp, shiny: m.shiny, map: m.map }); if (sp.rarity >= 4) S.flags['leg:' + l] = 1; if (sp.tags.includes('boss')) S.flags['leg:' + l] = 1;
  if (r.neu) { audio.sfx('item'); await say([`${l} wurde neu im Lumidex eingetragen!`, sp.desc], 'Lumidex', creatureSprite(m.sp, { form: m.form, shiny: m.shiny })); }
  if (await yes(`Möchtest du ${l} einen Spitznamen geben?`, 'Spitzname vergeben', 'Nein, danke')) { const n = await askText('Spitzname für ' + l, l); if (n && n !== l) m.nick = n; }
  await say(r.where === 'Team' ? `${monName(m)} ist jetzt in deinem Team.` : `Dein Team ist voll. ${monName(m)} wartet in „${r.where}“.`);
}
/* ===== Entwicklung ===== */
const evoCtx = (trigger: 'level' | 'stein' | 'tausch', item?: string) => ({ trigger, item, night: isNight(), weather: weather(), biome: getMap(S.map).biome, region: areaOf(S.map).region, badges: S.badges.length });
export const evoFor = (m: Mon, trigger: 'level' | 'stein' | 'tausch' = 'level', item?: string): Evo | undefined => findEvolution(m, evoCtx(trigger, item));
export async function tryEvolve(m: Mon, trigger: 'level' | 'stein' | 'tausch' = 'level', item?: string): Promise<boolean> {
  const e = evoFor(m, trigger, item); if (!e) return false; const from = m.sp, name = monName(m), fc = speciesOf(from), tc = speciesOf(e.to);
  const a = copyCanvas(creatureSprite(from, { form: m.form, shiny: m.shiny, female: m.g === 'w' })), f2 = m.form && tc.forms.some(f => f.id === m.form) ? m.form : undefined, z = copyCanvas(creatureSprite(e.to, { form: f2, shiny: m.shiny, female: m.g === 'w' })), aw = copyCanvas(white(a, '#fff4d0')), zw = copyCanvas(white(z, '#fff4d0')); [z, zw, aw].forEach(c => (c.style.opacity = '0'));
  let ph = 0; const zf = evoFx([...new Set([...fc.types, ...tc.types])].map(q => '#' + ramp(TYPE_COLOR[q])[4].map(v => v.toString(16).padStart(2, '0')).join('')).concat('#fff2b0'), () => ph, settings.reduceMotion); const ray = copyCanvas(rays()); ray.className = 'strahl'; ray.style.opacity = '.0'; const t = h('div', { 'aria-live': 'polite' }, `Nanu? ${name} beginnt sich zu verändern!`), btn = h('div', { cls: 'reihe', style: 'justify-content:center' }), el = h('div', { cls: 'evo' }, h('div', { cls: 'buehne' }, ray, a, aw, z, zw, zf.el), t, btn); ui().append(el); const un = registerLayer(el); audio.play('entwicklung');
  const go = await new Promise<boolean>(ok => { const y = h('button', { cls: 'haupt', click: () => ok(true) }, `Zu ${tc.name} entwickeln`); btn.append(y, h('button', { click: () => ok(false) }, 'Abbrechen')); y.focus(); }); btn.replaceChildren();
  if (go) { t.textContent = `${name} entwickelt sich …`; audio.cry(from, fc.seed, fc.stage); const T = settings.reduceMotion ? 400 : 3000, t0 = performance.now(); ray.style.opacity = '.8'; await new Promise<void>(ok => { const st = () => { const k = (ph = Math.min(1, (performance.now() - t0) / T)); if (settings.reduceMotion) { a.style.opacity = String(1 - k); z.style.opacity = String(k); } else { a.style.opacity = k < 0.25 ? String(1 - k * 4) : '0'; const sw = Math.sin(k * k * 60) > 0, s1 = sw ? 1 : 0.55; aw.style.opacity = sw || k < 0.25 ? '1' : '0'; zw.style.opacity = !sw && k >= 0.25 ? '1' : '0'; aw.style.transform = `scale(${s1})`; if (k >= 0.92) { aw.style.opacity = '0'; zw.style.opacity = '1'; } } if (k < 1) requestAnimationFrame(st); else ok(); }; st(); }); { const b0 = performance.now(), go2 = () => { ph = 1.001 + (performance.now() - b0) / 1000; if (ph < 2.7 && el.isConnected) requestAnimationFrame(go2); else zf.stop(); }; go2(); } z.classList.add('huepf'); aw.style.opacity = a.style.opacity = '0'; z.style.opacity = '1'; zw.style.transition = 'opacity .7s'; zw.style.opacity = '0'; evolve(m, e.to); audio.sfx('entwicklung'); audio.cry(e.to, tc.seed, tc.stage); S.seen[e.to] = 1; const neu = !S.caught[e.to]; S.caught[e.to] = 1; if (m.form) S.forms[e.to + ':' + m.form] = 1; if (m.shiny) S.shinies[e.to] = 1; bus.emit('evolved', { from, to: e.to }); t.textContent = `Glückwunsch! ${name} wurde zu ${tc.name}!`; await wait(900); await click(btn); un(); if (neu) await say(tc.desc, 'Lumidex', creatureSprite(e.to, { shiny: m.shiny })); for (const [L, mv] of tc.learn) if (L === m.lv) await learnMove(m, mv); }
  else { t.textContent = `${name} bleibt, wie es ist.`; await wait(700); un(); } app.world?.refreshMusic(); return go;
}
const click = (b: HTMLElement) => new Promise<void>(ok => { const x = h('button', { cls: 'haupt', click: () => ok() }, 'Weiter'); b.replaceChildren(x); x.focus(); });
let rc: HTMLCanvasElement | null = null; function rays() { if (!rc) { rc = document.createElement('canvas'); rc.width = rc.height = 128; const x = rc.getContext('2d')!; x.translate(64, 64); for (let i = 0; i < 10; i++) { x.rotate(6.283 / 10); const g = x.createLinearGradient(0, 0, 0, -62); g.addColorStop(0, 'rgba(255,240,180,.7)'); g.addColorStop(1, 'rgba(255,240,180,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, 0); x.lineTo(-11, -62); x.lineTo(11, -62); x.fill(); } } return rc; }
/* ===== Schlüpfen ===== */
export async function hatch(m: Mon) { const sp = speciesOf(m.sp), egg = copyCanvas(eggSprite()), z = copyCanvas(creatureSprite(m.sp, { form: m.form, shiny: m.shiny })); z.style.opacity = '0'; const t = h('div', {}, 'Oh! Das Ei bewegt sich!'), btn = h('div', { cls: 'reihe', style: 'justify-content:center' }), el = h('div', { cls: 'evo' }, h('div', { cls: 'buehne' }, egg, z), t, btn); ui().append(el); const un = registerLayer(el); audio.sfx('ei'); if (!settings.reduceMotion) for (let i = 0; i < 9; i++) { egg.style.transform = `rotate(${i % 2 ? 9 : -9}deg)`; if (i % 3 === 2) audio.sfx('wackel'); await wait(150); } egg.style.opacity = '0'; z.style.opacity = '1'; audio.sfx('fang'); audio.cry(m.sp, sp.seed, 1); t.textContent = `${sp.name} ist geschlüpft!${m.shiny ? ' Und es schillert!' : ''}`; await click(btn); un(); if (await yes(`Möchtest du ${sp.name} einen Spitznamen geben?`, 'Ja', 'Nein')) { const n = await askText('Spitzname für ' + sp.name, sp.name); if (n && n !== sp.name) m.nick = n; } }
/* ===== Geschichte ===== */
const pic = (k: string) => (CAST[k] ? portrait(CAST[k].look) : null);
async function effect(fx: 'beben' | 'licht' | 'stille') { const e = h('div', { style: `position:absolute;inset:0;pointer-events:none;z-index:35;transition:opacity .8s;opacity:0;background:${fx === 'licht' ? 'radial-gradient(circle,#fff8d0,#ffd98a88 60%,#ffd98a00)' : fx === 'stille' ? '#0a0614' : '#0000'}` }); ui().append(e); await wait(20); if (fx === 'beben') { audio.sfx('donner'); const c = document.getElementById('spiel')!; for (let i = 0; i < (settings.reduceMotion ? 0 : 16); i++) { c.style.transform = `translate(${(Math.random() - 0.5) * 12}px,${(Math.random() - 0.5) * 12}px)`; await wait(45); } c.style.transform = ''; } else { if (fx === 'stille') audio.play('null'); else audio.sfx('resonanz'); e.style.opacity = '1'; await wait(1100); e.style.opacity = '0'; await wait(600); } e.remove(); }
/** Arbeitet ein Szenenskript ab. Bereits erhaltene Dinge und gewonnene Kämpfe werden bei einer Wiederholung nicht doppelt vergeben. */
async function lines(L: Line[], key: string): Promise<boolean> {
  for (let i = 0; i < L.length; i++) { const l = L[i], k = `${key}.${i}`; if (typeof l === 'string') { const p = l.indexOf('|'), who = p > 0 ? l.slice(0, p) : ''; await say(fillName(p > 0 ? l.slice(p + 1) : l), who ? fillName(CAST[who]?.name ?? who) : '', who ? pic(who) : null); continue; }
    if ('battle' in l) { if (S.flags['sieg:' + k]) continue; const f = l.battle, t = foeTrainer(f), boss = !!f.boss, cfg = boss ? battleCfg('boss', { party: t.party, name: t.name, ai: t.ai }, { rules: { noRun: true, noCatch: true } }) : trainerCfg(t, f.cls === 'rivale' ? 'trainer' : 'spezial'); const b = await fight(cfg, { trainer: boss ? undefined : t, loseOk: f.lose, noMoney: true }); if (b.over === 'lose' && !f.lose) return false; S.flags['sieg:' + k] = 1; }
    else if ('give' in l) { if (S.flags['gab:' + k]) continue; S.flags['gab:' + k] = 1; await getItem(l.give[0], l.give[1]); }
    else if ('choice' in l) { const c = await ask(l.choice, l.opts.map(o => o.t)), o = l.opts[c], [a, b] = o.set.split('='); S.choices[a] = b; if (!(await lines(o.lines, k + '.' + c))) return false; }
    else if ('starter' in l) { if (!S.party.length) await starter(); } else if ('flag' in l) S.flags[l.flag] = 1; else if ('heal' in l) { healAll(); audio.sfx('heilen'); } else if ('fx' in l) await effect(l.fx);
    else if ('ifset' in l) { const [a, b] = l.ifset.split('='); if (!(await lines(S.choices[a] === b ? l.lines : l.other ?? [], k))) return false; } } return true;
}
export async function getItem(id: string, n = 1) { addItem(id, n); audio.sfx('item'); const it = ITEMS[id]; await say([`Du erhältst ${n > 1 ? n + '× ' : ''}${it.name}!`, ...(it.cat === 'schluessel' ? [it.desc] : [])]); }
export async function playStage(s: Stage) { if (!(await lines(s.script ?? [], s.id))) return; S.flags['szene:' + s.id] = 1; stat('szenen'); await progress(); }
/** Prüft, ob der aktuelle Abschnitt erfüllt ist, und meldet Belohnungen sowie das nächste Ziel. */
export async function progress() { const done = advanceStory(); if (!done.length) return; for (const s of done) { for (const [i, n] of s.reward ?? []) { audio.sfx('item'); await say([`${s.goal.startsWith('badge') ? 'Dazu erhältst du' : 'Du erhältst'} ${n > 1 ? n + '× ' : ''}${ITEMS[i].name}!`, ITEMS[i].desc]); } if (s.money) await say(`Du erhältst ${fmt(s.money)} Taler!`); if (s.id === 'epilog') await credits(); } toast(`Neues Ziel: ${stage().title}`, '➤'); app.world?.placeStory(); checkAch(); app.autosave('Geschichte'); }
export const CREDITS = ['LUMORIA', 'Das Lied und die Stille', '', 'Idee und Auftrag', 'Dein Masterplan', '', 'Welt, Lumis, Geschichte, Grafik,', 'Musik und Programm', 'entstanden vollständig für dieses Spiel', '', 'Mit Dank an', 'alle, die je mit einem Rucksack', 'voller Träume losgezogen sind', '', 'Das Lied geht weiter …'];
async function credits() { audio.play('titel'); const el = h('div', { cls: 'evo', style: 'overflow:hidden' }), t = h('div', { style: 'white-space:pre-line;line-height:1.9' }, CREDITS.join('\n')), b = h('div'); el.append(t, b); ui().append(el); const un = registerLayer(el); await wait(1500); await click(b); un(); app.world?.refreshMusic(); }
async function starter() {
  const set = STARTERS.filter(s => s.region === 1); const i = await new Promise<number>(ok => { const w = openWin('Wähle dein erstes Lumi', { noClose: true }); w.main.append(h('div', { cls: 'wahl' }, set.map((s, k) => { const sp = speciesOf(k * 3 + 1); return h('button', { click: async () => { if (await yes(`${sp.name}, das ${typName(k)}-Lumi: Soll es dich begleiten?`, `Ja, ${sp.name}!`, 'Noch einmal schauen')) { w.close(); ok(k); } } }, copyCanvas(creatureSprite(sp.id)), h('b', {}, sp.name), h('span', {}, sp.types.map(typ)), h('span', { cls: 'mut' }, s.desc)); }))); setTimeout(() => (w.main.querySelector('button') as HTMLElement)?.focus(), 40); });
  S.flags.starter = i; const m = makeMon(i * 3 + 1, 5, { ivMin: 12, map: 'r1t0', shinyMul: 4 }); m.fr = 120; m.fav = true; addMon(m); const sp = speciesOf(m.sp); audio.sfx('fang'); audio.cry(m.sp, sp.seed, 1); await say(`Du und ${sp.name} seid jetzt ein Team!`, '', creatureSprite(m.sp, { shiny: m.shiny })); if (await yes(`Möchtest du ${sp.name} einen Spitznamen geben?`, 'Ja', 'Nein')) { const n = await askText('Spitzname', sp.name); if (n && n !== sp.name) m.nick = n; } app.world?.resetFollower();
}
const typName = (k: number) => ['Flora', 'Glut', 'Flut'][k];
/* ===== Liga ===== */
export async function league(r: number) {
  const R = REGIONS[r - 1], again = S.flags['ruhm' + r] ?? 0, bonus = Math.min(30, again * 6); if (!(await yes(`Vier Kämpfe gegen die Top Vier, dann wartet ${R.champ.name}. Zwischen den Kämpfen kannst du dein Team versorgen, aber nicht umkehren. ${again ? `(Stärke +${bonus})` : ''} Bist du bereit?`, 'Ich bin bereit!', 'Noch nicht'))) return;
  for (let i = 0; i < 5; i++) { const t = i < 4 ? eliteTrainer(r, i, bonus) : champTrainer(r, bonus); await say(t.before, `${t.clsName} ${t.name}`, portrait(t.look)); const b = await fight(trainerCfg(t, 'liga'), { trainer: t, color: R.color }); if (b.over !== 'win') { await say('Der Weg zur Krone beginnt von vorn. Du schaffst das beim nächsten Mal!'); return; } if (i < 4) { while (true) { const c = await ask(i < 3 ? `Noch ${4 - i} Kämpfe. Was möchtest du tun?` : `Nur noch ${R.champ.name} steht vor dir!`, ['Weiter zum nächsten Kampf', 'Tasche öffnen', 'Team ansehen']); if (c === 0) break; const m = await import('../ui/menus'); await (c === 1 ? m.bagMenu(true) : m.teamMenu(true)); } } }
  const first = !S.champs.includes(r); champion(r); audio.play('sieg'); audio.sfx('orden'); await say([`${R.champ.win}`, `${S.name} ist Champion von ${R.name}!`], R.champ.name, portrait(champTrainer(r).look)); S.flags['ruhmTag' + r] = Date.now(); await hall(r); healAll(); if (first) earn(20000 * r); await progress(); app.world?.refreshMusic();
}
export async function hall(r: number) { const el = h('div', { cls: 'evo' }, h('div', {}, `Ruhmeshalle von ${REGIONS[r - 1].name}`), h('div', { cls: 'wahl' }, S.party.filter(m => m.egg === undefined).map(m => h('div', {}, h('div', { style: 'width:112px' }, Object.assign(copyCanvas(creatureSprite(m.sp, { form: m.form, shiny: m.shiny })), { style: 'width:112px;height:112px' })), h('div', { style: 'font-size:.8em' }, `${monName(m)} · Lv. ${m.lv}`))))), b = h('div'); el.append(b); ui().append(el); const un = registerLayer(el); await click(b); un(); }
export async function legendFight(name: string) { const m = legendMon(name), sp = speciesOf(m.sp); audio.play('legende'); await say([sp.lore, `${name} mustert dich aufmerksam.`], name, creatureSprite(m.sp, { form: 'boss' })); if (!(await yes(`${name} gegenübertreten? (Level ${m.lv})`, 'Ja, ich bin bereit', 'Lieber noch vorbereiten'))) { app.world?.refreshMusic(); return; } app.autosave('vor Legende'); const b = await fight(battleCfg('boss', { party: [m], name, ai: 3 })); if (b.over === 'win') { app.world?.hideLegend(name); await say(`${name} zieht sich zurück. Wenn du den Ort später erneut betrittst, wird es wieder erscheinen.`); } if (b.over === 'caught') app.world?.hideLegend(name); }
void monTypes; void abilityOf; void natureText; void NATURES; void ABILITIES; void condText; void stat;
