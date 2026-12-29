/** Kreaturen- und Umgebungsmaterial: selbst gezeichnete, kachelbare Oberflächen, Muster je Bildpunkt, Randlicht und Trefferblitz. */
import * as THREE from 'three';
import type { Design, Surface } from '../gfx/design';
import { tint } from '../gfx/design';
import { Rng, hash } from '../core/rng';
const TEX = new Map<string, THREE.CanvasTexture>();
/** Kachelbare Detailtextur (Graustufen: Helligkeit = Höhe) */
export function detail(kind: Surface | 'gras' | 'sand' | 'schnee' | 'holz' | 'asche' | 'fliesen' | 'platten' | 'erde'): THREE.CanvasTexture {
  const h = TEX.get(kind); if (h) return h; const N = 256, c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d')!, r = new Rng(hash('tex' + kind)); x.fillStyle = '#b4b4b4'; x.fillRect(0, 0, N, N);
  const g = (v: number, a = 1) => `rgba(${v},${v},${v},${a})`, wrap = (px: number, py: number, R: number, f: (X: number, Y: number) => void) => { for (const dx of [-N, 0, N]) for (const dy of [-N, 0, N]) if (px + dx > -R && px + dx < N + R && py + dy > -R && py + dy < N + R) f(px + dx, py + dy); };
  const blot = (n: number, r0: number, r1: number, a: number) => { for (let i = 0; i < n; i++) { const px = r.next() * N, py = r.next() * N, R = r0 + r.next() * (r1 - r0), v = r.chance(0.5) ? 60 : 250; wrap(px, py, R, (X, Y) => { const q = x.createRadialGradient(X, Y, 0, X, Y, R); q.addColorStop(0, g(v, a)); q.addColorStop(1, g(v, 0)); x.fillStyle = q; x.fillRect(X - R, Y - R, 2 * R, 2 * R); }); } }, strokes = (n: number, l: number, w: number, a: number, ang: number, sp: number) => { x.lineCap = 'round'; for (let i = 0; i < n; i++) { const px = r.next() * N, py = r.next() * N, q = ang + (r.next() - 0.5) * sp, L = l * (0.6 + r.next() * 0.8); x.strokeStyle = g(r.chance(0.5) ? 80 : 245, a); x.lineWidth = w * (0.6 + r.next() * 0.8); wrap(px, py, l * 2, (X, Y) => { x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo(X + Math.cos(q) * L * 0.5 + 2, Y + Math.sin(q) * L * 0.5, X + Math.cos(q) * L, Y + Math.sin(q) * L); x.stroke(); }); } }, rows = (s: number, f: (X: number, Y: number, i: number) => void) => { const k = N / s; for (let j = -1; j <= k + 1; j++) for (let i = -1; i <= k; i++) f((i + (j & 1 ? 0.5 : 0)) * s, j * s * (k / Math.round(k)), i + j * 7); };
  switch (kind) {
    case 'fell': blot(40, 14, 40, 0.16); strokes(2600, 15, 1.5, 0.2, 1.57, 0.7); break; case 'feder': rows(32, (X, Y) => { const q = x.createLinearGradient(X, Y, X, Y + 40); q.addColorStop(0, g(225)); q.addColorStop(0.8, g(150)); q.addColorStop(1, g(95)); x.fillStyle = q; x.beginPath(); x.moveTo(X, Y - 6); x.quadraticCurveTo(X + 34, Y + 10, X + 16, Y + 42); x.quadraticCurveTo(X - 2, Y + 10, X, Y - 6); x.fill(); x.strokeStyle = g(110, 0.6); x.beginPath(); x.moveTo(X + 16, Y); x.lineTo(X + 16, Y + 40); x.stroke(); }); break;
    case 'schuppen': rows(32, (X, Y) => { const q = x.createRadialGradient(X + 16, Y + 6, 2, X + 16, Y + 12, 22); q.addColorStop(0, g(245)); q.addColorStop(0.75, g(170)); q.addColorStop(1, g(78)); x.fillStyle = q; x.beginPath(); x.arc(X + 16, Y + 12, 19, 0, 7); x.fill(); }); break; case 'chitin': blot(26, 20, 60, 0.18); strokes(60, 40, 1, 0.16, 0.4, 3); break; case 'haut': blot(120, 4, 12, 0.14); strokes(160, 16, 1.2, 0.12, 0, 6.28); break;
    case 'stein': case 'platten': blot(110, 8, 36, 0.24); strokes(50, 34, 2, 0.24, 0.6, 6); for (let i = 0; i < 700; i++) { x.fillStyle = g(r.int(60, 240), 0.35); x.fillRect(r.next() * N, r.next() * N, 2.4, 2.4); } if (kind === 'platten') { x.strokeStyle = g(60, 0.85); x.lineWidth = 5; x.strokeRect(0, 0, N, N); x.beginPath(); x.moveTo(0, 128); x.lineTo(N, 128); x.moveTo(128, 0); x.lineTo(128, 128); x.moveTo(64, 128); x.lineTo(64, N); x.moveTo(192, 128); x.lineTo(192, N); x.stroke(); } break;
    case 'metall': strokes(500, 60, 1, 0.12, 0, 0.1); blot(10, 30, 80, 0.14); break; case 'fliesen': for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { x.fillStyle = g((i + j) & 1 ? 208 : 168); x.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); x.fillStyle = g(250, 0.3); x.fillRect(i * 64 + 2, j * 64 + 2, 60, 3); } blot(12, 20, 60, 0.12); break;
    case 'blatt': blot(60, 8, 26, 0.16); strokes(200, 26, 1.6, 0.16, 0.8, 1.6); break; case 'schleim': case 'geist': blot(50, 18, 60, 0.2); break; case 'kristall': for (let i = 0; i < 26; i++) { const px = r.next() * N, py = r.next() * N; x.fillStyle = g(r.int(90, 255), 0.22); wrap(px, py, 90, (X, Y) => { x.beginPath(); x.moveTo(X, Y); x.lineTo(X + 70, Y + 20); x.lineTo(X + 30, Y + 80); x.fill(); }); } break;
    case 'gras': x.fillStyle = '#d2d2d2'; x.fillRect(0, 0, N, N); blot(40, 18, 60, 0.12); strokes(1500, 13, 1.8, 0.16, -1.57, 0.9); break; case 'sand': blot(26, 24, 70, 0.14); for (let j = 0; j < 16; j++) { x.strokeStyle = g(j & 1 ? 232 : 130, 0.26); x.lineWidth = 5; x.beginPath(); for (let i = 0; i <= N; i += 8) x.lineTo(i, j * 16 + 8 + Math.sin((i / N) * 6.283 * 2 + j) * 5); x.stroke(); } for (let i = 0; i < 2600; i++) { x.fillStyle = g(r.int(90, 250), 0.35); x.fillRect(r.next() * N, r.next() * N, 1.5, 1.5); } break;
    case 'schnee': x.fillStyle = '#dcdcdc'; x.fillRect(0, 0, N, N); blot(44, 20, 60, 0.12); for (let i = 0; i < 500; i++) { x.fillStyle = g(255, 0.8); x.fillRect(r.next() * N, r.next() * N, 1.5, 1.5); } break; case 'asche': case 'erde': blot(90, 6, 30, 0.26); for (let i = 0; i < 260; i++) { const R = 1.5 + r.next() * 4, px = r.next() * N, py = r.next() * N; x.fillStyle = g(70, 0.5); x.beginPath(); x.arc(px + 1, py + 1.5, R, 0, 7); x.fill(); x.fillStyle = g(r.int(150, 235)); x.beginPath(); x.arc(px, py, R, 0, 7); x.fill(); } break; case 'holz': for (let j = 0; j < 4; j++) { x.fillStyle = g(150 + (j % 2) * 26); x.fillRect(0, j * 64, N, 62); x.fillStyle = g(60); x.fillRect(0, j * 64 + 61, N, 3); } strokes(420, 70, 1.4, 0.2, 0, 0.08); break;
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; TEX.set(kind, t); return t;
}
const SCALE: Record<Surface, [number, number, number]> = { fell: [0.075, 0.42, 0.88], schuppen: [0.075, 0.5, 0.55], feder: [0.07, 0.5, 0.8], stein: [0.05, 0.65, 0.95], metall: [0.05, 0.3, 0.36], chitin: [0.05, 0.28, 0.34], blatt: [0.07, 0.4, 0.75], schleim: [0.04, 0.18, 0.16], geist: [0.04, 0.2, 0.6], haut: [0.07, 0.3, 0.72], kristall: [0.05, 0.3, 0.12] };
export interface CreatureUniforms { uFlash: { value: number }; uFlashC: { value: THREE.Color }; uTint: { value: THREE.Color }; uTintA: { value: number }; uGlow: { value: number }; uDis: { value: number }; uTime: { value: number }; uRim: { value: THREE.Color } }
/* ===== Zeichentrick-Schattierung: weiche Lichtstufen statt aufwendiger Physik – klarer im Bild und um ein Vielfaches günstiger je Bildpunkt ===== */
let rampT: THREE.DataTexture | null = null, noiseT: THREE.DataTexture | null = null;
/** Lichtverlauf: Schattenseite, schmaler weicher Übergang, Lichtseite */
export function ramp3(): THREE.DataTexture { if (rampT) return rampT; const N = 64, d = new Uint8Array(N * 4), sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }; for (let i = 0; i < N; i++) { const x = i / (N - 1), v = 0.2 + 0.18 * sm(0.18, 0.45, x) + 0.46 * sm(0.5, 0.62, x) + 0.16 * sm(0.72, 1, x); d.set([v * 255, v * 255, v * 255, 255], i * 4); } rampT = new THREE.DataTexture(d, N, 1); rampT.minFilter = rampT.magFilter = THREE.LinearFilter; rampT.needsUpdate = true; return rampT; }
/** Rauschen als Textur: ein Zugriff ersetzt acht Rechenschritte je Bildpunkt */
function noise(): THREE.DataTexture { if (noiseT) return noiseT; const N = 64, r = new Rng(991), v = Array.from({ length: N * N }, () => r.int(0, 255)), d = new Uint8Array(N * N * 4), at = (x: number, y: number) => v[(((y % N) + N) % N) * N + (((x % N) + N) % N)]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) d.set([at(x, y), at(x + 37, y + 17), 0, 255], (y * N + x) * 4); noiseT = new THREE.DataTexture(d, N, N); noiseT.wrapS = noiseT.wrapT = THREE.RepeatWrapping; noiseT.minFilter = noiseT.magFilter = THREE.LinearFilter; noiseT.needsUpdate = true; return noiseT; }
export const toon = (o: THREE.MeshToonMaterialParameters = {}) => new THREE.MeshToonMaterial({ gradientMap: ramp3(), ...o });
/** Alle Kreaturen teilen sich ein Schattierungsprogramm; Unterschiede stehen nur in Werten. */
export function creatureMaterial(d: Design, fine: boolean): { mat: THREE.MeshToonMaterial; u: CreatureUniforms } {
  const [sc, amt, rough] = SCALE[d.surface], ac = new THREE.Color(...(tint(d, d.pat === 4 ? 'B' : 'A').map(v => v / 255) as [number, number, number])).convertSRGBToLinear(), ghost = d.surface === 'geist' || d.surface === 'schleim';
  const u = { uFlash: { value: 0 }, uFlashC: { value: new THREE.Color(1, 1, 1) }, uTint: { value: new THREE.Color(1, 1, 1) }, uTintA: { value: 0 }, uGlow: { value: 1 }, uDis: { value: 0 }, uTime: { value: 0 }, uRim: { value: new THREE.Color(1, 0.98, 0.9) }, uTex: { value: detail(d.surface) }, uNoise: { value: noise() }, uSc: { value: sc }, uAmt: { value: amt * 0.42 }, uGloss: { value: 1 - rough }, uPat: { value: ['object', 'moth'].includes(d.plan) && d.pat > 3 ? 1 : d.pat }, uPF: { value: d.patF }, uPG: { value: d.patG }, uAcc: { value: ac }, uShiny: { value: d.shiny ? 1 : 0 }, uAlpha: { value: ghost ? (d.surface === 'geist' ? 0.86 : 0.93) : 1 } };
  const mat = toon({ vertexColors: true }); mat.transparent = ghost; mat.defines = { ...(mat.defines ?? {}), ...(fine ? { FEIN: 1 } : {}) };
  mat.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 aMat; varying vec4 vM; varying vec3 vR; varying vec3 vRN;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvM = aMat; vR = position; vRN = normal;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vM; varying vec3 vR; varying vec3 vRN; uniform sampler2D uTex, uNoise; uniform float uSc, uAmt, uGloss, uPF, uPG, uFlash, uTintA, uGlow, uDis, uTime, uShiny, uAlpha; uniform int uPat; uniform vec3 uAcc, uFlashC, uTint, uRim;
float tri(vec3 p){ vec3 w = abs(normalize(vRN));
#ifdef FEIN
w = pow(w, vec3(4.0)); w /= w.x + w.y + w.z; return texture2D(uTex, p.zy).r * w.x + texture2D(uTex, p.xz).r * w.y + texture2D(uTex, p.xy).r * w.z;
#else
vec2 uv = w.x > w.y && w.x > w.z ? p.zy : w.y > w.z ? p.xz : p.xy; return texture2D(uTex, uv).r;
#endif
}
float vn(vec3 x){ float iz = floor(x.z), f = x.z - iz; vec2 r = texture2D(uNoise, (x.xy + vec2(37.0, 17.0) * iz + 0.5) / 64.0).rg; return mix(r.x, r.y, f * f * (3.0 - 2.0 * f)); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float dt = tri(vR * uSc); float pm = 0.0; vec3 q = vR; float wob = uPat > 0 && uPat < 5 ? vn(q * 0.35) * 2.2 : 0.0;
if (uPat == 1) pm = smoothstep(0.48, 0.58, sin((q.z * 0.95 + q.y * 0.3) * uPF * 1.15 + uPG + wob));
else if (uPat == 2) pm = smoothstep(0.6, 0.66, vn(q * (0.2 + uPF * 0.14) + uPG));
else if (uPat == 3) pm = smoothstep(7.2, 6.4, q.y + wob);
else if (uPat == 4) pm = smoothstep(14.4, 12.0, q.y + wob * 1.6) * 0.8;
else if (uPat == 5) { vec3 c = fract(q * 0.13 * (0.7 + uPF) + uPG) - 0.5; pm = smoothstep(0.4, 0.34, length(c)) * smoothstep(0.17, 0.23, length(c)); }
diffuseColor.rgb = mix(diffuseColor.rgb, uAcc, pm * vM.x * 0.92);
diffuseColor.rgb *= mix(1.0, 0.5 + dt * 0.8, uAmt * clamp(vM.y, 0.0, 1.6));
if (uShiny > 0.5) { float sp = step(0.93, vn(floor(vR * 2.2) + floor(uTime * 3.0))); diffuseColor.rgb += sp * vec3(0.8, 0.75, 0.5); }
diffuseColor.rgb = mix(diffuseColor.rgb, uTint, uTintA);
if (uDis > 0.0) { float nz = vn(vR * 0.55) * 0.75 + vn(vR * 1.7) * 0.25; if (nz < uDis) discard; diffuseColor.rgb = mix(diffuseColor.rgb, uFlashC, smoothstep(uDis + 0.12, uDis, nz)); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
vec3 vd = normalize(vViewPosition); float nv = clamp(dot(vd, normal), 0.0, 1.0), fr = smoothstep(0.62, 0.86, 1.0 - nv) * smoothstep(-0.2, 0.7, normal.y + normal.x * 0.4), gl = max(vM.w, uGloss * vM.y * 0.8);
float spc = smoothstep(0.0, 0.05, dot(normal, normalize(vd + vec3(0.35, 0.75, 0.45))) - (0.985 - 0.03 * gl)) * smoothstep(0.3, 0.6, gl);
totalEmissiveRadiance += diffuseColor.rgb * vM.z * uGlow * 1.1 + (diffuseColor.rgb * 0.55 + 0.12) * fr * uRim * 0.55 + spc * 0.42 * step(vM.z, 0.5) + uFlashC * uFlash;`)
      .replace('#include <opaque_fragment>', `diffuseColor.a = uAlpha < 1.0 ? mix(uAlpha, 1.0, max(fr, max(vM.w, 1.0 - vM.x))) : 1.0;\n#include <opaque_fragment>`); };
  mat.customProgramCacheKey = () => 'lumi' + (fine ? 1 : 0) + (ghost ? 1 : 0); return { mat, u };
}
/** Feine Kontur: dieselbe Geometrie leicht aufgeblasen, nur Rückseiten, in dunkler Eigenfarbe */
export function outlineMaterial(width: number, u?: { uDis: { value: number }; uFlash: { value: number } }): THREE.MeshBasicMaterial {
  const m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide }), w = { value: width }, no = { value: 0 }; m.onBeforeCompile = s => { s.uniforms.uW = w; s.uniforms.uDis = u?.uDis ?? no; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; uniform float uW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat camD = length((modelViewMatrix * vec4(position, 1.0)).xyz); transformed += normalize(normal) * uW * clamp(camD / 9.0, 0.4, 1.5) * (1.0 - aMat.w * 0.55) * (1.0 - step(0.4, aMat.z));').replace('#include <skinnormal_vertex>', ''); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDis;').replace('#include <color_fragment>', '#include <color_fragment>\nif (uDis > 0.02) discard; diffuseColor.rgb = diffuseColor.rgb * diffuseColor.rgb * 0.3 + vec3(0.012, 0.008, 0.022);'); }; m.customProgramCacheKey = () => 'kontur'; return m;
}
/** Umgebungsmaterial mit Punktfarben und Detailtextur (UV) */
export function envMaterial(kind: Parameters<typeof detail>[0], o: THREE.MeshLambertMaterialParameters & { rep?: number; roughness?: number; metalness?: number } = {}): THREE.MeshLambertMaterial { const { rep, roughness, metalness, ...p } = o; void roughness; void metalness; let t: THREE.Texture = detail(kind); if (rep && rep !== 1) { t = t.clone(); t.repeat.set(rep, rep); t.needsUpdate = true; } return new THREE.MeshLambertMaterial({ map: t, ...p }); }
