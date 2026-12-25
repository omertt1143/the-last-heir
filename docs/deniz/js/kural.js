/* DENİZ SAVAŞI KURALLARI. Ekrana dokunmaz: bütün emirler Savas'ın işlevlerinden geçer, sonuçlar `olay` listesinden okunur.
   Ölçü: 1 birim = 1 metre. Yön h: ileri = (sin h, cos h). Gemi içi eksen: +z baş, +x iskele, -x sancak. */
/* para ölçeği: ana oyunun ekonomisine göre ayarlanır */
export const OLCEK = { pay: 1, masraf: 1 };
export const cl = (x, a, b) => x < a ? a : x > b ? b : x;
export const aci = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
const R = Math.random, G = 20;

/* ---------- AYARLAR: dengeyi buradan değiştir ---------- */
export const TIP = {
  kalyata: { ad: 'Kalyata', L: 32, B: 6.6, gov: 175, yel: 70, mur: 85, hiz: 17, don: .8, kurek: 1, mahmuz: .7, yan: { n: 4, h: 6.4, s: 8.5, m: 165 },
    not: 'En hızlısı ve en çeviği. İki yanında dörder top var.' },
  kadirga: { ad: 'Kadırga', L: 46, B: 8.4, gov: 225, yel: 90, mur: 140, hiz: 14.5, don: .64, kurek: 1, mahmuz: 1, yan: { n: 6, h: 6.6, s: 10, m: 180 },
    not: 'Kürekli, rüzgâra bakmaz. İki yanında altışar top var, burnundaki mahmuz gövde deler.' },
  kalyon: { ad: 'Kalyon', L: 42, B: 12.5, gov: 330, yel: 130, mur: 170, hiz: 13, don: .4, kurek: 0, mahmuz: .3, yan: { n: 8, h: 6.6, s: 12, m: 195 },
    not: 'Ağır ve dayanıklı. İki yanında sekizer top var, rüzgâra karşı yavaşlar.' },
  barca: { ad: 'Barça', L: 33, B: 11, gov: 180, yel: 90, mur: 42, hiz: 9.6, don: .3, kurek: 0, mahmuz: .1, yan: { n: 2, h: 5, s: 14, m: 130 },
    not: 'Yük gemisi.' }
};
export const MUHIMMAT = {
  gulle: { ad: 'Gülle', gov: 1, yel: .15, mur: .28, men: 1, not: 'Gövdeyi deler' },
  zincir: { ad: 'Zincir', gov: .15, yel: 1.7, mur: .12, men: .8, not: 'Yelken ve direk biçer' },
  sacma: { ad: 'Saçma', gov: .06, yel: .12, mur: 1.5, men: .55, not: 'Güverteyi temizler' }
};
/* AÇI: gülle geminin boyuna geçerse çok, eğik gelirse az zarar verir. a: güllenin gidiş yönü */
export const aciPay = (a, h) => { const c = Math.cos(a - h); return c > .8 ? { k: 'kic', ad: 'kıçtan', c: 1.8 } : c < -.8 ? { k: 'bas', ad: 'baştan', c: 1.35 } : Math.abs(c) > .5 ? { k: 'cap', ad: 'çapraz', c: .7 } : { k: 'yan', ad: 'bordadan', c: 1 }; };
export const BAYRAK = { krallik: ['Krallık sancağı', 'adamların şevklenir, devriye yardıma gelir'], korsan: ['Korsan bayrağı', 'korkun artar, devriye erken gelir'], sahte: ['Sahte bayrak', 'yabancı seni kendinden sanır'], flama: ['Sade flama', 'kim olduğunu belli etmez'] };
export const FILO = { saldir: ['Saldır', 'hedefine yüklenirler'], izle: ['Beni izle', 'arkanda dizilirler'], kusat: ['Kuşat', 'hedefi çevrelerler'], geri: ['Geri dur', 'uzaklaşıp onarırlar'] };
const YAY = { bas: .4, yan: .58 };              /* topların sağa sola görebildiği açı */
export const KANCA = 17, TESLIM_UZAK = 130;     /* kanca atma ve seslenme uzaklığı */
export const yariEn = (T, z) => { const t = cl(z / T.L + .5, 0, 1), a = Math.pow(cl(1 - Math.pow(Math.max(0, (t - .55) / .45), 2.2), 0, 1), .8), k = cl(t / .35, 0, 1); return T.B / 2 * a * (.66 + .34 * k * k * (3 - 2 * k)); };
export const guverte = (tip, z) => {
  const T = TIP[tip], t = z / T.L + .5, g = (a, b) => { const k = cl((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  if (tip === 'kalyon') return 3.7 + 3 * (1 - g(.24, .29)) + 1.8 * g(.77, .81);
  if (tip === 'barca') return 3.3 + 2.4 * (1 - g(.2, .25)) + 1.4 * g(.82, .86);
  return tip === 'kadirga' ? 2.3 : 1.9;
};

export class Savas {
  constructor(o) {
    this.o = o; this.t = 0; this.olay = []; this.gemi = []; this.top = []; this.ada = o.ada || []; this.sinir = o.sinir || 620;
    this.ruzgar = o.ruzgar ?? .7; this.yet = Object.assign({ den: 0, levent: 0, reis: 0, avci: 0, ruz: 0 }, o.yet); this.bitti = null; this.r = null; this.kart = null;
    this.kazanc = { akce: 0, mal: {}, esir: 0, katilan: 0, zapt: 0, batan: 0, kacan: 0, korku: 0, nam: 0 }; this.su = o.su || null; this.ev = o.ev || 'osm'; this.bayrak = o.sahte && this.su && this.su !== this.ev ? 'sahte' : this.su === this.ev ? 'krallik' : 'flama'; this.sahte = this.bayrak === 'sahte'; this.sancakT = 0; this.no = 0; this.emir = 'saldir';
    for (const g of o.gemi) this.ekle(g); this.ben = this.gemi[0]; this.filo0 = this.gemi.filter(g => g.taraf === 'b'); this.mur0 = this.filo0.reduce((a, g) => a + g.mur, 0);
  }
  ekle(o) {
    const T = TIP[o.tip], g = Object.assign({ id: ++this.no, T, taraf: 'd', kul: 'kor', x: 0, z: 0, h: 0, v: 0, w: 0, gov: T.gov, yel: T.yel, mur: T.mur, kal: 1, muh: 'gulle', kade: 2, nefes: 100, asil: 0, yol: [], hal: 'yuzer', sarj: { bas: 0, isk: 0, san: 0 }, kuy: [], hedef: null, akil: 'savas', kanca: 0, tep: 0, sup: 0, yatis: 0, batT: 0, ad: T.ad, reis: 'Reis', yuk: null, carp: 0, yon: R() < .5 ? 1 : -1 }, o);
    g.govM = o.govM || g.gov; g.yelM = o.yelM || g.yel; g.murM = o.murM || g.mur; g.v = g.v || T.hiz * .4; if (g.kul === 'kor' && g.taraf === 'd') { g.cevval = 1; if (g.akil !== 'kacak') g.hizC = 1.08; if (T.kurek && g.akil !== 'kacak') g.rampaci = 1; } this.gemi.push(g); return g;
  }
  de(t, x) { this.olay.push(Object.assign({ t }, x)); }
  filo() { return this.gemi.filter(g => g.taraf === 'b' && g.hal === 'yuzer' && !g.misafir); }
  kalanAdam() { return this.filo0.reduce((a, g) => a + (g.taraf === 'b' && g.hal === 'yuzer' ? g.mur : 0), 0); }
  /* başka gemine geç: sancak oraya taşınır */
  gec(q) { if (this.r || !q || q === this.ben || q.hal !== 'yuzer' || q.taraf !== 'b') return false; const e = this.ben; q.hedef = e.hedef && e.hedef.hal === 'yuzer' ? e.hedef : null; this.ben = q; q.yol = []; q.duz = q.h; q.pes = null; q.asil = 0; q.kade = 2; e.yol = []; e.asil = 0; this.de('gectin', { g: q }); return true; }
  sonraki() { const L = this.filo(), i = L.indexOf(this.ben); return L.length > 1 ? L[(i + 1) % L.length] : null; }
  dusmanlar(g) { return this.gemi.filter(q => q.taraf !== g.taraf && q.hal === 'yuzer'); }
  carpan(g) { return g.taraf === 'b' ? 1 + (this.yet.levent ? .15 : 0) + (this.bayrak === 'krallik' ? .06 : 0) : 1; }

  /* ---------- hız ---------- */
  ruzgarPay(g) {
    const a = Math.abs(aci(g.h - this.ruzgar)); let f = a < 1.9 ? 1 : 1 - (a - 1.9) / (Math.PI - 1.9) * .68;
    if (g === this.ben && this.yet.ruz) f = 1 - (1 - f) * .5; return f;
  }
  hizHedef(g) {
    if (g.hal !== 'yuzer') return 0; const T = g.T, k = [0, .5, 1][g.kade], y = .3 + .7 * g.yel / g.yelM; let f = this.ruzgarPay(g) * y;
    if (T.kurek) f = Math.max(f, .72 * (.5 + .5 * g.mur / g.murM)) * (g.asil ? 1.6 : 1); let v = T.hiz * k * f;
    if (g.taraf === 'b') v *= 1 + .015 * Math.floor(this.yet.den / 25); if (g.agir) v *= .92; if (g.hizC) v *= g.hizC; return v * (.8 + .2 * g.gov / g.govM);
  }

  /* ---------- top ---------- */
  yonler(g) { return g.T.bas ? ['bas', 'isk', 'san'] : ['isk', 'san']; }
  top_(g, y) { return y === 'bas' ? g.T.bas : g.T.yan; }
  menzil(g, y) { return this.top_(g, y).m * MUHIMMAT[g.muh].men * (g.taraf === 'b' ? 1 + this.yet.den / 3000 : 1); }
  merkez(y) { return y === 'bas' ? 0 : y === 'isk' ? Math.PI / 2 : -Math.PI / 2; }
  gorur(g, q, y) {
    const d = Math.hypot(q.x - g.x, q.z - g.z), a = Math.abs(aci(Math.atan2(q.x - g.x, q.z - g.z) - g.h - this.merkez(y)));
    return d < this.menzil(g, y) + q.T.B && a < (y === 'bas' ? YAY.bas : YAY.yan) + Math.atan2(q.T.L * .3, d);
  }
  hedefBul(g, y) {
    if (g.hedef && g.hedef.hal === 'yuzer' && g.hedef.taraf !== g.taraf && this.gorur(g, g.hedef, y)) return g.hedef; let e = null, m = 1e9;
    for (const q of this.dusmanlar(g)) { if (!this.gorur(g, q, y)) continue; const d = Math.hypot(q.x - g.x, q.z - g.z); if (d < m) { m = d; e = q; } } return e;
  }
  ates(g, y) {
    if (this.r && (g === this.r.a || g === this.r.b)) return false; if (g.sarj[y] > 0 || g.hal !== 'yuzer') return false; const q = this.hedefBul(g, y); if (!q) return false;
    const Tp = this.top_(g, y), n = Math.max(1, Math.round(Tp.n * (.45 + .55 * g.mur / g.murM))); g.sarj[y] = (g.sarjM ||= {})[y] = Tp.s * (1.35 - .35 * g.mur / g.murM) / (g.taraf === 'b' ? 1 + this.yet.den / 1500 : 1);
    for (let i = 0; i < n; i++) g.kuy.push({ t: i * .085 + R() * .03, i, n, y, q, h: Tp.h * this.carpan(g) * (g.zor || 1) });
    if (g === this.ben && this.sahte) this.bayrakIndir('Ateş açtın, sahte bayrak indi.'); this.de('salvo', { g, y }); return true;
  }
  atisYap(g, k) {
    const q = k.q, M = MUHIMMAT[g.muh], s = Math.sin(g.h), c = Math.cos(g.h), f = k.n > 1 ? k.i / (k.n - 1) - .5 : 0; let lx, lz, ly;
    if (k.y === 'bas') { lx = f * g.T.B * .55; lz = g.T.L * .42; ly = 3.4; } else { lx = (k.y === 'isk' ? 1 : -1) * g.T.B * .5; lz = f * g.T.L * .55 - 1; ly = g.T.kurek ? 3.7 : 2.7; }
    const x = g.x + lz * s + lx * c, z = g.z + lz * c - lx * s, d0 = Math.hypot(q.x - x, q.z - z), V = 92, t = Math.max(.25, d0 / V);
    const dag = d0 * .034 * (1 + Math.min(1, Math.abs(g.w) * 2.2)) / (g.taraf === 'b' ? 1 + this.yet.den / 900 : .9), nor = () => (R() + R() + R() - 1.5) * 1.15;
    const boy = f * q.T.L * .5, hx = q.x + Math.sin(q.h) * (q.v * t + boy * (R() * .5 + .4)) + nor() * dag, hz = q.z + Math.cos(q.h) * (q.v * t + boy * (R() * .5 + .4)) + nor() * dag, hy = (g.muh === 'zincir' ? 9 : 2) + nor() * dag * .18;
    this.top.push({ x, y: ly, z, vx: (hx - x) / t, vz: (hz - z) / t, vy: (hy - ly) / t + G * t / 2, m: g.muh, g, h: k.h, o: 0 }); this.de('ates', { x, y: ly, z, vx: (hx - x) / d0, vz: (hz - z) / d0, g });
  }
  toplar(dt) {
    for (const b of this.top) {
      b.o += dt; b.vy -= G * dt; const x0 = b.x, z0 = b.z; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
      for (const q of this.gemi) {
        if (q === b.g || q.hal === 'batti' || q.hal === 'kacti') continue; const dost = q.taraf === b.g.taraf; if (dost && b.o < .35) continue; let vur = false, lx, lz;
        for (const f of [.5, 1]) { const px = x0 + (b.x - x0) * f - q.x, pz = z0 + (b.z - z0) * f - q.z, s = Math.sin(q.h), c = Math.cos(q.h); lz = px * s + pz * c; lx = px * c - pz * s; if (Math.abs(lz) < q.T.L * .5 && Math.abs(lx) < yariEn(q.T, lz) + .7 && b.y > -.6 && b.y < (b.m === 'zincir' ? 17 : guverte(q.tip, lz) + 1.9)) { vur = true; break; } }
        if (!vur) continue; b.sil = 1; if (dost || q.hal !== 'yuzer') { this.de('isabet', { x: b.x, y: b.y, z: b.z, q, m: b.m, dost: 1 }); break; }
        const M = MUHIMMAT[b.m], A = aciPay(Math.atan2(b.vx, b.vz), q.h); this.hasar(q, b.h * M.gov * A.c, b.h * M.yel, b.h * M.mur * .62 * (A.c > 1 ? A.c : 1), b.g); this.de('isabet', { x: b.x, y: Math.max(1, b.y), z: b.z, q, m: b.m, g: b.g, a: A }); break;
      }
      if (!b.sil && b.y < -.4) { b.sil = 1; let kara = false; for (const a of this.ada) if (Math.hypot(b.x - a.x, b.z - a.z) < a.r * .85) kara = true; this.de(kara ? 'toz' : 'sicrama', { x: b.x, z: b.z }); }
    }
    if (this.top.some(b => b.sil)) this.top = this.top.filter(b => !b.sil);
  }
  hasar(q, gv, yl, mr, kim) {
    q.gov -= gv; q.yel = Math.max(0, q.yel - yl); q.mur = Math.max(4, q.mur - mr); q.sonV = this.t; if (kim === this.ben) q.supheli = 1;
    if (q.yuk && q.hal === 'yuzer' && q.taraf === 'd' && q.gov < q.govM * .3 && !(this.r && this.r.b === q)) { q.gov = Math.max(q.gov, q.govM * .12); this.teslim(q, 0); return; } /* yüklü gemi batmadan sancak indirir */
    if (q.gov <= 0 && q.hal === 'yuzer') this.batir(q, kim);
  }
  batir(q, kim) {
    q.gov = 0; q.hal = 'batiyor'; q.batT = 0; q.yol = []; this.de('batiyor', { g: q });
    if (this.r && (this.r.a === q || this.r.b === q)) this.rampaBoz();
    if (q.taraf === 'd') { this.kazanc.batan++; this.kazanc.nam += 4; if (!q.yuk) this.kazanc.akce += Math.round(q.T.gov * 1.6 * OLCEK.pay); /* enkazdan toplanan */ if (q.yuk) this.de('yazi', { m: `${q.ad} yüküyle birlikte dibe gidiyor. Yük yağmalanamadan battı.` }); }
  }

  /* ---------- korsanlık ---------- */
  /* krallık sancağı yalnız o krallığın sularında; sahte bayrak yalnız yabancı sularda ve tanınmadan önce */
  bayrakOlur(k) { if (k === 'krallik') return this.su === this.ev ? '' : this.su ? 'yabancı sularda açılmaz' : 'açık denizde açılmaz'; if (k === 'sahte') return !this.su ? 'açık denizde kimse aldanmaz' : this.su === this.ev ? 'kendi suların, gerek yok' : this.tanindi ? 'seni tanıdılar' : ''; return ''; }
  bayrakCek(k) { if (k === this.bayrak || this.bayrakOlur(k)) return false; const e = this.sahte; this.bayrak = k; this.sahte = k === 'sahte'; if (e && !this.sahte) { this.tanindi = 1; for (const g of this.gemi) if (g.taraf === 'd') g.supheli = 1; } if (k === 'korsan' && !this.krs) { this.krs = 1; this.kazanc.korku += 3; } this.de('bayrak', { m: { krallik: 'Sancağını çektin, güverteden nida yükseldi.', korsan: 'Kara bayrak direkte. Ufukta korku var.', sahte: 'Sahte bayrak çekildi. Ateş etme, sokul.', flama: 'Sancak indi, sade flama çekildi.' }[k] }); return true; }
  bayrakIndir(m) { if (!this.sahte) return; this.sahte = false; this.bayrak = 'flama'; this.tanindi = 1; for (const g of this.gemi) if (g.taraf === 'd') g.supheli = 1; this.de('bayrak', { m }); }
  cesaret(q) { let c = 34 * q.gov / q.govM + 30 * q.mur / q.murM + 12 * q.yel / q.yelM + 8; if (this.gemi.some(g => g !== q && g.taraf === q.taraf && g.akil !== 'yuk' && g.hal === 'yuzer' && Math.hypot(g.x - q.x, g.z - q.z) < 260)) c += 20; if (q.akil !== 'yuk') c += 24; return Math.round(c); }
  korkutma(q) { const o = this.ben.mur / Math.max(1, q.mur), d = Math.hypot(this.ben.x - q.x, this.ben.z - q.z); return Math.round(34 + this.yet.den / 12 + cl((o - 1) * 9, 0, 24) + (d < 60 ? 8 : 0) + (this.bayrak === 'korsan' ? 14 : 0)); }
  seslenebilir(q) { return !!q && q.hal === 'yuzer' && q.taraf === 'd' && Math.hypot(this.ben.x - q.x, this.ben.z - q.z) < TESLIM_UZAK; }
  teslimCagir(q) {
    if (!this.seslenebilir(q)) return; const c = this.cesaret(q), k = this.korkutma(q); this.bayrakIndir('Sahte bayrak indi, kendini tanıttın.'); q.supheli = 1;
    if (c <= k) { this.teslim(q, 0); this.de('yazi', { m: `${q.ad} sancağını indirdi. Yanına yanaş.` }); } else this.de('yazi', { m: `Direniyorlar: cesaretleri ${c}, senin korkun ${k}. Gövdesini ya da adamını azalt.` });
  }
  teslim(q, rampa) { q.hal = 'teslim'; q.yol = []; q.rampayla = rampa; this.de('teslim', { g: q }); }
  secenek(q) {
    const pay = this.yet.avci && q.kul === 'kor' ? 1.25 : 1, y = Math.round((q.yuk ? q.yuk.deger : 90 + q.murM * 1.4) * pay * OLCEK.pay), g = Math.round(q.T.gov * 1.9 * OLCEK.pay * (.35 + .65 * q.gov / q.govM));
    return { y, g, kisi: 18, olur: this.ben.mur > 40 };
  }
  karar(q, k) {
    const S = this.secenek(q), K = this.kazanc; K.akce += S.y; if (q.yuk) for (const m in q.yuk.mal) K.mal[m] = (K.mal[m] || 0) + q.yuk.mal[m]; const kalan = Math.round(q.mur);
    if (q.kul === 'kor' && this.yet.reis) { const n = Math.round(q.murM * .15); K.katilan += n; this.ben.mur += n; this.de('yazi', { m: `${n} korsan senin sancağına geçti.` }); }
    if (k === 'zapt') { this.ben.mur -= S.kisi; q.taraf = 'b'; q.hal = 'yuzer'; q.akil = q.akil === 'yuk' ? 'izle' : 'savas'; q.kul0 = q.kul; q.kul = this.ben.kul; q.mur = Math.min(q.murM, S.kisi + 12); q.gov = Math.max(q.gov, q.govM * .3); q.hedef = null; q.zapt = S.g; K.zapt++; K.esir += Math.round(kalan * .6); K.nam += 8; this.de('zapt', { g: q }); }
    else if (k === 'birak') { q.hal = 'kacti'; q.birak = 1; q.kade = 2; K.nam += 5; K.korku -= 2; this.de('birak', { g: q }); }
    else { q.gov = 0; q.hal = 'batiyor'; q.batT = 0; K.batan++; K.korku += 6; K.esir += kalan; this.de('batiyor', { g: q }); }
    if (q.yuk) this.ben.agir = 1; q.yuk = null; this.kart = null; this.de('para'); if (q.akil === 'kacak') this.hazine = 1; if (this.hazine && q.akil0 !== 1) { q.akil0 = 1; if (q.akil === 'kacak') { q.akil = 'savas'; this.son('zafer', 'Hazine senin. Kalan korsanlar dağıldı.'); } }
  }

  /* ---------- rampa ---------- */
  rampaOlur(a, q) { return !this.r && q && q.hal === 'yuzer' && a.hal === 'yuzer' && this.ara(a, q) < KANCA && Math.abs(aci(a.h - q.h)) !== null; }
  ara(a, q) { let m = 1e9; for (const f of [-.36, 0, .36]) for (const e of [-.36, 0, .36]) { const d = Math.hypot(a.x + Math.sin(a.h) * a.T.L * f - q.x - Math.sin(q.h) * q.T.L * e, a.z + Math.cos(a.h) * a.T.L * f - q.z - Math.cos(q.h) * q.T.L * e) - (a.T.B + q.T.B) / 2; if (d < m) m = d; } return m; }
  rampa(kim, q) { if (!this.rampaOlur(kim, q)) return false; if (kim === this.ben) this.bayrakIndir('Kancalar atıldı, sahte bayrak indi.'); const a = this.ben, b = kim === a ? q : kim; this.r = new Rampa(this, a, b, kim === a); a.yol = []; a.asil = b.asil = 0; this.de('rampa', { a, b, biz: kim === a }); return true; }
  rampaBoz() { const r = this.r; if (!r) return; this.r = null; r.isle(); for (const g of [r.a, r.b]) { g.kanca = 0; g.sup = this.t + 11; } const s = Math.sign(r.yan); r.a.itX = -Math.cos(r.a.h) * s * 7; r.a.itZ = Math.sin(r.a.h) * s * 7; r.b.itX = -r.a.itX; r.b.itZ = -r.a.itZ; this.de('rampaBitti', { r }); }

  /* ---------- düşman aklı ---------- */
  adaKac(g, h) {
    for (const a of this.ada) { const dx = a.x - g.x, dz = a.z - g.z, d = Math.hypot(dx, dz), pay = a.r + g.T.L * .9 + 14; if (d > pay + 90) continue; const b = Math.atan2(dx, dz), f = aci(h - b), dar = Math.asin(cl(pay / Math.max(d, pay), 0, 1)); if (Math.abs(f) < dar) h = b + (f >= 0 ? 1 : -1) * (dar + .08); } return h;
  }
  akil(g, dt) {
    g.tep -= dt; if (g.akil === 'yuk') return this.yukAkil(g); if (g.akil === 'izle') { const b = this.ben, d = Math.hypot(b.x - g.x, b.z - g.z); g.kade = d > 70 ? 2 : d > 45 ? 1 : 0; return Math.atan2(b.x - g.x, b.z - g.z); }
    const D = this.dusmanlar(g).filter(q => !(this.r && (q === this.r.a || q === this.r.b)));
    if (g.akil === 'kacak') return this.kacakAkil(g); const dost = g.taraf === 'b', E = dost && !g.misafir ? this.emir : 'saldir', sira = dost ? this.filo().filter(q => q !== this.ben).indexOf(g) : 0;
    if (dost && (this.sahte || E === 'izle' || E === 'geri')) {
      const b = this.r ? this.r.a : this.ben, yk = (sira >> 1) + 1, s = sira % 2 ? 1 : -1; if (!this.sahte) for (const k of ['isk', 'san']) if (g.sarj[k] <= 0) { const t = this.hedefBul(g, k); if (t && !(this.r && t === this.r.b)) { g.muh = 'gulle'; this.ates(g, k); } }
      let hx, hz; if (E === 'geri' && !this.sahte) { let ax = 0, az = 0, n = 0; for (const q of D) { ax += q.x; az += q.z; n++; } const k = n ? Math.atan2(b.x - ax / n, b.z - az / n) : b.h + Math.PI; hx = b.x + Math.sin(k) * 210 + Math.cos(k) * s * 45 * yk; hz = b.z + Math.cos(k) * 210 - Math.sin(k) * s * 45 * yk; if (this.t - (g.sonV || -9) > 5) { g.gov = Math.max(g.gov, Math.min(g.govM * .75, g.gov + dt * 1.6)); g.yel = Math.min(g.yelM, g.yel + dt * 1.2); } }
      else { hx = b.x - Math.sin(b.h) * 52 * yk + Math.cos(b.h) * s * 46 * yk; hz = b.z - Math.cos(b.h) * 52 * yk - Math.sin(b.h) * s * 46 * yk; }
      const u = Math.hypot(hx - g.x, hz - g.z); g.asil = u > 150 && g.nefes > 30 ? 1 : 0; g.kade = u > 34 ? 2 : 1; return u > 34 ? Math.atan2(hx - g.x, hz - g.z) : b.h;
    }
    if (!g.hedef || g.hedef.hal !== 'yuzer' || g.hedef.taraf === g.taraf || g.tep < -9) { g.tep = 0; let m = 1e9; g.hedef = null; for (const q of D) { const d = Math.hypot(q.x - g.x, q.z - g.z) * (q === this.ben ? .8 : 1) * (dost ? (q === this.ben.hedef ? .35 : 1) : 1 + .4 * this.gemi.filter(u => u !== g && u.taraf === 'd' && u.hal === 'yuzer' && u.hedef === q).length); if (d < m) { m = d; g.hedef = q; } } }
    if (this.sahte && g.taraf === 'd' && !g.supheli) { g.kade = 1; const y = this.gemi.find(q => q.akil === 'yuk' && q.hal === 'yuzer'); return y ? y.h + aci(Math.atan2(y.x + 40 - g.x, y.z - g.z) - y.h) * .6 : g.h; }
    const q = g.hedef; if (!q || D.indexOf(q) < 0) { g.kade = 1; g.asil = 0; const o = this.r ? this.r.a : this.ben; return Math.atan2(o.x - g.x, o.z - g.z) + g.yon * 1.3; }
    const dx = q.x + Math.sin(q.h) * q.v * 1.5 - g.x, dz = q.z + Math.cos(q.h) * q.v * 1.5 - g.z, d = Math.hypot(dx, dz), b = Math.atan2(dx, dz); g.kade = 2;
    if (g.taraf === 'd' && g.gov < g.govM * .28 && !g.reisG) { g.asil = g.nefes > 30 ? 1 : 0; if (!g.kacis) { g.kacis = 1; this.de('yazi', { m: `${g.ad} kaçıyor! Peşine düş, zincirle yelkenini biç.` }); } return Math.abs(Math.hypot(g.x, g.z)) < 60 ? b + Math.PI : b + Math.PI + cl(aci(Math.atan2(g.x, g.z) - b - Math.PI), -.6, .6); }
    const y = this.yonler(g), hz = g.sarj[y[0]] <= 0;
    for (const k of y) if (g.sarj[k] <= 0) { const t = this.hedefBul(g, k); if (t && !(this.r && (t === this.r.a || t === this.r.b))) { const u = Math.hypot(t.x - g.x, t.z - g.z); g.muh = u < 95 && t.mur > g.mur * .8 && g.rampaci ? 'sacma' : u > 80 && u < 150 && t.yel > t.yelM * .6 && g.kovala ? 'zincir' : 'gulle'; if (!this.gorur(g, t, k)) g.muh = 'gulle'; g.nis = (g.nis || 0) + dt; if (g.nis > .5) { g.nis = 0; this.ates(g, k); } } }
    if (g.T.kurek) {
      const iste = g.rampaci && q === this.ben && g.mur > q.mur * .75 && this.t > g.sup && !this.r && (this.t > (g.cevval ? 24 + g.id * 4 : 40) || g.gov < g.govM * .65 || q.gov < q.govM * .55);
      if (iste && this.ara(g, q) < KANCA * .8) { g.kanca += dt; g.kade = 1; if (g.kanca > 2.6) this.rampa(g, q); return b; } g.kanca = Math.max(0, g.kanca - dt);
      g.asil = (iste && d < 170 || d > 260) && g.nefes > 25 ? 1 : 0; if (iste) return b;
    }
    /* kıç avı: hedefin arkasına, yan topları onu görecek yere süzülür. Kuşatmada her gemi başka yandan gelir */
    const s0 = Math.sin(q.h), c0 = Math.cos(q.h), lx = (g.x - q.x) * c0 - (g.z - q.z) * s0; let yn = lx >= 0 ? 1 : -1, ge = -38, ya = 66; if (dost && E === 'kusat') { yn = sira % 2 ? 1 : -1; ge = sira > 1 ? 60 : -30; ya = 70; }
    const px = q.x + s0 * (ge + q.v * 1.4) + c0 * yn * ya, pz = q.z + c0 * (ge + q.v * 1.4) - s0 * yn * ya, u = Math.hypot(px - g.x, pz - g.z), hp = Math.atan2(px - g.x, pz - g.z); if (g.T.kurek) g.asil = u > 120 && g.nefes > 45 ? 1 : g.asil && g.nefes > 12 && u > 60 ? 1 : 0;
    if (d > 210) return hp; const yanda = Math.abs(Math.abs(aci(b - g.h)) - Math.PI / 2) < .7, dolu = g.sarj.isk <= 0 || g.sarj.san <= 0;
    if (dolu && d < 165) { const t = aci(g.h - b) >= 0 ? 1 : -1; return yanda ? b + t * (Math.PI / 2) : b + t * 1.45; } /* dolu topu göster */
    if (d < 48) return b + (aci(g.h - b) >= 0 ? 1 : -1) * 2; return u < 26 ? q.h : hp;
  }
  /* kaçak: ufka koşar, sıkışınca küreğe asılır, topu doluysa aniden yan verip vurur */
  kacakAkil(g) {
    const b = this.ben, d = Math.hypot(b.x - g.x, b.z - g.z), k = Math.atan2(g.x - b.x, g.z - b.z); g.kade = 2; g.asil = d < 120 && (g.nefes > 55 || g.asil && g.nefes > 3) ? 1 : 0; for (const y of ['isk', 'san']) if (g.sarj[y] <= 0) { g.muh = d > 70 ? 'zincir' : 'gulle'; if (!this.hedefBul(g, y)) g.muh = 'gulle'; this.ates(g, y); }
    if (d < 135 && this.t > (g.kivT || 12) && (g.sarj.isk <= 0 || g.sarj.san <= 0)) { g.kivT = this.t + 15; g.kivB = this.t + 2.6; g.yon = -g.yon; } if (this.t < (g.kivB || 0)) return g.rota + g.yon * 1.15; return g.rota + (d < 110 ? cl(aci(k - g.rota), -.5, .5) * .5 : 0) + Math.sin(this.t * .23) * .22;
  }
  yukAkil(g) {
    const b = this.ben, d = Math.hypot(b.x - g.x, b.z - g.z);
    if (this.sahte && !g.supheli) { g.kade = 1; g.sezgi = cl((g.sezgi || 0) + (d < 170 ? (170 - d) / 170 / (13 + this.yet.den / 22) : -.02) * .0333 * 2.2, 0, 1); if (g.sezgi >= 1) this.bayrakIndir(`${g.ad} oyunu anladı, sahte bayrak işe yaramıyor artık.`); return g.rota; }
    g.kade = 2; for (const k of ['isk', 'san']) if (g.sarj[k] <= 0 && d < 110) this.ates(g, k); const kac = Math.atan2(g.x - b.x, g.z - b.z); return d < 230 ? kac + aci(g.rota - kac) * .35 : g.rota;
  }

  /* ---------- adım ---------- */
  adim(dt) {
    if (this.bitti || this.kart) return; this.t += dt; const r = this.r;
    for (const g of this.gemi) {
      if (g.hal === 'batti') continue; if (g.hal === 'batiyor') { g.batT += dt; g.v *= 1 - dt; g.x += Math.sin(g.h) * g.v * dt; g.z += Math.cos(g.h) * g.v * dt; if (g.batT > 9) g.hal = 'batti'; continue; }
      if (g.hal === 'kacti') { if (g.gitti) continue; g.v += (g.T.hiz * .8 - g.v) * dt * .3; g.x += Math.sin(g.h) * g.v * dt; g.z += Math.cos(g.h) * g.v * dt; if (Math.hypot(g.x - this.ben.x, g.z - this.ben.z) > 520) g.gitti = 1; continue; }
      for (const y in g.sarj) if (g.sarj[y] > 0) g.sarj[y] = Math.max(0, g.sarj[y] - dt * (r && (g === r.a || g === r.b) ? .3 : 1));
      if (g.kuy.length) { for (const k of g.kuy) { k.t -= dt; if (k.t <= 0) this.atisYap(g, k); } g.kuy = g.kuy.filter(k => k.t > 0); }
      if (r && (g === r.a || g === r.b)) continue;
      if (this.t - (g.sonV || 0) > 14 && g.yel < g.yelM * .6) g.yel += dt * 1.2;
      let h = g.h;
      if (g === this.ben) h = this.benYon(g); else if (g.hal === 'yuzer') { h = this.akil(g, dt); for (const q of this.gemi) if (q !== g && q.taraf === g.taraf && q.hal !== 'batti' && !q.gitti) { const dx = q.x - g.x, dz = q.z - g.z, d = Math.hypot(dx, dz), f = aci(Math.atan2(dx, dz) - h); if (d < 78 && Math.abs(f) < 1.1) { h -= (f >= 0 ? 1 : -1) * (1.1 - Math.abs(f)) * (1.2 - d / 100); if (d < 50) g.kade = Math.min(g.kade, 1); } } }
      if (g.hal === 'yuzer') { h = this.adaKac(g, h); if (Math.hypot(g.x, g.z) > this.sinir) { if (g.taraf === 'd' && (g.akil === 'yuk' || g.akil === 'kacak' || g.gov < g.govM * .28)) { g.hal = 'kacti'; this.kazanc.kacan++; this.de('kacti', { g }); if (g.akil === 'kacak') { this.son('kacti', `${g.ad} hazineyle ufka vardı. Zincirle yelkenini daha erken biç.`); return; } continue; } if (Math.cos(h - Math.atan2(g.x, g.z)) > 0) { h = Math.atan2(-g.x, -g.z); if (g === this.ben) g.yol = []; } } }
      if (g.asil) { g.nefes -= dt * 13; if (g.nefes <= 0) { g.nefes = 0; g.asil = 0; } } else g.nefes = Math.min(100, g.nefes + dt * 5.5);
      const f = aci(h - g.h), wM = g.T.don * (.6 + .4 * cl(g.v / g.T.hiz * 1.6, 0, 1)) * (g.kade ? 1 : .7) * (g === this.ben ? 1 : g.cevval ? .92 : .74), w = cl(f * 1.8, -wM, wM); g.w += (w - g.w) * Math.min(1, dt * 3.2); g.h = aci(g.h + g.w * dt);
      const V = this.hizHedef(g) * (g.T.kurek && Math.abs(f) > .9 ? .68 : 1); g.v += (V - g.v) * Math.min(1, dt * (V > g.v ? (g.T.kurek ? .55 : .32) : .4)); g.v *= 1 - Math.abs(g.w) * .12 * dt; g.x += Math.sin(g.h) * g.v * dt; g.z += Math.cos(g.h) * g.v * dt;
      if (g.itX || g.itZ) { g.x += g.itX * dt; g.z += g.itZ * dt; g.itX *= 1 - dt * .7; g.itZ *= 1 - dt * .7; }
      for (const a of this.ada) { const d = Math.hypot(g.x - a.x, g.z - a.z), m = a.r + g.T.B; if (d < m) { g.x = a.x + (g.x - a.x) / d * m; g.z = a.z + (g.z - a.z) / d * m; if (g.v > 4) { this.hasar(g, g.v * .6, 0, 0); this.de('carpma', { x: g.x, z: g.z, g }); } g.v *= .3; } }
    }
    this.carpis(); this.toplar(dt); if (this.r) this.r.adim(dt);
    if (this.o.devriye && !this.devGeldi && this.t > this.o.devriye.t * (this.bayrak === 'korsan' ? .6 : 1)) { this.devGeldi = 1; for (const g of this.o.devriye.gemi) { const a = Math.atan2(this.ben.x, this.ben.z) + Math.PI + g.dx, s = this.sinir * .8; this.ekle(Object.assign({}, g, { x: Math.sin(a) * s, z: Math.cos(a) * s, h: aci(a + Math.PI), supheli: 1 })); } this.bayrakIndir('Devriye seni tanıdı.'); this.de('devriye'); }
    if (this.bayrak === 'krallik' && !this.yardim && this.o.yardim) { this.sancakT += dt; if (this.sancakT > 55 && this.dusmanlar(this.ben).length) { this.yardim = 1; const a = Math.atan2(this.ben.x, this.ben.z), y = this.ekle(Object.assign({}, this.o.yardim, { taraf: 'b', misafir: 1, x: this.ben.x + Math.sin(a) * 300, z: this.ben.z + Math.cos(a) * 300, h: aci(a + Math.PI) })); this.de('yardim', { g: y }); } }
    if (!this.r) for (const q of this.gemi) if (q.hal === 'teslim' && (q.rampayla || this.ara(this.ben, q) < 24)) { this.kart = q; this.ben.asil = 0; this.de('kart', { g: q }); return; }
    if (this.ben.hal !== 'yuzer' && !this.r) { const y = this.filo()[0]; if (y && this.ben.batT > 1.6) { const e = this.ben; e.hal === 'batiyor' && (this.r = null); this.gec(y); this.de('yazi', { m: `${e.ad} battı. Sandalla ${y.ad} gemisine geçtin.` }); return; } if (!y && this.ben.batT > 4) this.son('yenilgi', 'Gemin battı.'); return; }
    if (!this.r && !this.gemi.some(q => q.taraf === 'd' && (q.hal === 'yuzer' || q.hal === 'teslim' || q.hal === 'batiyor' && q.batT < 4))) this.son('zafer');
  }
  son(s, n) { if (this.bitti) return; for (const g of this.gemi) if (g.zapt && g.kid == null && g.hal === 'yuzer') this.kazanc.akce += g.zapt; if (s === 'yenilgi') this.kazanc = { akce: 0, mal: {}, esir: 0, katilan: 0, zapt: 0, batan: this.kazanc.batan, kacan: this.kazanc.kacan, korku: 0, nam: 0 }; this.bitti = { s, n }; this.de('son', { s }); }
  benYon(g) {
    { /* rotayı kovala: geçilen, yanda kalan ya da dönüş çemberinin içinde kalan nokta atlanır; gemi geri dönüp nokta aramaz */
      const Y = g.yol, uz = p => Math.hypot(p.x - g.x, p.z - g.z), don = g.v / g.T.don; let en = 0; for (let i = 1; i < Math.min(Y.length, 14); i++) if (uz(Y[i]) < uz(Y[en])) en = i; if (en && uz(Y[en]) < g.T.L * 1.2) Y.splice(0, en);
      while (Y.length) { const u = uz(Y[0]), a = Math.abs(aci(Math.atan2(Y[0].x - g.x, Y[0].z - g.z) - g.h)); if (u < Math.max(12, g.T.L * .5) || u < don * 1.7 && a > 1.25) { if (Y.length === 1) g.duz = a > 1.25 ? g.h : Math.atan2(Y[0].x - g.x, Y[0].z - g.z); Y.shift(); } else break; } } if (g.yol.length) { g.pes = null; return Math.atan2(g.yol[0].x - g.x, g.yol[0].z - g.z); }
    const q = g.pes; if (q && (q.hal === 'yuzer' || q.hal === 'teslim')) { const d = Math.hypot(q.x - g.x, q.z - g.z), b = Math.atan2(q.x + Math.sin(q.h) * q.v * 1.6 - g.x, q.z + Math.cos(q.h) * q.v * 1.6 - g.z); if (q.hal === 'teslim' || (q.akil === 'yuk' || q.akil === 'kacak' || q.kacis)) { /* kovalarken: top doluysa yan ver, vurunca yine peşine */ if (d > 135 || this.sahte) return b; const s = aci(g.h - b) >= 0 ? 1 : -1; if (g.sarj[s > 0 ? 'san' : 'isk'] <= 0) return b + s * 1.12; if (g.sarj[s > 0 ? 'isk' : 'san'] <= 0) return b - s * 1.12; return d < 40 ? q.h : b; } const s = aci(g.h - b) >= 0 ? 1 : -1; return b + s * (Math.PI / 2 - cl((d - 90) / 110, -1, 1) * 1.05); } g.pes = null; return g.duz ?? (g.duz = g.h, g.h);
  }
  carpis() {
    const L = this.gemi, F = [-.36, -.12, .12, .36];
    for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) {
      const a = L[i], b = L[j]; if (a.birak || b.birak || a.hal === 'batti' || b.hal === 'batti' || a.gitti || b.gitti || a.hal === 'batiyor' || b.hal === 'batiyor') continue; if (this.r && this.r.a === a && this.r.b === b || this.r && this.r.a === b && this.r.b === a) continue; if (Math.hypot(a.x - b.x, a.z - b.z) > (a.T.L + b.T.L) / 2) continue; let m = 0, nx = 0, nz = 0, fa = 0, fb = 0;
      for (const f of F) for (const e of F) { const dx = a.x + Math.sin(a.h) * a.T.L * f - b.x - Math.sin(b.h) * b.T.L * e, dz = a.z + Math.cos(a.h) * a.T.L * f - b.z - Math.cos(b.h) * b.T.L * e, d = Math.hypot(dx, dz) || .1, p = (a.T.B + b.T.B) * .56 - d; if (p > m) { m = p; nx = dx / d; nz = dz / d; fa = f; fb = e; } }
      if (m <= 0) continue; const kilit = g => this.r && (g === this.r.a || g === this.r.b), pa = kilit(a) ? 0 : kilit(b) ? 1 : b.T.gov / (a.T.gov + b.T.gov); a.x += nx * m * pa; a.z += nz * m * pa; b.x -= nx * m * (1 - pa); b.z -= nz * m * (1 - pa);
      const vr = -((Math.sin(a.h) * a.v - Math.sin(b.h) * b.v) * nx + (Math.cos(a.h) * a.v - Math.cos(b.h) * b.v) * nz);
      if (vr > 3 && a.taraf !== b.taraf) for (const [v, k, f, s] of [[a, b, fa, -1], [b, a, fb, 1]]) { const on = (Math.sin(v.h) * nx + Math.cos(v.h) * nz) * s; if (f > .3 && on > .6 && this.t > v.carp) { v.carp = this.t + 4; const H = Math.min(vr, 15) * 2.9 * v.T.mahmuz * this.carpan(v) * (Math.abs(v === a ? fb : fa) > .3 && Math.cos(v.h - k.h) < -.5 ? .4 : 1); if (H > 6) { this.hasar(k, H, 0, H * .12, v); this.hasar(v, H * .14, 0, 0, k); k.itX = Math.sin(v.h) * 4; k.itZ = Math.cos(v.h) * 4; this.de('mahmuz', { v, k, x: k.x + nx * s * -k.T.B * .4, z: k.z + nz * s * -k.T.B * .4 }); } v.v *= .25; } }
      a.v *= .985; b.v *= .985;
    }
  }
}

/* ================= RAMPA: güverte savaşı =================
   Eksen, senin geminin iç eksenidir. Her figür birkaç adamdır (per); gerçek sayı hep mürettebattan okunur. */
export class Rampa {
  constructor(S, a, b, biz) {
    this.S = S; this.a = a; this.b = b; this.biz = biz; this.t = 0; this.F = []; this.ok = []; this.emir = biz ? 'hucum' : 'savun'; this.demir = 'savun'; this.okT = 0; this.okB = 6; this.kes = 0; this.reisE = 0; this.sen = null; this.yon = null; this.vurB = 0; this.atB = 0; this.atT = 0; this.bak = { x: 0, z: 0 };
    const s = Math.sin(a.h), c = Math.cos(a.h), px = b.x - a.x, pz = b.z - a.z; this.yan = px * c - pz * s >= 0 ? 1 : -1; this.ters = Math.cos(b.h - a.h) < 0; this.bx = this.yan * (a.T.B / 2 + b.T.B / 2 + (a.T.kurek || b.T.kurek ? 1.6 : .9)); this.bz = 0; this.x0 = b.x; this.z0 = b.z; this.h0 = b.h;
    const L = Math.min(a.T.L, b.T.L); this.tahta = [-.27, -.18, -.09, 0, .09, .18, .27].map(f => f * L); this.per = Math.max(1, Math.max(a.mur, b.mur) / 22); this.a0 = a.mur; this.b0 = b.mur;
    this.gA = S.carpan(a) * (1 + S.yet.den / 2500) * (a.guc || 1.12); this.gB = (b.guc || 1) * (b.zor || 1); this.diz(0, a.mur); this.diz(1, b.mur); this.nA = this.say(0); this.nB = this.say(1);
  }
  diz(t, m) {
    const n = Math.max(3, Math.round(m / this.per)), g = t ? this.b : this.a, no = Math.round(n * .3), z1 = g.T.L * .33;
    for (let i = 0; i < n; i++) { const o = i < no, z = (((i * .618) % 1) - .5) * 2 * z1 * (o ? 1 : .8); this.F.push({ t, g: t, rol: o ? 'o' : 'p', x: this.eks(t) + this.icYon(t) * (o ? -.25 : .35) * g.T.B * (.5 + R() * .5), z, hp: 165, hm: 165, cd: R(), vur: 0, ph: R() * 4, hf: 0, mv: 0 }); }
    this.F.push({ t, g: t, rol: 'k', x: this.eks(t), z: this.arka(t) * g.T.L * .2, hp: 620, hm: 620, cd: 0, vur: 0, ph: 0, hf: 0, mv: 0 });
  }
  eks(g) { return g ? this.bx : 0; } icYon(t) { return t ? -this.yan : this.yan; } arka(t) { return t && this.ters ? 1 : -1; }
  say(t) { let n = 0; for (const f of this.F) if (f.t === t && !f.olu && f.rol !== 'k') n++; return n; }
  gercek(t) { return Math.max(t ? 0 : 1, Math.round(this.say(t) / (t ? this.nB : this.nA) * (t ? this.b0 : this.a0))); }
  reis(t) { return this.F.find(f => f.t === t && f.rol === 'k'); }
  yar(g, z) { return Math.max(.8, yariEn(g ? this.b.T : this.a.T, g && this.ters ? -z : z) - .75); }
  yaylim() { if (this.okB > 0) return false; this.okB = 15; this.okT = 4; this.S.de('yaylim'); return true; }
  /* oyuncunun kendi eli: önündekileri biçer, savurur */
  vurus() { const f = this.reis(0); if (this.vurB > 0 || f.olu || this.t < 1.2) return false; this.vurB = .65; f.vur = .45; f.cd = .5; let n = 0; const L = this.F.filter(q => q.t && !q.olu).map(q => [Math.hypot(q.x - f.x, q.z - f.z), q]).filter(q => q[0] < 3.7).sort((p, q) => p[0] - q[0]).slice(0, 4); for (const [d, q] of L) { this.vur(q, (q.rol === 'k' ? 34 : 44) * this.gA); this.sav(q, f, 1.5); n++; } this.S.de('vurus', { f, n }); return true; }
  atil() { const f = this.reis(0); if (this.atB > 0 || f.olu || this.t < 1.2) return false; this.atB = 3.5; this.atT = .26; if (!this.yon) { let h = null, m = 1e9; for (const q of this.F) if (q.t && !q.olu) { const d = Math.hypot(q.x - f.x, q.z - f.z); if (d < m) { m = d; h = q; } } if (h) this.bak = { x: (h.x - f.x) / (m || 1), z: (h.z - f.z) / (m || 1) }; } this.S.de('atil', { f }); return true; }
  sav(q, f, u) { const d = Math.hypot(q.x - f.x, q.z - f.z) || 1; q.x += (q.x - f.x) / d * u; q.z += (q.z - f.z) / d * u; q.cd = Math.max(q.cd, .5); }
  kancaKes() { if (!this.kes) { this.kes = 3.2; this.S.de('yazi', { m: 'Adamların halatları kesiyor…' }); } }
  isle() { this.a.mur = Math.max(6, this.gercek(0)); this.b.mur = Math.max(4, this.gercek(1)); }
  adim(dt) {
    const S = this.S, a = this.a, b = this.b; this.t += dt; const k = cl(this.t / 1.2, 0, 1), e = k * k * (3 - 2 * k), s = Math.sin(a.h), c = Math.cos(a.h), hx = a.x + this.bx * c, hz = a.z - this.bx * s; a.v *= 1 - dt; b.v = a.v; a.w *= .9; b.w = 0; b.x = this.x0 + (hx - this.x0) * e; b.z = this.z0 + (hz - this.z0) * e; b.h = aci(this.h0 + aci(a.h + (this.ters ? Math.PI : 0) - this.h0) * e);
    if (k < 1) return; this.okB = Math.max(0, this.okB - dt); this.vurB = Math.max(0, this.vurB - dt); this.atB = Math.max(0, this.atB - dt); this.okT = Math.max(0, this.okT - dt); const nA = this.say(0), nB = this.say(1); this.demir = nB * this.gB > nA * this.gA * (b.cevval ? .4 : this.biz ? (this.t > 24 ? .5 : 1.25) : .45) ? 'hucum' : 'savun';
    if (this.kes) { this.kes -= dt; if (this.kes <= 0) { S.rampaBoz(); S.de('yazi', { m: 'Halatlar kesildi, gemiler ayrıldı.' }); return; } }
    const F = this.F.filter(f => !f.olu), rk = this.reis(1), rb = this.reis(0), akin = new Set(this.reisE && !rk.olu ? F.filter(f => !f.t && f.rol !== 'o').sort((p, q) => Math.hypot(p.x - rk.x, p.z - rk.z) - Math.hypot(q.x - rk.x, q.z - rk.z)).slice(0, 7).concat(rb.olu ? [] : rb) : []);
    for (const f of F) {
      f.cd -= dt; f.vur = Math.max(0, f.vur - dt); f.hf = Math.max(0, f.hf - dt); f.mv = 0; const E = f.t ? this.demir : this.emir, g = f.t ? this.gB : this.gA; let h = null, m = 1e9;
      for (const q of F) { if (q.t === f.t) continue; let d = Math.abs(q.x - f.x) + Math.abs(q.z - f.z) * 1.5 + (q.g !== f.g ? 2 : 0); if (akin.has(f) && q === rk) d -= 60; else if (f.rol === 'k' && !f.t && q.g === 0) d += 1; else if (q.nis) d += q.nis * 1.6; if (d < m) { m = d; h = q; } } if (!h) continue; h.nis = (h.nis || 0) + 1; const d = Math.hypot(h.x - f.x, h.z - f.z), er = f.rol === 'k' ? 2.6 : 2.1;
      f.yon = h.x > f.x ? 1 : -1;
      const vurGec = () => { if (f.cd > 0) return; let y = null, mn = 2.1; for (const q of F) if (q.t !== f.t) { const u = Math.hypot(q.x - f.x, q.z - f.z); if (u < mn) { mn = u; y = q; } } if (y) { f.cd = f.rol === 'k' ? .75 : .95; f.vur = .45; this.vur(y, (f.rol === 'k' ? 28 : 9.5) * g); if (R() < .5) S.de('kilic', { f }); } };
      const karsi = z => { const yy = f.g ? -this.yan : this.yan, hg = 1 - f.g; f.x += yy * 6.6 * dt; f.z += cl(z - f.z, -1, 1) * 2.6 * dt; f.mv = 1; f.gecis = 1; if ((this.yan * (f.x - this.eks(hg))) * (hg ? 1 : -1) > -this.yar(hg, f.z) - .4) f.g = hg; };
      f.gecis = 0;
      if (f === rb && (this.yon || this.atT > 0)) { /* parmakla yürüyüş: iki güvertede serbest */
        if (this.yon) this.bak = this.yon; this.sen = null; const at = this.atT > 0, v = at ? 25 : 7.6 * Math.min(1, this.yon ? this.yon.g || 1 : 1); this.atT = Math.max(0, this.atT - dt); f.x += this.bak.x * v * dt; f.z += this.bak.z * v * dt; f.mv = 1; f.gecis = 1; if (Math.abs(this.bak.x) > .15) f.yon = this.bak.x > 0 ? 1 : -1;
        const Z = Math.min(this.a.T.L, this.b.T.L) * .42; f.z = cl(f.z, -Z, Z); let i = this.yan * f.x; i = cl(i, -this.yar(0, f.z), Math.abs(this.bx) + this.yar(1, f.z)); f.x = this.yan * i; f.g = i > Math.abs(this.bx) / 2 ? 1 : 0;
        if (at) for (const q of F) if (q.t && !q.carpT && Math.hypot(q.x - f.x, q.z - f.z) < 2.3) { q.carpT = 1; this.vur(q, 24 * g); this.sav(q, f, 2.2); } if (!at) vurGec(); if (this.atT <= 0) for (const q of F) q.carpT = 0; continue;
      }
      if (f === rb && this.sen) { /* oyuncunun gösterdiği yer */
        const p = this.sen; vurGec(); if (p.g !== f.g) karsi(p.z); else { const y = this.yar(p.g, p.z) - .4, tx = cl(p.x, this.eks(p.g) - y, this.eks(p.g) + y); if (Math.hypot(tx - f.x, p.z - f.z) > .8) this.git(f, tx, p.z, dt, 5.2); else { p.t = (p.t || 0) + dt; if (p.t > 3 && !(d < 5)) this.sen = null; } } continue;
      }
      const azaldi = f.t ? nA < this.nA * .4 : nB < this.nB * .5; /* karşısı seyrelince okçular da geçer */
      if (E === 'hucum' && !akin.has(f) && f.g === f.t && h.g !== f.t && (f.rol === 'p' || f.rol === 'o' && azaldi || f.rol === 'k' && !f.t) && !(f.t && this.emir === 'hucum')) { vurGec(); karsi(h.z); continue; }
      if (akin.has(f) && d >= er) { /* reise koşan, yolunu keseni vurup geçer */
        if (f.cd <= 0) { let y = null, mn = 2.1; for (const q of F) if (q.t && q !== h) { const u = Math.hypot(q.x - f.x, q.z - f.z); if (u < mn) { mn = u; y = q; } } if (y) { f.cd = .95; f.vur = .45; this.vur(y, (f.rol === 'k' ? 26 : 9.5) * g); if (R() < .5) S.de('kilic', { f }); } }
        if (f.g !== h.g) { const yy = this.yan; f.x += yy * 4.6 * dt; f.z += cl(h.z - f.z, -1, 1) * 2.4 * dt; f.mv = 1; if (Math.abs(f.x - this.eks(1)) < this.yar(1, f.z) + .4) f.g = 1; } else this.git(f, h.x, h.z, dt, 5); continue;
      }
      if (f.rol === 'o' && d > 2.4 && !(E === 'hucum' && azaldi && f.g !== f.t)) { if (f.cd <= 0) { f.cd = (!f.t && this.okT > 0 ? .7 : 2.7) * (.85 + R() * .3); f.vur = .45; this.ok.push({ x0: f.x, z0: f.z, g0: f.g, h, t: 0, s: .25 + d * .02, v: 9 * g }); } if (f.g === f.t) { this.git(f, this.eks(f.t) - this.icYon(f.t) * this.yar(f.g, f.z) * .5, f.z, dt, 2); } continue; }
      if (d < er) { if (f.cd <= 0) { f.cd = f.rol === 'k' ? .75 : .95; f.vur = .45; const sv = h.t ? this.demir : this.emir, H = (f.rol === 'k' ? 26 : 9.5) * g * (.8 + R() * .4) * (sv === 'savun' && h.g === h.t ? .75 : 1) * (Math.abs(h.x) > this.a.T.B / 2 - .3 && this.arada(h) ? 1.4 : 1); this.vur(h, H); if (R() < .5) S.de('kilic', { f }); } continue; }
      if (f.rol === 'k' && (f.t || !this.reisE && E !== 'hucum') && h.g !== f.g) { this.git(f, this.eks(f.t), this.arka(f.t) * (f.t ? this.b : this.a).T.L * .16, dt, 3); continue; }
      if (E === 'savun' && h.g !== f.t && !this.arada(h)) { this.git(f, this.eks(f.t) + this.icYon(f.t) * this.yar(f.t, f.z) * ((f.t ? this.emir : this.demir) === 'hucum' ? -.5 : .7), f.z * .995, dt, 4); continue; }
      if (h.g === f.g) this.git(f, h.x, h.z, dt, 7); else { let tz = 0, mn = 1e9; for (const z of this.tahta) { const u = Math.abs(z - f.z) + Math.abs(z - h.z) * .3; if (u < mn) { mn = u; tz = z; } } const yy = h.g === 1 ? this.yan : -this.yan; if (Math.abs(f.z - tz) > .7 && !this.arada(f)) this.git(f, this.eks(f.g) + yy * this.yar(f.g, f.z) * .8, tz, dt, 5.4); else { const x0 = f.x; f.x += yy * 4.6 * dt; f.z += (tz - f.z) * dt * 5; f.mv = 1; if (Math.abs(f.x - this.eks(h.g)) < this.yar(h.g, f.z) + .4) f.g = h.g; } }
    }
    for (let i = 0; i < F.length; i++) { const f = F[i]; f.nis = 0; for (let j = i + 1; j < F.length; j++) { const q = F[j]; if (Math.abs(q.z - f.z) > 2) continue; const dx = q.x - f.x, dz = q.z - f.z, d = Math.hypot(dx, dz) || .01, mn = q.t === f.t ? 1.95 : akin.has(f) || akin.has(q) || f.gecis || q.gecis ? .45 : 1.2; if (d < mn) { const p = (mn - d) / d * .3; f.x -= dx * p; f.z -= dz * p; q.x += dx * p; q.z += dz * p; } } if (!this.arada(f)) { const y = this.yar(f.g, f.z), e0 = this.eks(f.g), zM = (f.g ? this.b : this.a).T.L * .4; f.z = cl(f.z, -zM, zM); if (!f.gec) f.x = cl(f.x, e0 - y - (f.mv ? 1 : 0), e0 + y + (f.mv ? 1 : 0)); } }
    for (const o of this.ok) { o.t += dt; if (o.t >= o.s) { o.bit = 1; if (!o.h.olu) this.vur(o.h, o.v * ((o.h.t ? this.demir : this.emir) === 'savun' ? .7 : 1)); } } this.ok = this.ok.filter(o => !o.bit);
    this.isle(); const A = this.say(0), B = this.say(1); if (rk.olu && !this.rk) { this.rk = 1; S.de('yazi', { m: `${b.reis} düştü! Adamlarının dizleri çözüldü.` }); this.gB *= .72; } if (rb.olu && !this.rb) { this.rb = 1; this.S.yarali = 1; S.de('yazi', { m: 'Yaralandın! Adamların seni geriye çekti.' }); this.gA *= .85; }
    if (B <= Math.max(1, this.nB * (rk.olu ? .38 : .14))) { S.r = null; b.mur = Math.max(5, b.mur); S.de('rampaBitti', { r: this, z: 1 }); S.kazanc.nam += 6; const n = Math.round((this.a0 - a.mur) * .4); if (n > 0) { a.mur += n; S.de('yazi', { m: `Güverte senin. ${n} yaralın sarıldı, görevine döndü.` }); } S.teslim(b, 1); }
    else if (A <= Math.max(0, this.nA * .1)) { S.r = null; S.de('rampaBitti', { r: this }); const y = S.filo().find(g => g !== a); if (!y) S.son('yenilgi', 'Güverten düştü, gemin ele geçirildi.'); else { S.gec(y); a.taraf = 'd'; a.kul0 = a.kul; a.kul = b.kul; a.mur = Math.max(12, b.mur * .4); b.mur *= .6; a.akil = 'savas'; a.hedef = null; a.reis = 'Korsan'; S.de('zapt', { g: a }); S.de('yazi', { m: `${a.ad} düştü! Kalanlarla ${y.ad} gemisine kaçtın.` }); } }
  }
  arada(f) { const i = this.yan * f.x; return i > this.yar(0, f.z) + .25 && i < Math.abs(this.bx) - this.yar(1, f.z) - .25; }
  git(f, x, z, dt, v) { const dx = x - f.x, dz = z - f.z, d = Math.hypot(dx, dz); if (d < .35) return; f.x += dx / d * Math.min(d, v * dt); f.z += dz / d * Math.min(d, v * dt); f.mv = 1; }
  vur(h, H) { if (h.rol === 'k' && !h.t) H *= 1.9; h.hp -= H; h.hf = .15; if (h.hp <= 0 && !h.olu) { h.olu = .001; this.S.de('dustu', { f: h }); } }
}
