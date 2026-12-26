/* GEMİ MODELLERİ: biçim kodla kurulur, üstüne gemi/ klasöründeki resimler giydirilir. Baş +z, iskele +x. */
import * as T3 from 'three';
import { mergeGeometries } from './birlestir.js';
import { TIP, yariEn, guverte, cl } from './kural.js';
const C = h => new T3.Color(h), sm = (a, b, x) => { const k = cl((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
const tuval = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T3.CanvasTexture(c); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 4; return t; };

/* krallık: gövde boyası, kuşak, yelken */
export const KUL = {
  osm: { ad: 'Osmanlı', g: '#7a4a28', k: '#a3261f', k2: '#d9a441', y: '#efe3c6', b: '#b3231f' },
  kor: { ad: 'Korsan', g: '#4a3325', k: '#1f1b1a', k2: '#7d6a4a', y: '#3a3432', b: '#17151a' },
  ven: { ad: 'Venedik', g: '#8a5a34', k: '#8c1d2f', k2: '#e0b04a', y: '#f0e4cc', b: '#8c1d2f' },
  alm: { ad: 'Habsburg', g: '#6b4a30', k: '#c79a2e', k2: '#2a2018', y: '#eadcbc', b: '#e9d9a6' },
  ita: { ad: 'Ceneviz', g: '#8d6238', k: '#e8e2d2', k2: '#b3231f', y: '#f3ecdc', b: '#c0261f' }, fra: { ad: 'Fransız', g: '#76512f', k: '#22409a', k2: '#e0b84e', y: '#2b48ad', b: '#22409a' },
  mos: { ad: 'Moskova', g: '#9a7246', k: '#1c6b4c', k2: '#e2b33e', y: '#c23a24', b: '#b5341f' }, kir: { ad: 'Kırım', g: '#7d5530', k: '#1f7f96', k2: '#e9b35c', y: '#5fb4cf', b: '#2f92b4' },
  saf: { ad: 'Safevi', g: '#6d4428', k: '#1f7a55', k2: '#e3b878', y: '#2f8a5e', b: '#1f7a55' }, leh: { ad: 'Leh', g: '#7a4f30', k: '#a81e36', k2: '#ece7e0', y: '#efe9e0', b: '#b8213a' },
  flama: { ad: 'Flama', g: '#7a4a28', k: '#c9b78c', k2: '#8a6b3a', y: '#eadfc2', b: '#8a6b3a' },
  tuc: { ad: 'Tüccar', g: '#94683e', k: '#2f6a78', k2: '#e2cfa0', y: '#e6d3a8', b: '#2f6a78' }
};
const tahta = tuval(256, 256, (g, w, h) => {
  g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { const v = 200 + Math.random() * 50 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, i * 32, w, 31); g.fillStyle = 'rgba(30,20,10,.75)'; g.fillRect(0, i * 32 + 30, w, 2); const x = Math.random() * w; g.fillRect(x, i * 32, 2, 31); for (let j = 0; j < 14; j++) { g.fillStyle = `rgba(60,40,20,${.05 + Math.random() * .12})`; g.fillRect(Math.random() * w, i * 32 + Math.random() * 30, 30 + Math.random() * 90, 1); } }
}); tahta.wrapS = tahta.wrapT = T3.RepeatWrapping;
const delik = (() => { const n = 128, c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, n, n); for (let i = 0; i < 46; i++) { const x = Math.random() * n, y = Math.random() * n, r = 5 + Math.random() * 15, v = 45 + Math.random() * 180 | 0, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgb(${v},${v},${v})`); q.addColorStop(.6, `rgb(${v},${v},${v})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); } return new T3.CanvasTexture(c); })();

/* PBR MALZEME: pürüz (0 ayna, 1 mat) ve metallik; ışığı ve gökyüzü yansımasını fizik kuralıyla alır. Resmin koyu-açık farkı kabartma olarak da kullanılır */
const pbr = o => new T3.MeshStandardMaterial(Object.assign({ roughness: .8, metalness: 0, side: T3.DoubleSide }, o));
/* haritalar: _n kabartma, _p yeşili pürüz, mavisi metal. Resmin kendisiyle aynı yerleşimdedir */
const harita = (ad, tek, gu, en = 1) => { const y = e => { const t = new T3.TextureLoader().load('gemi/' + ad + e + '.webp'); t.anisotropy = 4; if (!tek) t.wrapS = t.wrapT = T3.RepeatWrapping; return t; }, p = y('_p'); return { normalMap: y('_n'), normalScale: new T3.Vector2(gu, gu), roughnessMap: p, metalnessMap: p, roughness: 1, metalness: 1, envMapIntensity: en }; };
/* KUMAŞ: noktalar ve aralarındaki ipler. Rüzgâr bezin yüzüne çarptığı kadar iter, ipler uzamaz, direğe bağlı noktalar oynamaz */
export const KUMAS_AYAR = { ac: 1, ruz: 1 };   /* ac: 0 bez hesaplanmaz, sabit durur · ruz: rüzgârın sertliği (havaya göre, ekran.js basla) */
class Bez {
  constructor(g, R, C, bagli, bol = 1) { this.ilk = g.attributes.position.array.slice(); this.duz = 1; this.g = g; const P = g.attributes.position.array, n = R * C; this.P = P; this.O = P.slice(); this.R = R; this.C = C; this.b = new Uint8Array(n); this.K = []; this.bir = 0;
    const ip = (a, b, s) => { const l = Math.hypot(P[a * 3] - P[b * 3], P[a * 3 + 1] - P[b * 3 + 1], P[a * 3 + 2] - P[b * 3 + 2]); if (l > 1e-4) this.K.push([a, b, l * bol, s]); };
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) { const a = i * C + j; this.b[a] = bagli(i, j) ? 1 : 0; if (j + 1 < C) ip(a, a + 1, 1); if (i + 1 < R) ip(a, a + C, 1); if (i + 1 < R && j + 1 < C) { ip(a, a + C + 1, .35); ip(a + 1, a + C, .35); } } }
  /* eski görünüşe dön: bez ilk biçimine oturur */
  sifirla() { if (this.duz) return; this.duz = 1; this.P.set(this.ilk); this.O.set(this.ilk); this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); }
  /* gemi dönünce bez olduğu yerde kalmak ister: dönüşün tersine kayar, ipler onu geri çeker. d: dönüş (x, y, z), y0: bezin gemideki yüksekliği */
  savrul(d, y0, z0, k = .75) { const P = this.P, O = this.O; for (let a = 0; a < this.b.length; a++) if (!this.b[a]) { const i = a * 3, x = P[i], y = P[i + 1] + y0, z = P[i + 2] + z0, u = -(d[1] * z - d[2] * y) * k, v = -(d[2] * x - d[0] * z) * k, w = -(d[0] * y - d[1] * x) * k; P[i] += u; O[i] += u; P[i + 1] += v; O[i + 1] += v; P[i + 2] += w; O[i + 2] += w; } }
  adim(dt, t, w, yuz, surt, cek, cirp = 0) { this.duz = 0; this.bir = Math.min(this.bir + dt, .05); let n = 0; const H = 1 / 60, P = this.P, O = this.O, N = this.g.attributes.normal.array;
    while (this.bir >= H) { this.bir -= H; n++; for (let a = 0; a < this.b.length; a++) { if (this.b[a]) continue; const i = a * 3, es = 1 + (.3 + cirp) * Math.sin(t * 1.9 + P[i + 1] * .32 + P[i + 2] * .22) + (.2 + cirp * 1.4) * Math.sin(t * (5.3 + cirp * 5) + P[i + 2] * .75 - P[i + 1] * .5 + P[i] * .6), vx = P[i] - O[i], vy = P[i + 1] - O[i + 1], vz = P[i + 2] - O[i + 2];
        const wx = w[0] * es - vx * 60 * .5, wy = w[1] * es - vy * 60 * .5, wz = w[2] * es - vz * 60 * .5, f = (N[i] * wx + N[i + 1] * wy + N[i + 2] * wz) * yuz; O[i] = P[i]; O[i + 1] = P[i + 1]; O[i + 2] = P[i + 2]; const q = H * H;
        P[i] += vx * .985 + (N[i] * f + wx * surt + cek[0]) * q; P[i + 1] += vy * .985 + (N[i + 1] * f + wy * surt + cek[1]) * q; P[i + 2] += vz * .985 + (N[i + 2] * f + wz * surt + cek[2]) * q; }
      for (let u = 0; u < 7; u++) for (const [a, b, l, s] of this.K) { const ka = this.b[a] ? 0 : 1, kb = this.b[b] ? 0 : 1; if (!(ka + kb)) continue; const i = a * 3, j = b * 3, x = P[j] - P[i], y = P[j + 1] - P[i + 1], z = P[j + 2] - P[i + 2], d = Math.hypot(x, y, z) || 1e-6, f = (d - l) / d * s / (ka + kb); P[i] += x * f * ka; P[i + 1] += y * f * ka; P[i + 2] += z * f * ka; P[j] -= x * f * kb; P[j + 1] -= y * f * kb; P[j + 2] -= z * f * kb; } }
    if (n) { this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); } } }
const DOKU = {}, RESIMLI = ['osm', 'ven', 'ita', 'fra', 'alm', 'kor'];
function yelkenDoku(kul) {
  if (DOKU[kul]) return DOKU[kul]; const K = KUL[kul];
  if (RESIMLI.includes(kul)) { const im = new Image(); im.onload = () => { const t = DOKU[kul]; const g = t.image.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(im, 0, 0, t.image.width, t.image.height); t.needsUpdate = true; }; im.src = `gemi/yelken_${kul}.webp`; }
  return DOKU[kul] = tuval(384, 384, (g, w0) => { const w = 256; g.scale(w0 / w, w0 / w);
    g.fillStyle = K.y; g.fillRect(0, 0, w, w);
    if (kul === 'osm') { g.fillStyle = 'rgba(179,35,31,.9)'; for (const x of [0, 208]) g.fillRect(x, 0, 48, w); g.fillStyle = '#b3231f'; g.beginPath(); g.arc(120, 128, 46, 0, 7); g.fill(); g.fillStyle = K.y; g.beginPath(); g.arc(136, 128, 37, 0, 7); g.fill(); }
    if (kul === 'ven') { g.fillStyle = K.b; g.fillRect(0, 84, w, 88); g.fillStyle = K.k2; g.fillRect(0, 78, w, 6); g.fillRect(0, 172, w, 6); g.beginPath(); g.arc(128, 128, 32, 0, 7); g.fill(); g.fillStyle = K.b; g.fillRect(122, 104, 12, 48); g.fillRect(104, 122, 48, 12); }
    const hac = (x, y, u, e) => { g.fillRect(x - e / 2, y - u / 2, e, u); g.fillRect(x - u / 2, y - e / 2, u, e); };
    if (kul === 'ita') { g.fillStyle = K.b; g.fillRect(106, 0, 44, w); g.fillRect(0, 106, w, 44); }
    if (kul === 'fra') { g.fillStyle = K.k2; for (const [x, y, o] of [[128, 128, 1.5], [52, 52, .8], [204, 52, .8], [52, 204, .8], [204, 204, .8]]) { g.save(); g.translate(x, y); g.scale(o, o); g.beginPath(); g.moveTo(0, -34); g.quadraticCurveTo(15, -10, 5, 12); g.lineTo(-5, 12); g.quadraticCurveTo(-15, -10, 0, -34); g.fill(); for (const u of [1, -1]) { g.beginPath(); g.moveTo(u * 5, 12); g.quadraticCurveTo(u * 9, -14, u * 24, -14); g.quadraticCurveTo(u * 34, -8, u * 24, 4); g.quadraticCurveTo(u * 23, -6, u * 16, -2); g.quadraticCurveTo(u * 11, 4, u * 9, 12); g.fill(); } g.fillRect(-15, 10, 30, 6); g.beginPath(); g.moveTo(-7, 16); g.lineTo(7, 16); g.lineTo(0, 32); g.fill(); g.restore(); } }
    if (kul === 'mos') { g.fillStyle = K.k2; hac(128, 122, 130, 17); g.fillRect(104, 76, 48, 12); g.save(); g.translate(128, 164); g.rotate(.35); g.fillRect(-28, -6, 56, 12); g.restore(); g.fillRect(0, 0, w, 14); g.fillRect(0, w - 14, w, 14); }
    if (kul === 'kir') { g.fillStyle = K.k2; g.fillRect(76, 84, 104, 18); for (const x of [76, 119, 162]) g.fillRect(x, 84, 18, x === 119 ? 96 : 62); g.fillRect(0, 0, w, 12); g.fillRect(0, w - 12, w, 12); }
    if (kul === 'saf') { g.fillStyle = K.k2; g.beginPath(); for (let i = 0; i < 32; i++) { const q = i / 32 * 6.2832, u = i % 2 ? 40 : 66; g.lineTo(128 + Math.cos(q) * u, 128 + Math.sin(q) * u); } g.fill(); g.fillStyle = K.y; g.beginPath(); g.arc(128, 128, 30, 0, 7); g.fill(); g.fillStyle = K.k2; g.beginPath(); g.arc(128, 128, 22, 0, 7); g.fill(); }
    if (kul === 'leh') { g.fillStyle = K.b; g.fillRect(0, 0, w, 66); g.fillRect(0, 190, w, 66); hac(128, 128, 88, 20); }
    if (kul === 'flama') { g.fillStyle = K.b; g.fillRect(0, 100, w, 56); }
    if (kul === 'alm') { g.strokeStyle = '#a32020'; g.lineWidth = 24; g.beginPath(); g.moveTo(44, 44); g.lineTo(212, 212); g.moveTo(212, 44); g.lineTo(44, 212); g.stroke(); }
    if (kul === 'tuc') { g.fillStyle = K.b; for (let x = 24; x < w; x += 64) g.fillRect(x, 0, 24, w); }
    if (kul === 'kor') { g.strokeStyle = '#d8cfbd'; g.lineWidth = 11; g.lineCap = 'round'; for (const s of [1, -1]) { g.save(); g.translate(128, 128); g.scale(s, 1); g.beginPath(); g.moveTo(-56, 58); g.quadraticCurveTo(20, 18, 58, -58); g.stroke(); g.beginPath(); g.moveTo(-58, 34); g.lineTo(-34, 58); g.stroke(); g.restore(); } }
    for (let i = 0; i < w; i += 32) { g.fillStyle = 'rgba(60,40,20,.16)'; g.fillRect(i, 0, 2, w); } for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(80,60,30,${Math.random() * .08})`; g.fillRect(Math.random() * w, Math.random() * w, 30 * Math.random() + 6, 50 * Math.random()); }
  });
}

/* bayrak: dört karelik dalgalanma resmi (2×2). Resmi olmayan krallıklar yelken armasını kullanır */
const BAYT = {}, KARE = 1 / 640;
function bayrakDoku(kul) { if (!RESIMLI.includes(kul)) return yelkenDoku(kul); if (!BAYT[kul]) { const t = new T3.TextureLoader().load(`gemi/bayrak_${kul}.webp`); t.colorSpace = T3.SRGBColorSpace; t.repeat.set(.5 - 4 * KARE, .5 - 4 * KARE); BAYT[kul] = t; } return BAYT[kul]; }
const YT = { value: 0 };
for (const k of RESIMLI) { yelkenDoku(k); bayrakDoku(k); } /* açılışta yüklensin, gemi görününce değişmesin */
export function bayrakSaat(t) { YT.value = t; const f = Math.floor(t * 5) % 4; for (const k in BAYT) BAYT[k].offset.set((f % 2) * .5 + 2 * KARE, (f < 2 ? .5 : 0) + 2 * KARE); }
/* yelken bezi rüzgârda titrer */
const bezYap = m => { m.onBeforeCompile = s => { s.uniforms.yt = YT; s.vertexShader = 'uniform float yt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat kn = uv.x * (1. - uv.x) * 4.; transformed += normal * (sin(uv.x * 9. + uv.y * 5. - yt * 5.) * .04 + sin(uv.y * 13. - yt * 7.3) * .02) * kn;'); }; return m; };

/* ---------- parça yapıcı ---------- */
class Yap {
  constructor() { this.L = []; }
  ek(g, renk, m) { const n = g.attributes.position.count, c = new Float32Array(n * 3), q = C(renk); for (let i = 0; i < n; i++) c.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new T3.BufferAttribute(c, 3)); if (m) g.applyMatrix4(m); this.L.push(g); return this; }
  kutu(w, h, d, x, y, z, renk, rx = 0, ry = 0, rz = 0) { const g = new T3.BoxGeometry(w, h, d), u = g.attributes.uv, B = Math.max(w, d); for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * B / 6, u.getY(i) * Math.max(h, Math.min(w, d)) / 5); return this.ek(g, renk, new T3.Matrix4().compose(new T3.Vector3(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(rx, ry, rz)), new T3.Vector3(1, 1, 1))); }
  cubuk(a, b, r1, r2, renk, s = 7) { const A = new T3.Vector3(...a), B = new T3.Vector3(...b), d = B.clone().sub(A), l = d.length(), g = new T3.CylinderGeometry(r2, r1, l, s, 1); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getY(i) * l / 8, u.getX(i) * .1); return this.ek(g, renk, new T3.Matrix4().compose(A.add(B).multiplyScalar(.5), new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize()), new T3.Vector3(1, 1, 1))); }
  top(r, x, y, z, renk) { return this.ek(new T3.IcosahedronGeometry(r, 1), renk, new T3.Matrix4().makeTranslation(x, y, z)); }
  bitir() { return mergeGeometries(this.L.map(g => g.index ? g.toNonIndexed() : g)); }
}
function govde(tip, K) {
  const T = TIP[tip], N = 34, M = 10, kur = T.kurek, dr = kur ? 1.3 : 2.4, P = [], U = [], Co = [], I = [], ton = C(K.g).multiplyScalar(2.6).lerp(C('#ffffff'), .55), kat = [C('#ffffff').multiplyScalar(1.3), ton.multiplyScalar(1.35), C(K.k).multiplyScalar(1.9), C(K.k2).multiplyScalar(1.7)], uL = kur ? 6 : 9;
  const ust = z => guverte(tip, z) + (kur ? .75 : 1.25) + (kur ? 1.5 * Math.pow(cl(-z / T.L * 2 - .55, 0, 1), 1.5) * 2 : 0);
  for (const s of [1, -1]) { const b0 = P.length / 3; for (let i = 0; i <= N; i++) { const t = i / N, z = (t - .5) * T.L, w = Math.max(.05, yariEn(T, z)), tp = ust(z); for (let j = 0; j <= M; j++) { const f = j / M, y = -dr + f * (tp + dr), pr = Math.pow(Math.sin(f * Math.PI / 2), .5) * (1 - (kur ? 0 : .16) * Math.max(0, f - .6) / .4); P.push(s * w * pr, y, z + (kur ? 1.4 : 3) * f * f * Math.pow(t, 7) - (kur ? .6 : 1.3) * f * Math.pow(1 - t, 6)); U.push(z / uL, f * .985); const u = tp - y; let c = y < .35 ? kat[0] : u < .32 ? kat[3] : u < (kur ? 1 : 1.5) ? kat[2] : kat[1]; Co.push(c.r, c.g, c.b); } } for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = b0 + i * (M + 1) + j, b = a + M + 1; s > 0 ? I.push(a, a + 1, b, b, a + 1, b + 1) : I.push(a, b, a + 1, b, b + 1, a + 1); } }
  { const a0 = 0, b0 = (N + 1) * (M + 1); for (let j = 0; j < M; j++) I.push(a0 + j, b0 + j, a0 + j + 1, b0 + j, b0 + j + 1, a0 + j + 1); }
  const cik = (P, U, Co, I) => { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(U, 2)); g.setAttribute('color', new T3.Float32BufferAttribute(Co, 3)); g.setIndex(I); g.computeVertexNormals(); return g.toNonIndexed(); };
  const yan = cik(P, U, Co, I); P.length = U.length = Co.length = I.length = 0;
  const gv = 0, gr = { r: 1.45, g: 1.42, b: 1.35 }; for (let i = 0; i <= 60; i++) { const z = (i / 60 - .5) * T.L, w = yariEn(T, z) * (kur ? .97 : .9), y = guverte(tip, z); for (const s of [-1, 1]) { P.push(s * w, y, z); U.push(z / 10, s * w / 10); Co.push(gr.r, gr.g, gr.b); } } for (let i = 0; i < 60; i++) { const a = gv + i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  return { yan, guv: cik(P, U, Co, I) };
}
function kareYelken(w, h) { const g = new T3.PlaneGeometry(w, h, 14, 11), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = .5 - p.getY(i) / h; p.setXYZ(i, p.getX(i) * (1 + .08 * v), -v * h, Math.sin(Math.PI * u) ** .7 * Math.sin(Math.PI * (.12 + .8 * v)) * w * .2); } g.computeVertexNormals(); return g; }
function ucYelken(F, A, Q, bel) { const n = 18, m = 13, P = [], U = [], I = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const u = i / n, v = j / m, y0 = F[0] + (A[0] - F[0]) * u, z0 = F[1] + (A[1] - F[1]) * u, y = y0 + (Q[0] - y0) * v, z = z0 + (Q[1] - z0) * v; P.push(Math.sin(Math.PI * v) * Math.sin(Math.PI * (.1 + .8 * u)) * bel, y, z); U.push(cl((z - F[1]) / (A[1] - F[1]), .01, .99), cl((y - Math.min(Q[0], F[0])) / (A[0] - Math.min(Q[0], F[0])), .01, .99)); } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, b, a + 1, b, b + 1, a + 1); } const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; }

const AHSAP = pbr({ map: tahta, bumpMap: tahta, bumpScale: 1.2, vertexColors: true, roughness: .78 });
const KUREKG = (() => { const y = new Yap(); y.cubuk([0, 0, 0], [8.6, 0, 0], .09, .075, '#b98f5c', 5); y.kutu(2, .06, .42, 9.4, 0, 0, '#d9b98a'); return y.bitir(); })();
const yukle = (a, tek) => { const t = new T3.TextureLoader().load('gemi/' + a + '.webp'); t.colorSpace = T3.SRGBColorSpace; t.anisotropy = 4; if (!tek) t.wrapS = t.wrapT = T3.RepeatWrapping; return t; }, PAR = yukle('parca', 1);
const GOVT = yukle('govde'), GUVT = yukle('guverte'), GOVM = pbr({ map: GOVT, ...harita('govde', 0, 1.1), vertexColors: true, emissive: C('#3a2a1c'), emissiveIntensity: .18 }), GUVM = pbr({ map: GUVT, ...harita('guverte', 0, 1), vertexColors: true });
/* su çizgisine yakın tahta ıslaktır: koyu ve parlak */
GOVM.onBeforeCompile = q => { q.vertexShader = 'varying float su;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nsu=1.-smoothstep(.5,2.3,position.y);'); q.fragmentShader = 'varying float su;\n' + q.fragmentShader.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.16,su);diffuseColor.rgb*=1.-.42*su;'); };
const PARM = pbr({ map: PAR, color: '#f2e2c6', ...harita('parca', 1, 1.1, 2.2), emissive: C('#ffffff'), emissiveMap: PAR, emissiveIntensity: .1, alphaTest: .45 }), FENM = new T3.MeshBasicMaterial({ map: PAR, alphaTest: .45, side: T3.DoubleSide, color: new T3.Color('#fff3d8') });
/* ışıyan parçalar (fener, alev) gece 1'in üstüne çıkar, taşan ışık parlama olur */
export const isilti = k => FENM.color.set('#ffdf9c').multiplyScalar(k);
/* parca.webp içindeki yerler: x, y, en, boy (1024 kare) */
const YER = { namlu: [30, 18, 526, 72], araba: [0, 160, 400, 246], dumen: [0, 430, 400, 414], capa: [410, 430, 300, 413], aslan: [570, 0, 454, 390], fener: [720, 430, 236, 413] };
/* düz resim: orta nokta, sağ yönü ve yukarı yönü (uzunluklarıyla) */
const YER2 = { kic: [0, 0, 520, 910], osm: [524, 0, 248, 248], ita: [774, 0, 248, 248], fra: [524, 250, 248, 248], kor: [774, 250, 248, 248] }, PAR2 = yukle('parca2', 1), PARM2 = pbr({ map: PAR2, alphaTest: .45, ...harita('parca2', 1, 1.1, 2), emissive: C('#ffffff'), emissiveMap: PAR2, emissiveIntensity: .2 });
const KUMT = yukle('kumas'); KUMT.repeat.set(1.5, .5); const KUMM = pbr({ map: KUMT, ...harita('kumas', 0, .9, 2), emissive: C('#ffffff'), emissiveMap: KUMT, emissiveIntensity: .1 }); for (const k of ['normalMap', 'roughnessMap']) KUMM[k].repeat.set(1.5, .5); const KUMAS = ['osm', 'ven'];
const levha = (ad, o, sag, yuk, Y = YER) => { const [x, y, w, h] = Y[ad], u0 = x / 1024, u1 = (x + w) / 1024, v1 = 1 - y / 1024, v0 = 1 - (y + h) / 1024, g = new T3.BufferGeometry(), P = []; for (const [a, b] of [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]) P.push(o[0] + sag[0] * a + yuk[0] * b, o[1] + sag[1] * a + yuk[1] * b, o[2] + sag[2] * a + yuk[2] * b); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute([u0, v0, u1, v0, u1, v1, u0, v1], 2)); g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals(); return g.toNonIndexed(); };
/* top: namlu yuvarlak, üstüne resimdeki tunç sarılır; iki yanağı resimdeki kundak. +x'e bakar, boyu 1 */
const AGIZ = (() => { const g = new T3.CircleGeometry(.062, 12); g.rotateY(Math.PI / 2); g.translate(.502, .4, 0); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, 560 / 1024, 1 - 590 / 1024); return g.toNonIndexed(); })();
const TOPG = (() => { const R = [[-.5, .02], [-.47, .045], [-.44, .03], [-.42, .075], [-.38, .112], [-.3, .115], [-.05, .102], [-.04, .108], [0, .1], [.3, .076], [.4, .074], [.46, .098], [.5, .1], [.5, .055]], n = 12, P = [], U = [], I = [], [x, y, w, h] = YER.namlu; R.forEach(([a, q]) => { for (let j = 0; j <= n; j++) { const t = j / n * 6.2832, k = Math.abs(((j / n * 2) % 2) - 1); P.push(a, .4 + Math.cos(t) * q, Math.sin(t) * q); U.push((x + cl(a + .5, 0, 1) * w) / 1024, 1 - (y + (1 - k) * h) / 1024); } }); for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < n; j++) { const a = i * (n + 1) + j, b = a + n + 1; I.push(a, a + 1, b, b, a + 1, b + 1); } const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return mergeGeometries([g.toNonIndexed(), AGIZ, levha('araba', [-.16, .2, .13], [.68, 0, 0], [0, .42, 0]), levha('araba', [-.16, .2, -.13], [.68, 0, 0], [0, .42, 0])]); })();
/* GPU INSTANCING: bütün gemilerin kürekleri tek çizim emriyle gider (eskiden gemi başına iki emirdi) */
export const KURT = new T3.InstancedMesh(KUREKG, AHSAP, 640); KURT.castShadow = true; KURT.frustumCulled = false; KURT.renderOrder = 3; KURT.count = 0;
export const ORTAK = [AHSAP, GOVM, GUVM, PARM, PARM2, KUMM];

export function gemiYap(tip, kul, topN) {
  const nT = topN || TIP[tip].yan.n, T = TIP[tip], K = KUL[kul], kok = new T3.Group(), ic = new T3.Group(); kok.add(ic); const y = new Yap(), GV = govde(tip, K), SP = [], FN = [], S2 = [], KU = []; const gv = z => guverte(tip, z), dir = '#8a6238', koyu = '#3b2a1c', bronz = '#b98a3c', demir = '#26262a', L = T.L, B = T.B;
  const yelM = bezYap(pbr({ map: yelkenDoku(kul), roughness: .93, alphaMap: delik, alphaTest: .01, emissive: C('#ffffff'), emissiveMap: yelkenDoku(kul), emissiveIntensity: .07 })), donen = [], kurekler = [], bayraklar = [];
  const ip = []; const halat = (a, b) => ip.push(...a, ...b);
  const kareDirek = (z, h, w, par) => { /* par: [[yükseklik, en, boy]] */
    const y0 = gv(z); y.cubuk([0, y0 - .5, z], [0, y0 + h, z], .42, .16, dir); y.ek(new T3.CylinderGeometry(1.15, .75, .9, 10), koyu, new T3.Matrix4().makeTranslation(0, y0 + h * .66, z)); const e = yariEn(T, z);
    for (const s of [1, -1]) { for (let i = -2; i <= 2; i++) halat([s * e, y0 + 1.1, z + i * 1.1 - .8], [0, y0 + h * .64, z]); for (let k = 1; k < 7; k++) { const f = k / 8; halat([s * e * (1 - f), y0 + 1.1 + (h * .64 - 1.1) * f, z - 3 * (1 - f) - .8 * (1 - f)], [s * e * (1 - f), y0 + 1.1 + (h * .64 - 1.1) * f, z + 1.4 * (1 - f)]); } }
    const d = new T3.Group(); d.position.set(0, y0, z); const yy = new Yap(); for (const [a, en, boy] of par) { yy.cubuk([-en / 2 - .6, a, .5], [en / 2 + .6, a, .5], .17, .17, dir, 6); const s = new T3.Mesh(kareYelken(en, boy), yelM); s.position.set(0, a, .55); s.castShadow = true; s.frustumCulled = false; d.add(s); donen.push({ s, bez: new Bez(s.geometry, 12, 15, (i, j) => !i || i === 11 && (!j || j === 14), 1.05) }); } const m = new T3.Mesh(yy.bitir(), AHSAP); m.castShadow = true; d.add(m); ic.add(d); donen.push({ d, tur: 'kare' });
  };
  const latin = (z, h, u) => { const y0 = gv(z); y.cubuk([0, y0 - .5, z], [0, y0 + h, z], .38, .15, dir); for (const s of [1, -1]) for (let i = -1; i <= 1; i++) halat([s * yariEn(T, z), y0 + .9, z - i * 1.4 - 1.6], [0, y0 + h * .93, z]);
    const d = new T3.Group(); d.position.set(0, y0, z); const F = [h * .3, u * .5], A = [h * 1.28, -u * .55], yy = new Yap(); yy.cubuk([.35, F[0] - .4, F[1] + .3], [.35, A[0] + .5, A[1] - .3], .2, .1, dir, 6); const m = new T3.Mesh(yy.bitir(), AHSAP); m.castShadow = true; const s = new T3.Mesh(ucYelken(F, A, [1.6, -u * .5], u * .17), yelM); s.position.x = .35; s.castShadow = true; s.frustumCulled = false; d.add(m, s); ic.add(d); donen.push({ d, tur: 'latin' }, { s, lat: 1, bez: new Bez(s.geometry, 19, 14, (i, j) => !j || j === 13, 1.075) }); };
  const bayrak = (x, yy, z, w) => { const g = new T3.PlaneGeometry(w, w * .72, 14, 7); g.translate(w / 2, 0, 0); const m = new T3.Mesh(g, pbr({ map: bayrakDoku(kul), roughness: .9, emissive: C('#ffffff'), emissiveMap: bayrakDoku(kul), emissiveIntensity: .35 })); m.position.set(x, yy, z); m.frustumCulled = false; m.userData.bez = new Bez(g, 8, 15, (i, j) => !j); ic.add(m); bayraklar.push(m); };
  const fener = (x, yy, z) => { y.cubuk([x, yy - 1.2, z], [x, yy, z], .06, .06, koyu, 5); for (const [a, b] of [[1, 0], [0, 1]]) FN.push(levha('fener', [x, yy + .7, z], [1.15 * a, 0, 1.15 * b], [0, 2, 0])); };
  const top = (x, yy, z, s, b) => SP.push(TOPG.clone().applyMatrix4(new T3.Matrix4().compose(new T3.Vector3(x, yy, z), new T3.Quaternion().setFromAxisAngle(new T3.Vector3(0, 1, 0), s > 0 ? 0 : Math.PI), new T3.Vector3(b, b, b * 1.25))));
  const capa = (z, yy, b) => { for (const s of [1, -1]) SP.push(levha('capa', [s * (yariEn(T, z) + .3), yy, z], [0, 0, b * .73], [0, b, 0])); };
  const aslan = (z, yy, b) => { for (const s of [1, -1]) SP.push(levha('aslan', [s * .3, yy, z], [0, 0, b], [0, b * .86, 0])); };
  const heykel = (z, yy, b) => { if (kul === 'ven') aslan(z, yy, b); else if (YER2[kul]) for (const s of [1, -1]) S2.push(levha(kul, [s * .3, yy, z], [0, 0, b], [0, b, 0], YER2)); };
  const namlu = (a, b, r) => { y.cubuk(a, b, r * 1.25, r, bronz, 8); };
  if (T.kurek) {
    const n = tip === 'kadirga' ? 20 : 13, u = L * .62, e = B / 2 + 1.1;
    for (const s of [1, -1]) { y.kutu(.28, .3, u + 2, s * e, 2.35, -1, K.k); y.kutu(.3, .12, u + 2, s * e, 2.6, -1, K.k2); for (let i = 0; i < 7; i++) { const z = -1 - u / 2 + u * i / 6; y.kutu(2.4, .16, .22, s * (e - 1.1), 2.15, z, koyu); }
      kurekler.push({ s, n, u, e }); for (let i = 0; i < n; i += 1) y.kutu(B * .3, .14, .4, s * B * .24, gv(0) + .42, -1 - u / 2 + u * (i + .5) / n, '#8f6a41'); }
    { const m = nT; for (const s of [1, -1]) for (let i = 0; i < m; i++) { const z = (i / (m - 1) - .5) * L * .5 - 1; y.kutu(2.3, .16, 1.1, s * (e - .8), 2.72, z, '#8f6a41'); top(s * (e - .15), 2.8, z, s, 2.9); } } capa(L * .37, 1.7, 1.9); heykel(L * .5 + 1, 3.8, 4); y.kutu(1.1, .28, u, 0, gv(0) + .3, -1, '#8f6a41'); const zb = L * .33; y.kutu(yariEn(T, zb) * 2 + .6, .25, 4.6, 0, gv(0) + 2, zb, '#9a7448'); for (const s of [1, -1]) for (const q of [-2, 2]) y.kutu(.22, 1.9, .22, s * yariEn(T, zb + q) * .9, gv(0) + 1, zb + q, koyu); for (const s of [1, -1]) y.kutu(.16, .8, 4.6, s * (yariEn(T, zb) + .2), gv(0) + 2.4, zb, K.k);
    y.cubuk([0, 1.9, L * .47], [0, 2.5, L * .47 + 7], .5, .1, K.k2, 8); y.top(.3, 0, 2.5, L * .47 + 7, demir);
    const zk = -L * .4, w = B * .62; { const g = new T3.CylinderGeometry(w / 2, w / 2, 6.4, 14, 1, true, 0, Math.PI); g.rotateZ(Math.PI / 2); g.rotateY(Math.PI / 2); KUMAS.includes(kul) ? KU.push(g.toNonIndexed().applyMatrix4(new T3.Matrix4().makeTranslation(0, gv(0) + 2.2, zk))) : y.ek(g, K.k, new T3.Matrix4().makeTranslation(0, gv(0) + 2.2, zk)); for (const q of [-3, -1, 1, 3]) for (const s of [1, -1]) y.cubuk([s * w / 2, gv(0), zk + q], [s * w / 2, gv(0) + 2.3, zk + q], .09, .09, K.k2, 5); for (const q of [-2.1, 0, 2.1]) { const h = new T3.CylinderGeometry(w / 2 + .04, w / 2 + .04, .7, 14, 1, true, 0, Math.PI); h.rotateZ(Math.PI / 2); h.rotateY(Math.PI / 2); y.ek(h, K.k2, new T3.Matrix4().makeTranslation(0, gv(0) + 2.2, zk + q)); } }
    fener(0, 7.6, -L * .49); fener(-1.4, 7, -L * .485); fener(1.4, 7, -L * .485); y.kutu(.3, 3.4, 1.6, 0, .6, -L * .52, koyu);
    if (tip === 'kadirga') { latin(4, 15, 24); latin(15, 10, 14); } else latin(3, 13, 20); bayrak(0, 8.4, -L * .46, 5); bayrak(0, gv(0) + (tip === 'kadirga' ? 16 : 14), tip === 'kadirga' ? 4 : 3, 4);
  } else {
    const bk = tip === 'kalyon', zk = -L / 2; y.cubuk([0, gv(L * .4) + 1, L * .42], [0, gv(L * .4) + 5.4, L * .5 + 10], .38, .16, dir); if (bk && kul !== 'ven' && !YER2[kul]) y.kutu(1.5, .6, 7, 0, gv(L * .4) + .2, L * .5 + 2.6, K.k, -.22); halat([0, gv(L * .4) + 5.2, L * .5 + 9.6], [0, gv(L * .27) + (bk ? 17 : 12), L * .27]); halat([0, gv(L * .27) + (bk ? 17 : 12), L * .27], [0, gv(0) + (bk ? 21 : 16), 0]);
    const nt = nT; for (const s of [1, -1]) for (let i = 0; i < nt; i++) { const z = ((nt > 1 ? i / (nt - 1) : .5) - .5) * L * .55 - 1, e = yariEn(T, z); y.kutu(.3, 1, 1.1, s * (e * .98), 2.75, z, '#17120e'); y.kutu(.9, .1, 1.15, s * (e + .4), 3.5, z, K.k, 0, 0, s * .5); top(s * (e - 1), gv(z) + .02, z, s, 3.3); }
    capa(L * .36, gv(L * .36) - 1.2, 2.7); { const zd = -L * (bk ? .31 : .34); SP.push(levha('dumen', [0, gv(zd) + 1.35, zd], [2.6, 0, 0], [0, 2.7, 0])); } if (bk) heykel(L * .5 + 2.2, gv(L * .45) - .2, 5.6);
    const yk = gv(zk + 1), w = yariEn(T, zk) * 1.5; if (bk) S2.push(levha('kic', [0, 4.5, zk - 1.75], [-w * 1.12, 0, 0], [0, 13.8, 0], YER2)); else for (const [a, m] of [[yk - 1.3, 5], [yk - 3, 4]]) for (let i = 0; i < m; i++) { const x = (i / (m - 1) - .5) * w; y.kutu(.9, 1.1, .2, x, a, zk - 1.05 - .18, K.k2); y.kutu(.62, .82, .24, x, a, zk - 1.05 - .22, '#ffcf73'); } if (!bk) { y.kutu(w * 1.25, .35, .5, 0, yk - .3, zk - 1.1, K.k2); y.kutu(w * 1.2, .35, .5, 0, yk - 2.15, zk - 1, K.k2); y.kutu(.35, 6, 2, 0, .3, zk - 1.2, koyu); }
    if (!bk) fener(0, yk + 3.6, zk - .8); const zs = L * (bk ? -.235 : -.275); for (const s of [1, -1]) y.kutu(1.2, 1.9, .2, s * 2, gv(0) + .95, zs + 1.4, koyu); y.kutu(3, .3, 3, 0, gv(0) + .15, L * .1, koyu); y.kutu(1.6, 1.2, 1.6, 0, gv(0) + .6, L * .16, '#7b5a35');
    if (bk) { kareDirek(L * .27, 18, 0, [[10.2, 11, 7.6], [16.4, 7.6, 5.4]]); kareDirek(-.5, 22, 0, [[12.6, 14, 9.4], [20, 9, 6.4]]); latin(-L * .33, 11.5, 12); bayrak(0, gv(0) + 22.6, -.5, 6); bayrak(0, yk + 4.6, zk - .6, 5); } else { kareDirek(1, 17, 0, [[13.4, 13, 10]]); latin(-L * .32, 10, 11); bayrak(0, gv(0) + 17.6, 1, 4.6); }
  }
  for (const [g, m, gol] of [[GV.yan, GOVM, 1], [GV.guv, GUVM, 0], [SP.length && mergeGeometries(SP), PARM, 1], [FN.length && mergeGeometries(FN), FENM, 0], [S2.length && mergeGeometries(S2), PARM2, 1], [KU.length && mergeGeometries(KU), KUMM, 1]]) if (g) { const q = new T3.Mesh(g, m); q.castShadow = !!gol; q.receiveShadow = m !== FENM; ic.add(q); }
  const ana = new T3.Mesh(y.bitir(), AHSAP); ana.castShadow = ana.receiveShadow = true; ic.add(ana);
  const hg = new T3.BufferGeometry(); hg.setAttribute('position', new T3.Float32BufferAttribute(ip, 3)); ic.add(new T3.LineSegments(hg, new T3.LineBasicMaterial({ color: 0x2b2018, transparent: true, opacity: .75 })));
  kok.traverse(o => { if (o.isMesh || o.isLine) o.renderOrder = 3; }); const M4 = new T3.Matrix4(), Q = new T3.Quaternion(), E = new T3.Euler(), V = new T3.Vector3(), BIR = new T3.Vector3(1, 1, 1); let kf = Math.random() * 6, ac = 1;
  return { kok, ic, tip, kul, yelM,
    renkle(k) { yelM.map = yelM.emissiveMap = yelkenDoku(k); this.kul = k; },
    /* yeni sancak direğe çekilir: bez aşağıdan yukarı açılır */
    bayrakla(k, ani) { if (this.bay === k) return; this.bay = k; bayraklar.forEach(b => { b.material.map = b.material.emissiveMap = bayrakDoku(k); b.userData.y ??= b.position.y; b.userData.a = ani ? 1 : 0; }); },
    /* a: açık yelken 0–1, rz: rüzgârın gemiye göre yönü, hz: kürek hızı, hs: yelken hasarı 0–1 */
    guncel(dt, t, { a, rz, hz, hs, cek, bz, sok = 0 }) { const RZ = KUMAS_AYAR.ruz, cn = KUMAS_AYAR.ac && bz, on = cl((Math.abs(aciK(rz)) - 2.1) / .7, 0, 1), dol = 1 - .75 * on, e0 = this.e0 || (this.e0 = [0, 0, 0]), D = [ic.rotation.x - e0[0], aciK(kok.rotation.y - e0[1]), ic.rotation.z - e0[2]].map(v => cl(v, -.05, .05)); this.e0 = [ic.rotation.x, kok.rotation.y, ic.rotation.z]; const cekim = [-7 * Math.sin(ic.rotation.z), -7, 7 * Math.sin(ic.rotation.x)];
      ac += (a - ac) * Math.min(1, dt * 1.8); yelM.alphaTest = .01 + hs * .82; const kd = cl(aciK(rz) * .5, -.75, .75), yn = Math.sin(rz) >= 0 ? 1 : -1;
      for (const d of donen) { if (d.d) d.d.rotation.y += ((d.tur === 'kare' ? kd : cl(aciK(rz) * .3, -.4, .4)) - d.d.rotation.y) * Math.min(1, dt * 1.5); if (d.s) { const s = d.s; s.visible = ac > .06; if (!cn) { d.bez.sifirla(); if (d.lat) { s.scale.set(Math.abs(s.scale.x) > 1.01 ? 1 : s.scale.x + (yn * (.85 + .15 * Math.sin(t * 1.7)) - s.scale.x) * Math.min(1, dt * 3), 1, 1); s.visible = ac > .25; } else s.scale.set(1, Math.max(.05, ac), (.75 + .25 * Math.sin(t * 1.4 + d.s.position.y)) * (.35 + .65 * ac)); }
        else { s.scale.set(1, d.lat ? 1 : Math.max(.05, ac), 1); if (d.lat) s.visible = ac > .25; if (s.visible) { d.bez.savrul(D, s.parent.position.y + s.position.y, s.parent.position.z); const w = 7 * RZ * dol; d.bez.adim(dt, t + s.position.y, d.lat ? [yn * w + sok * 30, 0, 1.4 * RZ] : [sok * 26, 0, w * (.3 + .7 * ac)], 3.1, .4, cekim, .25 * RZ * on + (RZ > 1.5 ? .4 : RZ < .7 ? .55 : .1)); } } } }
      kf += dt * (1.1 + hz * .24); for (const k of kurekler) { if (cek) continue; ic.updateWorldMatrix(true, false); for (let i = 0; i < k.n && KURT.count < 640; i++) { const f = kf + i * .05, su = Math.sin(f), z = -1 - k.u / 2 + k.u * (i + .5) / k.n; E.set(0, (k.s > 0 ? -1 : 1) * Math.cos(f) * .34 * Math.min(1, .15 + hz * .1) + (k.s > 0 ? 0 : Math.PI), -.27 + su * .12, 'YXZ'); Q.setFromEuler(E); M4.compose(V.set(k.s * (k.e - 1), 2.5, z), Q, BIR); KURT.setMatrixAt(KURT.count++, M4.premultiply(ic.matrixWorld)); } }
      for (const b of bayraklar) { if (b.userData.a < 1) { b.userData.a = Math.min(1, b.userData.a + dt * .7); const e = b.userData.a; b.position.y = b.userData.y - (1 - e) * 5; b.scale.setScalar(.25 + .75 * e); } b.rotation.y = rz - Math.PI / 2; if (cn) { b.userData.bez.savrul(D, b.position.y, b.position.z, .5); b.userData.bez.adim(dt, t, [4 + 6 * RZ, 0, (3.4 * Math.sin(t * 4.1) + 2 * Math.sin(t * 7.7)) * Math.sqrt(RZ)], 5, 2.6, cekim, .1); } else { b.userData.bez.sifirla(); const p = b.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(x * 1.5 - t * 7) * x * .09); } p.needsUpdate = true; b.userData.bez.duz = 0; } }
    },
    get kurek() { return kf; },
    get bezler() { return donen.filter(d => d.bez).map(d => [d.s, d.bez]).concat(bayraklar.map(b => [b, b.userData.bez])); },
    at() { kok.traverse(o => { if (o.geometry && o.geometry !== KUREKG) o.geometry.dispose(); }); yelM.dispose(); } };
}
const aciK = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
