/* ================= ADIM 117: DÖNEM PAKETİ KATMANI (motor / içerik ayrımı) =================
 Motorlar (savaş, kuşatma, düello, şehir, ekonomi, banka, diplomasi, gizli işler, kayıt) dönemi bilmez;
 içeriği DONEM.al() paketinden okur. Yeni çağ = yeni paket (DONEM.kaydet). 1550 paketi mevcut içeriği gösterir. */
(function(){
if(typeof window==='undefined'||window.DONEM)return;
const g=n=>{try{return eval(n);}catch(e){return undefined;}};
const SOZLESME=['meta','sehirler','sehirEk','devletler','unvanlar','nam','mallar','mekan','mekanOzel','hikaye','ruya','ruyalar','dovus','gorev','sinema'];
const POZ={rakip:{
 sol:H=>({arka:H.kilic(62,62,14,-24),kollar:H.kol(114,140,62,62)+H.kol(186,140,176,200)}),
 sag:H=>({arka:H.kilic(238,62,286,-24),kollar:H.kol(186,140,238,62)+H.kol(114,140,124,200)}),
 ust:H=>({arka:H.kilic(150,22,150,-38),kollar:H.kol(114,140,144,26)+H.kol(186,140,156,26)}),
 gsol:H=>({kollar:H.kol(114,140,104,170)+H.kol(186,140,214,190),on:H.kalkan(100)+H.kilic(214,190,262,236)}),
 gsag:H=>({kollar:H.kol(186,140,196,170)+H.kol(114,140,86,190),on:H.kalkan(200)+H.kilic(86,190,38,236)}),
 acik:H=>({kollar:H.kol(114,140,108,214)+H.kol(186,140,206,218),on:H.kilic(206,218,250,318),bas:10})},
 yumruk:{
 sol:H=>({kollar:H.kol(114,140,62,62)+H.kol(186,140,176,200)}),
 sag:H=>({kollar:H.kol(186,140,238,62)+H.kol(114,140,124,200)}),
 ust:H=>({kollar:H.kol(114,140,134,30)+H.kol(186,140,166,30)}),
 gsol:H=>({kollar:H.kol(114,140,122,100)+H.kol(186,140,210,186)}),
 gsag:H=>({kollar:H.kol(186,140,178,100)+H.kol(114,140,92,186)}),
 acik:H=>({kollar:H.kol(114,140,108,214)+H.kol(186,140,206,218),bas:10})}};
const paketler={};
const D={sozlesme:SOZLESME,
 kaydet(p){const eksik=D.dogrula(p);if(eksik.length&&window.console)console.warn('Dönem paketi eksik:',p&&p.meta&&p.meta.id,eksik);paketler[p.meta.id]=p;return eksik;},
 dogrula(p){return SOZLESME.filter(k=>!p||p[k]==null);},
 liste(){return Object.keys(paketler).map(k=>({id:k,ad:paketler[k].meta.ad,yil:paketler[k].meta.yil}));},
 id(){return (typeof S!=='undefined'&&S&&S.donem)||'d1550';},
 al(id){return paketler[id||D.id()]||paketler.d1550;},
 sec(id){if(!paketler[id])return false;S.donem=id;return true;}};
D.kaydet({
 meta:{id:'d1550',ad:'1550’ler · Büyük Hanedanlar',yil:1550,baslik:'The Last Heir'},
 get sehirler(){return g('CITIES');},get sehirEk(){return g('CITY_EK');},
 get devletler(){return g('KUL_AD');},get unvanlar(){return window.__KRAL_UNVAN;},
 get nam(){return g('NAM');},get mallar(){return g('MALLAR');},
 get mekan(){return g('KUL_MEKAN');},get mekanOzel(){return g('MEKAN_OZEL');},
 get hikaye(){return g('HIKAYE');},get ruya(){return g('RUYA');},get ruyalar(){return g('RUYALAR');},get gorev(){return window.__g1550;},get sinema(){return window.__sn90&&window.__sn90.SC;},
 get dovus(){return {hamle:g('HAMLE2'),tus:g('DUEL_BTN'),poz:POZ};}
});
window.DONEM=D;
})();
