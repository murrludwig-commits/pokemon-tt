import { MOVES, STRUGGLE, Move, StatKey, Status, Weather, Terrain, STAT_NAME, STATUS_NAME, WEATHER_NAME, TERRAIN_NAME } from '../data/moves';
import { ABILITIES, AbFx } from '../data/abilities';
import { ITEMS } from '../data/items';
import { effectiveness, REGION_TYPE_BOOST, T, TYPE_NAME } from '../data/types';
import { speciesOf, formOf, nameOf } from '../data/species';
import { Mon, statsOf, maxHp, abilityOf, monName, monTypes, gainExp, addEv, maxPp } from '../systems/creature';
import { Rng } from '../core/rng';
import { throwBall, CatchCtx } from './capture';
import { chooseActions, chooseReplacement } from './ai';
import { ArenaRule, ruleText, BOSSES, Combo, comboOf, Mech, TITAN, Trans, TRANS } from './rules';

export type Kind = 'wild' | 'trainer' | 'arena' | 'liga' | 'boss' | 'turnier' | 'spezial';
export type Action = { k: 'move'; i: number; target?: [number, number]; mega?: boolean; trans?: Trans } | { k: 'switch'; to: number } | { k: 'item'; id: string; to: number } | { k: 'ball'; id: string } | { k: 'run' } | { k: 'none' };
export interface Snap { name: string; lv: number; hp: number; max: number; st: Status | null; sp: number; form?: string; shiny: boolean; g: string; exp: number; boss?: boolean; idx: number }
export type Ev =
  | { t: 'msg'; text: string; tone?: 'good' | 'bad' | 'info' } | { t: 'hp'; s: number; p: number; hp: number; max: number; kind?: string } | { t: 'move'; s: number; p: number; move: string; targets: [number, number][]; type: T; anim: string }
  | { t: 'hit'; s: number; p: number; eff: number; crit: boolean; dmg: number } | { t: 'faint'; s: number; p: number } | { t: 'in'; s: number; p: number; snap: Snap } | { t: 'out'; s: number; p: number } | { t: 'status'; s: number; p: number; st: Status | null }
  | { t: 'stat'; s: number; p: number; n: number } | { t: 'weather'; w: Weather | null } | { t: 'terrain'; w: Terrain | null } | { t: 'ball'; id: string; p: number; shakes: number; caught: boolean } | { t: 'form'; s: number; p: number; snap: Snap }
  | { t: 'exp'; idx: number; n: number; levels: number[]; learn: string[] } | { t: 'end'; r: Result } | { t: 'cue'; s: number; p: number; k: Cue } | { t: 'combo'; s: number; p: number; id: string; name: string; a: T; b: T } | { t: 'bebt' };
/** Regiehinweise für die Darstellung; sie verändern keine Regel. */
export type Cue = 'faehigkeit' | 'rast' | 'schreck' | 'schlaf' | 'eis' | 'gelaehmt' | 'verwirrt' | 'klar' | 'ladung' | 'blocken' | 'ausweichen' | 'phase' | 'schutz' | 'wall' | 'fessel' | 'saat' | 'item' | 'flucht';
export type Result = 'win' | 'lose' | 'run' | 'caught';
export interface Rules { noItems?: boolean; noRun?: boolean; noExp?: boolean; noSwitch?: boolean; levelCap?: number; noCatch?: boolean; arena?: ArenaRule; start?: { weather?: Weather; terrain?: Terrain } }
export interface SideCfg { party: Mon[]; name: string; ai?: number; items?: string[]; mega?: boolean; /** Verfügbare Verwandlungen; mega bedeutet Resonanz */ trans?: Trans[] }
export interface Cfg { kind: Kind; seed: number; size?: 1 | 2 | 3; me: SideCfg; foe: SideCfg; weather?: Weather | null; rules?: Rules; region?: number; catchCtx?: Omit<CatchCtx, 'turn' | 'weather' | 'caught' | 'region'> & { dex: (sp: number) => boolean }; expMul?: number }
interface Vol { cnf: number; flinch: boolean; protect: boolean; protN: number; charge: string | null; recharge: boolean; bind: number; leech: [number, number] | null; boost: number; berry: boolean; sash: boolean; turns: number; acted: boolean; dmgTaken: number; mark: [T, number] | null; fresh: boolean; curse: number; heart: boolean }
const vol = (): Vol => ({ cnf: 0, flinch: false, protect: false, protN: 0, charge: null, recharge: false, bind: 0, leech: null, boost: 1, berry: false, sash: false, turns: 0, acted: false, dmgTaken: 0, mark: null, fresh: true, curse: 0, heart: false });
export class Unit {
  st: Record<StatKey, number> = { atk: 0, def: 0, spa: 0, spd: 0, spe: 0, acc: 0, eva: 0 }; v = vol(); mega = false; phase = 0; /** Verwandlung mit Restrunden und Ausgangsform */ trans: Trans | null = null; left = 0; orig?: string; core: T | null = null; /** Boss: Schild und Typwechsel */ shield = 0; ov: T[] | null = null;
  constructor(public m: Mon, public s: number, public p: number, public idx: number) {}
  get types() { return this.ov ?? monTypes(this.m); } get ab(): AbFx { return ABILITIES[abilityOf(this.m)].fx; } get abName() { return ABILITIES[abilityOf(this.m)].name; } get alive() { return this.m.hp > 0; } get max() { return maxHp(this.m); }
}
export interface Side { cfg: SideCfg; active: (Unit | null)[]; haz: Set<string>; scr: { p: number; s: number }; megaUsed: boolean; itemN: number; items: string[]; used: Set<number> }
const mul = (n: number) => (n >= 0 ? (2 + n) / 2 : 2 / (2 - n)), mulA = (n: number) => (n >= 0 ? (3 + n) / 3 : 3 / (3 - n));
const WTYPE: Partial<Record<Weather, [T, T | null]>> = { sonne: ['glut', 'flut'], regen: ['flut', 'glut'], gewitter: ['blitz', 'glut'], schnee: ['frost', null], nebel: ['spuk', null], sandsturm: ['fels', null], sternenregen: ['licht', 'schatten'] };
const TTYPE: Record<Terrain, T> = { blumen: 'flora', strom: 'blitz', traum: 'psyche', geister: 'spuk' };

export class Battle {
  rng: Rng; sides: [Side, Side]; weather: Weather | null; wT = 0; terrain: Terrain | null = null; tT = 0; turnNo = 0; ev: Ev[] = []; over: Result | null = null; size: number; log: string[] = []; runs = 0; caughtMon: Mon | null = null; perma: Weather | null; escaped = false; rule: ArenaRule | undefined; flip = 0;
  constructor(public cfg: Cfg) {
    this.rng = new Rng(cfg.seed); this.size = cfg.size ?? 1; this.rule = cfg.rules?.arena; this.weather = this.perma = this.rule?.weather ?? cfg.rules?.start?.weather ?? cfg.weather ?? null; const tr = this.rule?.terrain ?? cfg.rules?.start?.terrain; if (tr) { this.terrain = tr; this.tT = 999; }
    const mk = (c: SideCfg): Side => ({ cfg: c, active: [], haz: new Set(), scr: { p: 0, s: 0 }, megaUsed: false, itemN: 0, items: [...(c.items ?? [])], used: new Set() }); this.sides = [mk(cfg.me), mk(cfg.foe)];
  }
  private e(x: Ev) { this.ev.push(x); if (x.t === 'msg') this.log.push(x.text); }
  private cue(k: Cue, u: Unit) { this.e({ t: 'cue', s: u.s, p: u.p, k }); }
  msg(text: string, tone?: 'good' | 'bad' | 'info') { this.e({ t: 'msg', text, tone }); }
  snap(u: Unit): Snap { return { name: monName(u.m), lv: u.m.lv, hp: u.m.hp, max: u.max, st: u.m.st, sp: u.m.sp, form: u.m.form, shiny: u.m.shiny, g: u.m.g, exp: u.m.exp, boss: u.m.boss, idx: u.idx }; }
  nm(u: Unit) { return (u.s ? (this.cfg.kind === 'wild' || this.cfg.kind === 'boss' ? 'Wildes ' : 'Gegnerisches ') : '') + (u.mega || u.m.form === 'boss' ? nameOf(u.m.sp, u.m.form) : monName(u.m)); }
  units(s?: number): Unit[] { return (s === undefined ? [...this.sides[0].active, ...this.sides[1].active] : this.sides[s].active).filter((u): u is Unit => !!u && u.alive); }
  bench(s: number) { const a = this.sides[s].active.filter(u => u && u.alive).map(u => u!.idx); return this.sides[s].cfg.party.map((m, i) => i).filter(i => { const m = this.sides[s].cfg.party[i]; return m.hp > 0 && m.egg === undefined && !a.includes(i); }); }
  drain(): Ev[] { const e = this.ev; this.ev = []; return e; }
  start(): Ev[] {
    for (const s of [1, 0]) { const b = this.bench(s); for (let p = 0; p < this.size; p++) { this.sides[s].active[p] = null; if (b[p] !== undefined) this.place(s, p, b[p], true); } }
    if (this.rule) this.msg(`Arenaregel „${this.rule.name}“: ${ruleText(this.rule)}`, 'info');
    if (this.weather) { this.e({ t: 'weather', w: this.weather }); this.msg(`${WEATHER_NAME[this.weather]} beeinflusst den Kampf.`, 'info'); } if (this.terrain) this.e({ t: 'terrain', w: this.terrain });
    this.byspeed(this.units()).forEach(u => this.onEnter(u)); return this.drain();
  }
  private place(s: number, p: number, idx: number, quiet = false) {
    const u = new Unit(this.sides[s].cfg.party[idx], s, p, idx); this.sides[s].active[p] = u; if (s === 0) this.sides[0].used.add(idx); this.e({ t: 'in', s, p, snap: this.snap(u) });
    if (!quiet || s === 0) this.msg(s ? `${this.cfg.foe.name} schickt ${monName(u.m)} in den Kampf!` : `Los, ${monName(u.m)}!`); else this.msg(this.cfg.kind === 'wild' || this.cfg.kind === 'boss' ? `Ein wildes ${u.m.form === 'boss' ? nameOf(u.m.sp, 'boss') : monName(u.m)} erscheint!` : `${this.cfg.foe.name} schickt ${monName(u.m)} in den Kampf!`);
    return u;
  }
  private onEnter(u: Unit) {
    const sd = this.sides[u.s]; if (!u.alive) return;
    if (sd.haz.has('splitter')) this.hurt(u, Math.max(1, Math.floor((u.max / 8) * effectiveness('fels', u.types))), 'Spitze Splitter verletzen {n}!');
    if (u.alive && sd.haz.has('dornen') && !u.types.includes('wind')) { if (u.types.includes('gift')) { sd.haz.delete('dornen'); this.msg(`${this.nm(u)} saugt die Giftdornen auf.`); } else this.setStatus(u, 'psn', null); }
    if (!u.alive) return this.faintCheck(); const a = u.ab, foes = this.units(1 - u.s);
    if (a.weather && this.weather !== a.weather) { this.cue('faehigkeit', u); this.msg(`${this.nm(u)}: ${u.abName}!`, 'info'); this.setWeather(a.weather); }
    if (a.terrain && this.terrain !== a.terrain) { this.cue('faehigkeit', u); this.msg(`${this.nm(u)}: ${u.abName}!`, 'info'); this.setTerrain(a.terrain); }
    if (a.entryFoe) { this.cue('faehigkeit', u); this.msg(`${this.nm(u)}: ${u.abName}!`, 'info'); foes.forEach(f => this.stat(f, a.entryFoe![0], a.entryFoe![1], u)); } if (a.entrySelf) this.stat(u, a.entrySelf[0], a.entrySelf[1], u); if (this.rule?.entry) this.stat(u, this.rule.entry[0], this.rule.entry[1], u);
    this.weatherForm(u);
  }
  private weatherForm(u: Unit) { const f = speciesOf(u.m.sp).forms.find(x => x.kind === 'wetter'); if (!f || u.mega) return; const on = 'wetter_' + this.weather === f.id || (this.weather === 'gewitter' && f.id === 'wetter_regen'); if (on !== (u.m.form === f.id)) { if (!on && u.m.form !== f.id) return; this.chForm(u, on ? f.id : undefined); this.msg(`${this.nm(u)} verändert seine Form!`, 'info'); } }
  private chForm(u: Unit, form?: string) { const o = u.max; u.m.form = form; u.m.hp = Math.max(1, Math.round((u.m.hp / o) * u.max)); this.e({ t: 'form', s: u.s, p: u.p, snap: this.snap(u) }); }
  setWeather(w: Weather | null, t = 5) { if (this.rule?.weather && w !== this.rule.weather) return this.msg('Die Regeln dieses Kampfplatzes halten das Wetter fest.'); this.weather = w; this.wT = w ? t : 0; this.e({ t: 'weather', w }); if (w) this.msg(`Das Wetter schlägt um: ${WEATHER_NAME[w]}!`, 'info'); this.units().forEach(u => this.weatherForm(u)); }
  setTerrain(w: Terrain | null, t = 5) { if (this.rule?.terrain && w !== this.rule.terrain) return this.msg('Der Boden dieses Kampfplatzes lässt sich nicht verändern.'); this.terrain = w; this.tT = w ? t : 0; this.e({ t: 'terrain', w }); if (w) this.msg(`Der Boden verwandelt sich: ${TERRAIN_NAME[w]}!`, 'info'); }
  speed(u: Unit) { let s = statsOf(u.m)[5] * mul(u.st.spe); if (u.m.st === 'par') s *= 0.5; const a = u.ab; if (a.speedIn && (a.speedIn === this.weather || (a.speedIn === 'regen' && this.weather === 'gewitter'))) s *= 2; if (u.m.item === 'laufschuhe') s *= 1.2; return s; }
  private byspeed(l: Unit[]) { return l.map(u => ({ u, k: this.speed(u) + this.rng.next() * 0.5 })).sort((a, b) => b.k - a.k).map(x => x.u); }
  /* ---- Zustandsänderungen ---- */
  hurt(u: Unit, n: number, text?: string, kind = 'dmg') { n = Math.max(1, Math.floor(n)); u.m.hp = Math.max(0, u.m.hp - n); if (text) this.msg(text.replace('{n}', this.nm(u))); this.e({ t: 'hp', s: u.s, p: u.p, hp: u.m.hp, max: u.max, kind }); }
  heal(u: Unit, n: number, text?: string) { const o = u.m.hp; if (!u.alive || o >= u.max) return false; u.m.hp = Math.min(u.max, o + Math.max(1, Math.floor(n * (this.rule?.healMul ?? 1)))); if (text) this.msg(text.replace('{n}', this.nm(u)), 'good'); this.e({ t: 'hp', s: u.s, p: u.p, hp: u.m.hp, max: u.max, kind: 'heal' }); return true; }
  canStatus(u: Unit, st: Status): boolean {
    const t = u.types; if (u.m.st || !u.alive || u.ab.noStatus?.includes(st) || this.rule?.clean) return false; if ((st === 'psn' || st === 'tox') && (t.includes('gift') || t.includes('metall'))) return false; if (st === 'brn' && t.includes('glut')) return false; if (st === 'frz' && (t.includes('frost') || this.weather === 'sonne')) return false; if (st === 'par' && t.includes('blitz')) return false;
    if (this.terrain === 'strom' && st === 'slp') return false; if (this.terrain === 'blumen' && u.types.includes('flora')) return false; return true;
  }
  setStatus(u: Unit, st: Status, by: Unit | null, loud = false) {
    if (!this.canStatus(u, st)) { if (loud) this.msg(`Auf ${this.nm(u)} hat das keine Wirkung.`); return false; }
    u.m.st = st; u.m.slp = st === 'slp' ? this.rng.int(1, 3) : 0; u.v.turns = 0; this.e({ t: 'status', s: u.s, p: u.p, st }); this.msg({ brn: '{n} erleidet eine Verbrennung!', par: '{n} ist paralysiert!', psn: '{n} wurde vergiftet!', tox: '{n} wurde schwer vergiftet!', slp: '{n} ist eingeschlafen!', frz: '{n} ist eingefroren!' }[st].replace('{n}', this.nm(u)), u.s ? 'good' : 'bad');
    if (u.m.item === 'klarbeere') { u.m.item = undefined; this.cure(u, 'Die Klarbeere heilt {n}!'); } return true;
  }
  cure(u: Unit, text: string) { if (!u.m.st) return; u.m.st = null; u.m.slp = 0; this.e({ t: 'status', s: u.s, p: u.p, st: null }); this.msg(text.replace('{n}', this.nm(u)), 'good'); }
  stat(u: Unit, k: StatKey, n: number, by: Unit) {
    if (!u.alive) return; if (n < 0 && by !== u && u.ab.clear) { this.cue('faehigkeit', u); this.msg(`${this.nm(u)}: ${u.abName} schützt vor Werteverlust!`); return; }
    const o = u.st[k]; u.st[k] = Math.max(-6, Math.min(6, o + n)); const d = u.st[k] - o; if (!d) { this.msg(`${STAT_NAME[k]} von ${this.nm(u)} kann nicht weiter ${n > 0 ? 'steigen' : 'sinken'}.`); return; }
    this.e({ t: 'stat', s: u.s, p: u.p, n: d }); this.msg(`${STAT_NAME[k]} von ${this.nm(u)} ${d > 1 ? 'steigt stark' : d === 1 ? 'steigt' : d === -1 ? 'sinkt' : 'sinkt stark'}!`);
  }
  /* ---- Schadensberechnung (rein, ohne Nebenwirkung; r = Zufallsfaktor 0,85–1) ---- */
  effOn(mv: Move, a: Unit, d: Unit): number { let e = effectiveness(mv.type, d.types); if (d.ab.absorb === mv.type) return 0; if (a.ab.notVeryUp && e > 0 && e < 1) e *= 2; return e; }
  damage(a: Unit, d: Unit, mv: Move, o: { crit?: boolean; r?: number; spread?: boolean } = {}): number {
    const e = this.effOn(mv, a, d); if (!e) return 0; if (mv.fx.lvl) return a.m.lv; let pow = mv.pow; if (!pow) return 0;
    const A = a.ab, D = d.ab, as = statsOf(a.m), ds = statsOf(d.m), ph = mv.cat === 'p'; let atk = as[ph ? 1 : 3], def = ds[ph ? 2 : 4];
    const sa = D.unaware ? 0 : a.st[ph ? 'atk' : 'spa'], sd = A.unaware ? 0 : d.st[ph ? 'def' : 'spd']; atk *= mul(o.crit ? Math.max(0, sa) : sa); def *= mul(o.crit ? Math.min(0, sd) : sd);
    if (mv.fx.stx && (d.m.st || a.m.st)) pow *= 2; if (A.tech && pow <= 60) pow *= 1.5; if (A.pinch === mv.type && a.m.hp <= a.max / 3) atk *= 1.5; if (A.guts && a.m.st) atk *= 1.5; if (ph && a.m.st === 'brn' && !A.guts) atk *= 0.5; if (A.atkMul && ph) atk *= A.atkMul; if (D.defMul && ph) def *= D.defMul;
    const it = a.m.item, di = d.m.item; if (it && ITEMS[it]?.boost === mv.type) pow *= 1.2; if (it && ITEMS[it]?.power === mv.cat) pow *= 1.1; if (it === 'lebensorb') pow *= 1.3; if (it === 'expertengurt' && e > 1) pow *= 1.2; if (di === 'kampfweste' && !ph) def *= 1.3; if (di === 'panzerplatte' && ph) def *= 1.3;
    if (this.weather === 'sandsturm' && d.types.includes('fels') && !ph) def *= 1.5; if (this.weather === 'schnee' && d.types.includes('frost') && ph) def *= 1.5;
    let x = Math.floor((((2 * a.m.lv) / 5 + 2) * pow * atk) / Math.max(1, def) / 50) + 2;
    const w = this.weather && WTYPE[this.weather]; if (w) { if (mv.type === w[0]) x *= this.weather === 'nebel' || this.weather === 'schnee' || this.weather === 'sandsturm' ? 1.2 : 1.5; else if (mv.type === w[1]) x *= 0.5; } if (this.weather === 'gewitter' && mv.type === 'flut') x *= 1.2;
    if (this.terrain && TTYPE[this.terrain] === mv.type) x *= 1.3; if (this.cfg.region && REGION_TYPE_BOOST[this.cfg.region]?.includes(mv.type)) x *= 1.1;
    if (this.rule?.mul?.[mv.type]) x *= this.rule.mul[mv.type]!; if (a.core === mv.type) x *= monTypes({ ...a.m, form: a.orig } as Mon).includes(mv.type) ? 1.9 : 1.5; else if (a.types.includes(mv.type) || (a.core && monTypes({ ...a.m, form: a.orig } as Mon).includes(mv.type))) x *= A.stab ? 2 : 1.5; const cb = d.v.mark && comboOf(d.v.mark[0], mv.type); if (cb) x *= this.rule?.combo ? 1 + (cb.mul - 1) * 2 : cb.mul; if (d.shield > 0) x *= 0.5; if (this.rule?.guard && d.v.fresh) x *= 0.5; x *= e; if (o.crit) x *= 1.5; if (o.spread) x *= 0.75; if (D.full && d.m.hp === d.max) x *= 0.5; if (D.superDown && e > 1) x *= D.superDown;
    if (!o.crit && this.sides[d.s].scr[mv.cat as 'p' | 's'] > 0) x *= this.size > 1 ? 0.67 : 0.5; for (const al of this.units(a.s)) if (al !== a && al.ab.allyUp) x *= al.ab.allyUp; x *= a.v.boost;
    return Math.max(1, Math.floor(x * (o.r ?? 1)));
  }
  accuracy(a: Unit, d: Unit, mv: Move) { if (!mv.acc || (mv.fx.wx && (mv.fx.wx === this.weather || (mv.fx.wx === 'regen' && this.weather === 'gewitter')))) return 1; let p = (this.rule?.acc ?? 1) * (mv.acc / 100) * mulA(a.st.acc) * mulA(-d.st.eva); if (a.ab.acc) p *= a.ab.acc; if (d.ab.evaIn && d.ab.evaIn === this.weather) p *= 0.8; if (this.weather === 'nebel') p *= 0.93; return p; }
  usable(u: Unit) { return u.m.moves.map((m, i) => ({ m, i })).filter(x => x.m.pp > 0); }
  targetsOf(u: Unit, mv: Move, t?: [number, number]): Unit[] {
    if (mv.fx.adj) return this.units().filter(x => x !== u); if (mv.fx.all) return this.units(1 - u.s); const foes = this.units(1 - u.s); if (!foes.length) return []; const c = t && this.sides[t[0]].active[t[1]]; if (c && c.alive && c !== u) return [c]; return [foes.find(f => f.p === u.p) ?? foes[0]];
  }
  /* ---- Rundenablauf ---- */
  turn(mine: Action[], theirs?: Action[]): Ev[] {
    if (this.over) return []; this.turnNo++; this.log.push(`— Runde ${this.turnNo} —`); const foe = theirs ?? chooseActions(this, 1); const list: { u: Unit; a: Action; pr: number; sp: number }[] = [];
    for (const u of this.units()) {
      u.v.flinch = u.v.protect = u.v.acted = false; u.v.dmgTaken = 0; let a = (u.s ? foe : mine)[u.p] ?? { k: 'none' }; if (u.v.charge) a = { k: 'move', i: -1 }; if (u.v.recharge && a.k !== 'item' && a.k !== 'ball' && a.k !== 'run') a = { k: 'none' };
      let pr = a.k === 'move' ? 0 : a.k === 'none' ? 0 : 10; if (a.k === 'move') { const mv = this.moveOf(u, a.i); pr = mv.fx.pr ?? 0; if (mv.cat === 'x' && u.ab.statusPrio) pr++; if (u.m.item === 'flinkklaue' && this.rng.chance(0.2)) { pr += 0.5; } }
      list.push({ u, a, pr, sp: 0 });
    }
    for (const x of list) if (x.a.k === 'move' && (x.a.trans || x.a.mega)) this.transform(x.u, x.a.trans ?? 'resonanz'); for (const x of list) x.sp = this.speed(x.u) + this.rng.next() * 0.5;
    const rev = (this.rule?.slow ? 1 : 0) !== (this.flip > 0 ? 1 : 0) ? -1 : 1; list.sort((a, b) => b.pr - a.pr || (b.sp - a.sp) * rev);
    for (const { u, a } of list) { if (this.over) break; if (!u.alive || this.sides[u.s].active[u.p] !== u) continue; this.act(u, a); this.faintCheck(); }
    if (!this.over) this.endTurn(); if (!this.over) this.autoReplace(); return this.drain();
  }
  moveOf(u: Unit, i: number): Move { if (i < 0 && u.v.charge) return MOVES[u.v.charge]; const s = u.m.moves[i], m = s && s.pp > 0 ? MOVES[s.id] : STRUGGLE; return u.trans === 'titan' ? titanMove(m) : m; }
  canMega(u: Unit) { return this.canTrans(u, 'resonanz'); }
  /** Je Seite und Kampf eine Verwandlung; Bosse nutzen stattdessen ihre Phasen. */
  canTrans(u: Unit, k: Trans): boolean {
    const s = this.sides[u.s], f = u.m.form, own = k === 'resonanz' && s.cfg.mega; if ((!own && !s.cfg.trans?.includes(k)) || s.megaUsed || u.mega || u.m.boss || !u.alive) return false; const sp = speciesOf(u.m.sp), plain = !f || f === 'nacht' || f === 'alt' || f.startsWith('region') || f.startsWith('element_') || f.startsWith('wetter_');
    if (k === 'resonanz') return sp.forms.some(q => q.id === 'resonanz') && (!f || f === 'nacht'); if (k === 'titan') return plain && !sp.evos.length; if (k === 'kristall') return plain && u.m.lv >= 30 && !!this.coreOf(u); return sp.forms.some(q => q.id === 'einklang') && ['Aurelion', 'Nihilith'].every(n => s.cfg.party.some(m => m.egg === undefined && speciesOf(m.sp).name === n));
  }
  transOf(u: Unit): Trans[] { return (['resonanz', 'titan', 'kristall', 'einklang'] as Trans[]).filter(k => this.canTrans(u, k)); }
  coreOf(u: Unit): T | null { const m = u.m.moves.find(x => MOVES[x.id].cat !== 'x'); return m ? MOVES[m.id].type : null; }
  private transform(u: Unit, k: Trans) {
    if (!this.canTrans(u, k)) return; this.sides[u.s].megaUsed = true; const core = this.coreOf(u), o = u.m.form?.startsWith('wetter_') ? undefined : u.m.form, at = o ? '@' + o : ''; this.msg({ resonanz: `${this.nm(u)} tritt in Resonanz mit seinem Trainer!`, titan: `Das Titanensiegel glüht. ${this.nm(u)} wächst über sich hinaus!`, kristall: `Kristalle umhüllen ${this.nm(u)} und singen im Ton des Elements!`, einklang: `Licht und Stille reichen sich die Hand!` }[k], 'info');
    u.orig = o; u.mega = true; u.trans = k; u.left = TRANS[k].turns; if (k === 'kristall') u.core = core; u.v.charge = null; this.chForm(u, k === 'titan' ? 'titan' + at : k === 'kristall' ? `kristall_${core}${at}` : k); const a = u.ab; if (a.weather && this.weather !== a.weather) this.setWeather(a.weather); if (k === 'titan') this.msg(`${this.nm(u)} ragt wie ein Berg über den Kampfplatz!`);
  }
  /** Rückverwandlung; KP-Anteil bleibt erhalten */
  private revert(u: Unit, quiet = false) { if (!u.trans) return; const k = u.trans; u.trans = null; u.mega = false; u.core = null; u.left = 0; if (quiet) { const o = u.max; u.m.form = u.orig; if (u.m.hp > 0) u.m.hp = Math.max(1, Math.round((u.m.hp / o) * maxHp(u.m))); return; } this.chForm(u, u.orig); this.msg(k === 'titan' ? `${this.nm(u)} schrumpft auf seine normale Größe zurück.` : `${this.nm(u)} nimmt wieder seine alte Gestalt an.`); if (k === 'titan') this.stat(u, 'spe', -1, u); }
  private act(u: Unit, a: Action) {
    const sd = this.sides[u.s]; u.v.acted = true;
    if (a.k === 'none') { if (u.v.recharge) { u.v.recharge = false; this.cue('rast', u); this.msg(`${this.nm(u)} muss sich ausruhen.`); } return; }
    if (a.k === 'switch') { if (u.v.bind > 0 && !u.types.includes('spuk')) return this.msg(`${this.nm(u)} wird festgehalten und kann nicht wechseln!`, 'bad'); if (!this.bench(u.s).includes(a.to)) return; this.switchOut(u, a.to); return; }
    if (a.k === 'run') return this.tryRun(u); if (a.k === 'item') return this.useItem(u, a.id, a.to); if (a.k === 'ball') return this.ball(u, a.id);
    if (a.k !== 'move') return;
    // Bewegungshindernisse
    if (u.v.flinch) { this.cue('schreck', u); this.msg(`${this.nm(u)} schreckt zurück!`); return; }
    if (u.m.st === 'slp') { if ((u.m.slp = (u.m.slp ?? 1) - 1) < 0) this.cure(u, '{n} ist aufgewacht!'); else { u.v.charge = null; this.cue('schlaf', u); return this.msg(`${this.nm(u)} schläft tief und fest.`); } }
    const mv = this.moveOf(u, a.i);
    if (u.m.st === 'frz') { if (mv.type === 'glut' || this.rng.chance(0.2)) this.cure(u, '{n} ist wieder aufgetaut!'); else { this.cue('eis', u); return this.msg(`${this.nm(u)} ist eingefroren!`); } }
    if (u.m.st === 'par' && this.rng.chance(0.25)) { u.v.charge = null; this.cue('gelaehmt', u); return this.msg(`${this.nm(u)} ist paralysiert und kann sich nicht bewegen!`); }
    if (u.v.cnf > 0) { u.v.cnf--; if (!u.v.cnf) { this.cue('klar', u); this.msg(`${this.nm(u)} ist nicht mehr verwirrt.`); } else { this.cue('verwirrt', u); this.msg(`${this.nm(u)} ist verwirrt.`); if (this.rng.chance(0.33)) { const s = statsOf(u.m); return this.hurt(u, ((((2 * u.m.lv) / 5 + 2) * 40 * s[1]) / s[2] / 50 + 2), 'Es verletzt sich vor Verwirrung selbst!'); } } }
    if (a.i >= 0 && u.m.moves[a.i]?.pp > 0) u.m.moves[a.i].pp--; this.useMove(u, mv, a.target);
  }
  private useMove(u: Unit, mv: Move, target?: [number, number]) {
    const f = mv.fx; if (!f.protect) u.v.protN = 0;
    if (f.chg && !u.v.charge && !(f.wx && f.wx === this.weather)) { u.v.charge = mv.id; this.cue('ladung', u); this.msg(`${this.nm(u)} sammelt Kraft für ${mv.name}!`); return; } u.v.charge = null;
    const selfish = mv.cat === 'x' && !f.foe && !f.st && !f.cnf && !f.leech && !f.haz; let ts = selfish ? [u] : this.targetsOf(u, mv, target);
    this.msg(`${this.nm(u)} setzt ${mv.name} ein!`); this.e({ t: 'move', s: u.s, p: u.p, move: mv.id, targets: ts.map(t => [t.s, t.p]), type: mv.type, anim: mv.anim }); if (!ts.length) return this.msg('Doch es gibt kein Ziel.');
    if (mv.cat === 'x') { this.statusMove(u, mv, ts); u.v.boost = f.ally && this.size === 1 ? u.v.boost : 1; return; }
    let dealt = 0, hitAny = false; const spread = ts.length > 1;
    for (const d of ts) {
      if (!d.alive) continue; if (d.v.protect) { this.cue('blocken', d); this.msg(`${this.nm(d)} schützt sich!`); continue; } if (!this.rng.chance(this.accuracy(u, d, mv))) { this.cue('ausweichen', d); this.msg(`${this.nm(u)}s Attacke verfehlt ${this.nm(d)}!`); continue; }
      if (d.ab.absorb === mv.type) { this.cue('faehigkeit', d); this.msg(`${this.nm(d)}: ${d.abName} fängt die Attacke ab!`, 'info'); if (d.ab.absorbStat) this.stat(d, d.ab.absorbStat, 1, d); else this.heal(d, d.max / 4, '{n} regeneriert sich!'); continue; }
      const e = this.effOn(mv, u, d); if (!e) { this.e({ t: 'hit', s: d.s, p: d.p, eff: 0, crit: false, dmg: 0 }); this.msg(`Es hat keine Wirkung auf ${this.nm(d)} ...`); continue; }
      const n = f.hits ? (u.ab.maxHits ? f.hits[1] : f.hits[0] === f.hits[1] ? f.hits[0] : this.rng.weighted([2, 3, 4, 5], k => [35, 35, 15, 15][k - 2])) : 1; let hits = 0;
      for (let i = 0; i < n && d.alive && u.alive; i++) {
        const cr = (this.rule?.crit ? 1 : 0) + (f.hi ? 1 : 0) + (u.ab.critUp ?? 0) + (u.m.item === 'scharflinse' ? 1 : 0), crit = !d.ab.noCrit && this.rng.chance([1 / 24, 1 / 8, 1 / 2, 1][Math.min(3, cr)]);
        let dmg = this.damage(u, d, mv, { crit, r: 0.85 + this.rng.next() * 0.15, spread }); const before = d.m.hp, cb = i === 0 && d.v.mark ? comboOf(d.v.mark[0], mv.type) : undefined;
        // Boss-Schild: Schaden stoppt an Phasengrenzen
        if (d.m.boss && d.phase < 2) { const lim = Math.ceil(d.max * (d.phase === 0 ? 0.6 : 0.25)); if (before - dmg < lim) dmg = Math.max(1, before - lim); }
        if (dmg >= before) { if (before === d.max && d.ab.sturdy) { dmg = before - 1; this.cue('faehigkeit', d); this.msg(`${this.nm(d)} hält dank ${d.abName} stand!`, 'info'); } else if (before === d.max && d.m.item === 'fokusband' && !d.v.sash && before > 1) { d.v.sash = true; dmg = before - 1; this.msg(`${this.nm(d)} hält dank Fokusband stand!`, 'info'); } }
        if (dmg >= before && d.s === 0 && !d.v.heart && before > 1 && d.m.fr >= 220 && this.rng.chance(0.12)) { d.v.heart = true; dmg = before - 1; this.cue('faehigkeit', d); this.msg(`${this.nm(d)} hält durch, weil es dich nicht enttäuschen will!`, 'info'); }
        if (cb) this.e({ t: 'combo', s: d.s, p: d.p, id: cb.id, name: cb.name, a: d.v.mark![0], b: mv.type }); dmg = Math.min(dmg, before); this.e({ t: 'hit', s: d.s, p: d.p, eff: e, crit, dmg }); if (dmg > 0) this.hurt(d, dmg); if (crit) this.msg('Ein Volltreffer!', 'info'); if (cb && d.alive) this.combo(u, d, cb); else if (cb) d.v.mark = null; if (i === 0 && !cb) d.v.mark = [mv.type, this.turnNo]; d.v.fresh = false; if (d.shield > 0 && (e > 1 || crit)) { d.shield--; this.cue('wall', d); this.msg(d.shield ? `Der Schild von ${this.nm(d)} bekommt Risse!` : `Der Schild von ${this.nm(d)} zerbricht!`, 'good'); } dealt += dmg; d.v.dmgTaken += dmg; hits++; hitAny = true;
        if (d.m.st === 'frz' && mv.type === 'glut') this.cure(d, '{n} ist aufgetaut!'); if (d.m.st === 'slp' && i === 0 && this.rng.chance(0.25)) this.cure(d, '{n} wird wachgerüttelt!'); if (d.alive && d.ab.onHit) this.stat(d, d.ab.onHit[0], d.ab.onHit[1], d); if (d.alive) this.bossPhase(d);
        if (mv.contact && u.alive) { if (d.ab.contact && this.rng.chance(d.ab.contact[1] / 100)) this.setStatus(u, d.ab.contact[0], d); if (d.ab.contactDmg) this.hurt(u, u.max / d.ab.contactDmg, '{n} verletzt sich an Dornen!'); if (d.m.item === 'beulenhelm' && u.alive) this.hurt(u, u.max / 6, '{n} stößt sich am Stachelhelm!'); }
      }
      if (e > 1) this.msg(e >= 4 ? 'Das ist extrem effektiv!' : 'Das ist sehr effektiv!', 'good'); else if (e < 1) this.msg('Das ist nicht sehr effektiv ...', 'bad'); if (n > 1) this.msg(`${hits} Treffer!`);
      if (d.alive) this.secondary(u, d, mv); if (!d.alive && u.alive && u.ab.onKo) this.stat(u, u.ab.onKo[0], u.ab.onKo[1], u); this.berry(d);
    }
    if (dealt > 0 && u.alive) {
      if (f.dr) this.heal(u, (dealt * f.dr) / 100, '{n} entzieht Energie!'); if (f.rec && !u.ab.noRecoil) this.hurt(u, (dealt * f.rec) / 100, '{n} erleidet Rückstoß!', 'recoil'); if (u.m.item === 'lebensorb' && u.alive) this.hurt(u, u.max / 10, 'Der Opferstein zehrt an {n}.', 'recoil');
      if (f.self && u.alive && this.rng.chance(((f.selfP ?? 100) / 100) * (u.ab.sideUp && f.selfP! < 100 ? 2 : 1))) f.self.forEach(([k, n]) => this.stat(u, k, n, u)); if (f.rch) u.v.recharge = true; this.berry(u);
    }
    if (u.trans === 'titan' && dealt > 0) this.titanFx(u, ts[0], mv.type); u.v.boost = 1; if (f.pivot && hitAny && u.alive) { const b = this.bench(u.s); if (b.length && !this.sideDown(1 - u.s)) this.switchOut(u, u.s === 1 || this.cfg.me.ai !== undefined ? chooseReplacement(this, u.s) : b[0]); }
  }
  private bossPhase(d: Unit) {
    if (!d.m.boss || d.phase >= 2 || d.m.hp > Math.ceil(d.max * (d.phase === 0 ? 0.6 : 0.25))) return; d.phase++; this.cue('phase', d); this.msg(`${this.nm(d)} entfesselt seine Urkraft! (Phase ${d.phase + 1})`, 'bad'); if (d.m.st) this.cure(d, '{n} schüttelt jede Schwäche ab!');
    (Object.keys(d.st) as StatKey[]).forEach(k => { if (d.st[k] < 0) d.st[k] = 0; }); const bd = BOSSES[speciesOf(d.m.sp).name]; if (bd) { this.msg(d.phase === 1 ? bd.t1 : bd.t2, 'bad'); d.ov = null; for (const m of d.phase === 1 ? bd.p1 : bd.p2) this.mech(d, m); return; } const t = d.types, w: Partial<Record<T, Weather>> = { glut: 'sonne', flut: 'regen', blitz: 'gewitter', frost: 'schnee', fels: 'sandsturm', erde: 'sandsturm', licht: 'sternenregen', spuk: 'nebel' }; const tr: Partial<Record<T, Terrain>> = { flora: 'blumen', psyche: 'traum', metall: 'strom', schatten: 'geister', gift: 'geister', drache: 'traum', wind: 'strom' };
    if (d.phase === 1) { const ww = t.map(x => w[x]).find(Boolean); if (ww) this.setWeather(ww, 8); else { const q = t.map(x => tr[x]).find(Boolean); if (q) this.setTerrain(q, 8); } this.stat(d, statsOf(d.m)[1] > statsOf(d.m)[3] ? 'atk' : 'spa', 1, d); } else { this.stat(d, 'spe', 1, d); this.stat(d, 'def', 1, d); this.stat(d, 'spd', 1, d); }
  }
  private mech(d: Unit, m: Mech) {
    const foes = this.units(1 - d.s); switch (m.k) {
      case 'schild': d.shield = m.n; this.cue('schutz', d); this.msg(`Ein Schild umgibt ${this.nm(d)}. ${m.n === 1 ? 'Ein sehr effektiver Treffer oder Volltreffer zerbricht' : `${m.n} sehr effektive Treffer oder Volltreffer zerbrechen`} ihn!`, 'info'); break; case 'typ': d.ov = [m.t]; this.msg(`${this.nm(d)} ist jetzt reiner ${TYPE_NAME[m.t]}-Typ!`, 'info'); break; case 'heil': this.heal(d, d.max * m.n, '{n} schöpft neue Kraft!'); break;
      case 'welle': foes.forEach(f => this.setStatus(f, m.st, d)); break; case 'wetter': if (this.weather !== m.w) this.setWeather(m.w, 8); break; case 'boden': if (this.terrain !== m.t) this.setTerrain(m.t, 8); break; case 'wert': m.s.forEach(([k, n]) => this.stat(d, k, n, d)); break; case 'senken': foes.forEach(f => this.stat(f, m.s[0], m.s[1], d)); break;
      case 'falle': this.sides[1 - d.s].haz.add(m.h); this.msg(m.h === 'splitter' ? 'Spitze Splitter schweben um dein Team!' : 'Giftdornen liegen vor deinem Team!', 'bad'); break; case 'umkehr': this.flip = 5; this.msg('Die Zeit läuft verkehrt herum: Fünf Runden lang handeln die Langsamen zuerst!', 'info'); break; case 'fluch': foes.forEach(f => { f.v.curse = 4; this.cue('saat', f); }); this.msg('Ein Fluch zehrt vier Runden lang an deinem Lumi.', 'bad'); break;
      case 'spiegel': foes.forEach(f => (Object.keys(f.st) as StatKey[]).forEach(k => { if (f.st[k] > d.st[k]) d.st[k] = f.st[k]; })); this.msg(`${this.nm(d)} spiegelt alle Wertsteigerungen!`, 'info'); break; case 'wirr': foes.forEach(f => this.confuse(f)); break;
    }
  }
  /** Element-Kombination: Zusatzwirkung; der Schadensbonus steckt in damage() */
  private combo(u: Unit, d: Unit, c: Combo) { d.v.mark = null; this.msg(`${c.name}! ${c.text}`, 'info'); if (c.st) this.setStatus(d, c.st, u); if (c.stat) this.stat(d, c.stat[0], c.stat[1], u); if (c.cnf) this.confuse(d); }
  private titanFx(u: Unit, d: Unit, t: T) { const q = TITAN[t]; if (this.over) return; if (q.w && this.weather !== q.w && !this.rule?.weather) this.setWeather(q.w); if (q.t && this.terrain !== q.t && !this.rule?.terrain) this.setTerrain(q.t); if (q.foe && d.alive) this.stat(d, q.foe[0], q.foe[1], u); if (q.self && u.alive) this.stat(u, q.self[0], q.self[1], u); if (q.heal) this.heal(u, u.max / q.heal, '{n} badet im Morgenlicht.'); if (q.haz && !this.sides[1 - u.s].haz.has(q.haz)) { this.sides[1 - u.s].haz.add(q.haz); this.msg('Spitze Splitter schweben um das getroffene Team!'); } }
  private berry(u: Unit) { if (u.alive && u.m.item === 'sinnbeere' && u.m.hp <= u.max / 3) { u.m.item = undefined; this.heal(u, u.max / 4, '{n} isst seine Sinnbeere!'); } }
  private secondary(u: Unit, d: Unit, mv: Move) {
    const f = mv.fx, k = u.ab.sideUp ? 2 : 1; if (f.st && this.rng.chance((f.st[1] * k) / 100)) this.setStatus(d, f.st[0], u); if (f.cnf && this.rng.chance((f.cnf * k) / 100)) this.confuse(d); if (f.fl && !d.v.acted && !d.ab.noFlinch && this.rng.chance((f.fl * k) / 100)) d.v.flinch = true;
    if (f.foe && this.rng.chance(((f.foeP ?? 100) * k) / 100)) f.foe.forEach(([s, n]) => this.stat(d, s, n, u)); if (f.bind && !d.v.bind) { d.v.bind = this.rng.int(3, 5); this.cue('fessel', d); this.msg(`${this.nm(d)} wird festgehalten!`); }
  }
  confuse(d: Unit, loud = false) { if (d.v.cnf || d.ab.noConf) { if (loud) this.msg('Es zeigt keine Wirkung.'); return; } d.v.cnf = this.rng.int(2, 5); this.cue('verwirrt', d); this.msg(`${this.nm(d)} wird verwirrt!`); }
  private statusMove(u: Unit, mv: Move, ts: Unit[]) {
    const f = mv.fx;
    if (f.protect) { if (this.rng.chance(1 / 3 ** u.v.protN)) { u.v.protect = true; u.v.protN++; this.cue('schutz', u); this.msg(`${this.nm(u)} hüllt sich in einen Schutzkreis.`); } else { u.v.protN = 0; this.msg('Der Schutz misslingt!'); } return; }
    if (f.w) return this.weather === f.w ? this.msg('Das Wetter bleibt, wie es ist.') : this.setWeather(f.w); if (f.t) return this.terrain === f.t ? this.msg('Nichts verändert sich.') : this.setTerrain(f.t);
    if (f.scr) { this.sides[u.s].scr[f.scr] = 5; this.cue('wall', u); return this.msg(`Ein ${f.scr === 'p' ? 'Schutzwall gegen physische' : 'Lichtschild gegen spezielle'} Attacken entsteht!`); }
    if (f.haz) { this.sides[1 - u.s].haz.add(f.haz); return this.msg(f.haz === 'splitter' ? 'Spitze Splitter schweben um das gegnerische Team!' : 'Giftdornen liegen vor dem gegnerischen Team!'); }
    if (f.clear) { this.sides[u.s].haz.clear(); u.v.leech = null; u.v.bind = 0; return this.msg('Eine Brise fegt alle Fallen davon.'); }
    if (f.cure) { this.sides[u.s].cfg.party.forEach(m => { m.st = null; }); this.units(u.s).forEach(x => this.e({ t: 'status', s: x.s, p: x.p, st: null })); return this.msg('Das ganze Team ist von Statusproblemen befreit!', 'good'); }
    if (f.ally) { const al = this.units(u.s).find(x => x !== u) ?? u; al.v.boost = 1.5; return this.msg(`${this.nm(al)} fühlt sich angefeuert!`); }
    if (f.rest) { if (u.m.hp >= u.max) return this.msg('Es ist bereits topfit.'); u.m.st = 'slp'; u.m.slp = 2; this.e({ t: 'status', s: u.s, p: u.p, st: 'slp' }); this.heal(u, u.max, '{n} schläft und erholt sich!'); return; }
    if (f.heal) { let p = f.heal / 100; if (mv.id === 'photosynthese') p = this.weather === 'sonne' ? 0.66 : this.weather ? 0.33 : 0.5; if (!this.heal(u, u.max * p, '{n} erholt sich!')) this.msg('Die KP sind bereits voll.'); return; }
    if (f.self) f.self.forEach(([k, n]) => this.stat(u, k, n, u));
    if (!f.foe && !f.st && !f.cnf && !f.leech) return;
    for (let d of ts) {
      if (!d.alive) continue; if (d.v.protect) { this.cue('blocken', d); this.msg(`${this.nm(d)} schützt sich!`); continue; } if (d.ab.mirror && d.s !== u.s) { this.cue('faehigkeit', d); this.msg(`${this.nm(d)}: ${d.abName} wirft die Attacke zurück!`, 'info'); d = u; } if (d.ab.absorb === mv.type || effectiveness(mv.type, d.types) === 0) { this.msg(`Es hat keine Wirkung auf ${this.nm(d)} ...`); continue; }
      if (!this.rng.chance(this.accuracy(u, d, mv))) { this.cue('ausweichen', d); this.msg(`${this.nm(d)} weicht aus!`); continue; }
      if (f.st) this.setStatus(d, f.st[0], u, true); if (f.cnf) this.confuse(d, true); if (f.leech) { if (d.types.includes('flora') || d.v.leech) this.msg('Es zeigt keine Wirkung.'); else { d.v.leech = [u.s, u.p]; this.cue('saat', d); this.msg(`${this.nm(d)} wurde bepflanzt!`); } } f.foe?.forEach(([k, n]) => this.stat(d, k, n, u));
    }
  }
  /* ---- Wechsel, Items, Fang, Flucht ---- */
  private leave(u: Unit) { u.v.mark = null; if (u.trans) this.revert(u, true); else if (u.m.form === 'resonanz' || u.m.form?.startsWith('wetter_')) { const o = u.max; u.m.form = undefined; if (u.m.hp > 0) u.m.hp = Math.max(1, Math.round((u.m.hp / o) * maxHp(u.m))); } if (u.ab.regen && u.alive) u.m.hp = Math.min(u.max, u.m.hp + Math.floor(u.max / 3)); }
  private switchOut(u: Unit, to: number) { this.msg(u.s ? `${this.cfg.foe.name} ruft ${monName(u.m)} zurück!` : `Komm zurück, ${monName(u.m)}!`); this.leave(u); this.e({ t: 'out', s: u.s, p: u.p }); this.onEnter(this.place(u.s, u.p, to)); }
  needReplace(s = 0): number[] { if (this.over) return []; const b = this.bench(s).length; return this.sides[s].active.map((u, p) => (u && u.alive ? -1 : p)).filter(p => p >= 0 && p < this.size).slice(0, b); }
  replace(p: number, idx: number, s = 0): Ev[] { if (this.bench(s).includes(idx)) this.onEnter(this.place(s, p, idx)); this.faintCheck(); return this.drain(); }
  private autoReplace() { for (const s of [1, 0]) { if (s === 0 && this.cfg.me.ai === undefined) continue; let g = 0; while (!this.over && this.needReplace(s).length && g++ < 12) { const p = this.needReplace(s)[0]; this.onEnter(this.place(s, p, chooseReplacement(this, s))); this.faintCheck(); } } }
  private tryRun(u: Unit) { if (this.cfg.rules?.noRun || (this.cfg.kind !== 'wild' && this.cfg.kind !== 'boss')) return this.msg('Aus diesem Kampf kannst du nicht fliehen!', 'bad'); const f = this.units(1)[0]; const ok = u.ab.flee || u.m.item === 'rauchball' || !f || this.rng.chance(Math.min(1, (this.speed(u) / this.speed(f)) * 0.5 + 0.25 + this.runs++ * 0.2)); if (ok) { this.cue('flucht', u); this.msg('Du bist entkommen!'); this.finish('run'); } else this.msg('Die Flucht misslingt!', 'bad'); }
  /** Dürfen noch Gegenstände benutzt werden? */
  itemsLeft(s: number) { return this.rule?.items === undefined || this.sides[s].itemN < this.rule.items; }
  private useItem(u: Unit, id: string, to: number) {
    if (!this.itemsLeft(u.s)) return this.msg('Mehr Gegenstände erlaubt die Regel dieses Kampfes nicht.', 'bad'); const it = ITEMS[id], sd = this.sides[u.s], m = sd.cfg.party[to] ?? u.m, au = sd.active.find(x => x && x.idx === to) ?? null; sd.itemN++; if (au) this.cue('item', au); this.msg(`${u.s ? this.cfg.foe.name : "Du"} ${u.s ? "setzt" : "setzt"} ${it.name} ein.`.replace("Du setzt", "Du benutzt").replace(/^(Du benutzt .*) ein\.$/, "$1.")); if (u.s) { const k = sd.items.indexOf(id); if (k >= 0) sd.items.splice(k, 1); }
    if (it.xstat && au) return this.stat(au, it.xstat as StatKey, 2, au);
    if (it.revive && m.hp <= 0) { m.hp = Math.max(1, Math.floor(maxHp(m) * it.revive)); m.st = null; return this.msg(`${monName(m)} ist wieder bei Kräften!`, 'good'); }
    if (it.heal && m.hp > 0) { if (au) this.heal(au, it.heal, '{n} erholt sich!'); else m.hp = Math.min(maxHp(m), m.hp + it.heal); }
    if (it.cure && m.st && it.cure.includes(m.st)) { if (au) this.cure(au, '{n} ist geheilt!'); else m.st = null; } if (it.cure?.includes('cnf') && au) au.v.cnf = 0; if (it.pp) m.moves.forEach(k => (k.pp = Math.min(maxPp(k.id), k.pp + it.pp!)));
  }
  catchCtx(): CatchCtx { const c = this.cfg.catchCtx, t = this.units(1)[0]; return { turn: this.turnNo, night: c?.night ?? false, part: c?.part ?? 'mittag', weather: this.weather, biome: c?.biome ?? 'wiese', water: c?.water ?? false, caught: !!t && !!c?.dex(t.m.sp), region: this.cfg.region ?? 1, abMul: this.units(0).some(u => u.ab.catchUp) ? 1.2 : 1 }; }
  private ball(u: Unit, id: string) {
    const d = this.units(1)[0]; if (!d) return; if ((this.cfg.kind !== 'wild' && this.cfg.kind !== 'boss') || this.cfg.rules?.noCatch) return this.msg('Der Trainer wehrt das Prisma ab! Diebstahl ist strafbar.', 'bad'); if (this.units(1).length > 1) return this.msg('Es sind zu viele Lumis da, du kannst nicht zielen!', 'bad');
    this.msg(`Du wirfst ${ITEMS[id].name}!`); const c = this.catchCtx(); if (d.m.boss && d.phase < 1 && id !== 'meisterprisma') { this.e({ t: 'ball', id, p: d.p, shakes: 0, caught: false }); return this.msg('Seine Aura ist zu stark! Du musst es erst schwächen.', 'bad'); }
    const r = throwBall(id, d.m, c, this.rng); this.e({ t: 'ball', id, p: d.p, shakes: r.shakes, caught: r.caught });
    if (r.caught) { this.msg(`${monName(d.m)} wurde gefangen!`, 'good'); this.leave(d); const o = maxHp(d.m); d.m.boss = undefined; if (d.m.form === 'boss') d.m.form = undefined; d.m.hp = Math.max(1, Math.round((d.m.hp / o) * maxHp(d.m))); d.m.ball = id; if (id === 'freundprisma') d.m.fr = 180; if (id === 'heilprisma') { d.m.hp = maxHp(d.m); d.m.st = null; } this.caughtMon = d.m; this.giveExp(d, 0.8); this.finish('caught'); } else this.msg(['Oh nein, es ist sofort ausgebrochen!', 'Es hat sich befreit!', 'Fast hättest du es gehabt!', 'Mist, das war knapp!'][Math.min(3, r.shakes)]);
  }
  /* ---- K. o., Erfahrung, Ende ---- */
  private sideDown(s: number) { return !this.units(s).length && !this.bench(s).length; }
  private done = new Set<Unit>();
  private faintCheck() {
    for (const s of [0, 1]) for (const u of this.sides[s].active) if (u && !u.alive && !this.done.has(u)) { this.done.add(u); this.msg(`${this.nm(u)} wurde besiegt!`, s ? 'good' : 'bad'); this.e({ t: 'faint', s, p: u.p }); this.leave(u); u.m.st = null; if (s === 1) this.giveExp(u); else u.m.fr = Math.max(0, u.m.fr - 1); }
    if (this.over) return; if (this.sideDown(0)) { this.finish('lose'); } else if (this.sideDown(1)) this.finish('win');
  }
  private giveExp(d: Unit, k = 1) {
    if (this.cfg.rules?.noExp || this.cfg.me.ai !== undefined) return; const sp = speciesOf(d.m.sp), party = this.cfg.me.party, act = [...this.sides[0].used].filter(i => party[i].hp > 0), lead = party.some(m => m.hp > 0 && ABILITIES[abilityOf(m)].fx.exp) ? 1.15 : 1; const hi = sp.base.indexOf(Math.max(...sp.base));
    party.forEach((m, i) => { if (m.hp <= 0 || m.egg !== undefined) return; const part = act.includes(i), ratio = ((2 * d.m.lv + 10) / (d.m.lv + m.lv + 10)) ** (m.lv > d.m.lv ? 7 : 1.8); let n = ((sp.exp * d.m.lv) / 6) * (this.cfg.kind === 'wild' ? 1 : 1.5) * ratio * (part ? 1 : 0.6) * lead * k * (this.cfg.expMul ?? 1); if (m.item === 'glueckssei') n *= 1.5; if (d.m.boss) n *= 1.5; n = Math.max(1, Math.floor(n)); if (m.lv >= 100) return; addEv(m, hi, part ? 2 : 1); const g = gainExp(m, n); this.ev.push({ t: 'exp', idx: i, n, levels: g.levels, learn: g.learn }); this.log.push(`${monName(m)} erhält ${n} Erfahrung.`); if (g.levels.length) this.msg(`${monName(m)} erreicht Level ${m.lv}!`, 'good'); });
  }
  private endTurn() {
    if (this.flip > 0 && --this.flip === 0) this.msg('Die Zeit läuft wieder richtig herum.', 'info'); const R = this.rule; if (R) {
      if (R.quake && this.turnNo % R.quake === 0) { this.e({ t: 'bebt' }); this.msg('Der Boden bebt!', 'info'); for (const u of this.units()) if (!u.types.includes('wind')) this.hurt(u, u.max / 10, undefined, 'weather'); } if (R.grow && this.turnNo % R.grow[0] === 0) this.units().forEach(u => this.stat(u, R.grow![1], 1, u));
      for (const u of this.units()) { if (R.heal && u.types.some(t => R.heal!.includes(t))) this.heal(u, u.max / 16, '{n} schöpft Kraft aus diesem Ort.'); if (R.hurt && this.turnNo % 2 === 0 && !u.types.some(t => R.hurt!.includes(t))) this.hurt(u, u.max / 16, 'Der Kampfplatz zehrt an {n}.', 'weather'); } this.faintCheck(); if (this.over) return;
    }
    for (const u of this.units()) { if (u.v.mark && this.turnNo - u.v.mark[1] >= 1) u.v.mark = null; if (u.v.curse > 0) { u.v.curse--; this.hurt(u, u.max / 10, 'Der Fluch zehrt an {n}.', 'psn'); } if (u.trans === 'einklang' && u.alive) this.hurt(u, u.max / 20, 'Der Einklang kostet {n} Kraft.', 'recoil'); if (u.alive && u.left > 0 && --u.left === 0) this.revert(u); }
    if (this.weather) { if (this.wT > 0 && --this.wT === 0) { this.msg(`${WEATHER_NAME[this.weather]} lässt nach.`, 'info'); this.weather = this.perma; this.e({ t: 'weather', w: this.weather }); this.units().forEach(u => this.weatherForm(u)); } }
    if (this.terrain && this.tT > 0 && this.tT < 90 && --this.tT === 0) { this.msg(`Das ${TERRAIN_NAME[this.terrain]} verschwindet.`, 'info'); this.setTerrain(null); }
    for (const u of this.byspeed(this.units())) {
      if (!u.alive) continue; const a = u.ab, M = u.max;
      if (this.weather === 'sandsturm' && !a.noWeatherDmg && !u.types.some(t => t === 'fels' || t === 'erde' || t === 'metall')) this.hurt(u, M / 16, 'Der Sandsturm trifft {n}!', 'weather');
      if (this.weather === 'gewitter' && u.alive && this.rng.chance(0.08) && !u.types.some(t => t === 'blitz' || t === 'erde')) this.hurt(u, M / 8, 'Ein Blitz schlägt bei {n} ein!', 'weather');
      if (!u.alive) continue; if (a.healIn && (a.healIn === this.weather || (a.healIn === 'regen' && this.weather === 'gewitter'))) this.heal(u, M / 16, '{n} genießt das Wetter.'); if (this.terrain === 'blumen' && !u.types.includes('wind')) this.heal(u, M / 16); if (u.m.item === 'reste') this.heal(u, M / 16, '{n} knabbert Proviant.');
      if (a.healEnd) this.units(u.s).forEach(x => this.heal(x, x.max / a.healEnd!, 'Heilaura stärkt {n}.')); if (a.cureEnd) this.units(u.s).forEach(x => { if (x.m.st && this.rng.chance(a.cureEnd! / 100)) this.cure(x, 'Reinigung heilt {n}!'); });
      if (u.v.leech) { const by = this.sides[u.v.leech[0]].active[u.v.leech[1]]; if (by?.alive) { const n = Math.max(1, Math.floor(M / 8)); this.hurt(u, n, 'Egelsaat entzieht {n} Kraft!'); this.heal(by, n); } } if (!u.alive) continue;
      if (u.m.st === 'brn') this.hurt(u, M / 16, '{n} leidet unter der Verbrennung.', 'brn'); if (u.m.st === 'psn') this.hurt(u, M / 8, '{n} leidet unter dem Gift.', 'psn'); if (u.m.st === 'tox') this.hurt(u, (M / 16) * Math.min(15, ++u.v.turns), '{n} leidet unter dem schweren Gift.', 'psn'); if (!u.alive) continue;
      if (u.v.bind > 0) { u.v.bind--; if (u.v.bind) this.hurt(u, M / 8, '{n} wird eingequetscht!'); else this.msg(`${this.nm(u)} befreit sich.`); } if (!u.alive) continue; if (a.endStat && u.st[a.endStat[0]] < 6) this.stat(u, a.endStat[0], a.endStat[1], u); this.berry(u);
    }
    for (const s of this.sides) for (const k of ['p', 's'] as const) if (s.scr[k] > 0 && --s.scr[k] === 0) this.msg('Ein Schild verblasst.'); this.faintCheck();
    if (!this.over && this.turnNo >= 300) this.finish(this.units(0).reduce((a, u) => a + u.m.hp / u.max, 0) + this.bench(0).length >= this.units(1).reduce((a, u) => a + u.m.hp / u.max, 0) + this.bench(1).length ? 'win' : 'lose');
  }
  private finish(r: Result) { if (this.over) return; this.over = r; for (const s of this.sides) for (const u of s.active) if (u && !this.done.has(u)) this.leave(u); this.e({ t: 'end', r }); }
}
const tm = new Map<string, Move>();
/** Attacke eines Titanen: Schaden wird zum Titanenschlag seines Elements, Statusattacken werden zu Schutz */
export function titanMove(m: Move): Move { const hit = tm.get(m.id); if (hit) return hit; const r: Move = m.cat === 'x' ? { ...m, name: 'Titanenwall', type: 'neutral', acc: 0, desc: 'Der Titan stemmt sich gegen jeden Angriff dieser Runde.', fx: { protect: true, pr: 4 } } : { ...m, name: TITAN[m.type].name, pow: Math.min(130, Math.max(85, Math.round(((m.fx.hits ? m.pow * 3 : m.pow || 60) * 1.25) / 5) * 5)), acc: 0, contact: false, fx: {} }; tm.set(m.id, r); return r; }
export { formOf };
