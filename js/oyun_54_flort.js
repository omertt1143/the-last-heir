/* ================= YAZIŞMA: her kadınla uzun sohbet ve mektuplaşma =================
   Metinler oyun_55_soz1…7.js'te; biçimi oradaki başlıkta. Karakter (8 mizaç) ve kişisel sırlar oyun_16'dan (window.__mf165) gelir.
   · Yüz yüze (aynı şehir, evde eş): bir "sahne" 4 karşılıklı bölümdür; biten sahnenin ardından sıradaki açılır, metin tekrar etmez, bitince söz biter.
   · Mektup: uzun, kâğıda yazılı metindir; gidişi, yazılması ve dönüşü gün alır (yolaVer). Ulak yolda, kuşatmada, savaş sonrasında ve şehirde bulur. O an cevap verilirse yazışma sürer;
     verilmezse mektup eve gider ve cevap yalnız evdeki odadan (evi yoksa handaki odadan) yazılır.
   · Gönül: bir günde en çok GUNLUK kadar artar, konuşmak ise sınırsızdır. Durum: S.yz54 {th,kuy,gl,son}. */
(function(){
if(typeof window==='undefined'||window.__fl54||!window.__mf165)return;
const bilx=m=>{if(window.__sy79&&window.__sy79.bil)window.__sy79.bil(m);else toast(m);};
const M5=window.__mf165,GUNLUK=16,LOG=60;
const DOM=typeof document!=='undefined'&&!!document.body&&typeof window.HTMLElement==='function';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const Y=()=>{const y=S.yz54=S.yz54||{};y.th=y.th||{};y.kuy=y.kuy||[];y.gl=y.gl||{};if(y.son==null)y.son=S.gun;return y;};
const T=key=>{const h=Y().th,t=h[key]=h[key]||{log:[],gor:{},bay:{}};if(!t.mkt){t.mkt=[];t.log=t.log.filter(x=>!x.mk);}if(t.ms==null){t.ms=t.mkt.length;t.ilk=t.mkt.length?t.mkt[0].g:null;}return t;};/* log: yüz yüze · mkt: mektuplar {b:0 o/1 sen, g gün, c şehir, p paragraflar, d gönül} */
const AYR={};
const ogr=()=>!!(S.rp229z&&!S.rp229serbest);
/* kadın oyuncu erkek adaylarla konuşur: metin süzgeci ve erkek sahneleri oyun_74_soz_erkek.js */
const KD=()=>!!S&&S.cins==='kadin',EK=window.FL_ERK||{sert:/$^/,cev:[]},uyK=x=>!KD()||!EK.sert.test(cevK(String(x||''))),cevK=x=>KD()?EK.cev.reduce((a,c)=>a.split(c[0]).join(c[1]),x):x;

/* ---------- metinleri çöz ---------- */
let SOZ=null,SOZK=null;
function coz(){const kd=KD();if(SOZ&&SOZK===kd)return SOZ;SOZK=kd;SOZ={hepsi:{}};Object.keys(AYR).forEach(k=>delete AYR[k]);Object.keys(window.FL_SOZ||{}).forEach(g=>{let L=[];let s=null,n=null;const ozel=kd?((window.FL_SOZ_E||{})[g]||'').split('\n').filter(x=>x[0]==='#').map(x=>g+'.'+x.slice(1).split('|')[0].trim()):[];
 String((kd?(window.FL_SOZ_E||{})[g]||'':'')+'\n'+window.FL_SOZ[g]).split('\n').forEach(r=>{r=r.trim();if(!r)return;const c=r[0],v=r.slice(1).trim();
  if(c==='#'){const [id,min,ad,et]=v.split('|').map(x=>x.trim());s={id:g+'.'+id,g,min:+min||0,ad,et:(et||'y').split(/\s+/),n:[]};n=null;L.push(s);SOZ.hepsi[s.id]=s;}
  else if(c==='>'||c==='~'){if(!n||n.o.length){n={h:[],o:[]};s.n.push(n);}n.h.push([c==='~'?1:0,v]);}
  else if(c==='-'){const [t,p,k,b]=v.split('|').map(x=>x.trim());n.o.push({t,p:+p||0,k:k||'',b:b&&b[0]==='^'?b.slice(1):null});}});
 if(kd)L=L.filter((s,i)=>L.findIndex(x=>x.id===s.id)===i&&(ozel.includes(s.id)||s.n.every(n=>n.h.every(h=>uyK(h[1]))&&n.o.every(o=>uyK(o.t)&&uyK(o.k))))||(delete SOZ.hepsi[s.id],false));
 SOZ[g]=L;});if(DT())DT().ekle(SOZ.hepsi);if(OZ())OZ().ekle(SOZ.hepsi);return SOZ;}
const var_=(s,e)=>s.et.includes(e),DURUM=['kus','zafer','yenil'];

/* ---------- kişiler ---------- */
function kim(key){const i=String(key).indexOf(':'),tip=key.slice(0,i),id=key.slice(i+1);
 if(tip==='k'){const k=(S.kisiler||[]).find(x=>x.id===id);if(!k)return null;const es=!!(window.__a52&&window.__a52.esler().some(e=>e.k.id===id));
  return {key,k,ad:k.ad,kim:es?'Eşin':k.kim,c:k.sehir,es,p:{tip:k.cins==='e'?'delikanli':k.tur==='dul'?'dul':'kiz',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad}};}
 const A=window.__as9&&window.__as9.A9?window.__as9.A9():null,s=A&&A.sv[id];if(!s||s.kes)return null;return {key,k:s,sv:1,ad:s.ad,kim:s.kim||'saray hanımı',c:s.c,p:{tip:'kiz',yas:s.yas,kul:s.kul,seed:'sv'+id}};}
/* 18 yaşından önce yazışma da buluşma da yoktur; eski kayıttaki mektuplar bekler */
const kucuk=()=>typeof resit==='function'&&!resit();
function tanidik(){if(kucuk())return [];const L=(S.kisiler||[]).filter(k=>k.tanis&&!k.baska&&k.cins===(KD()?'e':'k')).map(k=>'k:'+k.id);const A=window.__as9&&window.__as9.A9?window.__as9.A9():null;
 if(A&&A.sv&&S.cins!=='kadin')Object.keys(A.sv).forEach(i=>{if(A.sv[i].tanis&&!A.sv[i].kes)L.push('sv:'+i);});return L.map(kim).filter(Boolean);}
const gonul=w=>w.k.gonul||0;
function yaninda(w){if(w.sv)return false;if(w.es&&window.__h53&&window.__h53.esYer(w.k.id)==='ordu')return true;return S.mod==='sehir'&&!S.aktif&&S.sehir===w.c;}
const masada=()=>S.mod==='sehir'&&!S.aktif&&((S.ev2&&S.ev2.c===S.sehir)||(!S.ev2&&S.kira&&S.kira.c===S.sehir&&S.kira.bit>S.gun));
/* Şık giyim (yüz yüze) ve Hediye bilir (armağanlı mektup): küsurat birikir, gönül tam sayı kalır */
function ekPay(w,p,ad){const n=window.__bcV?window.__bcV(ad):0;if(!n||p<=0)return p;const t=T(w.key),x=(t.kus54||0)+p*.2*n,k=Math.floor(x+1e-6);t.kus54=x-k;return p+k;}
function ode(w,p){const t=T(w.key);if(t.gk==null||t.gk.g!==S.gun)t.gk={g:S.gun,n:0};if(p>=3&&((S.beceri||{}).hitabet||0)>=150)p+=1;
 if(p>0)p=Math.min(p,Math.max(0,GUNLUK-t.gk.n));const o=gonul(w);w.k.gonul=cl(o+p,0,100);if(p>0)t.gk.n+=p;return w.k.gonul-o;}
/* mektupta oyuncunun adına gelen ek ada uyar: Ayşe’ye, Kaya’m, Mehmet’ti */
function benEk(k){const a=S.ad||'yolcu',L=a.toLocaleLowerCase('tr').match(/[aıoueiöü]/g)||['e'],v=L[L.length-1],i={a:'ı','ı':'ı',o:'u',u:'u',e:'i',i:'i','ö':'ü','ü':'ü'}[v],u=/[aıoueiöü]$/i.test(a.toLocaleLowerCase('tr'));
 if(k==='e')return ekTR(a,'ye');if(k==='im')return a+'’'+(u?'':i)+'m';return a+'’'+(u?'y':'')+(/[çfhkpsşt]$/.test(a.toLocaleLowerCase('tr'))?'t':'d')+i;}
function yaz(s,w){let t=cevK(String(s||'')).replace(/\{ben\}[’'](e|im|di)(?![a-zçğıöşü])/g,(m,k)=>benEk(k)).replace(/\{ben\}/g,S.ad||'yolcu').replace(/\{ad\}/g,w.ad).replace(/\{sehir\}/g,(CITIES[w.c]||{}).ad||'');
 try{const A=window.__ag166,kd=A.agizKod(w.p.kul);if(kd!=='osm'&&kd!=='arap')t=A.kulturle(t,kd);}catch(e){}return t;}
const not=(t,b,m,o)=>{t.log.push(Object.assign({b,m,g:S.gun},o||{}));if(t.log.length>LOG)t.log.splice(0,t.log.length-LOG);};/* b: 0 o, 1 sen, 2 anlatım */

/* ---------- bir metin yalnız bir kez ----------
   Oyuncunun gördüğü hiçbir söz, başka kadında bile, bir daha çıkmaz: sahneler gl'de, tek tek cümleler gd'de tutulur. Metin bitince tekrar edilmez, söz biter. */
const gd=()=>Y().gd=Y().gd||{},ozu=x=>String(x).replace(/^[!@]/,''),yeni_=x=>!!x&&uyK(x)&&!gd()[hs(ozu(x))],goruldu=x=>{if(x)gd()[hs(ozu(x))]=1;return x;};
const tekSec=L=>{const A=(L||[]).filter(yeni_);return A.length?goruldu(pick(A)):'';};

/* ---------- sıradaki sahne ---------- */
/* kadının kendi sahneleri (oyun_99_ozel.js) ortak sahnelerden önce gelir */
const OZ=()=>window.__ozl99;
function havuz(w){const s=coz();if(w.sv)return s.t_saray||[];return (OZ()?OZ().sahneler(w):[]).concat(w.es?s.t_es||[]:[]).concat(s[M5.mzKey(w.k)]||[],w.es?[]:s['t_'+w.k.tur]||[]);}
/* aynı karakterden ikinci bir kadınla da konuşacak söz kalsın: erken sahnelerin üçü ilk kadına açılmaz (eşin hariç) */
const AYRL=g=>AYR[g]=AYR[g]||coz()[g].filter(x=>var_(x,'y')&&!var_(x,'r')).sort((a,b)=>a.min-b.min||(a.id<b.id?-1:1)).map(x=>x.id);function ayrik(w,s){if(w.sv||w.es||!var_(s,'y')||s.g!==M5.mzKey(w.k))return false;if(var_(s,'r'))return ilkMi(w);const L=AYRL(s.g);return L.indexOf(s.id)>=2&&L.indexOf(s.id)<=4&&[undefined,w.key].includes(Y().gl[L[0]]);}
/* sırayla gelen kendi hikâyesi: oyun_99_dert.js */
const DT=()=>window.__dt99;
function sirada(w,mod,durum){if(mod==='m'&&DT()){const x=DT().sira(w,durum);if(x!==undefined)return x;}const t=T(w.key),gl=Y().gl,g=gonul(w);
 const L=havuz(w).filter(s=>var_(s,mod)&&!t.gor[s.id]&&!gl[s.id]&&s.min<=g&&!ayrik(w,s)&&(!var_(s,'b')||!w.es)&&(!var_(s,'e')||w.es)&&(durum?var_(s,durum):!DURUM.some(d=>var_(s,d))));
 const gec=s=>mod==='m'&&g>=60&&s.min<35?1:0;/* 60'tan sonra ilk günlerin mektubu öne geçmesin */if(!L.length)return null;const oz=s=>s.oz?0:1;return L.sort((a,b)=>oz(a)-oz(b)||gec(a)-gec(b)||a.min-b.min||hs(w.key+a.id)-hs(w.key+b.id))[0];}
const gordu=(w,s)=>{T(w.key).gor[s.id]=S.gun||1;if(!Y().gl[s.id])Y().gl[s.id]=w.key;};
/* yedek sahneler (r): aynı karakterden ilk konuşulan kadına değil, sonrakilere ve eşe ayrılır */
const ilkMi=w=>{const L=AYRL(M5.mzKey(w.k)),s=Y().gl[L[0]];return s===undefined||s===w.key;};
const kalan=w=>{const gl=Y().gl;return havuz(w).filter(s=>!gl[s.id]&&!ayrik(w,s)&&var_(s,'y')&&(!var_(s,'b')||!w.es)&&(!var_(s,'e')||w.es));};

/* ---------- mektup dolaşımı ---------- */
function yolGun(c){if(!c||c===S.sehir&&S.mod==='sehir')return 1;let g=4;try{g=yolBilgi(c).g||4;}catch(e){}return cl(Math.ceil(g/2),1,10);}/* ulağın tek yönü, gün */
/* yazılı sahne kalmayınca yalnız haber mektubu gelir; cevabı oyuncunun kendi sözlerinden (FL_BEN) kurulur */
const kkey=w=>w.sv?'saray':M5.mzKey(w.k);
const haberVar=w=>!(DT()&&DT().surer(w))&&(window.FL_MEK[kkey(w)].h.some(x=>yeni_(x)&&(x[0]!=='!'||!w.es))||mAsama(w)>0&&window.FL_ASM[kkey(w)].s[mAsama(w)].some(x=>yeni_(x)&&uyar(w,x)));
/* flört düzeni (Ömer, 29 Aralık; kaynak/flort_arastirma.md, 8. bölüm; sözleri oyun_99_soz_flort.js): oyuncunun yazdığı mektubun değeri yalnız türüne değil, sırasına da bakar.
   Erken gönül sözü az eder, üst üste aynı cins solar, önce hâlini sorup sonra gönlünü açan kazanır, kırgınken iltifat işlemez (dürüst söz işler), iki kere kırılmışken ısrar batar, naz yapan karşılığı bir sonraki mektupta verir, lordun hanımına kur geri teper.
   t.ft: son tür ve kaç kez üst üste · t.kr: kaç kere kırıldı · t.nz: bekleyen karşılık */
const HIZ={sicak:2,sair:2,hazir:1,asi:1,nazli:1,utangac:1,magrur:0,ketum:0},NAZ=/^(nazli|utangac|magrur|ketum)$/;
function ton(w,tur){const m=M5.mz(w.k),t=T(w.key),f=t.ft||{},h=M5.mzKey(w.k),a=asama(w),kur=tur==='gonul',bos_=kur||tur==='saka';let p=m.mek.includes(tur)?4:m.mekS.includes(tur)?-1:2,n='',nz=0;
 if((t.kr||0)>=2&&bos_){p=-3;n='israr';}else if(t.kr&&bos_){p=Math.min(p,0);n='kir';}else if(t.kr){p=Math.max(p,3);n='al';}
 else if(w.sv&&kur){p=a<2?-2:0;n='evli';}else if(kur&&a===0&&!w.es){p=HIZ[h]==null?1:HIZ[h];n='erken';}
 else if(f.son===tur&&!w.es){p=Math.max(-1,p-Math.min(f.n||1,3));n='ayni';}
 else if(kur&&NAZ.test(h)&&!w.es&&!w.sv){nz=Math.max(p,3);p=1;n='naz';}else if(kur&&f.son==='hal'){p=Math.min(5,p+1);n='dinle';}
 return {p,n,nz};}
const tonSoz=(w,n)=>n?tekSec(((window.FL_DUZEN||{})[w.sv?'saray':M5.mzKey(w.k)]||{})[n]):'';
const tonYaz=(w,tur)=>{const t=T(w.key),f=t.ft;t.ft=f&&f.son===tur?{son:tur,n:(f.n||1)+1}:{son:tur,n:1};};
const turPuan=(w,tur)=>ton(w,tur).p;
const bosta=t=>!t.mek&&!t.yolda;
function yolla(w,ek){const t=T(w.key);t.yolda=1;if(ek.sid)Y().gl[ek.sid]=w.key;/* yoldaki mektubun metni başkasına verilmesin */Y().kuy.push(Object.assign({key:w.key},ek));}
function siradakiEk(w){const s=sirada(w,'m');return s?{sid:s.id}:haberVar(w)?{gen:1}:{};}
/* --- yazışmanın yaşı: yeni tanışılana yazılanla üç aydır yazışılana yazılan aynı olmaz (metinler oyun_63_soz_mektup.js) ---
   t.ms toplam mektup, t.ilk ilk mektubun günü. 0 yeni · 1 alışıyor · 2 sık yazışıyor · 3 üç ayı geçti */
const kacG=w=>{const t=T(w.key);return t.ilk==null?0:Math.max(0,S.gun-t.ilk);};
function mAsama(w){const n=T(w.key).ms,d=kacG(w);return n>=12&&d>=90?3:n>=7&&d>=40?2:n>=3&&d>=12?1:0;}
const yuzSay=w=>Object.keys(T(w.key).gor).filter(i=>{const s=coz().hepsi[i];return s&&var_(s,'y');}).length;
function yuzAsama(w){const c=yuzSay(w),a=c>=10?3:c>=6?2:c>=3?1:0;return Math.max(a,mAsama(w),w.es?2:0,(w.k.konus||0)>=6?1:0);}
function asama(w){return Math.max(mAsama(w),w.es?2:0,yuzAsama(w)>=1?1:0);}
const RK=['sıfır','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'];
const yaziyla=n=>n>=100?'yüzden fazla':n<10?RK[n]:(ON[Math.floor(n/10)]+(n%10?' '+RK[n%10]:''));
function sure0(d){return d<14?yaziyla(Math.max(1,d))+' gün':d<60?yaziyla(Math.floor(d/7))+' hafta':d<360?yaziyla(Math.floor(d/30))+' ay':yaziyla(Math.floor(d/360))+' yıl';}
const suredir=d=>sure0(d).replace(/gün$/,'gündür').replace(/hafta$/,'haftadır').replace(/ay$/,'aydır').replace(/yıl$/,'yıldır');
/* alıntı: karşı tarafın gerçekten yazdığı eski bir cümle; son yazılan değil, her biri bir kez */
const alintilik=x=>{const c=(String(x||'').match(/[^.!?…]+[.!?…]+/g)||[]).map(y=>y.trim()).find(y=>y.length>=22&&y.length<=105&&!/[“”"(){}]/.test(y));return c||'';};
function sakla(t,ad,x){const c=alintilik(x);if(!c)return;const L=t[ad]=t[ad]||[];if(!L.includes(c))L.push(c);if(L.length>8)L.splice(0,L.length-8);}
const uyar=(w,x)=>{const t=T(w.key);return !(/\{alinti\}/.test(x)&&(t.sz||[]).length<2||/\{onun\}/.test(x)&&(t.os||[]).length<2||/\{n\}/.test(x)&&t.ms<5||/\{sure0?\}/.test(x)&&kacG(w)<14);};
function doldur(w,x){if(!x)return x;const t=T(w.key),V={n:()=>yaziyla(t.ms),sure:()=>suredir(kacG(w)),sure0:()=>sure0(kacG(w)),alinti:()=>t.sz.shift(),onun:()=>t.os.shift()};
 return x.replace(/\{(n|sure0|sure|alinti|onun)\}/g,(m,k,i)=>{const v=String(V[k]());return /(^|[.!?…”] )$/.test(x.slice(0,i))?v.charAt(0).toLocaleUpperCase('tr')+v.slice(1):v;});}
const parcaA=(w,L)=>doldur(w,parca(L,x=>uyar(w,x)));
/* --- uzun mektup kâğıdı: selam + karşılık + haber + asıl söz + kapanış + imza (parçalar oyun_55_soz5.js) --- */
const kat=w=>gonul(w)>=57?1:0;
/* havuzdan hiç görülmemiş bir parça; kalmadıysa bos_ döner ve mektup o parçasız yazılır */
function parca(L,uy){return ozu(tekSec((L||[]).filter(x=>!uy||uy(x))));}
function onunMektubu(w,q){{const d=DT()&&DT().kagit(w,q);if(d)return {p:d.p.map(x=>yaz(x,w)),im:d.im,dert:1};}const kk=w.sv?'saray':M5.mzKey(w.k),R=window.FL_MEK[kk],A=window.FL_ASM[kk],t=T(w.key),s=q.sid&&coz().hepsi[q.sid],sz=!!s&&/(^|[^\p{L}])siz|[ıiuü]n[ıiuü]z(?!\p{L}*[ıi]ld)/iu.test(s.n[0].h.map(x=>x[1]).join(' '))&&['utangac','magrur','saray'].includes(kk)/* asıl söz "siz"li ise selam da öyle olsun */;
 const a=sz?Math.min(1,asama(w)):asama(w),la=Math.min(a,mAsama(w)),n=sz||a<1?0:kat(w),D=s&&DURUM.some(d=>var_(s,d));
 const sec_=(yeni,eski,orta)=>a===0?parcaA(w,yeni)||parca(orta[0]):a===1?parca(orta[n]):parcaA(w,eski.concat(n?orta[1]:[]));
 const P=[sec_(A.a[0],A.a[1],R.a)||(w.sv?'':'{ben},')],asil=s?s.n[0].h.map(x=>x[1]):[];
 /* aramız: yalnız mektuplaşmanın kendi yaşına göre; yüz yüze tanışıp yeni yazışılana "tanımıyorum" denmez */
 const ara=D||la<a&&la===0?'':parcaA(w,A.s[la]);
 /* yeni tanışılan kadın evinin hâlini anlatmaz; aramız paragrafı ve asıl söz varsa haber sonraki mektuba kalır, uzun yazışmaya metin yetsin */
 const hb=s&&(a===0||ara)&&!D?'':parca(R.h,x=>x[0]!=='!'||!w.es);
 if(q.tepki)P.push(q.tepki);if(D)P.push(...asil,hb);else P.push(ara,hb,...asil);P.push(sec_(A.k[0],A.k[1],R.k));sakla(t,'os',asil.join(' ')||hb);
 return {p:P.filter(Boolean).map(x=>yaz(x,w)),im:yaz(a===0?(w.sv?'':w.ad):parca(R.i)||(w.sv?'':w.ad),w)};}
/* HİTAP: kadın "siz" diyorsa cevap mektubunun selamı, haberi ve kapanışı da siz'li olur; tek mektupta sen ile siz karışmaz (sözler: FL_SIZ, DERT_SIZ, oyun_99_soz_flort.js) */
const KEL={sen:'siz',sana:'size',seni:'sizi',senin:'sizin',seninle:'sizinle',senden:'sizden',sende:'sizde'},SZ_=/(^|[^\p{L}])siz|[ıiuü]n[ıiuü]z(?!\p{L}*[ıi]ld)/giu,SN_=/(^|[^\p{L}])(sen|sana|seni|senin\p{L}*|senden|sende)(?!\p{L})|(yorsun|[mts][ıiuü]n|(?<!ka)d[ıiuü]n)(?!\p{L})/giu;
let sizL=null;
function sizle(x){if(!x)return x;sizL=sizL||window.FL_SIZ.split('\n').map(y=>y.split('|'));sizL.forEach(p=>{if(x.includes(p[0]))x=x.split(p[0]).join(p[1]);});
 return x.split(/(“[^”]*”)/).map((y,i)=>i%2?y:y.replace(/(^|[^\p{L}])([Ss])(en|ana|eni|enin|eninle|enden|ende)(?!\p{L})/gu,(m,a,s,b)=>a+s+KEL['s'+b].slice(1))).join('');}
const say_=(x,R)=>(String(x||'').replace(/“[^”]*”/g,'').match(R)||[]).length;
/* t.mek'teki mektup hikâyeninse hikâyenin hitabı; ateş mektubunda ve ötekilerde kadının son mektubundaki hitap. Seçilen söz kendi hitabını taşıyorsa o kazanır */
function hitapSiz(w,soz,tur,anl){const t=T(w.key),m=/^(dert|ates)\.([^.]+)/.exec(!tur&&!anl&&t.mek&&t.mek.sid||''),hik=a=>window.DERT_SIZ.includes(' '+a+' ')||/_h$/.test(a)&&a!=='azak_h';
 if(m&&m[1]==='dert')return hik(m[2]);
 const s=t.mkt.filter(x=>!x.b).slice(-1)[0],y=s?(s.p||[]).join(' '):'',a=say_(y,SZ_),b=say_(y,/(^|[^\p{L}])(sen|sana|seni|senin\p{L}*|senden|sende)(?!\p{L})|yorsun(?!\p{L})/giu);
 if(m)return a>b||a===b&&hik(m[2]);
 const o=a>b||!!w.sv&&w.key!=='sv:l:azak';return say_(soz,SZ_)>0||o&&(!!tur||!say_(soz,SN_));}
/* selam, hâl ve kapanış bu mektup için bir kez seçilir (t.par); "Baştan yaz" yalnız asıl sözü değiştirir, metin harcamaz */
function benimMektubum(w,soz,cevap,tur,anl){const t=T(w.key),sz=hitapSiz(w,soz,tur,anl),cv=x=>sz?sizle(x):x,R=window.FL_MEKB,B=window.FL_BENM,a=asama(w),la=mAsama(w),n=a<1?0:kat(w),yer=S.kusatma?'kus':masada()&&!cevapYolda(w)?'ev':S.mod==='dunya'||S.aktif?'yol':cevap?'sehir':'ev';
 if(!t.par||t.par.yer!==yer||t.par.c!==!!cevap||t.par.as!==a||!!t.par.sz!==sz){const uy=x=>cevap||x[0]!=='@',L=(yeni,eski,orta)=>a===0?yeni.concat():a===1?orta[n]:eski.concat(n?orta[1]:[]),ilk=a===0&&!t.mkt.some(m=>m.b)&&!w.es;
  t.par={yer,c:!!cevap,as:a,sz,a:cv(parca(L(B.a[0],B.a[1],R.a),uy)||parca(R.a[n],uy)||'{ad},'),b:ilk?cv(parca(B.ilk)):la<a&&la===0?'':doldur(w,cv(parca(B.b[la],x=>uyar(w,x)))),h:ilk?'':cv(parca(R[yer])),k:cv(parca(L(B.k[0],B.k[1],R.k))||parca(R.k[n]))};}
 if(tur)soz=cv(soz);return {p:[t.par.a,cv(t.htc),t.par.b,t.par.h,soz,t.par.k].filter(Boolean).map(x=>yaz(x,w)),im:S.ad||'',sz:yaz(soz,w)};}
/* oyuncunun asıl sözü de yazışmanın yaşına uyar; o yaşa ait söz bitince ortak sözlerden seçilir */
const sozler=(w,tur)=>{const B=window.FL_BENM.soz[tur],G=window.FL_BEN[tur][2],a=asama(w),L=!B?G:a===0?B[0]:a>=2?B[1].concat(G):G;return L.some(yeni_)?L:G;};
function gist(w,tur){const t=T(w.key),K=t.gs=t.gs||{};if(t.gsa!==asama(w)){Object.keys(K).forEach(k=>{K[k]=null;});t.gsa=asama(w);}return K[tur]=K[tur]||tekSec(sozler(w,tur));}
const yazabilir=(w,tur)=>!!((T(w.key).gs||{})[tur]||sozler(w,tur).some(yeni_));
const cevapYolda=w=>{const m=T(w.key).mek;return !!(m&&m.yer==='ulak');};
const nerede=()=>S.kusatma?'Surların dibinden':S.mod==='dunya'||S.aktif?'Yoldan':(CITIES[S.sehir]||{}).ad||'';
const yerAd=m=>m.y||(CITIES[m.c]||{}).ad||'';
const mkt=(t,m)=>{t.mkt.push(m);t.ms=(t.ms||0)+1;if(t.ilk==null)t.ilk=m.g;if(t.mkt.length>24)t.mkt.splice(0,t.mkt.length-24);};
function gun(){if(!S||S.ekran!=='oyun'||ogr()||kucuk())return;const y=Y();
 /* eski düzenin tek cümlelik özlem/sitem mektupları yerine bu yazışma gelir */
 if(S.gelen)S.gelen=S.gelen.filter(g=>!(g.gun===S.gun&&!g.okundu&&(g.tur==='ozlem'||g.tur==='sitem')&&kim((g.tip==='sv'?'sv:':'k:')+g.id)&&(KD()||kim((g.tip==='sv'?'sv:':'k:')+g.id).k.cins!=='e')));
 y.kuy=y.kuy.filter(q=>kim(q.key));davetGun();
 Object.keys(y.th).forEach(key=>{const t=y.th[key],m=t.mek;if(m&&m.yer==='ev'&&!m.cez&&S.gun-m.g>=30){m.cez=1;const w=kim(key);if(w){const si=tekSec(M5.mz(w.k).sitem);if(si)mkt(t,{b:0,g:S.gun,c:w.c,p:[yaz(si,w)],im:w.ad});bilx(`💔 ${w.ad} cevap alamadığı için kırıldı.`);}}});
 /* kayıt şişmesin: toplam satır çoğalınca en eski yazışmaların yalnız son satırları kalır */
 {const H=Object.values(y.th);let n=H.reduce((a,t)=>a+t.log.length,0);if(n>1500)H.filter(t=>t.log.length>12&&!t.mek&&!t.sahne).sort((a,b)=>(a.log[a.log.length-1].g||0)-(b.log[b.log.length-1].g||0)).forEach(t=>{if(n>1200){n-=t.log.length-12;t.log=t.log.slice(-12);}});
  const M=H.reduce((a,t)=>a+(t.mkt||[]).length,0);if(M>150)H.forEach(t=>{if(t.mkt&&t.mkt.length>6)t.mkt=t.mkt.slice(-6);});}
 if(S.gun-y.son<(y.ara||8))return;
 /* aynı anda en çok iki yazışma: ulaklar yolu sürekli kesmesin */
 if(y.kuy.length+Object.values(y.th).filter(t=>t.mek&&S.gun-t.mek.g<15).length>=2)return;
 const L=tanidik().filter(w=>{const t=T(w.key);return (gonul(w)>=12||DT()&&DT().devam(w))&&bosta(t)&&(sirada(w,'m')||haberVar(w))&&!yaninda(w)&&!(S.mod==='sehir'&&S.sehir===w.c);});if(!L.length)return;
 const hk=w=>DT()&&DT().devam(w)?35:0;/* başlamış hikâye ötekilerin arasında kaybolmasın */L.sort((a,b)=>hk(b)-hk(a)+gonul(b)+hs(b.key+S.gun)%50-gonul(a)-hs(a.key+S.gun)%50);const w=L[0];y.son=S.gun;y.ara=8+hs('a'+S.gun)%7;yolla(w,Object.assign(siradakiEk(w),{yz:S.gun,g:S.gun+yolGun(w.c)}));}
/* savaş ve kuşatma: gönlü en yüksek olan, o hâle özel mektubunu yollar */
function durumMektubu(d,bek){if(!S||ogr())return;const y0=Y();if(y0.dm!=null&&S.gun>=y0.dm&&S.gun-y0.dm<20)return;const L=tanidik().filter(w=>bosta(T(w.key))&&!w.sv).sort((a,b)=>gonul(b)-gonul(a));
 for(const w of L){const s=sirada(w,'m',d);if(s){y0.dm=S.gun;yolla(w,{sid:s.id,yz:S.gun,g:S.gun+bek});return;}}}
/* eski ekrandaki armağan da günlük gönül sınırına (GUNLUK) sayılır. 29 Aralık denge botu: armağan sınırın üstüne +22 ekliyordu, gönül 70 iki üç güne iniyordu */
{const f=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet,k=sh&&sec==='hediye'&&(S.kisiler||[]).find(x=>x.id===sh.id),g0=k?(k.gonul||0):0;const r=f.apply(this,arguments);try{const d=k?(k.gonul||0)-g0:0;const w=d>0&&kim('k:'+k.id);if(w){const t=T(w.key);if(t.gk==null||t.gk.g!==S.gun)t.gk={g:S.gun,n:0};const ver=Math.min(d,Math.max(0,GUNLUK-t.gk.n));k.gonul=g0+ver;t.gk.n+=ver;if(sh.sonuc)sh.sonuc.d=ver;if(S.son&&S.son.chg)S.son.chg=S.son.chg.map(c=>/Gönül/.test(c[0])?[`💗 Gönül ${isaret(ver)} (${k.gonul}/100)${ver<d?' · bugünlük bu kadar':''}`,ver>0]:c);}}catch(e){}return r;};}
{const f=gunIsle;gunIsle=function(){const r=f.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('fl54',e);}return r;};}
{const f=savasBitir;savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti,r=f.apply(this,arguments);try{if(sv&&!once&&sv.dusman&&sv.dusman.sayi>=15&&!sv.ogr)durumMektubu(s==='zafer'?'zafer':'yenil',1);}catch(e){}return r;};}
{const f=kusGun;kusGun=function(){const r=f.apply(this,arguments);try{const K=S.kusatma;if(K&&!K.bitti){if(!K.fl54){K.fl54=1;durumMektubu('kus',1);}if(DOM)setTimeout(()=>{try{ulak();}catch(e){}},700);}}catch(e){}return r;};}

/* mektubu eline ver: içerik yazışmaya işlenir */
function teslim(q,yer){if(DT())DT().once(q);const y=Y(),w=kim(q.key);y.kuy=y.kuy.filter(x=>x!==q);if(!w)return null;const t=T(w.key);t.yolda=0;let d=0;
 if(q.puan!=null){d=ode(w,q.puan);if(w.sv)w.k.risk=cl((w.k.risk||0)+3,0,100);if(q.puan<0)t.kr=(t.kr||0)+1;else if(q.puan>=3)t.kr=0;}
 const s=q.sid&&coz().hepsi[q.sid];let M=onunMektubu(w,q);try{if(window.__ht78&&!M.dert)M=window.__ht78.mektup(w,q,M);}catch(e){if(window.console)console.error('ht78',e);}/* nazın karşılığı: bir önceki mektupta geçiştirdiği söz */if(q.naz)t.nz=q.naz;else if(t.nz&&!M.dert&&!t.kr){const x=tonSoz(w,'gec');d+=ode(w,t.nz);t.nz=0;if(x)M.p.splice(Math.max(1,M.p.length-1),0,yaz(x,w));}
 mkt(t,Object.assign({b:0,g:q.yz==null?S.gun:q.yz,c:w.c,d},M));if(!M.dert)davetEt(w,q);if(s){gordu(w,s);if(s.n[0].o.length)t.mek={sid:s.id,yer,g:S.gun};}
 else if(q.gen&&Object.keys(window.FL_BEN).some(k=>yazabilir(w,k))){t.mek={gen:1,yer,g:S.gun};}
 t.okunmadi=1;return w;}
/* yanına çağırma: arası iyi olan kadın mektubunun sonunda buluşmaya çağırır; süresi ve yeri Görevler'dedir (y.dav, listeleyen oyun_78). Gidilirse gönül +6, gidilmezse −4 */
const DAV=['{sehir} şehrindeyim. Ay dolana kadar her akşam kapının önündeki kandili yakacağım. Gelirsen ışığı tanırsın.','Kâğıda sığmayan bir şey var, yüzüne söylemek istiyorum. {sehir} yolunu biliyorsun.','Bu mektubu son kez uzun yazdım. Gerisini {sehir} sokaklarında, yan yana yürürken anlatırım.','{sehir} pazarında kiraz çıkmış. Tek başına yenmiyor. Gel.','Ulaklardan sıkıldım, hepsi aynı kokuyor. {sehir} uzak değil, kendin gel bu sefer.','Pencerem {sehir} yoluna bakıyor. Her atlıda ayağa kalkmaktan yoruldum.','Sana bir şey sakladım. Yollasam kaybolur, sen gelirsen elden veririm. {sehir}, unutma.','Halam seni merak ediyor, ben de öyle demiş gibi yaptım. {sehir} şehrinde bekliyoruz. Yani bekliyorum.','{sehir} şehrinde şenlik kuruluyor. Kalabalıkta yalnız durmak istemiyorum.','Yazdıklarını okurken sesini uyduruyorum, artık doğrusunu duymak istiyorum. {sehir} şehrindeyim.'];
const CAG={sicak:25,asi:25,hazir:28,sair:32,nazli:38,utangac:42,magrur:45,ketum:45};
function davetEt(w,q){const y=Y();if(Object.values(y.th).some(t=>t.ht&&t.ht.dv)/* aynı anda tek buluşma sözü */||w.sv||w.es||y.dav||q.puan<0||T(w.key).kr||gonul(w)<(CAG[M5.mzKey(w.k)]||30)/* ağır huylu olan daha geç çağırır */||asama(w)<1||S.gun-(y.dson==null?-99:y.dson)<18||yaninda(w)||!CITIES[w.c])return;const L=DAV.map((x,i)=>i).filter(i=>!(y.dvg||[]).includes(i));if(!L.length)return;const i=L[hs(w.key+S.gun)%L.length];(y.dvg=y.dvg||[]).push(i);
 let g=6;try{g=yolBilgi(w.c).g||6;}catch(e){}y.dav={key:w.key,son:S.gun+Math.max(14,g*2+8)};const m=T(w.key).mkt.slice(-1)[0];if(m)m.p.push(DAV[i].replace('{sehir}',CITIES[w.c].ad));}
function davetGun(){const y=Y(),D=y.dav;if(!D)return;const w=kim(D.key);if(!w||w.es){y.dav=null;return;}if(S.gun>D.son){y.dav=null;y.dson=S.gun;w.k.gonul=cl(gonul(w)-4,0,100);bilx(`💔 ${w.ad} seni bekledi, gelmedin (gönül −4).`);}}
function davetGeldi(w){const y=Y();if(!y.dav||y.dav.key!==w.key)return;y.dav=null;y.dson=S.gun;w.k.gonul=cl(gonul(w)+6,0,100);bilx(`♥ ${w.ad} çağırmıştı, geldin (gönül +6).`);}
const mekSec=(m,w)=>m.gen?Object.keys(window.FL_BEN).filter(k=>yazabilir(w,k)).map(k=>({tur:k,t:window.FL_BEN[k][0],p:turPuan(w,k),k:''})):coz().hepsi[m.sid].n[0].o;
/* gidiş + bir gün yazma + dönüş */
const sure=w=>yolGun(w.c)*2+1;
function yolaVer(w,ek){const y=yolGun(w.c),q=Object.assign({g0:S.gun,v:S.gun+y,yz:S.gun+y+1,g:S.gun+y*2+1},ek);if(AK()){AK().yolda(w,q,gvU(w));}T(w.key).gv=0;yolla(w,q);}
/* yakalanma tehlikesi ve güvenilir ulak: oyun_99_ask.js. Parası mühürlenince kesilir */
const AK=()=>window.__ak99,gvU=w=>{const t=T(w.key);if(!t.gv||S.para<AK().GVN)return false;S.para-=AK().GVN;return true;};
function mekCevap(w,o){const t=T(w.key),X=o.tur?ton(w,o.tur):null;if(X){o=Object.assign({},o,{p:X.p,k:tonSoz(w,X.n)});tonYaz(w,o.tur);}else t.ft=null;const M=t.taslak&&t.taslak.p?t.taslak:benimMektubum(w,o.tur?gist(w,o.tur):o.t,true,o.tur);if(o.tur&&t.gs)t.gs[o.tur]=null;mkt(t,{b:1,g:S.gun,y:nerede(),p:M.p,im:M.im,sz:M.sz});sakla(t,'sz',M.sz);t.taslak=null;t.par=null;t.mek=null;t.htc=null;t.ol=null;if(o.b)t.bay[o.b]=1;if(DT())DT().cevap(w,o);try{kazan('hitabet',3);}catch(e){}
 yolaVer(w,Object.assign({tepki:o.k,puan:o.p},X&&X.nz?{naz:X.nz}:{},o.p<0&&gonul(w)<20?{}:siradakiEk(w)));}
/* evden yeni mektup */
const ucret=w=>10+yolGun(w.c)*4;
function yeniTaslak(w,tur){const t=T(w.key),x=gist(w,tur);if(!x)return null;t.taslak=Object.assign({tur},benimMektubum(w,x,false,tur));return t.taslak;}
/* bugün olanları anlat (oyun_99_dedi): d olduğu gibi, b büyüterek, y gizleyerek */
function anlTaslak(w,id,h){const t=T(w.key),x=window.__dd99.metin(w,id,h);if(!x)return null;return t.taslak=Object.assign({anl:[id,h]},benimMektubum(w,x,!!t.mek,null,1));}
function yeniMektup(w,tur,hed){const t=T(w.key),u=ucret(w),A=t.taslak&&t.taslak.anl;if(!A&&!window.FL_BEN[tur]||!bosta(t)||S.para<u||!masada()||!A&&!yazabilir(w,tur))return false;const m=M5.mz(w.k),z=A&&window.__dd99.yazildi(w,A[0],A[1],yolGun(w.c));const X=z?null:ton(w,tur);let p=z?z.p:X.p,k=z?z.k:tonSoz(w,X.n)||(X.n==='erken'||X.p<=0?'':tekSec([m.y[tur]]));if(X)tonYaz(w,tur);
 if(hed){const g=Object.keys(MALLAR).find(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);if(!g)return false;S.stok[g]--;p+=ekPay(w,4,'Hediye bilir');k=[tekSec([m.y.hediye]),k].filter(Boolean).join(' ');}
 const M=A||t.taslak&&t.taslak.tur===tur?t.taslak:yeniTaslak(w,tur);S.para-=u;if(!A)t.gs[tur]=null;t.par=null;mkt(t,{b:1,g:S.gun,y:nerede(),p:M.p.concat(hed?['(Yanına bir armağan koydun.)']:[]),im:M.im,sz:M.sz});t.htc=null;t.ol=null;sakla(t,'sz',M.sz);t.taslak=null;try{kazan('hitabet',2);}catch(e){}
 yolaVer(w,Object.assign({tepki:k,puan:p},X&&X.nz?{naz:X.nz}:{},siradakiEk(w)));return true;}

/* ---------- yüz yüze ---------- */
/* her sohbet temiz sayfa açar: biten konuşmanın satırları bir daha gösterilmez */
function sahneAc(w){const t=T(w.key);if(t.sahne)return true;
 /* günlük gönül sınırı dolduysa yeni sahne açılmaz: açılsa söz boşa harcanır, gönül artmaz ve yarın konuşacak söz kalmaz (29 Aralık denge botu: aynı gün üç sahne açan 16'da takılıyordu) */
 if(!w.es&&!w.sv&&t.gk&&t.gk.g===S.gun&&t.gk.n>=GUNLUK)return false;
t.log=[];const s=sirada(w,'y');if(!s)return false;gordu(w,s);t.sahne={sid:s.id,i:0,top:0};{const x=window.__ht78&&window.__ht78.basBolum(w);if(x)t.sahne.ar=x;if(AK()&&!(x&&/^ht\|(ak|at|kus)/.test(x))){const a=AK().acilis(w);if(a)not(t,0,yaz(a,w));}}if(DT()){const a=DT().yuz(w);if(a)not(t,0,yaz(a,w));}
 /* hatırladığın bir sırrı söyleme fırsatı: sahnede yalnız bir bölümde çıkar */
 if(!w.sv){const R=M5.mz(w.k).hat.filter(yeni_),h=M5.hatirlar(w.k).filter(c=>yeni_(M5.hatSoz(w.k,c)));if(h.length&&R.length){const c=pick(h);t.sahne.hc={c,t:goruldu(M5.hatSoz(w.k,c)),k:goruldu(R[0])};}}
 bolumAc(w);return true;}
/* sohbet uzasın: sahne bitince laf lafı açar. Önce tanışıklığa uyan ek bölümler (oyun_63_soz_ara.js, en çok iki), onlar bitmişse konuşma sıradaki sahneye akar */
let ARA=null;
function araCoz(){if(ARA)return ARA;ARA={};Object.keys(window.FL_ARA||{}).forEach(g=>{let n=null;String(window.FL_ARA[g]).split('\n').forEach(r=>{r=r.trim();if(!r)return;const c=r[0],v=r.slice(1).trim();
 if(c==='#'){const [i,a,b]=v.split('|').map(x=>+x);n={id:'ara.'+g+'.'+i,g,a,b,h:[],o:[]};ARA[n.id]=n;}else if(c==='>'||c==='~')n.h.push([c==='~'?1:0,v]);else if(c==='-'){const [t,p,k]=v.split('|').map(x=>x.trim());n.o.push({t,p:+p||0,k:k||'',b:null});}});});return ARA;}
const araSec=w=>{if(w.sv)return null;const g=M5.mzKey(w.k),a=yuzAsama(w),gl=Y().gl;return Object.values(araCoz()).find(x=>x.g===g&&x.h.every(h=>uyK(h[1]))&&x.o.every(o=>uyK(o.t)&&uyK(o.k))&&x.a<=a&&a<=x.b&&!gl[x.id])||null;};
function uzat(w,s){const t=T(w.key),gl=Y().gl;if((s.u||0)<2){const x=araSec(w);if(x){s.u=(s.u||0)+1;s.ar=x.id;gl[x.id]=w.key;return true;}}
 if(s.u||s.z)return false;const x=sirada(w,'y');if(!x)return false;const a=yuzAsama(w),mes=a<2&&['utangac','magrur'].includes(M5.mzKey(w.k));
 const gc=parca(window.FL_GEC,y=>(y[0]!=='@'||a>=2)&&!(mes&&/gidersen|kalkma|yüzüne|nefes al|git\.|Bak /.test(y)));if(gc)not(t,0,yaz(gc,w));gordu(w,x);s.sid=x.id;s.i=0;s.z=1;return true;}
function bolum(t){const s=t.sahne;if(s&&s.ar&&/^ht\|/.test(s.ar)){const k=Object.keys(Y().th).find(k=>Y().th[k]===t),w=k&&kim(k);return w&&window.__ht78?window.__ht78.bolum(s.ar,w):null;}if(s&&s.ar)return araCoz()[s.ar]||null;if(!s||!coz().hepsi[s.sid])return null;return coz().hepsi[s.sid].n[s.i];}
function bolumAc(w){const t=T(w.key),s=t.sahne;const b=bolum(t);if(!b){t.sahne=null;return;}b.h.forEach(([a,m])=>not(t,a?2:0,yaz(m,w)));}
function secenek(w){const t=T(w.key),b=bolum(t);if(!b)return [];const L=b.o.map((o,i)=>({o,i})).sort((x,y)=>hs(w.key+x.o.t)-hs(w.key+y.o.t));
 const H=t.sahne.hc;if(H&&!t.sahne.ar&&t.sahne.i===1&&!t.sahne.hat)L.push({o:{t:H.t,p:4,k:H.k,hat:H.c},i:'h',ik:'💭'});return L;}
function sec(w,o){const t=T(w.key),s=t.sahne;not(t,1,yaz(o.t,w));let gy=0;try{gy=kiyHit();}catch(e){}const d=ode(w,gy>0?ekPay(w,o.p,'Şık giyim'):o.p);not(t,0,yaz(o.k,w),{d});if(o.b)t.bay[o.b]=1;s.top+=o.p;t.son=S.gun;w.k.son=Math.max(w.k.son||0,S.gun-1);
 if(o.hat){s.hat=1;w.k.hat162=w.k.hat162||{};w.k.hat162[o.hat]=S.gun;}
 const sn=coz().hepsi[s.sid],ar=s.ar,ht=/^ht\|/.test(ar||'');if(ht&&window.__ht78)window.__ht78.yap(o,w,ar);if(ar)s.ar=null;else s.i++;
 if(s.top<=-3)t.kr=(t.kr||0)+1;else if(s.top>=5)t.kr=0;
 if(s.top<=-5){not(t,2,`${w.ad} bugün daha fazla konuşmak istemiyor.`);t.kus=S.gun;t.sahne=null;return 'son';}
 if((!ar||ht)&&s.i<sn.n.length)return 'sur';if(uzat(w,s))return 'sur';
 try{kazan('hitabet',4);}catch(e){}
 if(s.top>=7&&!w.sv){const c=M5.ogret(w.k);if(c){const a=M5.acSoz(w.k,c);if(yeni_(a))not(t,0,yaz(goruldu(a),w));not(t,2,`Onu biraz daha tanıdın: ${M5.kisaSoz(w.k,c)}`);}}
 t.sahne=null;return 'son';}

const sozKaldi=w=>!!sirada(w,'y');
window.__fl54={ton,sizle,benEk,asama,mAsama,yuzAsama,onunMektubu,benimMektubum,sure0,Y,sozKaldi,haberVar,yazabilir,T,kim,tanidik,coz,havuz,sirada,sahneAc,bolumAc,bolum,secenek,sec,teslim,mekCevap,mekSec:m=>mekSec(m,kim(Object.keys(Y().th).find(k=>Y().th[k].mek===m))),yeniMektup,yeniTaslak,anlTaslak,sure,gun,durumMektubu,yaninda,masada,kalan};
if(!DOM)return;

/* ================= EKRAN ================= */
const REN={sicak:'#d9824a',ketum:'#7d93a8',nazli:'#d56a92',sair:'#8f7bc4',hazir:'#d1a63c',utangac:'#8bb27a',magrur:'#b8503f',asi:'#3f9e95'};
const FON={lord:'divan',tuccar:'liman',han:'han',dul:'gece'};
const el=document.createElement('div');el.id='fl54';el.hidden=true;document.body.appendChild(el);
let AC=null,bekT=0,durdu=false;/* AC: {m:'liste'|'kisi'|'ulak',key,q,yer:'y'|'m'} */
const acik=()=>!el.hidden;
function dur(){const a=S.aktif;if(a&&!a.durdu){a.durdu=true;a.fl54=1;}}
function devam(){const a=S.aktif;if(a&&a.fl54){a.fl54=0;a.durdu=false;try{zamanla();}catch(e){}}}
function ac(o){if(kucuk()){toast('Bu işler 18 yaşından sonra açılır.');return;}AC=o;if(el.hidden){el.hidden=false;dur();}ciz();}
function kapat(){clearTimeout(bekT);if(AC&&AC.key){const t=T(AC.key);t.taslak=null;if(t.mek&&t.mek.yer==='ulak')t.mek.yer='ev';}AC=null;el.hidden=true;el.innerHTML='';kaydet();devam();render();}
const yuz=(w,r)=>portre(Object.assign({},w.p,{ruh:r||'notr',uid:'f54'+hs(w.key)}));
const dg=(a,ic,cls,kap,ek)=>`<button data-f="${a}" class="${cls||''}" ${ek||''} ${kap?'disabled':''}>${ic}</button>`;
function balon(x,w,i,L){if(x.b===2)return `<p class="an">${esc(x.m)}</p>`;const yeniGun=i===0||L[i-1].g!==x.g;const d=x.d?`<em class="${x.d>0?'a':'e'}">${x.d>0?'♥ +':'♥ −'}${Math.abs(x.d)}</em>`:'';
 return `${yeniGun?`<time>${S.gun===x.g?'Bugün':(S.gun-x.g)+' gün önce'}</time>`:''}<div class="b ${x.b?'sen':'o'}${x.mk?' mk':''}"><p>${esc(x.m)}</p>${d}</div>`;}
/* ---- mektup kâğıdı ---- */
const kacGun=g=>S.gun<=g?'bugün':(S.gun-g)+' gün önce',ay=g=>{const n=S.gun;try{S.gun=Math.max(0,g);return tarih();}catch(e){return '';}finally{S.gun=n;}};
const HT=()=>window.__ht78;
const kagit=(m,w)=>`<article class="kg${m.b?' bn':''}">${HT()&&!m.b?HT().kagitEk(m):''}<small>${esc(yerAd(m))}${ay(m.g)?' · '+esc(ay(m.g)):''}</small>${m.p.map(x=>`<p${x[0]==='('?' class="pr"':''}>${esc(x)}</p>`).join('')}<b class="im">${esc(m.im||'')}</b><u class="mh"${HT()&&!m.b?` style="background:radial-gradient(circle at 38% 32%,#ffffff40,transparent 60%),${HT().renk(w)};color:#fff3da;box-shadow:0 2px 5px #0006,inset 0 0 0 4px #0003"`:''}>${esc((m.b?S.ad||'S':w.ad).slice(0,1))}</u></article>`;
/* ulağın nerede olduğu; onun kendiliğinden yazdığı mektup gelmeden bilinmez */
const yolQ=w=>Y().kuy.find(q=>q.key===w.key&&q.g0!=null);
function yolNe(w){const q=yolQ(w);if(!q)return '';const c=(CITIES[w.c]||{}).ad||'';return S.gun<q.v?`Ulak ${c} yolunda, ${q.v-S.gun} gün sonra varır`:S.gun<=q.yz&&S.gun<q.g?`Mektubun ulaştı, ${w.ad} cevabını yazıyor`:S.gun<q.g?`Cevabı yolda, ${q.g-S.gun} gün sonra sende`:'Cevabı geldi, ulak seni arıyor';}
function yolSerit(w){const q=yolQ(w);if(!q)return '';const o=S.gun<=q.v?(S.gun-q.g0)/Math.max(1,q.v-q.g0):S.gun<=q.yz?1:1-(S.gun-q.yz)/Math.max(1,q.g-q.yz);return `<div class="ys"><span>Sen</span><i><u style="left:${Math.round(cl(o,.05,.95)*100)}%"${S.gun<=q.v?' class="gt"':''}>${S.gun<=q.v?'🐎':'✉'}</u></i><span>${esc(w.ad)}</span></div><p class="nt">${esc(yolNe(w))}</p>`;}
/* kadın nerede, oraya nasıl gidilir */
function yerSatir(w){if(yaninda(w)||w.es||w.k.baska||!CITIES[w.c]||S.kusatma)return '';let g=0;try{g=yolBilgi(w.c).g;}catch(e){}const D=Y().dav,c=D&&D.key===w.key?` · seni ${Math.max(0,D.son-S.gun)} gün bekliyor`:'';return S.sehir===w.c&&S.mod==='sehir'?'':`<p class="nt"><b>${esc(w.ad)} ${esc(CITIES[w.c].ad)} şehrinde</b>${g?` · ${g} gün yol`:''}${c}</p>${S.aktif?'':dg('git','Yanına yola çık','dz')}`;}
/* evlenme teklifi: gönül 70 olunca hep altta durur, şartları oyun_98_nikah.js yazar */
const NK=w=>!!(window.__nk98&&window.__nk98.var_(w)),evlDg=w=>{if(!NK(w))return AK()&&AK().kacVar(w)?dg('kac','🐎 Kaçır','evl'):'';const n=window.__nk98.eksik(w);const kv=AK()&&AK().kacVar(w);const e=dg('evl',`💍 Evlenme teklif et <small>· ${n?n+' şart eksik':'hazır'}</small>`,'evl');return kv?`<div class="ik">${e}${dg('kac','🐎 Kaçır','evl')}</div>`:e;};
const anlDg=w=>window.__dd99&&window.__dd99.anlat(w).length?dg('anl','📖 Bugün olanları anlat','op'):'';
function mektupCiz(w,t){const L=t.mkt,G=AC.i!=null&&L[AC.i]?L[AC.i]:L[L.length-1],ds=!AC.i&&AC.i!==0;let g='',f='';const eskiDg=dg('hatira',`Hatıra kutusu${L.length>1?` · ${L.length} mektup`:''}`,'dz');
 if(AC.hat&&HT())return {g:HT().sayfa(w),f:dg('sonm','Son mektuba dön','go')};
 if(t.taslak){const KT=window.__kt99;if(AC.kt&&KT)return {g:kagit({b:1,g:S.gun,y:nerede(),p:t.taslak.p,im:t.taslak.im},w),f:KT.mektupAlt(w,dg,AC.kt)};return {g:kagit({b:1,g:S.gun,y:nerede(),p:t.taslak.p,im:t.taslak.im},w),f:`<p class="nt">${t.mek?`Ulak ${yolGun(w.c)} günde varır, cevabı ${sure(w)} gün sonra gelir.`:`Ulak ${ucret(w)} akçe. ${yolGun(w.c)} günde varır, cevabı ${sure(w)} gün sonra gelir.`}${t.taslak.anl?' '+window.__dd99.haber(w,t.taslak.anl[0],yolGun(w.c)):''}</p>${AK()?AK().tehlike(w,t.gv)+(w.es?'':dg('gvn',`${t.gv?'✓ ':''}Güvenilir ulak · +${AK().GVN} akçe`,'dz'+(t.gv?' on':''),!t.gv&&S.para<AK().GVN+(t.mek?0:ucret(w)))):''}${KT&&!w.sv?dg('kta',t.taslak.kt?'✓ Eklendi':'📖 Alıntı, şiir ya da kitap ekle','dz'+(t.taslak.kt?' on':''),!!t.taslak.kt,'data-k="1"'):''}<div class="ik">${dg('muhur','Mühürle, yolla','go')}${dg('bastan','Baştan yaz')}</div>`};}
 g=G?(HT()&&!G.b?(x=>x?`<p class="ha">${esc(x)}</p>`:'')(HT().sonSoz(w,L.indexOf(G))):'')+kagit(G,w)+(HT()&&!G.b?HT().altNot(G):'')+(G.d?`<p class="an">${G.d>0?`Son mektubun gönlünü aldı. ♥ +${G.d}`:G.b?'':`Kırgın. ♥ −${Math.abs(G.d)}`}</p>`:''):`<p class="an">${t.yolda?'':'Aranızda henüz mektup yok. İlkini sen yaz.'}</p>`;
 if(!ds)return {g,f:dg('hatira','‹ Hatıra kutusuna dön')};
 if(AC.anl!=null&&window.__dd99&&!(DT()&&DT().sus(w))&&(t.mek&&(t.mek.yer==='ulak'||masada())||!t.mek&&masada()&&bosta(t))){const DD=window.__dd99,o=AC.anl&&DD.bul(AC.anl);return {g,f:(o?`<p class="nt"><b>${esc(DD.ad(o,w))}</b><br>Nasıl yazacaksın?</p>`+DD.HAL.map(h=>dg('anh',h[1],'op',!DD.halVar(w,o.id,h[0]),`data-h="${h[0]}"`)).join(''):'<p class="nt">Hangisini anlatacaksın?</p>'+DD.anlat(w).map(o=>dg('ans',esc(DD.ad(o,w)),'op',0,`data-i="${o.id}"`)).join(''))+dg('anv','‹ Başka bir şey yaz','dz')};}
 if(DT()&&DT().sus(w))f=`<p class="nt">${w.k.baska?esc(w.ad)+' evlendi, artık mektuplarını almıyor.':esc(w.ad)+' artık mektuplarını almıyor. Söyleyeceğin varsa yanına gitmelisin.'}</p>${yaninda(w)?dg('yy','Yanına git, konuş','go'):''}${eskiDg}`;
 else if(t.mek){const kap=t.mek.yer!=='ulak'&&!masada();
  if(kap)f='<p class="nt">Bu mektuba artık evindeki odadan cevap yazabilirsin.</p>'+eskiDg;
  else if(t.ol&&HT())f='<p class="nt">Buna ne diyorsun?</p>'+HT().CVP[t.ol.t].map((c,i)=>dg('htc',esc(c[0]),'op',0,`data-i="${i}"`)).join('')+eskiDg;
  else if(AC.yaz)f='<p class="nt">Mektubunda asıl ne demek istiyorsun?</p>'+mekSec(t.mek,w).map((o,i)=>({o,i})).sort((x,y)=>hs(w.key+x.o.t)-hs(w.key+y.o.t)).map(x=>dg('mc',esc(yaz(x.o.t,w))+(x.o.para?` <small>· ${x.o.para>0?'+':'−'}${Math.abs(x.o.para)} akçe</small>`:''),'op',x.o.para<0&&S.para<-x.o.para,`data-i="${x.i}"`)).join('')+anlDg(w);
  else f=`<div class="ik">${dg('yazb','Cevap yaz','go')}${dg('kapat',t.mek.yer==='ulak'?'Evden yazarım':'Sonra')}</div>${eskiDg}`;}
 else if(t.yolda&&yolQ(w))f=yolSerit(w)+(yaninda(w)?dg('yy','Yanına git, konuş','go'):'')+eskiDg;
 else if(masada()&&bosta(t)){const u=ucret(w),hd=Object.keys(MALLAR).some(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);f=`<div class="ik">${Object.keys(window.FL_BEN).map(k=>dg('yeni',`${window.FL_BEN[k][1]} ${window.FL_BEN[k][0]}`,'',S.para<u||!yazabilir(w,k),`data-t="${k}"`)).join('')}</div>${S.para<u?'':anlDg(w)}${hd?dg('hed',(AC.hed?'✓ ':'')+'Yanına armağan koy','dz'+(AC.hed?' on':'')):''}<p class="nt">Ulak ${u} akçe, ${yolGun(w.c)} günde varır.${yaninda(w)?' Aynı şehirdesiniz.':''}</p>${yaninda(w)?dg('yy','Yanına git, konuş','go'):''}${eskiDg}`;}
 else if(masada())f='<p class="nt">Sana bir mektup yola çıkmış olmalı, ulağı bekle.</p>'+eskiDg;
 else f=`<p class="nt">Yeni mektup yazmak için evindeki odada olmalısın.</p>${yaninda(w)?dg('yy','Yanına git, konuş','go'):''}${eskiDg}`;
 return {g,f:f+(t.mek&&G&&G.dert&&ds&&(t.mek.yer==='ulak'||masada())?''/* cevap bekleyen hikâye mektubu kaydırmadan okunsun; yol düğmesi cevaptan sonra yine çıkar */:yerSatir(w))+(t.mek&&t.mek.yer==='ulak'?'':evlDg(w))};}
function ciz(opt){opt=opt||{};if(!AC)return;let h='';
 if(AC.m==='ulak'&&AC.cok){h=`<div class="fu"><small>${S.mod==='dunya'?'Yolda':'Şehirde'} bir ulak seni buldu</small><h2>${AC.cok.length} mektubun var</h2><div class="cok">${AC.cok.map((q,i)=>{const w=kim(q.key);return `<button data-f="oku" data-i="${i}"><span class="fy">${yuz(w)}</span><span><b>${esc(w.ad)} · ♥ ${gonul(w)}</b><small>${esc(HT()&&HT().sonSoz(w)||'İlk mektubu')}</small></span></button>`;}).join('')}</div>${dg('sonra','Hepsini eve bırak')}<p class="nt">Birini açarsan öteki ulağın elinde bekler, sonra onu da okursun.</p></div>`;el.className='ul';el.style.removeProperty('--fr');el.style.setProperty('--ff','url(kart/mekan/ordugah.jpg)');el.innerHTML=h;return;}
 if(AC.m==='ulak'){const w=kim(AC.q.key);if(!w){AC=null;el.hidden=true;devam();return;}const yer=S.kusatma?'Surların dibinde, kuşatmanın ortasında':S.mod==='dunya'?'Yolda, toz içinde':'Şehirde';
  h=`<div class="fu"><div class="fy">${yuz(w)}</div><small>${yer} bir ulak seni buldu</small><h2>${esc(w.ad)} sana yazmış</h2><p>${esc(w.kim)} · ${esc((CITIES[w.c]||{}).ad||'')}</p>${HT()&&HT().sonSoz(w)?`<p class="ha">${esc(HT().sonSoz(w))}</p>`:''}${dg('oku','Mektubu aç','go')}${dg('sonra','Eve bırak, sonra okurum')}<p class="nt">Şimdi cevap yazarsan ulak bekler, mektubunu alıp döner. Bırakırsan yalnız evindeki odadan yazabilirsin.</p></div>`;el.className='ul';el.style.removeProperty('--fr');el.style.setProperty('--ff','url(kart/mekan/ordugah.jpg)');el.innerHTML=h;return;}
 if(AC.m==='liste'){const L=tanidik().sort((a,b)=>{const x=T(a.key),y=T(b.key);return (y.mek?1:0)-(x.mek?1:0)||(b.es?1:0)-(a.es?1:0)||gonul(b)-gonul(a);});
  h=`<header>${dg('kapat','‹','ge',0,'aria-label="Kapat"')}<div><b>Yazışmalar</b><small>${L.length?L.length+' kişi':''}</small></div></header><div class="li">${L.map(w=>{const t=T(w.key),s=t.log[t.log.length-1];return `<button data-f="kisi" data-k="${esc(w.key)}"><span class="fy">${yuz(w)}</span><span class="tx"><b>${esc(w.ad)}</b><i>${w.sv?'gizli · ':''}${esc(w.kim)} · ${esc((CITIES[w.c]||{}).ad||'')}</i><small>${t.mek?'Mektubu cevap bekliyor':t.yolda&&yolNe(w)?yolNe(w):t.mkt.length?'Son mektup '+kacGun(t.mkt[t.mkt.length-1].g):s?esc((s.b===1?'Sen: ':'')+s.m):'Henüz yazışmadınız'}</small></span><span class="gn">♥ ${gonul(w)}${t.mek?'<u></u>':''}</span></button>`;}).join('')||'<p class="an">Henüz tanıdığın biri yok. Handa, tüccarda ve lordun salonunda tanışırsın.</p>'}</div>`;
  el.className='';el.style.setProperty('--ff','url(kart/mekan/kutuphane.jpg)');el.innerHTML=h;return;}
 const w=kim(AC.key);if(!w){kapat();return;}const t=T(w.key),m=M5.mz(w.k),mk=M5.mzKey(w.k),bil=w.k.konus>=2||Object.keys(t.gor).length>0,yy=AC.yer==='y';t.okunmadi=0;
 const nb=w.sv?null:M5.bilinen(w.k).length;
 h=`<header>${dg(AC.don==='liste'?'liste':'kapat','‹','ge',0,'aria-label="Geri"')}<span class="fy">${yuz(w,opt.ruh)}</span><div><b>${esc(w.ad)}</b><small>${!yy&&t.ms>1?`${sure0(kacG(w))} · ${t.ms} mektup`:esc(w.kim)}</small><small>${bil?`${m.i} ${esc(m.ad)}`:'Henüz çözemedin'}${nb!=null?` · sır ${nb}/7`:''}</small><span class="gb"><i style="width:${gonul(w)}%"></i></span></div><strong>♥ ${gonul(w)}</strong></header>`;
 const mp=AC.kac&&AK().kacVar(w)?AK().sayfa(w,dg,yaninda(w)):AC.evl&&NK(w)?window.__nk98.sayfa(w,dg,yaninda(w)):yy?null:mektupCiz(w,t);
 const L=opt.gizle?t.log.slice(0,-opt.gizle):t.log;
 if(mp)h+=`<main>${mp.g}</main><footer>${mp.f}`;else h+=`${window.__fon68.html({})}<div class="boy68">${window.__boy68.tam(yuz(w,opt.ruh),w.es&&masada())}</div><main>${window.__boy68.son(L).map(x=>balon(x,w,1,[x,x])).join('')}${opt.bek?'<div class="b o yz"><span></span><span></span><span></span></div>':''}</main><footer>`;
 if(mp);else if(opt.bek)h+='<p class="nt">…</p>';
 else if(yy){const S1=t.sahne?secenek(w):[];
  if(S1.length)h+=S1.map(x=>dg('sec',(x.ik?x.ik+' ':'')+esc(yaz(x.o.t,w)),'op',0,`data-i="${x.i}"`)).join('');
  else h+=t.kus===S.gun?`<p class="nt">Bugünlük bu kadar. Yarın gönlünü alırsın.</p>${dg('kapat','Yanından ayrıl','go')}`:`${sozKaldi(w)?`<div class="ik">${dg('dahasi','Biraz daha konuş','go')}${dg('kapat','Vedalaş')}</div>`:`<p class="nt">${kalan(w).length?`Konuşacakların şimdilik bitti. Gönlü arttıkça ${esc(w.ad)} sana yeni şeyler anlatacak.`:Object.keys(t.gor).length?'Birbirinize söyleyecek yeni bir şey kalmadı.':'Bugün aranızda yeni bir söz açılmadı.'}</p>${dg('kapat','Vedalaş','go')}`}${dg('eski','Armağan, tavsiye ve öteki işler','dz',w.es)}`;if(t.kus!==S.gun&&!S1.length){const KT=window.__kt99;if(KT&&KT.flortVar(w))h+=dg('flo',`😉 Flört et <small>· söz gücün ${KT.gucF()}, onu etkileyen ${KT.esikF(w)}</small>`,'evl');}if(t.kus!==S.gun)h+=evlDg(w);}
 h+='</footer>';el.className=yy?'yy':'mm';el.style.setProperty('--fr',REN[mk]||'#c9a24a');el.style.setProperty('--ff',`url(kart/mekan/${yy?(w.es?'harem':FON[w.k.tur]||'gece'):S.mod==='dunya'?'ordugah':'kutuphane'}.jpg)`);el.innerHTML=h;
 const mn=el.querySelector('main');if(!yy)sigdir54(mn);mn.scrollTop=yy?mn.scrollHeight:0;}
/* uzun mektup kaydırma istemesin: yazı biraz küçülür, yine sığmazsa kâğıt arkasına çevrilir */
function sigdir54(mn){const k=mn.querySelector('article.kg');if(!k||mn.querySelectorAll('article.kg').length>1)return;const tas=()=>mn.scrollHeight-mn.clientHeight>2,P=[...k.querySelectorAll('p')],boy=(f,l)=>{P.forEach(p=>{p.style.fontSize=f+'px';p.style.lineHeight=l;p.style.marginBottom='8px';});k.style.padding='14px 18px 20px';};
 for(const [f,l] of [[15.8,1.48],[15.2,1.42]]){if(!tas())return;boy(f,l);}if(!tas())return;
 /* yine sığmıyorsa kâğıdın arkasına geçer, kaydırma olmaz */
 if(P.length>2){boy(15.8,1.46);const im=k.querySelector('.im'),mh=k.querySelector('.mh'),b=document.createElement('button');b.type='button';b.className='cv';b.dataset.f='cevir';b.style.cssText='display:block;position:relative;z-index:3;pointer-events:auto;width:100%;min-height:44px;margin:6px 0 0;padding:6px 0;background:none;border:0;border-top:1px dashed #7a5a3466;border-radius:0;color:#5b3a1c;font:italic 600 16px/1.2 inherit;font-family:inherit;text-align:right;box-shadow:none';
  let n=P.length-1;const goster=a=>{P.forEach((p,i)=>{p.hidden=a?i<n:i>=n;p.style.display=p.hidden?'none':'';});im.style.display=mh.style.display=a?'':'none';mn.querySelectorAll(':scope>.ha,:scope>.an').forEach(x=>{x.style.display=a?'none':'';});b.textContent=a?'‹ Ön yüzü':'Arkasını çevir ›';b.style.textAlign=a?'left':'right';};
  k.insertBefore(b,im);for(const [f,l] of [[15.8,1.46],[15.2,1.42],[14.5,1.38]]){boy(f,l);n=P.length-1;while(n>1){goster(false);if(!tas())break;n--;}goster(true);const y=tas();goster(false);if(!y)break;}
  b.__cevir=()=>{goster(b.textContent[0]!=='‹');mn.scrollTop=0;};return;}
 boy(14.5,1.38);}
/* karşılığı "yazıyor…" bekleyişiyle göster: gizle = henüz gösterilmeyen satır sayısı */
function akit(w,n,ruh){let g=n;const ad=()=>{if(!AC||AC.key!==w.key)return;if(g<=0){ciz({ruh});return;}ciz({gizle:g,bek:1,ruh});bekT=setTimeout(()=>{g--;ad();},Math.min(1500,500+String((T(w.key).log.slice(-g)[0]||{}).m||'').length*7));};ad();}
function kisiAc(w,yer,don){if(kucuk()){toast('Bu işler 18 yaşından sonra açılır.');return;}if(yer==='y'&&window.__gd71&&!w.sv&&window.__gd71.kesti(w.key)){if(AC)kapat();return;}if(yer==='y'){davetGeldi(w);const t=T(w.key),n0=t.log.length;if(!t.sahne){t.log=[];if(t.kus!==S.gun)sahneAc(w);}const n=t.log.length-(n0&&t.sahne&&t.sahne.i?n0:0);ac({m:'kisi',key:w.key,yer,don});akit(w,Math.min(3,Math.max(0,n)));kaydet();}else ac({m:'kisi',key:w.key,yer:'m',don});}
el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-f]');if(!b||!AC){if(AC&&AC.key&&bekT&&el.querySelector('.yz')){clearTimeout(bekT);ciz();}return;}if(b.disabled)return;const f=b.dataset.f,w=AC.key&&kim(AC.key);
 if(f==='cevir')return b.__cevir&&b.__cevir();
 if(f==='kapat')return kapat();
 if(f==='liste')return ac({m:'liste'});
 if(f==='kisi'){const k=kim(b.dataset.k);return k&&kisiAc(k,'m','liste');}
 if((f==='oku'||f==='sonra')&&AC.cok){const L=AC.cok;if(f==='sonra'){L.forEach(q=>teslim(q,'ev'));AC=null;el.hidden=true;el.innerHTML='';kaydet();devam();render();bilx('📨 Mektupların evine bırakıldı.');return;}const k=teslim(L[+b.dataset.i],'ulak');Y().hemen=1;if(k)ac({m:'kisi',key:k.key,yer:'m'});kaydet();return;}
 if(f==='oku'||f==='sonra'){const q=AC.q,k=teslim(q,f==='oku'?'ulak':'ev');if(!k||f==='sonra'){AC=null;el.hidden=true;el.innerHTML='';kaydet();devam();render();if(k)bilx(`📨 ${k.ad} · mektubu evine bırakıldı.`);return;}ac({m:'kisi',key:k.key,yer:'m'});kaydet();return;}
 if(!w)return;const t=T(w.key);
 if(f==='sec'){const x=secenek(w).find(z=>String(z.i)===b.dataset.i);if(!x)return;const n0=t.log.length,p0=t.log[n0-1];const r=sec(w,x.o);if(r==='sur')bolumAc(w);kaydet();let n=0;for(let i=t.log.length-1;i>=0&&t.log[i].m!==yaz(x.o.t,w);i--)n++;akit(w,n,x.o.p>=3?'mutlu':x.o.p<0?'kizgin':'notr');return;}
 if(f==='dahasi'){const n0=t.log.length;sahneAc(w);kaydet();akit(w,Math.min(4,bolum(t)?bolum(t).h.length:0));return;}
 if(f==='yazb'){AC.yaz=1;return ciz();}
 if(f==='gvn'){t.gv=t.gv?0:1;return ciz();}
 if(f==='kac'||f==='kack'){clearTimeout(bekT);AC.kac=f==='kac'?1:0;return ciz();}
 if(f==='kacg'){if(!yaninda(w))return;T(w.key).sahne=null;kapat();AK().kacir(w);return;}
 if(f==='huz'){const x=window.__nk98.sinav(w),K=window.__mk61;if(!x||!K||K.acik())return;kapat();K.ac(x[0],{ad:'babası'},z=>{const m=window.__nk98.huzur(w,z);kaydet();ac({m:'kisi',key:w.key,yer:'y',evl:1});bilx(m);});return;}
 if(f==='agir'){window.__nk98.artir(w);kaydet();return ciz();}
 if(f==='tlp'){T(w.key).sahne=null;kapat();AK().dovus(w);return;}
 if(f==='ailg'){if(S.para<200)return;S.para-=200;AK().yasakKalk(w);kaydet();return ciz();}
 if(f==='evl'||f==='evlk'){clearTimeout(bekT);AC.evl=f==='evl'?1:0;return ciz();}
 if(f==='evls'){const m=yaninda(w)?window.__nk98.sor(w,+b.dataset.i):'Bu söz yüz yüze söylenir.';if(m){bilx(m);AC.evl=0;return ciz();}T(w.key).sahne=null;return kapat();}
 if(f==='hatira'){AC.hat=1;AC.i=null;return ciz();}
 if(f==='htc'){window.__sy79.bil(HT().cevapla(w,+b.dataset.i));AC.yaz=1;return ciz();}
 if(f==='sonm'){AC.hat=0;AC.i=null;return ciz();}
 if(f==='ac'){AC.hat=0;AC.i=+b.dataset.i;return ciz();}
 if(f==='anl'||f==='anv'){AC.anl=f==='anl'?0:null;return ciz();}
 if(f==='ans'){AC.anl=+b.dataset.i;return ciz();}
 if(f==='anh'){if(!t.mek&&!(bosta(t)&&masada()&&S.para>=ucret(w)))return;anlTaslak(w,AC.anl,b.dataset.h);return ciz();}
 if(f==='bastan'){AC.kt=0;t.taslak=null;return ciz();}
 if(f==='mc'){const o=mekSec(t.mek,w)[+b.dataset.i];if(!o||(t.mek.yer!=='ulak'&&!masada()))return;t.taslak=Object.assign({i:+b.dataset.i},benimMektubum(w,o.tur?gist(w,o.tur):o.t,true,o.tur));ciz();return;}
 if(f==='kta'){AC.kt=b.dataset.k||0;return ciz();}
 if(f==='ktu'){window.__kt99.mektupEk(w,b.dataset.t,b.dataset.k);AC.kt=0;return ciz();}
 if(f==='flo'){const r=window.__kt99.flort(w);t.log=[];not(t,1,yaz(r.sen,w));const d=ode(w,r.p);not(t,0,yaz(r.o,w),{d});kaydet();return akit(w,1,r.p>0?'mutlu':'notr');}
 if(f==='muhur'){const D=t.taslak;if(!D)return;let ok=true;if(t.mek){if(D.anl){const z=window.__dd99.yazildi(w,D.anl[0],D.anl[1],yolGun(w.c));mekCevap(w,{t:'',p:z.p,k:z.k});}else mekCevap(w,mekSec(t.mek,w)[D.i]);}else ok=yeniMektup(w,D.tur,AC.hed);if(ok&&D.kt)window.__kt99.mektupIsle(w,D.kt);AC.yaz=0;AC.hed=false;AC.anl=null;AC.kt=0;if(ok){kaydet();bilx(`✉ Mektubun yola çıktı. ${yolGun(w.c)} gün sonra ${ekTR(w.ad,'ye')} varır.`);}ciz();return;}
 if(f==='hed'){AC.hed=!AC.hed;ciz();return;}
 if(f==='yeni'){if(bosta(t)&&masada()&&S.para>=ucret(w))yeniTaslak(w,b.dataset.t);ciz();return;}
 if(f==='yy')return kisiAc(w,'y',AC.don);
 if(f==='git'){const c=w.c;kapat();window.__git25(c);return;}
 if(f==='eski'){const id=w.k.id;AC=null;el.hidden=true;el.innerHTML='';w.k.son=Math.min(w.k.son||0,S.gun-1);eski=true;try{sohbetAc(id);}finally{eski=false;}kaydet();devam();render();}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&acik()&&AC.m!=='ulak')kapat();});

/* ---------- girişler ---------- */
let eski=false;
{const f=sohbetAc;sohbetAc=function(id){const k=(S.kisiler||[]).find(x=>x.id===id);if(!eski&&k&&k.tanis&&k.cins===(KD()?'e':'k')&&!ogr()){const w=kim('k:'+id);if(w){setTimeout(()=>kisiAc(w,'y'),0);return undefined;}}return f.apply(this,arguments);};}
{const f=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='fl54'){ac({m:'liste'});return true;}
 if(a==='krl'&&d&&d.t==='a52'&&d.k==='esg'){const w=kim('k:'+(UI.a52es&&kim('k:'+UI.a52es)&&kim('k:'+UI.a52es).es?UI.a52es:S.es));if(w&&w.k.cins===(KD()?'e':'k')){kisiAc(w,'y');return true;}}
 return f.apply(this,arguments);};}
const bekleyen=()=>Object.values(Y().th).filter(t=>t.mek).length;
const kutu=()=>{const n=bekleyen();return `<button class="chip" data-a="krl" data-t="fl54">💌 Yazışmalar<small>${n?n+' mektup bekliyor':KD()?'tanıdıklarınla mektuplaş':'kadınlarla mektuplaş'}</small></button>`;};
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{try{if(!masada()||String(h).indexOf('data-t="fl54"')>=0)return h;const i=h.lastIndexOf('<div class="chips tilegrid">');if(i<0||UI.evSek)return h;const j=i+'<div class="chips tilegrid">'.length;return h.slice(0,j)+kutu()+h.slice(j);}catch(e){return h;}}});
{const f=hanHTML;hanHTML=function(){let h=f.apply(this,arguments);try{if(UI.hanSek==='oda'&&!S.ev2&&masada()&&!UI.hanOdaSek){const i=h.indexOf('<div class="chips tilegrid">');if(i>=0){const j=i+'<div class="chips tilegrid">'.length;h=h.slice(0,j)+kutu()+h.slice(j);}}}catch(e){}return h;};}
/* eski "elçi yolla" sayfasında kadınların tek cümlelik kartları yerine yazışma düğmesi */
if(window.__mk159){const f=window.__mk159.mektupHTML;window.__mk159.mektupHTML=function(){const h=f.apply(this,arguments);try{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.mkkart').forEach(x=>{if(!x.querySelector('[data-t]')||x.querySelector('[data-t="mk159"]'))x.remove();});const n=d.querySelector('p.note');if(n)n.remove();return `<div class="chips tilegrid">${kutu()}</div>`+d.innerHTML;}catch(e){return h;}};}

/* ---------- ulak seni bulur ---------- */
const sakin=()=>S&&S.ekran==='oyun'&&!ogr()&&!acik()&&!(window.__sb63&&window.__sb63.acik())&&!(window.__sl79&&window.__sl79.acik())&&!(window.__al99&&window.__al99.acik())&&!(window.__om99&&window.__om99.acik())&&!(window.__kd99&&window.__kd99.acik())&&!(S.savas||S.duello||S.enc||S.konusma||S.sohbet||S.olay161||S.hikayeKart||S.huzur||S.tanis||S.hanciKonus||S.dugun||S.ruya||S.parsomen||S.ogretici||S.olum||S.yerOlay||S.mola||S.son||S.aw||S.esirSecim||S.esir207||S.kov218||S.kr226||S.cephe);
const ustte=()=>['bl208','sr210','s134','o173ov','vs98'].some(i=>{const e=document.getElementById(i);return e&&e.offsetHeight>0;})||!!(window.__sv50&&window.__sv50.acik);
function ulak(){if(kucuk()||!sakin()||ustte())return;if(S.aktif&&S.aktif.tur!=='yol')return;const y=Y(),YS=window.__yt78;/* ulak oyun gününe değil gerçek süreye bakar (oyun_78) */if(YS&&!y.hemen&&!YS.mektup())return;const q=y.kuy.find(x=>S.gun>=x.g);if(!q){y.hemen=0;return;}
 if(!kim(q.key)){Y().kuy=Y().kuy.filter(x=>x!==q);return;}
 /* söylenecek yeni metin yoksa kâğıt açılmaz, ulak yalnız selam getirir */
 const w=kim(q.key);if(!q.sid&&!(q.gen&&haberVar(w))&&!q.tepki){y.kuy=y.kuy.filter(x=>x!==q);T(q.key).yolda=0;const d=q.puan!=null?ode(w,q.puan):0;bilx(`✉ Ulak ${w.ad} adına selam getirdi.${d>0?` ♥ +${d}`:''}`);return;}
 y.ulg=S.gun;y.hemen=0;if(YS)YS.geldi();const cok=y.kuy.filter(x=>S.gun>=x.g&&kim(x.key)&&(x.sid||x.tepki||x.gen&&haberVar(kim(x.key)))).slice(0,3);ac(cok.length>1?{m:'ulak',q,cok}:{m:'ulak',q});}
{const f=render;render=function(){const a=S&&S.aktif;if(a&&a.fl54&&el.hidden){a.fl54=0;a.durdu=false;setTimeout(()=>{try{zamanla();}catch(e){}},0);}const r=f.apply(this,arguments);
 try{if(S&&S.ekran!=='oyun'&&acik()){AC=null;el.hidden=true;}else if(S&&S.yz54&&!S.kusatma)ulak();}catch(e){if(window.console)console.error('fl54r',e);}return r;};}
/* yoldayken ekran yeniden çizilmez; ulak yürüyen sayaçta aranır */
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.yz54&&S.aktif&&!S.aktif.durdu&&!document.hidden)ulak();}catch(e){}},400);
Object.assign(window.__fl54,{evlSayfa:w=>ac({m:'kisi',key:w.key,yer:'y',evl:1}),ac,kapat,kisiAc,ulak,acik});

const st=document.createElement('style');st.textContent=`
#fl54[hidden]{display:none}#fl54{--fr:#c9a24a;position:fixed;inset:0;z-index:99990;display:flex;flex-direction:column;color:#f3ead8;font-family:var(--k-f,Lora,Georgia,serif);font-size:16px;line-height:1.42;background:linear-gradient(#0c0f16d9,#0c0f16b8 30%,#0c0f16eb),var(--ff) center/cover #10141c;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
#fl54 *{box-sizing:border-box}#fl54 p,#fl54 h2{margin:0}
#fl54 button{font:inherit;color:inherit;background:#1a2130e6;border:1px solid #ffffff2e;border-radius:14px;padding:11px 13px;min-height:44px;margin:0;box-shadow:none;cursor:pointer;text-align:center}
#fl54 button:disabled{opacity:.45}#fl54 button:focus-visible{outline:2px solid var(--fr);outline-offset:2px}
#fl54 button.go{background:var(--fr)!important;border:1px solid transparent!important;color:#14100a!important;font-weight:600;text-shadow:none!important}#fl54 button::before,#fl54 button::after{display:none!important}
#fl54 header{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#0c0f16cc;border-bottom:2px solid var(--fr);flex:none}
#fl54 header>div{flex:1;min-width:0}#fl54 header b{font-size:18px;display:block;line-height:1.2}#fl54 header small{display:block;font-size:12.5px;color:#cfc5b2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#fl54 header strong{font-size:15px;color:#f0a3b4;font-variant-numeric:tabular-nums}
#fl54 .ge{width:44px;padding:0;border:0;background:none;font-size:30px;line-height:1}
#fl54 .fy{display:block;flex:none;width:50px;height:58px;border-radius:12px;overflow:hidden;border:2px solid var(--fr)}#fl54 .fy svg{display:block;width:100%;height:100%}
#fl54 .gb{display:block;height:5px;margin-top:5px;border-radius:3px;background:#ffffff26;overflow:hidden}#fl54 .gb i{display:block;height:100%;background:#e07a94;transition:width .4s}
#fl54 main{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:12px 12px 8px;display:flex;flex-direction:column;gap:8px}
#fl54 main>:first-child{margin-top:auto}
#fl54 .b{position:relative;max-width:84%;padding:9px 13px;border-radius:16px;overflow-wrap:break-word}
#fl54 .o{align-self:flex-start;background:#f1e6cf;color:#2a2015;border-bottom-left-radius:5px}
#fl54 .sen{align-self:flex-end;background:#27405f;color:#f2f5fa;border-bottom-right-radius:5px}
#fl54 .bs{margin:auto!important}#fl54 .bs .fy{width:150px;height:176px;border-radius:18px}
#fl54 .kg{position:relative;flex:none;margin:auto 0!important;padding:20px 20px 26px;color:#38271a;background:radial-gradient(120px 90px at 88% 8%,#b98f4a3d,transparent),radial-gradient(160px 120px at 6% 96%,#a8793a47,transparent),linear-gradient(100deg,#ecd9ae,#f6e9c8 40%,#ead5a6);box-shadow:0 10px 26px #0009,inset 0 0 34px #a9783a52;border-radius:3px;animation:f54k .45s ease-out}
#fl54 .kg.bn{background:radial-gradient(140px 100px at 10% 8%,#8f8a7438,transparent),linear-gradient(80deg,#e3ddcb,#f3eee0 45%,#ddd5bf)}
#fl54 .kg small{display:block;text-align:right;font-size:12.5px;color:#7a5c36;margin-bottom:10px}
#fl54 .kg p{font-size:16.5px;line-height:1.55;font-weight:400;font-style:italic;color:inherit;margin:0 0 11px;text-indent:1.1em}#fl54 .kg p:first-of-type{text-indent:0}#fl54 .kg p.pr{color:#6d5030;text-indent:0}
#fl54 .kg .im{display:block;font-size:17px;font-style:italic;font-weight:600;padding-right:62px;text-align:right;color:inherit}
#fl54 .mh{position:absolute;right:16px;bottom:12px;width:44px;height:44px;border-radius:48% 52% 50% 50%;display:grid;place-items:center;text-decoration:none;font-size:20px;font-weight:700;color:#5c0f12;background:radial-gradient(circle at 38% 32%,#d2454a,#9c1f26 60%,#741318);box-shadow:0 2px 5px #0006,inset 0 0 0 4px #8a1a20}#fl54 .bn .mh{color:#0f2a4b;background:radial-gradient(circle at 38% 32%,#4d79b0,#27507f 60%,#183a60);box-shadow:0 2px 5px #0006,inset 0 0 0 4px #214670}
@keyframes f54k{from{opacity:0;transform:perspective(900px) rotateX(-24deg) scaleY(.86)}to{opacity:1;transform:none}}
#fl54 .ys{display:flex;align-items:center;gap:12px;font-size:14px;padding:12px 2px 0}#fl54 .ys i{position:relative;flex:1;height:2px;background:repeating-linear-gradient(90deg,#cfc5b2 0 7px,transparent 7px 13px)}#fl54 .ys u{position:absolute;top:-17px;transform:translateX(-50%);font-size:21px;font-style:normal;text-decoration:none}
#fl54 .ys u.gt{transform:translateX(-50%) scaleX(-1)}
#fl54 .ar{display:grid;grid-template-columns:minmax(0,1fr);gap:8px;margin-top:0!important}#fl54 .ar button{width:100%;min-width:0;text-align:left;background:#efe0bd;color:#38271a;border:0;border-radius:4px;padding:10px 14px}#fl54 .ar b{display:block;font-size:16px;color:#38271a}#fl54 .ar small{display:block;font-size:12.5px;color:#7a5c36}#fl54 .ar i{display:block;font-size:14px;color:#574026;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#fl54 .b em{position:absolute;right:-8px;bottom:-9px;font-style:normal;font-size:12px;font-weight:600;padding:1px 7px;border-radius:9px;background:#2b1a22;color:#ff9db4}#fl54 .b em.e{color:#c3c9d4}
#fl54 .an{align-self:center;text-align:center;max-width:88%;font-style:italic;font-size:14.5px;color:#d9cfbb}
#fl54 time{align-self:center;font-size:12px;color:#b9b09d;margin-top:4px}
#fl54 .yz{display:flex;gap:5px;padding:14px 16px}#fl54 .yz span{width:7px;height:7px;border-radius:50%;background:#7a6a50;animation:f54 1s infinite}#fl54 .yz span:nth-child(2){animation-delay:.15s}#fl54 .yz span:nth-child(3){animation-delay:.3s}
@keyframes f54{0%,60%,100%{opacity:.3}30%{opacity:1}}
#fl54 footer{flex:none;display:flex;flex-direction:column;gap:7px;padding:10px 12px 14px;background:#0c0f16d9;border-top:1px solid #ffffff1f}
#fl54 .op{text-align:left;font-size:15px;line-height:1.35;border-color:color-mix(in srgb,var(--fr) 55%,transparent)}
#fl54 .ik{display:grid;grid-template-columns:1fr 1fr;gap:7px}#fl54 .dz{background:none;font-size:14px}#fl54 .dz.on{border-color:var(--fr)}#fl54 .nt{font-size:13.5px;text-align:center;color:#cfc5b2}
#fl54 .li{flex:1;min-height:0;overflow-y:auto;padding:6px 10px 20px;display:flex;flex-direction:column;gap:2px}
#fl54 .li button{display:flex;align-items:center;gap:12px;text-align:left;background:none;border:0;border-bottom:1px solid #ffffff1f;border-radius:0;padding:9px 4px}
#fl54 .li .tx{flex:1;min-width:0}#fl54 .li b{display:block;font-size:17px;line-height:1.2}#fl54 .li i{display:block;font-style:normal;font-size:12.5px;color:#cfc5b2}#fl54 .li small{display:block;font-size:14px;color:#e9dfca;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#fl54 .gn{font-size:14px;color:#f0a3b4;text-align:right}#fl54 .gn u{display:block;width:10px;height:10px;margin:5px 0 0 auto;border-radius:50%;background:#e0566f}
#fl54.ul{justify-content:center}#fl54 .fu{width:min(340px,88vw);margin:auto;display:flex;flex-direction:column;align-items:center;gap:10px;text-align:center}#fl54 .fu .fy{width:132px;height:154px;border-radius:18px}#fl54 .fu h2{font-size:25px;line-height:1.2;font-weight:600}#fl54 .fu small{font-size:14px;color:#d9cfbb}#fl54 .fu button{width:100%}
@media(prefers-reduced-motion:reduce){#fl54 .yz span,#fl54 .kg{animation:none}}
`;document.head.appendChild(st);
})();
