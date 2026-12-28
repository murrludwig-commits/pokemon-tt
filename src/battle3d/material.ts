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
    case 'gras': blot(50, 12, 44, 0.26); strokes(3800, 12, 1.7, 0.36, -1.57, 1); break; case 'sand': blot(26, 24, 70, 0.14); for (let j = 0; j < 16; j++) { x.strokeStyle = g(j & 1 ? 232 : 130, 0.26); x.lineWidth = 5; x.beginPath(); for (let i = 0; i <= N; i += 8) x.lineTo(i, j * 16 + 8 + Math.sin((i / N) * 6.283 * 2 + j) * 5); x.stroke(); } for (let i = 0; i < 2600; i++) { x.fillStyle = g(r.int(90, 250), 0.35); x.fillRect(r.next() * N, r.next() * N, 1.5, 1.5); } break;
    case 'schnee': x.fillStyle = '#dcdcdc'; x.fillRect(0, 0, N, N); blot(44, 20, 60, 0.12); for (let i = 0; i < 500; i++) { x.fillStyle = g(255, 0.8); x.fillRect(r.next() * N, r.next() * N, 1.5, 1.5); } break; case 'asche': case 'erde': blot(90, 6, 30, 0.26); for (let i = 0; i < 260; i++) { const R = 1.5 + r.next() * 4, px = r.next() * N, py = r.next() * N; x.fillStyle = g(70, 0.5); x.beginPath(); x.arc(px + 1, py + 1.5, R, 0, 7); x.fill(); x.fillStyle = g(r.int(150, 235)); x.beginPath(); x.arc(px, py, R, 0, 7); x.fill(); } break; case 'holz': for (let j = 0; j < 4; j++) { x.fillStyle = g(150 + (j % 2) * 26); x.fillRect(0, j * 64, N, 62); x.fillStyle = g(60); x.fillRect(0, j * 64 + 61, N, 3); } strokes(420, 70, 1.4, 0.2, 0, 0.08); break;
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; TEX.set(kind, t); return t;
}
const SCALE: Record<Surface, [number, number, number]> = { fell: [0.075, 0.42, 0.88], schuppen: [0.075, 0.5, 0.55], feder: [0.07, 0.5, 0.8], stein: [0.05, 0.65, 0.95], metall: [0.05, 0.3, 0.36], chitin: [0.05, 0.28, 0.34], blatt: [0.07, 0.4, 0.75], schleim: [0.04, 0.18, 0.16], geist: [0.04, 0.2, 0.6], haut: [0.07, 0.3, 0.72], kristall: [0.05, 0.3, 0.12] };
export interface CreatureUniforms { uFlash: { value: number }; uFlashC: { value: THREE.Color }; uTint: { value: THREE.Color }; uTintA: { value: number }; uGlow: { value: number }; uDis: { value: number }; uTime: { value: number }; uRim: { value: THREE.Color } }
/** Alle Kreaturen teilen sich ein Schattierungsprogramm; Unterschiede stehen nur in Werten. */
export function creatureMaterial(d: Design, bump: boolean): { mat: THREE.MeshStandardMaterial; u: CreatureUniforms } {
  const [sc, amt, rough] = SCALE[d.surface], ac = new THREE.Color(...(tint(d, d.pat === 4 ? 'B' : 'A').map(v => v / 255) as [number, number, number])).convertSRGBToLinear(), ghost = d.surface === 'geist' || d.surface === 'schleim';
  const u = { uFlash: { value: 0 }, uFlashC: { value: new THREE.Color(1, 1, 1) }, uTint: { value: new THREE.Color(1, 1, 1) }, uTintA: { value: 0 }, uGlow: { value: 1 }, uDis: { value: 0 }, uTime: { value: 0 }, uRim: { value: new THREE.Color(0.7, 0.8, 1) }, uTex: { value: detail(d.surface) }, uSc: { value: sc }, uAmt: { value: amt }, uRough: { value: rough }, uPat: { value: ['object', 'moth'].includes(d.plan) && d.pat > 3 ? 1 : d.pat }, uPF: { value: d.patF }, uPG: { value: d.patG }, uAcc: { value: ac }, uShiny: { value: d.shiny ? 1 : 0 }, uAlpha: { value: ghost ? (d.surface === 'geist' ? 0.86 : 0.93) : 1 } };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }); mat.transparent = ghost; mat.defines = { ...(mat.defines ?? {}), ...(bump ? { DO_BUMP: 1 } : {}) };
  mat.onBeforeCompile = s => { Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute vec4 aMat; varying vec4 vM; varying vec3 vR; varying vec3 vRN;`).replace('#include <begin_vertex>', `#include <begin_vertex>\nvM = aMat; vR = position; vRN = normal;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vM; varying vec3 vR; varying vec3 vRN; uniform sampler2D uTex; uniform float uSc, uAmt, uRough, uPF, uPG, uFlash, uTintA, uGlow, uDis, uTime, uShiny, uAlpha; uniform int uPat; uniform vec3 uAcc, uFlashC, uTint, uRim;
float tri(vec3 p){ vec3 w = abs(normalize(vRN)); w = pow(w, vec3(4.0)); w /= w.x + w.y + w.z; return texture2D(uTex, p.zy).r * w.x + texture2D(uTex, p.xz).r * w.y + texture2D(uTex, p.xy).r * w.z; }
float h31(vec3 p){ p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y), mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
float dt = tri(vR * uSc); float pm = 0.0; vec3 q = vR; float wob = vn(q * 0.35) * 2.2;
if (uPat == 1) pm = smoothstep(0.45, 0.62, sin((q.z * 0.95 + q.y * 0.3) * uPF * 1.15 + uPG + wob));
else if (uPat == 2) pm = smoothstep(0.6, 0.66, vn(q * (0.2 + uPF * 0.14) + uPG));
else if (uPat == 3) pm = smoothstep(7.5, 6.2, q.y + wob);
else if (uPat == 4) pm = smoothstep(15.0, 11.5, q.y + wob * 1.6) * 0.8;
else if (uPat == 5) { vec3 c = fract(q * 0.13 * (0.7 + uPF) + uPG) - 0.5; pm = smoothstep(0.4, 0.34, length(c)) * smoothstep(0.17, 0.23, length(c)); }
diffuseColor.rgb = mix(diffuseColor.rgb, uAcc, pm * vM.x * 0.92);
diffuseColor.rgb *= mix(1.0, 0.42 + dt * 0.92, uAmt * clamp(vM.y, 0.0, 1.6));
if (uShiny > 0.5) { float sp = step(0.975, h31(floor(vR * 2.2) + floor(uTime * 3.0))); diffuseColor.rgb += sp * vec3(0.9, 0.85, 0.6); }
diffuseColor.rgb = mix(diffuseColor.rgb, uTint, uTintA);
if (uDis > 0.0) { float nz = vn(vR * 0.55) * 0.75 + vn(vR * 1.7) * 0.25; if (nz < uDis) discard; diffuseColor.rgb = mix(diffuseColor.rgb, uFlashC, smoothstep(uDis + 0.12, uDis, nz)); }`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(uRough - vM.w * uRough * 0.72 - (dt - 0.6) * 0.25 * uAmt, 0.07, 1.0);`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor = ${'smoothstep(0.75, 1.0, vM.w)'} * 0.45 * step(vM.z, 0.3);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
#ifdef DO_BUMP
{ vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); float hh = dt * uAmt * vM.y * 0.05; vec2 dh = vec2(dFdx(hh), dFdy(hh)); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); vec3 gr = sign(det) * (dh.x * r1 + dh.y * r2); normal = normalize(abs(det) * normal - gr); }
#endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float fr = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
totalEmissiveRadiance += diffuseColor.rgb * vM.z * uGlow * 1.25 + fr * uRim * (0.2 + 0.25 * vM.w) + uFlashC * uFlash;`)
      .replace('#include <opaque_fragment>', `diffuseColor.a = uAlpha < 1.0 ? mix(uAlpha, 1.0, max(fr, max(vM.w, 1.0 - vM.x))) : 1.0;\n#include <opaque_fragment>`); };
  mat.customProgramCacheKey = () => 'lumi' + (bump ? 1 : 0) + (ghost ? 1 : 0); return { mat, u };
}
/** Umgebungsmaterial mit Punktfarben und Detailtextur (UV) */
export function envMaterial(kind: Parameters<typeof detail>[0], o: THREE.MeshStandardMaterialParameters & { rep?: number } = {}): THREE.MeshStandardMaterial { const { rep, ...p } = o; let t: THREE.Texture = detail(kind); if (rep && rep !== 1) { t = t.clone(); t.repeat.set(rep, rep); t.needsUpdate = true; } return new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0, ...p }); }
