/* UZUN SOHBET: lord, hancı ve tüccarla karşılıklı konuşma (window.__sb63, durum S.sb63; metinler oyun_63_soz_sohbet.js)
   · Lordun hâli (sert, hesap, bilge, sen) ilk konuşmada, en az kullanılandan verilir ve değişmez. Kendi üç sahnesi sırayla açılır (tanıştıkça); sonra ortak sahneler (genel) gelir, onlar oyunda bir kez çıkar.
   · Hancının ve tüccarın hikâyesi ilk oturulan kişiye aittir, başka şehirde aynı hikâye anlatılmaz.
   · Zar yok: ilişki, seçilen sözlerin toplamına bakar. Görünüm yazışma ekranınınkidir (#fl54 biçimi). */
(function(){
if(typeof window==='undefined'||window.__sb63||!window.SB_SOZ||typeof document==='undefined'||!document.body||typeof window.HTMLElement!=='function')return;
const HAL=['sert','hesap','bilge','sen'],ARA=3,ILK=[0,15,35];/* ILK: sahnenin istediği ilişki */
const hs=s=>{let h=2166136261;s=String(s);for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;},cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const D=()=>{const d=S.sb63=S.sb63||{};d.k=d.k||{};d.gl=d.gl||{};d.sah=d.sah||{};return d;};
let SZ=null;
function coz(){if(SZ)return SZ;SZ={};Object.keys(window.SB_SOZ).forEach(g=>{const L=SZ[g]=[];let s=null,n=null;String(window.SB_SOZ[g]).split('\n').forEach(r=>{r=r.trim();if(!r)return;const c=r[0],v=r.slice(1).trim();
 if(c==='#'){const [id,a,ad]=v.split('|').map(x=>x.trim());s={id,g,a:+a,ad,n:[]};n=null;L.push(s);}else if(c==='>'||c==='~'){if(!n||n.o.length){n={h:[],o:[]};s.n.push(n);}n.h.push([c==='~'?2:0,v]);}
 else if(c==='-'){const [t,p,k]=v.split('|').map(x=>x.trim());n.o.push({t,p:+p||0,k});}});});return SZ;}
const bul=id=>{const C=coz();for(const g in C){const s=C[g].find(x=>x.id===id);if(s)return s;}return null;};
const ruler=c=>{try{return window.__t152&&window.__t152.rulerOf(c)||null;}catch(e){return null;}};
/* tip: lord | hanci | tuccar */
function kim(tip,c){const kul=SEHIR_KULTUR(c);if(tip==='lord'){const R=ruler(c),E=CITY_EK[c];return {tip,c,R,key:'l:'+(R?R.id:c),ad:E.lord,un:E.unvan,p:{tip:'lord',kul,seed:c+'lord'}};}
 if(tip==='hanci')return {tip,c,key:'h:'+c,ad:HANLAR[c][1],un:'Hancı · '+HANLAR[c][0],p:{tip:'hanci',kul,seed:c+'hanci'}};
 return {tip,c,key:'t:'+c,ad:window.__es63?window.__es63.tucAd(c):'Yaşlı tüccar',un:'Yaşlı tüccar · '+(CITIES[c]||{}).ad,p:{tip:'tuccar',kul,yas:66,seed:c+'tuc63'}};}
const H=w=>{const d=D();return d.k[w.key]=d.k[w.key]||{n:0,son:-99};};
const iliski=w=>w.tip==='lord'?(S.lordIliski||{})[w.c]||0:100;
/* sıradaki sahne */
function sirada(w){const d=D(),h=d.k[w.key]||{n:0},C=coz();
 if(w.tip!=='lord'){if(d.sah[w.tip]&&d.sah[w.tip]!==w.c)return null;return C[w.tip][h.n]||null;}
 let g=h.hal;if(!g){const say=HAL.map(x=>Object.values(d.k).filter(k=>k.hal===x).length),en=Math.min(...say);if(en===0){let B=HAL.filter((x,i)=>say[i]===0);
  /* şakacı hâl ağırbaşlı bir hükümdara en son verilir, Kanuni'ye hiç */
  if(w.R&&(B.length>1||/Süleyman/.test(w.ad)))B=B.filter(x=>x!=='sen');g=B.length?B[hs(w.key)%B.length]:null;}}
 if(g){const s=C[g].find(x=>!(h.gor||[]).includes(x.id));if(s&&iliski(w)>=ILK[s.a])return s;if(s&&s.a)return {dar:ILK[s.a]};}
 return C.genel.find(x=>!d.gl[x.id]&&x.a<=h.n)||null;}
function durum(tip,c,uz){if(tip!=='lord'&&!uz&&window.__es63)return {ac:1,m:window.__es63.not(tip,c)};const w=kim(tip,c),h=D().k[w.key];if(h&&h.sahne)return {ac:1,m:'Yarım kalan sohbete dön'};if(h){const k=ARA-(S.gun-h.son);if(k>0)return {ac:0,m:k+' gün sonra'};}
 const s=sirada(w);if(!s)return h||tip==='lord'?{ac:0,m:'Şimdilik söylenecek söz bitti'}:null;if(s.dar)return {ac:0,m:`İlişki ${s.dar} olunca açılır`};return {ac:1,m:!h?'Karşılıklı, uzun uzun':h.n>=2?'Eski dostunla otur':'Kaldığınız yerden'};}
/* hükümdara "lord" denmez */
const HK={'':'',um:'ım',un:'ın',u:'ı',dan:'dan'};
function yaz(x,w){let t=String(x||'').replace(/\{ben\}/g,S.ad||'yolcu').replace(/\{sehir\}/g,(CITIES[w.c]||{}).ad||'');if(w.R)t=t.replace(/([Ll])ord(um|un|u|dan)?(?![a-zçğıöşü])/g,(m,l,e)=>(l==='L'?'Hükümdar':'hükümdar')+HK[e||'']);
 try{const A=window.__ag166,kd=A.agizKod(w.p.kul);if(w.tip!=='lord'&&kd!=='osm'&&kd!=='arap')t=A.kulturle(t,kd);}catch(e){}return t;}
const not=(h,b,m,d)=>{h.log.push({b,m,d:d||0});};
const yeniMi=x=>!D().gl['s'+hs(x)],sec1=L=>{const A=(L||[]).filter(yeniMi);if(!A.length)return '';const x=A[Math.floor(Math.random()*A.length)];D().gl['s'+hs(x)]=1;return x;};
function basla(w){const h=H(w),d=D();if(h.sahne)return true;const s=sirada(w);if(!s||s.dar||S.gun-h.son<ARA)return false;
 if(w.tip==='lord'){if(HAL.includes(s.g))h.hal=s.g;}else d.sah[w.tip]=w.c;
 d.gl[s.id]=1;h.gor=(h.gor||[]).concat(s.id);h.sahne={id:s.id,i:0,top:0};h.log=[];const a=sec1(window.SB_AC[w.tip][Math.min(2,h.n)]);if(a&&s.n[0].h[0][0]!==2)not(h,0,yaz(a,w));if(w.tip!=='lord'&&window.__dd99){const x=window.__dd99.soyle(w.tip==='hanci'?'h':'t',w.key,w.c);if(x)not(h,0,yaz(x.m,w));}bolumAc(w);return true;}
const bolum=h=>{const s=h.sahne&&bul(h.sahne.id);return s?s.n[h.sahne.i]:null;};
function bolumAc(w){const h=H(w),b=bolum(h);if(b)b.h.forEach(([a,m])=>not(h,a,yaz(m,w)));}
function sec(w,i){const h=H(w),b=bolum(h),o=b&&b.o[i];if(!o)return null;const s=h.sahne,sn=bul(s.id);not(h,1,yaz(o.t,w));not(h,0,yaz(o.k,w),o.p);s.top+=o.p;s.i++;
 if(s.top<=-5||s.i>=sn.n.length){bitir(w);return o;}bolumAc(w);return o;}
function bitir(w){const h=H(w),top=h.sahne.top,kot=top<=-5,kademe=Math.min(2,h.n);h.sahne=null;h.n++;h.son=S.gun;let m='';
 if(kot)not(h,2,`${w.ad} konuşmayı kısa kesti.`);else{const v=sec1(window.SB_VEDA[kademe]);if(v)not(h,0,yaz(v,w));}
 try{kazan('hitabet',6);}catch(e){}
 if(w.tip==='lord'){const n=cl(Math.round(top/3),-4,8),L=S.lordIliski=S.lordIliski||{},o=L[w.c]||0;L[w.c]=cl(o+n,-100,100);try{kazan('siyaset',4);if(!kot&&top>=12)itibarEkle(5);}catch(e){}const f=L[w.c]-o;m=f?`🤝 İlişki ${f>0?'+':'−'}${Math.abs(f)} (${Math.round(L[w.c])})`:'🤝 İlişki değişmedi';}
 else if(w.tip==='tuccar'){try{kazan('ticaret',5);}catch(e){}m='⚖ Ticaretin tecrübesini dinledin';}else m='🗣 Hitabetin gelişti';
 not(h,2,m);}

/* ---- ekran ---- */
/* biçim yazışma ekranından alınır; o dosya daha sonra yüklendiği için ilk açılışta kurulur */
let bic=0;function bicim(){if(bic)return;const a=[...document.querySelectorAll('style')].find(x=>x.textContent.indexOf('#fl54[hidden]')>=0);if(!a)return;bic=1;const st=document.createElement('style');st.textContent=a.textContent.replace(/#fl54/g,'#sb63')+'#sb63 header .fy{width:58px;height:68px}';document.head.appendChild(st);}
const el=document.createElement('div');el.id='sb63';el.className='yy';el.hidden=true;document.body.appendChild(el);let AC=null,bek=0;
const acik=()=>!el.hidden,BATI={ven:1,ita:1,alm:1,fra:1,leh:1,mos:1};
const REN={lord:'#c9a24a',hanci:'#d9824a',tuccar:'#8bb27a'},FON=w=>w.tip==='lord'?(BATI[w.p.kul]?'salon_bati':'divan'):w.tip==='hanci'?'han':'liman';
const yuz=(w,r)=>portre(Object.assign({},w.p,{ruh:r||'notr',uid:'sb'+hs(w.key)}));
function kapat(){clearTimeout(bek);AC=null;el.hidden=true;el.innerHTML='';kaydet();render();}
/* lordla konuşmanın konuları (oyun_79): cevap bekleyen soru varsa cevaplar, yoksa konu düğmeleri */
function lordAlt(w){const Q=window.__sy79.sor();if(Q)return Q.map((x,i)=>`<button data-f="sor" data-i="${i}" class="op">${esc(x[0])}</button>`).join('');return `<div class="kn79">${window.__sy79.konular(w).map(k=>`<button data-f="kn" data-k="${esc(k[0])}">${esc(k[1])}<small>${esc(k[2]||'')}</small></button>`).join('')}<button data-f="kapat">Müsaadenizle<small>yanından ayrıl</small></button></div>`;}
function ciz(o){o=o||{};if(!AC)return;const w=AC,h=H(w),b=bolum(h),L=o.gizle?h.log.slice(0,-o.gizle):h.log,ts=['Yeni tanıştınız','Tanıdık','Eski dost'][Math.min(2,h.n)];
 el.innerHTML=`<header><button data-f="kapat" class="ge" aria-label="Geri">‹</button><span class="fy">${yuz(w,o.ruh)}</span><div><b>${esc(w.ad)}</b><small>${esc(w.un)}</small><small>${ts}</small></div>${w.tip==='lord'?`<strong>🤝 ${Math.round(iliski(w))}</strong>`:''}</header>${window.__fon68.html({yer68:w.tip==='lord'?'lord':w.tip==='hanci'?'han':'tuccar'})}<div class="boy68">${window.__boy68.tam(yuz(w,o.ruh))}</div><main>${window.__boy68.son(L).map(x=>x.b===2?`<p class="an">${esc(x.m)}</p>`:`<div class="b ${x.b?'sen':'o'}"><p>${esc(x.m)}</p></div>`).join('')}${o.gizle?'<div class="b o yz"><span></span><span></span><span></span></div>':''}</main><footer>${o.gizle?'<p class="nt">…</p>':b?b.o.map((x,i)=>({x,i})).sort((p,q)=>hs(w.key+p.x.t)-hs(w.key+q.x.t)).map(({x,i})=>`<button data-f="sec" data-i="${i}" class="op">${esc(yaz(x.t,w))}</button>`).join(''):w.tip==='lord'&&window.__sy79&&!window.__sl79?lordAlt(w):'<button data-f="kapat" class="go">Yanından ayrıl</button>'}</footer>`;
 el.style.setProperty('--fr',REN[w.tip]);el.style.setProperty('--ff',`url(kart/mekan/${FON(w)}.jpg)`);const m=el.querySelector('main');m.scrollTop=m.scrollHeight;}
function akit(n,ruh){clearTimeout(bek);const w=AC,ad=()=>{if(AC!==w)return;if(n<=0){ciz({ruh});return;}ciz({gizle:n,ruh});bek=setTimeout(()=>{n--;ad();},Math.min(1500,450+String((H(w).log.slice(-n)[0]||{}).m||'').length*7));};ad();}
function ac(tip,c,uz){/* lordla konuşmanın ekranı oyun_79_salon'dur; burası yalnız uzun sohbet (uz) */if(tip==='lord'&&window.__sl79&&!uz)return window.__sl79.ac();if(tip!=='lord'&&!uz&&window.__es63)return window.__es63.ac(tip,c);if(window.__gd71&&window.__gd71.kesti({lord:'l:',hanci:'h:',tuccar:'t:'}[tip]+c))return true;const w=kim(tip,c),h=H(w),yarim=!!h.sahne;if(tip==='lord'&&window.__sy79&&!window.__sl79){if(!window.__sy79.kabul(c)){render();window.__sy79.katip(c);return true;}window.__sy79.bitir();if(!h.sahne){h.log=[];const v=(S.lordIliski||{})[c]||0;not(h,0,window.__sy79.emanet()?'Koynunda bir şey taşıyorsun, elin hep orada. Söyle bakalım.':h.n?(v>=30?'Gel, otur. Bugün ne konuşuyoruz?':'Yine sen. Dinliyorum.'):'Yaklaş. Adını duydum, sesini duymadım. Ne istiyorsun?');}}
 else if(!basla(w)){render();return false;}bicim();AC=w;el.hidden=false;akit(yarim?0:h.log.length);kaydet();return true;}
el.addEventListener('click',ev=>{ev.stopPropagation();const b=ev.target.closest('[data-f]');if(!AC)return;if(!b){if(el.querySelector('.yz')){clearTimeout(bek);ciz();}return;}
 if(b.dataset.f==='kapat')return kapat();
 if(b.dataset.f==='kn'||b.dataset.f==='sor'){const w=AC,h=H(w),k=b.dataset.k;if(k==='uzun'){h.log=[];if(basla(w)){kaydet();akit(h.log.length);}return;}if(b.dataset.f==='kn')h.log=[];const L=k?window.__sy79.konu(w,k):window.__sy79.sorCevap(+b.dataset.i);if(!L)return;L.forEach(x=>not(h,x[0],yaz(x[1],w)));kaydet();akit(L.filter(x=>x[0]!==1).length);return;}if(b.dataset.f==='sec'){const h=H(AC),n0=h.log.length,o=sec(AC,+b.dataset.i);if(!o)return;kaydet();akit(h.log.length-n0-1,o.p>=3?'mutlu':o.p<0?'kizgin':'notr');}},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&acik())kapat();});
{const f=render;render=function(){if(acik()&&S&&S.ekran!=='oyun'){clearTimeout(bek);AC=null;el.hidden=true;}return f.apply(this,arguments);};}

/* ---- girişler ---- */
const ogr=()=>!!(S.rp229z&&!S.rp229serbest);
function dugme(tip,ad){const x=durum(tip,S.sehir);return x?`<button class="chip" data-a="krl" data-t="sb63" data-k="${tip}" ${x.ac&&!S.aktif?'':'disabled'}>${ad}<small>${x.m}</small></button>`:'';}
{const f=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='sb63'){if(S.aktif||ogr())return true;const c=S.sehir,R=ruler(c),x=durum(d.k,c);if(d.k==='lord'&&window.__sy79){ac('lord',c);return true;}if(d.k==='lord'&&(!(nam()>=1||S.kabulIzin&&S.kabulIzin[c]===S.gun)||R&&nam()<R.nam))toast(R&&nam()>=1?`${R.ad} seninle oturup konuşmak için daha çok nam ister.`:'Lord seni henüz tanımıyor; önce nam kazan.');else if(!x||!x.ac)toast('💬 '+(x?x.m:'Burada konuşacak kimse yok'));else ac(d.k,c);return true;}return f.apply(this,arguments);};}
PANEL_EK.push({k:'tuccar',yer:'donustur',f:(k,h)=>{try{if(ogr()||typeof h!=='string')return h;const i=h.indexOf('<button class="chip" data-a="sohbet"');return i<0?h:h.slice(0,i)+dugme('tuccar','💬 Yaşlı tüccarla otur')+h.slice(i);}catch(e){return h;}}});
{const f=hanciKonusHTML;hanciKonusHTML=function(){let h=f.apply(this,arguments);try{if(ogr())return h;const b=dugme('hanci','💬 Otur, uzun uzun konuş');if(b&&S.hanciKonus){const i=h.lastIndexOf('<button class="go" data-a="hanciKapat"');if(i>=0)h=h.slice(0,i)+'<div class="chips">'+b+'</div>'+h.slice(i);}}catch(e){}return h;};}
window.__sb63={ac,kapat,acik,kim,H,sirada,durum,basla,sec,bolum,coz,D};
})();
