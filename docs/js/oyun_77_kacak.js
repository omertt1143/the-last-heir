/* GİZLİ İŞLER KAPISI: KAÇAK MAL, ATÖLYE, KARA BORSA (window.__kc77; durum S.kc77)
   Arka sokak › Gizli işler kapısının bütün içeriği burada kurulur (UI.kc77: '' giriş, mal, atolye, kbors). Para, mal, ürün ve aranma kuralı oyun_08 islem()'dedir;
   satış ve alış oraya krlTik ile gider ki sokak korkusu, okul ve devriye etkileri (oyun_11, oyun_12) çalışsın.
   • Zar yok: her alışveriş "sokağın gözü"nü (goz) doldurur, günde 30 söner. Dolunca devriye gelir ve kaçış küçük oyunu (kc_dev) açılır; sonucu d.yk ile gider.
   • Kaçakçının siparişi: 10 günde bir yeni iş; malı sen bulursun, söylenen şehirde teslim edersin (S.kc77.sp).
   • Atölye: ürünü çırak yapar (orta mal) ya da oyuncu yapar (kc_kiv ocak, kc_vur tezgâh). Kalite y.kal[ürün] fiyatı çarpar.
   • Kara borsa: 5 günde bir değişen üç alıcı, gizli bir üst sınırı olan pazarlık (AL). Artan mal toptancıya ucuza gider.
   Yeni alıcı KIM'e, yeni ürünün resmi ES'e ve sözü ISTE'ye yazılır. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!document.head||window.__kc77||!window.__y85||!window.__mk61||typeof panelIcerik!=='function')return;
const Y8=window.__y85,KC=Y8.KACAK,RC=Y8.RECETE,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R0=Math.round,gun=()=>S.gun||0,bec=k=>(S.beceri&&S.beceri[k])||0;
const ST=()=>{const s=S.kc77=S.kc77||{};s.t=s.t||1+Math.floor(Math.random()*1e6);s.goz=s.goz||{};s.sp=s.sp||[];s.al=s.al||{};s.gr=s.gr||{};return s;};
const kul=()=>{const k=(CITY_EK[S.sehir]&&CITY_EK[S.sehir].kul)||'osm';return /^(osm|ven|alm|mos|kir|saf|ita|fra|leh)$/.test(k)?k:'osm';},dogu=()=>/^(osm|saf|kir)$/.test(kul());
const sec=(L,t)=>L[hsh(t+ST().t)%L.length];

/* ================= EŞYA RESİMLERİ: [dosya, x, y, en, boy, dosya eni, boyu, süzgeç] ================= */
const M=(n,h,f)=>['kart/usta/mal'+n+'.webp',h%4*168,(h>>2)*168,168,168,672,672,f];
const svg=t=>'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="168" height="168" viewBox="0 0 168 168">'+t+'</svg>');
const KITAP=svg('<defs><linearGradient id="a" x2="1" y2="1"><stop stop-color="#8d2a26"/><stop offset="1" stop-color="#431010"/></linearGradient></defs><ellipse cx="86" cy="140" rx="58" ry="10" opacity=".4"/><path d="M34 44 112 26l24 92-78 20z" fill="#d9c49a" stroke="#2a1408" stroke-width="3"/><path d="M58 138l78-20 3 8-78 20q-12 0-14-10z" fill="#efe0b9" stroke="#2a1408" stroke-width="3"/><path d="M30 42 108 22l24 90-78 20q-9 3-12-4z" fill="url(#a)" stroke="#2a0a08" stroke-width="3"/><path d="M44 48 101 33l18 70-57 15z" fill="none" stroke="#d8a94e" stroke-width="3"/><path d="m81 58 12 15-6 19-19 4-11-15 7-18z" fill="#d8a94e" stroke="#6d4412" stroke-width="2"/><path d="m120 66 14-3 3 12-14 4z" fill="#c99a42" stroke="#3a220a" stroke-width="2"/>');
const FISEK=svg('<defs><linearGradient id="a" x2="1"><stop stop-color="#a87c46"/><stop offset=".45" stop-color="#ecd3a0"/><stop offset="1" stop-color="#7a5327"/></linearGradient></defs><ellipse cx="84" cy="142" rx="60" ry="10" opacity=".4"/>'+[[36,8],[58,-2],[80,3],[102,-4]].map(([x,a])=>'<g transform="rotate('+a+' '+x+' 90)"><path d="M'+x+' 46h24v88q-12 8-24 0z" fill="url(#a)" stroke="#2c1a0a" stroke-width="3"/><path d="M'+x+' 46q4-14 12-20 8 6 12 20z" fill="#d9bb84" stroke="#2c1a0a" stroke-width="3"/><path d="M'+(x+12)+' 28q2-10 9-13" stroke="#3a2a1a" stroke-width="3" fill="none"/></g>').join('')+'<path d="M30 84q54 16 104 0v14q-52 16-104 0z" fill="#8e2424" stroke="#2c0c0a" stroke-width="3"/>');
const ES={barut:['kart/cep/kv_esya.webp',530,0,240,225,1024,422],mucevher:['kart/cep/yz_yuzuk.webp',0,0,220,220,220,220],afyon:M(2,12),sarap:M(1,6),kitap:[KITAP,0,0,168,168,168,168],sahte:['kart/cep/yz_altin.webp',0,-21,120,120,120,78],gumus:M(1,8),kumas:M(1,0),
 fisek:[FISEK,0,0,168,168,168,168],raki:M(2,5,'grayscale(.85) brightness(1.25)'),surup:M(3,9),risale:M(2,0),sikke:['kart/cep/yk_kese.webp',-42,0,333,333,248,333],kulce:M(1,12,'grayscale(1) brightness(1.35)'),taki:M(3,11),kaftan:M(2,1)};
/* tek resimli eşya kutuya sığar, atlas hücresi kesilir */
function es(k,c){const e=ES[k];if(!e)return '';const t=e[5]<=e[3]||e[6]<=e[4]&&e[5]<400;return `<i class="kce ${c||''}" style="background-image:url('${e[0]}');${t?'background-size:contain;background-position:50% 50%':`background-size:${(e[5]/e[3]*100).toFixed(1)}% ${(e[6]/e[4]*100).toFixed(1)}%;background-position:${(e[1]/(e[5]-e[3])*100).toFixed(2)}% ${(e[2]/Math.max(1,e[6]-e[4])*100).toFixed(2)}%`}${e[7]?';filter:'+e[7]:''}"></i>`;}
const IM={};const im=y=>{if(!IM[y]){IM[y]=new Image();IM[y].src=y;}return IM[y];},hz=i=>i.complete&&i.naturalWidth>0;
function esCiz(g,k,x,y,b){const e=ES[k],i=e&&im(e[0]);if(!i||!hz(i))return;g.save();if(e[7]&&'filter' in g)g.filter=e[7];const X=Math.max(0,e[1]),Y=Math.max(0,e[2]),w=Math.min(e[3],e[5]-X),h=Math.min(e[4],e[6]-Y),s=b/Math.max(w,h);if(/usta/.test(e[0])){g.beginPath();g.arc(x,y,b/2,0,7);g.clip();}g.drawImage(i,X,Y,w,h,x-w*s/2,y-h*s/2,w*s,h*s);g.restore();}
const kisi=(f,p,c)=>`<i class="kcf ${c||''}" style="background-image:url(kart/cep/${f}.webp);background-position:${p*50}% 0"></i>`;

/* ================= SOKAĞIN GÖZÜ ================= */
const goz=()=>{const g=ST().goz[S.sehir];return g?Math.max(0,g.v-30*(gun()-g.g)):0;},gozYaz=v=>{ST().goz[S.sehir]={g:gun(),v:cl(v,0,100)};};
const gozEk=n=>{const y=Y8.YR();return n*(5+y.heat/18)*(y.lider[S.sehir]?.35:1);};
const gozBar=ek=>{const v=goz(),s=Math.min(100,v+ek),d=v+ek>100;return `<div class="kcg${d?' d':''}"><span>👁 Sokağın gözü</span><b><u style="width:${s}%"></u><i style="width:${v}%"></i></b><em>${d?'Devriye gelir!':v>=70?'Çok dikkat çektin':v>=35?'Bakıyorlar':'Sakin'}</em></div>`;};
/* işi yap: göz dolarsa önce devriyeden kaç */
function yap77(d,n,son){const ek=gozEk(n),v=goz();const git=yk=>{gozYaz(yk==null?v+ek:yk?25:65);S.son=null;try{krlTik('krl',{dataset:Object.assign({t:'y85',yk:yk?'1':'0'},d)});}catch(e){if(window.console)console.error('kc77',e);}
   const m=S.son&&S.son.metin;UI.kc77m=m?String(m).replace(/^🚨\s*/,'').split('. ')[0].replace(/\.$/,'')+'.':null;if(!yk)S.son=null;if(son)son(!yk);kaydet();render();};
 if(v+ek<=100)return git(null);
 if(window.__mk61.acik())return;window.__mk61.OYUN.kc_dev.arka='kart/yer/sokak_'+kul()+'.jpg';window.__mk61.ac('kc_dev',{ad:'gece devriyesi'},z=>git(z?0:1));}

/* göz dolacaksa ilk dokunuş yalnız uyarır, ikincisi devriyeyi göze alır */
function uyar(n){if(goz()+gozEk(n)<=100){UI.kc77w=null;return true;}const k=S.sehir+gun();if(UI.kc77w===k){UI.kc77w=null;return true;}UI.kc77w=k;UI.kc77m=n>1?'Bu kadarı devriyeyi çeker! Azar azar yap, ya da bir daha dokun ve kaçmaya hazır ol.':'Devriye köşede! Bir daha dokunursan kaçman gerekir.';try{toast(UI.kc77m);}catch(e){}render();return false;}
/* siparişi veren şehirde o mal yoktur (Ömer, 25 Aralık): teslim edilene ya da süresi geçene kadar orada satılmaz */
const yokMal=(c,g)=>ST().sp.some(x=>x.h===c&&x.g===g),YOKSOZ=g=>`Burada ${KC[g].ad.toLocaleLowerCase('tr')} kalmadı. Başka şehirden getir.`;
if(window.__dk){window.__dk.IS.kacak=(o,n)=>{const g=o.v,K=KC[g],y=Y8.YR(),st=UI.kc77s==='sat';if(!K||UI.kc77!=='mal'||window.__mk61.acik())return false;const ayni=UI.kc77g===g;UI.kc77g=g;const m=mes()?0:st?(K.soygun||K.calinti?0:Math.min(n,y.kacak[g]||0)):K.soygun||yokMal(S.sehir,g)?0:Math.min(n,Y8.kacakCap()-Y8.kacakSay(),Math.floor(S.para/Y8.kfiyat(S.sehir,g)));if(m<1){if(!st&&yokMal(S.sehir,g))UI.kc77m=YOKSOZ(g);else if(!ayni)UI.kc77m=null;render();return false;}if(!uyar(m))return false;yap77({k:st?'ksat':'kal',g,n:String(m)},m);return !window.__mk61.acik();};
 window.__dk.IS.toptan=(o,n)=>{const r=UI.kc77u,m=Math.min(n,Y8.YR().urun[r]||0);if(mes()||m<1||window.__mk61.acik()||!uyar(m))return false;yap77({k:'kbSat',g:r,n:String(m),c:'.8'},m);return !window.__mk61.acik();};}

/* ================= SİPARİŞ ================= */
const SIPG=['barut','afyon','sarap','kitap','sahte'];
function siparis(){const s=ST(),c=S.sehir,p=Math.floor(gun()/10),id=c+p;if(s.gr[c]===p||s.sp.some(x=>x.id===id))return null;const h=hsh('sip'+id+s.t),g=SIPG[h%5],n=3+(h>>>4)%4;
 const L=Object.keys(CITIES).filter(x=>x!==c&&CITY_EK[x]).map(x=>[x,uzak(x)]).filter(x=>x[1]>=2).sort((a,b)=>a[1]-b[1]).slice(0,7);if(!L.length)return null;const t=L[(h>>>8)%L.length];return {id,g,n,h:t[0],yol:t[1],para:R0(KC[g].b*n*(1.75+t[1]*.05)/5)*5,sure:t[1]*2+7,c};}
const uzak=x=>{try{return gunNokta(CITIES[S.sehir],CITIES[x]);}catch(e){return 9;}};
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.kc77&&S.kc77.sp&&S.kc77.sp.length)S.kc77.sp=S.kc77.sp.filter(x=>{if(gun()<=x.son)return true;const y=Y8.YR();y.saygi=Math.max(0,y.saygi-3);const m=`📦 ${CITIES[x.h].ad} siparişi vaktinde gitmedi. Kaçakçılar sözünü tutmadığını konuşuyor (saygı −3).`;gunlukYaz(m);toast(m);return false;});}catch(e){if(window.console)console.error('kc77 gun',e);}return r;};

/* ================= ALICILAR ================= */
/* resim: [adı, istediği ürünler] */
const KIM={d:{bezirgan:['Bezirgân',['kaftan','taki','kulce']],efendi:['Efendi',['surup','risale']],katip:['Kâtip',['risale']],sarayli:['Saraylı hatun',['taki','kaftan']],muderris:['Müderris',['risale']],sarhos:['Meyhaneci',['raki']],hamal:['Liman ağası',['fisek','raki']],tuccar:['Tüccar',['kulce','sikke']],kocakari:['Otacı kadın',['surup']],hanim:['Konak hanımı',['taki','kaftan']]},
 b:{floransali:['Simsar',['kulce','sikke','taki']],yabanci:['Paralı asker',['fisek','raki']],cingene:['Çalgıcı kadın',['taki','kaftan']],koylu:['Otacı kadın',['surup']],katip:['Kâtip',['risale']],sarhos:['Meyhaneci',['raki']],tuccar:['Kuyumcu',['kulce','taki','sikke']],kocakari:['Falcı kadın',['surup','risale']],hamal:['Gemici',['raki','fisek']]}};
const ISTE={fisek:'Bir düğün var, gök gürlesin istiyorum. Kimin düğünü diye sorma.',raki:'Müşterilerim susuz kaldı. Mühürsüz olsun, vergisi de olmasın.',surup:'Üç gecedir uyuyamayan bir hastam var. Fiyatını söyle.',risale:'O yazıyı okumam gerek. Yakmadan önce.',sikke:'Ödenecek bir borcum var. Alacaklının gözü iyi görmez.',kulce:'Damgası silinmiş gümüş arıyorum. Nereden geldiği beni ilgilendirmez.',taki:'Güzel bir parça olsun. Eski sahibini tanımak istemem.',kaftan:'Bir davete gideceğim. Herkes dönüp baksın yeter.'};
function alicilar(){const s=ST(),c=S.sehir,p=Math.floor(gun()/5);let A=s.al[c];if(A&&A.p===p)return A.L;for(const x in s.al)if(s.al[x].p<p)delete s.al[x];
 const T=KIM[dogu()?'d':'b'],ad=Object.keys(T).sort((a,b)=>hsh(a+c+p+s.t)-hsh(b+c+p+s.t)),y=Y8.YR(),L=[],al={};
 /* elinde olan ürüne bir alıcı mutlaka çıkar */
 const el=Object.keys(RC).filter(r=>y.urun[r]>0).sort((a,b)=>y.urun[b]-y.urun[a])[0],ilk=el&&ad.find(a=>T[a][1].includes(el));
 [ilk].concat(ad).forEach(a=>{if(!a||L.length>2||L.some(x=>x.f===a))return;const h=hsh('al'+a+c+p+s.t),r=a===ilk?el:T[a][1].filter(q=>!al[q])[h%Math.max(1,T[a][1].filter(q=>!al[q]).length)];if(!r)return;al[r]=1;
  L.push({f:a,r,n:2+(h>>>5)%4,lk:1.08+((h>>>9)%38)/100,tk:.8,sb:3+(bec('hitabet')>=150?1:0)+(bec('hitabet')>=400?1:0),soz:null,git:0});});
 A=s.al[c]={p,L};return L;}
const adi=a=>(KIM[dogu()?'d':'b'][a.f]||KIM.d[a.f]||KIM.b[a.f]||['Alıcı'])[0];
/* temel fiyat pazarlık sürerken oynamasın diye alıcıda saklanır */
const temel=a=>{const f=Y8.kbfiyat(S.sehir,a.r);if(!a.f0)a.f0=f;return a.f0;};
function soyle(a,f){const y=Y8.YR(),n=Math.min(a.n,y.urun[a.r]||0);if(!n||a.git)return;const sn=temel(a)*a.lk;
 if(f<=sn){try{kazan('hitabet',3);}catch(e){}return yap77({k:'kbSat',g:a.r,n:String(n),f:String(f)},n,ok=>{a.git=ok?1:2;a.soz=ok?(f>=sn*.94?'Sıkı pazarlık ettin. Helal olsun, al paranı.':'Anlaştık. Beni burada görmedin.'):'Devriyeyi görünce karanlığa karıştı.';UI.kc77f=null;});}
 a.sb--;const o=f/sn;a.tk+=(a.lk-a.tk)*.4;if(a.sb<=0){a.git=2;a.soz='Yeter. Bu sokakta tek satıcı sen değilsin.';}else a.soz=o>1.35?'Deli misin? Bu paraya gemi alırım.':o>1.16?'Çok uzaksın. Bir daha düşün.':o>1.06?'Yaklaşıyorsun ama bu hâlâ fazla.':'Bir tık daha in, tokalaşalım.';kaydet();render();}

/* ================= EKRANLAR ================= */
const kal=q=>q>=1.25?'Usta işi':q>=1.07?'Temiz iş':q>=.96?'Orta mal':'Kusurlu';
const sahne=(img,poz,ic)=>`<div class="kcs" style="background-image:linear-gradient(180deg,rgba(4,6,12,.12) 45%,rgba(4,6,12,.72)),url(${img});background-position:${poz}">${ic}</div>`;
const balon=(kim,t)=>`<div class="kcl"><p><b>${kim}:</b> ${t}</p></div>`;
const cip=(...L)=>`<div class="kcc"><button class="kcb" data-kc77="git" data-v="">‹ Gizli işler</button>${L.filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</div>`;
const aran=()=>{const h=R0(Y8.YR().heat);return `<span style="color:${h>=70?'#ff8a76':h>=40?'#ffc861':'#9be39a'}">Aranma ${h}</span>`;};
const mes=()=>!!S.aktif;

function giris(){const y=Y8.YR(),A=y.atolye[S.sehir],yuk=Y8.kacakSay(),L=alicilar().filter(a=>!a.git),sp=ST().sp.length,uc=Object.keys(KC).filter(g=>!KC[g].soygun).sort((a,b)=>Y8.kfiyat(S.sehir,a)/KC[a].b-Y8.kfiyat(S.sehir,b)/KC[b].b)[0],h=R0(y.heat),bek=L.find(a=>y.urun[a.r]>0);
 const kart=(v,img,p,ad,alt,ek,et)=>`<button class="kck" data-kc77="git" data-v="${v}" style="background-image:linear-gradient(90deg,rgba(6,9,18,.93) 32%,rgba(6,9,18,.2)),url(${img});background-position:${p}"><span><b>${ad}</b><small>${alt}</small></span>${ek}${et?`<em>${et}</em>`:''}</button>`;
 return `<div class="kc77 gr"><button class="ak201g" data-ak201="">‹ Arka sokak <span>${Y8.rutbe()} · saygı ${y.saygi}</span></button>
 <div class="kca"><span>Aranma</span><b><i style="width:${h}%;background:${h>=70?'#d8483a':h>=40?'#e8a838':'#5fae6a'}"></i></b><em>${h>=70?'Baskın yakın, bekle':h>=40?'Subaşı seni soruyor':'Peşinde kimse yok'}</em></div>
 <button class="kck bu" data-gi="hub" style="background-image:linear-gradient(90deg,rgba(6,9,18,.93) 32%,rgba(6,9,18,.15)),url(kart/cep/el_kes.jpg);background-position:50% 40%"><span><b>İşler</b><small>kese, konak, kayık, belge, baskın, saray</small></span></button>
 ${kart('mal','kart/'+__fon68.ces('arka/mahzen.jpg'),'50% 52%','Kaçak mal',`Bugün ucuz: ${KC[uc].ad}<br>Yükün ${yuk}/${Y8.kacakCap()}`,es(uc),sp?sp+' sipariş':siparis()?'Yeni iş':'')}
 ${kart('atolye','kart/cep/oda_tezgah.jpg','50% 70%','Atölye',!A?'Bu şehirde tezgâhın yok<br>Ham malı işle, değerini katla':A.is?`${RC[A.is.r].ad} işleniyor<br>${Math.max(0,A.is.bit-gun())||'Bugün'}${A.is.bit>gun()?' gün kaldı':' hazır'}`:'Tezgâh boş bekliyor<br>Yeni bir parti başlat',es(A&&A.is?A.is.r:'kulce'),A&&!A.is?'Boş':'')}
 ${kart('kbors','kart/cep/kacis.jpg','50% 70%','Kara borsa',L.length?`${L.length} alıcı bekliyor<br>Aranan: ${RC[(bek||L[0]).r].ad}`:'Bugün kimse kalmadı<br>Toptancı her zaman burada',es((bek||L[0]||{r:'taki'}).r),bek?'Sende var':'')}</div>`;}

function malHTML(){const c=S.sehir,y=Y8.YR(),cap=Y8.kacakCap(),say=Y8.kacakSay();let g=KC[UI.kc77g]?UI.kc77g:'barut';UI.kc77g=g;const K=KC[g],f=Y8.kfiyat(c,g),sf=R0(f*.9*(y.lider[c]?1.1:1)),va=y.kacak[g]||0,ham=!!(K.soygun||K.calinti);
 const kit=yokMal(c,g),enA=K.soygun||kit?0:Math.min(cap-say,Math.floor(S.para/f)),st=UI.kc77s==='sat',an=Math.max(0,enA),sn=ham?0:va,o=siparis(),tes=ST().sp.find(x=>x.h===c);
 const SOZ=['Yavaş konuş. Duvarın arkasında kulak var.','Gözüne güven, bana değil. Mal sağlam.','Bu gece iki sandık geldi, sabaha kalmaz.','Bir şehirde ucuzsa öbüründe altındır. İşin sırrı bu.','Para göster, örtüyü kaldırayım.'];
 const iyi=K.soygun?[]:Object.keys(CITIES).filter(x=>x!==c&&CITY_EK[x]).map(x=>[x,R0(Y8.kfiyat(x,g)*.9),uzak(x)]).filter(x=>x[2]<=10).sort((a,b)=>b[1]-a[1]).slice(0,2);
 const not=ham?`Ham satılmaz, ${K.soygun?'soygundan gelir, ':''}atölyede ${Object.keys(RC).filter(r=>RC[r].gir[g]).map(r=>RC[r].ad.toLocaleLowerCase('tr')).join(' ya da ')} olur`:iyi.length?'Pahalı yer: '+iyi.map(x=>`${CITIES[x[0]].ad} <b>${x[1]}</b> (${x[2]} gün)`).join(', '):'';
 let is='';if(tes){const v=y.kacak[tes.g]||0;is=`<div class="kcp on">${es(tes.g)}<div><b>Teslimat burada</b><small>${tes.n}× ${KC[tes.g].ad} · sende ${v} · ${tes.para} akçe</small></div><button data-kc77="teslim" data-v="${tes.id}" ${v>=tes.n&&!mes()?'':'disabled'}>Teslim et</button></div>`;}
 else if(o&&ST().sp.length<3)is=`<div class="kcp">${es(o.g)}<div><b>${CITIES[o.h].ad} ${o.n}× ${KC[o.g].ad} istiyor</b><small>${o.para} akçe · yol ${o.yol} gün · ${o.sure} gün süre</small></div><button data-kc77="al" ${mes()?'disabled':''}>İşi al</button></div>`;
 else{const x=ST().sp[0];is=x?`<div class="kcp">${es(x.g)}<div><b>${CITIES[x.h].ad} siparişi${ST().sp.length>1?` (+${ST().sp.length-1})`:''}</b><small>${x.n}× ${KC[x.g].ad} · sende ${y.kacak[x.g]||0} · ${Math.max(0,x.son-gun())} gün kaldı</small></div><strong>${x.para}</strong></div>`:`<div class="kcp"><div><b>Yeni sipariş yok</b><small>${10-gun()%10} gün sonra yine sor</small></div></div>`;}
 return `<div class="kc77">${sahne('kart/'+__fon68.ces('arka/mahzen.jpg'),'50% 55%',kisi(dogu()?'bezirgan':'yabanci',va?2:0)+balon('Kaçakçı',UI.kc77m||sec(SOZ,'kc'+c+gun()))+cip(`Yük ${say}/${cap}`,aran()))}${is}
 <div class="kcr">${Object.keys(KC).map(k=>{const q=Y8.kfiyat(c,k),r=q/KC[k].b,v=y.kacak[k]||0,sy=KC[k].soygun,kt=!st&&yokMal(c,k);return `<button class="${k===g?'on':''}${(sy||kt)&&!v?' yok':''}" data-dk="kacak" data-v="${k}">${es(k)}<b>${KC[k].ad.replace(/^(Kaçak|Çalıntı|Yasak|Kırpık) | macunu$| takım$/g,'').replace(/^./,x=>x.toLocaleUpperCase('tr'))}</b><small class="${sy||kt?'':r<.85?'y':r>1.2?'k':''}">${sy?'ganimet':kt?'kalmadı':(r<.85?'▼ ':r>1.2?'▲ ':'')+(st?R0(q*.9*(y.lider[c]?1.1:1)):q)}</small>${v?`<em>${v}</em>`:''}</button>`;}).join('')}</div>
 <div class="kcd"><div class="kcnot"><b>${KC[g].ad}.</b> ${not}</div><div class="kc2"><div class="p5t"><button data-kc77="kip" data-v="al" class="${st?'':'on'}">Al</button><button data-kc77="kip" data-v="sat" class="${st?'on':''}">Sat</button></div>${st?ham?`<button data-kc77="git" data-v="atolye">Atölyede işle<small>ham satılmaz</small></button>`:`<button data-kc77="ksat" ${sn>0&&!mes()?'':'disabled'}>Hepsini sat<small>${sn?sn+' adet, '+fmt(sn*sf)+' akçe'+(y.maliyet&&y.maliyet[g]?` (${isaret(R0(sn*(sf-y.maliyet[g])))})`:''):'sende yok'}</small></button>`:`<button class="al" data-kc77="kal" ${an>0&&!mes()?'':'disabled'}>Hepsini al<small>${an?an+' adet, '+fmt(an*f)+' akçe':K.soygun?'soygundan gelir':kit?'burada kalmadı':say>=cap?'yükün dolu':'akçen yetmez'}</small></button>`}${va&&y.heat>=5?`<button class="ru" data-kc77="rusvet" ${mes()?'disabled':''}>Rüşvet<small>aranma −8</small></button>`:''}</div></div>${gozBar(gozEk(1))}</div>`;}

function atHTML(){const c=S.sehir,y=Y8.YR(),A=y.atolye[c];
 if(!A){const f=Y8.atBedel(c);return `<div class="kc77">${sahne('kart/cep/oda_kiler.jpg','50% 60%',kisi('hamal',0)+balon('Mahzen sahibi',UI.kc77m||'Duvarlar kalın, baca komşuya çıkar. Kimse anlamaz.')+cip(aran()))}
  <div class="kch"><b>Mahzene tezgâh kur</b><p>Ham malı işler, kat kat pahalıya satarsın. Her şehirde ayrı bir tezgâhın olabilir.</p></div>
  <div class="kcy">${[['sarap','raki'],['gumus','kulce'],['mucevher','taki'],['kitap','risale']].map(x=>{const g=x[0],R=RC[x[1]],m=Object.keys(R.gir).reduce((t,k)=>t+R.gir[k]*KC[k].b,R.para);return `<div>${es(g)}<span>→</span>${es(x[1])}<small><b>${R.ad}</b>${KC[g].soygun?'soygun malından':m+' akçeden'}<br>${R.adet*R.b} akçeye</small></div>`;}).join('')}</div>
  <div class="kcq"><span class="${y.saygi>=10?'v':''}">Saygı ${Math.min(10,y.saygi)}/10</span><span class="${S.para>=f?'v':''}">${fmt(f)} akçe</span></div>
  <div class="kc2"><button class="al" data-kc77="kur" ${S.para>=f&&y.saygi>=10&&!mes()?'':'disabled'}>Tezgâhı kur<small>${y.saygi<10?'Saygı için sokakta iş yap':S.para<f?'Akçen yetmiyor':fmt(f)+' akçe'}</small></button></div></div>`;}
 const r=RC[UI.kc77r]?UI.kc77r:Object.keys(RC).find(q=>Object.keys(RC[q].gir).every(g=>(y.kacak[g]||0)>=RC[q].gir[g]))||'raki';UI.kc77r=r;const R=RC[r],var_=q=>Object.keys(RC[q].gir).every(g=>(y.kacak[g]||0)>=RC[q].gir[g]),ad=Y8.atAdet(A,R),yer=Y8.urunSay()+ad<=Y8.URUN_CAP,ok=var_(r)&&S.para>=R.para&&!A.is&&yer&&!mes(),lv=A.lv||0,u=Y8.AT_SV[lv];
 const I=A.is,kalan=I?Math.max(0,I.bit-gun()):0,yz=I?R0(100*((I.top||1)-kalan)/(I.top||1)):0,fy=Y8.kbfiyat(c,r)/((y.kal&&y.kal[r])||1);
 const neden=A.is?'Tezgâh şu an dolu':!var_(r)?'Malzemen eksik':S.para<R.para?'Akçen yetmiyor':!yer?'Depon dolu':'';
 return `<div class="kc77">${sahne('kart/cep/oda_tezgah.jpg','50% 78%',(I?`<div class="kcw"><div style="background:conic-gradient(var(--accent) ${yz}%,rgba(0,0,0,.6) 0)">${es(I.r)}</div></div>`:kisi('hamal',1))+(I?balon(RC[I.r].ad,`${I.adet} adet, ${kal(I.q||1).toLocaleLowerCase('tr')}. ${kalan?kalan+' gün sonra hazır.':'Sabaha hazır.'}`):balon('Çırağın',UI.kc77m||(var_(r)?'Tezgâh temiz, ocak sıcak. Ne işleyelim usta?':'Malzeme yok usta. Kaçakçıya bir uğrasan?')))+cip(`Depo ${Y8.urunSay()}/${Y8.URUN_CAP}`,aran()))}
 <div class="kcr">${Object.keys(RC).map(q=>`<button class="${q===r?'on':''}${var_(q)?' var':' yok'}" data-kc77="rec" data-v="${q}">${es(q)}<b>${RC[q].ad.replace(/^(Kaçak|Mühürsüz|Yeniden dövülmüş|Boyanmış ipek|Şifreli|Afyon|Gümüş) | kesesi$/g,'').replace('şurubu','şurup').replace(/^./,x=>x.toLocaleUpperCase('tr'))}</b><small>${Math.round(Y8.kbfiyat(c,q)/((y.kal&&y.kal[q])||1))}</small>${y.urun[q]?`<em>${y.urun[q]}</em>`:''}</button>`).join('')}</div>
 <div class="kcd"><div class="kcm">${Object.keys(R.gir).map(g=>`<button data-kc77="malzeme" data-v="${g}" class="${(y.kacak[g]||0)>=R.gir[g]?'v':'x'}">${es(g)}<small>${KC[g].ad}<b>${y.kacak[g]||0}/${R.gir[g]}</b></small></button>`).join('')}<span>→</span><div class="so">${es(r)}<small>${ad} adet, ${Y8.atSure(A,R)} gün<b>≈ ${fmt(R0(fy*ad))} akçe</b></small></div></div>
 <div class="kc2"><button class="al" data-kc77="usta" ${ok?'':'disabled'}>Kendin işle<small>${ok?'iyi iş %35 pahalı satılır':neden}</small></button><button data-kc77="cirak" ${ok?'':'disabled'}>Çırağa bırak<small>${R.para} akçe, orta mal</small></button></div></div>
 <div class="kcp">${[0,1,2].map(i=>`<i class="nk${i<lv?' on':''}"></i>`).join('')}<div><b>${u?u.ad:'Atölyen tamam'}</b><small>${u?u.not.replace(/^./,x=>x.toLocaleUpperCase('tr')):'Büyük ocak, usta kalfa ve gizli duvar yerinde'}</small></div>${u?`<button data-kc77="sv" ${S.para>=u.f*Y8.bn(c)&&!mes()?'':'disabled'}>${fmt(u.f*Y8.bn(c))} akçe</button>`:''}</div></div>`;}

function kbHTML(){const c=S.sehir,y=Y8.YR(),L=alicilar(),dp=RC[UI.kc77u]?UI.kc77u:null;let i=dp?-1:UI.kc77a;if(!dp&&!L[i==null?-1:i]){i=L.findIndex(a=>!a.git&&y.urun[a.r]>0);if(i<0)i=Math.max(0,L.findIndex(a=>!a.git));UI.kc77a=i;}const a=dp?null:L[i];
 let alt='',ek=0;
 if(a){const R=RC[a.r],v=y.urun[a.r]||0,n=Math.min(a.n,v),t=temel(a),tk=R0(t*a.tk),ad=Math.max(1,R0(t*.05)),f=UI.kc77f=cl(UI.kc77f||R0(t*1.2),tk,R0(t*2));ek=gozEk(Math.max(1,n));
  alt=a.git?`<div class="kcd"><div class="kcnot">${a.git===1?'Bu alıcıyla işin bitti.':'Bu alıcı gitti.'} Yeni yüzler ${5-gun()%5} gün sonra gelir. Elinde kalan malı aşağıdan toptancıya verebilirsin.</div></div>`:
  !v?`<div class="kcd"><div class="kcnot">${a.n}× <b>${R.ad}</b> istiyor, sende yok. Teklifi tanesine <b>${tk}</b> akçe, pazarlıkla artar. ${5-gun()%5} gün daha burada.</div><div class="kc2"><button class="al" data-kc77="isle" data-v="${a.r}">Atölyede işle<small>${Object.keys(R.gir).map(g=>R.gir[g]+' '+KC[g].ad.toLocaleLowerCase('tr')).join(', ')}</small></button></div></div>`:
  `<div class="kcd"><div class="kcz"><span>Teklifi <b>${tk}</b></span><span>${n} adet · ${kal((y.kal&&y.kal[a.r])||1)}</span><span>Sabrı ${'●'.repeat(a.sb)}<s>${'●'.repeat(Math.max(0,5-a.sb))}</s></span></div>
  <div class="kcn f"><button data-kc77="f" data-v="${-ad*3}">−${ad*3}</button><button data-kc77="f" data-v="${-ad}">−${ad}</button><b>${f}</b><button data-kc77="f" data-v="${ad}">+${ad}</button><button data-kc77="f" data-v="${ad*3}">+${ad*3}</button></div>
  <div class="kc2"><button class="al" data-kc77="soyle" ${mes()?'disabled':''}>Bu fiyatı iste<small>toplam ${fmt(f*n)} akçe</small></button><button data-kc77="kabul" ${mes()?'disabled':''}>Teklifini al<small>${fmt(tk*n)} akçe</small></button></div></div>`;}
 else{const v=y.urun[dp]||0,f=Y8.kbfiyat(c,dp),n=Math.max(1,v),b=L.findIndex(q=>q.r===dp&&!q.git);ek=gozEk(1);
  alt=`<div class="kcd"><div class="kcnot">${v?`Toptancı <b>${RC[dp].ad}</b> için tanesine <b>${R0(f*.8*(y.lider[c]?1.1:1))}</b> akçe verir (${kal((y.kal&&y.kal[dp])||1).toLocaleLowerCase('tr')}).${b>=0?` ${adi(L[b])} aynı malı arıyor, ondan fazlasını alırsın.`:' Çok satınca fiyat düşer.'}`:`Depoda ${RC[dp].ad.toLocaleLowerCase('tr')} yok.`}</div>${v?`<div class="kc2"><button data-dk="toptan" ${mes()?'disabled':''}>1 tane sat</button><button class="al" data-kc77="toptan" ${mes()?'disabled':''}>Hepsini sat<small>${n} adet</small></button></div>`:`<div class="kc2"><button class="al" data-kc77="isle" data-v="${dp}">Atölyede işle</button></div>`}</div>`;}
 const soz=a?(a.soz||ISTE[a.r]):'Ne varsa alırım, ama yüzüne bakmam. Fiyat da ona göre.';
 return `<div class="kc77">${sahne('kart/cep/kacis.jpg','50% 80%',`<div class="kcx">${L.map((q,k)=>`<button class="${k===i?'on':''}${q.git?' gt':''}" data-kc77="alici" data-v="${k}" aria-label="${adi(q)}">${q.git?'':`<span${y.urun[q.r]?' class="v"':''}>${es(q.r)}</span>`}${kisi(q.f,k===i?2:0)}</button>`).join('')}</div>`+cip(`Depo ${Y8.urunSay()}/${Y8.URUN_CAP}`,aran())).replace('class="kcs"','class="kcs uz"')}
 <div class="kcv"><b>${a?adi(a):'Toptancı'}</b><p>${soz}</p></div>${alt}
 <div class="kcr ks">${Object.keys(RC).map(q=>`<button class="${q===dp?'on':''}${y.urun[q]?'':' yok'}" data-kc77="depo" data-v="${q}" aria-label="${RC[q].ad}">${es(q)}${y.urun[q]?`<em>${y.urun[q]}</em>`:''}</button>`).join('')}</div>${gozBar(a&&(a.git||!y.urun[a.r])||!a&&!y.urun[dp]?0:ek)}</div>`;}

const EK={mal:malHTML,atolye:atHTML,kbors:kbHTML};
const _pi=panelIcerik;panelIcerik=function(k){if(k!=='arka'||!S||UI.ak201!=='is'||!CITY_EK[S.sehir])return _pi.apply(this,arguments);
 try{return EK[UI.kc77]?EK[UI.kc77]():giris();}catch(e){if(window.console)console.error('kc77',e);return _pi.apply(this,arguments);}};
/* kalan boşluğu sahneye ver: ekranın altı boş kalmasın */
function doldur(){const w=document.querySelector('#app .win'),k=w&&w.querySelector('.kc77'),nav=document.getElementById('nav');if(!k||!nav)return;k.style.removeProperty('--ek');if(w.style.zoom)return;const bos=nav.getBoundingClientRect().top-w.getBoundingClientRect().bottom-10;if(bos>4)k.style.setProperty('--ek',Math.min(230,Math.floor(bos))+'px');}
const _r=render;render=function(){try{if(!S||S.panel!=='arka'||UI.ak201!=='is'){UI.kc77='';UI.kc77m=null;}}catch(e){}const r=_r.apply(this,arguments);try{if(S&&S.panel==='arka'&&UI.ak201==='is')doldur();}catch(e){}return r;};
window.addEventListener('resize',()=>{try{doldur();}catch(e){}});

/* ================= DÜĞMELER ================= */
const TUR={raki:'kiv',surup:'kiv',kulce:'kiv',sikke:'kiv'};
const yolla=(d)=>{S.son=null;try{krlTik('krl',{dataset:Object.assign({t:'y85'},d)});}catch(e){if(window.console)console.error('kc77',e);}UI.kc77m=S.son&&S.son.metin?String(S.son.metin).split('. ')[0].replace(/\.$/,'')+'.':null;S.son=null;kaydet();render();};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-kc77]');if(!b||!S||S.panel!=='arka')return;ev.preventDefault();ev.stopImmediatePropagation();if(b.disabled)return;
 const k=b.dataset.kc77,v=b.dataset.v,s=ST(),L=UI.kc77==='kbors'?alicilar():null,a=L&&!UI.kc77u?L[UI.kc77a]:null;
 if(k==='git'){UI.kc77=v||'';UI.kc77m=null;UI.kc77f=null;UI.kc77u=null;UI.kc77a=null;}
 else if(k==='kip'){UI.kc77s=v;UI.kc77m=null;}
 else if(k==='rec'){UI.kc77r=v;UI.kc77m=null;}
 else if(k==='malzeme'){UI.kc77='mal';UI.kc77g=v;UI.kc77m=null;}
 else if(k==='isle'){UI.kc77='atolye';UI.kc77r=v;UI.kc77m=null;UI.kc77u=null;}
 else if(k==='alici'){UI.kc77a=+v;UI.kc77u=null;UI.kc77f=null;}
 else if(k==='depo'){UI.kc77u=v;}
 else if(k==='f')UI.kc77f=(UI.kc77f||0)+ +v;
 else if(k==='soyle'||k==='kabul'){if(a){const tk=R0(temel(a)*a.tk);soyle(a,k==='kabul'?tk:cl(UI.kc77f||tk,tk,R0(temel(a)*2)));}return;}
 else if(k==='kal'||k==='ksat'){const g=UI.kc77g,y=Y8.YR(),n=k==='kal'?yokMal(S.sehir,g)?0:Math.min(Y8.kacakCap()-Y8.kacakSay(),Math.floor(S.para/Y8.kfiyat(S.sehir,g))):y.kacak[g]||0;if(n>0&&uyar(n))yap77({k,g,n:String(n)},n);return;}
 else if(k==='toptan'){const r=UI.kc77u,n=Y8.YR().urun[r]||0;if(n>0&&uyar(n))yap77({k:'kbSat',g:r,n:String(n),c:'.8'},n);return;}
 else if(k==='rusvet')return yolla({k:'rusvet',g:UI.kc77g});
 else if(k==='kur')return yolla({k:'atKur'});
 else if(k==='sv')return yolla({k:'atSv'});
 else if(k==='cirak')return yolla({k:'uret',g:UI.kc77r});
 else if(k==='usta'){const r=UI.kc77r,o='kc_'+(TUR[r]||'vur'),T=window.__mk61.OYUN[o];if(window.__mk61.acik())return;T.r=r;T.ad=RC[r].ad;window.__mk61.ac(o,{ad:'tezgâhtaki '+RC[r].ad.toLocaleLowerCase('tr')},()=>{const p=T.puan||0,q=p>=.78?1.35:p>=.5?1.15:.9;try{kazan('zanaat',p>=.5?6:3);}catch(e){}yolla({k:'uret',g:r,q:String(q)});});return;}
 else if(k==='al'){const o=siparis();if(o&&s.sp.length<3){delete o.yol;o.son=gun()+o.sure;s.gr[S.sehir]=Math.floor(gun()/10);s.sp.push(o);UI.kc77g=o.g;UI.kc77m=`Anlaştık. ${CITIES[o.h].ad} şehrinde benim adamımı bul, malı ona ver. Orada kalmadı.`;kaydet();}}
 else if(k==='teslim'){const i=s.sp.findIndex(x=>x.id===v),x=s.sp[i],y=Y8.YR();if(x&&x.h===S.sehir&&(y.kacak[x.g]||0)>=x.n){y.kacak[x.g]-=x.n;S.para+=x.para;y.saygi+=3;y.heat=cl(y.heat+4,0,100);s.sp.splice(i,1);try{kazan('ticaret',6);window.SFX&&SFX.coin&&SFX.coin(1);}catch(e){}UI.kc77m=`Tam vaktinde. ${fmt(x.para)} akçen burada, adını da unutmam (saygı +3).`;kaydet();}}
 render();},true);

/* ================= KÜÇÜK OYUNLAR ================= */
const OY=window.__mk61.OYUN,ses=window.__mk61.ses,titre=window.__mk61.titre,R=Math.random;
function adam(g,f,p,x,y,h,ters){const i=im('kart/cep/'+f+'.webp');if(!hz(i))return;const w=h*360/470;g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.ellipse(x,y,w*.3,h*.035,0,0,7);g.fill();g.save();g.translate(x,y);if(ters)g.scale(-1,1);g.drawImage(i,p*360,0,360,470,-w/2,-h*.98,w,h);g.restore();}
/* devriye: sırtı dönükken yürü, bakınca dur */
OY.kc_dev={ad:'Devriye!',alt:'Yaklaşan: ',bec:'gizlilik',sade:1,tus:'Yürü (basılı tut)',arka:'kart/yer/sokak_osm.jpg',bitis:['Karanlığa karıştın!','Yakalandın!'],
 nasil:['<b>Basılı tut</b>, malla birlikte yürü','Muhafız <b>dönünce bırak</b>, kıpırdama','Şüphe dolmadan <b>geçide</b> var'],
 kur(b){['hamal','muhafiz_keskin'].forEach(f=>im('kart/cep/'+f+'.webp'));return {x:0,t:0,e:'sirt',et:1.5,s:0,al:.17+Math.min(.13,b/4000),son:null,bas:0};},
 adim(o,dt,bas){if(o.son!=null)return;o.t+=dt;o.et-=dt;o.bas=bas;if(o.et<=0){if(o.e==='sirt'){o.e='don';o.et=.5+R()*.25;}else if(o.e==='don'){o.e='bak';o.et=.8+R()*.9;titre(30);ses('tik');}else{o.e='sirt';o.et=1+R()*1.5;}}
  if(bas)o.x+=.115*dt;if(o.e==='bak'&&bas&&o.et<1.6)o.s+=dt/(o.al*3.2);else o.s=Math.max(0,o.s-dt*.12);if(o.s>=1){o.s=1;o.son=0;}else if(o.x>=1)o.son=1;else if(o.t>34)o.son=0;},
 yazi(o){return {sirt:['Sırtı dönük, yürü','#8fe39a'],don:['Dönüyor…','#ffd45e'],bak:['Bakıyor! Dur','#ff7a58']}[o.e];},
 ciz(g,o,W,H,t){const z=H*.78,h=Math.min(H*.3,W*.62),x=W*(.14+o.x*.62),mx=W*.8,my=z-H*.06;
  g.fillStyle='rgba(0,0,0,.78)';g.beginPath();g.roundRect(W*.88,z-h*1.15,W*.2,h*1.2,[40,0,0,0]);g.fill();
  if(o.e!=='sirt'){const c=o.e==='bak'?.42:.16,G=g.createLinearGradient(mx,0,0,0);G.addColorStop(0,`rgba(255,205,90,${c})`);G.addColorStop(1,'rgba(255,205,90,0)');g.fillStyle=G;g.beginPath();g.moveTo(mx-h*.12,my-h*.62);g.lineTo(-10,z-h*1.05);g.lineTo(-10,z+30);g.closePath();g.fill();}
  adam(g,'muhafiz_keskin',o.e==='bak'?2:0,mx,my,h*.94,o.e!=='sirt');
  const yr=o.bas&&o.son==null?Math.abs(Math.sin(t*9))*5:0;adam(g,'hamal',1,x,z-yr,h,0);const k=im('kart/cep/yk_kese.webp');if(hz(k))g.drawImage(k,x-h*.34,z-h*.78-yr,h*.24,h*.32);
  /* yol ve şüphe */
  const by=H*.2,bw=W*.72,bx=W*.14;[['Yol',o.x,'#7cc7ff'],['Şüphe',o.s,'#ff6a4a']].forEach((q,i)=>{const yy=by+i*30;g.font='700 14px Georgia,serif';g.textAlign='left';g.fillStyle='#f4efe2';g.fillText(q[0],bx,yy+5);g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.roundRect(bx+58,yy-6,bw-58,12,6);g.fill();if(q[1]>0){g.fillStyle=q[2];g.beginPath();g.roundRect(bx+58,yy-6,Math.max(8,(bw-58)*Math.min(1,q[1])),12,6);g.fill();}});}
};
/* ocak: kazanı bantta tut */
OY.kc_kiv={ad:'Kıvam',alt:'Kazanda: ',bec:'zanaat',sade:1,tus:'Körüğü çek (basılı tut)',arka:'kart/cep/oda_mutfak.jpg',bitis:['Kıvamını buldu!','Kıvamı kaçtı'],
 nasil:['<b>Basılı tut</b>, ateş harlanır; <b>bırak</b>, soğur','Isıyı <b>yeşil aralıkta</b> tut, aralık yer değiştirir','Ne kadar iyi tutarsan mal o kadar <b>pahalı</b>'],
 kur(b){OY.kc_kiv.puan=0;return {h:.3,v:0,y:.5,yh:.5,g:.13+Math.min(.07,b/6000),t:0,ic:0,nt:3,son:null};},
 adim(o,dt,bas){if(o.son!=null)return;o.t+=dt;o.bas=bas;o.v+=((bas?.62:-.5)-o.v*1.6)*dt*1.5;o.h+=o.v*dt;if(o.h<0||o.h>1){o.h=cl(o.h,0,1);o.v=0;}o.nt-=dt;if(o.nt<=0){o.yh=.22+R()*.56;o.nt=2.2+R()*1.6;}o.y+=(o.yh-o.y)*dt*1.5;o.iyi=Math.abs(o.h-o.y)<o.g;if(o.iyi)o.ic+=dt;OY.kc_kiv.puan=Math.min(1,o.ic/12.5);if(o.t>=16)o.son=OY.kc_kiv.puan>=.5?1:0;},
 yazi(o){return o.iyi?['Tam kıvamında','#8fe39a']:o.h>o.y?['Taşıyor! Bırak','#ff7a58']:['Soğuyor, körükle','#8fd0ff'];},
 ciz(g,o,W,H,t){const cx=W*.44,cy=H*.62,r=Math.min(W*.3,H*.17);
  /* ateş */
  for(let i=0;i<9;i++){const a=(i-4)/4.5,u=(.55+o.h*.95)*r*(1-Math.abs(a)*.45)*(1+Math.sin(t*11+i*2)*.13),x=cx+a*r*.9,G=g.createLinearGradient(0,cy+r*1.12,0,cy+r*1.12-u);G.addColorStop(0,'rgba(255,120,30,.95)');G.addColorStop(.55,'rgba(255,190,70,.85)');G.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=G;g.beginPath();g.moveTo(x-r*.17,cy+r*1.12);g.quadraticCurveTo(x-r*.2,cy+r*1.12-u*.5,x+Math.sin(t*8+i)*5,cy+r*1.12-u);g.quadraticCurveTo(x+r*.2,cy+r*1.12-u*.5,x+r*.17,cy+r*1.12);g.fill();}
  g.strokeStyle='#2a1a0f';g.lineWidth=15;g.lineCap='round';[-.7,-.1,.5].forEach((q,i)=>{g.beginPath();g.moveTo(cx+q*r,cy+r*1.2+i%2*6);g.lineTo(cx+(q+.45)*r,cy+r*1.14);g.stroke();});
  /* kazan */
  const G=g.createLinearGradient(cx-r,0,cx+r,0);G.addColorStop(0,'#5b2f16');G.addColorStop(.3,'#d98a4c');G.addColorStop(.55,'#a65d2a');G.addColorStop(1,'#3c1c0c');g.fillStyle=G;g.strokeStyle='#1d0e06';g.lineWidth=3;g.beginPath();g.moveTo(cx-r,cy-r*.1);g.bezierCurveTo(cx-r*1.12,cy+r*1.1,cx+r*1.12,cy+r*1.1,cx+r,cy-r*.1);g.closePath();g.fill();g.stroke();g.fillStyle='#7a4220';g.beginPath();g.ellipse(cx,cy-r*.1,r*1.06,r*.27,0,0,7);g.fill();g.stroke();
  const s={raki:'#dfe9ea',surup:'#7d1f30',kulce:'#c9d1d8',sikke:'#e2b04a'}[OY.kc_kiv.r]||'#b98a4a';g.fillStyle=s;g.beginPath();g.ellipse(cx,cy-r*.08,r*.9,r*.19,0,0,7);g.fill();for(let i=0;i<10;i++){const f=(t*(.5+o.h*1.6)+i*.31)%1,x=cx+Math.sin(i*2.4)*r*.7,yy=cy-r*.08+Math.cos(i*3.1)*r*.1;g.globalAlpha=(1-f)*(.2+o.h*.8);g.strokeStyle='#fff';g.lineWidth=1.6;g.beginPath();g.ellipse(x,yy,3+f*9,2+f*4,0,0,7);g.stroke();}
  for(let i=0;i<5;i++){const f=(t*.35+i*.2)%1;g.globalAlpha=(1-f)*.2*(.3+o.h);g.fillStyle='#fff';g.beginPath();g.arc(cx+Math.sin(t+i*2)*r*.4,cy-r*.3-f*r*1.5,r*(.12+f*.28),0,7);g.fill();}g.globalAlpha=1;
  /* ısı çubuğu */
  const bx=W-62,by=H*.27,bh=H*.46;g.fillStyle='rgba(0,0,0,.66)';g.strokeStyle='#d9a441';g.lineWidth=2;g.beginPath();g.roundRect(bx,by,30,bh,15);g.fill();g.stroke();g.fillStyle=o.iyi?'#6fd17e':'rgba(95,174,106,.75)';const u=by+bh*(1-cl(o.y+o.g,0,1)),d=by+bh*(1-cl(o.y-o.g,0,1));g.beginPath();g.roundRect(bx+3,u,24,d-u,8);g.fill();const iy=by+bh*(1-o.h);g.fillStyle='#ffdf8a';g.strokeStyle='#2a1808';g.beginPath();g.moveTo(bx-15,iy-10);g.lineTo(bx+5,iy);g.lineTo(bx-15,iy+10);g.closePath();g.fill();g.stroke();g.fillRect(bx+3,iy-2,24,4);
  puanBar(g,W,H,OY.kc_kiv.puan,1-o.t/16);}
};
function puanBar(g,W,H,p,sure){const w=W*.72,x=W*.14,y=H*.185;g.fillStyle='rgba(0,0,0,.62)';g.beginPath();g.roundRect(x,y,w,14,7);g.fill();if(p>0){g.fillStyle=p>=.78?'#f0c556':p>=.5?'#7fd18a':'#d98a5a';g.beginPath();g.roundRect(x,y,Math.max(14,w*p),14,7);g.fill();}g.fillStyle='#fff';[.5,.78].forEach(q=>g.fillRect(x+w*q-1,y-3,2,20));g.font='700 13px Georgia,serif';g.textAlign='center';g.fillStyle='#f4efe2';g.fillText('temiz iş',x+w*.5,y+34);g.fillText('usta işi',x+w*.8,y+34);if(sure!=null){g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x,y-9,w*cl(sure,0,1),3);}}
/* tezgâh: iğne altın yaya gelince vur */
OY.kc_vur={ad:'Tezgâh',alt:'Önünde: ',bec:'zanaat',sade:1,tus:0,arka:'kart/cep/oda_tezgah.jpg',bitis:['Elinden iş çıktı!','Eline yüzüne bulaştı'],
 nasil:['İğne <b>altın yaya</b> gelince ekrana <b>dokun</b>','Yayın <b>ortasına</b> vurursan daha çok puan','Sekiz vuruş; yay her vuruşta <b>daralır</b>'],
 kur(b){OY.kc_vur.puan=0;return {a:-1.57,yn:1,hd:.6,g:.5+Math.min(.18,b/2500),n:0,p:0,m:null,mt:0,kv:[],son:null,bk:0};},
 bas(o){if(o.son!=null||o.bk>0)return;let d=Math.atan2(Math.sin(o.a-o.hd),Math.cos(o.a-o.hd)),q=Math.abs(d)/o.g,s=q<.35?1:q<1?.72:0;o.p+=s;o.n++;o.m=s===1?'Tam ortası!':s?'İyi':'Kaçtı';o.mt=.7;o.bk=.22;ses(s?'vur':'tik');titre(s?25:60);if(s)for(let i=0;i<14;i++)o.kv.push({a:o.a+(R()-.5)*.5,v:60+R()*150,t:0});OY.kc_vur.puan=o.p/8;if(o.n>=8)o.son=OY.kc_vur.puan>=.5?1:0;else{o.yn=-o.yn;o.hd=o.a+o.yn*(1.7+R()*2.2);o.g*=.93;}},
 adim(o,dt){o.kv=o.kv.filter(k=>(k.t+=dt)<.5);o.mt=Math.max(0,o.mt-dt);o.bk=Math.max(0,o.bk-dt);if(o.son==null)o.a+=o.yn*(2.1+o.n*.13)*dt;},
 yazi(o){return o.mt>0?[o.m,o.m==='Kaçtı'?'#ff9172':o.m==='İyi'?'#8fe39a':'#ffe07a']:['Vuruş '+Math.min(8,o.n+1)+' / 8','#f4efe2'];},
 ciz(g,o,W,H,t){const x=W/2,y=H*.56,r=Math.min(W*.37,H*.24);g.fillStyle='rgba(0,0,0,.45)';g.beginPath();g.arc(x,y+8,r*1.2,0,7);g.fill();const p=im('kart/cep/ks_celik.webp');if(hz(p))g.drawImage(p,x-r*1.12,y-r*1.12,r*2.24,r*2.24);g.fillStyle='rgba(20,14,10,.62)';g.beginPath();g.arc(x,y,r*.72,0,7);g.fill();esCiz(g,OY.kc_vur.r,x,y,r*1.22*(1+(o.mt>.55?.05:0)));
  g.lineCap='butt';g.lineWidth=r*.17;g.strokeStyle='rgba(8,6,4,.72)';g.beginPath();g.arc(x,y,r*.93,0,7);g.stroke();if(o.son==null){g.strokeStyle='#d99a2e';g.beginPath();g.arc(x,y,r*.93,o.hd-o.g,o.hd+o.g);g.stroke();g.strokeStyle='#ffe79a';g.beginPath();g.arc(x,y,r*.93,o.hd-o.g*.35,o.hd+o.g*.35);g.stroke();}
  g.save();g.translate(x,y);g.rotate(o.a);g.fillStyle='#fff6dc';g.strokeStyle='#1c0f06';g.lineWidth=2.5;g.beginPath();g.moveTo(r*.74,0);g.lineTo(r*1.12,-9);g.lineTo(r*1.12,9);g.closePath();g.fill();g.stroke();g.restore();
  o.kv.forEach(k=>{g.globalAlpha=1-k.t*2;g.fillStyle='#ffd873';g.beginPath();g.arc(x+Math.cos(k.a)*(r*.93+k.v*k.t),y+Math.sin(k.a)*(r*.93+k.v*k.t)+k.t*k.t*160,2.6,0,7);g.fill();});g.globalAlpha=1;puanBar(g,W,H,OY.kc_vur.puan);}
};

/* ================= GÖRÜNÜŞ ================= */
const st=document.createElement('style');st.textContent=`
html body #app .win:has(.kc77) .asahne,html body #app .win:has(.kc77) .sfscene,html body #app .win:has(.kc77) .loc{display:none!important}
html body #app .win:has(.kc77)>.sec,html body #app .win:has(.kc77)>.tx,html body #app .win:has(.kc77)>.sr-serit,html body #app .win:has(.kc77)>.sy-bant,html body #app .win:has(.kc77)>.sy-bantalt{display:none!important}
.kc77{display:flex;flex-direction:column;gap:8px;padding:8px 10px 10px;color:var(--fg)}.kc77 button{font:inherit;color:inherit;margin:0;min-width:0}.kc77 button:active:not([disabled]){filter:brightness(1.2)}.kc77 [disabled]{opacity:.5}
.kc77 .ak201g{margin:0}
.kce{display:block;width:44px;height:44px;flex:none;background-repeat:no-repeat;border-radius:9px;font-style:normal}
.kcf{display:block;width:115px;height:150px;background-size:300% 100%;background-repeat:no-repeat;filter:drop-shadow(0 3px 5px #000a)}
.kca{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:14px}.kca b,.kcg b{position:relative;height:9px;border-radius:6px;background:rgba(0,0,0,.45);overflow:hidden}.kca i,.kcg i,.kcg u{position:absolute;left:0;top:0;bottom:0;border-radius:6px}.kca em{font-style:normal;color:var(--muted)}
.kck{position:relative;display:flex;align-items:center;gap:10px;height:calc(92px + var(--ek,0px)/4)!important;padding:6px 14px;border:1.5px solid var(--accent);border-radius:14px;background-size:cover;text-align:left;overflow:hidden}.kck span{flex:1;min-width:0}.kck b{display:block;font-size:19px;color:#f8ecd0;text-shadow:0 2px 4px #000}.kck small{display:block;font-size:14.5px;line-height:1.35;color:#e3dac6;text-shadow:0 1px 3px #000}.kck .kce{width:58px;height:58px;box-shadow:0 0 0 1px #0008,0 3px 10px #000a;background-color:rgba(10,8,6,.55)}.kck em{position:absolute;top:9px;right:82px;font:700 12px/18px system-ui;font-style:normal;background:var(--accent);color:#1a1208;border-radius:9px;padding:0 8px}
.kcs{position:relative;height:calc(94px + var(--ek,0px));border-radius:12px;border:1px solid var(--accent);background-size:cover;overflow:hidden}.kcs.uz{height:calc(180px + var(--ek,0px))}.kcs>.kcf{position:absolute;right:-4px;top:32px}
.kc77 .kcb{min-height:30px;padding:2px 11px;margin-right:auto;border-radius:9px;border:1px solid rgba(255,235,190,.5);background:rgba(6,9,18,.78);color:#f8ecd0;font-size:14.5px}
.kcl{position:absolute;left:10px;right:104px;bottom:7px;color:#f8ecd0;text-shadow:0 1px 3px #000,0 0 8px #000}.kcv b{display:block;font-size:14px;color:#ffd98a}.kcl b{color:#ffd98a}.kcl p,.kcv p{margin:0;font-size:14.5px;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.kcc{position:absolute;left:0;right:0;top:0;z-index:2;display:flex;align-items:center;gap:14px;padding:4px 10px 4px 5px;font-size:14px;font-weight:700;color:#f8ecd0;background:rgba(4,6,12,.62)}
.kcr{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.kcr button{position:relative;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 2px 4px;border:1px solid var(--line);border-radius:10px;background:var(--card)}.kcr b{font-size:13.5px;font-weight:600;line-height:1.15;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.kcr small{font-size:14.5px;font-weight:700;color:var(--accent)}.kcr small.y,.kcq .v{color:#8fe08a}.kcr small.k{color:#ffa08c}.kcr em{position:absolute;top:3px;right:4px;font:700 11.5px/17px system-ui;font-style:normal;background:var(--accent);color:#1a1208;border-radius:9px;padding:0 6px}.kcr .on{border-color:var(--accent);box-shadow:inset 0 0 0 1.5px var(--accent);background:rgba(212,168,75,.2)}.kcr .yok .kce{opacity:.45}.kcr .var{border-color:#6fb877}
.kcr.ks{grid-template-columns:repeat(8,1fr);gap:4px}.kcr.ks button{padding:3px 0;min-height:44px;justify-content:center}.kcr.ks .kce{width:34px;height:34px}.kcr.ks em{top:-3px;right:-2px;padding:0 5px}
.kcd{display:flex;flex-direction:column;gap:7px;border:1px solid var(--accent);border-radius:12px;background:var(--card);padding:8px 9px}.kcnot{font-size:14.5px;line-height:1.35}
.kcn{display:grid;grid-template-columns:1fr 1fr 1fr 1.4fr;gap:6px;align-items:center}.kcn b{text-align:center;font-size:21px}.kcn button{min-height:40px;padding:0;border-radius:9px;border:1px solid var(--line);background:rgba(255,255,255,.07);font-size:15px}.kcn.f{grid-template-columns:1fr 1fr 1.3fr 1fr 1fr}.kcn.f b{font-size:25px;color:var(--accent)}
.kc2{display:flex;gap:7px}.kc2 button{flex:1;min-height:48px;padding:4px 6px;border-radius:10px;border:1px solid var(--accent);background:rgba(255,255,255,.08);font-weight:700;font-size:16px;line-height:1.15}.kc2 small{display:block;font-weight:400;font-size:13.5px}.kc77 .kc2 .al{border-color:#e0b354;background:linear-gradient(180deg,#d9a83f,#9c7020);color:#1d1407}.kc2 .ru{flex:.7;font-size:15px}.kc2 .p5t{flex:1}.kc2 .p5t button{min-height:42px;border:0;border-radius:0;padding:0}
.kcg{display:grid;grid-template-columns:auto 1fr auto;gap:8px;align-items:center;font-size:13.5px}.kcg u{background:rgba(255,214,120,.4)}.kcg i{background:#d9a441}.kcg em{font-style:normal;color:var(--muted)}.kcg.d em{color:#ff9d8a;font-weight:700}.kcg.d u{background:#c8503a}
.kcp{display:flex;gap:9px;align-items:center;border:1px solid var(--line);border-radius:11px;background:rgba(0,0,0,.2);padding:5px 8px}.kcp .kce{width:36px;height:36px}.kcp div{flex:1;min-width:0}.kcp b{display:block;font-size:14.5px;line-height:1.2}.kcp small{display:block;font-size:13.5px;line-height:1.25;color:var(--muted)}.kcp button{min-height:40px;padding:3px 12px;border-radius:9px;border:1px solid var(--accent);background:var(--card);font-weight:700;font-size:14px;white-space:nowrap}.kcp strong{color:var(--accent)}.kcp.on{border-color:#6fb877;background:rgba(80,160,90,.18)}.kcp .nk{width:11px;height:11px;border-radius:50%;border:1.5px solid var(--accent);margin-right:-3px}.kcp .nk.on{background:var(--accent)}
.kcw{position:absolute;right:14px;bottom:4px}.kcw>div{width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center}.kcw .kce{width:62px;height:62px;border-radius:50%;background-color:#14100c}
.kcm{display:flex;align-items:center;gap:6px}.kcm>button,.kcm>.so{flex:1;display:flex;flex-direction:column;align-items:center;padding:4px 2px;border:1px solid var(--line);border-radius:10px;background:rgba(0,0,0,.18)}.kcm .kce{width:36px;height:36px}.kcm small{font-size:13.5px;line-height:1.25;text-align:center}.kcm small b{display:block}.kcm .v b{color:#8fe08a}.kcm .x{border-style:dashed}.kcm .x b{color:#ffa08c}.kcm>span{font-size:20px;color:var(--accent)}.kcm>.so{flex:1.2;border-color:var(--accent)}
.kch b{font-size:18px;color:var(--accent)}.kch p{margin:2px 0 0;font-size:15px;line-height:1.35}.kcy{display:grid;grid-template-columns:1fr 1fr;gap:7px}.kcy>div{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:5px;border:1px solid var(--line);border-radius:11px;background:var(--card);padding:8px 4px}.kcy small{width:100%;text-align:center;font-size:13.5px;line-height:1.25;color:var(--muted)}.kcy small b{display:block;color:var(--fg)}.kcy span{color:var(--accent);font-size:18px}.kcq{display:flex;justify-content:center;gap:22px;font-size:14px;font-weight:700;color:#ffa08c}
.kcx{position:absolute;inset:36px 0 0;display:grid;grid-template-columns:repeat(3,1fr);align-items:end;padding:0 4px 5px}.kcx button{position:relative;height:100%;display:flex;align-items:flex-end;justify-content:center;border:0;background:none;padding:0;filter:brightness(.62)}.kcx button.on{filter:none}.kcx .on:after{content:'';position:absolute;bottom:-2px;left:22%;right:22%;height:3px;border-radius:3px;background:var(--accent)}.kcx .gt{opacity:.22}.kcx .kcf{width:107px;height:140px;flex:none}.kcx span{position:absolute;right:2px;bottom:86px;z-index:1;padding:3px;border-radius:50%;background:rgba(6,9,18,.85);border:1.5px solid #8b8576}.kcx span.v{border-color:#7fd18a;box-shadow:0 0 8px #7fd18a88}.kcx span .kce{width:32px;height:32px;border-radius:50%}
.kcv{padding:0 4px}.kcv p{min-height:35px;color:var(--fg)}.kcz{display:flex;justify-content:space-between;font-size:14.5px}.kcz b{color:var(--accent);font-size:16px}.kcz s{text-decoration:none;opacity:.25}
@media(max-height:770px){.kcs{height:calc(94px + var(--ek,0px))}.kcs.uz{height:calc(160px + var(--ek,0px))}.kc77{gap:6px;padding:6px 10px 4px}.kcr:not(.ks) .kce{width:35px;height:35px}.kcr button{padding:3px 2px 1px}.kcd{gap:5px;padding:6px 8px}.kc2 button{min-height:44px}.kcn button{min-height:36px}.kck{height:calc(84px + var(--ek,0px)/4)!important}.kcy>div{padding:4px 4px}.kcy .kce{width:38px;height:38px}.kcm .kce{width:32px;height:32px}}
@media(max-height:690px){.kcs{height:calc(88px + var(--ek,0px))}.kcs.uz{height:calc(140px + var(--ek,0px))}.kcr:not(.ks) .kce{width:30px;height:30px}.kcm .kce{width:28px;height:28px}.kc2 button{min-height:40px}.kck{height:calc(74px + var(--ek,0px)/4)!important}.kck .kce{width:48px;height:48px}}`;document.head.appendChild(st);
window.__kc77={yokMal,ST,goz,gozYaz,gozEk,siparis,alicilar,soyle,temel,ES,KIM,ISTE};
})();
