import { T, TYPES } from './types';
import { MOVE_LIST, movesOf, Move, Weather } from './moves';
import { ABILITIES } from './abilities';
import { ARCHES, ARCHE, Arche, ROOTS, TYPE_LORE } from './archetypes';
import { LEGENDS, STARTERS } from './legends';
import type { Biome } from './regions';
import { Rng, hash, rngOf } from '../core/rng';

export type DayPart = 'morgen' | 'vormittag' | 'mittag' | 'nachmittag' | 'abend' | 'nacht';
export interface EvoCond { kind: 'level' | 'stein' | 'freundschaft' | 'tausch' | 'tag' | 'nacht' | 'wetter' | 'ort' | 'item' | 'attacke' | 'geschlecht' | 'region' | 'geheim'; lv?: number; item?: string; weather?: Weather; biome?: Biome; move?: string; g?: 'm' | 'w'; region?: number }
export interface Evo { to: number; c: EvoCond }
export type FormKind = 'resonanz' | 'regional' | 'alternativ' | 'element' | 'zeit' | 'wetter' | 'boss' | 'legende' | 'titan' | 'kristall' | 'geheim';
export interface Form { id: string; name: string; kind: FormKind; types: T[]; base: number[]; ability?: string; cond: string }
export type Rarity = 0 | 1 | 2 | 3 | 4 | 5; // gewöhnlich, ungewöhnlich, selten, sehr selten, legendär, mythisch/geheim
export const RARITY_NAME = ['Gewöhnlich', 'Ungewöhnlich', 'Selten', 'Sehr selten', 'Legendär', 'Mythisch'];
export interface Species {
  id: number; name: string; types: T[]; base: number[]; abilities: [string, string, string]; arche: string; stage: number; maxStage: number; fam: number; evos: Evo[]; from?: number;
  rarity: Rarity; region: number; biomes: Biome[]; height: number; weight: number; desc: string; lore: string; egg: string; female: number; catchRate: number; growth: number; exp: number; seed: number;
  forms: Form[]; learn: [number, string][]; eggMoves: string[]; tags: string[]; fossil?: number; catchHint: string; hatch: number;
}
export const SPECIES: Species[] = [];
export const FAMILIES: number[][] = [];
export const byName: Record<string, Species> = {};
const TARGET_FAMS = 79; // Familien je Region zusätzlich zu Startern, Fossilien, Legenden

/* ---------- Bausteine ---------- */
function stats(ar: Arche, bst: number, r: Rng, skew = 0.22): number[] {
  const w = ar.w.map(x => x * (1 - skew + r.next() * skew * 2)); const s = w.reduce((a, b) => a + b, 0);
  return w.map(x => Math.max(18, Math.round((x / s) * bst)));
}
const PAL_AB: Partial<Record<T, string[]>> = { glut: ['glutkoerper', 'sonnenkind', 'chlorolauf'], flut: ['regentau', 'flossenlauf', 'regenmacher'], flora: ['chlorolauf', 'sporenhaut', 'bluetenpfad'], blitz: ['statik', 'stromquelle', 'gewitterseele'], frost: ['eisbad', 'schneelauf', 'schneeherz'], kraft: ['leidenschaft', 'trotz', 'siegesrausch'], gift: ['giftstacheln', 'immunitaet', 'schelm'], erde: ['sandlauf', 'sandatem', 'panzerung'], wind: ['scharfblick', 'fluchtwind', 'kaltstart'], psyche: ['gelassen', 'traumweber', 'spiegelhaut'], chitin: ['durchblick', 'feinschliff', 'anlauf'], fels: ['zaehigkeit', 'steinschaedel', 'sandatem'], spuk: ['nebelgestalt', 'geistertor', 'schelm'], drache: ['schuppenwall', 'bedrohung', 'dornenkleid'], schatten: ['siegesrausch', 'starrer_blick', 'bedrohung'], metall: ['klarkoerper', 'filter', 'bollwerk'], licht: ['heilaura', 'reinigung', 'sternenrufer'], neutral: ['gluecksgriff', 'meisterschaft', 'erneuerung'] };
const GEN_AB = ['wachgeist', 'geschmeidig', 'dickfell', 'gelassen', 'scharfblick', 'feinschliff', 'trommler', 'teamgeist', 'spuernase', 'lockruf', 'lehrmeister', 'ignorant', 'erneuerung', 'meisterschaft', 'gluecksgriff', 'dornenkleid', 'trotz', 'seelenrausch', 'anlauf', 'urkraft'];
function abilities(types: T[], r: Rng): [string, string, string] {
  const a = r.chance(0.45) ? 'pinch_' + types[0] : r.pick(PAL_AB[types[0]]!);
  const abs = ABILITIES['absorb_' + (types[1] ?? types[0])] ? 'absorb_' + (types[1] ?? types[0]) : null;
  let b = r.chance(0.35) && abs ? abs : r.chance(0.5) ? r.pick(PAL_AB[types[types.length - 1]]!) : r.pick(GEN_AB);
  if (b === a) b = 'pinch_' + types[0] === a ? GEN_AB[r.int(0, 9)] : 'pinch_' + types[0];
  let c = r.pick(GEN_AB); while (c === a || c === b) c = r.pick(GEN_AB);
  return [a, b, c];
}
/** Lernliste: eigener Typ zuerst, dann Abdeckung passend zum Körperbau; Stärke wächst mit dem Level. */
function learnset(sp: { types: T[]; base: number[]; arche: string; stage: number }, r: Rng): [number, string][] {
  const phys = sp.base[1] >= sp.base[3], ar = ARCHE[sp.arche], out: [number, string][] = [], used = new Set<string>();
  const take = (lv: number, pool: Move[], lo: number, hi: number) => {
    const c = pool.filter(m => !used.has(m.id) && m.pow * ((m.fx.hits?.[0] ?? 1) === 1 ? 1 : 2.2) >= lo && m.pow * ((m.fx.hits?.[0] ?? 1) === 1 ? 1 : 2.2) <= hi); if (!c.length) return;
    const m = r.weighted(c, x => (x.cat === (phys ? 'p' : 's') ? 4 : 1)); used.add(m.id); out.push([lv, m.id]);
  };
  const st = (lv: number, pool: Move[]) => { const c = pool.filter(m => m.cat === 'x' && !used.has(m.id)); if (c.length) { const m = r.pick(c); used.add(m.id); out.push([lv, m.id]); } };
  const t1 = movesOf(sp.types[0]), t2 = movesOf(sp.types[1] ?? 'neutral'), n = movesOf('neutral'), cov = r.pick(ar.types.filter(t => !sp.types.includes(t)).concat('neutral')), tc = movesOf(cov);
  take(1, n, 35, 50); st(1, n); take(sp.types[0] === 'neutral' ? 1 : 4, t1, 35, 52); take(9, t2, 35, 60); st(12, t1); take(16, t1, 53, 72); take(21, tc, 50, 75); st(25, sp.types[1] ? t2 : n);
  take(29, t2, 60, 82); take(34, t1, 73, 92); take(39, tc, 72, 92); st(43, t1); take(48, t2, 80, 100); take(54, t1, 90, 120); take(61, tc, 85, 110); take(68, t1, 100, 140); take(75, t2, 100, 130);
  return out.sort((a, b) => a[0] - b[0]);
}
const CATCH = [200, 130, 75, 45, 5, 3], HINT = ['Ein geschwächtes Wesen lässt sich leicht fangen.', 'Statusprobleme helfen beim Fangen.', 'Selten – Glanzprismen und Schlaf empfohlen.', 'Sehr scheu. Spezialprismen erhöhen die Chance deutlich.', 'Nur eine Begegnung zur Zeit. Es prüft den Mut seines Gegners.', 'Lässt sich nur von erfahrenen Lumi-Freunden fangen.'];
interface Draft { name: string; types: T[]; bst: number; ar: Arche; stage: number; max: number; rarity: Rarity; region: number; biomes: Biome[]; desc: string; lore: string; tags: string[]; seed: number; female?: number; fossil?: number }
function push(d: Draft, fam: number): Species {
  const id = SPECIES.length + 1, r = new Rng(d.seed ^ 0x55aa), base = stats(d.ar, d.bst, new Rng(d.seed)), g = d.max === 1 ? 1.5 : [0.6, 1, 1.6][d.stage - 1 + (d.max === 2 && d.stage === 2 ? 1 : 0)] ?? 1;
  const v = 0.85 + r.next() * 0.3;
  const sp: Species = {
    id, name: d.name, types: d.types, base, abilities: abilities(d.types, new Rng(d.seed ^ 77)), arche: d.ar.key, stage: d.stage, maxStage: d.max, fam, evos: [], rarity: d.rarity, region: d.region, biomes: d.biomes,
    height: Math.max(0.1, +(d.ar.m * g * v * (d.rarity >= 4 ? 1.6 : 1)).toFixed(1)), weight: Math.max(0.1, +(d.ar.kg * g * g * v * (d.rarity >= 4 ? 2 : 1)).toFixed(1)), desc: d.desc, lore: d.lore, egg: d.rarity >= 4 ? 'Unbekannt' : d.ar.egg,
    female: d.female ?? (d.rarity >= 4 || d.ar.egg === 'Mineral' || d.ar.egg === 'Amorph' && r.chance(0.5) ? -1 : r.pick([0.5, 0.5, 0.5, 0.25, 0.75, 0.125])),
    catchRate: Math.round(CATCH[d.rarity] * (d.stage === 1 ? 1 : d.stage === 2 ? 0.6 : 0.35)) || 3, growth: d.rarity >= 3 ? 1.25 : [0.8, 1, 1, 1.05][r.int(0, 3)], exp: Math.round(d.bst * 0.32 * (d.rarity >= 4 ? 1.4 : 1)), seed: d.seed,
    forms: [], learn: [], eggMoves: [], tags: d.tags, fossil: d.fossil, catchHint: HINT[d.rarity], hatch: d.rarity >= 3 ? 1600 : 500 + r.int(0, 5) * 120,
  };
  sp.learn = learnset(sp, new Rng(d.seed ^ 991));
  const er = new Rng(d.seed ^ 313), pool = MOVE_LIST.filter(m => d.ar.types.includes(m.type) && !sp.learn.some(l => l[1] === m.id) && m.pow <= 95);
  while (sp.eggMoves.length < 4 && pool.length) { const m = er.pick(pool); if (!sp.eggMoves.includes(m.id)) sp.eggMoves.push(m.id); }
  if (byName[sp.name]) throw new Error('Doppelter Name ' + sp.name);
  byName[sp.name] = sp; SPECIES.push(sp); (FAMILIES[fam] ??= []).push(id); if (d.stage > 1) sp.from = undefined;
  return sp;
}
function link(a: Species, b: Species, c: EvoCond) { a.evos.push({ to: b.id, c }); b.from = a.id; }

/* ---------- Beschreibungen ---------- */
const OPEN = ['Dieses Wesen {t}.', 'Es {t}.', 'Man erkennt es sofort: Es {t}.', 'Wer ihm begegnet, staunt: Es {t}.'];
const HAB: Record<Biome, string[]> = { wiese: ['auf sonnigen Wiesen', 'zwischen Feldblumen'], wald: ['im Schatten alter Bäume', 'auf moosigen Lichtungen'], kueste: ['an windigen Stränden', 'zwischen Gezeitentümpeln'], wueste: ['zwischen heißen Dünen', 'im Schatten roter Felsen'], schnee: ['auf verschneiten Ebenen', 'unter dem Nordlicht'], vulkan: ['am Rand glühender Krater', 'auf warmem Lavagestein'], gebirge: ['auf schroffen Gipfeln', 'in luftigen Felsspalten'], sumpf: ['in dunstigen Mooren', 'zwischen Seerosen'], stadt: ['in Hinterhöfen und auf Dächern', 'im Licht der Straßenlaternen'], hoehle: ['tief in feuchten Höhlen', 'zwischen Tropfsteinen'], wasser: ['in den Tiefen des Meeres', 'zwischen leuchtenden Korallen'], null: ['zwischen den Welten', 'dort, wo die Zeit stillsteht'] };
const END = ['Junge Trainer schließen es schnell ins Herz.', 'Forscher streiten bis heute über seine Herkunft.', 'Alte Lieder erzählen von seiner Treue.', 'Wer es geduldig behandelt, gewinnt einen Freund fürs Leben.', 'Bauern gilt es als Glücksbringer.', 'Nur wenige haben es aus der Nähe gesehen.', 'Im Spiel zeigt es erstaunliche Klugheit.', 'Es mag keine lauten Geräusche.', 'Beim Fressen lässt es sich nie stören.', 'In der Dämmerung ist es am lebhaftesten.'];
function texts(ar: Arche, types: T[], stage: number, biome: Biome, r: Rng, name: string, prev?: string): [string, string] {
  const tr = r.pick(TYPE_LORE[types[0]]), second = types[1] && types[1] !== types[0] ? ` Und es ${TYPE_LORE[types[1]][stage % 2]}.` : '';
  const who = ar.trait[0].charAt(0).toUpperCase() + ar.trait[0].slice(1), lead = stage === 1 ? `Junges Lumi: ${who}` : stage === 2 ? `Herangewachsen: ${who}` : `Voll entfaltet: ${who}`;
  const desc = `${lead}. ${r.pick(OPEN).replace('{t}', tr)}${second}`;
  const h = ar.trait[1 + (stage % 2)], fact = /^(sein|seine|vögel|niemand) /i.test(h) ? h.charAt(0).toUpperCase() + h.slice(1) : 'Es ' + h;
  const lore = `${name} lebt ${r.pick(HAB[biome])}. ${fact}. ${prev ? `Aus ${prev} hervorgegangen, hat es sein Wesen bewahrt – nur seine Kraft ist gewachsen. ` : ''}${r.pick(END)}`;
  return [desc, lore];
}

/* ---------- Entwicklungsmethoden ---------- */
const STONES: T[] = ['glut', 'flut', 'flora', 'blitz', 'frost', 'erde', 'wind', 'psyche', 'fels', 'spuk', 'drache', 'schatten', 'metall', 'licht'];
const WEA: Weather[] = ['regen', 'schnee', 'sonne', 'nebel', 'gewitter', 'sandsturm'];
function evoCond(a: Species, stage: number, r: Rng): EvoCond {
  const lv = stage === 1 ? r.int(14, 24) : r.int(32, 42), x = r.next();
  if (x < 0.55) return { kind: 'level', lv }; if (x < 0.67 && STONES.includes(a.types[0])) return { kind: 'stein', item: 'stein_' + a.types[0] };
  if (x < 0.73) return { kind: 'freundschaft' }; if (x < 0.77) return { kind: 'tausch' }; if (x < 0.81) return { kind: 'tag', lv }; if (x < 0.85) return { kind: 'nacht', lv };
  if (x < 0.88) return { kind: 'wetter', lv, weather: r.pick(WEA) }; if (x < 0.91) return { kind: 'ort', lv: Math.max(10, lv - 6), biome: a.biomes[0] };
  if (x < 0.94) return { kind: 'item', lv, item: r.pick(['ahnenschuppe', 'koenigszahn']) }; if (x < 0.97) { const m = a.learn.find(l => l[0] >= (stage === 1 ? 12 : 29))!; return { kind: 'attacke', lv: m[0], move: m[1] }; }
  return { kind: 'region', lv, region: Math.min(5, a.region + (a.id % 2)) };
}

/* ---------- Aufbau der Datenbank ---------- */
const combo = new Set<string>(); let fam = 0;
const REG_BIOMES: Record<number, Biome[]> = { 1: ['wiese', 'wald', 'gebirge', 'kueste', 'sumpf', 'hoehle', 'wasser'], 2: ['kueste', 'wasser', 'sumpf', 'vulkan', 'wiese', 'hoehle', 'gebirge'], 3: ['wueste', 'gebirge', 'hoehle', 'vulkan', 'wueste', 'stadt', 'wasser'], 4: ['schnee', 'wald', 'gebirge', 'hoehle', 'schnee', 'kueste', 'wasser'], 5: ['stadt', 'hoehle', 'vulkan', 'wald', 'stadt', 'wasser', 'null'] };
const REG_TYPES: Record<number, T[]> = { 1: ['flora', 'neutral', 'wind', 'chitin', 'gift', 'fels'], 2: ['flut', 'glut', 'licht', 'gift', 'wind', 'blitz'], 3: ['erde', 'glut', 'fels', 'schatten', 'spuk', 'licht'], 4: ['frost', 'kraft', 'psyche', 'metall', 'schatten', 'flut'], 5: ['metall', 'blitz', 'gift', 'psyche', 'schatten', 'spuk'] };
function starter(region: number) {
  for (const s of STARTERS.filter(x => x.region === region)) {
    const f = fam++, ar = ARCHE[s.arche]; combo.add(s.arche + s.types[0][0]); let prev: Species | undefined;
    s.names.forEach((n, i) => {
      const sp = push({ name: n, types: s.types[i], bst: [315, 415, 532][i], ar, stage: i + 1, max: 3, rarity: 3, region, biomes: [ar.biomes[0]], desc: i ? `${n}: ${['', 'Aus dem kleinen Freund ist ein Beschützer geworden.', 'Die vollendete Gestalt, auf die ganze Dörfer stolz sind.'][i]} ${TYPE_LORE[s.types[i][s.types[i].length - 1]][1].replace(/^./, c => c.toUpperCase())}.` : s.desc, lore: `${s.desc} Professorin Holunder vertraut es nur Kindern an, die zuhören können.`, tags: ['starter'], seed: hash('starter' + s.names[0]), female: 0.125 }, f);
      sp.abilities[0] = 'pinch_' + s.types[0][0]; if (sp.abilities[1] === sp.abilities[0]) sp.abilities[1] = 'gelassen';
      if (prev) link(prev, sp, { kind: 'level', lv: i === 1 ? 16 : 34 }); prev = sp;
    });
  }
}
function makeName(types: T[], ar: Arche, stage: number, max: number, r: Rng, root: string, grand: string): string {
  const part = max === 1 ? ar.names[1] : max === 2 ? (stage === 1 ? ar.names[0] : ar.names[2]) : ar.names[stage - 1], base = (stage === max && max > 1) || (max === 1 && r.chance(0.4)) ? grand : root;
  const join = base.slice(-1).toLowerCase() === part[0] ? base + part.slice(1) : base + part;
  return join.charAt(0).toUpperCase() + join.slice(1);
}
function regular(region: number, n: number) {
  const r = rngOf('familien' + region), biomes = REG_BIOMES[region];
  for (let k = 0; k < n; k++) {
    const biome = biomes[k % biomes.length]; let ar!: Arche, t1!: T, guard = 0;
    do {
      ar = r.weighted(ARCHES, a => (a.biomes[0] === biome ? 5 : a.biomes.includes(biome) ? 3 : 0.02));
      const bias = REG_TYPES[region]; t1 = r.chance(0.55) ? r.pick(ar.types) : r.chance(0.6) ? r.pick(bias) : r.pick(TYPES as unknown as T[]);
    } while ((combo.has(ar.key + t1) || (guard < 200 && ar.plan === 'fish' && t1 === 'glut')) && ++guard < 4000);
    combo.add(ar.key + t1);
    const rar = r.weighted([0, 1, 2, 3] as Rarity[], x => [45, 30, 17, 8][x]), max = rar === 3 ? r.pick([1, 3]) : r.weighted([1, 2, 3], x => [1, 5, 5][x - 1]);
    const two = r.chance(0.6), t2pool = [...ar.types, ...REG_TYPES[region], 'wind' as T].filter(t => t !== t1), t2 = r.pick(t2pool), late = r.chance(0.4), f = fam++;
    const root = r.pick(ROOTS[t1][0]), grand = r.pick(ROOTS[t1][1]), seed = hash(`f${region}-${k}-${ar.key}-${t1}`), hab = [biome, ...ar.biomes.filter(b => b !== biome && biomes.includes(b))].slice(0, 3);
    let prev: Species | undefined;
    let s = 1; const mk = (stage: number, types: T[], name: string, sd: number, bstAdd = 0) => {
      const bst = (max === 1 ? 440 : max === 2 ? [300, 475][stage - 1] : [275, 385, 500][stage - 1]) + [0, 8, 22, 55][rar] + r.int(-14, 14) + bstAdd, [desc, lore] = texts(ar, types, s === max ? 3 : stage, biome, new Rng(sd ^ (stage * 7919)), name, prev?.name);
      return push({ name, types, bst, ar, stage, max, rarity: rar, region, biomes: hab, desc, lore, tags: [], seed: sd }, f);
    };
    for (s = 1; s <= max; s++) {
      const types = two && (!late || s === max) ? [t1, t2] : [t1], sp = mk(s, types, makeName([t1], ar, s, max, r, root, grand), seed);
      if (prev) link(prev, sp, evoCond(prev, prev.stage, r));
      // Verzweigte Entwicklung: etwa jede neunte mehrstufige Familie
      if (prev && s === max && r.chance(0.13)) {
        const alt = r.pick(TYPES.filter(t => t !== t1 && t !== types[1]) as T[]), nm = ROOTS[alt][1][r.int(0, 1)] + (max === 2 ? ar.names[2] : ar.names[2]);
        const nname = nm.charAt(0).toUpperCase() + nm.slice(1);
        if (!byName[nname]) {
          combo.add(ar.key + alt); const b = mk(s, [t1, alt], nname, seed ^ 0x1234, 5), first = prev.evos[0], how = r.int(0, 3); b.tags.push('zweig');
          const gen = prev.female > 0 && prev.female < 1;
          link(prev, b, how === 0 && gen ? { kind: 'geschlecht', g: 'w', lv: 28 } : how === 1 && STONES.includes(alt) ? { kind: 'stein', item: 'stein_' + alt } : how === 2 ? { kind: 'nacht', lv: 26 } : { kind: 'geheim', lv: 30 });
          if (how === 0 && gen) first.c = { kind: 'geschlecht', g: 'm', lv: 28 }; else if (how === 2) first.c = { kind: 'tag', lv: 26 };
        }
      }
      prev = sp;
    }
  }
}
const FOS: [string, string, T[], string][] = [['Ammoni', 'Ammonarch', ['fels', 'flut'], 'krabbe'], ['Schildurz', 'Placogard', ['fels', 'metall'], 'schildkroete'], ['Archaepti', 'Archaeoron', ['fels', 'wind'], 'adler'], ['Farnurli', 'Karbonarch', ['fels', 'flora'], 'baum'], ['Raptini', 'Raptorex', ['fels', 'kraft'], 'kaenguru'], ['Zahnurli', 'Tyrannor', ['fels', 'drache'], 'echse'], ['Schuppurz', 'Dimetrodrak', ['fels', 'glut'], 'drache'], ['Plesiolo', 'Plesiomar', ['flut', 'drache'], 'seedrache'], ['Hornurli', 'Triceragon', ['fels', 'erde'], 'nashorn'], ['Harzling', 'Bernmantis', ['chitin', 'licht'], 'kaefer']];
function fossils(region: number) {
  FOS.forEach(([a, b, types, arn], i) => {
    if (Math.floor(i / 2) + 1 !== region) return; const f = fam++, ar = ARCHE[arn], seed = hash('fossil' + a);
    const d = (n: string, s: number) => push({ name: n, types, bst: s === 1 ? 355 : 510, ar, stage: s, max: 2, rarity: 3, region, biomes: ['hoehle'], desc: s === 1 ? 'Aus uraltem Gestein zu neuem Leben erweckt. Es blinzelt noch in das Licht einer fremden Zeit.' : 'Herrschte vor Jahrmillionen über seine Welt und hat nichts davon vergessen.', lore: `${n} wurde in einem Labor aus einem Fossil rekonstruiert. In freier Wildbahn existiert es nicht mehr.`, tags: ['fossil'], seed, female: 0.125, fossil: i }, f);
    const x = d(a, 1), y = d(b, 2); link(x, y, { kind: 'level', lv: 38 });
  });
}
function legends(region: number, main: boolean) {
  for (const l of LEGENDS.filter(l => (main ? l.kind === 'legendaer' : l.kind !== 'legendaer') && (main ? l.region === region : true))) {
    const f = fam++, ar = ARCHE[l.arche]; push({ name: l.name, types: l.types, bst: l.kind === 'geheim' ? 560 : l.resonance ? 660 : 585, ar, stage: 1, max: 1, rarity: l.kind === 'legendaer' ? 4 : 5, region: l.at.startsWith('r6') ? 6 : l.region, biomes: ['null'], desc: l.desc, lore: l.lore, tags: ['legende', l.kind], seed: hash('legende' + l.name), female: -1 }, f);
  }
}
for (let r = 1; r <= 5; r++) { starter(r); regular(r, TARGET_FAMS); fossils(r); legends(r, true); }
legends(0, false);

/* ---------- Formen ---------- */
const boost = (b: number[], add: number, r: Rng) => { const o = [...b], hi = b[1] >= b[3] ? 1 : 3; o[hi] += Math.round(add * 0.45); o[5] += Math.round(add * 0.25); o[r.pick([2, 4])] += Math.round(add * 0.3); return o; };
for (const sp of SPECIES) {
  const r = new Rng(sp.seed ^ (sp.id * 31)), final = !sp.evos.length;
  const leg = LEGENDS.find(l => l.name === sp.name);
  if (final && (sp.tags.includes('starter') || leg?.resonance || (sp.rarity >= 2 && sp.stage > 1 && r.chance(0.28))))
    sp.forms.push({ id: 'resonanz', name: `Resonanz-${sp.name}`, kind: leg ? 'legende' : 'resonanz', types: sp.types.length > 1 ? sp.types : [sp.types[0], r.pick(TYPES.filter(t => t !== sp.types[0]) as T[])], base: boost(sp.base, 100, r), ability: r.pick(['urkraft', 'bollwerk', 'meisterschaft', 'schuppenwall', 'siegesrausch', 'seelenrausch', 'anlauf']), cond: 'Im Kampf mit dem Resonanzkern, einmal pro Kampf' });
  if (sp.rarity >= 4 && sp.rarity < 6) sp.forms.push({ id: 'boss', name: `Ur-${sp.name}`, kind: 'boss', types: sp.types, base: sp.base.map((x, i) => Math.round(x * (i ? 1.1 : 1.6))), cond: 'Erscheint in seiner Heimstätte und im Bosskampf' });
}
// Regionale Formen: 14 Familien je Region erhalten in der Folgeregion eine Regionalform
for (let reg = 1; reg <= 5; reg++) {
  const r = rngOf('regional' + reg), src = (reg % 5) + 1, fams = r.shuffle(FAMILIES.filter(f => { const s = SPECIES[f[0] - 1]; return s.region === src && s.rarity < 3 && !s.tags.length; })).slice(0, 14);
  for (const f of fams) { const t = r.pick(REG_TYPES[reg]); for (const id of f) { const sp = SPECIES[id - 1], keep = sp.types.find(x => x !== t); const types = r.chance(0.5) || !keep ? [t] : [t, keep]; if (types.join() === sp.types.join()) types.reverse(); sp.forms.push({ id: 'region' + reg, name: `${['Grünmark', 'Korallia', 'Sandrakesh', 'Nordhjelm', 'Zentralis'][reg - 1]}-${sp.name}`, kind: 'regional', types, base: [sp.base[0], sp.base[3], sp.base[2], sp.base[1], sp.base[4], sp.base[5]], ability: PAL_AB[t]![0], cond: `Lebt in ${['Grünmark', 'Korallia', 'Sandrakesh', 'Nordhjelm', 'Zentralis'][reg - 1]}` }); } }
}
// Zeit-, Wetter- und Alternativformen
{
  const r = rngOf('sonderformen'), pool = SPECIES.filter(s => !s.evos.length && s.rarity >= 1 && s.rarity < 4 && !s.forms.length && !s.tags.length); r.shuffle(pool);
  pool.slice(0, 16).forEach(sp => sp.forms.push({ id: 'nacht', name: `${sp.name} (Nachtform)`, kind: 'zeit', types: [sp.types[0], sp.types[0] === 'schatten' ? 'spuk' : 'schatten'], base: [sp.base[0], sp.base[1], sp.base[2], sp.base[3], sp.base[4], sp.base[5]].map((x, i) => (i === 5 ? x + 15 : i === 2 ? Math.max(10, x - 10) : x)), cond: 'Verwandelt sich nachts von selbst' }));
  pool.slice(16, 32).forEach((sp, i) => { const w = (['regen', 'schnee', 'sonne', 'sandsturm'] as Weather[])[i % 4], t = (['flut', 'frost', 'glut', 'erde'] as T[])[i % 4]; sp.forms.push({ id: 'wetter_' + w, name: `${sp.name} (${{ regen: 'Regen', schnee: 'Schnee', sonne: 'Sonnen', sandsturm: 'Sand' }[w as 'regen']}form)`, kind: 'wetter', types: sp.types[0] === t ? sp.types : [t, sp.types[0]], base: sp.base.map((x, k) => (k === 3 || k === 1 ? x + 12 : x)), cond: 'Verwandelt sich im Kampf bei passendem Wetter' }); });
  pool.slice(32, 62).forEach(sp => sp.forms.push({ id: 'alt', name: `${sp.name} (Wechselkleid)`, kind: 'alternativ', types: sp.types, base: sp.base, cond: 'Seltene Farb- und Musterspielart, 1 von 20 Begegnungen' }));
  for (const n of ['Aurelion', 'Nihilith']) { const s = byName[n]; s.forms.push({ id: 'einklang', name: 'Harmonion', kind: 'geheim', types: ['licht', 'spuk'], base: boost(s.base, 130, new Rng(4711)), ability: 'urkraft', cond: 'Band der Ersten, wenn Aurelion und Nihilith im selben Team sind' }); }
  const pr = byName['Primaro']; for (const t of TYPES) if (t !== 'neutral') pr.forms.push({ id: 'element_' + t, name: `Primaro (${t.charAt(0).toUpperCase() + t.slice(1)})`, kind: 'element', types: [t], base: pr.base, cond: `Trägt ein ${t.charAt(0).toUpperCase() + t.slice(1)}-Amulett` });
}
export const speciesOf = (id: number): Species => SPECIES[id - 1];
/** Titan- und Elementarformen gelten für fast alle Arten und entstehen deshalb erst bei Bedarf. „titan@region1“ = Titanform einer Regionalform. */
const tmpForms = new Map<string, Form>();
export const formOf = (id: number, f?: string): Form | undefined => { if (!f) return undefined; if (f[0] !== 't' && f[0] !== 'k') return speciesOf(id).forms.find(x => x.id === f); const k = id + f, hit = tmpForms.get(k); if (hit) return hit; const [head, from] = f.split('@'), s = speciesOf(id), b = from ? s.forms.find(x => x.id === from) : undefined, base = b?.base ?? s.base; let r: Form | undefined; if (head === 'titan') r = { id: f, name: `Titan-${s.name}`, kind: 'titan', types: b?.types ?? s.types, base, ability: b?.ability, cond: 'Im Kampf mit dem Titanensiegel, drei Runden lang' }; else if (head.startsWith('kristall_')) { const t = head.slice(9) as T; r = { id: f, name: `${t.charAt(0).toUpperCase() + t.slice(1)}kristall-${s.name}`, kind: 'kristall', types: [t], base, ability: b?.ability, cond: 'Im Kampf mit dem Elementkristall' }; } if (r) { if (tmpForms.size > 300) tmpForms.clear(); tmpForms.set(k, r); } return r; };
export const typesOf = (id: number, f?: string): T[] => formOf(id, f)?.types ?? speciesOf(id).types;
export const baseOf = (id: number, f?: string): number[] => formOf(id, f)?.base ?? speciesOf(id).base;
export const nameOf = (id: number, f?: string) => formOf(id, f)?.name ?? speciesOf(id).name;
export const canLearnTm = (sp: Species, move: Move) => move.type === 'neutral' || sp.types.includes(move.type) || ARCHE[sp.arche].types.includes(move.type) || hash(sp.fam + move.id) % 5 === 0;
