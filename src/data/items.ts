import { T, TYPES, TYPE_NAME } from './types';
import { MOVES, MOVE_LIST } from './moves';
export type ItemCat = 'fang' | 'heil' | 'entwicklung' | 'kampf' | 'schluessel' | 'zucht' | 'sammel' | 'schatz' | 'reise' | 'spezial' | 'lehre';
export const CAT_NAME: Record<ItemCat, string> = { fang: 'Fangmittel', heil: 'Heilmittel', entwicklung: 'Entwicklung', kampf: 'Kampfgegenstände', schluessel: 'Schlüsselgegenstände', zucht: 'Zucht', sammel: 'Sammelstücke', schatz: 'Schätze', reise: 'Reise', spezial: 'Spezial', lehre: 'Lehrkristalle' };
export interface Item {
  id: string; name: string; cat: ItemCat; price: number; desc: string; color: string; hold?: boolean;
  ball?: number; heal?: number; cure?: string[]; revive?: number; pp?: number; ev?: [number, number]; candy?: boolean; stone?: T | 'prisma' | 'mond' | 'sonne'; tm?: string; repel?: number; berry?: boolean;
  boost?: T; power?: 'p' | 's'; xstat?: string; fossil?: number; mint?: boolean; hidden?: boolean;
}
export const ITEMS: Record<string, Item> = {};
const add = (id: string, name: string, cat: ItemCat, price: number, desc: string, color: string, o: Partial<Item> = {}) => { ITEMS[id] = { id, name, cat, price, desc, color, ...o }; };
// Fangmittel – „Prismen“
add('prisma', 'Prisma', 'fang', 200, 'Ein einfaches Fangprisma.', '#d0524a', { ball: 1 });
add('superprisma', 'Glanzprisma', 'fang', 600, 'Fängt besser als ein Prisma (×1,5).', '#3f78c9', { ball: 1.5 });
add('hyperprisma', 'Königsprisma', 'fang', 1200, 'Fängt sehr gut (×2).', '#d9a62e', { ball: 2 });
add('meisterprisma', 'Urprisma', 'fang', 0, 'Misslingt niemals.', '#8a3f9e', { ball: 255 });
add('nachtprisma', 'Nachtprisma', 'fang', 1000, '×3 bei Nacht oder in Höhlen.', '#2d2a4a', { ball: 1 });
add('morgenprisma', 'Morgenprisma', 'fang', 1000, '×2,5 am Morgen und Vormittag.', '#e8a87c', { ball: 1 });
add('tauchprisma', 'Tauchprisma', 'fang', 1000, '×3,5 unter Wasser und beim Surfen oder Angeln.', '#2f93a6', { ball: 1 });
add('netzprisma', 'Netzprisma', 'fang', 1000, '×3,5 bei Flut- und Chitin-Wesen.', '#4b8b7a', { ball: 1 });
add('eilprisma', 'Eilprisma', 'fang', 1000, '×5 in der ersten Kampfrunde.', '#e0c02e', { ball: 1 });
add('geduldsprisma', 'Geduldsprisma', 'fang', 1000, 'Wird mit jeder Runde besser (bis ×4).', '#7a7f86', { ball: 1 });
add('sammlerprisma', 'Sammlerprisma', 'fang', 1000, '×3,5 bei bereits gefangenen Arten.', '#b5533c', { ball: 1 });
add('nestprisma', 'Nestprisma', 'fang', 1000, 'Besser bei Wesen mit niedrigem Level.', '#5f9a4a', { ball: 1 });
add('wetterprisma', 'Wetterprisma', 'fang', 1100, '×3 bei besonderem Wetter.', '#5f7fb8', { ball: 1 });
add('schwerprisma', 'Schwerprisma', 'fang', 1100, 'Ideal bei Wesen über 100 kg (×3).', '#4f5963', { ball: 1 });
add('mondprisma', 'Traumprisma', 'fang', 1100, '×4 bei schlafenden Wesen.', '#7a5ab0', { ball: 1 });
add('freundprisma', 'Freundschaftsprisma', 'fang', 1300, 'Gefangene Wesen vertrauen dir sofort.', '#c95a8a', { ball: 1 });
add('heilprisma', 'Heilprisma', 'fang', 500, 'Heilt das gefangene Wesen vollständig.', '#d987a5', { ball: 1 });
const REG = ['Grünmark', 'Korallia', 'Sandrakesh', 'Nordhjelm', 'Zentralis'];
['#4f9a3f', '#2ea0a8', '#c98a3a', '#7ab6d6', '#7d8794'].forEach((c, i) => add('regionprisma' + (i + 1), `${REG[i]}-Prisma`, 'fang', 900, `Regionales Prisma: ×2,5 bei Wesen aus ${REG[i]}.`, c, { ball: 1 }));
add('legendenprisma', 'Legendenprisma', 'fang', 0, '×3 bei legendären und mythischen Wesen.', '#e0d6b0', { ball: 1 });
// Heilmittel
add('trank', 'Trank', 'heil', 200, 'Heilt 20 KP.', '#b06fd0', { heal: 20 }); add('supertrank', 'Supertrank', 'heil', 600, 'Heilt 60 KP.', '#d0705a', { heal: 60 });
add('hypertrank', 'Hypertrank', 'heil', 1500, 'Heilt 150 KP.', '#d05a90', { heal: 150 }); add('toptrank', 'Elixier des Lebens', 'heil', 2500, 'Heilt alle KP.', '#4aa0c8', { heal: 9999 });
add('allheil', 'Allheiltrunk', 'heil', 3000, 'Heilt alle KP und jedes Statusproblem.', '#e0c24a', { heal: 9999, cure: ['brn', 'par', 'psn', 'tox', 'slp', 'frz', 'cnf'] });
add('gegengift', 'Gegengift', 'heil', 100, 'Heilt Vergiftung.', '#9a5ab0', { cure: ['psn', 'tox'] }); add('brandsalbe', 'Brandsalbe', 'heil', 250, 'Heilt Verbrennung.', '#d07a3a', { cure: ['brn'] });
add('parasalbe', 'Lösungsspray', 'heil', 200, 'Heilt Paralyse.', '#c8b03a', { cure: ['par'] }); add('wecktinktur', 'Wecktinktur', 'heil', 250, 'Weckt ein Wesen auf.', '#6a9ad0', { cure: ['slp'] });
add('eisloeser', 'Eislöser', 'heil', 250, 'Taut ein Wesen auf.', '#6ac0c8', { cure: ['frz'] }); add('hyperheiler', 'Universalheiler', 'heil', 600, 'Heilt jedes Statusproblem.', '#8ac05a', { cure: ['brn', 'par', 'psn', 'tox', 'slp', 'frz', 'cnf'] });
add('beleber', 'Beleber', 'heil', 1500, 'Belebt ein Wesen mit halben KP.', '#e0a83a', { revive: 0.5 }); add('topbeleber', 'Sternbeleber', 'heil', 4000, 'Belebt ein Wesen mit vollen KP.', '#f0c84a', { revive: 1 });
add('aether', 'Äther', 'heil', 1200, 'Füllt 10 AP aller Attacken auf.', '#5aa08a', { pp: 10 }); add('topaether', 'Top-Äther', 'heil', 3000, 'Füllt alle AP auf.', '#3a8a7a', { pp: 99 });
add('sinnbeere', 'Sinnbeere', 'heil', 80, 'Gehalten: heilt einmal 25 % KP, wenn sie knapp werden.', '#5a7ad0', { heal: 30, hold: true, berry: true });
add('klarbeere', 'Klarbeere', 'heil', 120, 'Gehalten: heilt einmal ein Statusproblem.', '#a0c84a', { cure: ['brn', 'par', 'psn', 'tox', 'slp', 'frz', 'cnf'], hold: true, berry: true });
// Entwicklung
const STONE: Partial<Record<T, string>> = { glut: 'Glutstein', flut: 'Flutstein', flora: 'Blattstein', blitz: 'Donnerstein', frost: 'Eisstein', erde: 'Erdstein', wind: 'Himmelsstein', psyche: 'Geiststein', fels: 'Urstein', spuk: 'Seelenstein', drache: 'Drachenstein', schatten: 'Finsterstein', metall: 'Stahlstein', licht: 'Leuchtstein' };
const TC: Record<T, string> = { neutral: '#8d8675', glut: '#d9481f', flut: '#2e74c9', flora: '#3f8f3a', blitz: '#d8b020', frost: '#6ac8d8', kraft: '#a83632', gift: '#8a3f9e', erde: '#9a6a32', wind: '#8fb0e0', psyche: '#e0709a', chitin: '#8f9f26', fels: '#9d8a6a', spuk: '#6a5a9a', drache: '#4a3fc0', schatten: '#4a3d45', metall: '#8a9aa8', licht: '#f0c860' };
for (const [t, n] of Object.entries(STONE) as [T, string][]) add('stein_' + t, n, 'entwicklung', 3000, `Lässt bestimmte Wesen sich entwickeln (Typ ${TYPE_NAME[t]}).`, TC[t], { stone: t });
add('ahnenschuppe', 'Ahnenschuppe', 'entwicklung', 5000, 'Getragen: löst bei bestimmten Wesen eine Entwicklung aus.', '#4a8ac0', { hold: true });
add('koenigszahn', 'Königszahn', 'entwicklung', 5000, 'Getragen: löst bei bestimmten Wesen eine Entwicklung aus.', '#e0dcc8', { hold: true });
add('tauschbund', 'Tauschband', 'entwicklung', 4000, 'Ein Wesen mit diesem Band fühlt sich beim Tausch besonders verbunden.', '#c05a5a', { hold: true });
add('regionskern', 'Regionskern', 'entwicklung', 8000, 'Verwandelt geeignete Wesen in ihre regionale Form – oder zurück.', '#50a0a0');
add('prismakern', 'Resonanzkern', 'schluessel', 0, 'Erlaubt im Kampf einmal die Resonanz-Verwandlung.', '#e070d0');
// Kampf
for (const t of TYPES) add('amulett_' + t, `${TYPE_NAME[t]}-Amulett`, 'kampf', 2500, `Getragen: ${TYPE_NAME[t]}-Attacken +20 %.`, TC[t], { boost: t, hold: true });
const H = (id: string, n: string, d: string, c: string, p = 5000, o: Partial<Item> = {}) => add(id, n, 'kampf', p, 'Getragen: ' + d, c, { hold: true, ...o });
H('reste', 'Proviantbeutel', 'heilt jede Runde 1/16 der KP.', '#b08a5a', 8000); H('lebensorb', 'Opferstein', 'Attacken +30 %, kostet je Angriff 10 % KP.', '#c04a6a', 8000);
H('fokusband', 'Fokusband', 'übersteht einmal einen K.-o.-Treffer bei vollen KP.', '#d05a4a', 4000); H('muskelband', 'Muskelband', 'physische Attacken +10 %.', '#c07a4a', 3000, { power: 'p' });
H('schlaubrille', 'Gelehrtenbrille', 'spezielle Attacken +10 %.', '#4a6ac0', 3000, { power: 's' }); H('scharflinse', 'Scharflinse', 'höhere Volltrefferquote.', '#7ac0c0', 4000);
H('flinkklaue', 'Flinkklaue', '20 % Chance, zuerst zu handeln.', '#d0d0d8', 4000); H('beulenhelm', 'Stachelhelm', 'verletzt Angreifer bei Kontakt.', '#8a7a5a', 5000);
H('kampfweste', 'Schutzweste', 'Spezial-Verteidigung +30 %.', '#6a8a5a', 6000); H('panzerplatte', 'Panzerplatte', 'Verteidigung +30 %.', '#7a8290', 6000); H('laufschuhe', 'Windschuhe', 'Initiative +20 %.', '#5aa0d0', 6000);
H('expertengurt', 'Expertengurt', 'sehr effektive Attacken +20 %.', '#4a4a5a', 6000); H('glueckssei', 'Lernkristall', '50 % mehr Erfahrung.', '#a0d0a0', 9000); H('muenzamulett', 'Münzamulett', 'doppeltes Preisgeld.', '#e0b83a', 9000);
H('sanftglocke', 'Sanftglocke', 'Freundschaft wächst schneller.', '#e0a0c0', 4000); H('rauchball', 'Rauchball', 'Flucht gelingt immer.', '#707078', 2000);
for (const [k, n] of [['atk', 'Angriffs'], ['def', 'Abwehr'], ['spa', 'Magie'], ['spd', 'Wall'], ['spe', 'Tempo']]) add('x_' + k, `${n}pulver`, 'kampf', 500, 'Im Kampf: steigert den Wert um zwei Stufen.', '#c87a5a', { xstat: k });
// Zucht
add('ovalstein', 'Brutstein', 'zucht', 3000, 'In der Tasche: Eier werden doppelt so häufig gefunden.', '#e0d0c0'); add('erbband', 'Erbband', 'zucht', 8000, 'Getragen in der Zucht: fünf Werte werden vererbt.', '#b04a4a', { hold: true });
add('ewigstein', 'Ruhestein', 'zucht', 3000, 'Getragen: verhindert Entwicklung; vererbt das Wesen.', '#8a8a80', { hold: true }); add('brutkerze', 'Brutkerze', 'zucht', 4000, 'In der Tasche: Eier schlüpfen doppelt so schnell.', '#e08a4a');
add('schillerstaub', 'Schillerstaub', 'zucht', 0, 'In der Tasche: dreifache Chance auf schillernde Wesen.', '#f0e0a0'); add('duftkraut', 'Duftkraut', 'zucht', 3000, 'Getragen in der Zucht: verborgene Fähigkeit wird sicher vererbt.', '#6ab07a', { hold: true });
// Spezial: Training
const EV = ['Vital', 'Muskel', 'Panzer', 'Geistes', 'Schutz', 'Tempo']; ['hp', 'atk', 'def', 'spa', 'spd', 'spe'].forEach((_, i) => add('ev_' + i, `${EV[i]}extrakt`, 'spezial', 5000, 'Steigert dauerhaft einen Grundwert (Training +10).', '#c0a05a', { ev: [i, 10] }));
add('bonbon', 'Sternbonbon', 'spezial', 10000, 'Hebt das Level um 1.', '#5ab0e0', { candy: true }); add('minze', 'Wesensminze', 'spezial', 12000, 'Ändert das Wesen in ein neutrales, ausgeglichenes.', '#7ad0a0', { mint: true });
add('faehigkeitskapsel', 'Fähigkeitskapsel', 'spezial', 20000, 'Wechselt zwischen den Fähigkeiten, auch zur verborgenen.', '#d0a040', { hidden: true });
// Reise
add('schutz', 'Schutzduft', 'reise', 400, 'Hält schwache wilde Wesen 150 Schritte fern.', '#6a9a6a', { repel: 150 }); add('topschutz', 'Top-Schutzduft', 'reise', 900, 'Hält schwache wilde Wesen 400 Schritte fern.', '#4a7a5a', { repel: 400 });
add('fluchtseil', 'Fluchtseil', 'reise', 550, 'Bringt dich zum letzten Heilzentrum.', '#b09060'); add('lockduft', 'Lockduft', 'reise', 700, 'Erhöht 150 Schritte lang seltene Begegnungen.', '#d06a9a');
// Schlüssel
const K = (id: string, n: string, d: string, c: string) => add(id, n, 'schluessel', 0, d, c);
K('lumidex', 'Lumidex', 'Verzeichnet alle Lumis, denen du begegnest.', '#c03a3a'); K('schuhe', 'Wanderschuhe', 'Damit kannst du rennen.', '#a05a3a'); K('rad', 'Klapprad', 'Doppelt so schnell wie Rennen.', '#4a8ad0'); K('angel', 'Angelrute', 'Angle an jedem Gewässer.', '#8a6a4a');
K('axt', 'Rodungsaxt', 'Entfernt morsche Büsche.', '#8a9098'); K('hammer', 'Berghammer', 'Zertrümmert rissige Felsen.', '#7a6a5a'); K('surfbrett', 'Wellenpfeife', 'Ruft ein Wasser-Lumi, das dich über Wasser trägt.', '#3a90c8'); K('kletter', 'Kletterhaken', 'Erklimmt steile Felswände.', '#909aa0');
K('taucher', 'Taucherglocke', 'Erlaubt das Tauchen an dunklen Wasserstellen.', '#3a6a90'); K('laterne', 'Laterne', 'Erhellt dunkle Höhlen.', '#e0b040'); K('flugpfeife', 'Himmelspfeife', 'Schnellreise zu besuchten Städten.', '#a0b0e0');
K('titanensiegel', 'Titanensiegel', 'Lässt ein voll entwickeltes Lumi im Kampf drei Runden lang zum Titanen werden.', '#d8503a'); K('elementkristall', 'Elementkristall', 'Hüllt ein Lumi im Kampf in reines Element. Der Typ folgt seiner ersten Angriffsattacke.', '#4ac0d8'); K('stimmgabel', 'Varians Stimmgabel', 'Sie öffnet, was gesungen wurde. Auf dem Azur-Atoll antwortet ihr etwas.', '#c0c8e0'); K('urband', 'Band der Ersten', 'Ein Faden aus Licht und Stille. Er vereint Aurelion und Nihilith im Kampf.', '#f0d070');
K('schiffspass', 'Weltpass', 'Erlaubt Fähren in andere Regionen.', '#c0a040'); K('nullschluessel', 'Nullschlüssel', 'Öffnet das Tor zum Nullraum.', '#40304a'); K('turnierpass', 'Turnierpass', 'Zugang zu den Weltmeisterschaften.', '#d0a030');
['Morgen', 'Mittag', 'Abend', 'Nacht', 'Ur'].forEach((n, i) => K('siegel' + (i + 1), `${n}siegel`, `Uraltes Siegel aus ${REG[i]}. Fünf davon öffnen, was verschlossen wurde.`, ['#e0a080', '#e0c050', '#c06a4a', '#4a4a90', '#d0d0d0'][i]));
// Fossilien, Schätze, Sammelstücke
const FO = ['Spiralfossil', 'Panzerfossil', 'Schwingenfossil', 'Farnfossil', 'Klauenfossil', 'Zahnfossil', 'Schuppenfossil', 'Flossenfossil', 'Hornfossil', 'Bernsteinfossil'];
FO.forEach((n, i) => add('fossil' + i, n, 'sammel', 0, 'Kann in einem Forschungslabor rekonstruiert werden.', '#a89878', { fossil: i }));
[['nugget', 'Goldklumpen', 5000, '#e0b030'], ['riesennugget', 'Riesennugget', 20000, '#f0c040'], ['perle', 'Perle', 1000, '#e8e0e8'], ['riesenperle', 'Riesenperle', 4000, '#f0e8f0'], ['sternenstueck', 'Sternenstück', 6000, '#d05a7a'], ['kometensplitter', 'Kometensplitter', 15000, '#7a9ae0'], ['antike_muenze', 'Antike Münze', 3000, '#b08a40'], ['antike_vase', 'Antike Vase', 10000, '#b0603a'], ['korallenzweig', 'Korallenzweig', 1500, '#e0705a'], ['bernstein', 'Bernstein', 2500, '#d08a2a']].forEach(([i, n, p, c]) => add(i as string, n as string, 'schatz', (p as number) * 2, 'Wertvoll. Händler zahlen gut dafür.', c as string));
[['heilkraut', 'Heilkraut'], ['mondfeder', 'Mondfeder'], ['quarzsplitter', 'Quarzsplitter'], ['muschel', 'Schneckenmuschel'], ['zahnrad', 'Altes Zahnrad'], ['runenscherbe', 'Runenscherbe'], ['eisblume', 'Eisblume'], ['wuestenrose', 'Wüstenrose'], ['glutharz', 'Glutharz'], ['nebeltau', 'Nebeltau']].forEach(([i, n], k) => add(i, n, 'sammel', 300, 'Gesucht für Aufträge und Forschung.', ['#6aa04a', '#d8d8f0', '#a0c8d8', '#d8b890', '#909090', '#b09070', '#a0e0f0', '#d0a080', '#d07030', '#b0c0d0'][k]));
// Lehrkristalle
const TM_NAMES = ['kopfstoss', 'wuchtschlag', 'klangsaeule', 'schutzkreis', 'flammenlanze', 'lohenfaust', 'springflut', 'strudelhieb', 'bluetenwirbel', 'dornenschlag', 'donnerlanze', 'funkenfaust', 'voltwechsel', 'eisstrahl_der_tiefe', 'frostfaust', 'aufwaertshaken', 'auralanze', 'toxikum', 'schlickwelle', 'toxinhieb', 'erdbeben_der_alten', 'erdkraft', 'sturzflug', 'luftklinge', 'psychowelle', 'zenhieb', 'klarer_geist', 'kaefersummen', 'kehrtsprung', 'felskante', 'edelsteinblitz', 'splitterfeld', 'seelenball', 'spukhieb', 'drachenklaue', 'drachenpuls', 'knirschbiss', 'dunkelpuls', 'eisenschaedel', 'lichtkanone', 'glanzwelle', 'lichtfaust', 'sonnenruf', 'regenruf', 'schneeruf', 'sandruf', 'schwerttanz_der_ahnen', 'stromfeld', 'prismastrahl', 'drachentanz'];
TM_NAMES.forEach((m, i) => { if (!MOVES[m]) throw new Error('LK ' + m); add('lk_' + m, `LK${String(i + 1).padStart(2, '0')} ${MOVES[m].name}`, 'lehre', 3000 + MOVES[m].pow * 50, `Lehrt „${MOVES[m].name}“. Beliebig oft verwendbar.`, TC[MOVES[m].type], { tm: m }); });
export const TM_LIST = TM_NAMES;
export const ITEM_LIST = Object.values(ITEMS);
export const tmForType = (t: T) => TM_LIST.find(m => MOVES[m].type === t && MOVES[m].cat !== 'x') ?? MOVE_LIST[0].id;
