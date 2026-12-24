/* ================= YAZIŞMA: her kadınla uzun sohbet ve mektuplaşma =================
   Metinler oyun_55_soz1…5.js'te; biçimi oradaki başlıkta. Karakter (8 mizaç) ve kişisel sırlar oyun_16'dan (window.__mf165) gelir.
   · Yüz yüze (aynı şehir, evde eş): bir "sahne" 4 karşılıklı bölümdür; biten sahnenin ardından sıradaki açılır, bitince kısa sohbet sınırsız sürer.
   · Mektup: uzun, kâğıda yazılı metindir; gidişi, yazılması ve dönüşü gün alır (yolaVer). Ulak yolda, kuşatmada, savaş sonrasında ve şehirde bulur. O an cevap verilirse yazışma sürer;
     verilmezse mektup eve gider ve cevap yalnız evdeki odadan (evi yoksa handaki odadan) yazılır.
   · Gönül: bir günde en çok GUNLUK kadar artar, konuşmak ise sınırsızdır. Durum: S.yz54 {th,kuy,gl,son}. */
(function(){
if(typeof window==='undefined'||window.__fl54||!window.__mf165)return;
const M5=window.__mf165,GUNLUK=16,LOG=60;
const DOM=typeof document!=='undefined'&&!!document.body&&typeof window.HTMLElement==='function';
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;};
const Y=()=>{const y=S.yz54=S.yz54||{};y.th=y.th||{};y.kuy=y.kuy||[];y.gl=y.gl||{};if(y.son==null)y.son=S.gun;return y;};
const T=key=>{const h=Y().th,t=h[key]=h[key]||{log:[],gor:{},bay:{}};if(!t.mkt){t.mkt=[];t.log=t.log.filter(x=>!x.mk);}return t;};/* log: yüz yüze · mkt: mektuplar {b:0 o/1 sen, g gün, c şehir, p paragraflar, d gönül} */
const ogr=()=>!!(S.rp229z&&!S.rp229serbest);

/* ---------- metinleri çöz ---------- */
let SOZ=null;
function coz(){if(SOZ)return SOZ;SOZ={hepsi:{}};Object.keys(window.FL_SOZ||{}).forEach(g=>{const L=[];let s=null,n=null;
 String(window.FL_SOZ[g]).split('\n').forEach(r=>{r=r.trim();if(!r)return;const c=r[0],v=r.slice(1).trim();
  if(c==='#'){const [id,min,ad,et]=v.split('|').map(x=>x.trim());s={id:g+'.'+id,g,min:+min||0,ad,et:(et||'y').split(/\s+/),n:[]};n=null;L.push(s);SOZ.hepsi[s.id]=s;}
  else if(c==='>'||c==='~'){if(!n||n.o.length){n={h:[],o:[]};s.n.push(n);}n.h.push([c==='~'?1:0,v]);}
  else if(c==='-'){const [t,p,k,b]=v.split('|').map(x=>x.trim());n.o.push({t,p:+p||0,k:k||'',b:b&&b[0]==='^'?b.slice(1):null});}});
 SOZ[g]=L;});return SOZ;}
const var_=(s,e)=>s.et.includes(e),DURUM=['kus','zafer','yenil'];

/* ---------- kişiler ---------- */
function kim(key){const i=String(key).indexOf(':'),tip=key.slice(0,i),id=key.slice(i+1);
 if(tip==='k'){const k=(S.kisiler||[]).find(x=>x.id===id);if(!k)return null;const es=!!(window.__a52&&window.__a52.esler().some(e=>e.k.id===id));
  return {key,k,ad:k.ad,kim:es?'Eşin':k.kim,c:k.sehir,es,p:{tip:k.tur==='dul'?'dul':'kiz',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad}};}
 const A=window.__as9&&window.__as9.A9?window.__as9.A9():null,s=A&&A.sv[id];if(!s||s.kes)return null;return {key,k:s,sv:1,ad:s.ad,kim:s.kim||'saray hanımı',c:s.c,p:{tip:'kiz',yas:s.yas,kul:s.kul,seed:'sv'+id}};}
function tanidik(){const L=(S.kisiler||[]).filter(k=>k.tanis&&k.cins==='k').map(k=>'k:'+k.id);const A=window.__as9&&window.__as9.A9?window.__as9.A9():null;
 if(A&&A.sv&&S.cins!=='kadin')Object.keys(A.sv).forEach(i=>{if(A.sv[i].tanis&&!A.sv[i].kes)L.push('sv:'+i);});return L.map(kim).filter(Boolean);}
const gonul=w=>w.k.gonul||0;
function yaninda(w){if(w.sv)return false;if(w.es&&window.__h53&&window.__h53.esYer(w.k.id)==='ordu')return true;return S.mod==='sehir'&&!S.aktif&&S.sehir===w.c;}
const masada=()=>S.mod==='sehir'&&!S.aktif&&((S.ev2&&S.ev2.c===S.sehir)||(!S.ev2&&S.kira&&S.kira.c===S.sehir&&S.kira.bit>S.gun));
function ode(w,p){const t=T(w.key);if(t.gk==null||t.gk.g!==S.gun)t.gk={g:S.gun,n:0};if(p>=3&&((S.beceri||{}).hitabet||0)>=150)p+=1;
 if(p>0)p=Math.min(p,Math.max(0,GUNLUK-t.gk.n));const o=gonul(w);w.k.gonul=cl(o+p,0,100);if(p>0)t.gk.n+=p;return w.k.gonul-o;}
function yaz(s,w){let t=String(s||'').replace(/\{ben\}/g,S.ad||'yolcu').replace(/\{ad\}/g,w.ad).replace(/\{sehir\}/g,(CITIES[w.c]||{}).ad||'');
 try{const A=window.__ag166,kd=A.agizKod(w.p.kul);if(kd!=='osm'&&kd!=='arap')t=A.kulturle(t,kd);}catch(e){}return t;}
const not=(t,b,m,o)=>{t.log.push(Object.assign({b,m,g:S.gun},o||{}));if(t.log.length>LOG)t.log.splice(0,t.log.length-LOG);};/* b: 0 o, 1 sen, 2 anlatım */

/* ---------- sıradaki sahne ---------- */
function havuz(w){const s=coz();if(w.sv)return s.t_saray||[];return (w.es?s.t_es||[]:[]).concat(s[M5.mzKey(w.k)]||[],w.es?[]:s['t_'+w.k.tur]||[]);}
function sirada(w,mod,durum){const t=T(w.key),gl=Y().gl,g=gonul(w);
 const L=havuz(w).filter(s=>var_(s,mod)&&!t.gor[s.id]&&s.min<=g&&(!var_(s,'b')||!w.es)&&(!var_(s,'e')||w.es)&&(durum?var_(s,durum):!DURUM.some(d=>var_(s,d))));
 if(!L.length)return null;return L.sort((a,b)=>((gl[a.id]&&gl[a.id]!==w.key?200:0)+a.min)-((gl[b.id]&&gl[b.id]!==w.key?200:0)+b.min)||hs(w.key+a.id)-hs(w.key+b.id))[0];}
const gordu=(w,s)=>{T(w.key).gor[s.id]=S.gun||1;if(!Y().gl[s.id])Y().gl[s.id]=w.key;};
const kalan=w=>{const t=T(w.key);return havuz(w).filter(s=>!t.gor[s.id]&&var_(s,'y')&&(!var_(s,'b')||!w.es)&&(!var_(s,'e')||w.es));};

/* ---------- mektup dolaşımı ---------- */
function yolGun(c){if(!c||c===S.sehir&&S.mod==='sehir')return 1;let g=4;try{g=yolBilgi(c).g||4;}catch(e){}return cl(Math.ceil(g/2),1,10);}/* ulağın tek yönü, gün */
/* elde yazılı mektup kalmayınca karakterin kendi dilinden kısa mektup */
function genMektup(w){const m=M5.mz(w.k),st=M5.asama(w.k),R=window.FL_BEN,s=['gonul','saka','olcu'].map(k=>[k,pick(R[k][2])]);
 const puan=k=>m.mek.includes(k)?4:m.mekS.includes(k)?-1:2;
 return {h:`${M5.sec1(m.h[st])} ${M5.sec1(m.oz)} ${M5.sec1(m.soru)}`,o:s.map(([k,x])=>({t:x,p:puan(k),k:m.y[k]||m.y.hal}))};}
const bosta=t=>!t.mek&&!t.yolda;
function yolla(w,ek){const t=T(w.key);t.yolda=1;Y().kuy.push(Object.assign({key:w.key},ek));}
function siradakiEk(w){const s=sirada(w,'m');return s?{sid:s.id}:{gen:genMektup(w)};}
/* --- uzun mektup kâğıdı: selam + karşılık + haber + asıl söz + kapanış + imza (parçalar oyun_55_soz5.js) --- */
const kat=w=>gonul(w)>=57?1:0;
/* en az kullanılan parçayı seç: aynı kadında sekiz mektup boyunca haber tekrarlanmaz */
function parca(w,ad,L,uy){const t=T(w.key),K=t.pk=t.pk||{},G=Y().pg=Y().pg||{};let A=L.map((x,i)=>i).filter(i=>!uy||uy(L[i]));if(!A.length)A=[0];
 const i=A.sort((a,b)=>(K[ad+a]||0)-(K[ad+b]||0)||(G[ad+a]||0)-(G[ad+b]||0)||hs(w.key+ad+a)-hs(w.key+ad+b))[0];K[ad+i]=(K[ad+i]||0)+1;G[ad+i]=(G[ad+i]||0)+1;return String(L[i]).replace(/^[!@]/,'');}
function onunMektubu(w,q){const kk=w.sv?'saray':M5.mzKey(w.k),R=window.FL_MEK[kk],s=q.sid&&coz().hepsi[q.sid],sz=!!s&&/(^|[^\p{L}])siz|[ıiuü]n[ıiuü]z(?!\p{L}*[ıi]ld)/iu.test(s.n[0].h.map(x=>x[1]).join(' ')),n=sz&&['utangac','magrur','saray'].includes(kk)?0:kat(w)/* asıl söz "siz"li ise selam da öyle olsun */,D=s&&DURUM.some(d=>var_(s,d)),P=[parca(w,kk+'a'+n,R.a[n])];
 const asil=s?s.n[0].h.map(x=>x[1]):q.gen?[q.gen.h]:[],hb=parca(w,kk+'h',R.h,x=>x[0]!=='!'||!w.es);
 if(q.tepki)P.push(q.tepki);if(D)P.push(...asil,hb);else P.push(hb,...asil);P.push(parca(w,kk+'k'+n,R.k[n]));
 return {p:P.map(x=>yaz(x,w)),im:yaz(parca(w,kk+'i',R.i),w)};}
function benimMektubum(w,soz,cevap){const R=window.FL_MEKB,n=kat(w),yer=S.kusatma?'kus':masada()&&!cevapYolda(w)?'ev':S.mod==='dunya'||S.aktif?'yol':cevap?'sehir':'ev';
 return {p:[parca(w,'ba'+n,R.a[n],x=>cevap||x[0]!=='@'),parca(w,'b'+yer,R[yer]),soz,parca(w,'bk'+n,R.k[n])].map(x=>yaz(x,w)),im:yaz(R.i[n],w)};}
const cevapYolda=w=>{const m=T(w.key).mek;return !!(m&&m.yer==='ulak');};
const nerede=()=>S.kusatma?'Surların dibinden':S.mod==='dunya'||S.aktif?'Yoldan':(CITIES[S.sehir]||{}).ad||'';
const yerAd=m=>m.y||(CITIES[m.c]||{}).ad||'';
const mkt=(t,m)=>{t.mkt.push(m);if(t.mkt.length>24)t.mkt.splice(0,t.mkt.length-24);};
function gun(){if(!S||S.ekran!=='oyun'||ogr()||S.cins==='kadin')return;const y=Y();
 /* eski düzenin tek cümlelik özlem/sitem mektupları yerine bu yazışma gelir */
 if(S.gelen)S.gelen=S.gelen.filter(g=>!(g.gun===S.gun&&!g.okundu&&(g.tur==='ozlem'||g.tur==='sitem')&&kim((g.tip==='sv'?'sv:':'k:')+g.id)&&kim((g.tip==='sv'?'sv:':'k:')+g.id).k.cins!=='e'));
 y.kuy=y.kuy.filter(q=>kim(q.key));
 Object.keys(y.th).forEach(key=>{const t=y.th[key],m=t.mek;if(m&&m.yer==='ev'&&!m.cez&&S.gun-m.g>=30){m.cez=1;const w=kim(key);if(w){w.k.gonul=cl(gonul(w)-5,0,100);mkt(t,{b:0,g:S.gun,c:w.c,p:[yaz(M5.sec1(M5.mz(w.k).sitem),w)],im:w.ad,d:-5});toast(`💔 ${w.ad} cevap alamadığı için kırıldı.`);}}});
 /* kayıt şişmesin: toplam satır çoğalınca en eski yazışmaların yalnız son satırları kalır */
 {const H=Object.values(y.th);let n=H.reduce((a,t)=>a+t.log.length,0);if(n>1500)H.filter(t=>t.log.length>12&&!t.mek&&!t.sahne).sort((a,b)=>(a.log[a.log.length-1].g||0)-(b.log[b.log.length-1].g||0)).forEach(t=>{if(n>1200){n-=t.log.length-12;t.log=t.log.slice(-12);}});
  const M=H.reduce((a,t)=>a+(t.mkt||[]).length,0);if(M>150)H.forEach(t=>{if(t.mkt&&t.mkt.length>6)t.mkt=t.mkt.slice(-6);});}
 if(S.gun-y.son<(y.ara||4))return;
 /* aynı anda en çok üç yazışma: ulaklar yolu sürekli kesmesin */
 if(y.kuy.length+Object.values(y.th).filter(t=>t.mek&&S.gun-t.mek.g<15).length>=3)return;
 const L=tanidik().filter(w=>{const t=T(w.key);return gonul(w)>=12&&bosta(t)&&!yaninda(w)&&!(S.mod==='sehir'&&S.sehir===w.c);});if(!L.length)return;
 L.sort((a,b)=>gonul(b)+hs(b.key+S.gun)%50-gonul(a)-hs(a.key+S.gun)%50);const w=L[0];y.son=S.gun;y.ara=3+hs('a'+S.gun)%4;yolla(w,Object.assign(siradakiEk(w),{yz:S.gun,g:S.gun+yolGun(w.c)}));}
/* savaş ve kuşatma: gönlü en yüksek olan, o hâle özel mektubunu yollar */
function durumMektubu(d,bek){if(!S||S.cins==='kadin'||ogr())return;const L=tanidik().filter(w=>bosta(T(w.key))&&!w.sv).sort((a,b)=>gonul(b)-gonul(a));
 for(const w of L){const s=sirada(w,'m',d);if(s){yolla(w,{sid:s.id,yz:S.gun,g:S.gun+bek});return;}}}
{const f=gunIsle;gunIsle=function(){const r=f.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('fl54',e);}return r;};}
{const f=savasBitir;savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti,r=f.apply(this,arguments);try{if(sv&&!once&&sv.dusman&&sv.dusman.sayi>=15&&!sv.ogr)durumMektubu(s==='zafer'?'zafer':'yenil',1);}catch(e){}return r;};}
{const f=kusGun;kusGun=function(){const r=f.apply(this,arguments);try{const K=S.kusatma;if(K&&!K.bitti){if(!K.fl54){K.fl54=1;durumMektubu('kus',1);}if(DOM)setTimeout(()=>{try{ulak();}catch(e){}},700);}}catch(e){}return r;};}

/* mektubu eline ver: içerik yazışmaya işlenir */
function teslim(q,yer){const y=Y(),w=kim(q.key);y.kuy=y.kuy.filter(x=>x!==q);if(!w)return null;const t=T(w.key);t.yolda=0;let d=0;
 if(q.puan!=null){d=ode(w,q.puan);if(w.sv)w.k.risk=cl((w.k.risk||0)+3,0,100);}
 const s=q.sid&&coz().hepsi[q.sid];mkt(t,Object.assign({b:0,g:q.yz==null?S.gun:q.yz,c:w.c,d},onunMektubu(w,q)));if(s){gordu(w,s);t.mek={sid:s.id,yer,g:S.gun};}
 else if(q.gen){t.mek={gen:q.gen,yer,g:S.gun};}
 t.okunmadi=1;return w;}
const mekSec=m=>m.gen?m.gen.o:coz().hepsi[m.sid].n[0].o;
/* gidiş + bir gün yazma + dönüş */
const sure=w=>yolGun(w.c)*2+1;
function yolaVer(w,ek){const y=yolGun(w.c);yolla(w,Object.assign({g0:S.gun,v:S.gun+y,yz:S.gun+y+1,g:S.gun+y*2+1},ek));}
function mekCevap(w,o){const t=T(w.key),M=t.taslak&&t.taslak.p?t.taslak:benimMektubum(w,o.t,true);mkt(t,{b:1,g:S.gun,y:nerede(),p:M.p,im:M.im});t.taslak=null;t.mek=null;if(o.b)t.bay[o.b]=1;try{kazan('hitabet',3);}catch(e){}
 yolaVer(w,Object.assign({tepki:o.k,puan:o.p},o.p<0&&gonul(w)<20?{}:siradakiEk(w)));}
/* evden yeni mektup */
const ucret=w=>10+yolGun(w.c)*4;
function yeniTaslak(w,tur){const t=T(w.key),R=window.FL_BEN[tur];t.yazi=t.yazi||[];const L=R[2].filter(x=>!t.yazi.includes(x)),x=pick(L.length?L:R[2]);t.taslak=Object.assign({tur,x},benimMektubum(w,x,false));return t.taslak;}
function yeniMektup(w,tur,hed){const t=T(w.key),u=ucret(w);if(!window.FL_BEN[tur]||!bosta(t)||S.para<u||!masada())return false;const m=M5.mz(w.k);let p=m.mek.includes(tur)?4:m.mekS.includes(tur)?-1:2,k=m.y[tur]||m.y.hal;
 if(hed){const g=Object.keys(MALLAR).find(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);if(!g)return false;S.stok[g]--;p+=4;k=m.y.hediye+' '+k;}
 const M=t.taslak&&t.taslak.tur===tur?t.taslak:yeniTaslak(w,tur);S.para-=u;t.yazi=(t.yazi||[]).concat(M.x).slice(-18);mkt(t,{b:1,g:S.gun,y:nerede(),p:M.p.concat(hed?['(Yanına bir armağan koydun.)']:[]),im:M.im});t.taslak=null;try{kazan('hitabet',2);}catch(e){}
 yolaVer(w,Object.assign({tepki:k,puan:p},siradakiEk(w)));return true;}

/* ---------- yüz yüze ---------- */
function sahneAc(w){const t=T(w.key);if(t.sahne)return;const s=sirada(w,'y');if(s){gordu(w,s);t.sahne={sid:s.id,i:0,top:0};}else t.sahne={kisa:1,i:0,top:0};bolumAc(w);}
function bolum(t){const s=t.sahne;if(!s)return null;return s.kisa?s.b:coz().hepsi[s.sid].n[s.i];}
function kisaBolum(w){const m=M5.mz(w.k),hal=pick(['merak','neseli','hayal','ciddi']);const L=['aile','saka','cesaret','ilim','ovgu'].sort(()=>Math.random()-.5).slice(0,3);
 return {h:[[0,M5.satir(w.k,hal)]],o:L.map(n=>{const p=m.sev.includes(n)?2:m.sevmez.includes(n)?-2:0;return {t:M5.senSoz(n,w.k),p,k:M5.sec1(m.t[p>0?'iyi':p<0?'kotu':'orta'])};})};}
function bolumAc(w){const t=T(w.key),s=t.sahne;if(s.kisa)s.b=kisaBolum(w);const b=bolum(t);if(!b){t.sahne=null;return;}b.h.forEach(([a,m])=>not(t,a?2:0,yaz(m,w)));}
function secenek(w){const t=T(w.key),b=bolum(t);if(!b)return [];const L=b.o.map((o,i)=>({o,i})).sort((x,y)=>hs(w.key+x.o.t)-hs(w.key+y.o.t));
 if(!t.sahne.hat&&!w.sv){const h=M5.hatirlar(w.k);if(h.length){const c=h[hs(w.key+S.gun)%h.length];L.push({o:{t:M5.hatSoz(w.k,c),p:4,k:M5.sec1(M5.mz(w.k).hat),hat:c},i:'h',ik:'💭'});}}return L;}
function sec(w,o){const t=T(w.key),s=t.sahne;not(t,1,yaz(o.t,w));const d=ode(w,o.p);not(t,0,yaz(o.k,w),{d});if(o.b)t.bay[o.b]=1;s.top+=o.p;t.son=S.gun;w.k.son=Math.max(w.k.son||0,S.gun-1);
 if(o.hat){s.hat=1;w.k.hat162=w.k.hat162||{};w.k.hat162[o.hat]=S.gun;}
 const sn=s.kisa?null:coz().hepsi[s.sid];s.i++;
 if(s.top<=-5){not(t,2,`${w.ad} bugün daha fazla konuşmak istemiyor.`);t.kus=S.gun;t.sahne=null;return 'son';}
 if(s.kisa?s.i<3:s.i<sn.n.length)return 'sur';
 try{kazan('hitabet',4);}catch(e){}
 if(s.top>=(s.kisa?2:7)&&!w.sv){const c=M5.ogret(w.k);if(c){not(t,0,yaz(M5.acSoz(w.k,c),w));not(t,2,`Onu biraz daha tanıdın: ${M5.kisaSoz(w.k,c)}`);}}
 t.sahne=null;return 'son';}

window.__fl54={Y,T,kim,tanidik,coz,havuz,sirada,sahneAc,bolumAc,bolum,secenek,sec,teslim,mekCevap,mekSec,yeniMektup,yeniTaslak,sure,gun,durumMektubu,yaninda,masada,kalan};
if(!DOM)return;

/* ================= EKRAN ================= */
const REN={sicak:'#d9824a',ketum:'#7d93a8',nazli:'#d56a92',sair:'#8f7bc4',hazir:'#d1a63c',utangac:'#8bb27a',magrur:'#b8503f',asi:'#3f9e95'};
const FON={lord:'divan',tuccar:'liman',han:'han',dul:'gece'};
const el=document.createElement('div');el.id='fl54';el.hidden=true;document.body.appendChild(el);
let AC=null,bekT=0,durdu=false;/* AC: {m:'liste'|'kisi'|'ulak',key,q,yer:'y'|'m'} */
const acik=()=>!el.hidden;
function dur(){const a=S.aktif;if(a&&!a.durdu){a.durdu=true;a.fl54=1;}}
function devam(){const a=S.aktif;if(a&&a.fl54){a.fl54=0;a.durdu=false;try{zamanla();}catch(e){}}}
function ac(o){AC=o;if(el.hidden){el.hidden=false;dur();}ciz();}
function kapat(){clearTimeout(bekT);if(AC&&AC.key){const t=T(AC.key);t.taslak=null;if(t.mek&&t.mek.yer==='ulak')t.mek.yer='ev';}AC=null;el.hidden=true;el.innerHTML='';kaydet();devam();render();}
const yuz=(w,r)=>portre(Object.assign({},w.p,{ruh:r||'notr',uid:'f54'+hs(w.key)}));
const dg=(a,ic,cls,kap,ek)=>`<button data-f="${a}" class="${cls||''}" ${ek||''} ${kap?'disabled':''}>${ic}</button>`;
function balon(x,w,i,L){if(x.b===2)return `<p class="an">${esc(x.m)}</p>`;const yeniGun=i===0||L[i-1].g!==x.g;const d=x.d?`<em class="${x.d>0?'a':'e'}">${x.d>0?'♥ +':'♥ −'}${Math.abs(x.d)}</em>`:'';
 return `${yeniGun?`<time>${S.gun===x.g?'Bugün':(S.gun-x.g)+' gün önce'}</time>`:''}<div class="b ${x.b?'sen':'o'}${x.mk?' mk':''}"><p>${esc(x.m)}</p>${d}</div>`;}
/* ---- mektup kâğıdı ---- */
const kacGun=g=>S.gun<=g?'bugün':(S.gun-g)+' gün önce',ay=g=>{const n=S.gun;try{S.gun=Math.max(0,g);return tarih();}catch(e){return '';}finally{S.gun=n;}};
const kagit=(m,w)=>`<article class="kg${m.b?' bn':''}"><small>${esc(yerAd(m))}${ay(m.g)?' · '+esc(ay(m.g)):''}</small>${m.p.map(x=>`<p${x[0]==='('?' class="pr"':''}>${esc(x)}</p>`).join('')}<b class="im">${esc(m.im||'')}</b><u class="mh">${esc((m.b?S.ad||'S':w.ad).slice(0,1))}</u></article>`;
/* ulağın nerede olduğu; onun kendiliğinden yazdığı mektup gelmeden bilinmez */
const yolQ=w=>Y().kuy.find(q=>q.key===w.key&&q.g0!=null);
function yolNe(w){const q=yolQ(w);if(!q)return '';const c=(CITIES[w.c]||{}).ad||'';return S.gun<q.v?`Ulak ${c} yolunda, ${q.v-S.gun} gün sonra varır`:S.gun<=q.yz&&S.gun<q.g?`Mektubun ulaştı, ${w.ad} cevabını yazıyor`:S.gun<q.g?`Cevabı yolda, ${q.g-S.gun} gün sonra sende`:'Cevabı geldi, ulak seni arıyor';}
function yolSerit(w){const q=yolQ(w);if(!q)return '';const o=S.gun<=q.v?(S.gun-q.g0)/Math.max(1,q.v-q.g0):S.gun<=q.yz?1:1-(S.gun-q.yz)/Math.max(1,q.g-q.yz);return `<div class="ys"><span>Sen</span><i><u style="left:${Math.round(cl(o,.05,.95)*100)}%"${S.gun<=q.v?' class="gt"':''}>${S.gun<=q.v?'🐎':'✉'}</u></i><span>${esc(w.ad)}</span></div><p class="nt">${esc(yolNe(w))}</p>`;}
function mektupCiz(w,t){const L=t.mkt,G=AC.i!=null&&L[AC.i]?L[AC.i]:L[L.length-1],ds=!AC.i&&AC.i!==0;let g='',f='';const eskiDg=L.length>1?dg('arsiv',`Eski mektuplar (${L.length})`,'dz'):'';
 if(AC.ars){g=`<div class="ar">${L.map((m,i)=>`<button data-f="ac" data-i="${i}"><b>${m.b?'Senin mektubun':esc(w.ad)+' yazdı'}</b><small>${esc(kacGun(m.g))} · ${esc(yerAd(m))}</small><i>${esc((m.p[Math.min(1,m.p.length-1)]||'').slice(0,70))}…</i></button>`).reverse().join('')}</div>`;return {g,f:dg('sonm','Son mektuba dön','go')};}
 if(t.taslak){return {g:kagit({b:1,g:S.gun,y:nerede(),p:t.taslak.p,im:t.taslak.im},w),f:`<p class="nt">${t.mek?`Ulak ${yolGun(w.c)} günde varır, cevabı ${sure(w)} gün sonra gelir.`:`Ulak ${ucret(w)} akçe. ${yolGun(w.c)} günde varır, cevabı ${sure(w)} gün sonra gelir.`}</p><div class="ik">${dg('muhur','Mühürle, yolla','go')}${dg('bastan','Baştan yaz')}</div>`};}
 g=G?kagit(G,w)+(G.d?`<p class="an">${G.d>0?`Son mektubun gönlünü aldı. ♥ +${G.d}`:G.b?'':`Kırgın. ♥ −${Math.abs(G.d)}`}</p>`:''):`<p class="an">${t.yolda?'':'Aranızda henüz mektup yok. İlkini sen yaz.'}</p>`;
 if(!ds)return {g,f:dg('arsiv','Eski mektuplara dön')};
 if(t.mek){const kap=t.mek.yer!=='ulak'&&!masada();
  if(kap)f='<p class="nt">Bu mektuba artık evindeki odadan cevap yazabilirsin.</p>'+eskiDg;
  else if(AC.yaz)f='<p class="nt">Mektubunda asıl ne demek istiyorsun?</p>'+mekSec(t.mek).map((o,i)=>({o,i})).sort((x,y)=>hs(w.key+x.o.t)-hs(w.key+y.o.t)).map(x=>dg('mc',esc(yaz(x.o.t,w)),'op',0,`data-i="${x.i}"`)).join('');
  else f=`<div class="ik">${dg('yazb','Cevap yaz','go')}${t.mek.yer==='ulak'?dg('kapat','Evden yazarım'):eskiDg||dg('kapat','Sonra')}</div>`;}
 else if(t.yolda&&yolQ(w))f=yolSerit(w)+(yaninda(w)?dg('yy','Yanına git, konuş','go'):'')+eskiDg;
 else if(masada()&&bosta(t)){const u=ucret(w),hd=Object.keys(MALLAR).some(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);f=`<div class="ik">${Object.keys(window.FL_BEN).map(k=>dg('yeni',`${window.FL_BEN[k][1]} ${window.FL_BEN[k][0]}`,'',S.para<u,`data-t="${k}"`)).join('')}</div>${hd?dg('hed',(AC.hed?'✓ ':'')+'Yanına armağan koy','dz'+(AC.hed?' on':'')):''}<p class="nt">Ulak ${u} akçe, ${yolGun(w.c)} günde varır.${yaninda(w)?' Aynı şehirdesiniz.':''}</p>${yaninda(w)?dg('yy','Yanına git, konuş','go'):''}${eskiDg}`;}
 else if(masada())f='<p class="nt">Sana bir mektup yola çıkmış olmalı, ulağı bekle.</p>'+eskiDg;
 else f=`<p class="nt">Yeni mektup yazmak için evindeki odada olmalısın.</p>${yaninda(w)?dg('yy','Yanına git, konuş','go'):''}${eskiDg}`;
 return {g,f};}
function ciz(opt){opt=opt||{};if(!AC)return;let h='';
 if(AC.m==='ulak'){const w=kim(AC.q.key);if(!w){AC=null;el.hidden=true;devam();return;}const yer=S.kusatma?'Surların dibinde, kuşatmanın ortasında':S.mod==='dunya'?'Yolda, toz içinde':'Şehirde';
  h=`<div class="fu"><div class="fy">${yuz(w)}</div><small>${yer} bir ulak seni buldu</small><h2>${esc(w.ad)} sana yazmış</h2><p>${esc(w.kim)} · ${esc((CITIES[w.c]||{}).ad||'')}</p>${dg('oku','Mektubu aç','go')}${dg('sonra','Eve bırak, sonra okurum')}<p class="nt">Şimdi cevap yazarsan ulak bekler, mektubunu alıp döner. Bırakırsan yalnız evindeki odadan yazabilirsin.</p></div>`;el.className='ul';el.style.removeProperty('--fr');el.style.setProperty('--ff','url(kart/mekan/ordugah.jpg)');el.innerHTML=h;return;}
 if(AC.m==='liste'){const L=tanidik().sort((a,b)=>{const x=T(a.key),y=T(b.key);return (y.mek?1:0)-(x.mek?1:0)||(b.es?1:0)-(a.es?1:0)||gonul(b)-gonul(a);});
  h=`<header>${dg('kapat','‹','ge',0,'aria-label="Kapat"')}<div><b>Yazışmalar</b><small>${L.length?L.length+' kişi':''}</small></div></header><div class="li">${L.map(w=>{const t=T(w.key),s=t.log[t.log.length-1];return `<button data-f="kisi" data-k="${esc(w.key)}"><span class="fy">${yuz(w)}</span><span class="tx"><b>${esc(w.ad)}</b><i>${w.sv?'gizli · ':''}${esc(w.kim)} · ${esc((CITIES[w.c]||{}).ad||'')}</i><small>${t.mek?'Mektubu cevap bekliyor':t.yolda&&yolNe(w)?yolNe(w):t.mkt.length?'Son mektup '+kacGun(t.mkt[t.mkt.length-1].g):s?esc((s.b===1?'Sen: ':'')+s.m):'Henüz yazışmadınız'}</small></span><span class="gn">♥ ${gonul(w)}${t.mek?'<u></u>':''}</span></button>`;}).join('')||'<p class="an">Henüz tanıdığın bir kadın yok. Handa, tüccarda ve lordun salonunda tanışırsın.</p>'}</div>`;
  el.className='';el.style.setProperty('--ff','url(kart/mekan/kutuphane.jpg)');el.innerHTML=h;return;}
 const w=kim(AC.key);if(!w){kapat();return;}const t=T(w.key),m=M5.mz(w.k),mk=M5.mzKey(w.k),bil=w.k.konus>=2||Object.keys(t.gor).length>0,yy=AC.yer==='y';t.okunmadi=0;
 const nb=w.sv?null:M5.bilinen(w.k).length;
 h=`<header>${dg(AC.don==='liste'?'liste':'kapat','‹','ge',0,'aria-label="Geri"')}<span class="fy">${yuz(w,opt.ruh)}</span><div><b>${esc(w.ad)}</b><small>${esc(w.kim)}</small><small>${bil?`${m.i} ${esc(m.ad)}`:'Henüz çözemedin'}${nb!=null?` · sır ${nb}/7`:''}</small><span class="gb"><i style="width:${gonul(w)}%"></i></span></div><strong>♥ ${gonul(w)}</strong></header>`;
 const mp=yy?null:mektupCiz(w,t);
 const L=opt.gizle?t.log.slice(0,-opt.gizle):t.log;
 if(mp)h+=`<main>${mp.g}</main><footer>${mp.f}`;else h+=`<main>${L.map((x,i)=>balon(x,w,i,L)).join('')||`<p class="an">${yy?`${esc(w.ad)} seni görünce durdu.`:''}</p>`}${opt.bek?'<div class="b o yz"><span></span><span></span><span></span></div>':''}</main><footer>`;
 if(mp);else if(opt.bek)h+='<p class="nt">…</p>';
 else if(yy){const S1=t.sahne?secenek(w):[];
  if(S1.length)h+=S1.map(x=>dg('sec',(x.ik?x.ik+' ':'')+esc(yaz(x.o.t,w)),'op',0,`data-i="${x.i}"`)).join('');
  else h+=t.kus===S.gun?`<p class="nt">Bugünlük bu kadar. Yarın gönlünü alırsın.</p>${dg('kapat','Yanından ayrıl','go')}`:`<div class="ik">${dg('dahasi','Biraz daha konuş','go')}${dg('kapat','Vedalaş')}</div>${dg('eski','Armağan, evlilik ve öteki işler','dz',w.es)}`;}
 h+='</footer>';el.className=yy?'yy':'mm';el.style.setProperty('--fr',REN[mk]||'#c9a24a');el.style.setProperty('--ff',`url(kart/mekan/${yy?(w.es?'harem':FON[w.k.tur]||'gece'):S.mod==='dunya'?'ordugah':'kutuphane'}.jpg)`);el.innerHTML=h;
 const mn=el.querySelector('main');mn.scrollTop=yy?mn.scrollHeight:0;}
/* karşılığı "yazıyor…" bekleyişiyle göster: gizle = henüz gösterilmeyen satır sayısı */
function akit(w,n,ruh){let g=n;const ad=()=>{if(!AC||AC.key!==w.key)return;if(g<=0){ciz({ruh});return;}ciz({gizle:g,bek:1,ruh});bekT=setTimeout(()=>{g--;ad();},Math.min(1500,500+String((T(w.key).log.slice(-g)[0]||{}).m||'').length*7));};ad();}
function kisiAc(w,yer,don){if(yer==='y'){const t=T(w.key),n0=t.log.length;if(!t.sahne&&t.kus!==S.gun&&(!t.log.length||t.son!==S.gun))sahneAc(w);ac({m:'kisi',key:w.key,yer,don});akit(w,Math.min(3,Math.max(0,t.log.length-n0)));kaydet();}else ac({m:'kisi',key:w.key,yer:'m',don});}
el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-f]');if(!b||!AC){if(AC&&AC.key&&bekT&&el.querySelector('.yz')){clearTimeout(bekT);ciz();}return;}if(b.disabled)return;const f=b.dataset.f,w=AC.key&&kim(AC.key);
 if(f==='kapat')return kapat();
 if(f==='liste')return ac({m:'liste'});
 if(f==='kisi'){const k=kim(b.dataset.k);return k&&kisiAc(k,'m','liste');}
 if(f==='oku'||f==='sonra'){const q=AC.q,k=teslim(q,f==='oku'?'ulak':'ev');if(!k||f==='sonra'){AC=null;el.hidden=true;el.innerHTML='';kaydet();devam();render();if(k)toast(`📨 ${k.ad} · mektubu evine bırakıldı.`);return;}ac({m:'kisi',key:k.key,yer:'m'});kaydet();return;}
 if(!w)return;const t=T(w.key);
 if(f==='sec'){const x=secenek(w).find(z=>String(z.i)===b.dataset.i);if(!x)return;const n0=t.log.length,p0=t.log[n0-1];const r=sec(w,x.o);if(r==='sur')bolumAc(w);kaydet();let n=0;for(let i=t.log.length-1;i>=0&&t.log[i].m!==yaz(x.o.t,w);i--)n++;akit(w,n,x.o.p>=3?'mutlu':x.o.p<0?'kizgin':'notr');return;}
 if(f==='dahasi'){const n0=t.log.length;sahneAc(w);kaydet();akit(w,Math.min(4,bolum(t)?bolum(t).h.length:0));return;}
 if(f==='yazb'){AC.yaz=1;return ciz();}
 if(f==='arsiv'){AC.ars=1;AC.i=null;return ciz();}
 if(f==='sonm'){AC.ars=0;AC.i=null;return ciz();}
 if(f==='ac'){AC.ars=0;AC.i=+b.dataset.i;return ciz();}
 if(f==='bastan'){t.taslak=null;return ciz();}
 if(f==='mc'){const o=mekSec(t.mek)[+b.dataset.i];if(!o||(t.mek.yer!=='ulak'&&!masada()))return;t.taslak=Object.assign({i:+b.dataset.i},benimMektubum(w,o.t,true));ciz();return;}
 if(f==='muhur'){const D=t.taslak;if(!D)return;let ok=true;if(t.mek)mekCevap(w,mekSec(t.mek)[D.i]);else ok=yeniMektup(w,D.tur,AC.hed);AC.yaz=0;AC.hed=false;if(ok){kaydet();toast(`✉ Mektubun yola çıktı. ${yolGun(w.c)} gün sonra ${ekTR(w.ad,'ye')} varır.`);}ciz();return;}
 if(f==='hed'){AC.hed=!AC.hed;ciz();return;}
 if(f==='yeni'){if(bosta(t)&&masada()&&S.para>=ucret(w))yeniTaslak(w,b.dataset.t);ciz();return;}
 if(f==='yy')return kisiAc(w,'y',AC.don);
 if(f==='eski'){const id=w.k.id;AC=null;el.hidden=true;el.innerHTML='';w.k.son=Math.min(w.k.son||0,S.gun-1);eski=true;try{sohbetAc(id);}finally{eski=false;}kaydet();devam();render();}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&acik()&&AC.m!=='ulak')kapat();});

/* ---------- girişler ---------- */
let eski=false;
{const f=sohbetAc;sohbetAc=function(id){const k=(S.kisiler||[]).find(x=>x.id===id);if(!eski&&k&&k.tanis&&k.cins==='k'&&S.cins!=='kadin'&&!ogr()){const w=kim('k:'+id);if(w){setTimeout(()=>kisiAc(w,'y'),0);return undefined;}}return f.apply(this,arguments);};}
{const f=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='fl54'){ac({m:'liste'});return true;}
 if(a==='krl'&&d&&d.t==='a52'&&d.k==='esg'&&S.cins!=='kadin'){const w=kim('k:'+(UI.a52es&&kim('k:'+UI.a52es)&&kim('k:'+UI.a52es).es?UI.a52es:S.es));if(w&&w.k.cins==='k'){kisiAc(w,'y');return true;}}
 return f.apply(this,arguments);};}
const bekleyen=()=>Object.values(Y().th).filter(t=>t.mek).length;
const kutu=()=>{const n=bekleyen();return `<button class="chip" data-a="krl" data-t="fl54">💌 Yazışmalar<small>${n?n+' mektup bekliyor':'kadınlarla mektuplaş'}</small></button>`;};
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{try{if(S.cins==='kadin'||!masada()||String(h).indexOf('data-t="fl54"')>=0)return h;const i=h.lastIndexOf('<div class="chips tilegrid">');if(i<0||UI.evSek&&!['oda','kabul'].includes(UI.evSek))return h;const j=i+'<div class="chips tilegrid">'.length;return h.slice(0,j)+kutu()+h.slice(j);}catch(e){return h;}}});
{const f=hanHTML;hanHTML=function(){let h=f.apply(this,arguments);try{if(UI.hanSek==='oda'&&!S.ev2&&masada()&&S.cins!=='kadin'&&!UI.hanOdaSek){const i=h.indexOf('<div class="chips tilegrid">');if(i>=0){const j=i+'<div class="chips tilegrid">'.length;h=h.slice(0,j)+kutu()+h.slice(j);}}}catch(e){}return h;};}
/* eski "elçi yolla" sayfasında kadınların tek cümlelik kartları yerine yazışma düğmesi */
if(window.__mk159){const f=window.__mk159.mektupHTML;window.__mk159.mektupHTML=function(){const h=f.apply(this,arguments);if(S.cins==='kadin')return h;try{const d=document.createElement('div');d.innerHTML=h;d.querySelectorAll('.mkkart').forEach(x=>{if(!x.querySelector('[data-t]')||x.querySelector('[data-t="mk159"]'))x.remove();});const n=d.querySelector('p.note');if(n)n.remove();return `<div class="chips tilegrid">${kutu()}</div>`+d.innerHTML;}catch(e){return h;}};}

/* ---------- ulak seni bulur ---------- */
const sakin=()=>S&&S.ekran==='oyun'&&!ogr()&&!acik()&&!(S.savas||S.duello||S.enc||S.konusma||S.sohbet||S.olay161||S.hikayeKart||S.huzur||S.tanis||S.hanciKonus||S.dugun||S.ruya||S.parsomen||S.ogretici||S.olum||S.yerOlay||S.mola||S.son||S.aw||S.esirSecim||S.esir207||S.kov218||S.kr226||S.cephe);
const ustte=()=>['bl208','sr210','s134','o173ov'].some(i=>{const e=document.getElementById(i);return e&&e.offsetHeight>0;})||!!(window.__sv50&&window.__sv50.acik);
function ulak(){if(!sakin()||ustte())return;if(S.aktif&&S.aktif.tur!=='yol')return;const y=Y();if(y.ulg!=null&&S.gun>=y.ulg&&S.gun-y.ulg<2)return;const q=y.kuy.find(x=>S.gun>=x.g);if(!q)return;
 if(!kim(q.key)){Y().kuy=Y().kuy.filter(x=>x!==q);return;}y.ulg=S.gun;ac({m:'ulak',q});}
{const f=render;render=function(){const a=S&&S.aktif;if(a&&a.fl54&&el.hidden){a.fl54=0;a.durdu=false;setTimeout(()=>{try{zamanla();}catch(e){}},0);}const r=f.apply(this,arguments);
 try{if(S&&S.ekran!=='oyun'&&acik()){AC=null;el.hidden=true;}else if(S&&S.yz54&&!S.kusatma)ulak();}catch(e){if(window.console)console.error('fl54r',e);}return r;};}
/* yoldayken ekran yeniden çizilmez; ulak yürüyen sayaçta aranır */
setInterval(()=>{try{if(typeof S!=='undefined'&&S&&S.yz54&&S.aktif&&!S.aktif.durdu&&!document.hidden)ulak();}catch(e){}},400);
Object.assign(window.__fl54,{ac,kapat,kisiAc,ulak,acik});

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
