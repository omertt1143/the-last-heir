/* KATMANLI KONUŞMA SAHNESİ (Ömer, 27 Aralık: canlı portreler derinlikli mekânlara, "masa başında tahtında gibi"): window.__ks99
   Sıra: arkada mekân (.fon68), ortada kişi (.boy68), önde eşya (.boy68>.on99). Yalnız görünüştür, kural içermez.
   • Eşya mekânındır, kişinin değil. Resimler kart/on/<ad>.webp, oyunun kendi mekân resimlerinden kesildi (kaynak/gorsel/onesya/).
   • Eşya zaten mekân resminin içindeyse (YERLI) resim, kişi tam o masanın arkasında kalacak yere kaydırılır; eşya aynı yerin üstüne basılır.
     Değilse (KOY) eşya kişinin önüne konur. Eşyası olmayan mekânda kişi yalnız durur.
   • Hükümdar bir gün tahtının önünde, bir gün masa başında, bir gün salonda karşılar (sec); aynı üç gün içinde değişmez.
   • Kişinin ışığı mekân resminin renginden gelir (isik). Kayma oyun_98_derinlik'tedir (kisiBul). */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!document.head||window.__ks99||!window.__boy68||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
/* ad: [mekân resmi, en, boy, eşyanın resimdeki x,y,en,boy, kişinin durduğu x, masanın arka kenarı y] */
var E={"kutuphane":["mekan/kutuphane",1100,619,449,317,425,246,655,374],"cadir":["mekan/cadir",1100,618,372,302,491,305,620,372],"meyhane":["mekan/meyhane",1100,618,70,357,327,232,300,391],"pazar":["mekan/pazar",1100,618,0,393,251,225,190,425],"sarraf_osm":["yer/sarraf_osm",1100,619,202,297,500,322,410,416],"sarraf_alm":["yer/sarraf_alm",1100,619,298,242,633,377,500,410],"sarraf_ven":["yer/sarraf_ven",1100,619,164,250,712,369,420,447],"sarraf_fra":["yer/sarraf_fra",1100,619,203,274,601,345,520,416],"sarraf_mos":["yer/sarraf_mos",1100,619,295,259,594,360,500,447],"sarraf_saf":["yer/sarraf_saf",1100,619,242,305,543,314,520,452],"sarraf_leh":["yer/sarraf_leh",1100,619,268,248,661,371,520,408],"sarraf_ita":["yer/sarraf_ita",1100,619,256,276,622,343,500,433],"sarraf_kir":["yer/sarraf_kir",1100,619,282,241,502,378,480,412],"fal":["mekan/fal",1100,619,421,322,419,278,600,385],"satranc":["mekan/satranc",1100,619,406,316,453,256,640,345],"isyan":["arka/s_isyan_cadiri",756,1344,219,450,299,295,372,482],"ors_alm":["yer/demirci_alm",1100,619,540,455,247,164,672,466],"ors_osm":["yer/demirci_osm",1100,619,531,466,220,153,655,476],"kuyu":["arka/s_kuyu",756,1344,185,548,379,251,375,565],"degirmen":["arka/s_degirmen",756,1344,214,599,348,155,385,612],"kar":["arka/kar",720,1280,532,984,188,238,610,1020],"orman":["arka/orman",720,1280,424,842,296,390,585,965],"harabe":["arka/harabe",720,1280,531,1000,189,207,620,1045],"ziyafet":["mekan/salon_bati",1100,469,0,233,377,236,262,326],"fici":["mekan/liman",1100,467,0,321,376,146,100,364],"ev_osm":["yer/ev_osm",1100,619,482,417,173,189,565,466],"ev_alm":["yer/ev_alm",1100,619,667,378,238,231,772,412],"sini":["yer/ev_kir",1100,619,415,417,264,176,628,458],"ev_mos":["yer/ev_mos",1100,619,293,355,304,241,540,398],"ev_leh":["yer/ev_leh",1100,619,690,377,391,242,930,430],"tezgah":["cizim/tezgah",705,470,58.5,165.7,588,256.4,385.5,226.8],"mazgal":["cizim/mazgal",705,470,0,178.9,705.6,158.8,409.5,237.6],"cit":["cizim/cit",705,470,37.3,167.9,629.3,220.2,399,207],"kamp":["cizim/kamp",682,454,49.2,160.7,524.1,197.6,316.1,232],"carsi":["arka/carsi",720,1280,465,1022,255,258,600,1115]};
var YERLI={'arka/s_isyan_cadiri':'isyan'};Object.keys(E).forEach(function(k){if(!/^ors|^carsi|^isyan|^mazgal|^tezgah|^cit|^kamp/.test(k))YERLI[E[k][0]]=k;});
/* mekân → [eşya, büyüklük, kişiye göre yana kayma (figür eni)] */
var KOY={'arka/s_demirhane':['ors_osm',.8,-.12],'arka/han':['tezgah',1,0],'arka/s_han_bati':['tezgah',1,0],'mekan/meyhane2':['tezgah',1,0],'arka/carsi':['pazar',1.25,0],'arka/s_pazar_bati':['carsi',1.1,.2],'mekan/harem':['sini',1.1,0],'mekan/eglence':['sini',1.1,0],'yer/ev_saf':['sini',1.1,0],'yer/ev_fra':['ev_alm',1.15,0],'yer/ev_ita':['ev_alm',1.15,0],'yer/ev_ven':['ev_alm',1.15,0],'arka/tersane':['fici',1.25,0],'arka/koy':['cit',.8,0],'arka/s_ipli_koy':['cit',.8,0],'arka/s_kamp_gece':['kamp',1,0],'mekan/ordugah':['kamp',1,0],'arka/pazar_ita':['carsi',1.1,.2],'arka/pazar_leh':['carsi',1.1,.2],'arka/pazar_mos':['fici',1.25,0]};
'osm alm fra ita kir leh mos saf ven'.split(' ').forEach(function(k){KOY['yer/dik_sokak_'+k]=['carsi',1.05,.2];KOY['yer/liman_'+k]=['fici',1.25,0];KOY['yer/kapi_'+k]=KOY['yer/saray_'+k]=['mazgal',1.1,0];});
/* kuşbakışı şehir: kişi surun üstünde, mazgalın ardındadır */
['arka/kale_top','arka/kale_duel','arka/gece_kale','mekan/kale_avlu'].forEach(function(b){KOY[b]=['mazgal',1.1,0];});
/* taht: kişinin arkasına gelecek yer [en, boy, tahtın orta x'i, sayvanın üstü y, büyütme] */
var TAHT={'mekan/harem':[1100,619,632,196,1.45],'arka/s_saray_bati':[756,1344,268,405,1.6]};
var HUK=/^(01_|16_|18_|19_|20_|21_|22_|47_|62_|69_|7[1-9]_|8[0-9]_|9[0-7]_)/;
var cl=function(x,a,b){return Math.max(a,Math.min(b,x));},hs=function(s){var h=7,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
/* kuşbakışı pazar resminin önünde kişi havada duruyordu: konuşmada pazarın içi görünür */
var YERINE={/* göz hizasından çizimler (Ömer, 27 Aralık) */'yer/pazar_ita':'arka/pazar_ita','yer/pazar_mos':'arka/pazar_mos','yer/pazar_leh':'arka/pazar_leh','yer/kapi_osm':'arka/kapi_dogu','yer/kapi_kir':'arka/kapi_dogu','yer/kapi_alm':'arka/kapi_bati','yer/kapi_fra':'arka/kapi_bati','yer/kapi_ita':'arka/kapi_bati','yer/kapi_leh':'arka/kapi_bati','yer/kapi_saf':'arka/kapi_saf','yer/kapi_mos':'arka/kapi_mos','yer/kapi_ven':'arka/kapi_ven','yer/pazar_osm':'mekan/pazar','yer/pazar_saf':'mekan/pazar','yer/pazar_kir':'mekan/pazar','yer/pazar_alm':'arka/s_pazar_bati','yer/pazar_fra':'arka/s_pazar_bati'};
function sec(b,k,hik){/* hikâye kadınlarının elinde kendi eşyası var, önüne masa konmaz (oyun_99_kadin) */if(/^x_kd_/.test(k))return {b:YERINE[b]||b,on:'',koy:null,taht:0};/* Venedik pazarı kuşbakışıydı: rıhtımda baharat tezgâhı */if(b==='yer/pazar_ven')return {b:'yer/liman_ven',on:'',koy:['pazar',1.25,0]};var o={b:YERINE[b]||b,on:'',koy:null,taht:0};
 if(hik&&HUK.test(k)&&/^arka\/s_saray_(dogu|bati)$/.test(b)){/* hikâyede sarayda hükümdar hep taht odasındadır */o.taht=1;o.b=/dogu/.test(b)?'mekan/harem':b;return o;}
 if(/^arka\/s_saray_(dogu|bati)$/.test(b)&&!hik){var g=0;try{g=Math.floor(S.gun/3);}catch(e){}var h=HUK.test(k),n=(hs(k)+g)%(h?3:2);
  if(h&&n===0){o.taht=1;o.b=/dogu/.test(b)?'mekan/harem':b;return o;}
  if(n===(h?1:0))o.b='mekan/kutuphane';else if(/bati/.test(b)&&(h||g%2))o.koy=['ziyafet',1,0];else if(!h&&g%2)o.koy=['cadir',1,0];return o.b===b?o:tak(o);}
 return tak(o);}
function tak(o){if(YERLI[o.b])o.on=YERLI[o.b];else if(KOY[o.b]){o.koy=KOY[o.b];if(o.b==='arka/s_demirhane')try{if(!/^(osm|saf|kir)$/.test(SEHIR_KULTUR(S.sehir)))o.koy=['ors_alm'].concat(o.koy.slice(1));}catch(e){}}return o;}
/* ---- mekânın ışığı ---- */
var IS={},bk=0;function isik(b){if(IS[b])return IS[b];var o=IS[b]={h:0},i=new Image();i.onload=function(){try{var c=document.createElement('canvas');c.width=8;c.height=8;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,8,8);var d=x.getImageData(0,0,8,8).data,T=[[0,0,0],[0,0,0]];
  for(var p=0;p<48;p++)for(var j=0;j<3;j++)T[p%8<4?0:1][j]+=d[p*4+j]/24/255;var L=T.map(function(a){return a[0]*.3+a[1]*.59+a[2]*.11+.001;}),or=(L[0]+L[1])/2;o.g=cl(.74+or*.72,.78,1.04);
  o.t=T.map(function(a,n){var y=cl(1+(L[n]-or)*.9,.88,1.12);return a.map(function(v){return +(o.g*y*(1+.3*(v/L[n]-1))).toFixed(3);});});o.h=1;yerles();}catch(e){o.h=2;}};i.onerror=function(){delete IS[b];};i.src='kart/'+b+'.jpg';return o;}
/* ---- vakit (Ömer, 27 Aralık: "saate göre ışık") ----
   Oyunda saat yoktur; günün vakti gün sayısından çıkar, o gün her yerde aynıdır: yarısı gündüz, dörtte biri akşam, dörtte biri gece. Yolda vakti harita söyler (__gece37). Yalnız görünüştür.
   Resmin üstüne çarpma katmanı (.vk99) gelir; ocak, kandil ve mumun çevresi aydınlık kalır. Kendisi gece çizilmiş resimlere dokunulmaz. Pazar ve ibadethane gece açılmaz, orada en geç akşamdır. */
var GECE=/gece|mahzen|cete_ini|sokak|casus|kuyu|isyan|yakala|sonuc|yazma|mekan\/fal|kervan_kis|bozkir/,ACIK=/^arka\/(pazar_|kapi_|koy|orman|col|kar|harabe|avlu|carsi|han|kale|tersane|turnuva|arena|s_(pazar|ipli|kestane|kopru|dikili|gozcu|tasci))|^yer\/(kapi|liman|pazar|saray|dik_arena|arena)|^mekan\/(cami|liman|ordugah|sehir|kale)/;
/* eşyanın üstündeki mum: [eşya, resimdeki x, y] */
var MUM={kutuphane:[577,335],cadir:[491,310],tezgah:[482.4,207],ziyafet:[209,232]};
function vakit(b){if(GECE.test(b)||typeof S==='undefined'||!S||typeof CFG!=='undefined'&&CFG.fx==='d')return 0;var v;if(S.aktif||S.mod==='dunya'){try{v=__gece37().k>.55?2:__gece37().k>.05?1:0;}catch(e){v=0;}}else{v=hs('vakit'+(S.gun||0))%8;v=v<4?0:v<6?1:2;}if(window.__ks99&&__ks99.vakitSabit!=null)v=__ks99.vakitSabit;return v===2&&/pazar|carsi|cami|kilise|ibadet/.test(b)?1:v;}
var RENK=[null,{i:[232,190,158],d:[244,186,140]},{i:[116,112,140],d:[78,98,150]}];
function karart(f,b,R,W,H,mum){var v=vakit(b),e=f.querySelector(':scope>.vk99');if(!v){if(e)e.remove();return {v:0};}
 if(!e){e=document.createElement('i');e.className='vk99';f.appendChild(e);}var a=ACIK.test(b),c=RENK[v][a?'d':'i'],t=(window.DRN98||{})[b],L=[],r=R||null;
 if(!r){var im=AD_[b];if(!im){im=AD_[b]=new Image();im.onload=function(){yerles();};im.src='kart/'+b+'.jpg';}if(im.naturalWidth){var o=im.naturalWidth/im.naturalHeight,h=f.classList.contains('dik')||W>=760?Math.max(H,W/o):H*.62,w=h*o;r=[(W-w)/2,(H-h)/2,w,h];}}
 /* kuşbakışı gündüz resimlerinde güneşli çatı ateş sanılmıştı */if(r&&t&&!/^yer\/(pazar|kapi|saray|liman)/.test(b))t[5].forEach(function(q){L.push([r[0]+q[0]*r[2],r[1]+q[1]*r[3],(.22+q[2]*.42)*Math.min(r[2],r[3]*1.3)]);});if(mum)L.push([mum[0],mum[1],W*.62]);
 var s=L.map(function(q){return 'radial-gradient(circle at '+Math.round(q[0])+'px '+Math.round(q[1])+'px,rgba(255,226,178,.95),rgba(255,176,104,.5) '+Math.round(q[2]*.45)+'px,rgba(255,150,80,0) '+Math.round(q[2])+'px)';});
 s.push('linear-gradient(rgb('+c.map(function(x){return Math.round(x*(v===2?.8:.96));})+'),rgb('+c+') 60%)');s=s.join(',');if(e.__s!==s){e.__s=s;e.style.background=s;}
 return {v:v,c:c,L:L};}
var AD_={};
/* kişinin iki yanına düşen ışık: vaktin rengi + en yakın ateşin sıcağı */
function vakitIsik(t,V,cx,cy){if(!V.v)return t;var o=t.map(function(a){return a.map(function(x,j){return x*(.34+.66*V.c[j]/255);});});V.L.forEach(function(q){var dx=q[0]-cx,d=Math.hypot(dx,(q[1]-cy)*.7),g=Math.max(0,1-d/(q[2]*2.1))*(V.v===2?.4:.12),s=cl(dx/120,-1,1);[1,.7,.42].forEach(function(k,j){o[0][j]+=k*g*(.55-.45*s);o[1][j]+=k*g*(.55+.45*s);});});return o.map(function(a){return a.map(function(x){return +Math.min(V.v===2?.98:1.05,x).toFixed(3);});});}
/* ---- yerleştir ---- */
var AD=/kart\/([\w\/]+)\.jpg/;
function yaz(e,k,v){if(e.style[k]!==v&&e['__'+k]!==v){e.style[k]=v;e['__'+k]=v;}}
function bir(f){var s=f.parentElement,y=s.querySelector(':scope>.boy68'),g=y&&y.querySelector(':scope>.bdn99'),r=f.getBoundingClientRect();if(!y||r.width<200)return;
 var m=AD.exec(f.getAttribute('data-f99')||f.style.backgroundImage||'');if(!m)return;if(!f.getAttribute('data-f99'))f.setAttribute('data-f99','kart/'+m[1]+'.jpg');
 var k=g&&/boy\/(\w+)\.webp/.exec(g.getAttribute('src')||''),o=k?sec(m[1],k[1],s.classList.contains('tam68')):{b:m[1],on:'',koy:null},on=y.querySelector(':scope>.on99');
 /* translate (derinlik kayması) sayılmaz */
 var q=y.getBoundingClientRect(),tr=(y.style.translate||'0px 0px').split(' ').map(parseFloat),qx=q.left-r.left-(tr[0]||0),qy=q.top-r.top-(tr[1]||0),qw=q.width,qh=q.height,W=r.width,H=r.height,cx=qx+qw/2,K=qy+qh*(k?.735:1),alt=qy+qh,SIN=1.9*qh/340,R=null,e=null,w=0,x=0,u=0;
 if(o.on){e=E[o.on];var z=Math.max((K+18)/e[8],(W+48)/e[1],qh/372,(alt+24-K)/(e[2]-e[8]));if(z>SIN){/* geniş ekran: resim fazla büyürdü, eşya kendi boyunda öne konur */o={b:m[1],on:'',koy:[o.on,1,0]};e=null;}else{R=[cx-e[7]*z,K-e[8]*z,e[1]*z,e[2]*z];R[0]=cl(R[0],W+24-R[2],-24);w=e[5]*z;x=R[0]+e[3]*z;u=R[1]+e[4]*z;}}
 else if(o.taht){var t=TAHT[o.b],z=Math.max(t[4]*qh/340,(W+48)/t[0],(qy-8+18)/t[3],(alt+20-qy)/(t[1]-t[3]));if(z>SIN*1.25)o={b:m[1],on:'',koy:null};else{R=[cx-t[2]*z,qy-8-t[3]*z,t[0]*z,t[1]*z];R[0]=cl(R[0],W+24-R[2],-24);}}
 else if(!f.classList.contains('dik')&&k&&alt>H*.62-10){var i=1100/619,h=alt+40;if(h*i<W+48)h=(W+48)/i;R=[(W-h*i)/2,-16,h*i,h+16];}
 if(o.koy){e=E[o.koy[0]];var z2=o.koy[1]*qh/340;w=e[5]*z2;x=cx+o.koy[2]*qw-(e[7]-e[3])*z2;u=K-(e[8]-e[4])*z2;}
 if((f.getAttribute('data-b99')||m[1])!==o.b)f.style.backgroundImage='url(kart/'+o.b+'.jpg)';f.setAttribute('data-b99',o.b);f.classList.toggle('dik',/^arka\/|dik_/.test(o.b));
 if(R)R=R.map(function(v){return Math.round(v);});
 yaz(f,'backgroundSize',R?R[2]+'px '+R[3]+'px':'');yaz(f,'backgroundPosition',R?R[0]+'px '+R[1]+'px':'');
 var rs=R?R.join(','):'';if(o.on)rs+=','+(E[o.on][7]/E[o.on][1]).toFixed(3)+','+Math.min(.98,E[o.on][8]/E[o.on][2]+.06).toFixed(3);if((f.getAttribute('data-r99')||'')!==rs){if(rs)f.setAttribute('data-r99',rs);else f.removeAttribute('data-r99');}
 f.style.setProperty('--k99',Math.round(k?K+qh*.05:H*.56)+'px');f.style.setProperty('--a99',Math.round(k?alt+6:H*.64)+'px');
 var mm=e&&k&&MUM[o.on||o.koy&&o.koy[0]],zz=e?w/e[5]:1,V=karart(f,o.b,R,W,H,mm?[x+(mm[0]-e[3])*zz,u+(mm[1]-e[4])*zz]:null),vg=V.v===2?.74:V.v?.9:1;
 if(e&&k){var src='kart/on/'+(o.on||o.koy[0])+'.webp';if(!on){on=document.createElement('img');on.className='on99';on.alt='';on.decoding='sync';on.onerror=function(){this.style.display='none';};y.appendChild(on);}if(on.getAttribute('src')!==src){on.style.display='';on.setAttribute('src',src);}
  y.style.setProperty('--l99',Math.round(-qx-12)+'px');y.style.setProperty('--w99',Math.round(W+24)+'px');var hh=w*e[6]/e[5],ka=Math.max(8,alt+40-u);on.style.cssText='left:'+(x-qx).toFixed(1)+'px;top:'+(u-qy).toFixed(1)+'px;width:'+w.toFixed(1)+'px;height:'+hh.toFixed(1)+'px;translate:'+(on.style.translate||'none')+';--b:'+Math.round(ka)+'px;'+(o.koy&&isik(o.b).h===1||vg<1?'filter:brightness('+((o.koy&&isik(o.b).g||1)*vg).toFixed(2)+')'+(V.v===2?' saturate(.85)':'')+';':'');}
 else if(on)on.remove();
 if(k){var l=isik(o.b);if(l.h===1){var vt=vakitIsik(l.t,V,cx,qy+qh*.25);g.style.filter='brightness('+(l.g*(V.v===2?.72:V.v?.92:1)).toFixed(2)+') drop-shadow(0 6px 14px #000a)';if(window.__cp99&&__cp99.isik)__cp99.isik({a:vt[0],b:vt[1],titre:V.v&&V.L.length?.05:/han|meyhane|demir|kamp|cadir|kutuphane|fal/.test(o.b)?.035:0});}}
}
function yerles(){try{var L=document.querySelectorAll('.fon68');for(var i=0;i<L.length;i++)bir(L[i]);}catch(e){if(window.console)console.error('sh99',e);}}
var G=new MutationObserver(function(L){for(var i=0;i<L.length;i++){var m=L[i],a=[].slice.call(m.addedNodes);if(a.some(function(x){return x.nodeType===1&&!/^(on99|cp99|drn98|vk99)/.test(x.className||'')&&x.id!=='cp99';})){yerles();if(window.__dr98)__dr98.iste();return;}}});
[document.getElementById('app')].concat(['fl54','sb63','sl79','kd99'].map(function(i){return document.getElementById(i);})).forEach(function(e){if(e)G.observe(e,{childList:true,subtree:true});});
addEventListener('resize',function(){requestAnimationFrame(yerles);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(yerles);
var st=document.createElement('style');st.textContent='.fon68>.vk99{position:absolute;inset:0;z-index:0;mix-blend-mode:multiply;pointer-events:none}.boy68:has(>.bdn99)>.on99{position:absolute;z-index:3;max-width:none!important;max-height:none!important;pointer-events:none;-webkit-mask-image:linear-gradient(#000 var(--b),#0000 var(--b));mask-image:linear-gradient(#000 var(--b),#0000 var(--b))}'+/* kişi ve eşya birlikte aşağıya doğru karanlığa karışır; eşyanın içinden kişi görünmez */'.boy68:has(>.on99)::after{content:"";position:absolute;z-index:4;left:var(--l99);width:var(--w99);top:78%;bottom:-56px;background:linear-gradient(#0b070500,#0b0705 calc(100% - 58px));pointer-events:none}'+
'#fl54.yy main,#sb63.yy main,#sl79.yy main,#al99.yy main,#om99.yy main,#kd99.yy main{z-index:4!important}.fon68[data-f99]::after{background:linear-gradient(#0b070599,#0b070500 16%,#0b070500 calc(var(--k99) - 60px),#0b0705a6 var(--k99),#0b0705 var(--a99))}html body .fon68[data-r99]{background-color:#0b0705}';document.head.appendChild(st);
window.__ks99={vakit:vakit,vakitSabit:null,yerles:yerles,E:E,sec:sec};
})();
