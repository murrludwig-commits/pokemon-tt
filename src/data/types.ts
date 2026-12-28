export const TYPES = ['neutral', 'glut', 'flut', 'flora', 'blitz', 'frost', 'kraft', 'gift', 'erde', 'wind', 'psyche', 'chitin', 'fels', 'spuk', 'drache', 'schatten', 'metall', 'licht'] as const;
export type T = (typeof TYPES)[number];
export const TYPE_NAME: Record<T, string> = { neutral: 'Neutral', glut: 'Glut', flut: 'Flut', flora: 'Flora', blitz: 'Blitz', frost: 'Frost', kraft: 'Kraft', gift: 'Gift', erde: 'Erde', wind: 'Wind', psyche: 'Psyche', chitin: 'Chitin', fels: 'Fels', spuk: 'Spuk', drache: 'Drache', schatten: 'Schatten', metall: 'Metall', licht: 'Licht' };
export const TYPE_COLOR: Record<T, string> = { neutral: '#8d8675', glut: '#d9481f', flut: '#2e74c9', flora: '#3f8f3a', blitz: '#b98900', frost: '#2f93a6', kraft: '#a83632', gift: '#8a3f9e', erde: '#9a6a32', wind: '#5f7fb8', psyche: '#c9417a', chitin: '#6f7f16', fels: '#7d6a4a', spuk: '#5a4a8a', drache: '#4a3fc0', schatten: '#4a3d45', metall: '#5f7382', licht: '#b0791f' };
/** Angreifer: [sehr effektiv, wenig effektiv, wirkungslos] – eigene Tabelle Lumorias */
const C: Record<T, [string, string, string]> = {
  neutral: ['', 'fels metall', 'spuk'],
  glut: ['flora frost chitin metall', 'glut flut fels drache', ''],
  flut: ['glut erde fels', 'flut flora drache', ''],
  flora: ['flut erde fels', 'glut flora gift wind chitin metall', ''],
  blitz: ['flut wind metall', 'blitz flora drache', 'erde'],
  frost: ['flora wind erde drache', 'frost flut glut metall', ''],
  kraft: ['neutral fels frost metall schatten', 'wind psyche gift licht', 'spuk'],
  gift: ['flora licht flut', 'gift erde fels spuk', 'metall'],
  erde: ['glut blitz gift fels metall', 'flora chitin', 'wind'],
  wind: ['flora kraft chitin', 'blitz fels metall', ''],
  psyche: ['kraft gift spuk', 'psyche metall licht', 'schatten'],
  chitin: ['flora psyche schatten', 'glut wind kraft metall spuk', ''],
  fels: ['glut frost wind chitin', 'kraft erde metall', ''],
  spuk: ['psyche spuk licht', 'schatten metall', 'neutral'],
  drache: ['drache wind', 'metall frost', 'licht'],
  schatten: ['psyche spuk licht', 'kraft schatten chitin', ''],
  metall: ['frost fels licht', 'glut flut blitz metall', ''],
  licht: ['schatten drache kraft spuk', 'glut metall licht gift', ''],
};
const chart: Record<string, number> = {};
for (const a of TYPES) {
  C[a][0].split(' ').forEach(d => d && (chart[a + d] = 2));
  C[a][1].split(' ').forEach(d => d && (chart[a + d] = 0.5));
  C[a][2].split(' ').forEach(d => d && (chart[a + d] = 0));
}
export const eff1 = (a: T, d: T): number => chart[a + d] ?? 1;
export const effectiveness = (a: T, def: readonly T[]): number => def.reduce((m, d) => m * eff1(a, d), 1);
export function effText(m: number) {
  if (m === 0) return 'Wirkungslos'; if (m >= 4) return 'Extrem effektiv'; if (m > 1) return 'Sehr effektiv';
  if (m <= 0.25) return 'Kaum effektiv'; if (m < 1) return 'Wenig effektiv'; return 'Normal';
}
/** Regionale Typenbesonderheit: In jeder Region sind zwei Typen durch die Natur gestärkt (+10 %). */
export const REGION_TYPE_BOOST: Record<number, [T, T]> = { 1: ['flora', 'wind'], 2: ['flut', 'gift'], 3: ['erde', 'glut'], 4: ['frost', 'fels'], 5: ['metall', 'blitz'], 6: ['spuk', 'psyche'] };
