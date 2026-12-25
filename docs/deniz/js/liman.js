/* LİMAN: şehirler, filo kaydı, tersane ve geliştirme. Ekrana dokunmaz. */
import { TIP, OLCEK } from './kural.js';
/* yalnız denize kıyısı olan şehirler. t: tersane seviyesi, oz: şehre özgü ustalık, ind: ucuzlayan iş */
const s = (ad, k, t, oz, ind) => ({ ad, k, t, oz, ind });
export const SEHIR = {
  istanbul: s('İstanbul', 'osm', 3, 'Tersane-i Âmire: bütün geliştirmeler %10 ucuz', { gel: .9 }), izmir: s('İzmir', 'osm', 2, 'Levent kahveleri: tayfa %30 ucuz', { tayfa: .7 }), selanik: s('Selanik', 'osm', 2, 'Çuhacılar: yelken geliştirme %30 ucuz', { yelken: .7 }),
  trabzon: s('Trabzon', 'osm', 2, 'Bol kereste: onarım %40 ucuz', { onar: .6 }), kefe: s('Kefe', 'osm', 2, 'Akın kayıkları: kalyata %25 ucuz', { kalyata: .75 }),
  venedik: s('Venedik', 'ven', 3, 'Büyük Arsenal: kadırga %15 ucuz', { kadirga: .85 }), zara: s('Zara', 'ven', 2, 'Ada kılavuzları: dümen geliştirme %30 ucuz', { dumen: .7 }), kandiye: s('Kandiye', 'ven', 2, 'Usta marangozlar: güverte geliştirme %30 ucuz', { guverte: .7 }),
  cenova: s('Cenova', 'ita', 3, 'Top dökümcüleri: top geliştirme %25 ucuz', { top: .75 }), napoli: s('Napoli', 'ita', 2, 'Demirciler: gövde geliştirme %25 ucuz', { govde: .75 }),
  marsilya: s('Marsilya', 'fra', 3, 'Açık deniz ustaları: kalyon %15 ucuz', { kalyon: .85 })
};
export const FIYAT = { kalyata: 1800, kadirga: 4200, kalyon: 9000 }, EN_COK = 8;
/* geliştirmeler: her biri 3 seviye. Seviye tavanını şehrin tersanesi belirler */
export const GEL = {
  govde: { ad: 'Gövde', not: 'Kalın kaplama', et: '+%15 gövde', p: .16 }, top: { ad: 'Toplar', not: 'Her yana bir top daha', et: '+1 top', p: .2 },
  yelken: { ad: 'Yelken', not: 'Sağlam bez, yeni direk', et: '+%5 hız', p: .13 }, dumen: { ad: 'Dümen', not: 'Çevik dönüş', et: '+%12 dönüş', p: .11 }, guverte: { ad: 'Güverte', not: 'Daha çok levende yer', et: '+%12 adam', p: .13 }
};
/* krallık renkleri ve yazı tipi: oyundaki tek temadan. bt: açık düğmede yazı rengi */
const T = (ad, f, g, p1, p2, b1, b2, m, mk, y, so, bt) => ({ ad, f, g, p1, p2, b1, b2, m, mk, y, s: so, bt: bt || y });
export const KRAL = {
  osm: T('Osmanlı', 1, '#0a2148', '#12305f', '#0a1c3c', '#1a5aa6', '#0f3672', '#e6bd62', '#8f6a26', '#f4efe2', '#a9c3d9'), ven: T('Venedik', 1, '#0c3336', '#4a1020', '#290811', '#8f1a30', '#560d1c', '#edc46a', '#94702a', '#f8ecd8', '#d7b3a8'),
  ita: T('İtalyan Devletleri', 1, '#6e3420', '#1f3f35', '#10251f', '#e9e1cf', '#cdc1a6', '#e4d9bf', '#8f8468', '#f6f1e4', '#b9cabb', '#1a3a30'), fra: T('Fransa', 1, '#142a78', '#1d2c66', '#0f183d', '#2b48ad', '#182c78', '#f1cc6c', '#a17c2c', '#fbf4e2', '#b7bfdd'),
  alm: T('Alman İmparatorluğu', 1, '#26291f', '#3b2918', '#20150b', '#5a5b63', '#33343a', '#c9ccd0', '#6d7076', '#f0e8d8', '#bdae94'), mos: T('Moskova', 0, '#0f3a2c', '#17402f', '#0b241a', '#b5341f', '#74190f', '#f0c14e', '#94711f', '#f8efdc', '#b3c8b0'),
  kir: T('Kırım Hanlığı', 1, '#5b3414', '#4a2a16', '#28150a', '#1f6d7a', '#0f414b', '#e9b35c', '#8f6128', '#fbeed8', '#d8b993'), saf: T('Safevi İran', 1, '#3a0d18', '#22264f', '#131532', '#a3243a', '#661425', '#e3b878', '#8a6236', '#f6ead6', '#c9b4b4'),
  leh: T('Lehistan', 1, '#241a24', '#5c1428', '#300913', '#e4e1dc', '#b9b5b0', '#dcdde2', '#83848c', '#f7f1ec', '#d3b8ba', '#6b1024')
};
/* medeniyet: gemi adları, reisler, kısa ad, hasımlar. Her şey şehrin krallığından gelir */
const w = t => t.split('|');
export const MED = {
  osm: { k: 'Osmanlı', g: w('Ejder|Barbaros|Fethiye|Turgut|Yıldırım|Zafer|Karaca|Şahin|Mercan|Poyraz'), r: w('Hasan Kaptan|İlyas Reis|Kurtoğlu Reis|Murat Kaptan|Sinan Reis|Yunus Kaptan'), t: w('Bereket|Kısmet|Nimet'), rak: ['alm', 'ven'] },
  ven: { k: 'Venedik', g: w('Serenissima|Leone|Aquila|San Giorgio|Colomba|Fortuna|Stella|Rialto|Tritone|Adria'), r: w('Kaptan Contarini|Marco Bembo|Pietro Loredan|Andrea Zen|Nicolò Dandolo|Luca Moro'), t: w('Santa Lucia|Bona Ventura|San Marco'), rak: ['osm', 'ita'] },
  ita: { k: 'Ceneviz', g: w('Lanterna|Vittoria|San Lorenzo|Delfino|Speranza|Grifone|Sirena|Aurora|Gabbiano|Corallo'), r: w('Kaptan Spinola|Battista Grimaldi|Lorenzo Fieschi|Carlo Cybo|Paolo Adorno|Franco Lercari'), t: w('Santa Chiara|Madonnina|San Remo'), rak: ['osm', 'fra'] },
  fra: { k: 'Fransız', g: w('Salamandre|Couronne|Dauphine|Saint Louis|Fleur|Mistral|Hermine|Cardinale|Licorne|Étoile'), r: w('Kaptan de Brissac|Jean de Vienne|Pierre Strozzi|Louis de Bueil|Henri de Coucy|Guy de Laval'), t: w('Sainte Anne|Belle Marie|Saint Tropez'), rak: ['alm', 'ita'] },
  alm: { k: 'Habsburg', g: w('Kaiser|Santiago|Patrona|Esperanza|Adler|Victoria|San Juan|Greif|Donau|Falke'), r: w('Amiral Doria|Don Alvaro|Don García|Kaptan Fugger|Don Diego|Kaptan Ulrich'), t: w('Santa Elena|Rosalia|Gute Hoffnung'), rak: ['osm', 'fra'] },
  mos: { k: 'Moskova', g: w('Medved|Sokol|Volga|Bogatır|Zarya|Burya|Orel|Lebed|Sever|Vityaz'), r: w('Voyvoda İvan|Fyodor Basmanov|Danila Adaşev|Boyar Mstislav|Kaptan Grigori|Semyon Orlov'), t: w('Belka|Nadejda|Snegur'), rak: ['leh', 'kir'] },
  kir: { k: 'Kırım', g: w('Bozkurt|Akbora|Tulpar|Karasu|Giray|Tarpan|Altınordu|Sarıkamış|Yeldeğirmeni|Toktamış'), r: w('Devlet Mirza|Sahib Mirza|Kutlu Bey|Aslan Mirza|Nogay Bey|Mansur Mirza'), t: w('Aksu|Kalmiye|Yayla'), rak: ['mos', 'leh'] },
  saf: { k: 'Safevi', g: w('Simurg|Rüstem|Şahbaz|Anka|Cihan|Hürmüz|Elburz|Nadide|Zerrin|Mihr'), r: w('Kaptan Behram|Ali Kulu Bey|Şahkulu Bey|İsmail Mirza|Kaptan Rüstem|Hüseyin Bey'), t: w('Gülistan|Nergis|Lale'), rak: ['osm', 'ita'] },
  leh: { k: 'Leh', g: w('Husarz|Wisła|Orzeł|Biały Koń|Jagiello|Bałtyk|Wawel|Jantar|Rycerz|Żubr'), r: w('Kaptan Zamoyski|Jan Tarnowski|Stefan Potocki|Michał Radek|Kaptan Sobiesz|Piotr Wilk'), t: w('Gdańska|Dobra Pani|Bursztyn'), rak: ['mos', 'osm'] },
  kor: { k: 'Korsan', g: w('Kara Hasan|Akrep|Kuzgun|Karayel|Zıpkın|Fırtına'), r: w('Kara Hasan Reis|Akrep reisi|Tek Göz Memi|Karayel reisi|Zıpkın reisi|Fırtına reisi'), t: [], rak: ['osm'] }
};
/* hasım: filonda o krallığın gemisi varsa ötekine bakılır */
export const rakip = (ev, kullar) => MED[ev].rak.find(k => !kullar.includes(k)) || MED[ev].rak[0];
const bosSev = () => ({ govde: 0, top: 0, yelken: 0, dumen: 0, guverte: 0 });

export class Liman {
  constructor(k, oyunda) {
    this.oyunda = oyunda ? 1 : 0; /* oyunun içinde bedava gemi yok: önce limandan alınır */
    this.akce = 6000; this.sehir = 'istanbul'; this.no = 0; this.L = []; let ok = false;
    try { if (k && Array.isArray(k.L) && isFinite(k.akce)) { this.akce = Math.max(0, Math.round(k.akce)); this.sehir = SEHIR[k.sehir] ? k.sehir : 'istanbul'; this.no = k.no | 0; for (const g of k.L.slice(0, EN_COK)) if (TIP[g.tip] && FIYAT[g.tip]) { const v = bosSev(); for (const a in v) v[a] = Math.max(0, Math.min(3, (g.sev && g.sev[a]) | 0)); const y = { id: g.id | 0, tip: g.tip, kul: MED[g.kul] && g.kul !== 'kor' ? g.kul : 'osm', ad: String(g.ad).slice(0, 24), sev: v, f: g.f ? 1 : 0, gov: Math.max(.05, Math.min(1, +g.gov || 1)), mur: 0 }; y.mur = Math.max(0, Math.min(this.tam(y).mur, isFinite(g.mur) ? Math.round(g.mur) : 0)); this.L.push(y); } ok = true; } } catch (e) { ok = false; }
    if (!ok) { this.L = []; this.yeni('kadirga', 1); this.yeni('kalyata', 1); } this.yedek();
  }
  veri() { return { akce: this.akce, sehir: this.sehir, no: this.no, L: this.L }; }
  get S() { return SEHIR[this.sehir]; }
  adBul(k) { return MED[k].g.find(a => !this.L.some(q => q.ad === a) && !(this.eski || []).includes(a)) || MED[k].g[0] + ' ' + this.no; }
  ind(a) { const I = this.S.ind; return I[a] || (GEL[a] && I.gel) || 1; }
  fiyat(tip) { return Math.round(FIYAT[tip] * this.ind(tip) / 10) * 10; }
  /* gemiye bu şehrin yelkeni, boyası, tayfası ve adı verilir */
  donat(g) { if (g.kul === this.S.k) return 'Bu gemi zaten buranın usulünde.'; if (!this.ode(300)) return 'Akçen yetmiyor.'; g.kul = this.S.k; g.ad = this.adBul(g.kul); return ''; }
  yeni(tip, f) { const k = this.S.k, g = { id: ++this.no, tip, kul: k, ad: this.adBul(k), sev: bosSev(), f: f ? 1 : 0, gov: 1, mur: TIP[tip].mur }; this.L.push(g); return g; }
  /* hiç gemi kalmazsa tersane emini eski bir kalyata verir */
  yedek() { if (this.L.length || this.oyunda) return false; const g = this.yeni('kalyata', 1); g.gov = .7; return true; }
  bul(id) { return this.L.find(g => g.id === id); }
  tam(g) { const T = TIP[g.tip], v = g.sev; return { gov: Math.round(T.gov * (1 + .15 * v.govde)), yel: Math.round(T.yel * (1 + .1 * v.yelken)), mur: Math.round(T.mur * (1 + .12 * v.guverte)), hiz: T.hiz * (1 + .05 * v.yelken), don: T.don * (1 + .12 * v.dumen), n: T.yan.n + v.top }; }
  filo(yer) { return this.L.filter(g => g.f).slice(0, yer); }
  duzelt(yer) { let n = 0; for (const g of this.L) if (g.f && ++n > yer) g.f = 0; }
  /* savaşa giden gemi */
  savasa(g) { const m = this.tam(g), T = TIP[g.tip]; return { tip: g.tip, ad: g.ad, kul: g.kul, kid: g.id, topN: m.n, T: Object.assign({}, T, { hiz: m.hiz, don: m.don, yan: Object.assign({}, T.yan, { n: m.n }) }), govM: m.gov, gov: Math.max(10, m.gov * g.gov), yelM: m.yel, yel: m.yel, murM: m.mur, mur: Math.max(8, g.mur) }; }
  onarim(g) { return Math.ceil((1 - g.gov) * FIYAT[g.tip] * .3 * OLCEK.masraf * this.ind('onar')); }
  tayfa(g) { return Math.ceil(Math.max(0, this.tam(g).mur - g.mur) * 4 * OLCEK.masraf * this.ind('tayfa')); }
  masraf() { return this.L.reduce((a, g) => a + this.onarim(g) + this.tayfa(g), 0); }
  gelFiyat(g, k) { return Math.round(FIYAT[g.tip] * GEL[k].p * (g.sev[k] + 1) * this.ind(k) / 10) * 10; }
  deger(g) { let d = FIYAT[g.tip] * .55 * (.4 + .6 * g.gov); for (const k in GEL) for (let i = 0; i < g.sev[k]; i++) d += FIYAT[g.tip] * GEL[k].p * (i + 1) * .45; return Math.round(d); }
  ode(n) { if (this.akce < n) return false; this.akce -= n; return true; }
  /* emirler: başarırsa '' döner, olmazsa sebebi */
  al(tip, yer) { if (this.L.length >= EN_COK) return 'Limanda yer yok, önce bir gemi sat.'; if (!this.ode(this.fiyat(tip))) return 'Akçen yetmiyor.'; this.yeni(tip, this.L.filter(g => g.f).length < yer); return ''; }
  sat(g) { if (this.L.length < 2) return 'Son gemini satamazsın.'; this.akce += this.deger(g); this.L.splice(this.L.indexOf(g), 1); if (!this.L.some(q => q.f)) this.L[0].f = 1; return ''; }
  onar(g) { if (!this.ode(this.onarim(g))) return 'Akçen yetmiyor.'; g.gov = 1; return ''; }
  topla(g) { if (!this.ode(this.tayfa(g))) return 'Akçen yetmiyor.'; g.mur = this.tam(g).mur; return ''; }
  hepsi() { if (!this.ode(this.masraf())) return 'Akçen yetmiyor.'; for (const g of this.L) { g.gov = 1; g.mur = this.tam(g).mur; } return ''; }
  gelistir(g, k) { if (g.sev[k] >= 3) return 'Bu parça son seviyede.'; if (g.sev[k] >= this.S.t) return 'Bu tersane daha ilerisini yapamaz.'; if (!this.ode(this.gelFiyat(g, k))) return 'Akçen yetmiyor.'; g.sev[k]++; return ''; }
  filoya(g, yer) { if (g.f) { if (this.L.filter(q => q.f).length < 2) return 'Filoda en az bir gemi kalmalı.'; g.f = 0; return ''; } if (this.L.filter(q => q.f).length >= yer) return `Filona ${yer} gemi sığıyor. Denizcilik becerin artınca yer açılır.`; g.f = 1; return ''; }
  sancak(g) { this.L.splice(this.L.indexOf(g), 1); this.L.unshift(g); g.f = 1; }
  /* savaş bitince: yaralar kalır, batan gider, alınan gemi filoya ya da rıhtıma katılır */
  donus(S, yer) {
    const R = { kayip: [], gelen: [], akce: S.kazanc.akce }; for (const o of S.filo0) { const g = this.bul(o.kid); if (!g) continue; if (o.taraf === 'b' && o.hal === 'yuzer') { g.gov = Math.max(.05, Math.min(1, o.gov / o.govM)); g.mur = Math.min(this.tam(g).mur, Math.round(o.mur)); } else { this.L.splice(this.L.indexOf(g), 1); R.kayip.push(g.ad); } }
    this.eski = R.kayip;
    if (S.bitti.s !== 'yenilgi') for (const o of S.gemi) if (o.zapt && o.kid == null && o.taraf === 'b' && o.hal === 'yuzer' && FIYAT[o.tip] && this.L.length < EN_COK) { const g = this.yeni(o.tip, this.L.filter(q => q.f).length < yer); g.gov = Math.max(.05, Math.min(1, o.gov / o.govM)); g.mur = Math.min(this.tam(g).mur, Math.round(o.mur)); R.gelen.push(`${o.ad} (yeni adı ${g.ad})`); R.akce -= o.zapt; }
    this.akce += Math.max(0, Math.round(R.akce)); if (this.L.length && !this.L.some(g => g.f)) this.L[0].f = 1; R.yedek = this.yedek(); return R;
  }
}
