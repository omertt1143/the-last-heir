/* DÜELLO EKRANI (çerçeve içi): çizer, dokunuşu motora iletir. Kural yok; sayılar ve sonuç parent.__d3b'den (oyun_99_duello3b.js) gelir, oraya döner. */
{
const $=i=>document.getElementById(i),sakin=matchMedia('(prefers-reduced-motion:reduce)').matches,P=parent.__d3b;
/* o: kendiliğinden blok, ok: yön oku, hal: doğru an halkası; üçü Ayarlar › Oynanış'tan gelir (oyun_35), burada yalnız okunur. n: kaçıncı dövüş, y/y2: anlatım görüldü */
const A={o:false,ok:true,hal:true,n:0},ayarOku=()=>{try{Object.assign(A,JSON.parse(localStorage.tlh_d3b||'{}'));}catch(e){}};ayarOku();
const sakla=()=>{const {n,y,y2}=A;ayarOku();Object.assign(A,{n,y,y2});try{localStorage.tlh_d3b=JSON.stringify(A);}catch(e){}};
let SH=null,d=null,v=null,durdu=true,onceki=0,kip='',W=0,H=0,sozT=0,kiz=0,gorunur=true,son=null;
const goster=k=>{kip=k;for(const x of['dovus','yardim','mola'])$(x).hidden=!(x===k||(x==='dovus'&&(k==='mola'||k==='son')));};
const cev=s=>window.__dil&&window.__dil.cevir?window.__dil.cevir(s):s;
/* ses: dosyalar oyunun kendi efektleridir, baştan çözülür */
let SX=null;const SB={};function sesAc(){if(SX){SX.resume&&SX.resume();return;}try{SX=new (window.AudioContext||window.webkitAudioContext)();for(const k of['hasar','kalkan','kilic','kilic_cek'])fetch((window.SESYOL||'../ses/efekt/')+k+'.mp3').then(r=>r.arrayBuffer()).then(b=>SX.decodeAudioData(b,x=>{SB[k]=x;},()=>{})).catch(()=>{});}catch(e){}}
const cal=(k,g_=.6)=>{const s=P.ses();if(!SX||!SB[k]||!s)return;if(v.yumruk&&k!=='hasar'){k='hasar';g_*=.5;}const a=SX.createBufferSource(),g=SX.createGain();a.buffer=SB[k];g.gain.value=g_*s;a.connect(g).connect(SX.destination);a.start();};
addEventListener('pointerdown',sesAc,{capture:true});
function olcu(){const o=$('oyun');W=o.clientWidth;H=o.clientHeight;if(SH&&W&&H)SH.olcu(W,H);}
function soz(s,ms=900){$('soz').textContent=v&&v.yumruk?s.replace(/Kılıçlar/g,'Yumruklar').replace(/Kılıcın/g,'Yumruğun').replace(/kılıcından/g,'ellerinden').replace(/kılıcın/g,'yumruğun'):s;sozT=ms;}
const YON={sol:'Soldan',sag:'Sağdan',tepe:'Tepeden'};
function olay(e,o={}){const h=o.hat;SH.olay(e,o,d||this);
 if(e==='vurdu'){cal('hasar',.55);P.tit(25);if(o.n>=1.9)soz('Ağır darbe!');else if(o.kesti)soz('Saldırısını kestin!');P.durum(d);}
 else if(e==='kalkan'){cal('kalkan');P.tit(15);soz(d&&d.duz>1?'Hep düz vuruyorsun, okudu':'Yönünü gördü, blokladı');}
 else if(e==='carpisma'){cal('kilic',1);P.tit([25,15,25]);soz('Kılıçlar çarpıştı!');}
 else if(e==='celme'){cal('kilic',.9);P.tit([20,20,40]);soz('Tam anında! Sersemledi, vur!',1100);cal('kilic_cek',.6);P.bloklandi(d);}
 else if(e==='blok'){cal('kilic',.5);P.tit(20);soz(d&&d.p.oto?'Blokladın, şimdi vur!':'Erken blok, korundun',700);P.bloklandi(d);}
 else if(e==='yara'){kiz=1;cal('hasar',.9);P.tit([50,30,60]);soz(YON[h]+(o.tur==='acele'?' yedin, blok kaldırmadın':o.tur==='yanlis'?' geldi, başka yanı kapatmıştın':' yedin'),1000);const s=P.durum(d);if(s)soz(s,1200);}
 else if(e==='aldat')soz('Aldattı, yön değiştirdi!',600);
 else if(e==='bosa')soz(o.kim==='ben'?'Geri sıçradı, boşa gitti':'Boşa savurdu, yüklen!',700);
 else if(e==='vazgec')soz('Saldırısından döndü',500);
 else if(e==='nefessiz'){$('nefesk').classList.add('az');setTimeout(()=>$('nefesk').classList.remove('az'),300);soz('Nefesin yetmiyor',600);}
 else if(e==='kirik'){cal('kalkan',.9);P.tit([60,30,60]);soz('Bloğun kırıldı, sersemledin!',950);}
 else if(e==='sersem'){soz(o.kirik?'Bloğu kırıldı, vur!':'Dengesi bozuldu, vur!',950);cal('kilic',.8);}
 else if(e==='bitti'&&o.zafer&&v.zincir){zinDustu();}
 else if(e==='bitti'){const x=d;son=x;joyBirak();$('oyun').classList.add('sade');setTimeout(()=>{if(son!==x||d!==x)return;durdu=true;$('soz').textContent='';if(o.zafer&&v.karar){kip='karar';$('karar').hidden=false;return;}son=null;kip='son';P.bitti(o.zafer,x);},o.zafer&&!v.saf?1500:1300);}}
/* ZİNCİR: düşenin yerini sıradaki alır; can ve nefes taşınır. Hepsi düşene, sen düşene ya da çekilene dek sürer */
let ZB=0;const zinSay=()=>{const z=v.zincir;if(P.kalan){const q=P.kalan();z.n=z.i+Math.max(0,q.n);z.reissiz=!q.reis;}return z.n-z.i;};const ERAD={er:'Düşman eri',kalkan:'Kalkanlı er',usta:'Eli ağır er',reis:'Düşman beyi'},zk=i=>{const z=v.zincir;let K=zincirKisi(i,z.n,z.zor);if(z.reissiz&&K.tur==='reis')K=zincirKisi(i,i+2,z.zor);/* er: karşıdaki haydut değil, bir beyin ordusu */if(z.er)K.ad=K.R.ad=ERAD[K.tur];return K;};
function zinMotor(K,can,nef){const g=zincirGuc(v.beceri);v.gerek=v.kalan=K.gerek;d=new Duello(K.R,{beceri:v.beceri,silah:v.silah,oto:A.o,gerek:K.gerek,kalan:K.gerek,can,canMax:v.canMax,vurus:g.vurus,carp:g.carp,kalkan:v.kalkan},olay);d.nefes=nef;zincirAyar(d,K);zincirYorgun(d,v.zincir.yor||0,v.beceri);}
function zinYaz(){const z=v.zincir,K=z.K,kl=z.n-z.i;$('rad').innerHTML='';$('rad').append(K.ad,Object.assign(document.createElement('small'),{textContent:kl>1?`arkasında ${(kl-1)*(z.per||1)} kişi var`:'sonuncusu'}));$('pul').innerHTML='<i></i>'.repeat(K.gerek);$('pul').dataset.k='';}
function zinDustu(){const z=v.zincir,n=++ZB,y0=zincirYor(z.yor||0,v.beceri);z.i++;z.yor=(z.yor||0)+1;const y1=zincirYor(z.yor,v.beceri),yoruldu=!y0&&y1>0||y0<.6&&y1>=.6;if(P.dustu)P.dustu(z.i);zinSay();cal('hasar',.8);P.tit([40,20,60]);if(z.i>=z.n){soz('Hepsi yerde!',2500);joyBirak();$('oyun').classList.add('sade');const x=d;setTimeout(()=>{if(n!==ZB)return;durdu=true;kip='son';SH.zinBit();P.bitti(true,x,z.i);},1900);return;}
 soz(yoruldu?(z.tek?'Kolun yoruldu, çekilmeyi düşün':'Kolun yoruldu, ordunun başına dön de dinlen'):z.i%5===0?z.i+' kişi devirdin!':'Yerde, sıradaki geliyor!',yoruldu?1800:900);setTimeout(()=>{if(n!==ZB||!v.zincir)return;const K=z.K=zk(z.i),can=d.can,nef=Math.min(100,d.nefes+30);SH.gelsin(K.model,K.tur==='kalkan'||K.tur==='reis',z.n-z.i);zinMotor(K,can,nef);zinYaz();if(K.tur==='reis'){soz('Reisleri geliyor!',1600);cal('kilic_cek',.8);}},430);}
/* dövüşçüler, resimleri ve yerin dokusu önceden iner; hiçbiri hazır olmadan sahne açılmaz */
const ZM=['hay','orm','dag'];function zinHazirla(n){const M=ZM.slice(0,Math.min(3,n||20));if((n||20)>4)M.push('bey');return Promise.all([indir('ben'),...M.map(m=>indir(m).then(()=>Promise.all(['kareli','kabart','metal','alfa','ten','ten_k'].map(k=>new Promise(o=>{const i=new Image();i.onload=i.onerror=o;i.src='k/'+m+'_'+k+'.webp'+KV;})))))]);}
function zinBasla(x){ayarOku();const n=++SIRA,z=x.zincir;v=x;durdu=true;son=null;d=null;z.i=z.yor=0;ZB++;return zinHazirla(z.n).then(async()=>{if(n!==SIRA)return;sahneAc();
 SH.zinBit();SH.a=new Dovuscu();SH.a.gk.set(-.5,.5,.72).normalize();SH.va=null;SH.pozA='gard';SH.dus=0;SH.bit=null;SH.sars=0;SH.don=.4;SH.don0=undefined;SH.saf=false;SH.manga([]);SH.ben.KG.visible=true;SH.bos=SH.yum=false;const K=z.K=zk(0);await Promise.all([SH.zinYukle(z.n>4?[...ZM,'bey']:ZM.slice(0,z.n)),SH.yerKur(x.yer)]);if(n!==SIRA)return;
 SH.zinBasla(K.model,K.tur==='kalkan',z.n);zinMotor(K,x.can,100);zinYaz();$('jkad').textContent='Kılıç';$('jb').firstElementChild.textContent='Blok';kiz=0;$('oyun').classList.remove('sade');$('karar').hidden=true;joyBirak();$('birak').textContent=z.geri||'Çadıra dön';$('birak').hidden=!!z.ordu;$('ordu').hidden=!z.ordu;$('ordu').textContent=z.tek?'Meydana dön':'Ordunu yönet';if(!A.y)goster('yardim');else ac();});}
/* karar: seçilen sahne oynanır, sonuç ondan sonra oyuna yazılır. Son darbeyi ve uzatılan eli oyuncu yapar; beklerse kendiliğinden olur */
let KR='',krT=0;$('karar').onclick=e=>{const b=e.target.closest('button');if(!b||kip!=='karar')return;KR=b.dataset.k;$('karar').hidden=true;kip='sahne';krT=0;SH.sonSec(KR);joyBirak();
 if(KR==='oldur'){$('jk').classList.add('ac');soz('Sağ çubuğu yukarı it, sonra bırak',9000);}else if(KR==='af'){$('jb').classList.add('ac');$('jb').firstElementChild.textContent='Elini uzat';soz('Sol çubuğu yukarı it, elini uzat',9000);}else soz('Ellerini arkasına bağladın',1700);};
function sahneYap(){if(SH.sonYap()){$('jk').classList.remove('ac');$('jb').classList.remove('ac');joyBirak();soz('',0);$('soz').textContent='';if(KR==='oldur')cal('kilic_cek',.7);}}
function sahneKare(ms){krT+=ms;if(krT>6500&&SH.sn&&SH.sn.ev===1&&KR!=='esir'){if(KR==='oldur')SH.sonGer(true);if(krT>7200)sahneYap();}if(SH.sonBitti()){kip='son';const x=son;son=null;P.bitti(true,x,KR);}}
const sonSes=e=>{if(e==='darbe'){cal('hasar',1);cal('kilic',.5);P.tit([70,30,90]);kiz=.35;}else if(e==='yere'){cal('hasar',.35);P.tit(30);}else if(e==='tuttu'){P.tit(25);soz('Ayağa kalk!',1300);}else if(e==='kilic')cal('kilic',.45);};
/* ana oyun çağırır: yeni dövüş */
let SIRA=0;const sahneAc=()=>{if(!SH){SH=new Saha($('uc'));SH.sonSes=sonSes;olcu();}};
function basla(x){if(x.zincir)return zinBasla(x);ayarOku();const n=++SIRA;v=x;durdu=true;son=null;d=null;
 return Promise.all([indir('ben').then(()=>P.ilerle(.45)),indir(x.model).then(()=>P.ilerle(.75))]).then(()=>{if(n!==SIRA)return;sahneAc();
  SH.zinBit();$('ordu').hidden=true;const de=x.saf&&x.saf.i>0&&SH.saf,don=SH.don;SH.saf=!!x.saf;/* çizilen son kare, yeni rakibin resimleri inene kadar durur */
  SH.yeni({model:x.model,k:x.model,renk:0xd9c7a0,egri:true,yumruk:x.yumruk,silahsiz:x.silahsiz||x.yumruk});if(de){SH.don=don;SH.don0=undefined;SH.ara=3.3;}else SH.donM=SH.don;SH.manga(x.saf?x.saf.bek:[],de);return Promise.all([SH.dolu(),SH.yerKur(x.yer)]).then(()=>{if(n!==SIRA)return;P.ilerle(1);/* perde kalkmadan derlenir, ilk hamlede takılmaz */SH.R.compile(SH.S,SH.C);if(de){const a=$('uc');a.style.transition='none';a.style.opacity=.15;requestAnimationFrame(()=>{a.style.transition='opacity .35s';a.style.opacity=1;});}
  if(x.saf&&x.saf.sonra)indir(x.saf.sonra).then(()=>resimler(x.saf.sonra)).catch(()=>{});$('birak').textContent=x.saf?x.saf.geri:'Teslim ol';
  kurMotor();$('rad').textContent=x.ad;$('jkad').textContent=x.yumruk||x.silahsiz?'Yumruk':'Kılıç';
  /* darbe pulları: çoksa tek çubuk */const g=Math.ceil(x.gerek);$('pul').innerHTML=g>18?'<div class="cubuk" style="flex:1"><i style="flex:none;border:0;border-radius:0"></i></div>':'<i></i>'.repeat(g);$('pul').dataset.k='';
  $('jb').firstElementChild.textContent='Blok';kiz=0;$('oyun').classList.remove('sade');$('karar').hidden=true;$('jk').classList.remove('ac');$('jb').classList.remove('ac');joyBirak();$('birak').hidden=x.ogr;if(!A.y2){goster('yardim');}else ac();});});}
function kurMotor(){const x=v;d=new Duello(x.R,{beceri:x.beceri,silah:x.silah,talim:x.ogr,oto:A.o,gerek:x.gerek,kalan:x.kalan,can:x.can,canMax:x.canMax,vurus:x.vurus,carp:x.carp,pencere:x.pencere,goz:x.goz,kalkan:x.kalkan},olay);}
function ac(){goster('dovus');A.n++;sakla();soz('Gözünü kılıcından ayırma',1300);cal('kilic_cek');durdu=false;onceki=performance.now();}
/* tek döngü; telefon yetişemezse çözünürlük kendiliğinden düşer */
let yavas=0,say=0;
function dongu(z){requestAnimationFrame(dongu);const ham=z-onceki;onceki=z;if(window.__elle||!gorunur||!SH)return;kare(Math.min(150,ham));if(ham<200){yavas+=ham;if(++say===45){if(yavas/45>23)SH.hafiflet();yavas=say=0;}}}
function kare(ms){if(!d||kip==='mola'||kip==='yardim'||document.hidden)return;for(let q=ms;q>0;q-=34){const p=Math.min(34,q);if(!durdu){joyTut();if(!SH.gel)d.adim(p);}SH.adim(p/1000,d);}if(kip==='sahne')sahneKare(ms);SH.ciz(ms/1000,sakin,false);gosterge(ms/1000);}
function gosterge(s){const r=d.r,p=d.p,hz=r.dur==='kur',u=hz?r.t/r.T:0;let y='';if(A.ok&&!d.son&&hz&&u>=d.B.ok)y=r.hat+' var';if($('yon').getAttribute('class')!==y)$('yon').setAttribute('class',y);
 kiz=Math.max(0,kiz-s*2);$('kizar').style.opacity=Math.max(kiz,d.can<d.canMax*.3?.45:0);
 $('can').style.transform=`scaleX(${d.can/d.canMax})`;$('nefes').style.transform=`scaleX(${d.nefes/100})`;$('denge').firstElementChild.style.transform=`scaleX(${d.r.agir?Math.max(0,1-d.r.t/d.r.T):d.denge/100})`;$('denge').style.opacity=d.r.agir||d.denge>0?1:0;
 /* doğru an halkası: darbe yaklaştıkça çubuğa doğru kapanır, değdiği an altın olur; o an kaldırılan blok sersemletir */const kal=r.T-r.t,pn=d.B.pencere,ah=$('an'),ag=A.hal&&hz&&!d.son&&!d.o.oto&&!(p.blok===r.hat&&d.z-p.bz>pn);ah.style.opacity=ag?1:0;if(ag){ah.className=kal<=pn?'simdi':'';ah.style.transform=`scale(${kal<=pn?1:1+Math.min(1,(kal-pn)/620)*.85})`;}
 if($('pul').dataset.k!=d.kalan){$('pul').dataset.k=d.kalan;const c=$('pul').querySelector('.cubuk i');if(c)c.style.transform=`scaleX(${d.kalan/d.gerek})`;else [...$('pul').children].forEach((x,i)=>x.className=i<d.kalan?'':'yok');$('pul').setAttribute('aria-label',cev(`Rakibin dayanacağı darbe: ${d.kalan}`));}
 sozT-=s*1000;if(sozT<=0){let t='';if((v.ogr||A.n<=3)&&!d.son){const Y={sol:'sola',sag:'sağa',tepe:'yukarı'};if(hz&&!A.ok&&!v.ogr)t='';/* oku kapatana yön yazıyla da söylenmez */else if(hz)t=YON[r.hat]+' geliyor, sol çubuğu '+Y[r.hat]+' it';else if(r.dur==='topar'||r.dur==='sars')t='Açığı var, sağ çubukla vur!';else if(p.dur==='ger')t=r.blok===p.hat?'Gördü, kapattı. Başka yana it, bırak!':'Gerili. Bırakınca iner';else t='Blokla ya da boş yanına vur';}if($('soz').dataset.t!==t||sozT>-60){$('soz').dataset.t=t;$('soz').textContent=t;}}}
/* iki çubuk: sağ el kılıç (it = ger, bırak = vur, başka yana it = aldat, ortaya çek = vazgeç), sol el blok (tuttuğun sürece), aşağı = geri sıçrama */
const JR=42,ESIK=22,GERI=11,yer=e=>{const r=$('oyun').getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];},yonu=(x,y)=>Math.abs(y)>Math.abs(x)*1.05?(y<0?'tepe':'asagi'):x<0?'sol':'sag',kolu=(x,y)=>{const k=SH&&SH.kol;if(k){k.x=x;k.y=y;}};
const CUB={kilic:{el:$('jk'),yer:()=>[W-82,H-152]},kalkan:{el:$('jb'),yer:()=>[82,H-152]}};
function cubCiz(c,x=0,y=0){const b=c.id!==undefined?c.b:c.yer();c.el.style.transform=`translate(${b[0]}px,${b[1]}px)`;c.el.lastElementChild.style.transform=`translate(${x}px,${y}px)`;const ek=c.el.classList.contains('ac')?' ac':'';c.el.className='cub'+ek+' '+(c.id!==undefined?c.h?'bas tam':'bas':'');}
function joyBirak(){for(const k in CUB){const c=CUB[k];c.id=undefined;c.h='';cubCiz(c);}kolu(0,0);}
const acik=()=>kip==='dovus'&&!durdu&&d&&!d.son;
const sahneEl=k=>kip==='sahne'&&(KR==='oldur'?k==='kilic':KR==='af'&&k==='kalkan');
function yonSec(k,h){if(sahneEl(k)){if(KR==='oldur')SH.sonGer(!!h);else if(h)sahneYap();return;}if(!acik())return;if(k==='kilic'){if(h&&h!=='asagi')d.ger(h);else d.iptal();}else if(h==='asagi')d.kac();else if(h)d.blok(h);else d.birak();}
$('alan').onpointerdown=e=>{if(kip!=='dovus'&&kip!=='sahne')return;e.preventDefault();const p=yer(e),k=p[0]>W/2?'kilic':'kalkan',c=CUB[k];if(c.id!==undefined)return;try{$('alan').setPointerCapture(e.pointerId);}catch(x){}c.id=e.pointerId;c.b=p;c.h='';cubCiz(c);};
$('alan').onpointermove=e=>{for(const k in CUB){const c=CUB[k];if(c.id!==e.pointerId)continue;const p=yer(e);let x=p[0]-c.b[0],y=p[1]-c.b[1],l=Math.hypot(x,y);if(l>JR){c.b=[p[0]-x/l*JR,p[1]-y/l*JR];x*=JR/l;y*=JR/l;l=JR;}kolu(x/JR,-y/JR);const h=yonu(x,y);if(l>ESIK){if(h!==c.h){c.h=h;yonSec(k,h);}}else if(c.h&&l<GERI){c.h='';yonSec(k,'');}cubCiz(c,x,y);}};
$('alan').onpointerup=$('alan').onpointercancel=e=>{for(const k in CUB){const c=CUB[k];if(c.id!==e.pointerId)continue;const h=c.h;c.id=undefined;c.h='';cubCiz(c);kolu(0,0);if(sahneEl(k)&&KR==='oldur'&&h)sahneYap();if(acik()){if(k==='kilic'){if(h&&h!=='asagi')d.sal();}else d.birak();}}};
function joyTut(){if(!d||d.son)return;const p=d.p,b=CUB.kalkan,k=CUB.kilic;if(p.dur!=='serbest')return;if(b.h&&b.h!=='asagi'){if(p.blok!==b.h)d.blok(b.h);}else if(k.h&&k.h!=='asagi'&&!p.blok)d.ger(k.h);}
const TK={a:'sol',d:'sag',w:'tepe'},TB={ArrowLeft:'sol',ArrowRight:'sag',ArrowUp:'tepe'};
addEventListener('keydown',e=>{if(e.key==='Escape')return dur();if(!acik())return;const t=e.key.length===1?e.key.toLowerCase():e.key;if(TK[t]||TB[t]||t==='s'||t==='ArrowDown')e.preventDefault();if(e.repeat)return;if(TK[t]){CUB.kilic.h=TK[t];d.ger(TK[t]);}else if(TB[t]){CUB.kalkan.h=TB[t];d.blok(TB[t]);}else if(t==='s'||t==='ArrowDown')d.kac();});
addEventListener('keyup',e=>{const t=e.key.length===1?e.key.toLowerCase():e.key;if(TK[t]&&CUB.kilic.h===TK[t]){CUB.kilic.h='';if(acik())d.sal();}else if(TB[t]&&CUB.kalkan.h===TB[t]){CUB.kalkan.h='';if(acik())d.birak();}});
function dur(){if(kip==='dovus'&&d&&!d.son){joyBirak();durdu=true;goster('mola');P.durum(d,1);}}
/* ordunu yönet: dövüş olduğu gibi bekler, savaş haritası açılır */
$('ordu').onclick=()=>{if(!v||!v.zincir||kip!=='dovus'||d.son)return;joyBirak();durdu=true;v.zincir.gitti=performance.now();P.orduya(d);};
function zinDevam(){const z=v&&v.zincir;if(!z||!d)return false;/* ordun dövüşürken dinlenirsin: 4 saniyede bir kişilik. Tek başınaysan dinlenecek yer yok */if(!z.tek&&z.gitti)z.yor=Math.max(0,(z.yor||0)-(performance.now()-z.gitti)/4000);z.gitti=0;ayarOku();d.o.oto=A.o;zinSay();zinYaz();goster('dovus');soz('Yeniden saflardasın',1200);cal('kilic_cek');onceki=performance.now();setTimeout(()=>{if(kip==='dovus')durdu=false;},450);return true;}
$('dur').onclick=dur;addEventListener('visibilitychange',()=>{if(document.hidden)dur();});
$('devam').onclick=()=>{goster('dovus');durdu=false;onceki=performance.now();};
$('nasil').onclick=()=>goster('yardim');$('anladim').onclick=()=>{A.y=A.y2=1;sakla();ac();};
$('birak').onclick=()=>{durdu=true;const x=d;d=null;P.teslim(x);};
addEventListener('resize',()=>{olcu();joyBirak();});
$('uc').addEventListener('webglcontextlost',e=>{e.preventDefault();P.hata('tuval');});
window.__d3={basla,isit:()=>indir('ben').then(sahneAc).catch(()=>{}),devam:zinDevam,gorunur(g){gorunur=g;if(g){olcu();joyBirak();onceki=performance.now();}else if(!durdu&&!(v&&v.zincir&&v.zincir.ordu))dur();},geri(){if(kip==='mola')$('devam').click();else dur();},hazirla:zinHazirla,get devrilen(){return v&&v.zincir?v.zincir.i:0;},get d(){return d;},get sh(){return SH;},get kip(){return kip;},kare,basla2:ac};
requestAnimationFrame(z=>{onceki=z;dongu(z);});P.bagla3(window.__d3);
}
