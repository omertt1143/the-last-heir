/* DENİZ HARİTASI KURALLARI. Ekrana dokunmaz. Yer birimi ana oyunun 320×190'lık dünyası, 1 saniye = 1 gün.
   Yön h: sağa 0, aşağı +90° (harita ekseni). Zaman yalnız sen yol alırken ya da beklerken akar. */
import { TIP, cl, aci } from './kural.js';
import { MED, SEHIR } from './liman.js';
import { HX0, HY0, GX, GY, YERI, SU64 } from './harita_veri.js';
const R = Math.random, sec = L => L[Math.floor(R() * L.length)], ara = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

/* ---------- AYARLAR ---------- */
export const AY = { hiz: .36, aiHiz: .88, kurek: 1.4, gorus: 19, aiGorus: 6.5, /* büyük haritada daha yakın görür, deniz boş durmasın diye tüccar ve bey filosu çoktur: baskın sıklığı eskisi gibidir (sefer başına ~0,3) */ temas: 1.5, siginak: 4.5, sulari: 19, kapali: 40, bolge: 26 };
export const KAC = { kor: 10, bey: { osm: 4, ven: 3, ita: 3, fra: 3, alm: 3 }, yuk: 14 };
/* savaşta olan krallıklar: beyleri birbirini görünce saldırır, limanları birbirine kapalıdır */
const SAVAS = [['osm', 'alm'], ['fra', 'alm']];
/* ana oyundan gelen hâl: oyuncunun savaşta olduğu krallıklar ve kendi şehirleri */
export const HARIC = { ev: null, savas: () => false, benim: () => false };
export const savasta = (a, b) => HARIC.ev && (a === HARIC.ev && HARIC.savas(b) || b === HARIC.ev && HARIC.savas(a)) || SAVAS.some(([p, q]) => p === a && q === b || p === b && q === a);
const GUC = { kalyata: 1, kadirga: 1.6, kalyon: 2.6, barca: .3 };
/* limanı bu haritada olmayanların gezdiği yerler */
const SAHA = { alm: [[62, 134], [40, 128], [88, 150], [28, 122], [104, 136]], kor: [[128, 142], [140, 146], [96, 142], [70, 150], [60, 128], [118, 158], [160, 160], [84, 118], [180, 112], [205, 112], [34, 130], [150, 168], [100, 166], [186, 164], [20, 134]] };

/* ---------- deniz ızgarası ---------- */
const SU = (() => { const b = atob(SU64), m = new Uint8Array(GX * GY); for (let i = 0; i < m.length; i++) m[i] = b.charCodeAt(i >> 3) >> 7 - (i & 7) & 1; return m; })();
const KD = new Uint8Array(GX * GY); /* kıyıya uzaklık, en çok 5 hücre */
{ KD.set(SU.map(v => v ? 5 : 0)); for (let t = 0; t < 2; t++) for (let n = 0; n < KD.length; n++) { const i = t ? KD.length - 1 - n : n, x = i % GX, y = i / GX | 0; if (!KD[i]) continue; let m = KD[i]; for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) { const a = x + p, b = y + q; if (a >= 0 && b >= 0 && a < GX && b < GY) m = Math.min(m, KD[b * GX + a] + 1); } KD[i] = m; } }
const hucre = (x, y) => cl((y - HY0) * 2 | 0, 0, GY - 1) * GX + cl((x - HX0) * 2 | 0, 0, GX - 1), orta = i => ({ x: HX0 + (i % GX + .5) / 2, y: HY0 + ((i / GX | 0) + .5) / 2 });
export const denizMi = (x, y) => x > HX0 && y > HY0 && x < HX0 + GX / 2 && y < HY0 + GY / 2 && !!SU[hucre(x, y)];
export function denizeCek(x, y, r = 14) { if (denizMi(x, y)) return { x, y }; const c = hucre(x, y), cx = c % GX, cy = c / GX | 0; let e = null, m = 1e9; for (let q = -r; q <= r; q++) for (let p = -r; p <= r; p++) { const a = cx + p, b = cy + q; if (a < 0 || b < 0 || a >= GX || b >= GY || !SU[b * GX + a]) continue; const d = p * p + q * q; if (d < m) { m = d; e = b * GX + a; } } return e == null ? null : orta(e); }
const acik = (a, b, kiyi = 0) => { const n = Math.ceil(ara(a, b) / .22); for (let i = 1; i < n; i++) if (KD[hucre(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n)] <= kiyi) return false; return true; };
const aG = new Float32Array(GX * GY), aP = new Int32Array(GX * GY), aS = new Int32Array(GX * GY); let aNo = 0;
export function rota(a, b) {
  const p = denizeCek(a.x, a.y), q = denizeCek(b.x, b.y); if (!p || !q) return null; if (acik(p, q)) return [q];
  const s = hucre(p.x, p.y), t = hucre(q.x, q.y), tx = t % GX, ty = t / GX | 0, no = aNo += 2, F = [], I = []; const h = i => { const x = Math.abs(i % GX - tx), y = Math.abs((i / GX | 0) - ty); return x + y - .586 * Math.min(x, y); };
  const ekle = (f, i) => { let k = F.push(f) - 1; I.push(i); while (k) { const u = k - 1 >> 1; if (F[u] <= F[k]) break; [F[u], F[k]] = [F[k], F[u]]; [I[u], I[k]] = [I[k], I[u]]; k = u; } };
  const al = () => { const r = I[0], f = F.pop(), i = I.pop(); if (F.length) { F[0] = f; I[0] = i; let k = 0; for (; ;) { let m = k; for (const c of [2 * k + 1, 2 * k + 2]) if (c < F.length && F[c] < F[m]) m = c; if (m === k) break; [F[m], F[k]] = [F[k], F[m]]; [I[m], I[k]] = [I[k], I[m]]; k = m; } } return r; };
  aG[s] = 0; aS[s] = no; aP[s] = -1; ekle(h(s), s); let bul = false;
  while (F.length) { const i = al(); if (aS[i] === no + 1) continue; aS[i] = no + 1; if (i === t) { bul = true; break; } const x = i % GX, y = i / GX | 0; for (let d = 0; d < 9; d++) { if (d === 4) continue; const p2 = d % 3 - 1, q2 = (d / 3 | 0) - 1, a2 = x + p2, b2 = y + q2; if (a2 < 0 || b2 < 0 || a2 >= GX || b2 >= GY) continue; const j = b2 * GX + a2; if (!SU[j] || aS[j] === no + 1) continue; const g = aG[i] + (p2 && q2 ? 1.414 : 1) * (1 + (5 - KD[j]) * .22); if (aS[j] !== no || g < aG[j]) { aS[j] = no; aG[j] = g; aP[j] = i; ekle(g + h(j), j); } } }
  if (!bul) return null; const W = []; for (let c = t; c !== -1; c = aP[c]) W.push(orta(c)); W.reverse(); W[0] = p; W[W.length - 1] = q;
  const L = []; let i = 0; while (i < W.length - 1) { let j = Math.min(W.length - 1, i + 70); while (j > i + 1 && !acik(W[i], W[j], j - i > 6 ? 1 : 0)) j--; L.push(W[j]); i = j; } return L;
}

/* ---------- dünya ---------- */
export const suK = (x, y) => { let k = null, m = AY.sulari; for (const a in YERI) { const d = Math.hypot(x - YERI[a][0], y - YERI[a][1]); if (d < m) { m = d; k = a; } } return k ? { k: SEHIR[k].k, s: k, d: m } : { k: null, s: null, d: 1e9 }; };
const BOLGE = [['Marmara', 155, 126, 6], ['Ege', 137, 141, 17], ['Karadeniz', 192, 112, 34], ['Adriyatik', 76, 110, 20], ['Tiren Denizi', 60, 128, 17], ['Ligurya', 40, 110, 12], ['İyon Denizi', 100, 142, 18], ['Doğu Akdeniz', 176, 160, 30], ['Libya açıkları', 112, 168, 28]];
export const denizAd = (x, y) => { let r = 'Akdeniz', m = 1; for (const [a, p, q, u] of BOLGE) { const d = Math.hypot(x - p, y - q) / u; if (d < m) { m = d; r = a; } } return r; };
const demir = a => ({ x: YERI[a][2], y: YERI[a][3] }), LIMAN = Object.keys(YERI);

export class Deniz {
  constructor(k, sehir, ev) {
    let ok = false; this.olay = []; this.C = []; this.akis = 0;
    /* kıyı çizgisi değişti: eski kayıttaki gemi karada kaldıysa en yakın denize alınır */ const cek = q => { const d = q && denizeCek(+q.x || 0, +q.y || 0); if (d) { q.x = d.x; q.y = d.y; } }; try { if (k && k.ben) { cek(k.ben); (k.L || []).forEach(cek); } if (k && MED[k.ev] && k.ben && denizMi(k.ben.x, k.ben.y) && Array.isArray(k.L)) { Object.assign(this, { ev: k.ev, gun: +k.gun || 0, cikis: +k.cikis || 0, no: k.no | 0, ruz: +k.ruz || 0, dus: Object.assign({}, k.dus), duyum: k.duyum || null, ben: this.yeniBen(k.ben.x, k.ben.y) }); this.L = k.L.filter(f => MED[f.kul] && denizMi(f.x, f.y) && Array.isArray(f.G) && f.G.length && f.G.every(g => TIP[g.tip])).map(f => this.sar(f)); ok = true; } } catch (e) { ok = false; }
    if (!ok) this.yerles(sehir, ev);
  }
  yeniBen(x, y) { return { x, y, h: 0, yol: [], pes: 0, sehir: null, nefes: 100, asil: 0, v: 0, dokunma: 3 }; }
  /* yeni deniz: bu şehrin krallığından biri olarak başla */
  yerles(sehir, ev) { const d = demir(sehir); this.ev = ev || SEHIR[sehir].k; this.gun = this.cikis = 0; this.no = 0; this.ruz = R() * 6.28; this.dus = {}; this.duyum = null; this.C = []; this.ben = this.yeniBen(d.x, d.y); this.L = []; this.tamamla(1); }
  veri() { const y = v => Math.round(v * 100) / 100; return { ev: this.ev, gun: y(this.gun), cikis: y(this.cikis), no: this.no, ruz: y(this.ruz), dus: this.dus, duyum: this.duyum, ben: { x: y(this.ben.x), y: y(this.ben.y) }, L: this.L.map(f => ({ id: f.id, tur: f.tur, kul: f.kul, reis: f.reis, G: f.G, x: y(f.x), y: y(f.y) })) }; }
  sar(f) { return Object.assign({ h: R() * 6.28, yol: [], hal: 'gez', av: 0, sure: 0, dinlen: 0, dus: R(), yor: 0, v: 0, C: 0 }, f); }
  de(t, x) { this.olay.push(Object.assign({ t }, x)); }
  bul(id) { return this.L.find(f => f.id === id); }

  /* ---- filolar ---- */
  gemiAd(kul, n) { const L = MED[kul].g.slice().sort(() => R() - .5); return L.slice(0, n); }
  yeni(tur, kul, x, y) {
    const zor = cl(this.gun / 260, 0, 1), n = tur === 'kor' ? 1 + (R() < .5 + zor * .3 ? 1 : 0) + (R() < .22 + zor * .4 ? 1 : 0) + (R() < zor * .5 ? 1 : 0) : tur === 'bey' ? 2 + Math.floor(R() * (2 + zor * 2)) : 1; let G;
    if (tur === 'kor') G = this.gemiAd('kor', n).map((ad, i) => ({ tip: i === 0 && R() < .5 + zor * .3 ? 'kadirga' : 'kalyata', ad }));
    else if (tur === 'hazine') G = [{ tip: 'kadirga', ad: 'Kızıl Akrep' }, { tip: 'kalyata', ad: 'Zıpkın' }];
    else if (tur === 'bey') G = this.gemiAd(kul, n).map((ad, i) => ({ tip: i === 0 ? (R() < .45 ? 'kalyon' : 'kadirga') : sec(['kadirga', 'kalyata', 'kalyata']), ad }));
    else { const b = 1 + Math.floor(R() * 3), T = MED[kul].t.slice().sort(() => R() - .5); G = T.slice(0, b).map(ad => ({ tip: 'barca', ad })); if (R() < .55) G.push({ tip: R() < .6 ? 'kalyata' : 'kadirga', ad: this.gemiAd(kul, 1)[0] }); }
    const kol = this.L.map(f => f.reis), reis = tur === 'hazine' ? 'Kızıl Akrep' : tur === 'yuk' ? MED[kul].k + ' kervanı' : MED[kul].r.filter(a => !kol.includes(a))[0] || sec(MED[kul].r); const f = this.sar({ id: ++this.no, tur, kul, reis, G, x, y }); this.L.push(f); return f;
  }
  saha(kul) { const p = sec(SAHA[kul]); return denizeCek(p[0] + (R() - .5) * 12, p[1] + (R() - .5) * 12) || denizeCek(p[0], p[1]); }
  limanlar(kul) { const L = LIMAN.filter(a => SEHIR[a].k === kul); return L.length ? L : null; }
  dogum(tur, kul, ilk) { for (let i = 0; i < 24; i++) { const L = tur === 'kor' || tur === 'hazine' ? null : this.limanlar(kul), p = L ? demir(sec(L)) : this.saha(tur === 'hazine' ? 'kor' : kul); let q = p; if (ilk && L) { const r = rota(p, demir(sec(LIMAN))); if (r && r.length) { const t = R(), w = [p, ...r], j = Math.floor(t * (w.length - 1)), u = R(); q = denizeCek(w[j].x + (w[j + 1].x - w[j].x) * u, w[j].y + (w[j + 1].y - w[j].y) * u) || p; } } if (ara(q, this.ben) > (tur === 'kor' ? 24 : ilk ? 9 : 22)) return q; } return null; }
  tamamla(ilk) {
    const say = (t, k) => this.L.filter(f => f.tur === t && (!k || f.kul === k)).length, ek = (t, k) => { const p = this.dogum(t, k, ilk); if (p) this.yeni(t, k, p.x, p.y); };
    for (let i = say('kor'); i < KAC.kor; i++) ek('kor', 'kor'); for (const k in KAC.bey) for (let i = say('bey', k); i < KAC.bey[k]; i++) ek('bey', k); for (let i = say('yuk'); i < KAC.yuk; i++) ek('yuk', sec(['osm', 'ven', 'ita', 'fra']));
    if (this.gun > 14 && !say('hazine') && !ilk) { ek('hazine', 'kor'); this.duyum = null; }
  }
  hizi(f) { let v = 99, yel = 0; for (const g of f.G) { v = Math.min(v, TIP[g.tip].hiz); if (!TIP[g.tip].kurek) yel = 1; } return v * AY.hiz * AY.aiHiz * (f.tur === 'hazine' ? 1.12 : 1) * (1 - Math.min(.22, f.yor * .02)) * this.ruzPay(f.h, yel); }
  ruzPay(h, yel) { return 1 + (yel ? .2 : .08) * Math.cos(aci(h - this.ruz)); }
  guc(f) { return f.G.reduce((a, g) => a + GUC[g.tip], 0) * (f.tur === 'bey' ? 1.1 : f.kul === 'kor' ? .8 : 1); }
  /* oyuncunun gücü: gövde, tayfa ve geliştirme sayılır */
  static benGuc(L, tam) { return L.reduce((a, g) => { const s = Object.values(g.sev).reduce((x, y) => x + y, 0), m = tam(g); return a + GUC[g.tip] * (.35 + .4 * g.gov + .25 * g.mur / m.mur) * (1 + .035 * s); }, 0) || .4; }
  dusman(k) { return k === 'kor' || savasta(this.ev, k) || (this.dus[k] || 0) >= AY.kapali; }
  acik(k) { return !savasta(this.ev, k) && (this.dus[k] || 0) < AY.kapali; }
  limanAcik(a) { return HARIC.benim(a) || this.acik(SEHIR[a].k); }
  hasim(a, b) { return a.kul !== b.kul && (a.kul === 'kor' || b.kul === 'kor' || savasta(a.kul, b.kul)); }
  siginakta(p) { for (const a of LIMAN) if (Math.hypot(p.x - YERI[a][2], p.y - YERI[a][3]) < AY.siginak) return a; return null; }

  /* gecenin koyuluğu 0–1. Karadaki gibi üç oyun gününde bir gece olur (denizde 2 gün = oyunda 1 gün); geceleyin girilen savaş gece geçer */
  gece() { const f = this.gun % 6, y = (a, b) => cl((f - a) / (b - a), 0, 1); return y(4, 4.5) * (1 - y(5.7, 6)); }
  /* ---- bir adım: gun = geçen gün, F: oyuncu filosu { guc, hiz, yel, gorus } ---- */
  adim(gun, F) {
    this.F = F; const b = this.ben; this.gun += gun; this.ruz += (R() - .5) * gun * .18; b.dokunma = Math.max(0, b.dokunma - gun); for (const k in this.dus) this.dus[k] = Math.max(0, this.dus[k] - gun * .35);
    this.benYuru(gun); for (const f of this.L) if (!f.C) this.akil(f, gun); this.aralik(gun); this.carpis(gun); this.sayac = (this.sayac || 0) + gun; if (this.sayac > 6) { this.sayac = 0; this.tamamla(); }
  }
  git(g, v, gun) { let y = v * gun; while (y > 0 && g.yol.length) { const q = g.yol[0], d = ara(g, q); if (d > .02) { const a = Math.atan2(q.y - g.y, q.x - g.x); g.h += aci(a - g.h) * Math.min(1, gun * 7); } if (d <= y) { g.x = q.x; g.y = q.y; y -= d; g.yol.shift(); } else { g.x += (q.x - g.x) / d * y; g.y += (q.y - g.y) / d * y; y = 0; } } }
  benHiz() { const F = this.F, b = this.ben; return F.hiz * AY.hiz * this.ruzPay(b.h, F.yel) * (b.asil ? AY.kurek : 1); }
  benYuru(gun) {
    const b = this.ben; if (b.pes) { const f = this.bul(b.pes); if (!f || ara(f, b) > this.F.gorus * 1.25) { b.pes = 0; b.yol = []; this.de('kaybetti', { f }); } else { b.yt = (b.yt || 0) - gun; if (acik(b, f)) b.yol = [{ x: f.x, y: f.y }]; else if (b.yt <= 0 || !b.yol.length) { b.yt = 1; b.yol = rota(b, f) || []; } } }
    if (b.asil) { b.nefes -= gun * 11; if (b.nefes <= 0) { b.nefes = 0; b.asil = 0; } } else b.nefes = Math.min(100, b.nefes + gun * 5); if (!b.yol.length) b.asil = 0;
    this.git(b, b.v = this.benHiz(), gun); if (!b.yol.length && b.sehir) { const s = b.sehir; b.sehir = null; if (ara(b, demir(s)) < 1.2) this.de('liman', { s }); }
  }
  /* filolar üst üste binmesin */
  aralik(gun) { for (let i = 0; i < this.L.length; i++) for (let j = i + 1; j < this.L.length; j++) { const a = this.L[i], b = this.L[j]; if (a.C || b.C || this.hasim(a, b)) continue; const d = ara(a, b); if (d > 3 || d < .001) continue; const k = (3 - d) * gun * .5 / d, x = (a.x - b.x) * k, y = (a.y - b.y) * k; if (denizMi(a.x + x, a.y + y)) { a.x += x; a.y += y; } if (denizMi(b.x - x, b.y - y)) { b.x -= x; b.y -= y; } } }
  /* gez, kovala ya da kaç */
  akil(f, gun) {
    f.dinlen = Math.max(0, f.dinlen - gun); f.dus -= gun; const b = this.ben, g = this.guc(f);
    if (f.dus <= 0) {
      f.dus = .5 + R() * .3; let av = null, tehdit = null, md = AY.aiGorus, mt = AY.aiGorus * .8;
      for (const q of this.L) { if (q === f || q.C || !this.hasim(f, q)) continue; const d = ara(f, q); if (d > AY.aiGorus) continue; const o = this.guc(q) / g; if (f.tur !== 'yuk' && f.tur !== 'hazine' && o < 1.15 && d < md && !f.dinlen && !this.siginakta(q)) { md = d; av = q; } if ((f.tur === 'yuk' && q.tur !== 'yuk' || o > 1.5) && d < mt) { mt = d; tehdit = q; } }
      const d = ara(f, b), hs = this.dusman(f.kul), o = this.F.guc / g; if (hs && d < AY.aiGorus && !b.dokunma) { if (f.tur === 'hazine' || f.tur === 'yuk' || o > 1.6) { if (d < mt) { mt = d; tehdit = b; } } else if (!f.dinlen && !this.siginakta(b) && d < md + 2 && (this.gun > 15 || o > 1)) { md = d; av = b; } }
      if (tehdit && (!av || mt < md)) { if (f.hal !== 'kac') { f.hal = 'kac'; f.sure = 0; } f.teh = tehdit === b ? 0 : tehdit.id; this.kacYol(f, tehdit); }
      else if (av) { const id = av === b ? -1 : av.id; if (f.hal !== 'av' || f.av !== id) { f.hal = 'av'; f.av = id; f.sure = 0; if (id === -1) this.de('pesinde', { f }); } }
      else if (f.hal !== 'gez') { if (f.hal === 'av') f.dinlen = 5; f.hal = 'gez'; f.yol = []; }
    }
    if (f.hal === 'av') { f.sure += gun; f.yor = Math.min(11, f.yor + gun * .5); const q = f.av === -1 ? b : this.bul(f.av); if (!q || q.C || f.sure > 16 || f.av === -1 && b.dokunma) { f.hal = 'gez'; f.yol = []; f.dinlen = 9; } else { f.yt = (f.yt || 0) - gun; if (acik(f, q)) f.yol = [{ x: q.x, y: q.y }]; else if (f.yt <= 0) { f.yt = 1.2; f.yol = rota(f, q) || []; } if (ara(f, q) < AY.temas) { if (q === b) { f.hal = 'gez'; f.dinlen = 9; f.yol = []; this.de('karsi', { f, saldiran: 1 }); } else this.dovus(f, q); return; } } }
    else if (f.hal === 'kac') { f.sure += gun; f.yor = Math.min(11, f.yor + gun * .9); if (f.sure > 22) { f.hal = 'gez'; f.yol = []; } }
    else { f.yor = Math.max(0, f.yor - gun); if (f.bek > 0) { f.bek -= gun; f.v = 0; return; } if (!f.yol.length) { if (f.gz) { f.gz = 0; f.bek = 1 + R() * 3; return; } this.gezYol(f); } }
    if (b.pes === f.id && ara(f, b) < AY.temas && !f.C) { b.pes = 0; b.yol = []; this.de('karsi', { f, saldiran: 0 }); return; }
    this.git(f, f.v = this.hizi(f), gun);
  }
  gezYol(f) { let h; if (f.kul === 'kor') { h = R() < .6 ? this.yakinSaha(f, 'kor') : this.saha('kor'); } else if (f.tur === 'yuk') { h = demir(sec(LIMAN.filter(a => !savasta(SEHIR[a].k, f.kul)))); } else { const L = this.limanlar(f.kul); if (L) { const s = demir(sec(L)); h = R() < .5 ? denizeCek(s.x + (R() - .5) * AY.bolge, s.y + (R() - .5) * AY.bolge) || s : s; } else h = this.saha(f.kul); } f.yol = h && ara(h, f) > 1 ? rota(f, h) || [] : []; f.gz = 1; }
  yakinSaha(f, k) { const L = SAHA[k].map(p => ({ x: p[0], y: p[1] })).sort((a, b) => ara(a, f) - ara(b, f)).slice(0, 4), p = sec(L); return denizeCek(p.x + (R() - .5) * 10, p.y + (R() - .5) * 10) || denizeCek(p.x, p.y); }
  /* kaçış: tehdidin tersine açık deniz; yük gemisi yakındaki limana koşar */
  kacYol(f, q) { if (f.tur === 'yuk') { let e = null, m = 26; for (const a of LIMAN) { const p = demir(a), d = ara(p, f); if (d < m && d < ara(p, q) + 2) { m = d; e = p; } } if (e) { f.yol = rota(f, e) || []; return; } } const a0 = Math.atan2(f.y - q.y, f.x - q.x); let en = null, mp = -1e9; for (const s of [0, .5, -.5, 1, -1, 1.6, -1.6]) for (const u of [9, 5]) { const p = { x: f.x + Math.cos(a0 + s) * u, y: f.y + Math.sin(a0 + s) * u }; if (!denizMi(p.x, p.y) || !acik(f, p)) continue; const pu = ara(p, q) - Math.abs(aci(a0 + s - f.h)) * .8 + KD[hucre(p.x, p.y)] * .5; if (pu > mp) { mp = pu; en = p; } } f.yol = en ? [en] : []; }
  /* ---- iki filo birbirine girince: birkaç gün sürer, oyuncu yetişirse karışabilir ---- */
  dovus(a, b) { const c = { a, b, t: 0, s: 5 + R() * 4, x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; a.C = b.C = c; a.yol = []; b.yol = []; this.C.push(c); this.de('dovus', { c }); }
  carpis(gun) { for (const c of this.C) { c.t += gun; const b = this.ben; if (b.pes && (b.pes === c.a.id || b.pes === c.b.id) && ara(b, c) < AY.temas) { b.pes = 0; b.yol = []; this.de('karis', { c }); return; } if (c.t < c.s) continue; c.bit = 1; const p = Math.pow(this.guc(c.a), 1.6), q = Math.pow(this.guc(c.b), 1.6), a = R() < p / (p + q), k = a ? c.a : c.b, y = a ? c.b : c.a; k.C = y.C = 0; this.L.splice(this.L.indexOf(y), 1); if (k.G.length > 1 && R() < .5 && y.tur !== 'yuk') k.G.pop(); k.hal = 'gez'; k.dinlen = 8; k.yor = 0; if (b.pes === y.id) b.pes = 0; this.de('dovusBitti', { k, y, c }); } this.C = this.C.filter(c => !c.bit); }
  ayir(c) { c.a.C = c.b.C = 0; this.C = this.C.filter(q => q !== c); }

  /* ---- oyuncunun emirleri ---- */
  yelken(x, y) { const q = denizeCek(x, y, 8), b = this.ben; if (!q) return false; const r = rota(b, q); if (!r) return false; b.yol = r; b.pes = 0; b.sehir = null; return true; }
  limana(a) { const b = this.ben, d = demir(a); if (ara(b, d) < 1.2) { b.yol = []; b.pes = 0; this.de('liman', { s: a }); return true; } const r = rota(b, d); if (!r) return false; b.yol = r; b.pes = 0; b.sehir = a; return true; }
  pesine(f) { const b = this.ben; b.pes = f.id; b.sehir = null; b.yt = 0; b.yol = [{ x: f.x, y: f.y }]; }
  dur() { const b = this.ben; b.yol = []; b.pes = 0; b.sehir = null; b.asil = 0; }
  yakinLiman() { const a = this.siginakta(this.ben); return a && ara(this.ben, demir(a)) < 2.2 ? a : null; }
  kacar(f) { const F = this.F, b = this.ben; return F.hiz * AY.hiz * (b.nefes > 35 ? 1.2 : 1) > this.hizi(f) * 1.02; }
  /* kaçtın ya da vazgeçtin: öteki filo bir süre peşini bırakır */
  birak(f) { f.hal = 'gez'; f.yol = []; f.dinlen = 14; this.ben.dokunma = 4; this.ben.pes = 0; this.ben.yol = []; }
  harac(f) { return Math.round((60 + this.guc(f) * 110) / 10) * 10; }
  baris(k) { return Math.round((this.dus[k] || 0) * 18 / 10) * 10; }
  kiz(k, n) { if (k !== 'kor') this.dus[k] = Math.min(100, (this.dus[k] || 0) + n); }
  sehirde(a) { const d = demir(a), b = this.ben; b.x = d.x; b.y = d.y; b.yol = []; b.pes = 0; b.sehir = null; b.nefes = 100; b.dokunma = 3; const h = this.L.find(f => f.tur === 'hazine'); if (h) this.duyum = { x: h.x, y: h.y, gun: Math.floor(this.gun), ad: denizAd(h.x, h.y) }; }
  /* yenilince en yakın açık limana sürüklenirsin */
  kiyiyaVur() { let e = null, m = 1e9; for (const a of LIMAN) { const d = ara(demir(a), this.ben); if (this.limanAcik(a) && d < m) { m = d; e = a; } } return e || LIMAN.find(a => SEHIR[a].k === this.ev) || LIMAN.slice().sort((a, b) => ara(demir(a), this.ben) - ara(demir(b), this.ben))[0]; }
  /* savaş sonucu: S.gemi içinde hid taşıyanlar bu filonundur */
  sonuc(f, S, c) {
    const s = S.bitti.s, R2 = { odul: 0, not: '' }, kalan = S.gemi.filter(g => g.taraf === 'd' && g.hid != null && (g.hal === 'yuzer' || g.hal === 'kacti' && !g.birak)).map(g => f.G[g.hid]).filter(Boolean), kazandi = s === 'zafer'; if (c) this.ayir(c);
    if (kazandi && f.tur !== 'yuk' || !kalan.length) { const i = this.L.indexOf(f); if (i >= 0) this.L.splice(i, 1); if (f.kul === 'kor') { const y = suK(this.ben.x, this.ben.y).k; if (y && this.acik(y) && S.kazanc.batan + S.kazanc.zapt + S.kazanc.esir + S.kazanc.akce > 0) { R2.odul = 90 * f.G.length + (f.tur === 'hazine' ? 300 : 0); R2.kim = y; } for (const k in this.dus) this.dus[k] = Math.max(0, this.dus[k] - 6 * f.G.length); if (f.tur === 'hazine') this.duyum = null; } }
    else { f.G = kalan; this.birak(f); } if (c && kazandi) { const d = c.a === f ? c.b : c.a; if (d.kul !== 'kor') { this.dus[d.kul] = Math.max(0, (this.dus[d.kul] || 0) - 25); R2.dost = d.kul; } }
    this.ben.dokunma = 5; this.ben.yol = []; this.ben.pes = 0; return R2;
  }
}
