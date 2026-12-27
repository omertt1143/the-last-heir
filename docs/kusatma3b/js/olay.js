/* PUSU VE GECE BASKINI, 3D kalenin önünde. Kurallar oyunun işler dosyasındaki pusu ve kamp oyunlarındandır (js/oyun_46: sayılar aynı);
   yeni olanlar: devrilen kütük, hazine arabası, atlı haberci · alarm, ateşli ok, baskın beyi.
   Hesap eski ölçüyle yapılır (400 geniş, 700 uzun; kale yukarıda), çizerken metreye çevrilir. */
import * as T3 from 'three';
import { cl, mix, R, ara, alevler, levhalar } from './ortak.js';
const B1 = .072, HY = 700, UST = .13 * HY, X = x => (x - 200) * B1, Z = y => 5 + (y - UST) * B1, xx = X_ => X_ / B1 + 200, yy = Z_ => (Z_ - 5) / B1 + UST, uz = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export function olayKur({ S, H, D, KMP, par, yazi, ses, mesaj, ekr, DUS_AD, sevimli }) {
  let O = null; const V = (x, y, h = 2) => new T3.Vector3(X(x), h, Z(y)), ucan = (s, x, y, kot, b) => yazi(s, V(x, y, 3.2), b, kot);
  const lev = L => { const m = levhalar(D.kamp, KMP, L); S.add(m); return m; }, at = L => { if (L) { S.remove(L); L.geometry.dispose(); L.material.dispose(); } }, yerKoy = (m, i, x, y, z) => { const a = m.geometry.attributes.iP; a.setXYZ(i, x, y, z); a.needsUpdate = true; };
  const alv = alevler(48); S.add(alv.mesh); const HL = new T3.InstancedMesh(new T3.RingGeometry(.86, 1, 36).rotateX(-Math.PI / 2), new T3.MeshBasicMaterial({ color: '#ffe08a', transparent: true, opacity: .85, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4 }), 12); HL.count = 0; HL.frustumCulled = false; HL.renderOrder = 3; S.add(HL); const q = new T3.Object3D();
  const halka = L => { L.slice(0, 12).forEach(([x, y, r], i) => { q.position.set(X(x), .12, Z(y)); q.scale.set(r * B1, 1, r * B1 * .8); q.updateMatrix(); HL.setMatrixAt(i, q.matrix); }); HL.count = Math.min(12, L.length); HL.instanceMatrix.needsUpdate = true; };
  const toz = (x, y, n, c = '#b9a585') => { for (let i = 0; i < n; i++) par.at({ x: X(x) + ara(-.5, .5), y: ara(.3, 1.4), z: Z(y) + ara(-.4, .4), vx: ara(-1.4, 1.4), vy: ara(.4, 2), vz: ara(-1, 1), t: ara(.5, 1.1), s0: .25, s1: 1, c, a: .5, su: 1.5 }); };
  const kivil = (x, y, h = 1) => { for (let i = 0; i < 3; i++) par.at({ x: X(x) + ara(-.6, .6), y: h + ara(0, 1), z: Z(y), vx: ara(-1, 1), vy: ara(2, 4), vz: ara(-1, 1), t: ara(.4, 1), s0: .14, s1: .04, c: '#ffb54a', a: 1, ek: 1 }); };
  /* oklar iki oyunda ortak: x0,y0 → x,y */
  const okCiz = (ok, L) => { for (const o of L) { if (o.t < 0) continue; const f = s => new T3.Vector3(mix(X(o.x0), X(o.x), s), 1.6 + Math.sin(s * 3.14) * 2.6 - s * .7, mix(Z(o.y0), Z(o.y), s)); ok(f(o.t), f(Math.min(1.05, o.t + .06))); } };
  const olu = (er, L, dost) => L.forEach(o => er(o.d ? DUS_AD : dost, 3, Math.min(3, Math.floor(o.t * 5)), X(o.x), 0, Z(o.y), 0));
  const kutukM = new T3.MeshLambertMaterial({ color: '#6d4626' }), kutukG = new T3.CylinderGeometry(.42, .5, 7.4, 9).rotateZ(Math.PI / 2);
  function bitir(ok, p, ad, met) { if (!O || O.bit) return; O.bit = { ok, p: cl(p, 0, 1), ad, met, t: 0 }; ses(ok ? 'zafer' : 'yenilgi', .7); }

  /* ================= PUSU ================= */
  const pusu = {
    ad: 'Yol pususu',
    kur() {
      Object.assign(this, { t: 0, yak: 0, kac: 0, koylu: 0, haz: 0, olu: 0, L: [], uc: [], OL: [], sec: null, siz: null, kutuk: 2, kSec: false, KU: [], hab: null, habT: 17 + R() * 5 });
      this.B = [[62, .36], [338, .5], [62, .66]].map(([x, y]) => ({ x, y: HY * y, ex: x, ey: HY * y, n: 8, yol: null, sak: true, f: R() * 9 }));
      const tip = ['e', 'e', 'k', 'e', 'e', 'k', 'e'].sort(() => R() - .5); if (tip[0] === 'k') { tip[0] = 'e'; tip[tip.indexOf('e', 1)] = 'k'; } const E = tip.map((k, i) => k === 'e' && i > 1 ? i : -1).filter(i => i > 0); tip[E[Math.floor(R() * E.length)]] = 'h';/* erzak arabalarından biri hazine taşır */
      this.pl = tip.map((k, i) => ({ t: 1.5 + i * 5.6 + R() * 1.2, k })); this.top = 5; this.i = 0;
      const C = []; for (const b of this.B) for (const [a, c, w] of [[-34, 14, 3.3], [-6, 20, 3.6], [26, 15, 3.2], [44, -4, 2.8], [-46, -6, 2.8]]) C.push({ ad: 'cali', x: X(b.ex + a), y: -.1, z: Z(b.ey + c), w, ters: a > 0 }); this.cali = lev(C);
      this.ar = lev([0, 1, 2, 3, 4, 5, 6].flatMap(() => [{ ad: 'araba', x: 0, y: -60, z: 0, w: 4.3 }, { ad: 'sandik', x: 0, y: -60, z: 0, w: 2.3 }]));
      this.bay = new T3.InstancedMesh(new T3.PlaneGeometry(1.7, 1.05), new T3.MeshBasicMaterial({ color: '#fffaf0', side: T3.DoubleSide }), 7); this.bay.count = 0; this.bay.frustumCulled = false; S.add(this.bay); mesaj('Kervan geliyor. Birliğini arabaya sürükle', 5);
    },
    sil() { at(this.cali); at(this.ar); S.remove(this.bay); this.KU.forEach(k => S.remove(k.m)); },
    kayip(b, o) { const e = Math.ceil(b.n); o = Math.min(o, b.n); b.n -= o; this.olu += o; for (let i = Math.ceil(b.n); i < e; i++) { this.OL.push({ x: b.x + ara(-24, 24), y: b.y + ara(-14, 14), t: 0 }); ucan('−' + Math.max(1, Math.round(O.EK / 24)), b.x, b.y, 1); ses('hasar', .3); } if (b.n <= 0) ucan('Birlik dağıldı!', b.x, b.y, 1); },
    adim(dt) {
      this.t += dt; while (this.pl.length && this.pl[0].t < this.t) { const p = this.pl.shift(), e = p.k !== 'k'; this.L.push({ i: this.i++, k: p.k, x: 200, y: HY + 20, n: p.k === 'h' ? 6 : e ? 5 + Math.floor(R() * 2.5 + this.t / 20) : 0, ok: R() * 1.5, hz: p.k === 'h' ? 28 : e ? 30 + R() * 12 : 34, f: R() * 9, d: 'git', ya: 0 }); if (p.k === 'h') mesaj('Hazine arabası geliyor!', 3); }
      /* atlı haberci: kaleye varırsa yardım birliği çıkar */
      if (this.habT > 0 && (this.habT -= dt) <= 0) { this.hab = { k: 'a', x: 212, y: HY + 20, n: 1, hz: 78, f: 0, d: 'git', ya: 0 }; this.L.push(this.hab); mesaj('Atlı haberci! Kaleye varmadan durdur', 4); ses('at', .7); }
      for (const k of this.KU) { if (k.dus < 1) { k.dus = Math.min(1, k.dus + dt * 1.6); k.m.position.y = mix(6, .45, k.dus * k.dus); k.m.rotation.z = (1 - k.dus) * .7; if (k.dus === 1) { toz(200, k.y, 12); ses('hasar', .6); } } }
      this.L.forEach(a => { a.f += dt; if (a.d === 'git' && a.n > 0 && a.k !== 'a') { const v = this.B.filter(b => !b.sak && b.n > 0 && uz(a, b) < 165 && uz(a, b) > 36)[0]; if (v && (a.ok -= dt) <= 0) { a.ok = .75; this.uc.push({ x0: a.x, y0: a.y, b: v, dx: ara(-20, 20), t: 0 }); ses('ok', .4); } }
        if (a.d === 'git') { if (a.k !== 'k' && a.k !== 'a' && !a.tel && this.B.some(b => !b.sak && b.n > 0 && uz(a, b) < 130)) { a.tel = 1; ucan('Seni gördüler!', a.x, a.y, 1); }
          const kt = this.KU.find(k => k.dus === 1 && k.can > 0 && a.y > k.y && a.y - k.y < 34); a.dur = !!kt; if (kt) { kt.can -= dt / (a.k === 'a' ? 4 : 6); if (kt.can <= 0) { kt.gec = 1; S.remove(kt.m); toz(200, kt.y, 8); } } else if (!a.sav || a.k !== 'a') a.y -= a.hz * (a.tel ? 1.55 : 1) * dt;
          if (a.y < HY * .13) { a.d = 'bit'; if (a.k === 'a') { this.hab = null; mesaj('Haberci kaleye vardı, yardım birliği çıktı!', 4); ses('boru', .7); this.L.push({ k: 'y', x: 200, y: HY * .15, n: 5, hz: 62, f: 0, d: 'git', ya: 0, ok: 9 }); } else if (a.k !== 'k' && a.k !== 'y') { this.kac++; ucan('Kaleye ulaştı', a.x, HY * .2, 1); } } }
        else if (a.d === 'yan') { a.ya += dt; if (a.k !== 'a' && R() < dt * 8) kivil(a.x, a.y); if (a.ya > 4) a.d = 'bit'; } });
      /* kaleden çıkan birlik en yakın birliğine saldırır */
      const y = this.L.find(a => a.k === 'y' && a.d === 'git'); if (y) { const b = this.B.filter(b => b.n > 0).sort((p, r) => uz(p, y) - uz(r, y))[0]; if (b) { y.y += y.hz * dt;/* yukarıdaki yürüyüşü geri al */const d = uz(b, y); if (d > 30) { y.x += (b.x - y.x) / d * y.hz * dt; y.y += (b.y - y.y) / d * y.hz * dt; } else if (!b.hed) { b.hed = y; b.yol = null; b.vur = 1; } } if (y.y < HY * .15) y.y = HY * .15; }
      this.L = this.L.filter(a => a.d !== 'bit'); this.uc = this.uc.filter(o => { o.x = o.b.x + o.dx; o.y = o.b.y; o.t += dt / .4; if (o.t < 1) return true; if (R() < .5) this.kayip(o.b, .35); return false; }); this.OL = this.OL.filter(o => (o.t += dt) < 2.4);
      const Q = O.Q; this.B.forEach(b => { b.f += dt; if (b.n <= 0) return; const h = b.hed; if (h && h.d !== 'git') { b.hed = null; b.yol = 1; b.sav = false; }
        if (b.hed) { const d = uz(b, h); if (d < 34) { b.sav = true; if (!b.vur) { b.vur = 1; ses('kilic', .8); if (b.gizli && !h.tel && h.n > 0) { const v = O.tur === 'okcu' ? 3 : 2; h.n = Math.max(0, h.n - v); ucan('Baskın! −' + v, h.x, h.y, 0, 1); } } h.hz = Math.min(h.hz, 8); h.sav = 1; h.n -= b.n * .2 * Q * dt; this.kayip(b, Math.max(0, h.n) * .17 / Q * dt); if (h.n > 0 && Math.ceil(h.n) < (h.g || 99)) { if (h.g) this.OL.push({ x: h.x + ara(-26, 26), y: h.y + ara(-16, 16), t: 0, d: 1 }); h.g = Math.ceil(h.n); } if (R() < dt * 3) ses('kilic', .4); if (R() < dt * 5) toz(mix(b.x, h.x, .5), mix(b.y, h.y, .5), 1);
            if (h.n <= 0) { h.d = 'yan'; if (h.k === 'e' || h.k === 'h') { this.yak++; ucan('Erzak ele geçti!', h.x, h.y, 0, 1); if (h.k === 'h') { this.haz = 1; setTimeout(() => ucan('+200 akçe', h.x, h.y, 0, 1), 500); ses('para', .8); } ses('hasar', .5); } else if (h.k === 'a') { this.hab = null; ucan('Haberci düştü!', h.x, h.y, 0, 1); } else if (h.k === 'y') ucan('Yardım birliği dağıldı!', h.x, h.y, 0, 1); else { this.koylu++; ucan('Köylüyü soydun', h.x, h.y, 1); } } }
          else { b.sav = false; b.sak = false; const k = Math.min(1, 88 * dt / d); b.x += (h.x - b.x) * k; b.y += (h.y - b.y) * k; } }
        else { b.sav = false; if (b.yol) { b.sak = false; const d = Math.hypot(b.ex - b.x, b.ey - b.y); if (d < 3) { b.yol = null; b.sak = true; } else { const k = Math.min(1, 80 * dt / d); b.x += (b.ex - b.x) * k; b.y += (b.ey - b.y) * k; } } } });
      if (!this.pl.length && !this.L.some(a => a.d === 'git') || this.t > 64 || this.B.every(b => b.n <= 0)) this.son();
    },
    son() { this.kac = this.top - this.yak;/* basılmayan araba kaleye girer */ const p = this.yak / this.top; bitir(p >= .5, p, p >= .99 ? 'Yol kapandı' : p >= .5 ? 'Pusu tuttu' : 'Kervanlar geçti', `${this.top} erzak arabasından ${this.yak} tanesini bastın.${this.haz ? ' Hazine de sende: 200 akçe.' : ''}${this.koylu ? ` ${this.koylu} köylü arabası da soyuldu.` : ''}`); },
    ciz(er, ok) {
      const t = O.T; olu(er, this.OL, 'd_p'); let bn = 0; const kul = new Set();
      this.L.forEach(a => { const x = X(a.x), z = Z(a.y); if (a.k === 'a') { if (a.d === 'git') er('e_s', a.sav ? 2 : a.dur ? 0 : 1, Math.floor(a.f * 9), x, 0, z, 0, 1.15, 4.3); return; }
        if (a.k !== 'y') { kul.add(a.i); yerKoy(this.ar, a.i * 2, x, 0, z); yerKoy(this.ar, a.i * 2 + 1, x + .4, a.k === 'k' ? -60 : 1.15, z + .06); if (a.k === 'k') { q.position.set(x + 2.1, 4.1, z); q.rotation.set(0, Math.sin(t * 2) * .3, 0); q.scale.setScalar(1); q.updateMatrix(); q.rotation.set(0, 0, 0); this.bay.setMatrixAt(bn++, q.matrix); } }
        if (a.d === 'git' && a.k !== 'k') for (let i = 0; i < Math.ceil(a.n); i++) { const [dx, dy] = a.k === 'y' ? [(i % 4 - 1.5) * 15, (i >> 2) * 14] : [[-34, 34, -30, 32, 0, 0, -12, 12][i], [-6, -2, 18, 20, 26, -28, 34, 34][i]]; er(DUS_AD, a.sav ? 2 : a.dur ? 0 : 1, Math.floor(a.f * (a.sav ? 4 : 6) + i), X(a.x + dx), 0, Z(a.y + dy), a.k === 'y' ? 0 : dx < 0, 1); } });
      for (let i = 0; i < 7; i++) if (!kul.has(i)) { yerKoy(this.ar, i * 2, 0, -60, 0); yerKoy(this.ar, i * 2 + 1, 0, -60, 0); } this.bay.count = bn; this.bay.instanceMatrix.needsUpdate = true;
      this.B.forEach(b => { if (b.n > 0) for (let i = 0; i < Math.ceil(b.n); i++) er(O.tur === 'okcu' ? 'd_o' : 'd_p', b.sav ? 2 : b.sak ? 0 : 1, Math.floor(b.f * (b.sav ? 4 : b.sak ? 1.5 : 7) + i), X(b.x + (i % 4 - 1.5) * 17), 0, Z(b.y + (i >> 2) * 16 - 6), b.x > 200, (b.sak ? .82 : 1) + (O.tur === 'yeniceri' ? 10 : 0)); });
      okCiz(ok, this.uc); halka([...this.B.filter(b => b.n > 0 && (b.sak || b === this.sec)).map(b => [b.x, b.y, b === this.sec ? 52 : 44]), ...this.L.filter(a => a.k === 'h' && a.d === 'git').map(a => [a.x, a.y, 50])]);
      H.yolGoster(this.siz && this.sec ? [[X(this.sec.x), Z(this.sec.y)], [X(this.siz.x), Z(this.siz.y)]] : [], null); const A = []; this.L.forEach(a => { if (a.d === 'yan' && a.k !== 'a' && a.k !== 'y') A.push([X(a.x) - .6, 1.5, Z(a.y) + .2, .8], [X(a.x) + .9, 1.2, Z(a.y) + .2, .6]); }); alv.koy(A);
    },
    ust() { const k = Math.round(this.olu * O.EK / 24); return `Basılan ${this.yak}/${this.top}${k ? ` · kayıp ${k}` : ''}`; },
    dug() { return [['kutuk', `Kütük devir <em>${this.kutuk}</em>`, this.kSec ? 'sec' : this.kutuk ? '' : 'yok'], ['bit', 'Bitir']]; },
    dugme(k) { if (k === 'bit') return this.son(); if (k === 'kutuk' && this.kutuk > 0) { this.kSec = !this.kSec; mesaj(this.kSec ? 'Yolda kütüğün düşeceği yere dokun' : '', 4); } },
    band(x, y) { return this.B.filter(b => b.n > 0).map(b => { const [a, c] = ekr(V(b.x, b.y, 1.4)); return [Math.hypot(a - x, c - y), b]; }).filter(v => v[0] < 50).sort((a, b) => a[0] - b[0]).map(v => v[1])[0]; },
    hedef(x, y) { return this.L.filter(a => a.d === 'git').map(a => { const [p, r] = ekr(V(a.x, a.y, 1.5)); return [Math.hypot(p - x, r - y), a]; }).filter(v => v[0] < 60).sort((a, b) => a[0] - b[0]).map(v => v[1])[0]; },
    bas(ex, ey) { if (this.kSec) return true; const b = this.band(ex, ey); if (b && !(this.sec && this.sec !== b && this.hedef(ex, ey))) { this.sec = b; this.siz = { x: b.x, y: b.y }; return true; } return false; },
    cek(P) { if (this.siz && P) this.siz = { x: xx(P.x), y: yy(P.z) }; },
    git(b, a) { b.gizli = b.sak; b.hed = a; b.vur = 0; b.yol = null; ses('boru', .4); },
    birak(ex, ey, P) { if (this.kSec) { if (!P) return; const y = cl(yy(P.z), HY * .22, HY * .86); this.kSec = false; this.kutuk--; const m = new T3.Mesh(kutukG, kutukM); m.position.set(0, 6, Z(y)); S.add(m); this.KU.push({ y, dus: 0, can: 1, m }); mesaj(''); return; } const a = this.hedef(ex, ey); this.siz = null; if (a && this.sec) { this.git(this.sec, a); this.sec = null; } }
  };

  /* ================= GECE BASKINI ================= */
  const baskin = {
    ad: 'Gece baskını',
    kur() {
      Object.assign(this, { t: 0, K: [], D: [], ok: [], OL: [], AS: [], YA: [], top: 20, gel: 0, oldu: 0, bk: 1.6, oT: 0, alarm: 1, ates: 2, aSec: false, bey: 0, f1: O.kazik === 'diz' });
      this.C = O.hedef.map(h => ({ ...h, x: xx(h.X), y: yy(h.Z), can: 1 })); this.A = [[120, .69], [165, .67], [235, .67], [280, .69]].map(([x, y], i) => ({ x, y: HY * y, t: i * .25, can: 1 })); this.km = lev([0, 1, 2, 3, 4].map(i => ({ ad: 'kazik', x: 0, y: -60, z: 0, w: 4.4, ters: i % 2 }))); if (O.kazik === 'hazir') [[70, .42], [135, .5], [200, .4], [265, .5], [330, .42]].forEach(([x, y]) => this.K.push({ x, y: HY * y, can: 1 }));
      this.uyku = [...Array(10)].map((_, i) => ({ x: 60 + i * 31, y: HY * (.8 + (i % 2) * .03) })); mesaj(this.f1 ? 'Kapının önüne kazık diz: dokun (5)' : 'Dokunduğun yere ok yağar', this.f1 ? 0 : 5); if (!this.f1) ses('boru', .7);
    },
    sil() { at(this.km); },
    ol(d) { if (d.d === 'ol') return; d.d = 'ol'; d.t = 2; d.f = 0; this.oldu++; if (d.bey) { this.bey = 1; ucan('Baskın beyi düştü!', d.x, d.y, 0, 1); ses('zafer', .4); } },
    adim(dt) {
      this.t += dt; if (this.f1) return; this.bk -= dt; this.oT -= dt; const Q = O.Q;
      if (this.gel < this.top && this.bk <= 0) { const g2 = this.gel % 5 === 4; this.bk = g2 ? 2.1 : .5 + R() * .45; this.gel++; const bey = this.gel === 13; this.D.push({ bey, x: 200 + ara(-26, 26), hx: 50 + R() * 300, y: HY * .12, can: bey ? 9 : 2 + this.gel * .03, hz: bey ? 30 : 36 + R() * 12 + this.gel * .6, f: R() * 9, h: this.C[Math.floor(R() * this.C.length)], d: 'yuru' }); if (bey) mesaj('Baskın beyi geliyor!', 3); }
      this.YA = this.YA.filter(a => { a.t -= dt; if (R() < dt * 9) kivil(a.x + ara(-30, 30), a.y + ara(-20, 20), .3); return a.t > 0; });
      this.D.forEach(d => { d.f += dt; if (d.d === 'ol') { d.t -= dt; return; } if (this.YA.some(a => uz(a, d) < 58)) { d.can -= dt * 1.4; if (d.can <= 0) return this.ol(d); } if (d.h.can <= 0) d.h = this.C.find(c => c.can > 0) || d.h; const k = this.K.find(k => k.can > 0 && Math.abs(k.x - d.x) < 38 && Math.abs(k.y - d.y) < 16); if (k) { d.d = 'kir'; k.can -= dt * .22; d.can -= dt * .24; if (d.can <= 0) this.ol(d); return; }
        if (this.A.find(a => a.can > 0 && uz(d, a) < 30) || this.AS.find(a => a.can > 0 && uz(d, a) < 26)) { d.d = 'kir'; return; } const h = d.y < HY * .34 ? { x: d.hx, y: HY * .36 } : { x: d.h.x + Math.sin(d.f) * 8, y: d.h.y - 6 }, u = uz(h, d) || 1; if (u < 26 && d.y > HY * .4) { d.d = 'yak'; d.h.can -= dt * .075; if (R() < dt * 4) kivil(d.h.x, d.h.y, 1.5); return; } d.d = 'yuru'; d.x += (h.x - d.x) / u * d.hz * dt; d.y += (h.y - d.y) / u * d.hz * dt; d.sol = h.x < d.x; }); this.D = this.D.filter(d => d.d !== 'ol' || d.t > 0);
      /* okçular */ this.A.forEach(a => { if (a.can <= 0) { if (!a.ol) { a.ol = 1; this.OL.push({ x: a.x, y: a.y, t: 0, o: 1 }); ucan('Okçu düştü', a.x, a.y, 1); } return; } const yk = this.D.find(d => d.d !== 'ol' && uz(d, a) < 30); if (yk) { a.can -= dt * .5; yk.can -= dt * .45; if (yk.can <= 0) this.ol(yk); if (R() < dt * 4) ses('kilic', .4); } a.t -= dt; if (a.t <= 0 && !yk) { const d = this.D.filter(d => d.d !== 'ol' && d.y > HY * .2).sort((p, r) => r.y - p.y)[0]; if (d) { a.t = 1.6; a.at = .4; this.ok.push({ x0: a.x, y0: a.y, d, x: d.x, y: d.y, t: 0, g: .8 }); ses('ok', .4); } } a.at = Math.max(0, (a.at || 0) - dt); });
      /* alarmla uyananlar */ this.AS.forEach(a => { a.f += dt; if (a.can <= 0) return; const d = this.D.filter(d => d.d !== 'ol').sort((p, r) => uz(p, a) - uz(r, a))[0]; a.sav = false; if (!d) return; const u = uz(d, a); if (u < 26) { a.sav = true; d.can -= dt * .75 * Q; a.can -= dt * .16; if (d.can <= 0) this.ol(d); if (R() < dt * 3) ses('kilic', .4); if (a.can <= 0) this.OL.push({ x: a.x, y: a.y, t: 0 }); } else if (d.y > HY * .24) { a.x += (d.x - a.x) / u * 70 * dt; a.y += (d.y - a.y) / u * 70 * dt; a.sol = d.x < a.x; } });
      this.OL = this.OL.filter(o => (o.t += dt) < 2.4); this.ok = this.ok.filter(o => { if (o.d) { o.x = o.d.x; o.y = o.d.y; } o.t += dt / .38; if (o.t < 1) return true; if (o.d) { if (o.d.d !== 'ol' && R() < .5 * Q + .1) { o.d.can -= o.g; if (o.d.can <= 0) this.ol(o.d); } } else if (o.v) { if (o.v === 2) { this.YA.push({ x: o.x, y: o.y, t: 5 }); ses('hasar', .5); } else toz(o.x, o.y, 3, '#7d745f'); this.D.forEach(d => { if (d.d !== 'ol' && Math.hypot(d.x - o.x, d.y - o.y) < 46) { d.can -= 1.9; if (d.can <= 0) this.ol(d); } }); } return false; });
      const sag = this.C.filter(c => c.can > 0).length; this.C.forEach(c => { if (c.can <= 0 && !c.b) { c.b = 1; ucan(c.ad + ' yandı!', c.x, c.y, 1, 1); ses('hasar', .7); } }); if (!sag) return bitir(false, 0, 'Kamp yandı', 'Baskıncılar her şeyi ateşe verdi.');
      if (this.gel >= this.top && !this.D.length) { const p = this.C.reduce((a, c) => a + Math.max(0, c.can), 0) / this.C.length, y = this.C.filter(c => c.can <= 0).map(c => c.ad.toLocaleLowerCase('tr')); bitir(true, p, p > .85 ? 'Kamp dimdik ayakta' : 'Baskın püskürtüldü', `${this.oldu} baskıncı düştü.${y.length ? ` Yananlar: ${y.join(', ')}.` : ' Hiçbir şey yanmadı.'}`); }
    },
    ciz(er, ok) {
      const A = []; olu(er, this.OL.filter(o => !o.o), 'd_p'); olu(er, this.OL.filter(o => o.o), 'd_o'); this.K.forEach((k, i) => yerKoy(this.km, i, X(k.x), k.can > 0 ? -.1 : -60, Z(k.y)));
      this.D.forEach(d => { const b = d.bey ? 4.6 : 3.1, x = X(d.x), z = Z(d.y); er(DUS_AD, d.d === 'ol' ? 3 : d.d === 'yuru' ? 1 : 2, d.d === 'ol' ? Math.min(3, Math.floor(d.f * 5)) : Math.floor(d.f * (d.d === 'yuru' ? 7 : 4)), x, 0, z, d.sol, d.bey ? 31 : 1.1, b); if (d.d !== 'ol') A.push([x + .75, b * .78, z + .1, .27]); });
      this.A.forEach(a => { if (a.can > 0) er('d_o', a.at > 0 ? 2 : 0, Math.floor(this.t * 3 + a.x), X(a.x), 0, Z(a.y), 0, 1.15); }); (this.alarm ? this.uyku : []).forEach((a, i) => er('d_p', 0, Math.floor(this.t * 1.5 + i), X(a.x), 0, Z(a.y), i % 2, .95)); this.AS.forEach(a => { if (a.can > 0) er('d_p', a.sav ? 2 : 1, Math.floor(a.f * (a.sav ? 5 : 8)), X(a.x), 0, Z(a.y), a.sol, 1.15); });
      okCiz(ok, this.ok); this.ok.forEach(o => { if (o.v === 2 && o.t >= 0) A.push([mix(X(o.x0), X(o.x), o.t), 1.6 + Math.sin(o.t * 3.14) * 2.6, mix(Z(o.y0), Z(o.y), o.t), .3]); }); this.YA.forEach(a => { for (let i = 0; i < 5; i++) A.push([X(a.x + Math.cos(i * 1.26) * 34), .5, Z(a.y + Math.sin(i * 1.26) * 26), .62 * Math.min(1, a.t)]); }); this.C.forEach(c => { if (c.can < .8) { A.push([c.X - 1, 1.2, c.Z + .8, .5 + (1 - Math.max(0, c.can)) * .8]); if (c.can < .4) A.push([c.X + 1.2, 1.8, c.Z + .8, 1.1]); } }); alv.koy(A);
      halka(this.C.filter(c => c.can > 0).map(c => [c.x, c.y, 46])); H.yolGoster([], null);
    },
    isik(A) { let n = 0; for (const d of this.D) { if (d.d === 'ol' || n > 4) continue; if (n) { let y = 1; for (let i = 0; i < n; i++) if (Math.hypot(A[i].x - X(d.x), A[i].z - Z(d.y)) < 5) y = 0; if (!y) continue; } A[n++].set(X(d.x), 2.8, Z(d.y) + .8, 2.6); } for (const a of this.YA) if (n < 7) A[n++].set(X(a.x), 2, Z(a.y), 4); },
    ust() { return this.f1 ? `Kazık ${this.K.length}/5` : `Baskıncı ${this.oldu}/${this.top}`; },
    dug() { return this.f1 ? [['bit', 'Vazgeç']] : [['alarm', this.alarm ? 'Alarm ver' : 'Kamp uyandı', this.alarm ? '' : 'yok'], ['ates', `Ateşli ok <em>${this.ates}</em>`, this.aSec ? 'sec' : this.ates ? '' : 'yok']]; }, dolum() { return this.f1 ? 0 : cl(this.oT / 2.2, 0, 1); },
    dugme(k) { if (k === 'bit') return bitir(false, 0, 'Vazgeçtin', 'İşi yarıda bıraktın.'); if (k === 'alarm' && this.alarm) { this.alarm = 0; this.AS = this.uyku.map(a => ({ ...a, can: 1, f: R() * 9 })); ses('boru', 1); ses('kalabalik_hucum', .5); mesaj('Kamp ayakta, askerlerin koşuyor!', 3); } if (k === 'ates' && this.ates > 0) { this.aSec = !this.aSec; mesaj(this.aSec ? 'Yanacak yere dokun' : '', 3); } },
    bas() { return false; }, cek() { },
    birak(ex, ey, P) { if (!P) return; const x = cl(xx(P.x), 0, 400), y = yy(P.z); if (this.f1) { if (y < HY * .24 || y > HY * .64) return mesaj('Kazıkları kapıyla kampın arasına diz', 2); if (this.K.some(k => Math.abs(k.x - x) < 48 && Math.abs(k.y - y) < 20)) return; this.K.push({ x: cl(x, 48, 352), y, can: 1 }); ses('cekic', .8); toz(x, y, 6); mesaj(`Kapının önüne kazık diz: dokun (${5 - this.K.length})`, 0); if (this.K.length === 5) { this.f1 = false; this.bk = 1.4; ses('boru', .8); mesaj('Geliyorlar! Dokunduğun yere ok yağar', 4); } return; }
      if (this.oT > 0) return; const sag = this.A.filter(a => a.can > 0); if (!sag.length) return mesaj('Okçun kalmadı, alarm ver', 2); this.oT = 2.2; ses('ok', .8); const at2 = this.aSec; if (at2) { this.aSec = false; this.ates--; } sag.forEach((a, i) => { a.at = .4; [0, 1, 2].forEach(j => this.ok.push({ x0: a.x, y0: a.y, x: i || j ? x + ara(-24, 24) : x, y: i || j ? y + ara(-16, 16) : y, t: -j * .12, v: i === 0 && !j ? (at2 ? 2 : 1) : 0 })); }); }
  };
  return {
    get var_() { return !!O; }, get O() { return O; }, get is() { return O && O.is; }, basla(k, o, bitti) { O = { ...o, k, is: k === 'pusu' ? pusu : baskin, bitti, T: 0, bit: null }; O.is.kur(); },
    adim(dt) { if (!O) return; O.T += dt; if (!O.bit) O.is.adim(dt); else if ((O.bit.t += dt) > 1.1) { const o = O; o.is.sil(); O = null; alv.koy([]); HL.count = 0; H.yolGoster([], null); o.bitti(o.bit, o.is); return; } H.meydan((er, ok) => O.is.ciz(er, ok)); },
    isik(A) { if (O && O.is.isik) O.is.isik(A); }, kapat() { if (O) { O.is.sil(); O = null; alv.koy([]); HL.count = 0; } }, bas: (x, y) => !!O && !O.bit && O.is.bas(x, y), cek: P => O && O.is.cek(P), birak: (x, y, P) => { if (O && !O.bit) O.is.birak(x, y, P); }, dugme: k => { if (O && !O.bit) O.is.dugme(k); }
  };
}
