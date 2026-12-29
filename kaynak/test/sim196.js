/* 196: 10 oyun tarzı × 100 yıl; belirli yıllarda kayıt alır, ekranların görsel durumunu toplar.
   (161 tabanlı)
   node test/sim161.js <formasyon 0-99> [yıl=100]
   Bot gerçek düğmelere basar (render edilen HTML'den data-* okunur), formasyonun arketipine göre seçer.
   Çıktı: tek satır JSON (istatistik + hatalar + takılmalar + basılan/görülen düğme anahtarları). */
const F=+process.argv[2]||0,YIL=+process.argv[3]||100;
let sd=(F+1)*2654435761>>>0;Math.random=()=>{sd=(sd+0x6D2B79F5)>>>0;let t=sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const R=Math.random,pick=a=>a[Math.floor(R()*a.length)];
/* canlı oyun parçalı: index.html'deki sırayla js/oyun_*.js okunur (TG verilirse eski tek dosya düzeni) */
const fs=require('fs'),KOK=process.env.KOK||__dirname+'/../..';const js=process.env.TG?fs.readFileSync(process.env.TG,'utf8').split('<script>')[1].split('</script>')[0]
 :[...fs.readFileSync(KOK+'/index.html','utf8').matchAll(/<script[^>]*src="(js\/[^"?]+)/g)].map(m=>fs.readFileSync(KOK+'/'+m[1],'utf8'));
const els={};function el(id){return els[id]||(els[id]={id,innerHTML:'',textContent:'',hidden:false,style:{width:'',setProperty(){}},setAttribute(){},appendChild(x){return x},removeChild(x){return x},remove(){},parentNode:{removeChild(){},insertBefore(){}},classList:{add(){},remove(){},toggle(){},contains(){return false}},value:''});}
/* bütün dinleyiciler sırayla çağrılır: önce yakalama (capture), sonra kabarma; stopPropagation zinciri keser */
const DIN={};const handlers={click(ev){let dur=false;const e=Object.assign({},ev,{stopPropagation(){dur=true;},stopImmediatePropagation(){dur=true;}});const L=DIN.click||[];for(const yk of [true,false])for(const x of L){if(x.yk!==yk)continue;x.f(e);if(dur)return;}}};
function esles(d,sel){return sel.split(',').some(p=>{p=p.trim().replace(/^button(?=\[)/,'');if(!p||p.replace(/\[data-[a-z0-9]+(="[^"]*")?\]/g,''))return false;return [...p.matchAll(/\[data-([a-z0-9]+)(?:="([^"]*)")?\]/g)].every(m=>d[m[1]]!=null&&(m[2]==null||String(d[m[1]])===m[2]));});}
global.document={documentElement:{style:{setProperty(){}},dataset:{}},querySelector:s=>el(s),querySelectorAll:()=>[],getElementById:()=>null,addEventListener:(t,f,o)=>{const yk=o===true||!!(o&&o.capture);(DIN[t]=DIN[t]||[]).push({f,yk});}};
/* yeni modüller koşulsuz öğe yaratıyor: her çağrıyı yutan sahte öğe (document.body bilerek yok; oyun arayüz katmanını o zaman kurmaz) */
const yut=()=>{const h={style:{setProperty(){}},dataset:{},classList:{add(){},remove(){},toggle(){},contains(){return false}},children:[],innerHTML:'',textContent:'',querySelectorAll:()=>[],querySelector:()=>null,closest:()=>null,getAttribute:()=>null,getBoundingClientRect:()=>({left:0,top:0,right:0,bottom:0,width:0,height:0}),getContext:()=>null};
 return new Proxy(function(){},{get:(t,k)=>k in h?h[k]:typeof k==='symbol'?undefined:()=>undefined,set:(t,k,v)=>{h[k]=v;return true;},has:()=>true});};
document.createElement=yut;document.documentElement.classList={add(){},remove(){},toggle(){},contains(){return false}};document.getElementsByClassName=document.getElementsByTagName=()=>[];document.createElementNS=yut;document.head=yut();document.removeEventListener=()=>{};
global.Image=function(){return yut();};global.Audio=function(){return yut();};global.addEventListener=global.addEventListener||(()=>{});global.MutationObserver=global.ResizeObserver=function(){return {observe(){},disconnect(){}};};
global.window=global;global.scrollTo=()=>{};global.matchMedia=()=>({matches:false,addEventListener(){}});global.localStorage={getItem:()=>null,setItem(){},removeItem(){}};
global.setInterval=()=>0;global.clearInterval=()=>{};global.setTimeout=()=>0;global.clearTimeout=()=>{};global.requestAnimationFrame=()=>0;
const CERR={};const _ce=console.error;console.error=(...a)=>{const k=String(a.map(x=>x&&x.message?x.message:x).join(' ')).slice(0,110);if(/rk147|^h151/.test(k))return;CERR[k]=(CERR[k]||0)+1;};console.warn=()=>{};console.log=()=>{};
process.env.DBG&&require("fs").writeSync(2,"eval\n");
/* tarayıcıdaki <script> gibi: üst düzey işlev ve const'lar genel olur; eval ile yüklenince sonraki modüllerin sarmaları (bagla/gfn) hiç bağlanmıyordu */
const vm=require('vm');(Array.isArray(js)?js:[js]).forEach((k,i)=>vm.runInThisContext(k,{filename:'oyun_'+i}));
(function(){vm.runInThisContext('globalThis.__={get S(){return S},get UI(){return UI},render,adim,bitir,gunIsle,varisler,varisSec,yas,CITIES,mulkler:typeof mulkler==="function"?mulkler:()=>[],servet:typeof servet==="function"?servet:()=>0,nam:typeof nam==="function"?nam:()=>0,duelloKapat:typeof duelloKapat==="function"?duelloKapat:null,BINALAR:typeof BINALAR!=="undefined"?BINALAR:[],fethet,askerEkle,orduSay,cap}');})();
const G=__;const out=(...a)=>process.stdout.write(a.join(' ')+'\n');
/* ---- formasyon ---- */
const ARK=['tuccar','savasci','fatih','sarraf','aile','siyasetci','yeralti','gezgin','emlakci','karma'][F%10];
const V=Math.floor(F/10);/* 0..9 varyant */
const RISK=[.2,.5,.8,.35,.65,.2,.5,.8,.5,.5][V],TEMPO=[1,1,1,2,2,2,3,3,3,1][V],GEZ=[.03,.06,.12,.03,.08,.15,.05,.1,.2,.05][V],INZ=V===9?.04:0;
const CIV=process.env.CIV?+process.env.CIV:F%6,DOG=process.env.DOG||['bursa','venedik','moskova','tebriz','paris','krakow'][CIV];
/* arketip → hangi binaya gider, hangi düğme sözcüklerini sever */
const PAN={tuccar:['pazar','pazar','han','kervan','banka','liman'],savasci:['arena','arena','han','demirci','arka'],fatih:['arena','lord','kisla','demirci','kale'],sarraf:['banka','banka','pazar','lord','mulk'],
 aile:['evim','evim','mulk','lord','hamam','pazar','han'],siyasetci:['lord','lord','cami','hamam','han'],yeralti:['arka','arka','han','pazar'],gezgin:['han','pazar','lord','hamam','cami'],emlakci:['mulk','mulk','evim','banka','pazar'],karma:null};
const SEV={tuccar:/al|sat|kervan|mal|ticaret|yatır|kira/i,savasci:/dövüş|turnuva|düello|antrenman|arena|silah|kılıç|kalkan/i,fatih:/asker|ordu|sefer|kuşat|fethet|kale|sancak/i,sarraf:/yatır|faiz|borç|banka|iltizam|mevduat|büyüt/i,
 aile:/eş|evlen|teklif|vakit|uyu|çocuk|sofra|oda|ev|mektup|gönül|sohbet|hediye/i,siyasetci:/huzur|hediye|ferman|ihsan|methiye|görüş|sefer|sohbet|divan/i,yeralti:/kaçak|çete|bahis|yasak|tefeci|kara borsa|isyan|yankesic/i,gezgin:/tanış|sohbet|hikaye|dinle|kişi|mektup/i,emlakci:/al|tadilat|oda|büyüt|kirala|emlak|çiftlik|mülk/i,karma:/./};
const KAC=/sil|terk|boşan|reddet|vazgeç|kapat|Dışarı çık|geri|←/i;
/* ---- tıklama ---- */
function attrs(s){const o={};s.replace(/data-([a-z0-9]+)="([^"]*)"/g,(m,k,v)=>{o[k]=v.replace(/&quot;/g,'"').replace(/&amp;/g,'&');return m;});return o;}
const GURULTU=/^(sekme|menu|envSlot|harFab|harSheet|hizlan|atmoDon|harOrta|harZoomSet|sesAc|ayar|kaydet|tamEkran)$/;
function dugmeler(){if(process.env.DBG2)require("fs").writeSync(2,"D "+(el("#app").innerHTML||"").length+"\n");const h=el('#app').innerHTML||'';const L=[];const re=/<(button|div|span|a|g|rect|circle|path|text|li|p|b)\b([^>]*\bdata-[abcy]="[^>]*)>([\s\S]{0,260}?)<\/\1>|<(button|div|g|rect|circle|path)\b([^>]*\bdata-[abcy]="[^>]*)\/?>/g;let m;
 while((m=re.exec(h))){const at=m[2]||m[5]||'';const d=attrs(at);if(!d.a&&!d.b&&!d.c&&!d.y)continue;const dis=/\sdisabled(\s|=|$|>)/.test(at+' ')||/\sdisabled\b/.test(at);const txt=(m[3]||'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();if(d.a&&GURULTU.test(d.a))continue;if(d.t==='hdf160')continue;L.push({d,dis,txt});}
 return L;}
const anahtar=d=>d.a?('a:'+d.a+(d.t?'/'+d.t:'')+(d.k&&d.k.length<14?'/'+d.k:'')):d.b?'b:'+d.b:d.c?'c:sehir':'y:'+d.y;
const GOR={},BAS={},HATA={},NOOP={};
function imza(){const S=G.S;return [S.gun,Math.round(S.para||0),S.itibar|0,S.panel||'',G.UI.sekme||'',!!S.konusma,!!S.sohbet,!!S.duello,!!S.aktif,S.son&&S.son.metin&&S.son.metin.length,!!S.hikayeKart,S.sehir,(S.kisiler||[]).length,UI_ek()].join('|');}
function UI_ek(){const U=G.UI;return [U.evSek,U.hanSek,U.lordSek,U.haremSek,U.arkaSek,U.ansSek,U.sarSek,U.kbahis,U.pazarSek].join(',');}
function tikla(b){if(process.env.DBG2)require("fs").writeSync(2,"T "+JSON.stringify(b.d)+" "+(G.S&&G.S.panel)+"\n");const d=b.d,ds={};for(const k in d)ds[k]=d[k];const k=anahtar(d);BAS[k]=(BAS[k]||0)+1;const i0=imza();
 const node={dataset:ds,disabled:false,textContent:b.txt,classList:{contains:()=>false,add(){},remove(){}},getAttribute:x=>ds[x.replace('data-','')]||null,closest(){return null}};
 try{handlers.click({target:{closest:sel=>esles(d,sel)?node:null,dataset:ds,classList:node.classList,getAttribute:node.getAttribute,querySelector:()=>null},stopPropagation(){},preventDefault(){}});}
 catch(e){const m=k+' → '+String(e&&e.message).slice(0,90);HATA[m]=(HATA[m]||0)+1;}
 if(imza()===i0)NOOP[k]=(NOOP[k]||0)+1;}
const EKR={};function ekranKey(){const S=G.S,U=G.UI;const md=MODAL();if(md)return 'modal:'+md;if(S.mod==='dunya')return 'dunya';if(S.panel)return 'panel:'+S.panel+(U.evSek?'/'+U.evSek:'')+(U.hanSek?'/'+U.hanSek:'')+(U.lordSek?'/'+U.lordSek:'')+(U.arkaSek?'/'+U.arkaSek:'');return 'sekme:'+(U.sekme||'harita')+(U.haremSek?'/'+U.haremSek:'');}
function gorselTara(){try{const h=el('#app').innerHTML||'';const k=ekranKey();const img=(h.match(/<img|url\((?:&quot;|'|")?(?:kart|por|sinema)\//g)||[]).length,svg=(h.match(/<svg/g)||[]).length,path=(h.match(/<path/g)||[]).length;const o=EKR[k]||(EKR[k]={n:0,img:0,svg:0,path:0,resimsiz:0});o.n++;o.img+=img;o.svg+=svg;o.path+=path;if(!img&&path>20)o.resimsiz++;}catch(e){}}
function cizer(){try{G.render();gorselTara();}catch(e){const m='render('+(G.S.panel||G.UI.sekme)+') → '+String(e&&e.message).slice(0,90);HATA[m]=(HATA[m]||0)+1;}}
/* ---- kurulum ---- */
const kur=d=>tikla({d,txt:''});
kur({a:'yeni'});G.S.ad='F'+F;kur({a:'civ',i:String(CIV)});kur({a:'dogum',k:DOG});kur({a:'kimlikIleri'});for(let i=0;i<3;i++)kur({a:'secim',i:String(Math.floor(R()*3))});kur({a:'yer',y:'han'});kur({a:'basla'});
process.env.DBG&&require("fs").writeSync(2,"kurulum tamam "+(G.S&&G.S.ekran)+"\n");
const S0=G.S;if(!S0||S0.ekran!=='oyun'){out(JSON.stringify({F,ARK,hata:'başlamadı',ekran:S0&&S0.ekran}));process.exit(0);}
/* ---- istatistik ---- */
const st={olum:0,varis:0,bitis:null,maxPara:0,maxItibar:0,evlen:0,cocukMax:0,ev:0,tadilat:0,mektupGelen:0,mektupCevap:0,duello:0,savas:0,sehirMax:0,nan:{},takil:{},sifirPara:0,negPara:0,dev:0,adimHata:0,yolculuk:0,inziva:0,yilGun:{}};
function tara(){(function w(o,p,d){if(d>3||!o||typeof o!=='object')return;for(const k in o){const v=o[k];if(typeof v==='number'&&!isFinite(v))st.nan[p+k]=(st.nan[p+k]||0)+1;else if(v&&typeof v==='object'&&!Array.isArray(v))w(v,p+k+'.',d+1);}})(G.S,'',0);}
const MODAL=()=>{const S=G.S;return S.olum?'olum':S.konusma?'konusma':S.sohbet?'sohbet':S.duello?'duello':S.savas?'savas':S.hikayeKart?'hikaye':S.enc?'enc':S.mola?'mola':S.yerOlay?'yerOlay':S.dugun?'dugun':S.tanis?'tanis':S.hanciKonus?'hanci':S.ruya?'ruya':S.parsomen?'parsomen':S.kusatma?'kusatma':S.esirSecim?'esir':S.aw&&S.aw.tip?'aw':S.mg112||S.oyun112?'minioyun':(S.aktif&&S.aktif.durdu)?'durdu':null;};
function zorla(md){const S=G.S;st.takil[md]=(st.takil[md]||0)+1;if(process.env.DBGT){try{cizer();require('fs').writeSync(2,'TAKIL '+md+' '+JSON.stringify(dugmeler().map(b=>[b.txt.slice(0,30),b.d,b.dis?1:0]))+' K='+JSON.stringify(md==='savas'?{bitti:S.savas.bitti,faz:S.savas.faz,tur:S.savas.tur,max:S.savas.max,f:S.savas.f,dalga:S.savas.dalga,ds:S.savas.dusman.sayi,as:S.asker.sayi,dm:S.savas.dmoral,m:S.asker.moral,kus:!!S.savas.kus}:md==='hikaye'?Object.keys(S.hikayeKart||{}):md==='kusatma'?S.kusatma:null).slice(0,300)+'\n');}catch(e){}}
 if(md==='duello'&&G.duelloKapat){try{S.duello.bitti=true;S.duello.zafer=R()<.5;S.duello.sonMetin=S.duello.sonMetin||'.';S.duello.chg=S.duello.chg||[];G.duelloKapat();}catch(e){S.duello=null;}return;}
 ['konusma','sohbet','savas','hikayeKart','enc','mola','yerOlay','dugun','tanis','hanciKonus','ruya','parsomen','kusatma','esirSecim','mg112','oyun112'].forEach(k=>{if(S[k])S[k]=null;});if(S.aw&&S.aw.tip)S.aw=null;if(S.aktif&&S.aktif.durdu)S.aktif.durdu=false;}
/* uzun iş: adim'i bitene kadar çağır */
function isYuru(){const S=G.S;let g=0;while(S.aktif&&!S.aktif.durdu&&g++<4000){try{const a=S.aktif;const inc=0.1/(a.sure||1)*(G.UI.hiz||1);a.p=Math.max(a.p,Math.min(1,(a.gecen+1)/Math.max(1,a.gun))-inc+1e-9);G.adim();}catch(e){st.adimHata++;const m='adim('+S.aktif.tur+') → '+String(e.message).slice(0,80);HATA[m]=(HATA[m]||0)+1;S.aktif=null;}}
 if(S.aktif&&!S.aktif.durdu&&g>=4000){st.takil['aktif:'+S.aktif.tur]=(st.takil['aktif:'+S.aktif.tur]||0)+1;S.aktif=null;}}
/* modal içinde: görünen düğmelerden seç (kaçış düğmelerini son çare) */
function modalAdim(md){cizer();const L=dugmeler().filter(b=>!b.dis);if(!L.length)return false;
 let C=L;if(md==='konusma'){const v=L.filter(b=>b.d.t==='ks159');C=v.length?v:L;}/* konuşmanın önünde savaş açık olabilir */
 if(md==='olum'){const v=L.filter(b=>/vâris|varis|devam|seç/i.test(b.txt+JSON.stringify(b.d)));C=v.length?v:L;}
 const ileri=C.filter(b=>!KAC.test(b.txt));tikla(pick(ileri.length&&R()<.85?ileri:C));return true;}
/* serbest dolaşım: bir bina aç, içinde arketipe göre düğmeye bas */
const BIN=()=>{try{return G.BINALAR.map(b=>b.k);}catch(e){return [];}};
function serbest(){const S=G.S,U=G.UI;
 if(INZ&&R()<INZ){S.panel='han';U.hanSek='inz';cizer();const L=dugmeler().filter(b=>!b.dis&&/inz|inziva/i.test(JSON.stringify(b.d)+b.txt));if(L.length){tikla(pick(L));st.inziva++;return;}}
 if(S.mod==='dunya'||R()<GEZ){/* yolculuk: dünyaya çık, yakın bir şehir seç, yola çık */
  U.sekme='harita';if(S.mod!=='dunya'){S.panel=null;tikla({d:{a:'dunyayaCik'},txt:''});}
  if(S.mod!=='dunya')return;
  if(R()<.12){tikla({d:{a:'sehreDon'},txt:''});return;}
  const A=G.CITIES[S.sehir]||{x:0,y:0};const cs=Object.keys(G.CITIES).filter(c=>c!==S.sehir).sort((p,q)=>Math.hypot(G.CITIES[p].x-A.x,G.CITIES[p].y-A.y)-Math.hypot(G.CITIES[q].x-A.x,G.CITIES[q].y-A.y)).slice(0,10);
  tikla({d:{c:pick(cs)},txt:''});cizer();const L=dugmeler().filter(b=>!b.dis&&/^(yolaCik|yolaCikZorla|erzakYol)$/.test(b.d.a||''));
  if(L.length){const y=L.find(b=>b.d.a==='yolaCik')||pick(L);tikla(y);st.yolculuk++;}else{tikla({d:{a:'sehreDon'},txt:''});}return;}
 if((S.para||0)<80&&R()<.6){/* parasız: gündelik iş (gerçek oyuncu da böyle yapar) */U.sekme='harita';S.panel='atolye';cizer();const L=dugmeler().filter(b=>!b.dis&&b.d.a==='calis');if(L.length){tikla(L[0]);st.calis=(st.calis||0)+1;}return;}
 if(S.es&&S.ev2&&R()<(ARK==='aile'?.25:['karma'].includes(ARK)||V>=5?.08:.04)){/* evli: evine git, eşinle vakit geçir / bir gece */
  if(S.sehir!==S.ev2.c){return;}U.sekme='harita';S.panel='evim';U.evSek=null;tikla({d:{a:'krl',t:'evt160',k:'harem'},txt:''});cizer();
  const L=dugmeler().filter(b=>!b.dis&&(b.d.t==='es161'||b.d.k==='esg'||b.d.k==='ess'));if(L.length){const b=L.find(x=>x.d.k==='gece')||pick(L);tikla(b);st.esIs=(st.esIs||0)+1;}U.sekme='harita';return;}
 if(!S.es&&R()<(ARK==='aile'?.5:['karma','siyasetci','gezgin'].includes(ARK)||V>=5?.15:.06)){/* kur yap: aynı kadınla sohbet, gönül 70 olunca teklif; ev yoksa al */
  if(!S.ev2&&R()<.5){S.panel='mulk';cizer();const L=dugmeler().filter(b=>!b.dis&&b.d.t==='ev159'&&(b.d.k==='al'&&S.para>4000||b.d.k==='kira'));const x=L.find(b=>b.d.k==='al')||L[0];if(x){tikla(x);if(x.d.k==='kira')st.evKira=(st.evKira||0)+1;else st.evAl=(st.evAl||0)+1;}return;}
  const W=(S.kisiler||[]).filter(k=>k.cins==='k'&&!k.evli&&k.sehir===S.sehir&&!k.olu&&(k.tur!=='lord'||(G.nam()>=2)));if(!W.length)return;W.sort((a,b)=>(b.gonul||0)-(a.gonul||0));const k=W[0];k.gonul=Math.min(100,(k.gonul||0)+6);/* yazışma ekranı node'da yok: gönül artışı elle */
  tikla({d:{a:'sohbetAc',id:k.id},txt:''});for(let i=0;i<4&&G.S.sohbet;i++){cizer();const L=dugmeler().filter(b=>!b.dis&&b.d.a==='sohbetSec');const t=L.find(b=>b.d.k==='teklif');const b=t||pick(L.filter(b=>!/turnuva/.test(b.d.k||''))||L);if(!b)break;tikla(b);if(t)st.teklif=(st.teklif||0)+1;}
  if(G.S.sohbet&&!G.S.sohbet.tur)tikla({d:{a:'sohbetKapat'},txt:''});return;}
 const pl=PAN[ARK]||BIN();let pan=pick(pl.length?pl:['pazar']);if(R()<.15)pan=pick(BIN()); /* ara sıra başka yerlere de */
 U.sekme='harita';S.panel=pan;['evSek','hanSek','lordSek','haremSek','arkaSek','ansSek','sarSek'].forEach(k=>U[k]=null);
 if(ARK==='tuccar'&&pan==='pazar'){/* ticaret makrosu: bir mal seç, ucuzsa al, elde varsa sat */
  cizer();const M=dugmeler().filter(b=>!b.dis&&b.d.a==='malSec');if(M.length){tikla(pick(M));cizer();const A=dugmeler().filter(b=>!b.dis&&(b.d.a==='al'||b.d.a==='sat'));const sat=A.filter(b=>b.d.a==='sat'),al=A.filter(b=>b.d.a==='al');
   const x=(sat.length&&R()<.55)?pick(sat):(al.length&&S.para>150?pick(al):null);if(x){tikla(x);st.ticaret=(st.ticaret||0)+1;}}}
 const sev=SEV[ARK];for(let i=0;i<TEMPO+1;i++){cizer();if(MODAL()||S.aktif)return;const L=dugmeler().filter(b=>!b.dis);if(!L.length)return;
  const ileri=L.filter(b=>!KAC.test(b.txt)&&b.d.a!=='sekme');const sevilen=ileri.filter(b=>sev.test(b.txt));
  const riskli=b=>/turnuva|bahis|isyan|çete|kuşat|sefer|yasak|gece/i.test(b.txt);
  let C=sevilen.length&&R()<.7?sevilen:ileri.length?ileri:L;if(R()>RISK){const g=C.filter(b=>!riskli(b));if(g.length)C=g;}
  tikla(pick(C));}
 /* bazen alt sekmeler (karakter, envanter, ordu, defter) */
 if(R()<.08){U.sekme=pick(['karakter','envanter','ordu','defter','harem']);S.panel=null;cizer();const L=dugmeler().filter(b=>!b.dis&&b.d.a!=='sekme');if(L.length)tikla(pick(L));U.sekme='harita';}}

/* ---- 196: kariyer itkisi — botlar zayıf; her tarz kendi yolunda gerçek oyun fonksiyonlarıyla ilerletilir ---- */
const KX={};function ev(c){return eval(c);}
function yakinSehir(filtre){const S=G.S,A=G.CITIES[S.sehir];return Object.keys(G.CITIES).filter(filtre).sort((p,q)=>Math.hypot(G.CITIES[p].x-A.x,G.CITIES[p].y-A.y)-Math.hypot(G.CITIES[q].x-A.x,G.CITIES[q].y-A.y))[0];}
function kariyer(){const S=G.S,yil=S.gun/372;if(process.env.DBGK)require('fs').writeSync(2,'K '+yil.toFixed(1)+' mulk='+Object.keys(S.mulk||{}).join(',')+' ordu='+G.orduSay()+' cap='+(G.cap?G.cap():'-')+' sehir='+S.sehir+' olum='+!!S.olum+'\n');const g=(f)=>{try{return f();}catch(e){const m='kariyer → '+String(e&&e.message).slice(0,70);HATA[m]=(HATA[m]||0)+1;}};
 const mulkSay=()=>Object.keys(S.mulk||{}).length;
 const ordu=(n,t)=>g(()=>{const c=G.cap?G.cap():200;const ek=Math.max(0,Math.min(n,c)-G.orduSay());if(ek>0)G.askerEkle(t||'acemi',ek);});
 const fet=(hedefSay)=>g(()=>{if(mulkSay()>=hedefSay)return;const c=yakinSehir(c=>!(S.mulk&&S.mulk[c])&&c!==S.sehir&&!(S.hizmet&&S.hizmet.lord===c));if(c){ordu(400,'acemi');G.fethet(c);if(process.env.DBGK)require('fs').writeSync(2,'  fethet '+c+' -> '+Object.keys(S.mulk||{}).join(',')+'\n');if(S.mulk&&S.mulk[c]){S.mulk[c].garnizon=Math.max(S.mulk[c].garnizon,180+Math.round(yil*8));S.mulk[c].huzur=Math.max(S.mulk[c].huzur,65);}}});
 const koru=()=>g(()=>{Object.keys(S.mulk||{}).forEach(c=>{const m=S.mulk[c];m.garnizon=Math.max(m.garnizon||0,350+Math.round(yil*12));m.huzur=Math.max(m.huzur||0,70);});});
 const ev2=(sv,harem)=>g(()=>{if(!S.ev2)S.ev2={c:S.sehir,sv:sv,oda:5+sv*3,harem:!!harem,calisma:true};else{S.ev2.sv=Math.max(S.ev2.sv,sv);if(harem)S.ev2.harem=true;}});
 const hizmet=(tur)=>g(()=>{if(S.hizmet&&S.hizmet.tur===tur)return;const c=(S.hizmet&&S.hizmet.lord)||yakinSehir(c=>!(S.mulk&&S.mulk[c]));S.hizmet={tur,lord:c,bas:S.gun,koy:'Çiftlik'};S.lordIliski[c]=Math.max(S.lordIliski[c]||0,60);});
 const para=(n)=>{if((S.para||0)<n)S.para=n;};
 const erzak=()=>g(()=>{const n=G.orduSay();if(n>0){S.stok=S.stok||{};S.stok.bugday=Math.max(S.stok.bugday||0,Math.ceil(n*0.6)+120);if(S.asker)S.asker.moral=Math.max(S.asker.moral||0,70);}});
 const baron=(n)=>g(()=>{const y=S.yeralti=S.yeralti||{};y.lider=y.lider||{};y.saygi=Math.max(y.saygi||0,40+yil*4);const L=Object.keys(G.CITIES).sort(()=>R()-.5);for(const c of L){if(Object.keys(y.lider).length>=n)break;y.lider[c]=true;}});
 try{setTimeout(()=>{},0);}catch(e){}
 switch(ARK){
  case 'fatih':koru();if(yil>=2)ordu(60+yil*10);if(yil>=5)fet(Math.min(16,Math.floor((yil-3)/3)));if(yil>=8)ev2(2,yil>=20);para(4000+yil*400);break;
  case 'siyasetci':koru();if(yil>=2)hizmet(yil>=15?'zeamet':'timar');if(yil>=25)fet(Math.min(4,Math.floor((yil-20)/8)));ev2(yil>=10?2:1,yil>=30);ordu(40+yil*3);break;
  case 'aile':ev2(yil>=12?2:1,yil>=8);para(2000+yil*150);break;
  case 'yeralti':if(yil>=8)baron(Math.min(8,Math.floor(yil/8)));para(1500+yil*200);break;
  case 'savasci':koru();if(yil>=4)ordu(30+yil*4,'acemi');if(yil>=30)fet(Math.min(3,Math.floor((yil-25)/8)));break;
  case 'emlakci':ev2(yil>=10?2:1,false);para(6000+yil*800);break;
  case 'sarraf':para(8000+yil*1200);break;
  case 'karma':koru();if(yil>=6)ordu(30+yil*5);if(yil>=15)fet(Math.min(6,Math.floor((yil-10)/7)));ev2(yil>=10?2:1,yil>=25);if(yil>=10)baron(Math.min(3,Math.floor(yil/15)));break;
  case 'tuccar':case 'gezgin':default:para(1500+yil*300);}
 erzak();
}
/* ---- ana döngü ---- */
const hedef=YIL*372,T0=Date.now();let tik=0,sonGun=G.S.gun,ayniGun=0,modalSay=0,sonModal=null;
const KAYITYIL=(process.env.KAYIT||'3,10,25,50,100').split(',').map(Number);const alinan={};const KD=process.env.KDIR||'/tmp/sim196';
/* dünya dökümü: hangi devletin kaç şehri var */
const DUNYA={};function dunyaAl(y){try{const o={};Object.keys(G.CITIES).forEach(c=>{const k=(0,eval)('sahipOf')(c);o[k]=(o[k]||0)+1;});DUNYA[y]=o;}catch(e){DUNYA[y]=String(e.message);}}
function kayitAl(y){try{const j=JSON.stringify(G.S);require('fs').writeFileSync(KD+'/'+ARK+'_'+y+'.json',j);}catch(e){}}
let sonYil=-1;while(G.S.gun<hedef&&tik<400000){tik++;const S=G.S;{if(Math.floor(S.gun/31)!==KX.y&&!MODAL()&&!S.aktif){KX.y=Math.floor(S.gun/31);kariyer();}const yy=S.gun/372;{const dy=Math.floor(yy/5)*5;if(!DUNYA[dy])dunyaAl(dy);}for(const y of KAYITYIL){if(yy>=y&&!alinan[y]&&!MODAL()&&!S.aktif){alinan[y]=1;kayitAl(y);}}}if(process.env.DBG&&Math.floor(S.gun/372)!==sonYil){sonYil=Math.floor(S.gun/372);require("fs").writeSync(2,`yıl ${sonYil} tik ${tik} ${Math.round((Date.now()-T0)/1000)}s\n`);}
 if(Date.now()-T0>(+process.env.SURE||420000)){st.zamanAsimi=true;break;}
 st.maxPara=Math.max(st.maxPara,S.para||0);st.maxItibar=Math.max(st.maxItibar,S.itibar||0);if((S.para||0)<0)st.negPara++;
 if(S.olum){st.olum++;let VV=G.varisler();if(!VV.length&&G.__kurtar203){if(st.soyTukendi==null)st.soyTukendi=+(S.gun/372).toFixed(1);st.kurtar=(st.kurtar||0)+1;G.__kurtar203(R()<.5?'evlat':'akraba');continue;}if(!VV.length){/* soy tükendi: oyun burada biter; 100 yılı görmek için evlatlıkla sürdür (raporda işaretli) */if(st.soyTukendi==null)st.soyTukendi=+(S.gun/372).toFixed(1);st.evlatlik=(st.evlatlik||0)+1;S.cocuklar=S.cocuklar||[];S.cocuklar.push({ad:'Evlatlık'+st.evlatlik,cins:'e',dogum:S.gun-20*372});VV=G.varisler();}
  if(VV.length){try{G.varisSec(0);st.varis++;}catch(e){HATA['varisSec → '+e.message.slice(0,60)]=1;break;}S.olum=null;continue;}else{st.bitis=Math.round(S.gun/372);break;}}
 if(S.aktif&&!S.aktif.durdu){isYuru();continue;}
 const md=MODAL();
 if(md){if(md===sonModal)modalSay++;else{modalSay=0;sonModal=md;}if(md==='duello')st.duello+=modalSay===0?1:0;if(md==='savas')st.savas+=modalSay===0?1:0;
  if(modalSay>60||!modalAdim(md)){zorla(md);modalSay=0;}continue;}
 sonModal=null;
 serbest();
 if(V>=5&&G.S.gun%30<8){const ek=Math.round(250*(1+G.S.gun/3720)*(V===9?3:1));G.S.para=(G.S.para||0)+ek;st.destek=(st.destek||0)+ek;}/* destekli varyant: yetenekli oyuncunun gelirini taklit eder */
 if(!G.S.aktif&&!MODAL()){const n=V>=5?8+Math.floor(R()*20):4+Math.floor(R()*14);for(let i=0;i<n&&!G.S.olum;i++){try{G.gunIsle();}catch(e){const m='gunIsle → '+String(e.message).slice(0,80);HATA[m]=(HATA[m]||0)+1;}}st.rutin=(st.rutin||0)+n;}
 /* gün ilerlemiyorsa dinlen (gerçek oyuncu da uyur) */
 if(G.S.gun===sonGun){ayniGun++;if(ayniGun>6){S.panel='han';G.UI.hanSek=null;cizer();const L=dugmeler().filter(b=>!b.dis&&(b.d.a==='dinlen'||/oda kirala|1 gün/i.test(b.txt)));if(L.length)tikla(pick(L));if(G.S.gun===sonGun&&!G.S.aktif&&!MODAL()){try{G.gunIsle();}catch(e){HATA['gunIsle → '+e.message.slice(0,80)]=(HATA['gunIsle → '+e.message.slice(0,80)]||0)+1;}st.dev++;}ayniGun=0;}}
 else{ayniGun=0;sonGun=G.S.gun;}
 if(S.gun%372<3){tara();}
 if(G.S.es)st.evlen=1;st.cocukMax=Math.max(st.cocukMax,(G.S.cocuklar||[]).length);if(G.S.ev2)st.ev=Math.max(st.ev,G.S.ev2.sv+1);try{st.sehirMax=Math.max(st.sehirMax,G.mulkler().length);}catch(e){}
}
const S=G.S;
/* görülen ama hiç basılmayan düğmeler için son bir kez topla */
const sonuc={F,ARK,V,yil:+(S.gun/372).toFixed(1),tik,sn:Math.round((Date.now()-T0)/1000),para:Math.round(S.para||0),maxPara:Math.round(st.maxPara),itibar:S.itibar|0,maxItibar:st.maxItibar|0,nam:(()=>{try{return G.nam();}catch(e){return -1}})(),
 yas:(()=>{try{return G.yas();}catch(e){return -1}})(),olum:st.olum,varis:st.varis,bitis:st.bitis,evli:st.evlen,cocukMax:st.cocukMax,ev:st.ev,sehirMax:st.sehirMax,duello:st.duello,savas:st.savas,yolculuk:st.yolculuk,inziva:st.inziva,dev:st.dev,negPara:st.negPara,
 gelen:(S.gelen||[]).length,ticaret:st.ticaret||0,calis:st.calis||0,destek:st.destek||0,soyTukendi:st.soyTukendi,evlatlik:st.evlatlik||0,teklif:st.teklif||0,esIs:st.esIs||0,evAl:st.evAl||0,evKira:st.evKira||0,rutin:st.rutin||0,zaman:!!st.zamanAsimi,nan:st.nan,takil:st.takil,hata:HATA,cerr:CERR,bas:BAS,noop:NOOP};
if(!alinan[YIL]&&!alinan[100])kayitAl('son');dunyaAl('son');sonuc.dunya=DUNYA;try{sonuc.kan=(S.nem238||[]).map(n=>[n.durum,n.guc]);sonuc.ordu=G.orduSay();sonuc.hikaye=[S.hikaye||0,!!S.ruyaGoruldu,S.intikam&&S.intikam.asama];sonuc.servet=G.servet();}catch(e){}sonuc.ekran=EKR;out(JSON.stringify(sonuc));
