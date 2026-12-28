/* ================= AİLE EKRANI: eşler, evliliğin katkısı, eş görevleri, çocuklar, harem dairesi =================
   Kurallar:
   · Evlilik ve gönül işleri yalnız 18 yaş ve üstü içindir (oyuncu, aday, evlendirilen çocuk).
   · En çok 4 eş (EN_COK). 2. eşten sonrası için evde haremlik gerekir.
   · Her eşin TEK gönül puanı vardır: kişi kaydı (k.gonul) ile harem kaydı (w.gonul) esit() ile eşlenir.
   · Eş görevleri her eşe açıktır; başarı gönüle bağlıdır. Kayıt: S.evl.is[id]={t,bit}. */
(function(){
if(typeof window==='undefined'||window.__a52)return;
const EN_COK=4,RESIT=18;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),fm=n=>Math.round(n).toLocaleString('tr-TR'),yil=d=>Math.floor((S.gun-d)/365);
const X=()=>window.__as9,A9=()=>X()&&X().A9?X().A9():{hr:[],ent:{},bek:[]};
const kisi=id=>(S.kisiler||[]).find(x=>x.id===id);
const EVL=()=>{S.evl=S.evl||{cd:{}};S.evl.cd=S.evl.cd||{};return S.evl;};
const IS=()=>{const e=EVL();e.is=e.is||{};return e.is;};
const evde=()=>!!(window.__evdeMi&&window.__evdeMi());
const mesgul=()=>!!(S.aktif||S.savas||S.duello||S.enc);

/* ---------- 18 yaş ---------- */
const buyut=()=>{(S.kisiler||[]).forEach((k,i)=>{if(k.yas<RESIT)k.yas=RESIT+i%5;});};
{const f=kisilerKur;kisilerKur=function(){const r=f.apply(this,arguments);buyut();return r;};}

/* ---------- eşler: tek liste, tek gönül ---------- */
function esit(){if(!S||S.ekran!=='oyun')return;const A=A9();
 if(!S.es||(A.hr.length&&!A.hr.some(w=>w.id===S.es))){/* miras değişti: eski eşler yeni oyuncunun eşi değildir */
  if(A.hr.length)A.hr.length=0;if(!S.es&&S.evl)S.evl=null;}
 A.hr.forEach(w=>{const k=kisi(w.id);if(!k)return;
  if(w._g==null){if(w.ana)w.gonul=k.gonul;else k.gonul=w.gonul;}
  else w.gonul=k.gonul=cl(w.gonul+k.gonul-w._g,0,100);
  w._g=w.gonul;
  if(w.gorev){if(!IS()[w.id])IS()[w.id]=w.gorev;w.gorev=null;}});}
function esler(){if(!S.es)return [];const A=A9();const L=A.hr.length?A.hr.map(w=>({w,k:kisi(w.id)})):[{w:null,k:kisi(S.es)}];
 return L.filter(e=>e.k).sort((a,b)=>(b.k.id===S.es)-(a.k.id===S.es));}
const kadar=()=>esler().length;
const H5=()=>window.__h53;/* orduya alma, çocuk gönderme, ev içi olaylar: oyun_53_hane.js */
const hanEs=()=>{const e=esler().find(e=>e.k.tur==='han'&&!e.k.kacti&&e.k.sehir===S.sehir);return e?e.k:null;};
window.__a52={esler,esit,hanEs,EN_COK};
/* tüccar aileden gelen eş kaçıncı eş olursa olsun al/sat farkını daraltır */
{const f=marj;marj=function(){const m=f.apply(this,arguments);try{const a=kisi(S.es);if(a&&a.tur!=='tuccar'&&esler().some(e=>e.k.tur==='tuccar'&&!e.k.kacti))return Math.max(.015,m-.015);}catch(e){}return m;};}

/* ---------- eş görevleri ---------- */
const GV={ticaret:['🧳','Ticaret','120–300 akçe','olmazsa −100 akçe'],dip:['🏛','Elçilik','lordla ilişki ya da nam','olmazsa gönül −2'],
 casus:['🕵','Haber toplama','siyaset +4, dış tehdit −15','olmazsa dış tehdit +10'],ev:['🏠','Harem düzeni','kıskançlık −8, entrika −6','olmazsa kıskançlık +4']};
const SURE=20,sans=k=>cl(Math.round(40+k.gonul/2),40,90);
function isBitir(id,g){const k=kisi(id);if(!k||!GV[g.t])return;const ok=Math.random()*100<sans(k),t=g.t;let m,e;
 if(t==='casus'){e=ok?{dis:-15,sk:['siyaset',4]}:{dis:10};m=ok?`${k.ad} konakları dolaşıp sırları topladı.`:`${k.ad} haber toplarken fark edildi.`;}
 else if(t==='ticaret'){e=ok?{para:120+Math.floor(Math.random()*180)}:{para:-Math.min(100,S.para)};m=ok?`${k.ad} iyi bir alışveriş yaptı.`:`${k.ad} bu kez zarar etti.`;}
 else if(t==='dip'){e=ok?(k.tur==='lord'?{lord:15,it:20}:{it:25}):{};m=ok?`${k.ad} nezaketiyle kapılar açtı.`:`${k.ad} yanlış bir söz etti; küçük bir kırgınlık oldu.`;}
 else{e=ok?{kall:-8,ic:-6}:{kall:4};m=ok?`${k.ad} haremi düzene soktu.`:`${k.ad} düzen kurarken kavgaya karıştı.`;}
 const mm=X().ap(e,{c:CITY_EK[k.sehir]?k.sehir:S.sehir})||[];k.gonul=cl(k.gonul+(ok?4:-2),0,100);
 A9().bek.push({tip:'sonuc',sahne:'harem',m:(ok?'✅ ':'⚠ ')+m+(mm.length?'\n'+mm.join(' · '):''),ba:'Tamam'});}
{const f=cocukGun;cocukGun=function(){try{esit();if(S.es){const L=IS();Object.keys(L).forEach(id=>{const g=L[id];if(S.gun>=g.bit){delete L[id];isBitir(id,g);}});}}catch(e){}
 const r=f.apply(this,arguments);try{esit();}catch(e){}return r;};}
/* konuşma açılınca oyun sekmeyi haritaya alır (oyun_20 sekmeDuzelt); konuşma kapanınca aile ekranına geri dön */
function don(){if(!UI.a52don||!S||S.ekran!=='oyun')return;if(S.mod==='dunya'||S.olum||S.savas||S.duello||S.enc){UI.a52don=false;return;}
 if(S.konusma||S.olay161||S.aktif||S.aw||S.sohbet||S.tanis||S.dugun||S.hikayeKart)return;UI.a52don=false;if(evde()){UI.sekme='harem';UI.haremSek=null;S.panel=null;}}
{const f=render;render=function(){try{esit();don();}catch(e){}return f.apply(this,arguments);};}

/* ---------- siyasi nikâh olayı (oyun_09 siyasiNikah): kabul edilince eş gerçekten gelir ---------- */
const nikAday=()=>{const e=S.ev2;if(S.cins==='kadin'||!S.es||kadar()>=EN_COK||!e||!e.harem)return null;const L=(S.kisiler||[]).filter(k=>k.tur==='lord'&&k.cins==='k'&&!k.evli&&!k.baska&&k.id!==S.es&&k.yas>=RESIT);return L.length?L.sort((a,b)=>(a.tanis?1:0)-(b.tanis?1:0)||(a.id<b.id?-1:1))[Math.floor(S.gun/18)%L.length]:null;};
if(X()&&X().olayUret){const x=X(),u=x.olayUret,sc=x.olaySec,cx=x.olayCtx,D=x.OL.siyasiNikah,m0=D.m;
 x.olayUret=function(ic){const B=A9().bek,n=B.length,r=u.apply(this,arguments),o=B[B.length-1];if(B.length>n&&o.k==='siyasiNikah'){const k=nikAday();if(k)o.ctx.n=k.id;else o.k='dedikodu';}return r;};
 x.olayCtx=function(aw){const c=cx.apply(this,arguments);if(aw&&aw.k==='siyasiNikah'){c.n=kisi((aw.ctx||{}).n);if(c.n)c.c=c.n.sehir;}return c;};
 D.m=c=>c.n?`${CITIES[c.n.sehir].ad} elçisi kapında: ${c.n.kim} ${c.n.ad} ile evlenmeni öneriyor. Düğünü onlar yapar, senden mehir istemezler. Kabul edersen iki aile bağlanır ama haremde kıyamet kopar.`:m0(c);
 x.olaySec=function(i){const aw=S.aw,k=aw&&aw.k==='siyasiNikah'&&i===0?kisi((aw.ctx||{}).n):null;if(!k||k.evli||kadar()>=EN_COK)return sc.apply(this,arguments);
  const n=kadar(),s=[S.itibar,S.para,k.gonul,(S.lordIliski||{})[k.sehir]||0],r0=render;S.itibar=Math.max(S.itibar,NAM[2].i);S.para=1e6;k.gonul=70;k.tanis=true;S.lordIliski[k.sehir]=100;render=function(){};
  try{x.haremAl(k.id);}finally{render=r0;S.itibar=s[0];S.para=s[1];S.lordIliski[k.sehir]=cl(s[3]+25,-100,100);}
  if(kadar()<=n){k.gonul=s[2];S.lordIliski[k.sehir]=s[3];S.aw=aw;return sc.apply(this,arguments);}
  itibarEkle(60);const A=A9(),w=A.hr.find(q=>q.id===k.id);A.ent.ic=cl(A.ent.ic+15,0,100);k.gonul=45;if(w){w.gonul=45;w._g=45;}
  S.aw={tip:'sonuc',sahne:'harem',m:`${k.ad} gelin alayıyla geldi. Seni henüz tanımıyor, gönlü 45.\n⭐ +60 · 🤝 ${CITIES[k.sehir].ad} lorduyla ilişki +25 · 💢 öteki hanımların kıskançlığı +25`,ba:'Devam'};kaydet();render();try{window.scrollTo(0,0);}catch(e){}};}

/* ---------- eski gizli menüye düşen sonuçlar artık bu ekrana döner; eş sınırı ---------- */
if(X()&&X().islem){const f=X().islem;X().islem=function(d){
 if(d.k==='haremAl'&&kadar()>=EN_COK){toast(`💍 En çok ${EN_COK} eşin olabilir.`);return;}
 const r=f.apply(this,arguments);
 try{if(['haremAl','egit','hHediye','hVakit'].includes(d.k)&&S.aw&&S.aw.don==='hub'){S.aw.don=null;S.aw.tab=null;S.aw.ba='Tamam';kaydet();render();}}catch(e){}return r;};}

/* ---------- seçili eş adına eski eylemleri çalıştır (S.es ve bekleme süreleri o an için değişir) ---------- */
function yerine(id,is){if(!id||id===S.es)return is();const e=S.es,ev=EVL();ev.d=ev.d||{};const g0=kisi(id).gonul;S.es=id;S.evl=ev.d[id]=ev.d[id]||{cd:{}};
 try{return is();}finally{S.es=e;S.evl=ev;const w=A9().hr.find(x=>x.id===id),f=kisi(id).gonul-g0;if(w&&f>0)w.kisk=cl(w.kisk-f,0,100);esit();}}
{const f=bitir;bitir=function(){const a=S.aktif;if(!a||(a.tur!=='esvakit'&&a.tur!=='esgece'))return f.apply(this,arguments);
 const t=this,g=arguments,r=yerine(kisi(a.es52)?a.es52:S.es,()=>f.apply(t,g));
 kaydet();render();return r;};}
const bek=(id,n,c)=>{const ev=EVL(),b=id===S.es?ev:((ev.d||{})[id]||{cd:{}});return Math.max(0,((b.cd[n]??-99)+c)-S.gun);};

/* çocukla vakit: iki günde bir; eş yoksa süre çocuğun kendi kaydındadır (vk52) */
const cBek=c=>S.es?bek(S.es,'cocuk',2):Math.max(0,(c.vk52??-99)+2-S.gun);

/* ---------- görünüm ---------- */
const TUR={lord:'Lord ailesi',tuccar:'Tüccar ailesi',han:'Hancı ailesi',dul:'Dul'};
const KATKI={lord:'lordla ilişki +25 ve nam',tuccar:'al/sat farkı %1,5 daralır',han:'o şehrin hanı bedava',dul:'200 akçe getirir'};
const yuz=k=>portre({tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:k.gonul>=60?'mutlu':'notr',uid:'a52'+k.id});
const cYuz=c=>{const y=yil(c.dogum),kul=c.kul||(S.civ&&S.civ.k)||'osm',seed='c'+c.ad+c.dogum;
 return y<15&&window.__cocukImg?window.__cocukImg({yas:y,kul,cins:c.cins,seed}):portre({tip:c.cins==='k'?'kiz':'delikanli',kul,seed,yas:y,uid:'c52'+seed});};
const dg=(k,ik,ad,alt,kap,ek)=>`<button class="a52b" data-a="krl" data-t="a52" data-k="${k}" ${ek||''} ${kap?'disabled':''}><i>${ik}</i><b>${ad}</b><em>${alt}</em></button>`;
const cubuk=(ad,v,cls)=>`<div class="a52c ${cls}"><span>${ad}</span><u><i style="width:${v}%"></i></u><b>${v}</b></div>`;
const sart=(ok,t)=>`<li class="${ok?'ok':''}"><i>${ok?'✓':'✗'}</i>${t}</li>`;
const durum=g=>g>=80?'Çok mutlu':g>=60?'Huzurlu':g>=35?'Soğuk':'Küskün';
let ust='';const baslik=t=>{ust=t;return '';};/* alt sayfanın adı üst şeride yazılır; geri oku da oradadır */
const adaylar=()=>(S.kisiler||[]).filter(k=>k.tanis&&!k.evli&&k.id!==S.es).sort((a,b)=>b.gonul-a.gonul).slice(0,3);
function adayHTML(){const L=adaylar();if(!L.length)return '<p class="a52p">Henüz tanıdığın bir aday yok. Handa, tüccarda ve lordun salonunda sohbet ederek tanışırsın.</p>';
 return `<div class="a52ad">${L.map(k=>`<div><span class="a52y">${yuz(k)}</span><p><b>${esc(k.ad)}</b> · ${esc(CITIES[k.sehir].ad)}<small>${TUR[k.tur]}: ${KATKI[k.tur]}</small></p><em class="${k.gonul>=70?'ok':''}">💗 ${k.gonul}</em></div>`).join('')}</div>`;}

/* evliliğin şu an verdikleri: yalnız gerçekten işleyen etkiler */
function katkilar(k){const L=[],ana=k.id===S.es;
 if(k.kacti)L.push([0,'⚔','Kaçarak evlendiniz · ailesi sana düşman']);
 else if(k.tur==='lord'){const c=Object.keys(CITY_EK).find(c=>k.kim&&k.kim.indexOf(CITY_EK[c].lord)===0);L.push([1,'🏛',c?`${esc(CITY_EK[c].lord)} akraban · ilişki ${Math.round((S.lordIliski||{})[c]||0)}`:'Lord ailesiyle akrabasın']);}
 else if(k.tur==='tuccar')L.push([1,'🧳','Al/sat farkın %1,5 dar']);
 else if(k.tur==='han')L.push([1,'🏚',`${esc(CITIES[k.sehir].ad)} hanı sana bedava`]);
 else L.push([1,'💰','Düğünde 200 akçe getirdi']);
 if(ana){const u=S.gun-(k.son||-99)<=45;L.push([k.gonul>=70&&u,'🪙',k.gonul<70?'Ayda +80 akçe · gönül 70 olunca':u?'Ayda +80 akçe':'Ayda +80 akçe · önce sohbet et']);}
 const g=IS()[k.id],yr=H5().esYer(k.id);if(yr==='ordu')L.push([1,'⚔',`Orduda · ${H5().ESU[k.tur][2]}`]);else if(yr)L.push([1,'🏛',yr==='kervan'?'Kervanının başında':`${esc(CITIES[yr].ad)} valisi`]);else L.push(g?[1,GV[g.t][0],`${GV[g.t][1]} · ${Math.max(0,g.bit-S.gun)} gün kaldı`]:[0,'📋','Evde · görev ver ya da orduya al']);
 return `<ul class="a52k">${L.map(([v,i,t])=>`<li class="${v?'':'yok'}"><i>${i}</i>${t}</li>`).join('')}</ul>`;}

function anaHTML(){const E=esler(),n=E.length;let e=E.find(x=>x.k.id===UI.a52es)||E[0];const k=e.k,w=e.w,id=k.id,dis=mesgul();
 const hl=Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0).length;
 const bs=k.son===S.gun,bv=bek(id,'vakit',2),bg=bek(id,'gece',3),bh=bek(id,'hed',3),bf=bek(id,'sofra',7),g=IS()[id],C=S.cocuklar||[],yr=H5().esYer(id);
 let h=`<div class="a52s">${E.map(x=>`<button class="${x.k.id===id?'on':''}" data-a="krl" data-t="a52" data-k="es" data-id="${x.k.id}"><span class="a52y">${yuz(x.k)}</span><b>${esc(x.k.ad)}</b></button>`).join('')}${n<EN_COK?`<button class="bos" data-a="krl" data-t="a52" data-k="yeni"><span class="a52y">＋</span><b>${n+1}. eş</b></button>`:''}</div>`;
 h+=`<div class="a52d"><p><b>${esc(k.ad)}</b> <small>${esc(k.kim)}</small></p>${cubuk('Gönül',k.gonul,'g')}${w&&n>1?cubuk('Kıskançlık',w.kisk,'r'):`<p class="a52n">${durum(k.gonul)}</p>`}</div>`;
 h+=katkilar(k);
 h+=`<div class="a52g">${dg('esg','💬','Sohbet et','uzun uzun',dis)}${dg('vakit','🌹','Vakit geçir',bv?bv+' gün sonra':'1 gün · gönül +8',dis||bv)}${dg('gece','🌙','Evde gecele',yr?'evde değil':bg?bg+' gün sonra':'gönül +6 · çocuk',dis||bg||yr)}${dg('esh','🎁','Armağan ver',!hl?'hediyen yok':bh?bh+' gün sonra':'gönül +6',dis||!hl||bh)}${dg('ess','🍽','Sofra kur',bf?bf+' gün sonra':'50 akçe · gönül +5',dis||bf||S.para<50)}${yr==='ordu'?dg('eveyolla','🏠','Eve yolla','ordudan ayrılır',dis):dg('is','📋','Görev · ordu',g?'görevde':yr?'dışarıda':'işe ya da orduya',dis||g||yr)}</div>`;
 h+=`<div class="a52f">${dg('cocuk','🧒','Çocuklar',C.length?C.length+' çocuk':'henüz yok',!C.length)}${n>1?dg('daire','🏰','Harem',n+' eş · huzur'):''}${dg('bilgi','📖','Ne işe yarar?','kurallar')}</div>`;
 return h;}

function isHTML(){const e=esler().find(x=>x.k.id===UI.a52es)||esler()[0],k=e.k,tek=kadar()<2;
 return baslik(`📋 ${esc(k.ad)} · görev`)+`<div class="a52l">${dg('orduya',H5().ESU[k.tur][1],'Orduya al',S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0)?`Yoldaş yerlerin dolu (${S.yoldas.length})`:`${H5().ESU[k.tur][2]}<br>evde olmaz: görev yok, çocuk olmaz`,mesgul()||S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0),`data-id="${k.id}"`)}</div><p class="a52p">Görevler ${SURE} gün sürer. Başarı şansı <b>%${sans(k)}</b>; gönlü yükseldikçe artar.</p><div class="a52l">${Object.keys(GV).filter(t=>t!=='ev'||!tek).map(t=>dg('isver',GV[t][0],GV[t][1],`${t==='dip'?(k.tur==='lord'?'lordla ilişki +15, nam +20':'nam +25'):GV[t][2]}<br>${GV[t][3]}`,mesgul()||IS()[k.id],`data-n="${t}" data-id="${k.id}"`)).join('')}</div>`;}

function yeniHTML(){const e=S.ev2,n=kadar(),bek2=!n;let h=baslik(bek2?'💍 Evlilik':`💍 ${n+1}. eş`);
 if(bek2)h+=`<ul class="a52t">${sart(!!e,'Bir şehirde evin olsun (kira yeter)')}${sart(adaylar().some(k=>k.gonul>=70),'Gönlü 70 olan bir aday')}</ul>`;
 else h+=`<ul class="a52t">${sart(e&&e.sv>=2&&!e.kira,'Evin en az Taş konak olsun')}${sart(e&&e.harem,'Evde haremlik kur (12.000 akçe)')}${sart(nam()>=2,'Namın Saygın olsun')}${sart(adaylar().some(k=>k.gonul>=70),'Gönlü 70 olan bir aday')}</ul><p class="a52p">Yeni eş, ötekilerin kıskançlığını 25 artırır. Her eşin aylık gideri 35 akçedir.</p>`;
 return h+'<h5 class="a52b5">Adaylar</h5>'+adayHTML();}

const KD=[['Mütevazı daire',0],['Süslü daire',600],['Hamamlı daire',1500],['Sultan dairesi',3000]];
function daireHTML(){const E=esler(),A=A9(),H=S.harem142||{lv:0,aga:false},n=E.length,ort=Math.round(E.reduce((a,x)=>a+(x.w?x.w.kisk:0),0)/n),ic=Math.round((A.ent&&A.ent.ic)||0),y=KD[H.lv+1],dis=mesgul();
 const b=(k,ik,ad,alt,kap)=>`<button class="a52b" data-a="krl" data-t="hr142" data-k="${k}" ${kap?'disabled':''}><i>${ik}</i><b>${ad}</b><em>${alt}</em></button>`;
 return baslik(`🏰 Harem · ${KD[H.lv][0]}`)+`<div class="a52d">${cubuk('Kıskançlık',ort,'r')}${cubuk('Entrika',ic,'r')}<p class="a52n">Aylık gider ${fm(n*35+H.lv*40+(H.aga?60:0))} akçe · entrika 85’i geçerse zehir tehlikesi</p></div>
 <div class="a52e">${E.map(x=>`<button data-a="krl" data-t="a52" data-k="es" data-id="${x.k.id}"><span class="a52y">${yuz(x.k)}</span><p><b>${esc(x.k.ad)}</b><small>${x.k.id===S.es?'ilk eş · ':''}${IS()[x.k.id]?'görevde':'evde'}</small></p><em>💗 ${x.k.gonul}</em><em class="r">🔥 ${x.w?x.w.kisk:0}</em></button>`).join('')}</div>
 <div class="a52g">${y?b('lv','🏛',y[0],fm(y[1])+' akçe · kıskançlık azalır',dis||S.para<y[1]):''}${H.aga?b('agaKov','🚪','Ağayı gönder','ayda 60 akçe kalır',dis):b('aga','🗝','Harem ağası','300 akçe · zehri önler',dis||S.para<300)}${b('senlik','🎉','Şenlik yap','250 akçe · gönül +8',dis||S.para<250)}</div>`;}

const EG=[['dovus','⚔','Silah'],['bilgi','📚','İlim'],['ticaret','🧳','Ticaret'],['siyaset','🏛','Saray']];
const AILE=[['lord','🏛','Lord ailesi',400,'ilişki +20'],['tuccar','🧳','Tüccar ailesi',200,'çeyiz 700+'],['yeralti','🗡','Mahalle ailesi',150,'çete +35']];
function cocukHTML(){const C=S.cocuklar||[];if(!C.length)return anaHTML();const c=C.find(x=>x.ad===UI.a52c)||C[0],y=yil(c.dogum),dis=mesgul(),K=krl(),v=K.varis===c.ad,b=c.egGun!=null?Math.max(0,60-(S.gun-c.egGun)):0,yr=H5().cYer(c),ev=yr.k==='ev',ue=EG.find(e=>e[0]===c.uzm);
 const q=esc(c.ad);let h=baslik('🧒 Çocuklar')+`<div class="a52s cc n${Math.min(6,C.length)}">${C.slice(0,12).map(x=>`<button class="${x===c?'on':''}" data-a="krl" data-t="a52" data-k="cc" data-id="${esc(x.ad)}"><span class="a52y">${cYuz(x)}</span><b>${esc(x.ad)}</b></button>`).join('')}</div>
 <div class="a52d"><p><b>${q}</b> <small>${y} yaşında${c.anne?' · annesi '+esc(c.anne):''}${c.torun?' · torunun':''} · ${esc(yr.m)}</small></p>${y>=6?cubuk('Bağlılık',Math.round(H5().bag(c)),'g'):''}<p class="a52n">${ue?`${ue[2]} eğitimi: ${c.puan||1}/3`:'Henüz eğitim almadı'}${c.yetenek?' · yetenekli':''}${v?` · veliaht, hoca ${K.edu}/5`:''}</p></div>`;
 h+=`<h5 class="a52b5">Eğitim · 150 akçe</h5><div class="a52g dort">${EG.map(([k,i,a])=>`<button class="a52b" data-a="as9" data-k="egit" data-ad="${q}" data-e="${k}" ${dis||y<3||b||S.para<150||(!ev&&yr.k!=='yara')?'disabled':''}><i>${i}</i><b>${a}</b><em>${y<3?'3 yaşında':!ev&&yr.k!=='yara'?'evde değil':b?b+' gün':'başlat'}</em></button>`).join('')}</div>`;
 h+=`<h5 class="a52b5">Geleceği</h5><div class="a52g">${v?`<button class="a52b" data-a="krl" data-t="edu" ${dis||K.edu>=5||S.para<150?'disabled':''}><i>🎓</i><b>Veliahda hoca</b><em>${K.edu>=5?'eğitimi tamam':'150 akçe · miras kaybı azalır'}</em></button>`:`<button class="a52b" data-a="krl" data-t="veliaht" data-i="${q}" ${dis?'disabled':''}><i>👑</i><b>Veliaht yap</b><em>ölünce yerine geçer (18+)</em></button>`}${dg('cvakit','🤗','Vakit geçir',!evde()||!ev&&yr.k!=='yara'?'evde değil':cBek(c)?cBek(c)+' gün sonra':'bağlılık +8',dis||(!ev&&yr.k!=='yara')||cBek(c))}${['ordu','sancak'].includes(yr.k)?dg('ccagir','🏠','Eve çağır',yr.k==='sancak'?'sancak boşalır':'ordudan ayrılır',dis):dg('gonder','🐎','Gönder',y<16?'16 yaşında':ev?'ordu, sancak, görev':yr.k==='yara'?'yarası var':'yolda',dis||y<16||!ev)}</div>`;
 h+=y>=RESIT&&ev?`<h5 class="a52b5">Evlendir</h5><div class="a52g">${AILE.map(([k,i,a,f,n])=>`<button class="a52b" data-a="krl" data-t="y85" data-k="evlen" data-g="${k}" data-ad="${q}" ${dis||S.para<f?'disabled':''}><i>${i}</i><b>${a}</b><em>${f} akçe · ${n}</em></button>`).join('')}</div>`:`<p class="a52p">${y>=RESIT?'Evlendirmek için önce eve dönmeli.':'18 yaşına gelince evlendirebilirsin.'}</p>`;
 return h;}

function gonderHTML(){const c=(S.cocuklar||[]).find(x=>x.ad===UI.a52c)||S.cocuklar[0],q=esc(c.ad),dis=mesgul(),h5=H5(),B=h5.bosSancak().slice(0,2),own=sahipOf(S.sehir)==='oyuncu';
 return baslik(`🐎 ${q} · gönder`)+`<div class="a52l"><button class="a52b" data-a="cocukYoldas" data-ad="${q}" ${dis||S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0)?'disabled':''}><i>⚔</i><b>Yanına al</b><em>${S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0)?`Yoldaş yerlerin dolu (${S.yoldas.length})`:'Orduda yoldaşın olur'}</em></button>${B.length?B.map(b=>dg('cgit','🏰',`${esc(CITIES[b].ad)} sancağı`,'Şehri yönetir, sana mektup yazar',dis,`data-id="${q}" data-n="sancak" data-y="${b}"`)).join(''):dg('cgit','🏰','Sancağa çıkar',Object.keys(S.mulk||{}).length?'Bütün şehirlerinin valisi var':'Önce bir şehrin olmalı',1)}${Object.keys(h5.GOR).map(t=>{const G=h5.GOR[t],ok=h5.hazir(c,t);return dg('cgit',G[0],t==='lord'?`${esc(CITIES[S.sehir].ad)} lorduna yolla`:G[1],t==='lord'&&own?'Bu şehir zaten senin':`${G[2]} gün · ${ok?'hazır: '+G[4]:'eğitimi az: '+G[5]}`,dis||(t==='lord'&&own),`data-id="${q}" data-n="${t}"`);}).join('')}</div>`;}

function bilgiHTML(){return baslik('📖 Evlilik ne işe yarar?')+`<dl class="a52i"><dt>Eşin ailesi</dt><dd>🏛 Lord: ${KATKI.lord}. 🧳 Tüccar: ${KATKI.tuccar}. 🏚 Hancı: ${KATKI.han}. 💰 Dul: ${KATKI.dul}.</dd><dt>Gönül</dt><dd>70 üstünde ilk eşin ayda 80 akçe katar. Gönül, görevlerin başarı şansını da belirler. 20 gün konuşmazsan soğur.</dd><dt>Görev ve ordu</dt><dd>Eşine 20 günlük iş verir ya da orduya alırsın. Lord kızı gücü, tüccar kızı erzağı, hancı kızı morali artırır; dul hekimlik yapar.</dd><dt>Çocuklar</dt><dd>Boş oda ister, evde birlikte kalınca olur. 16’sında orduya, sancağa ya da göreve yollarsın; 18’inde evlendirirsin.</dd><dt>Birden çok eş</dt><dd>En çok ${EN_COK} eş. Daha çok görev ve akrabalık demektir; karşılığı kıskançlık, entrika ve aylık giderdir.</dd></dl>`;}

const _an=ansikHTML;ansikHTML=function(){if(!S||UI.sekme!=='harem')return _an.apply(this,arguments);
 try{esit();ust='❖ Ailen';const s=UI.haremSek,evli=kadar()>0;
  if(s==='mektup'||s==='ev')return _an.apply(this,arguments);
  const ic=s==='cocuk'&&(S.cocuklar||[]).length?cocukHTML():s==='gonder'&&(S.cocuklar||[]).length?gonderHTML():s==='bilgi'?bilgiHTML():!evli||s==='yeni'?yeniHTML():s==='is'?isHTML():s==='daire'&&kadar()>1?daireHTML():anaHTML();
  const ek=!evli&&!s?`<div class="a52f">${(S.cocuklar||[]).length?dg('cocuk','🧒','Çocuklar',S.cocuklar.length+' çocuk'):''}${dg('bilgi','📖','Ne işe yarar?','evliliğin katkısı')}</div>`:'';
  return `<div class="win a52w"><h3>${ust}</h3><div class="a52">${ic}${ek}${s?'':kardesHTML().replace('class="note"','class="a52p"')}</div></div>`;
 }catch(e){if(window.console)console.error('a52',e);return _an.apply(this,arguments);}};

/* ---------- tıklama ---------- */
{const f=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='evg160'&&UI.sekme==='harem'&&UI.haremSek){UI.haremSek=UI.haremSek==='gonder'?'cocuk':null;render();try{window.scrollTo(0,0);}catch(e){}return true;}/* alt sayfadan geri: önce aileye */
 if(a!=='krl'||!d||d.t!=='a52')return f.apply(this,arguments);
 const k=d.k,t=this,sec=()=>{const L=esler();return (L.find(x=>x.k.id===UI.a52es)||L[0]||{k:{}}).k.id;};
 if(k==='es'){UI.a52es=d.id;UI.haremSek=null;}
 else if(k==='cc')UI.a52c=d.id;
 else if(['cocuk','daire','bilgi','yeni','is','gonder'].includes(k))UI.haremSek=k;
 else if(['orduya','eveyolla','cgit','ccagir'].includes(k)){if(mesgul())return true;const h=H5(),m=k==='orduya'?h.esAl(d.id):k==='eveyolla'?h.esYolla(sec()):k==='cgit'?h.gonder(d.id,d.n,d.y):h.cagir(UI.a52c||S.cocuklar[0].ad);if(m)toast(m);UI.haremSek=k==='cgit'||k==='ccagir'?'cocuk':null;kaydet();}
 else if(k==='cvakit'){const c=(S.cocuklar||[]).find(x=>x.ad===UI.a52c)||S.cocuklar[0];if(mesgul()||!evde()||cBek(c))return true;c.vk52=S.gun;if(S.es){UI.a52don=true;f.call(t,'krl',{dataset:{a:'krl',t:'zs158',k:'esc'}});}else toast(`🤗 ${c.ad} ile güzel bir gün geçirdin.`);c.bag=cl(H5().bag(c)+8,0,100);if(S.konusma)S.konusma.chg.push([`🧒 ${c.ad} bağlılık +8`,true]);kaydet();}
 else if(k==='isver'){const w=kisi(d.id);if(!w||mesgul()||IS()[w.id]||!GV[d.n]||!esler().some(x=>x.k.id===w.id))return true;IS()[w.id]={t:d.n,bit:S.gun+SURE};UI.haremSek=null;toast(`📋 ${w.ad}: ${GV[d.n][1]} · ${SURE} gün`);kaydet();}
 else{const id=sec();if(!id||!evde()||mesgul())return true;
  const dt=k==='vakit'||k==='gece'?'es161':'zs158';
  UI.a52don=true;yerine(id,()=>f.call(t,'krl',{dataset:{a:'krl',t:dt,k}}));
  if(S.aktif&&(S.aktif.tur==='esvakit'||S.aktif.tur==='esgece')&&id!==S.es)S.aktif.es52=id;kaydet();}
 render();try{window.scrollTo(0,0);}catch(e){}return true;};}

/* ---------- stil: renkler krallığın temasından gelir ---------- */
if(typeof document!=='undefined'&&document.createElement&&document.head&&document.head.appendChild){const st=document.createElement('style');st.textContent=`
.a52{display:flex;flex-direction:column;gap:10px;padding:10px 12px 16px;color:var(--k-y);font-size:14px;line-height:1.35}
.a52 p,.a52 ul,.a52 dl,.a52 dd,.a52 h5{margin:0;padding:0}.a52 ul{list-style:none}
.a52 button{font:inherit;color:inherit;margin:0;cursor:pointer}
.a52 small{font-size:12px;color:var(--k-s);font-weight:400}
.a52y{display:block;overflow:hidden;border-radius:10px;background:var(--k-p2)}.a52y svg{display:block;width:100%;height:100%}
.a52s{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.a52s.cc.n5,.a52s.cc.n6{grid-template-columns:repeat(6,1fr);gap:5px}
.a52s button{padding:0;border:0;background:none;box-shadow:none;min-width:0;text-align:center}
.a52s .a52y{aspect-ratio:6/7;border:2px solid transparent;opacity:.72}
.a52s .on .a52y{border-color:var(--k-m);opacity:1}
.a52s b{display:block;margin-top:3px;font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.a52s .on b{color:var(--k-m)}
.a52s .bos .a52y{display:grid;place-items:center;border:1.5px dashed var(--k-mk);background:none;font-size:26px;color:var(--k-m)}
.a52d{display:flex;flex-direction:column;gap:5px}.a52d p>b{font-size:17px}
.a52 .a52n,.a52 .a52p{font-size:13px;color:var(--k-s)}.a52 .a52p b{color:var(--k-y)}
.a52c{display:grid;grid-template-columns:78px 1fr 28px;align-items:center;gap:8px;font-size:13px}
.a52c u{height:8px;border-radius:4px;background:#0007;overflow:hidden;text-decoration:none}.a52c u i{display:block;height:100%;border-radius:4px;background:#e07aa0}
.a52c.r u i{background:#d2603f}.a52c b{text-align:right;font-variant-numeric:tabular-nums}
.a52k{display:grid;gap:4px}.a52k li{display:flex;gap:8px;align-items:center;font-size:14px}.a52k li i{font-style:normal;width:20px;text-align:center}.a52k .yok{color:var(--k-s)}.a52k .yok i{opacity:.5}
.a52g,.a52f{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.a52f{grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-flow:column;grid-auto-columns:1fr;grid-template-columns:none}
.a52g.dort{grid-template-columns:repeat(4,1fr)}.a52g.iki{grid-template-columns:1fr 1fr}
.a52 .a52b{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-width:0;min-height:66px;padding:6px 4px;border:1px solid var(--k-mk);border-radius:var(--k-r);background:linear-gradient(var(--k-b1),var(--k-b2));text-align:center;box-shadow:none}
.a52b i{font-style:normal;font-size:19px;line-height:1.15}.a52b b{font-size:13.5px;font-weight:600;line-height:1.2}.a52b em{font-style:normal;font-size:12px;line-height:1.2;color:var(--k-s)}
.a52 .a52b:disabled{opacity:1;background:none;border-style:dashed;filter:none}.a52b:disabled i,.a52b:disabled b{opacity:.5}
.a52 .a52f .a52b{min-height:56px;background:none}
.a52l{display:grid;gap:8px}.a52 .a52l .a52b{display:grid;grid-template-columns:38px 1fr;grid-template-rows:auto auto;text-align:left;padding:10px 12px;column-gap:8px;justify-items:start}.a52l .a52b i{grid-row:1/3;font-size:24px;justify-self:center}.a52l .a52b b{font-size:15px}.a52l .a52b em{font-size:13px;line-height:1.35}
.a52 .a52b5{font-size:14px;color:var(--k-m);font-weight:600;margin-top:2px}
.a52t{display:grid;gap:7px}.a52t li{display:flex;gap:9px;font-size:14.5px;color:var(--k-s)}.a52t li i{font-style:normal;width:16px;color:#e58a6c}.a52t .ok{color:var(--k-y)}.a52t .ok i{color:#8fd08a}
.a52ad,.a52e{display:grid;gap:7px}.a52ad>div,.a52 .a52e button{display:flex;align-items:center;gap:10px;width:100%;padding:0;border:0;background:none;text-align:left;box-shadow:none}
.a52ad .a52y,.a52e .a52y{width:46px;height:54px;flex:none}.a52ad p,.a52e p{flex:1;min-width:0}.a52ad small,.a52e small{display:block}
.a52ad em,.a52e em{font-style:normal;font-size:13px;color:var(--k-s);font-variant-numeric:tabular-nums}.a52ad em.ok{color:#8fd08a}
.a52i dt{font-size:14px;font-weight:600;color:var(--k-m);margin-top:8px}.a52i dt:first-child{margin-top:0}.a52i dd{font-size:14px}
@media(max-height:760px){.a52{gap:7px;padding:7px 12px 12px}.a52s:not(.cc) .a52y{aspect-ratio:1}.a52 .a52b{min-height:60px}.a52 .a52f .a52b{min-height:50px}}
`;document.head.appendChild(st);}
})();
