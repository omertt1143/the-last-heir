/* KÖYDEN ŞEHRE, ŞEHİRDEN DEVLETE (window.__sk99; LISTE.md 9.5 ikinci parça, Ömer, 1 Ocak 2027: "Sıradakileri yap").
   Durum köyünkindedir: S.ky99.sehir {g: şehir olduğu gün, b: büyüklük, ad, yer: toprak türü} ve S.ky99.tore [a,b,c] (kendi devletinin töresi).
   · Kasaba (oyun_99_koykur) şartları tutunca köy gerçek bir şehir olur: CITIES, CITY_EK, KOYLER, HANLAR… tablolarına ANAHTAR (zkoy) satırı girer, gerisini oyunun kendisi yapar
     (pazar, han, vergi, garnizon, kervan, kuşatma). Anahtar z ile başlar ki adına göre sıralanan listelerde ötekilerin sırası kaymasın.
   · Tablolar her açılışta boştur: senk() şehri koyar, başka kayda ya da yeni hayata geçilince kaldırır. Kayıt okunmadan önce de konur (yukle sarması), yoksa kaydın pazarı tabloda olmayan şehre bakar.
   · Kendi kurduğun şehir TOHUM gün ayakta kalınca devlet kurmak için üç şehir aranmaz, o yeter (gerek()). Böyle kurulan devletin töresi üç soruyla belirlenir; etkisi bütün şehirlerindedir (CRP).
   · Köy bir kez kurulur kuralı sürer: şehir düşerse geri almak fetihtir, yenisi kurulmaz. Zar yoktur. Sınama kaynak/test/sehirkur99.py. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__sk99||typeof CITIES==='undefined'||typeof CITY_EK==='undefined')return;
const KEY='zkoy',SART={para:12000,asker:60,il:30},TOHUM=180;
const D=s=>(s=s||(typeof S!=='undefined'&&S))&&s.ky99&&s.ky99.sehir?s.ky99:null,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const fm=n=>Math.round(n).toLocaleString('tr-TR'),uz=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const temiz=t=>String(t||'').replace(/[<>&"'`\\/]/g,'').replace(/\s+/g,' ').trim();
/* toprağın verdiği mallar, köy adları ve şehrin tanımı */
const YER_={
 irmak:{koy:[['bugday','Kıyı tarlaları'],['balik','Sazlık'],['yun','Karşı yaka']],tip:'nehir',yer:'ırmağın dirseğinde'},
 orman:{koy:[['kereste','Büyük orman'],['kurk','Avcı kulübeleri'],['bugday','Açma tarlası']],tip:'ova',yer:'ormanın eteğinde'},
 dag:{koy:[['demir','Eski ocak'],['yun','Yayla'],['kereste','Çamlık']],tip:'dag',yer:'dağın eteğinde'},
 yol:{koy:[['deri','Tabakçı'],['bugday','Yol üstü'],['yun','Ağıllar']],tip:'ova',yer:'yolların kesiştiği yerde'},
 ova:{koy:[['bugday','Büyük tarla'],['uzum','Bağlık'],['deri','Mera']],tip:'ova',yer:'açık ovanın ortasında'}};
const KARA=r=>{try{return !DENIZ_YOL.includes(yolAnahtar(r[0],r[1]));}catch(e){return true;}};
const yakin=P=>Object.keys(CITIES).filter(c=>c!==KEY).sort((a,b)=>uz(CITIES[a],P)-uz(CITIES[b],P));
let imza='';
const kopya=v=>JSON.parse(JSON.stringify(v));
function koy(d){const im=[d.x,d.y,d.sehir.ad,d.sehir.b].join('|');if(CITIES[KEY]&&CITY_EK[KEY]&&HANLAR[KEY]&&imza===im&&ROADS.some(r=>r[0]===KEY))return false;
  kaldir(1);const Y=YER_[d.sehir.yer]||YER_.ova,L=yakin(d),B=L.find(c=>CITY_EK[c].kul===d.kul)||L[0],ll=XY2LL(d.x,d.y),ad=d.sehir.ad;
  CITIES[KEY]={ad,lon:ll[0],lat:ll[1],x:d.x,y:d.y};
  CITY_EK[KEY]={b:d.sehir.b,lord:S&&S.ad||'Bey',unvan:'Bey',not:'İlk kazığını sen çaktın.',kul:d.kul};
  const O={osm:['Hamza','Bey'],saf:['Murad','Han'],kir:['Mansur','Mirza'],mos:['İvan','Voyvoda'],leh:['Jan','Starosta'],alm:['Konrad','Vogt'],fra:['Guillaume','Vali'],ita:['Lorenzo','Podesta'],ven:['Marco','Rektör']}[d.kul]||['Hamza','Bey'];ORIJ_LORD[KEY]={lord:O[0],unvan:O[1]};
  KOYLER[KEY]=Y.koy.filter(k=>MALLAR[k[0]]).map(k=>k.slice());if(!KOYLER[KEY].length)KOYLER[KEY]=[['bugday','Büyük tarla']];
  SEHIR_GORUNUM[KEY]={tip:Y.tip,kubbe:(SEHIR_GORUNUM[B]||{}).kubbe||'#8a6a3a',yer:CITIES[L[0]].ad+' yakınlarında, '+Y.yer};
  HANLAR[KEY]=['Dört Keçi Hanı',{osm:'Satılmış',saf:'Gulam',kir:'Seyit',mos:'Yefim',leh:'Wojtek',alm:'Lutz',fra:'Perrin',ita:'Beppe',ven:'Zorzi'}[d.kul]||'Satılmış'];
  SEHIR_YERLESIM[KEY]=kopya(SEHIR_YERLESIM[B]||SEHIR_YERLESIM.konya);
  /* en yakın iki kara komşusuna yol: kervanlar buradan geçer */
  let n=0;for(const c of L){if(n>=2||uz(CITIES[c],d)>45)break;if(!ROADS.some(r=>r.includes(c)&&KARA(r))&&n)continue;ROADS.push([KEY,c]);n++;}if(!n)ROADS.push([KEY,L[0]]);
  try{const A=window.__anit99;if(A&&A.T&&!A.T[KEY])A.T[KEY]=A.T[B];}catch(e){}
  imza=im;return true;}
function kaldir(ic){let v=!!CITIES[KEY];[CITIES,CITY_EK,KOYLER,SEHIR_URETIM,SEHIR_GORUNUM,HANLAR,SEHIR_YERLESIM,ORIJ_LORD].forEach(T=>{delete T[KEY];});for(let i=ROADS.length-1;i>=0;i--)if(ROADS[i][0]===KEY||ROADS[i][1]===KEY)ROADS.splice(i,1);imza='';try{if(window.__anit99&&__anit99.T)delete __anit99.T[KEY];}catch(e){}if(!ic&&v)harita();return v;}
function harita(){try{if(window.__gl29api&&__gl29api.yenile)__gl29api.yenile();}catch(e){if(window.console)console.error('sk99h',e);}}
function senk(s){const d=D(s);if(d){if(koy(d))harita();}else if(CITIES[KEY])kaldir();}
/* kayıt okunmadan önce */
{const _y=yukle;yukle=function(){try{if(!CITIES[KEY]){let r=null;for(const k of [typeof KAYIT!=='undefined'&&KAYIT,typeof YEDEK!=='undefined'&&YEDEK]){if(!r&&k)r=localStorage.getItem(k);}if(!r&&typeof BULUT!=='undefined')r=BULUT.yedekJ;if(r&&r.includes('"'+KEY+'"')){const k=JSON.parse(r);if(D(k))senk(k);}}}catch(e){if(window.console)console.error('sk99y',e);}
  const k=_y.apply(this,arguments);return k;};}
{const _f=fresh;fresh=function(){if(CITIES[KEY])kaldir();return _f.apply(this,arguments);};}
{const _r=render;render=function(){try{if(S&&S.ekran==='oyun')senk();}catch(e){if(window.console)console.error('sk99',e);}const x=_r.apply(this,arguments);try{if(toreGerek()&&!S.ky99.ts&&window.__pn99&&__pn99.bos()){S.ky99.ts=1;toreAc();}}catch(e){if(window.console)console.error('sk99t',e);}return x;};}
/* ---------- köyden şehre ---------- */
function sartlar(){const k=window.__ky99,K=k&&k.K,d=S.ky99,L=[];if(!K||!d)return L;const SE=k.SEH,c=yakin(d)[0],ben=sahipOf(c)==='oyuncu',il=Math.round((S.lordIliski||{})[c]||0);
  const e=k.sehirSart();e.forEach(x=>L.push(x));
  L.push([ben?CITIES[c].ad+' zaten senin':CITIES[c].ad+' beyiyle ilişki '+SART.il+' (şimdi '+il+')',ben||il>=SART.il]);L.push(['kesende '+fm(SART.para)+' akçe',S.para>=SART.para]);L.push(['sura çıkacak '+SART.asker+' askerin',orduSay()>=SART.asker+5]);return L;}
function sehirOl(){const k=window.__ky99,K=k&&k.K,d=S.ky99;if(!K||!d||d.sehir||!sartlar().every(a=>a[1]))return false;
  const icinde=k.orada(),c0=yakin(d)[0],kis=K.p.reduce((a,q)=>a+(q&&q.t==='kisla'&&!q.y?q.l:0),0),ad=temiz(K.ad)||'Yeni Şehir';
  const say=Object.keys(CITIES).some(c=>CITIES[c].ad===ad);S.para-=SART.para;askerKayip(SART.asker,1);k.ode(k.SEH.b);const kasa=Math.max(0,K.akce);S.para+=kasa;K.akce=0;
  d.sehir={g:S.gun,b:1,ad:say?'Yeni '+ad:ad,yer:K.yer};d.bsk=null;d.konu=null;d.kut=0;if(YER.koyum)delete YER.koyum;if(S.hedefYer==='koyum')S.hedefYer=null;
  koy(d);S.pazar[KEY]={};for(const g in MALLAR)S.pazar[KEY][g]=Math.max(3,hedef(KEY,g)*(uretimi(KEY,g)>0?1.5:.6));
  const e0=sahipOf(c0),eski=e0==='oyuncu'?d.kul:e0;S.sahip=S.sahip||{};S.mulk=S.mulk||{};S.sahip[KEY]='oyuncu';S.mulk[KEY]={garnizon:SART.asker+20+20*kis,vergi:'orta',huzur:cl(Math.round(K.huzur),50,90),vali:null,alinan:S.gun,eski,eskiLord:ORIJ_LORD[KEY].lord};S.lordIliski[KEY]=100;
  if(icinde){S.poz218=null;S.sehir=KEY;S.mod='dunya';S.panel=null;}
  try{kisilerKur();}catch(e){}lordUygula();itibarEkle(Math.round(150/namBolen())+50);
  const m=`🏰 ${S.ad}, boş toprağa kazık çakıp bir şehir kurdu: ${d.sehir.ad}.`;akisEkle(m,'oyuncu');gunlukYaz(m);try{hikayeKontrol();}catch(e){}
  harita();return kasa;}
/* ---------- zaman: şehir kendiliğinden büyür ---------- */
const BUY={gun:360,huzur:60,gar:80};
{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{const d=D(),M=d&&S.mulk&&S.mulk[KEY];
   if(M&&S.gun%7===0){const f=tore('h');if(f)Object.keys(S.mulk).forEach(c=>{S.mulk[c].huzur=cl(S.mulk[c].huzur+f,0,100);});
    if(d.sehir.b<2&&S.gun-d.sehir.g>=BUY.gun&&M.huzur>=BUY.huzur&&M.garnizon>=BUY.gar){d.sehir.b=2;koy(d);lordUygula();harita();window.__pn99&&__pn99.haber(`🏰 ${d.sehir.ad} surlarının dışına taştı. Yeni mahalle kuruldu, vergisi de arttı.`);}}
   if(M&&!S.devlet&&!d.dh&&gerek()===1){d.dh=1;window.__pn99&&__pn99.haber(`🏳 ${d.sehir.ad} ayakta kaldı. Artık tek başına kendi devletini ilan edebilirsin: Krallık › Devlet kur.`);}}catch(e){if(window.console)console.error('sk99g',e);}return r;};}
/* ---------- devlet ve töre ---------- */
const sahibim=()=>{const d=D();return !!(d&&S.mulk&&S.mulk[KEY]&&sahipOf(KEY)==='oyuncu');},gerek=()=>sahibim()&&S.gun-S.ky99.sehir.g>=TOHUM?1:3;
/* her cevap: [söz, ne yapar, g gelir çarpanı, x gider çarpanı, s savunma çarpanı, h haftalık huzur] */
const TORE=[
 {s:'Toprak kimindir?',n:'Kâtip boş defterin ilk sayfasını açtı. “İlk satırı sen yazarsın, sonra herkes ona göre kavga eder.”',c:[
  ['İşleyenin',{h:2,g:.95},'Köylüler sınır taşlarını kendi elleriyle dikti. İki gün sürdü, yarısı şakaydı.'],
  ['Beyin',{g:1.12,h:-1},'“Kısa cümle” dedi kâtip, yazarken başını kaldırmadı.'],
  ['Onu koruyanın',{s:1.12,g:.97},'Bölükbaşı deftere ilk defa dikkatle baktı.']]},
 {s:'Gece kapıya gelene ne yapılır?',n:'Kapıcı da çağrılmıştı. Cevabı en çok o merak ediyordu.',c:[
  ['Kapı açılır',{g:1.08,s:.94},'Kervancılar bunu üç gün içinde duydu. Dördüncü gece altı deve geldi.'],
  ['Sabahı bekler',{s:1.1},'Kapıcı rahatladı. Dışarıdakine bir battaniye atılması da yazıldı, küçük harfle.'],
  ['Önce adı sorulur',{h:1,s:1.04},'O günden sonra kapıcı şehirdeki herkesin adını bildi, yarısınınkini yanlış.']]},
 {s:'Suçlu kime hesap verir?',n:'Kalem durdu. Dışarıda biri ekmek çaldığını bağırarak inkâr ediyordu.',c:[
  ['Yaşlılara',{h:2,x:1.05},'Yaşlılar ekmeği çalana ekmek yaptırdı. Kötü yaptı, cezası buymuş.'],
  ['Bana',{x:.9,h:-1},'Muhafızların yarısına iş kalmadı. Senin sabahların kalabalıklaştı.'],
  ['Yazılı kanuna',{g:1.05},'Kâtip kanunu kapıya astı. İlk gün okuma bilen biri arandı.']]}];
const AD={g:'vergi geliri',x:'şehir gideri',s:'savunma'};
const neYapar=e=>Object.keys(e).map(k=>k==='h'?'huzur haftada '+(e.h>0?'+':'−')+Math.abs(e.h):AD[k]+' '+(e[k]>1?'+%':'−%')+Math.round(Math.abs(e[k]-1)*100)).join(', ');
function tore(k){const d=D(),t=d&&d.tore;if(!t||!S.devlet)return k==='h'?0:1;let v=k==='h'?0:1;t.forEach((i,n)=>{const e=TORE[n].c[i];if(!e||e[1][k]==null)return;if(k==='h')v+=e[1].h;else v*=e[1][k];});return v;}
const CRP=k=>tore(k);
{const a=mulkGelir;mulkGelir=function(){return Math.round(a.apply(this,arguments)*CRP('g'));};const b=sehirGider;sehirGider=function(){return Math.round(b.apply(this,arguments)*CRP('x'));};const c=mulkSavunma;mulkSavunma=function(){return Math.round(c.apply(this,arguments)*CRP('s'));};}
const toreGerek=()=>{const d=D();return !!(d&&S.devlet&&S.devlet.sk&&!d.tore);};
function toreAc(){const P=window.__pn99;if(!P)return;let sec=[],son='';
  P.ac(()=>{const d=D();if(!d||!S.devlet)return '';const t=d.tore;
   if(t)return P.bas('📜 '+P.es(S.devlet.ad)+' töresi','Bütün şehirlerinde geçer')+(son?'<p class="s">'+P.es(son)+'</p>':'')+t.map((i,n)=>'<p><b>'+P.es(TORE[n].s)+'</b><br>'+P.es(TORE[n].c[i][0])+': '+P.es(neYapar(TORE[n].c[i][1]))+'.</p>').join('')+P.dug([['','x','','✔','Deftere geçti','kapat','iy']]);
   const q=TORE[sec.length];return P.bas('📜 Devletin töresi','Soru '+(sec.length+1)+' / 3, sonra değişmez')+(son?'<p class="s">'+P.es(son)+'</p>':'')+'<p>'+P.es(q.n)+'</p><p><b>'+P.es(q.s)+'</b></p>'+P.dug(q.c.map((c,i)=>['','c',i,['🌾','⚖','🛡'][i],P.es(c[0]),P.es(neYapar(c[1]))]));},
  (k,v)=>{if(k!=='c')return;const q=TORE[sec.length];if(!q||!q.c[+v])return;son=q.c[+v][2];sec.push(+v);if(sec.length===3){S.ky99.tore=sec.slice();gunlukYaz('📜 '+S.devlet.ad+' töresi yazıldı: toprak '+TORE[0].c[sec[0]][0].toLocaleLowerCase('tr')+', kapı “'+TORE[1].c[sec[1]][0].toLocaleLowerCase('tr')+'”, hüküm '+TORE[2].c[sec[2]][0].toLocaleLowerCase('tr')+'.');}});}
if(typeof document!=='undefined'&&document.addEventListener)window.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sk99]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();toreAc();},true);
window.__sk99={KEY,SART,TOHUM,TORE,BUY,senk,sartlar,sehirOl,gerek,sahibim,tore,toreAc,toreGerek,neYapar,yakin,ilan(){if(sahibim()&&gerek()===1)S.devlet.sk=1;}};
})();
