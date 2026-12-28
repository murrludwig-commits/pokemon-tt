import { T, TYPE_NAME } from './types';
import { slug } from '../core/util';
export type Cat = 'p' | 's' | 'x';
export type StatKey = 'atk' | 'def' | 'spa' | 'spd' | 'spe' | 'acc' | 'eva';
export type Status = 'brn' | 'par' | 'psn' | 'tox' | 'slp' | 'frz';
export type Weather = 'sonne' | 'regen' | 'gewitter' | 'schnee' | 'nebel' | 'sandsturm' | 'sternenregen';
export type Terrain = 'blumen' | 'strom' | 'traum' | 'geister';
export interface Fx {
  st?: [Status, number]; cnf?: number; fl?: number; hi?: boolean; pr?: number; rec?: number; dr?: number;
  hits?: [number, number]; all?: boolean; adj?: boolean; self?: [StatKey, number][]; selfP?: number; foe?: [StatKey, number][]; foeP?: number;
  heal?: number; w?: Weather; t?: Terrain; protect?: boolean; chg?: boolean; rch?: boolean; pivot?: boolean; bind?: boolean;
  leech?: boolean; haz?: 'splitter' | 'dornen'; scr?: 'p' | 's'; lvl?: boolean; cure?: boolean; low?: boolean; stx?: boolean; wx?: Weather; clear?: boolean; ally?: number; rest?: boolean; first?: boolean;
}
export interface Move { id: string; name: string; type: T; cat: Cat; pow: number; acc: number; pp: number; fx: Fx; contact: boolean; anim: string; desc: string }
/* Kompaktformat: Name|Kategorie|Stärke|Genauigkeit(0 = trifft immer)|AP|Effekte */
const RAW: Record<T, string> = {
  neutral: `Rempler|p|40|100|35|;Kratzhieb|p|40|100|35|hi;Blitzstart|p|40|100|30|pr1;Kopfstoß|p|70|100|15|fl30;Wuchtschlag|p|80|95|15|;Doppelprankenhieb|p|35|90|15|h2;Trommelhieb|p|18|90|20|mh;Wildsturm|p|100|100|10|rec25;Alles-oder-Nichts|p|130|90|5|rec33;Schallstoß|s|40|100|25|;Echowelle|s|60|100|20|;Klangsäule|s|80|100|15|;Urschrei|s|90|100|10|all;Prismastrahl|s|140|90|5|rch;Entlastung|p|70|100|20|stx;Drohblick|x|0|100|30|foe:def-1,all;Knurrlaut|x|0|100|30|foe:atk-1,all;Kampflaune|x|0|0|20|self:atk+1,self:spa+1;Schwerttanz der Ahnen|x|0|0|15|self:atk+2;Schutzkreis|x|0|0|10|protect,pr4;Erholung|x|0|0|10|heal50;Tiefschlaf|x|0|0|10|rest;Flinkfuß|x|0|0|20|self:spe+2;Kreischton|x|0|85|20|foe:def-2;Schlaflied|x|0|60|15|slp100;Anfeuern|x|0|0|20|ally50,pr3;Schemenlauf|x|0|0|15|self:eva+1;Verwirrspiel|x|0|80|15|cnf100`,
  glut: `Funkenflug|s|40|100|25|brn10;Glutbiss|p|65|95|15|brn10,fl10;Flammenrad|p|60|100|25|brn10;Lohenfaust|p|75|100|15|brn10;Brandwalze|p|90|95|10|brn10;Sonnensturz|p|120|100|10|rec33,brn10;Aschewirbel|s|60|100|20|foe:acc-1@20;Hitzewelle|s|85|90|10|all,brn10;Flammenlanze|s|90|100|15|brn10;Infernosäule|s|115|80|5|brn20;Glutnova|s|130|90|5|foeself:spa-2;Magmafesseln|s|35|85|10|bind;Zündfunke|p|45|100|20|pr1;Irrfeuer|x|0|85|15|brn100;Sonnenruf|x|0|0|5|w:sonne;Glutherz|x|0|0|20|self:atk+1,self:spe+1`,
  flut: `Spritzer|s|40|100|25|;Wellenschlag|p|60|100|20|;Strudelhieb|p|80|100|15|foe:def-1@20;Gischtklinge|p|70|100|20|hi;Flutsprint|p|40|100|20|pr1;Sturmflut|p|120|100|10|rec33;Tropfensalve|p|25|95|20|mh;Blasenstrom|s|65|100|20|foe:spe-1@10;Springflut|s|90|100|15|adj;Geysir|s|110|80|5|;Kochquelle|s|80|100|15|brn30;Mahlstrom|s|35|85|15|bind;Tiefendruck|s|75|100|15|foe:spd-1@20;Regenruf|x|0|0|5|w:regen;Quellsegen|x|0|0|10|heal50;Wasserschleier|x|0|0|20|self:def+1,self:spd+1`,
  flora: `Rankenhieb|p|45|100|25|;Blattsichel|p|55|95|25|hi;Dornenschlag|p|75|100|15|;Wurzelramme|p|90|100|10|;Urwaldzorn|p|120|100|10|rec33;Samensalve|p|25|100|30|mh;Saugranke|s|40|100|25|dr50;Kraftwurzel|s|75|100|10|dr50;Blütenwirbel|s|80|100|15|;Sonnenlanze|s|120|100|10|chg,wsonne;Pollensturm|s|90|90|10|all,foe:spa-1@20;Laubsturm|s|130|90|5|foeself:spa-2;Egelsaat|x|0|90|10|leech;Schlafpollen|x|0|75|15|slp100;Lähmstaub|x|0|75|30|par100;Photosynthese|x|0|0|10|heal50;Blumenteppich|x|0|0|10|t:blumen;Rindenhaut|x|0|0|20|self:def+2`,
  blitz: `Stromstoß|s|40|100|30|par10;Funkenfaust|p|75|100|15|par10;Blitzbiss|p|65|95|15|par10,fl10;Donnerkeil|p|90|90|15|par10;Überspannung|p|120|100|10|rec33,par10;Blitzsprung|p|40|100|20|pr1;Ladestrahl|s|50|90|10|self:spa+1@70;Voltwechsel|s|70|100|20|pivot;Kugelblitz|s|60|0|20|;Donnerlanze|s|90|100|15|par10;Gewitterfront|s|110|70|10|par30,wgewitter;Kettenblitz|s|75|95|10|all;Lähmwelle|x|0|90|20|par100;Aufladen|x|0|0|20|self:spa+1,self:spd+1;Stromfeld|x|0|0|10|t:strom;Donnerruf|x|0|0|5|w:gewitter`,
  frost: `Eishauch|s|40|100|25|frz5;Reifklaue|p|50|100|25|hi;Frostfaust|p|75|100|15|frz10;Eiszapfen|p|85|90|10|fl30;Lawinenstoß|p|100|90|10|;Splitterwurf|p|40|100|30|pr1;Hagelsalve|p|25|100|30|mh;Polarwind|s|55|95|15|all,foe:spe-1;Eisstrahl der Tiefe|s|90|100|10|frz10;Schneesturm|s|110|70|5|all,frz10,wschnee;Gefriernebel|s|70|100|20|frz10;Nullgrad|s|130|85|5|foeself:spa-2;Schneeruf|x|0|0|5|w:schnee;Polarlicht|x|0|0|15|scr:s;Eispanzer|x|0|0|15|self:def+2`,
  kraft: `Handkante|p|50|100|25|hi;Fegetritt|p|65|100|20|foe:spe-1;Aufwärtshaken|p|85|90|10|;Schulterwurf|p|0|100|20|lvl;Wirbelfaust|p|40|100|30|pr1;Fausthagel|p|25|100|20|mh;Berserkerhieb|p|120|100|5|foeself:def-1,foeself:spd-1;Sprungkick|p|110|85|10|rec25;Kraftabsorption|p|75|100|10|dr50;Auralanze|s|80|0|20|;Willensstoß|s|60|100|20|;Fokusnova|s|120|75|5|foe:spd-1@20;Stählen|x|0|0|20|self:atk+1,self:def+1;Kampfschrei|x|0|0|15|self:atk+1,self:spe+1;Meditation|x|0|0|20|self:spa+1,self:spd+1`,
  gift: `Giftstachel|p|35|100|35|psn30;Säurespritzer|s|40|100|30|foe:spd-1@20;Giftzahn|p|60|100|15|tox40;Toxinhieb|p|80|100|20|psn30;Müllwurf|p|110|80|5|psn30;Ätzklinge|p|70|100|20|hi,psn10;Schlickwelle|s|90|100|10|adj,psn10;Giftwolke|s|65|100|20|psn30;Säureregen|s|85|90|10|all,foe:spd-1@30;Venenschock|s|75|100|10|stx;Toxikum|x|0|90|10|tox100;Giftnebel|x|0|80|20|psn100,all;Giftdornen|x|0|0|20|haz:dornen;Säurepanzer|x|0|0|20|self:def+2;Gegengift|x|0|0|10|cure`,
  erde: `Schlammwurf|s|40|100|20|foe:acc-1;Lehmschuss|s|55|95|15|foe:spe-1;Knochenwurf|p|50|90|10|h2;Staubtritt|p|60|100|20|;Schollenbrecher|p|80|100|15|;Erdbeben der Alten|p|100|100|10|adj;Bohrstoß|p|80|95|10|hi;Tektonik|p|120|100|5|foeself:spe-1;Erdkraft|s|90|100|10|foe:spd-1@10;Schlammlawine|s|80|95|15|all;Treibsand|p|35|85|15|bind;Sandwirbel|x|0|100|15|foe:acc-1;Sandruf|x|0|0|5|w:sandsturm;Erdwall|x|0|0|20|self:def+1,self:spd+1;Eingraben|p|80|100|10|chg`,
  wind: `Windstoß|s|40|100|35|;Flügelhieb|p|60|100|25|;Aeroschnitt|p|60|0|20|;Sturzflug|p|80|95|15|hi;Himmelsramme|p|120|100|10|rec33;Federsturm|p|25|100|20|mh;Böensprung|p|45|100|20|pr1;Schnabelbohrer|p|80|100|20|;Luftklinge|s|75|95|15|fl30;Orkan|s|110|70|10|cnf30,wregen;Zyklon|s|85|95|10|all;Höhenflug|p|90|95|15|chg;Rückenwind|x|0|0|15|self:spe+1,self:eva+1;Daunenruhe|x|0|0|10|heal50;Federtanz|x|0|100|15|foe:atk-2;Klärbrise|x|0|0|15|clear;Kehrwind|p|70|100|20|pivot`,
  psyche: `Gedankenstoß|s|50|100|25|cnf10;Traumstrahl|s|65|100|20|cnf10;Psychowelle|s|90|100|10|foe:spd-1@10;Zukunftsblick|s|120|100|10|chg;Geistesklinge|p|70|100|20|hi;Zenhieb|p|80|90|15|fl20;Telekinese|s|80|100|10|adj;Vorahnung|p|40|100|20|pr1;Seelenspeicher|s|20|100|10|self:spa+1,dr50;Gravitas|s|100|85|10|foe:spe-1;Hypnosekreis|x|0|60|20|slp100;Klarer Geist|x|0|0|20|self:spa+1,self:spd+1;Gedankenwall|x|0|0|20|scr:p;Traumfeld|x|0|0|10|t:traum;Schnelldenken|x|0|0|30|self:spe+2;Heilmeditation|x|0|0|10|heal50`,
  chitin: `Fadenschuss|x|0|95|40|foe:spe-2;Käferbiss|p|60|100|20|;Zangenklemme|p|40|95|20|bind;Panzerramme|p|85|100|10|;Hornstoß|p|100|90|10|;Nadelschwarm|p|25|95|20|mh;Blutsauger|p|80|100|10|dr50;Flinkfühler|p|40|100|30|pr1;Sirren|s|45|100|20|;Schwarmruf|s|75|100|15|foe:spa-1@20;Käfersummen|s|90|100|10|foe:spd-1@10;Schuppenstaub|s|60|100|20|par20;Kehrtsprung|p|70|100|20|pivot;Chitinhaut|x|0|0|20|self:def+2;Faltertanz|x|0|0|15|self:spa+1,self:spe+1,self:spd+1;Klebnetz|x|0|90|20|foe:spe-1,all`,
  fels: `Steinwurf|p|50|90|15|;Kieselschauer|p|25|90|10|mh;Felsrutsch|p|75|90|10|all,fl30;Felskante|p|100|80|5|hi;Monolithschlag|p|85|100|10|;Meteorsturz|p|140|90|5|rch;Edelsteinblitz|s|80|100|20|;Kristallstrahl|s|65|95|15|;Urzeitkraft|s|60|100|10|self:atk+1@15,self:spa+1@15,self:spe+1@15;Felsengrab|p|60|95|15|foe:spe-1;Splitterfeld|x|0|0|20|haz:splitter;Steinhaut|x|0|0|20|self:def+1,self:atk+1;Felspolitur|x|0|0|20|self:spe+2;Kieselsprint|p|40|100|20|pr1`,
  spuk: `Schemengriff|p|40|100|30|pr1;Spukhieb|p|70|100|20|hi;Phantomkralle|p|90|100|15|;Geisterhauch|s|40|100|30|fl10;Seelenball|s|80|100|15|foe:spd-1@20;Irrlichtsturm|s|75|100|10|stx;Klagelied|s|110|85|5|cnf20;Grabesruf|p|110|100|5|foeself:def-1;Seelenraub|s|65|100|15|dr50;Schattenhuschen|p|85|100|10|chg;Fluchzeichen|x|0|90|10|foe:atk-1,foe:spa-1;Angsttraum|x|0|85|15|cnf100;Geisterfeld|x|0|0|10|t:geister;Nebelruf|x|0|0|5|w:nebel;Seelenpakt|x|0|0|10|self:atk+2,self:spa+2,self:def-1,self:spd-1`,
  drache: `Drachenatem|s|60|100|20|par30;Schuppenhieb|p|60|100|20|;Drachenklaue|p|80|100|15|;Doppelschweif|p|45|90|15|h2;Drachensturz|p|100|90|10|fl10;Wyrmraserei|p|120|100|10|foeself:def-1;Drachenpuls|s|85|100|10|;Kometenschweif|s|130|90|5|foeself:spa-2;Urdrachenruf|s|95|95|10|all;Drachenhast|p|40|100|15|pr1;Drachentanz|x|0|0|20|self:atk+1,self:spe+1;Schuppenschild|x|0|0|20|self:def+1,self:spd+1;Drachenzorn|s|0|100|10|lvl`,
  schatten: `Finte|p|60|0|20|;Hinterhalt|p|70|100|5|pr1;Nachtklinge|p|70|100|15|hi;Knirschbiss|p|80|100|15|foe:def-1@20;Finsterschlag|p|95|85|10|;Verrat|p|120|90|5|rec25;Dunkelpuls|s|80|100|15|fl20;Nachtwelle|s|90|95|10|adj;Bosheit|s|65|100|20|stx;Finsternova|s|115|85|5|foe:spd-1@30;Hinterlist|x|0|0|20|self:spa+2;Hohn|x|0|100|20|foe:spd-2;Schleichen|x|0|0|15|self:atk+1,self:eva+1;Einschüchtern|x|0|100|20|foe:atk-1,foe:spa-1`,
  metall: `Metallkralle|p|50|95|30|self:atk+1@10;Eisenschädel|p|80|100|15|fl30;Stahlschwinge|p|70|90|25|self:def+1@10;Projektilhieb|p|40|100|30|pr1;Zahnradwurf|p|50|85|15|h2;Hammerfall|p|100|90|10|;Amboss|p|120|85|5|foeself:spe-1;Lichtkanone|s|80|100|10|foe:spd-1@10;Magnetstoß|s|60|0|20|;Stahlgewitter|s|95|90|10|all;Eisenabwehr|x|0|0|15|self:def+2;Schmiedefeuer|x|0|0|15|self:atk+1,self:def+1;Überhitzter Kern|x|0|0|10|self:spe+2,self:atk+1;Magnetschild|x|0|0|15|scr:p`,
  licht: `Schimmer|s|40|100|30|;Lichtfaust|p|75|100|15|;Sternenhieb|p|90|90|10|;Glanzsprint|p|40|100|20|pr1;Zauberkuss|s|50|100|15|dr50;Glanzwelle|s|80|100|10|all;Mondlanze|s|95|100|15|foe:spa-1@20;Morgenröte|s|110|85|5|;Funkelsalve|s|25|95|20|mh;Sternengericht|p|120|100|5|rec33;Segenslicht|x|0|0|10|heal50;Heilglocke|x|0|0|5|cure;Lichtwall|x|0|0|20|scr:s;Zaubertanz|x|0|0|15|self:spa+1,self:spe+1;Charmeur|x|0|100|20|foe:atk-2;Sternenruf|x|0|0|5|w:sternenregen`,
};
const ST: Record<string, Status> = { brn: 'brn', par: 'par', psn: 'psn', tox: 'tox', slp: 'slp', frz: 'frz' };
const STN: Record<Status, string> = { brn: 'Verbrennung', par: 'Paralyse', psn: 'Vergiftung', tox: 'schwere Vergiftung', slp: 'Schlaf', frz: 'Einfrieren' };
export const STATUS_NAME = STN;
export const STATUS_SHORT: Record<Status, string> = { brn: 'BRT', par: 'PAR', psn: 'GIF', tox: 'TOX', slp: 'SLF', frz: 'EIS' };
export const STAT_NAME: Record<string, string> = { hp: 'KP', atk: 'Angriff', def: 'Verteidigung', spa: 'Spezial-Angriff', spd: 'Spezial-Vert.', spe: 'Initiative', acc: 'Genauigkeit', eva: 'Ausweichwert' };
export const WEATHER_NAME: Record<Weather, string> = { sonne: 'Sonnenschein', regen: 'Regen', gewitter: 'Gewitter', schnee: 'Schneefall', nebel: 'Nebel', sandsturm: 'Sandsturm', sternenregen: 'Sternenregen' };
export const TERRAIN_NAME: Record<Terrain, string> = { blumen: 'Blumenfeld', strom: 'Stromfeld', traum: 'Traumfeld', geister: 'Geisterfeld' };
function parse(fx: string, cat: Cat): Fx {
  const o: Fx = {};
  for (const c of fx.split(',').map(s => s.trim()).filter(Boolean)) {
    let m: RegExpMatchArray | null;
    if ((m = c.match(/^(brn|par|psn|tox|slp|frz)(\d+)$/))) o.st = [ST[m[1]], +m[2]];
    else if ((m = c.match(/^cnf(\d+)$/))) o.cnf = +m[1];
    else if ((m = c.match(/^fl(\d+)$/))) o.fl = +m[1];
    else if (c === 'hi') o.hi = true; else if (c === 'mh') o.hits = [2, 5]; else if (c === 'h2') o.hits = [2, 2];
    else if ((m = c.match(/^pr(\d)$/))) o.pr = +m[1];
    else if ((m = c.match(/^rec(\d+)$/))) o.rec = +m[1];
    else if ((m = c.match(/^dr(\d+)$/))) o.dr = +m[1];
    else if ((m = c.match(/^heal(\d+)$/))) o.heal = +m[1];
    else if ((m = c.match(/^ally(\d+)$/))) o.ally = +m[1];
    else if ((m = c.match(/^(self|foeself|foe):(\w+)([+-]\d)(?:@(\d+))?$/))) {
      const e: [StatKey, number] = [m[2] as StatKey, +m[3]];
      if (m[1] === 'foe') { (o.foe ??= []).push(e); o.foeP = m[4] ? +m[4] : 100; } else { (o.self ??= []).push(e); o.selfP = m[4] ? +m[4] : 100; }
    } else if ((m = c.match(/^w:(\w+)$/))) o.w = m[1] as Weather;
    else if ((m = c.match(/^t:(\w+)$/))) o.t = m[1] as Terrain;
    else if ((m = c.match(/^haz:(\w+)$/))) o.haz = m[1] as any;
    else if ((m = c.match(/^scr:(\w)$/))) o.scr = m[1] as any;
    else if (['all', 'adj', 'protect', 'chg', 'rch', 'pivot', 'bind', 'leech', 'lvl', 'cure', 'stx', 'clear', 'rest'].includes(c)) (o as any)[c] = true;
    else if ((m = c.match(/^w(sonne|regen|gewitter|schnee)$/))) o.wx = m[1] as Weather;
    else throw new Error('Unbekannter Effekt ' + c + ' ' + cat);
  }
  return o;
}
function describe(type: T, cat: Cat, pow: number, acc: number, f: Fx): string {
  const p: string[] = [];
  const stats = (l: [StatKey, number][]) => l.map(([k, n]) => `${STAT_NAME[k]} ${n > 0 ? '+' : '−'}${Math.abs(n)}`).join(', ');
  if (f.lvl) p.push('Verursacht Schaden in Höhe des eigenen Levels.');
  else if (pow) p.push(`${cat === 'p' ? 'Körperlicher' : 'Magischer'} Angriff vom Typ ${TYPE_NAME[type]}${pow >= 110 ? ' mit gewaltiger Wucht' : ''}.`);
  if (f.hits) p.push(f.hits[0] === f.hits[1] ? `Trifft ${f.hits[0]}-mal.` : 'Trifft 2- bis 5-mal.');
  if (f.all) p.push('Trifft alle Gegner.'); if (f.adj) p.push('Trifft alle umstehenden Wesen.');
  if (f.pr) p.push('Wird bevorzugt ausgeführt.'); if (f.hi) p.push('Hohe Volltrefferquote.');
  if (f.st) p.push(f.st[1] >= 100 ? `Bewirkt ${STN[f.st[0]]}.` : `${f.st[1]} % Chance auf ${STN[f.st[0]]}.`);
  if (f.cnf) p.push(`${f.cnf >= 100 ? 'Bewirkt' : f.cnf + ' % Chance auf'} Verwirrung.`); if (f.fl) p.push(`Lässt das Ziel zu ${f.fl} % zurückschrecken.`);
  if (f.self) p.push(`Anwender: ${stats(f.self)}${f.selfP! < 100 ? ` (${f.selfP} %)` : ''}.`);
  if (f.foe) p.push(`Ziel: ${stats(f.foe)}${f.foeP! < 100 ? ` (${f.foeP} %)` : ''}.`);
  if (f.rec) p.push(`${f.rec} % Rückstoß.`); if (f.dr) p.push(`Heilt ${f.dr} % des Schadens.`); if (f.heal) p.push(`Heilt ${f.heal} % der KP.`);
  if (f.rest) p.push('Heilt vollständig, der Anwender schläft zwei Runden.'); if (f.protect) p.push('Schützt für eine Runde vor Attacken.');
  if (f.chg) p.push(`Lädt eine Runde auf${f.wx ? ` (entfällt bei ${WEATHER_NAME[f.wx]})` : ''}.`); else if (f.wx) p.push(`Trifft bei ${WEATHER_NAME[f.wx]} immer.`);
  if (f.rch) p.push('Danach ist eine Pause nötig.'); if (f.pivot) p.push('Der Anwender wechselt danach aus.'); if (f.bind) p.push('Hält das Ziel mehrere Runden fest.');
  if (f.leech) p.push('Entzieht dem Ziel jede Runde KP.'); if (f.haz) p.push(f.haz === 'splitter' ? 'Verletzt eingewechselte Gegner.' : 'Vergiftet eingewechselte Gegner.');
  if (f.scr) p.push(`Halbiert fünf Runden lang ${f.scr === 'p' ? 'physischen' : 'speziellen'} Schaden.`); if (f.w) p.push(`Ruft ${WEATHER_NAME[f.w]} herbei.`);
  if (f.t) p.push(`Erschafft ein ${TERRAIN_NAME[f.t]}.`); if (f.cure) p.push('Heilt Statusprobleme des ganzen Teams.'); if (f.stx) p.push('Doppelte Stärke bei Statusproblemen.');
  if (f.clear) p.push('Entfernt Fallen auf der eigenen Seite.'); if (f.ally) p.push('Stärkt die nächste Attacke des Partners um 50 %; im Einzelkampf die eigene.');
  if (!acc && pow) p.push('Verfehlt nie.');
  return p.join(' ');
}
export const MOVES: Record<string, Move> = {};
for (const [type, raw] of Object.entries(RAW) as [T, string][]) for (const r of raw.split(';')) {
  const [name, cat, pow, acc, pp, fxs] = r.trim().split('|'); const c = cat as Cat, id = slug(name);
  if (MOVES[id]) throw new Error('Doppelte Attacke ' + name);
  const fx = parse(fxs, c);
  const anim = c === 'x' ? (fx.self || fx.heal || fx.protect || fx.scr ? 'aura' : 'wave') : fx.all || fx.adj ? 'storm' : c === 'p' ? 'strike' : +pow >= 90 ? 'beam' : 'orb';
  MOVES[id] = { id, name, type, cat: c, pow: +pow, acc: +acc, pp: +pp, fx, contact: c === 'p' && !/wurf|salve|schauer|rutsch|beben|zapfen|kante/i.test(name), anim, desc: describe(type, c, +pow, +acc, fx) };
}
export const STRUGGLE: Move = { id: 'verzweiflung', name: 'Verzweiflung', type: 'neutral', cat: 'p', pow: 50, acc: 0, pp: 1, fx: { rec: 25 }, contact: true, anim: 'strike', desc: 'Letzter Ausweg ohne AP.' };
export const MOVE_LIST = Object.values(MOVES);
export const movesOf = (t: T, cat?: Cat) => MOVE_LIST.filter(m => m.type === t && (!cat || m.cat === cat));
