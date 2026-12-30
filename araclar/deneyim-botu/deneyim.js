/* Deneyim botu (30 Aralık): oyunu bir oyuncu gibi oynar ve oyuncunun ne yaşadığını ölçer.
   Denge botundan farkı: yolculuk gerçekten yürünür (adim, mola, yol kesen), açılan her sahne kapatılmaz,
   oynanır (düğmesine basılır), her basış ve her bekleme "oyuncu saniyesi" olarak sayılır.
   Ölçülenler: ödülsüz geçen süre (ölü an), aynı işi üst üste yapma (grind), zorunlu onay basışları,
   menü yorgunluğu (geri/sekme basışları), hedefe kaç basış ve kaç dakikada varıldığı, günün akış hızı,
   ekranda bir hedef olup olmadığı, harcanacak yer kalmaması.
   node deneyim.js <tarz> <tohum> [oyuncuDakikası=120]
   tarz: yeni | tuccar | arenaci | gundelik | seferci | aile
   Ortam: KOK=/başka/klon, EL=usta|iyi|orta|acemi (düello eli), HIZ=1|3 (yolda ⏩), YIL=n (dakika yerine oyun yılı) */
'use strict';
const O=require('./ortam.js');const {duelloOyna}=require('./oyuncu.js');
const TARZ=process.argv[2]||'yeni',TOH=+process.argv[3]||1,DK=+process.argv[4]||120,EL=process.env.EL||'orta',HIZ=+process.env.HIZ||1;
const YIL=process.env.YIL?+process.env.YIL:0;
/* ---- zaman modeli (oyuncu saniyesi) ----
   her basış 2,5 sn (bak, bul, bas); ekranda yeni çıkan yazı saniyede 20 harf okunur (bir ekranda en çok 40 sn);
   iş ve yol çubuğu gerçek süresince (100 ms'lik adımlar, ⏩ ile 3 kat); düello sanal saatle. */
const ZB=2.5,OKU=25,OKU_T=25;
let T=0;const dk=()=>T/60;
O.yukle(TOH);
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
const oy=c=>{try{return O.oy(c);}catch(e){return undefined;}};
/* ---- bildirimler: üst balon (toast) ve günlük ---- */
const BIL={toast:0,gunluk:0,sessizBuyuk:0};
O.oy(`(function(){const t=toast;toast=function(m){globalThis.__bt=(globalThis.__bt||0)+1;globalThis.__bm=String(m).slice(0,80);return t.apply(this,arguments);};const g=gunlukYaz;gunlukYaz=function(m){globalThis.__bg=(globalThis.__bg||[]);globalThis.__bg.push(String(m).slice(0,90));return g.apply(this,arguments);};})()`);
/* ---- kayıt ---- */
const BAS=[];const OLAY=[];const MAKRO=[];const HEDEF={};const NAV={nav:0,onay:0,karar:0,toplam:0};const GORULEN=new Set();
const NAVRE=/^(sekme|menu|panelKapat|arenaAna284|geri|sehreDon|hanGeri|kapat)$/;
const ONAYRE=/^(tamam|devam|kapat|anladım|geç|ileri|sonra|tamamdır|sür|yola devam|haritaya dön|‹ ?geri|←)/i;
const GURULTU=/^(sekme|menu|envSlot|harFab|harSheet|hizlan|atmoDon|harOrta|harZoomSet|sesAc|ayar|kaydet|tamEkran)$/;
/* okunan cümleler: sayılar silinerek hatırlanır (aynı sonuç cümlesi bir daha okunmaz, göz atılır) */
const OKUNDU=new Map();let okuSira=0;
function gorunenMetin(){const h=O.el('#app').innerHTML||'';return h.replace(/<(button|small)[\s\S]*?<\/\1>/g,' ').replace(/<[^>]+>/g,' ').replace(/&[a-z#0-9]+;/g,' ').split(/(?<=[.!?…:])\s+/).map(s=>s.replace(/\s+/g,' ').trim()).filter(s=>s.length>12);}
function okumaSuresi(){const L=gorunenMetin();let n=0;okuSira++;for(const s of L){const k=s.replace(/[0-9.,]+/g,'#');const o=OKUNDU.get(k);if(o==null||okuSira-o>400)n+=s.length;OKUNDU.set(k,okuSira);}if(OKUNDU.size>3000){for(const [k,v] of OKUNDU)if(okuSira-v>400)OKUNDU.delete(k);}return Math.min(OKU_T,n/OKU);}
const S=()=>O.oy('S');
function durum(){const s=S();let n=0;try{n=O.oy('nam()');}catch(e){}
 const bc=s.beceri?Object.values(s.beceri).reduce((a,b)=>a+Math.floor((+b||0)/25),0):0;
 return {para:Math.round(s.para||0),nam:n,itibar:s.itibar|0,ordu:oy('orduSay()')||0,env:(s.envanter||[]).length,emlak:(s.emlak||[]).length,atolye:(s.atolyeler||[]).length,kervan:(s.kervanlar||[]).length,
  mulk:Object.keys(s.mulk||{}).length,bc,es:s.es?1:0,cocuk:(s.cocuklar||[]).length,gun:s.gun|0,gelen:(s.gelen||[]).length,kisi:(s.kisiler||[]).filter(k=>k.tanis||k.tanidik||k.gor).length,
  gorev:(s.gorevBitti||s.gorevSay||0),gonul:Math.max(0,...(s.kisiler||[]).filter(k=>k.cins==='k').map(k=>Math.floor((k.gonul||0)/10))),stok:Object.values(s.stok||{}).reduce((a,b)=>a+(+b||0),0)};}
let D0=null;
function odulBak(neden){const d=durum();if(!D0){D0=d;return;}const a=D0;const ev=[];
 if(d.para-a.para>=Math.max(25,a.para*0.08))ev.push('para');if(d.nam>a.nam)ev.push('nam');if(d.ordu>a.ordu+2)ev.push('ordu');if(d.env>a.env)ev.push('esya');
 if(d.emlak>a.emlak||d.atolye>a.atolye||d.kervan>a.kervan||d.mulk>a.mulk)ev.push('mulk');if(d.bc>a.bc)ev.push('beceri');if(d.es>a.es||d.cocuk>a.cocuk)ev.push('aile');
 if(d.gelen>a.gelen)ev.push('mektup');if(d.gonul>a.gonul)ev.push('gonul');if(d.itibar-a.itibar>=Math.max(5,a.itibar*0.1))ev.push('itibar');
 if(ev.length)OLAY.push({t:T,gun:d.gun,ev,neden});D0=d;}
function yenilik(k){if(!GORULEN.has(k)){GORULEN.add(k);OLAY.push({t:T,gun:S().gun|0,ev:['yeni'],neden:k});}}
/* ---- düğmeler ---- */
function dugmeler(){O.cizer();return O.dugmeler().filter(b=>!(b.d.a&&GURULTU.test(b.d.a)));}
const anahtar=d=>d.a?('a:'+d.a+(d.t?'/'+d.t:'')+(d.k&&d.k.length<14?'/'+d.k:'')):d.b?'b:'+d.b:d.c?'c:sehir':d.y?'y:'+d.y:'?';
let EKRAN='';
function ekranAdi(){const s=S();const md=MODAL();if(md)return 'sahne:'+md;if(s.mod==='dunya')return 'harita';if(s.panel)return 'bina:'+s.panel;return 'sehir';}
/* bir basış: önce ne seçenek vardı (karar mı onay mı), sonra oyunun kendi dinleyicisi, sonra okuma */
const ETKISIZ={};
function imza(){const s=S();return JSON.stringify([durum(),s.panel||'',s.mod,MODAL(),!!s.aktif,s.son&&s.son.metin&&String(s.son.metin).slice(0,40),O.oy('JSON.stringify(UI)').length,(O.el('#app').innerHTML||'').length]);}
function bas(d,txt,ne){const L=dugmeler().filter(b=>!b.dis);const anlamli=L.filter(b=>!(b.d.a&&NAVRE.test(b.d.a))&&!ONAYRE.test(b.txt));
 const k=anahtar(d);const tip=(d.a&&NAVRE.test(d.a))?'nav':(ONAYRE.test(txt||'')||anlamli.length<=1)?'onay':'karar';NAV[tip]++;NAV.toplam++;
 const i0=imza();O.oy('globalThis.__bm=""');O.tikla(d,txt||'');O.cizer();T+=ZB+okumaSuresi();
 if(tip==='karar'&&imza()===i0){const m=O.oy('globalThis.__bm')||'(hiçbir şey olmadı)';const kk=k.split('/')[0]+' → '+m.replace(/\d+/g,'#');if(process.env.DBGE&&k===process.env.DBGE)process.stderr.write('ETK '+k+' panel='+S().panel+' hanSek='+O.oy('UI.hanSek')+' para='+S().para+' kira='+JSON.stringify(S().kira)+' gun='+S().gun+' aktif='+!!S().aktif+' mod='+S().mod+' ikna='+JSON.stringify(S().ikna&&{faz:S().ikna.faz,tur:S().ikna.tur,ik:S().ikna.ikna,of:S().ikna.ofke})+' para='+S().para+'\n');ETKISIZ[kk]=(ETKISIZ[kk]||0)+1;}BAS.push({t:T,k,tip,e:ekranAdi(),ne:ne||''});yenilik(k.replace(/\/.*$/,''));odulBak(k);}
function bul(f){return dugmeler().find(b=>!b.dis&&f(b));}
function basBul(f,ne){const b=bul(f);if(!b)return false;bas(b.d,b.txt,ne);return true;}
/* ---- sahneler ---- */
function MODAL(){const s=S();const k=s.olum?'olum':s.konusma?'konusma':s.sohbet?'sohbet':s.duello?'duello':s.savas?'savas':s.ikna?'ikna':s.hikayeKart?'hikaye':s.enc?'enc':s.mola?'mola':s.yerOlay?'yerOlay':s.dugun?'dugun':s.tanis?'tanis':s.hanciKonus?'hanci':s.ruya?'ruya':s.parsomen?'parsomen':s.esirSecim?'esir':s.yeniSilah?'yeniSilah':s.inzRapor?'inzRapor':s.kusatma?'kusatma':s.aw&&s.aw.tip?'aw':s.mg112||s.oyun112?'minioyun':null;
 if(k)return k;if(s.aktif&&s.aktif.durdu)return 'durdu';if(s.aktif)return null;
 /* bilinmeyen sahne: ne harita ne şehir düğmesi var */
 const L=O.dugmeler();if(s.mod==='dunya'){if(!L.some(b=>/^(sehreDon|yolaCik|yolaCikZorla|sehreGir)$/.test(b.d.a||'')||b.d.c))return 'bilinmeyen';}
 else if(!s.panel&&!L.some(b=>b.d.b||b.d.a==='dunyayaCik'))return 'bilinmeyen';return null;}
const TAKIL={};const SAHNE={};
const KAC=/sil|terk|boşan|reddet|vazgeç|Dışarı çık|kaç/i;
const SEV={tuccar:/al|sat|kervan|mal|pazar|fiyat|konuş/i,arenaci:/dövüş|savaş|düello|arena|saldır|kılıç/i,seferci:/savaş|saldır|asker|ordu|ganimet|kovala/i,aile:/konuş|gönül|mektup|evlen|sohbet|hediye|yardım/i,gundelik:/yardım|devam|kal|tamam/i,yeni:/./};
function sahneOyna(){let g=0,son=null,ayni=0;
 while(g++<80){const md=MODAL();if(!md)return;if(md===son)ayni++;else{ayni=0;son=md;SAHNE[md]=(SAHNE[md]||0)+1;}
  if(md==='olum'){const s=S();try{const V=O.oy('varisler()');if(V.length){O.oy('varisSec(0)');s.olum=null;T+=30;continue;}}catch(e){}TAKIL.olum=(TAKIL.olum||0)+1;return 'olum';}
  if(md==='duello'){const t0=O.saat();const r=duelloOyna(EL);T+=(O.saat()-t0)/1000+ZB*Math.max(1,r.tur||1);OLAY.push({t:T,gun:S().gun,ev:r.zafer?['zafer']:['yenilgi'],neden:'duello'});
   const L=dugmeler().filter(b=>!b.dis);const b=L.find(x=>/duelloKapat|duelloBitir|tamam/i.test(JSON.stringify(x.d)+x.txt));if(b)bas(b.d,b.txt,'duello');else{try{O.oy('duelloKapat()');}catch(e){S().duello=null;}T+=ZB;}O.kuyrukTemizle();continue;}
  if(md==='savas'){/* canlı savaş WebGL ister; node'da eski emirli savaş açılır: merkeze emir */
   const L=dugmeler().filter(b=>!b.dis&&/^(kendin|emir2|savasKapat|savasBitir)$/.test(b.d.a||''));const b=L.find(x=>x.d.k==='merkez')||L.find(x=>/kapat|bitir/i.test(x.d.a))||L.find(x=>x.d.a==='kendin')||L[0];
   if(b){bas(b.d,b.txt,'savas');continue;}const s=S();if(s.savas&&s.savas.bitti){OLAY.push({t:T,gun:s.gun,ev:[s.savas.sonuc==='zafer'?'zafer':'yenilgi'],neden:'savas'});s.savas=null;T+=ZB;continue;}}
  const L=dugmeler().filter(b=>!b.dis);if(!L.length||ayni>25){TAKIL[md]=(TAKIL[md]||0)+1;zorla(md);continue;}
  const ileri=L.filter(b=>!KAC.test(b.txt)&&!(b.d.a&&NAVRE.test(b.d.a)));const sev=ileri.filter(b=>SEV[TARZ]&&SEV[TARZ].test(b.txt));
  const C=sev.length&&R()<0.7?sev:ileri.length?ileri:L;const b=C[0]&&R()<0.6?C[0]:pick(C);bas(b.d,b.txt,'sahne:'+md);}
 TAKIL['dongu:'+MODAL()]=(TAKIL['dongu:'+MODAL()]||0)+1;zorla(MODAL());}
function zorla(md){const s=S();if(!md)return;if(md==='bilinmeyen'||md==='ikna'){const b=dugmeler().find(x=>!x.dis&&/vazgeç|kapat|geri|tamam|devam/i.test(x.txt));if(b){O.tikla(b.d,b.txt);T+=ZB;}if(s.ikna){try{O.oy('iknaVazgec()');}catch(e){s.ikna=null;}}return;}if(md==='duello'){try{O.oy('duelloKapat()');}catch(e){s.duello=null;}return;}
 ['konusma','sohbet','savas','hikayeKart','enc','mola','yerOlay','dugun','tanis','hanciKonus','ruya','parsomen','esirSecim','mg112','oyun112'].forEach(k=>{if(s[k])s[k]=null;});if(s.aw&&s.aw.tip)s.aw=null;if(s.aktif&&s.aktif.durdu)s.aktif.durdu=false;}
/* ---- iş ve yol çubuğu: gerçek adımlarla ---- */
let BEKLE=0;
function yuru(){let g=0;const s=S();O.oy(`UI.hiz=${HIZ}`);
 while(s.aktif&&g++<20000){if(MODAL()&&MODAL()!=='durdu'){sahneOyna();continue;}
  if(s.aktif.durdu){/* durduysa devam düğmesi */if(!basBul(b=>/devam|sürdür|yola|▶/i.test(b.txt)||/devam|surdur|yolDevam/i.test(b.d.a||''),'yol')){s.aktif.durdu=false;try{O.oy('zamanla()');}catch(e){}}continue;}
  try{O.oy('adim()');}catch(e){TAKIL['adim:'+String(e.message).slice(0,40)]=1;s.aktif=null;}T+=0.1;BEKLE+=0.1;}
 O.kuyrukTemizle();O.cizer();T+=okumaSuresi();odulBak('is');if(MODAL())sahneOyna();}
let makroT=0;function makro(ad){MAKRO.push({t:T,ad,gun:S().gun,sure:T-makroT});makroT=T;}
function hedef(ad,kosul){if(HEDEF[ad]==null&&kosul)HEDEF[ad]={dk:+dk().toFixed(1),bas:BAS.length,gun:S().gun|0};}
/* ---- şehir işleri, gerçek düğmelerle ---- */
function binaya(b){const s=S();if(s.mod==='dunya'){bas({a:'sehreDon'},'',b);}if(s.panel===b)return;if(s.panel)bas({a:'panelKapat'},'←','nav');bas({b},'',b);}
function disari(){if(S().panel)bas({a:'panelKapat'},'←','nav');}
function dinlen(){const s=S();if(s.ev2&&s.ev2.c===s.sehir&&R()<0.5){/* kendi evi: evde dinlen */}
 binaya('han');const g0=s.gun;bas({a:'dinlen'},'Dinlen','dinlen');
 if(!s.aktif&&s.gun===g0){/* odası yok ve oyun kira sayfasını açtı: kirala, sonra yine dinlen */const n=s.para>=60?'30':s.para>=14?'7':'1';if(bul(b=>b.d.t==='kira160'))bas({a:'krl',t:'kira160',n},'Oda kirala','dinlen');bas({a:'dinlen'},'Dinlen','dinlen');}
 if(s.aktif)yuru();else if(s.gun===g0){TAKIL.dinlenemedi=(TAKIL.dinlenemedi||0)+1;try{O.oy('gunIsle()');}catch(e){}}
 makro('dinlen');}
const enr=()=>oy('enerji()')||0;
/* yeni düğmeler (oyun_99_tempo): bina içinde "Yorgunsun: dinlen" ve "Bir hafta çalış"; eski sürümde yoksa eski yol */
function yerindeDinlen(){const b=bul(b=>b.d.a==='tpDinlen');if(!b)return false;const g0=S().gun;bas(b.d,b.txt,'dinlen');if(S().aktif)yuru();makro('dinlen');return S().gun!==g0;}
function calis(){const s=S();if(s.panel==='atolye'&&enr()<25&&yerindeDinlen())return true;if(enr()<25&&R()<0.75&&s.panel!=='atolye'){dinlen();return false;}binaya('atolye');
 if(enr()<25&&yerindeDinlen())return true;
 const hf=bul(b=>b.d.a==='tpHafta');if(hf&&(TARZ==='gundelik'||R()<0.5)){const g0=S().gun;bas(hf.d,hf.txt,'calis');yuru();if(S().gun!==g0){makro('calis');return true;}}
 const g0=S().gun;if(basBul(b=>b.d.a==='calis','calis')){yuru();if(S().gun!==g0){makro('calis');return true;}}if(yerindeDinlen())return false;dinlen();return false;}
function arena(){const s=S();if(s.yaraliGun&&s.yaraliGun>s.gun){dinlen();return;}if(s.panel==='arena'&&enr()<15&&yerindeDinlen())return;if(enr()<15&&R()<0.75&&s.panel!=='arena'){dinlen();return;}binaya('arena');if(enr()<15&&yerindeDinlen())return;if(!bul(b=>b.d.a==='arenaGir'))bas({a:'arenaGit284',k:'dovus'},'Dövüş','arena');
 const L=dugmeler().filter(b=>!b.dis&&b.d.a==='arenaGir');if(!L.length){dinlen();return;}const b=L[Math.min(L.length-1,EL==='usta'?9:EL==='iyi'?L.length-1:Math.max(0,L.length-2))];bas(b.d,b.txt,'arena');if(!S().duello){if(!yerindeDinlen())dinlen();return;}sahneOyna();makro('arena');}
function askerAl(){binaya('arena');bas({a:'arenaGit284',k:'asker'},'Asker al','asker');const L=dugmeler().filter(b=>!b.dis&&b.d.a==='topla');if(!L.length)return false;const b=L.find(x=>x.d.k==='acemi')||L[0];bas(b.d,b.txt,'asker');makro('asker');return true;}
const C=()=>O.oy('CITIES');
function yakin(n,f){const s=S(),A=C()[s.sehir];return Object.keys(C()).filter(c=>c!==s.sehir&&(!f||f(c))).sort((p,q)=>Math.hypot(C()[p].x-A.x,C()[p].y-A.y)-Math.hypot(C()[q].x-A.x,C()[q].y-A.y)).slice(0,n);}
/* gerçek yolculuk: haritaya çık, şehre bas, yola çık (erzak uyarısı varsa onu da), yürü */
function git(c){const s=S();if(!c||c===s.sehir)return false;disari();if(s.mod!=='dunya')bas({a:'dunyayaCik'},'Harita','yol');bas({c},'', 'yol');
 const b=bul(b=>/^(yolaCik|yolaCikZorla|erzakYol)$/.test(b.d.a||''));if(!b){if(process.env.DBG)process.stderr.write('YOLYOK '+c+' '+s.mod+' '+s.hedef+' '+JSON.stringify(dugmeler().map(x=>[x.txt.slice(0,40),x.d,x.dis])).slice(0,800)+'\n');bas({a:'sehreDon'},'','yol');return false;}bas(b.d,b.txt,'yol');
 if(MODAL())sahneOyna();const b2=bul(b=>/^(yolaCik|yolaCikZorla)$/.test(b.d.a||''));if(b2&&!s.aktif)bas(b2.d,b2.txt,'yol');
 const g0=s.gun;yuru();makro('yol');if(s.mod==='dunya'&&s.sehir===c)bas({a:'sehreGir'},'','yol');if(s.mod==='dunya'&&!s.aktif){/* varınca şehre gir */const g=bul(b=>/sehreGir|sehreDon|gir/i.test(b.d.a||''));if(g)bas(g.d,g.txt,'yol');}
 return s.sehir===c;}
const gumruk=c=>{try{return O.oy(`(function(){const k=sahipOf('${c}');if(k==='oyuncu')return 0;try{if(diplo(k).d==='savas')return .15;}catch(e){}return .05;})()`);}catch(e){return .05;}};
function ticaret(){const s=S();const cs=yakin(5);let en=null;const kap=Math.max(1,(oy('kapasite()')||20)-Object.values(s.stok||{}).reduce((a,b)=>a+(+b||0),0));const M=O.oy('MALLAR');
 for(const g of Object.keys(M)){if(M[g].ozel||M[g].kat==='hayvan')continue;const a=oy(`alis1(S.sehir,'${g}')`);if(!a||a<=0)continue;const n=Math.min(kap,Math.floor((s.para-40)/a));if(n<3)continue;
  for(const c of cs){const sv=oy(`satis1('${c}','${g}')`)||0;const gn=(oy(`yolBilgi('${c}')`)||{}).g||4;const kar=(sv*0.93*(1-gumruk(c))-a)*n-gn*(oy('gunlukGider()')||1);if(!en||kar>en.kar)en={g,c,n,kar};}}
 if(!en||en.kar<=15)return false;
 binaya('pazar');const kat=M[en.g].kat;if(kat)bas({a:'pazarKat',k:kat==='yiyecek'?'yemek':kat},'kategori','ticaret');bas({a:'malSec',g:en.g},'mal','ticaret');
 const p0=s.para;bas({a:'al',t:en.g,n:String(en.n)},'Al','ticaret');if(s.para===p0)return false;git(en.c);binaya('pazar');const n=(s.stok||{})[en.g]||0;
 if(n){if(kat)bas({a:'pazarKat',k:kat==='yiyecek'?'yemek':kat},'kategori','ticaret');bas({a:'malSec',g:en.g},'mal','ticaret');bas({a:'sat',t:en.g,n:String(n)},'Sat','ticaret');}makro('ticaret');return true;}
function haydutAvi(){const s=S();const n=oy('orduSay()')||0;if(n<12)return false;try{if(oy('partiSayi()')&&(oy('erzakGun()')||0)<8){binaya('pazar');bas({a:'pazarKat',k:'yemek'},'','erzak');bas({a:'malSec',g:'bugday'},'','erzak');bas({a:'al',t:'bugday',n:'10'},'Al','erzak');}}catch(e){}
 const c=yakin(3)[Math.floor(R()*3)];git(c);makro('sefer');return true;}
function evlen(){const s=S();if(s.es)return false;const F=O.oy('window.__fl54'),NK=O.oy('window.__nk98');if(!F)return false;
 let kur=(s.kisiler||[]).filter(k=>k.cins==='k'&&!k.evli&&!k.olu&&k.sehir===s.sehir&&k.tur!=='lord').sort((a,b)=>(b.gonul||0)-(a.gonul||0))[0];if(!kur)return false;
 try{bas({a:'sohbetAc',id:kur.id},'','kur');}catch(e){}if(S().sohbet){const b=bul(x=>/tanis|konus/i.test(x.d.k||''));if(b)bas(b.d,b.txt,'kur');}
 const w=F.kim('k:'+kur.id);if(!w){zorla('sohbet');return false;}const Tt=F.T(w.key);
 if(Tt.kus!==s.gun&&(Tt.sahne||F.sahneAc(w))){let g=0;while(Tt.sahne&&g++<30){const L=F.secenek(w);if(!L.length){Tt.sahne=null;break;}const x=R()<0.8?L.slice().sort((a,b)=>b.o.p-a.o.p)[0]:pick(L);T+=ZB+6;NAV.karar++;BAS.push({t:T,k:'kur:sec',tip:'karar',e:'sahne:kur',ne:'kur'});const r=F.sec(w,x.o);if(r==='sur')F.bolumAc(w);else break;}odulBak('kur');}
 if(process.env.DBG&&kur.gonul>=70)process.stderr.write('NK '+kur.gonul+' eksik='+JSON.stringify(NK&&NK.eksik(w))+' riza='+(NK&&NK.riza(w))+'\n');
 if(kur.gonul>=60&&!s.ev2&&!(s.kira&&s.kira.ev)){binaya('mulk');bas({a:'krl',t:'ev159',k:s.para>4000?'al':'kira'},'Ev kirala','kur');}
 if(kur.gonul>=70&&NK&&NK.eksik(w)&&s.para<300){zorla('sohbet');for(let i=0;i<3;i++)calis();return true;}
 if(kur.gonul>=70&&NK&&!NK.eksik(w)){if(!NK.riza(w))NK.huzur(w,R()<0.7);if(NK.riza(w)){const m=NK.sor(w,0);T+=ZB*4;if(m===''){s.dugun=null;}}}
 zorla('sohbet');makro('kur');odulBak('kur');return true;}
/* ---- tarzlar ---- */
const TUR={
 yeni(){/* yeni oyuncu: öğreticinin gösterdiği yerlere gider, sonra çarşıda dolaşır, ara sıra yola çıkar */
  const s=S();const L=dugmeler().filter(b=>!b.dis&&(b.d.b||b.d.a==='dunyayaCik'));if(R()<0.12&&s.mod!=='dunya'){git(pick(yakin(4)));return;}
  if(s.para<40){calis();return;}const b=pick(L);if(!b){dinlen();return;}bas(b.d,b.txt,'gez');let k=0;while(k++<3){if(MODAL()){sahneOyna();continue;}const M=dugmeler().filter(x=>!x.dis&&!(x.d.a&&NAVRE.test(x.d.a))&&!x.d.b&&!KAC.test(x.txt));if(!M.length)break;const x=pick(M);bas(x.d,x.txt,'gez');if(S().aktif)yuru();}
  if(R()<0.35)dinlen();makro('gez');},
 tuccar(){const s=S();if(s.para<60){calis();return;}if(!ticaret()){if(R()<0.5)calis();else{git(pick(yakin(3)));}}},
 arenaci(){const s=S();if(R()<0.85)arena();else calis();if(s.para>3000&&R()<0.05){binaya('banka');basBul(b=>/mevYatir/.test(b.d.k||''),'banka');}},
 gundelik(){calis();},
 seferci(){const s=S();const n=oy('orduSay()')||0;let nm=0;try{nm=O.oy('nam()');}catch(e){}if(nm<1||s.para<150){if(R()<0.7)arena();else calis();return;}
  if(n<(oy('cap()')||10)-5&&s.para>200){if(askerAl())return;}if(!haydutAvi())arena();},
 aile(){const s=S();if(s.es){if(s.para<60)calis();else if(!ticaret())calis();return;}if(s.para<60){calis();return;}if(!evlen())calis();else dinlen();}
};
/* ---- açılış: gerçek oyuncunun bastığı gibi ---- */
bas({a:'yeni'},'Yeni hayat','acilis');S().ad='Bot'+TOH;bas({a:'civ',i:String(TOH%6)},'','acilis');bas({a:'dogum',k:['bursa','venedik','moskova','tebriz','paris','krakow'][TOH%6]},'','acilis');bas({a:'kimlikIleri'},'','acilis');
for(let i=0;i<3;i++)bas({a:'secim',i:String(Math.floor(R()*3))},'','acilis');bas({a:'yer',y:'han'},'','acilis');bas({a:'basla'},'Başla','acilis');T+=60;/* açılış sineması ve rüya: geçilmezse ~2 dk; çoğu oyuncu yarısında geçer */
if(!S()||S().ekran!=='oyun'){O.yaz(JSON.stringify({hata:'başlamadı'}));process.exit(0);}
odulBak('basla');const OR=require('./ortak.js');if(process.env.DEFTER){try{S().ogr;OR.defterKur();}catch(e){}}
/* ---- döngü ---- */
const T0=O.gercek();let tur=0;const GUNIZ=[];let sonIz=-1;
const bitti=()=>YIL?S().gun>=YIL*372:dk()>=DK;
while(!bitti()&&tur++<60000&&O.gercek()-T0<(+process.env.SURE||600000)){const s=S();
 if(MODAL()){sahneOyna();continue;}if(s.aktif){yuru();continue;}
 const g0=s.gun,t0=T;try{TUR[TARZ]();}catch(e){TAKIL['tur:'+String(e.message).slice(0,60)]=(TAKIL['tur:'+String(e.message).slice(0,60)]||0)+1;}
 if(S().olum)sahneOyna();
 /* hedefler */const d=durum();hedef('para500',d.para>=500);hedef('para2000',d.para>=2000);hedef('para10k',d.para>=10000);hedef('nam1',d.nam>=1);hedef('nam2',d.nam>=2);hedef('nam3',d.nam>=3);hedef('ordu10',d.ordu>=10);hedef('ordu50',d.ordu>=50);hedef('mulk1',d.emlak+d.atolye+d.kervan>=1);hedef('evlilik',d.es>=1);hedef('gun30',d.gun>=30);hedef('gun100',d.gun>=100);hedef('yil1',d.gun>=372);hedef('ogrBitti',!oy('!!(S.rp229z&&!S.rp229serbest)'));
 /* ekranda hedef var mı: öğretici şeridi, görev, "yolun n/6" */
 const h=O.el('#app').innerHTML||'';const iz=Math.floor(dk()/5);if(iz!==sonIz){sonIz=iz;GUNIZ.push({dk:iz*5,gun:s.gun,para:Math.round(s.para),nam:d.nam,ordu:d.ordu,hedefVar:/Yolun \d\/\d|Görev|görev:|Hedef|Sıradaki|🎯/.test(h)?1:0});}
 if(S().gun===g0&&T===t0){T+=ZB;}}
/* ---- çözümleme ---- */
const SON=T;const fazlar=[['ilk10dk',0,600],['ilk1saat',600,3600],['orta',3600,3*3600],['gec',3*3600,1e9]];
function fazOzet(a,b){b=Math.min(b,SON);if(b<=a)return null;const O_=OLAY.filter(e=>e.t>=a&&e.t<b);const B_=BAS.filter(x=>x.t>=a&&x.t<b);
 /* ölü an: iki ödül/yenilik arasında 120 sn'den uzun boşluk */
 const ts=[a,...O_.map(e=>e.t),b];let olu=0,enUzun=0;for(let i=1;i<ts.length;i++){const gap=ts[i]-ts[i-1];if(gap>120)olu+=gap;enUzun=Math.max(enUzun,gap);}
 const M_=MAKRO.filter(m=>m.t>=a&&m.t<b);let seri=0,enSeri=0,enAd='',p=null;for(const m of M_){if(m.ad===p)seri++;else{seri=1;p=m.ad;}if(seri>enSeri){enSeri=seri;enAd=m.ad;}}
 const say={};M_.forEach(m=>say[m.ad]=(say[m.ad]||0)+1);const ust=Object.entries(say).sort((x,y)=>y[1]-x[1])[0]||['-',0];
 const tip={nav:0,onay:0,karar:0};B_.forEach(x=>tip[x.tip]++);const sure=(b-a)/60;
 const gun0=(OLAY.concat(B_).find(x=>x.t>=a)||{}).gun;
 return {dk:+sure.toFixed(1),basis:B_.length,basisDk:+(B_.length/sure).toFixed(1),odul:O_.filter(e=>!e.ev.includes('yeni')).length,yenilik:O_.filter(e=>e.ev.includes('yeni')).length,odulDk:+(O_.filter(e=>!e.ev.includes('yeni')).length/sure).toFixed(2),
  oluYuzde:Math.round(olu/(b-a)*100),enUzunBosluk_dk:+(enUzun/60).toFixed(1),grind:{enSeri,enAd,ustIs:ust[0],ustPay:M_.length?Math.round(ust[1]/M_.length*100):0},
  onayYuzde:B_.length?Math.round(tip.onay/B_.length*100):0,navYuzde:B_.length?Math.round(tip.nav/B_.length*100):0};}
const F={};for(const [ad,a,b] of fazlar){const o=fazOzet(a,b);if(o)F[ad]=o;}
const gunSaat=GUNIZ.length>1?GUNIZ.map((x,i)=>i?[x.dk,x.gun-GUNIZ[i-1].gun]:null).filter(Boolean):[];
const odulTur={};OLAY.forEach(e=>e.ev.forEach(k=>odulTur[k]=(odulTur[k]||0)+1));
const BG={};{let p=0;for(const x of BAS){const c=(x.ne||'').replace(/^sahne:/,'s:');const o=BG[c]=BG[c]||{bas:0,sn:0};o.bas++;o.sn+=x.t-p;p=x.t;}for(const k in BG)BG[k].sn=Math.round(BG[k].sn);}
const s=S();const sonuc={baglam:BG,enerjiDuvar:Object.entries(ETKISIZ).filter(([k])=>/Enerjin/.test(k)).reduce((a,[,v])=>a+v,0),tarz:TARZ,toh:TOH,el:EL,hiz:HIZ,oyuncuDk:+dk().toFixed(0),oyunGun:s.gun,yil:+(s.gun/372).toFixed(2),para:Math.round(s.para),nam:oy('nam()'),ordu:oy('orduSay()'),
 basis:BAS.length,bekleme_dk:+(BEKLE/60).toFixed(1),faz:F,hedef:HEDEF,odulTur,sahne:SAHNE,takil:TAKIL,etkisiz:Object.fromEntries(Object.entries(ETKISIZ).sort((a,b)=>b[1]-a[1]).slice(0,12)),bildirim:{toast:O.oy('globalThis.__bt||0'),gunluk:(O.oy('globalThis.__bg')||[]).length},
 gunIzi:GUNIZ.filter((x,i)=>i%3===0).map(x=>[x.dk,x.gun,x.para,x.hedefVar]),makro:(()=>{const o={};MAKRO.forEach(m=>{const x=o[m.ad]=o[m.ad]||{n:0,sn:0};x.n++;x.sn+=m.sure;});for(const k in o)o[k].sn=Math.round(o[k].sn/o[k].n);return o;})(),hata:O.HATA,cerr:O.CERR,sn:Math.round((O.gercek()-T0)/1000)};
if(process.env.DEFTER)sonuc.defter=OR.defterOzet(25);
if(process.env.DOK){require('fs').writeFileSync(process.env.DOK,JSON.stringify({BAS,OLAY,MAKRO,GUNIZ}));}
O.yaz(JSON.stringify(sonuc));
