import { REGIONS, Biome, Req, Special, NULL_REGION } from '../data/regions';
export type Dir = 'n' | 's' | 'e' | 'w';
export const OPP: Record<Dir, Dir> = { n: 's', s: 'n', e: 'w', w: 'e' };
export type AreaKind = 'stadt' | 'route' | 'hoehle' | 'ruine' | 'versteck' | 'unterwasser' | 'heiligtum' | 'geheim' | 'insel' | 'null' | 'zone';
export interface Edge { dir: Dir; to: string; need?: { badge?: string; story?: boolean } }
export interface Area { id: string; name: string; region: number; biome: Biome; kind: AreaKind; edges: Edge[]; lv: number; route?: number; town?: number; loop?: Req; special?: Special; floor: number; floors: number; wx: number; wy: number; dir?: 'h' | 'v'; children: { id: string; special: Special }[]; parent?: string; music: string }
export const AREAS: Record<string, Area> = {};
const dirOf = (a: { x: number; y: number }, b: { x: number; y: number }): Dir => (b.x > a.x ? 'e' : b.x < a.x ? 'w' : b.y > a.y ? 's' : 'n');
const ROUTE_WORD: Record<Biome, string[]> = { wiese: ['Blumenweg', 'Heuwiesen', 'Kornpfad'], wald: ['Waldweg', 'Farnpfad', 'Wipfelsteig'], kueste: ['Küstenweg', 'Dünensaum', 'Möwenstrand'], wueste: ['Karawanenpfad', 'Dünenmeer', 'Rote Straße'], schnee: ['Schneepfad', 'Frostweg', 'Firnfeld'], vulkan: ['Aschepfad', 'Glutsteig', 'Schlackenfeld'], gebirge: ['Gebirgspass', 'Klippensteig', 'Felsgrat'], sumpf: ['Moorsteg', 'Nebelpfad', 'Schilfweg'], stadt: ['Ringstraße', 'Industrieweg', 'Allee'], hoehle: ['Stollen'], wasser: ['Tiefe'], null: ['Riss'] };
for (const R of REGIONS) {
  const [a, b] = R.lv, lv = (i: number) => Math.round(a + ((b - a) * (i - 1)) / 8.6);
  R.towns.forEach((t, i) => { AREAS[`r${R.id}t${i}`] = { id: `r${R.id}t${i}`, name: t.name, region: R.id, biome: t.biome, kind: 'stadt', edges: [], lv: lv(Math.max(1, i)), town: i, floor: 0, floors: 1, wx: t.x * 2, wy: t.y * 2, children: [], music: t.style === 'stadt' || t.style === 'industrie' ? 'stadt' : t.style === 'liga' ? 'liga' : 'dorf' }; });
  const route = (id: string, i: number, j: number, biome: Biome, n: number, level: number, loop?: Req) => {
    const A = R.towns[i], B = R.towns[j], d = dirOf(A, B), ida = `r${R.id}t${i}`, idb = `r${R.id}t${j}`; if (Math.abs(A.x - B.x) + Math.abs(A.y - B.y) !== 1) throw new Error(`Orte nicht benachbart ${ida}-${idb}`);
    const w = ROUTE_WORD[biome]; AREAS[id] = { id, name: `Route ${(R.id - 1) * 12 + n} · ${w[(R.id + n) % w.length]}`, region: R.id, biome, kind: 'route', edges: [{ dir: OPP[d], to: ida }, { dir: d, to: idb }], lv: level, route: loop ? undefined : n, loop, floor: 0, floors: 1, wx: A.x + B.x, wy: A.y + B.y, dir: d === 'e' || d === 'w' ? 'h' : 'v', children: [], music: 'route' + (biome === 'wald' ? '_wald' : biome === 'schnee' ? '_schnee' : biome === 'wueste' ? '_wueste' : biome === 'kueste' ? '_kueste' : '') };
    const badge = `${R.id}:${Math.min(8, Math.max(i, j))}`; AREAS[ida].edges.push({ dir: d, to: id, need: loop ? { badge } : i ? { badge: `${R.id}:${i}`, story: true } : { story: true } }); AREAS[idb].edges.push({ dir: OPP[d], to: id, need: loop ? { badge } : undefined });
  };
  for (let i = 1; i <= 9; i++) route(`r${R.id}r${i}`, i - 1, i, R.routes[i - 1], i, lv(i)); R.loops.forEach(([i, j, req, bi], k) => route(`r${R.id}x${k}`, i, j, bi, 10 + k, lv(9) + 1, req));
  for (const s of R.specials) {
    const pid = `r${R.id}r${s.route}`, base = `r${R.id}${s.key}`; AREAS[pid].children.push({ id: base, special: s });
    for (let f = 0; f < s.floors; f++) { const id = f ? `${base}b${f}` : base; AREAS[id] = { id, name: s.name + (s.floors > 1 ? ` ${f ? 'U' + f : 'Eingang'}` : ''), region: R.id, biome: s.biome, kind: s.kind, edges: [], lv: lv(s.route) + 1 + f * 2 + (s.kind === 'geheim' || s.kind === 'insel' || s.kind === 'heiligtum' ? 3 : 0), special: s, floor: f, floors: s.floors, wx: AREAS[pid].wx + 0.35, wy: AREAS[pid].wy - 0.35, children: [], parent: f ? (f > 1 ? `${base}b${f - 1}` : base) : pid, music: s.kind === 'versteck' ? 'versteck' : s.kind === 'heiligtum' ? 'legende' : s.kind === 'unterwasser' ? 'wasser' : s.kind === 'insel' || s.kind === 'geheim' ? 'geheim' : 'hoehle' }; }
  }
}
NULL_REGION.maps.forEach((n, i) => { AREAS['r6m' + i] = { id: 'r6m' + i, name: n, region: 6, biome: 'null', kind: 'null', edges: [], lv: 88 + i * 2, floor: i, floors: 5, wx: i * 1.5, wy: 2 + (i % 2), children: [], parent: i ? 'r6m' + (i - 1) : 'r5s', music: 'null' }; });
AREAS.r6z = { id: 'r6z', name: 'Azur-Atoll · Kampfzone', region: 6, biome: 'kueste', kind: 'zone', edges: [], lv: 90, floor: 0, floors: 1, wx: 2, wy: 0, children: [], music: 'stadt' };
/** Verklungene Stadt der Tonsetzer: neues Gebiet nach der Hauptgeschichte */
export const STADT = ['Verklungene Stadt · Tor', 'Verklungene Stadt · Chorhallen', 'Verklungene Stadt · Resonator'];
STADT.forEach((n, i) => { const id = i ? `r6vb${i}` : 'r6v'; AREAS[id] = { id, name: n, region: 6, biome: 'null', kind: 'ruine', edges: [], lv: 92 + i * 2, floor: i, floors: 3, special: { key: 'v', name: 'Verklungene Stadt', kind: 'ruine', route: 0, floors: 3, biome: 'null' }, wx: 3 + i * 1.2, wy: -0.4, children: [], parent: i ? (i > 1 ? 'r6vb1' : 'r6v') : 'r6z', music: 'geheim' }; });
export const areaOf = (map: string): Area => AREAS[map.split(':')[0]];
export const AREA_LIST = Object.values(AREAS);
