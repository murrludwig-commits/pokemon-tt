/** Tagesabläufe: Bewohner haben Berufe, gehen morgens zur Arbeit, abends auf den Platz und nachts nach Hause. */
import { hash } from '../core/rng';
import type { GMap } from '../world/mapgen';
export type Phase = 'frueh' | 'tag' | 'abend' | 'nacht';
export type Ort = 'haus' | 'platz' | 'wasser' | 'gruen' | 'licht' | 'eigen';
export interface Beruf { n: string; ort: Record<Phase, Ort>; sagt: Record<Phase, string>; /** Kleines Geschenk einmal am Tag */ gabe?: { p: Phase; item: string; text: string } }
export const phase = (h: number): Phase => (h >= 5.5 && h < 9 ? 'frueh' : h >= 9 && h < 17 ? 'tag' : h >= 17 && h < 22 ? 'abend' : 'nacht');
const b = (n: string, o: [Ort, Ort, Ort, Ort], s: [string, string, string, string], gabe?: Beruf['gabe']): Beruf => ({ n, ort: { frueh: o[0], tag: o[1], abend: o[2], nacht: o[3] }, sagt: { frueh: s[0], tag: s[1], abend: s[2], nacht: s[3] }, gabe });
export const BERUFE: Beruf[] = [
  b('Bäckerei', ['platz', 'eigen', 'platz', 'haus'], ['Ofenwarm! Nimm dir ein Brötchen für dein Lumi.', 'Der Teig für morgen ruht schon.', 'Feierabend. Meine Füße sind aus Mehl.', 'Um drei klingelt mein Wecker …'], { p: 'frueh', item: 'sinnbeere', text: 'Hier, die ist vom Beerenkuchen übrig geblieben!' }),
  b('Fischerei', ['wasser', 'wasser', 'platz', 'haus'], ['Psst. Morgens beißen sie am besten.', 'Der große Fang war SO lang. Ehrlich.', 'Heute gab es drei Stiefel und eine Geschichte.', 'Nachts angeln nur die Lumis.'], { p: 'tag', item: 'perle', text: 'Die hing heute am Haken. Ich habe schon genug davon.' }),
  b('Gärtnerei', ['gruen', 'gruen', 'platz', 'haus'], ['Tau ist das beste Gießwasser.', 'Pflanzen hören zu. Sie antworten nur sehr langsam.', 'Bei Sonnenuntergang riecht alles nach Sommer.', 'Die Mondblumen gehen gerade auf.'], { p: 'tag', item: 'minze', text: 'Frisch geschnitten! Die Blätter tun deinem Lumi gut.' }),
  b('Straßenmusik', ['haus', 'eigen', 'platz', 'licht'], ['Vor zehn Uhr bin ich kein Mensch.', 'Ich übe noch. Heute Abend auf dem Platz!', 'Dieses Lied kennt hier jeder. Sing ruhig mit.', 'Nachts klingen die Straßen am schönsten.']),
  b('Post', ['eigen', 'platz', 'eigen', 'haus'], ['Die erste Runde ist die schönste.', 'Ein Paket für … nein, doch nicht für dich.', 'Morgen kommt der ganze Stapel noch einmal.', 'Auch Briefe müssen schlafen.']),
  b('Schule', ['platz', 'gruen', 'platz', 'haus'], ['Heute lernen wir das Elementrad. Alle achtzehn Speichen!', 'Unterricht im Grünen. Die Lumis passen besser auf als die Kinder.', 'Dreißig Hefte noch, dann ist Feierabend.', 'Morgen gibt es einen Test. Aber pst!']),
  b('Handwerk', ['eigen', 'eigen', 'platz', 'haus'], ['Erst Tee, dann Hammer.', 'Schief ist nur, wer schief guckt.', 'Dach dicht, Hände müde, alles gut.', 'Nachts wird nicht gehämmert. Steht im Vertrag.']),
  b('Forschung', ['haus', 'gruen', 'licht', 'licht'], ['Ich habe bis vier Uhr Sterne gezählt.', 'Schau, Spuren! Mindestens drei verschiedene Lumis.', 'Gleich kommen die Nachtlumis heraus.', 'Still! Dort drüben hat etwas geblinzelt.'], { p: 'nacht', item: 'sternenstueck', text: 'Das fiel heute Nacht vom Himmel. Ich habe noch eins.' }),
  b('Nachtwache', ['haus', 'haus', 'licht', 'licht'], ['Gute Nacht … ich meine, guten Morgen.', 'Zzz …', 'Meine Schicht fängt gerade erst an.', 'Alles ruhig. Genau so mag ich es.']),
];
/** Innerhalb eines Ortes wiederholt sich kein Beruf */
export const berufVon = (id: string): Beruf => { const [ort, n] = id.split('/b'); return BERUFE[(hash('beruf' + ort) + (+n || 0) * 2) % BERUFE.length]; };
/** Zielfeld eines Ortes; frei(x, y) prüft Begehbarkeit und Erreichbarkeit */
export function zielfeld(m: GMap, id: string, o: Ort, heim: { x: number; y: number }, frei: (x: number, y: number) => boolean): { x: number; y: number; haus?: boolean } {
  const s = hash(id + o); if (o === 'eigen') return heim; if (o === 'haus') { const L = m.warps.filter(w => w.kind === 'tuer' && frei(w.x, w.y + 1)); if (!L.length) return heim; const w = L[s % L.length]; return { x: w.x, y: w.y + 1, haus: true }; }
  const nah = (cx: number, cy: number, r0: number) => { for (let r = r0; r < r0 + 9; r++) for (let k = 0; k < r * 8; k++) { const g = ((k + (s % 16)) / (r * 8)) * Math.PI * 2, x = Math.round(cx + Math.cos(g) * r), y = Math.round(cy + Math.sin(g) * r); if (frei(x, y)) return { x, y }; } return heim; };
  if (o === 'platz') return nah(m.start.x, m.start.y - 3, 2 + (s % 3)); const T = o === 'licht' ? m.objs.filter(q => /laterne|lampe/.test(q.t)) : o === 'gruen' ? m.objs.filter(q => /baum|tanne|palme|hecke|blume|beet|kaktus|mangrove|busch/.test(q.t)) : null;
  if (T) { if (!T.length) return heim; const q = T[s % T.length]; return nah(q.x, q.y + 1, 1); }
  const W: { x: number; y: number }[] = []; for (let y = 2; y < m.h - 2; y++) for (let x = 2; x < m.w - 2; x++) if (frei(x, y) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, c]) => m.c[(y + c) * m.w + x + a] === 2)) W.push({ x, y }); return W.length ? W[s % W.length] : heim;
}
/** Kürzester Fußweg (Breitensuche) */
export function fussweg(w: number, h: number, a: { x: number; y: number }, z: { x: number; y: number }, frei: (x: number, y: number) => boolean): number[] {
  const von = new Int32Array(w * h).fill(-1), Q = [a.y * w + a.x], ziel = z.y * w + z.x; von[Q[0]] = Q[0]; for (let i = 0; i < Q.length; i++) { const p = Q[i]; if (p === ziel) break; const x = p % w, y = (p / w) | 0; [[0, 1], [-1, 0], [0, -1], [1, 0]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy, n = Y * w + X; if (X < 1 || Y < 1 || X >= w - 1 || Y >= h - 1 || von[n] >= 0 || !(n === ziel || frei(X, Y))) return; von[n] = p; Q.push(n); }); }
  if (von[ziel] < 0) return []; const L: number[] = []; for (let p = ziel; p !== Q[0]; p = von[p]) { const d = p - von[p]; L.unshift(d === w ? 0 : d === -1 ? 1 : d === -w ? 2 : 3); } return L;
}
/* ---------- Spielleute für die Minispiele ---------- */
export type SpielId = 'angeln' | 'rennen' | 'melodie' | 'beeren';
export const SPIELE: Record<SpielId, { n: string; leiter: string; text: string; hilfe: string; /** Punkte für Bronze, Silber, Gold */ m: [number, number, number]; einheit: string }> = {
  angeln: { n: 'Angelwettbewerb', leiter: 'Hein vom Steg', text: 'Fünf Bisse, ein Eimer! Wer holt am meisten heraus?', hilfe: 'Halten hebt den grünen Bereich, Loslassen senkt ihn. Halte den Fisch darin.', m: [35, 58, 76], einheit: 'Punkte' },
  rennen: { n: 'Lumi-Rennen', leiter: 'Rennleiterin Flitz', text: 'Vier Bahnen, ein Ziel! Dein vorderstes Lumi läuft.', hilfe: 'Tippe rechtzeitig, um über die Hürden zu springen. Saubere Sprünge geben Schwung.', m: [50, 75, 95], einheit: 'Punkte' },
  melodie: { n: 'Lumi-Chor', leiter: 'Kantor Triller', text: 'Vier Stimmen, eine Melodie. Hör gut zu und spiel sie nach!', hilfe: 'Merke dir die Reihenfolge und tippe die Lumis an. Tasten 1 bis 4 gehen auch.', m: [4, 6, 9], einheit: 'Töne' },
  beeren: { n: 'Beerenregen', leiter: 'Oma Holunder', text: 'Mein Baum lässt alles auf einmal fallen! Hilfst du mir?', hilfe: 'Ziehe den Korb nach links und rechts. Steine kosten Punkte, goldene Beeren zählen fünffach.', m: [20, 35, 50], einheit: 'Beeren' },
};
const STIL: Record<string, SpielId> = { hafen: 'angeln', insel: 'angeln', dorf: 'beeren', stadt: 'melodie', industrie: 'rennen' }, REIHE: SpielId[] = ['beeren', 'rennen', 'melodie', 'angeln'];
/** Jede Stadt hat ihr Spiel; je Region kommen alle vier vor */
export const spielVon = (stil: string, stadt: number): SpielId => (stadt < 4 ? REIHE[stadt] : STIL[stil] ?? REIHE[stadt % 4]);
export const medaille = (id: SpielId, p: number): number => SPIELE[id].m.filter(x => p >= x).length;
