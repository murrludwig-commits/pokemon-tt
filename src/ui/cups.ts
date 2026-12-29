/** Turnierbetrieb: Turnierbaum mit acht Plätzen, eigene Regeln, Vorgeschichte, Weltrangliste und saisonale Pokale. */
import { S, stat, dayOf } from '../systems/state';
import { trainerCfg, healAll, addItem, earn, cond, condHint, checkAch, geheimTrainer } from '../systems/game';
import { fight, getItem } from '../scenes/flow';
import { CUPS, CUP, Cup, saison, naechste, gegner } from '../data/cups';
import { FIGUR, figur } from '../data/figuren';
import { GEHEIME } from '../data/geheim';
import { REGIONS } from '../data/regions';
import { CAST } from '../data/story';
import { ruleText, ArenaRule } from '../battle/rules';
import { randomTrainer, gymTrainer, eliteTrainer, champTrainer, Trainer } from '../data/trainers';
import { areaOf } from '../world/world';
import { Mon, maxHp, healMon } from '../systems/creature';
import { portrait } from '../gfx/human';
import { live as win } from './menus';
import { app } from '../scenes/ctx';
import { audio } from '../audio/audio';
import { h, say, yes, copyCanvas } from './dom';
import { bus, fmt, dateKey } from '../core/util';
import { hash, live, Rng } from '../core/rng';
import type { Look } from '../systems/state';
const SAISON = ['Frühling', 'Sommer', 'Herbst', 'Winter'];
const region = () => Math.max(1, Math.min(5, areaOf(S.map).region));
const team = () => S.party.filter(m => m.egg === undefined);
/** Regel des Tages: die Regel einer zufälligen Arena */
export function tagesregel(d = dateKey()): ArenaRule { const L = Object.values(FIGUR).map(f => f.rule); return L[hash('regel' + d) % L.length]; }
export const cupOffen = (c: Cup) => cond(c.need) && (c.saison === undefined || c.saison === saison());
export const cupRegel = (c: Cup): ArenaRule | undefined => (c.id === 'regelcup' ? tagesregel() : c.rule);
/** Sieben Gegner nach Teilnehmerfeld, aufsteigend gesetzt */
export function starter(c: Cup, lead: number, reg: number, seed: number): Trainer[] {
  const r = new Rng(seed), lv = c.cap ?? Math.min(100, Math.max(lead, 20)), up = (t: Trainer): Trainer => { const top = Math.max(...t.party.map(m => m.lv)), d = lv - top; t.party.forEach(m => { m.lv = Math.max(5, Math.min(100, m.lv + d)); m.hp = maxHp(m); }); t.party = t.party.slice(-c.n); t.rule = undefined; t.size = c.size; t.clsName = t.clsName === 'Arenaleitung' ? 'Arenaleitung' : t.clsName; return t; };
  if (c.feld === 'leiter') return r.shuffle([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, 7).map(k => up(gymTrainer(reg, k + 1, 10))); if (c.feld === 'elite') { const L: Trainer[] = []; for (const R of r.shuffle([...REGIONS])) for (const k of r.shuffle([0, 1, 2, 3]).slice(0, 2)) L.push(up(eliteTrainer(R.id, k, 6))); return L.slice(0, 7); }
  if (c.feld === 'champs') { const riv = randomTrainer(seed + 9, lv, 6, 4); riv.name = S.rival; riv.clsName = 'Rivale'; riv.look = CAST.rivale.look; riv.before = 'Naturgesetz! Einer von uns muss gewinnen!'; riv.after = 'Argh! Nächstes Jahr!'; const n = randomTrainer(seed + 4, lv, 6, 4); return [...r.shuffle([...REGIONS]).map(R => up(champTrainer(R.id, 6))), up(riv), up(n)]; }
  if (c.feld === 'geheim') { const L = GEHEIME.filter(g => g.id !== 'mama' && !g.mirror).map(g => up(geheimTrainer(g))); while (L.length < 7) L.push(up(randomTrainer(seed + L.length, lv, 6, 4))); return L.slice(0, 7); }
  return Array.from({ length: 7 }, (_, i) => up(randomTrainer(seed + i * 17, lv, c.n, Math.min(4, 1 + Math.floor(i / 2) + (reg > 2 ? 1 : 0)), c.types ?? null, reg)));
}
/** Turnierbaum anzeigen */
function baum(c: Cup, L: { name: string; look: Look | null }[], runden: number[][], ende: boolean): Promise<void> { return win(c.name, (main, _again, close) => { const N = ['Viertelfinale', 'Halbfinale', 'Finale', 'Sieg']; main.append(h('div', { cls: 'baum' }, runden.map((R, i) => h('div', { cls: 'runde' }, h('h4', {}, N[i]), R.map((k, j) => { const p = L[k].look ? copyCanvas(portrait(L[k].look!)) : null, raus = runden[i + 1] && !runden[i + 1].includes(k); return h('div', { cls: 'platz' + (k === 0 ? ' ich' : '') + (raus ? ' raus' : '') + (j % 2 ? ' u' : ' o') }, p, h('span', {}, L[k].name)); })))), h('div', { cls: 'reihe', style: 'justify-content:center;margin-top:14px' }, h('button', { cls: 'haupt', click: () => close() }, ende ? 'Zur Siegerehrung' : runden.length < 2 ? 'Zum ersten Kampf' : 'Weiter'))); }); }
/** Kompletter Wettbewerb; true bei Turniersieg */
export async function cupRun(c: Cup, talk: (l: string | string[], o?: string[]) => Promise<number>): Promise<boolean> {
  const alive = team(); if (alive.length < c.size) { await talk(`Für diesen Wettbewerb brauchst du mindestens ${c.size} Lumis.`); return false; } const siege = S.flags['cup:' + c.id] ?? 0, rule = cupRegel(c); await say(c.story[Math.min(2, siege)], c.name); if (!(await yes([`${['', 'Einzelkämpfe', 'Doppelkämpfe', 'Dreierkämpfe'][c.size]}, drei Runden, Heilung dazwischen.`, c.cap ? `Alle Lumis kämpfen mit Level ${c.cap}.` : '', rule ? `Regel „${rule.name}“: ${ruleText(rule)}` : ''].filter(Boolean).join(' '), 'Antreten', 'Lieber nicht'))) return false; app.autosave('vor Turnier'); healAll();
  const reg = region(), seed = live.int(1, 1e9), T = starter(c, Math.max(...alive.map(m => m.lv)), reg, seed), L = [{ name: S.name, look: S.look as Look | null }, ...T.map(t => ({ name: t.name, look: t.look as Look | null }))], g = new Rng(seed ^ 77); let feld = [0, 1, 2, 3, 4, 5, 6, 7]; const runden = [feld]; await baum(c, L, runden, false);
  for (let i = 0; i < 3; i++) { const t = T[gegner(feld) - 1]; t.id = `cup:${c.id}:${seed}:${i}`; t.money = 0; await say(t.before || 'Auf ein gutes Duell!', `${t.clsName} ${t.name}`, portrait(t.look)); const me: Mon[] | null = c.cap ? team().map(m => { const q: Mon = { ...m, lv: c.cap!, iv: [...m.iv], ev: [...m.ev], moves: m.moves.map(x => ({ ...x })) }; healMon(q); return q; }) : null; const cfg = trainerCfg(t, 'turnier', { rules: { noExp: !!me, arena: rule ?? {  name: 'Freier Kampf' } } }); if (!rule) cfg.rules!.arena = undefined; if (me) cfg.me = { ...cfg.me, party: me }; const b = await fight(cfg, { trainer: t, stay: true }); healAll(); if (b.over !== 'win') { stat('cupniederlage'); await talk(`${t.name} zieht weiter. Für dich ist im ${['Viertelfinale', 'Halbfinale', 'Finale'][i]} Schluss. ${i === 2 ? 'Zweiter Platz! Dafür gibt es immerhin ein paar Punkte.' : 'Kopf hoch!'}`); if (i) S.ranks[c.ort === 'welt' ? 'welt' : 'r' + reg] = (S.ranks[c.ort === 'welt' ? 'welt' : 'r' + reg] ?? 0) + i * 10; return false; } feld = naechste(feld, true, (a, b2) => (g.chance(0.5 + (b2 - a) * 0.04) ? b2 : a)); runden.push(feld); await baum(c, L, runden, i === 2); }
  S.flags['cup:' + c.id] = siege + 1; if (c.saison !== undefined) S.flags[`saison:${c.id}:${new Date().getFullYear()}`] = 1; const k = c.ort === 'welt' ? 'welt' : 'r' + reg, geld = c.geld * (c.ort === 'region' ? reg : 1); S.ranks[k] = (S.ranks[k] ?? 0) + c.punkte; earn(geld); stat('cups'); bus.emit('tournament', { id: c.id }); audio.play('sieg'); audio.sfx('orden'); await talk([`${S.name} gewinnt: ${c.name}!`, `Preisgeld: ${fmt(geld)} Taler und ${c.punkte} Ranglistenpunkte.`]); for (const [i, n] of c.preis) await getItem(i, n); checkAch(); app.autosave('Turniersieg'); app.world?.refreshMusic(); return true;
}
/** Auswahl aller Wettbewerbe eines Ortes mit Regeln, Preisen und eigener Bilanz */
export async function cupList(ort: Cup['ort'], talk: (l: string | string[], o?: string[]) => Promise<number>): Promise<void> {
  let wahl: Cup | null = null; await win(ort === 'welt' ? 'Weltweite Wettbewerbe' : 'Wettbewerbe der Region', (main, _a, close) => { main.append(h('p', { cls: 'mut' }, `Weltrangliste: ${fmt(S.ranks.welt ?? 0)} Punkte · Jahreszeit: ${SAISON[saison()]}`), h('div', { cls: 'gitter' }, CUPS.filter(c => c.ort === ort).map(c => { const auf = cupOffen(c), n = S.flags['cup:' + c.id] ?? 0, r = cupRegel(c); return h('div', { cls: 'karte' + (auf ? '' : ' zu') }, h('h4', {}, `${n ? '♛ ' : ''}${c.name}`), h('p', {}, c.text), h('div', { cls: 'mut' }, `${['', 'Einzel', 'Doppel', 'Team (3 gegen 3)'][c.size]} · bis zu ${c.n} Lumis${c.cap ? ` · Level ${c.cap}` : ''}${r ? ` · Regel „${r.name}“` : ''}`), h('div', { cls: 'mut' }, `Preis: ${fmt(c.geld)} Taler, ${c.punkte} Punkte · Siege: ${n}`), h('button', { cls: auf ? 'haupt klein' : 'klein', disabled: !auf, style: 'margin-top:8px', click: () => { wahl = c; close(); } }, auf ? 'Anmelden' : c.saison !== undefined && c.saison !== saison() ? `Startet im ${SAISON[c.saison]}` : `Offen ${condHint(c.need)}`)); }))); }); if (wahl) await cupRun(CUP[(wahl as Cup).id], talk);
}
/** Weltrangliste: Champions, Top Vier und du */
export function weltrangliste(): Promise<void> { const g = new Rng(hash('weltrang' + Math.floor(dayOf() / 7))), L: [string, number][] = [...REGIONS.flatMap(R => [[R.champ.name, 700 + R.id * 90 + g.int(0, 90)], ...R.e4.slice(0, 2).map((e, i) => [e.name, 320 + R.id * 50 + i * 40 + g.int(0, 60)])] as [string, number][]), [S.name, S.ranks.welt ?? 0]]; L.sort((a, b) => b[1] - a[1]); return win('Weltrangliste', main => { main.append(h('table', {}, L.map(([n, p], i) => h('tr', { style: n === S.name ? 'font-weight:800;background:#ffe08a' : '' }, h('td', {}, `${i + 1}.`), h('td', {}, n), h('td', { style: 'text-align:right' }, fmt(p))))), h('p', { cls: 'mut' }, 'Punkte bringen alle Wettbewerbe im Weltstadion.')); }); }
void addItem; void figur;
