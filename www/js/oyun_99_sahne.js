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
var E={"kutuphane":["mekan/kutuphane",1100,619,449,317,425,246,655,374],"cadir":["mekan/cadir",1100,618,372,302,491,305,620,372],"meyhane":["mekan/meyhane",1100,618,70,357,327,232,300,391],"pazar":["mekan/pazar",1100,618,0,393,251,225,190,425],"sarraf_osm":["yer/sarraf_osm",1100,619,202,297,500,322,410,416],"sarraf_alm":["yer/sarraf_alm",1100,619,298,242,633,377,500,410],"sarraf_ven":["yer/sarraf_ven",1100,619,164,250,712,369,420,447],"sarraf_fra":["yer/sarraf_fra",1100,619,203,274,601,345,520,416],"sarraf_mos":["yer/sarraf_mos",1100,619,295,259,594,360,500,447],"sarraf_saf":["yer/sarraf_saf",1100,619,242,305,543,314,520,452],"sarraf_leh":["yer/sarraf_leh",1100,619,268,248,661,371,520,408],"sarraf_ita":["yer/sarraf_ita",1100,619,256,276,622,343,500,433],"sarraf_kir":["yer/sarraf_kir",1100,619,282,241,502,378,480,412],"fal":["mekan/fal",1100,619,421,322,419,278,600,385],"satranc":["mekan/satranc",1100,619,406,316,453,256,640,345],"isyan":["arka/s_isyan_cadiri",756,1344,219,450,299,295,372,482],"ors_alm":["yer/demirci_alm",1100,619,540,455,247,164,672,466],"ors_osm":["yer/demirci_osm",1100,619,531,466,220,153,655,476],"kuyu":["arka/s_kuyu",756,1344,185,548,379,251,375,565],"degirmen":["arka/s_degirmen",756,1344,214,599,348,155,385,612],"kar":["arka/kar",720,1280,532,984,188,238,610,1020],"orman":["arka/orman",720,1280,424,842,296,390,585,965],"harabe":["arka/harabe",720,1280,531,1000,189,207,620,1045],"carsi":["arka/carsi",720,1280,465,1022,255,258,600,1115]};
var YERLI={'arka/s_isyan_cadiri':'isyan'};Object.keys(E).forEach(function(k){if(!/^ors|^carsi|^isyan/.test(k))YERLI[E[k][0]]=k;});
/* mekân → [eşya, büyüklük, kişiye göre yana kayma (figür eni)] */
var KOY={'arka/s_demirhane':['ors_osm',.8,-.12],'arka/han':['meyhane',1.05,0],'arka/s_han_bati':['meyhane',1.05,0],'mekan/meyhane2':['meyhane',1.05,0],'arka/carsi':['pazar',1.25,0],'arka/s_pazar_bati':['carsi',1.1,.2],'yer/pazar_ven':['carsi',1.1,.2],'yer/pazar_ita':['carsi',1.1,.2],'yer/pazar_mos':['carsi',1.1,.2],'yer/pazar_leh':['carsi',1.1,.2],'arka/koy':['carsi',1.05,.2],'arka/s_ipli_koy':['carsi',1.05,.2],'arka/s_kamp_gece':['carsi',1.05,.2]};
'osm alm fra ita kir leh mos saf ven'.split(' ').forEach(function(k){KOY['yer/dik_sokak_'+k]=['carsi',1.05,.2];});
/* taht: kişinin arkasına gelecek yer [en, boy, tahtın orta x'i, sayvanın üstü y, büyütme] */
var TAHT={'mekan/harem':[1100,619,632,196,1.45],'arka/s_saray_bati':[756,1344,268,405,1.6]};
var HUK=/^(01_|16_|18_|19_|20_|21_|22_|47_|62_|69_|7[1-9]_|8[0-9]_|9[0-7]_)/;
var cl=function(x,a,b){return Math.max(a,Math.min(b,x));},hs=function(s){var h=7,i;for(i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;return h;};
/* kuşbakışı pazar resminin önünde kişi havada duruyordu: konuşmada pazarın içi görünür */
var YERINE={'yer/pazar_osm':'mekan/pazar','yer/pazar_saf':'mekan/pazar','yer/pazar_kir':'mekan/pazar','yer/pazar_alm':'arka/s_pazar_bati','yer/pazar_fra':'arka/s_pazar_bati'};
function sec(b,k,hik){var o={b:YERINE[b]||b,on:'',koy:null,taht:0};
 if(hik&&HUK.test(k)&&/^arka\/s_saray_(dogu|bati)$/.test(b)){/* hikâyede sarayda hükümdar hep taht odasındadır */o.taht=1;o.b=/dogu/.test(b)?'mekan/harem':b;return o;}
 if(/^arka\/s_saray_(dogu|bati)$/.test(b)&&!hik){var g=0;try{g=Math.floor(S.gun/3);}catch(e){}var h=HUK.test(k),n=(hs(k)+g)%(h?3:2);
  if(h&&n===0){o.taht=1;o.b=/dogu/.test(b)?'mekan/harem':b;return o;}
  if(n===(h?1:0))o.b='mekan/kutuphane';else if(!h&&g%2)o.koy=['cadir',1,0];return o.b===b?o:tak(o);}
 return tak(o);}
function tak(o){if(YERLI[o.b])o.on=YERLI[o.b];else if(KOY[o.b]){o.koy=KOY[o.b];if(o.b==='arka/s_demirhane')try{if(!/^(osm|saf|kir)$/.test(SEHIR_KULTUR(S.sehir)))o.koy=['ors_alm'].concat(o.koy.slice(1));}catch(e){}}return o;}
/* ---- mekânın ışığı ---- */
var IS={},bk=0;function isik(b){if(IS[b])return IS[b];var o=IS[b]={h:0},i=new Image();i.onload=function(){try{var c=document.createElement('canvas');c.width=8;c.height=8;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(i,0,0,8,8);var d=x.getImageData(0,0,8,8).data,T=[[0,0,0],[0,0,0]];
  for(var p=0;p<48;p++)for(var j=0;j<3;j++)T[p%8<4?0:1][j]+=d[p*4+j]/24/255;var L=T.map(function(a){return a[0]*.3+a[1]*.59+a[2]*.11+.001;}),or=(L[0]+L[1])/2;o.g=cl(.74+or*.72,.78,1.04);
  o.t=T.map(function(a,n){var y=cl(1+(L[n]-or)*.9,.88,1.12);return a.map(function(v){return +(o.g*y*(1+.3*(v/L[n]-1))).toFixed(3);});});o.h=1;yerles();}catch(e){o.h=2;}};i.onerror=function(){delete IS[b];};i.src='kart/'+b+'.jpg';return o;}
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
 if(e&&k){var src='kart/on/'+(o.on||o.koy[0])+'.webp';if(!on){on=document.createElement('img');on.className='on99';on.alt='';on.decoding='sync';on.onerror=function(){this.style.display='none';};y.appendChild(on);}if(on.getAttribute('src')!==src){on.style.display='';on.setAttribute('src',src);}
  y.style.setProperty('--l99',Math.round(-qx-12)+'px');y.style.setProperty('--w99',Math.round(W+24)+'px');var hh=w*e[6]/e[5],ka=Math.max(8,alt+40-u);on.style.cssText='left:'+(x-qx).toFixed(1)+'px;top:'+(u-qy).toFixed(1)+'px;width:'+w.toFixed(1)+'px;height:'+hh.toFixed(1)+'px;translate:'+(on.style.translate||'none')+';--b:'+Math.round(ka)+'px;'+(o.koy&&isik(o.b).h===1?'filter:brightness('+isik(o.b).g.toFixed(2)+');':'');}
 else if(on)on.remove();
 if(k){var l=isik(o.b);if(l.h===1){g.style.filter='brightness('+l.g.toFixed(2)+') drop-shadow(0 6px 14px #000a)';if(window.__cp99&&__cp99.isik)__cp99.isik({a:l.t[0],b:l.t[1],titre:/han|meyhane|demir|kamp|cadir|kutuphane|fal/.test(o.b)?.035:0});}}
}
function yerles(){try{var L=document.querySelectorAll('.fon68');for(var i=0;i<L.length;i++)bir(L[i]);}catch(e){if(window.console)console.error('sh99',e);}}
var G=new MutationObserver(function(L){for(var i=0;i<L.length;i++){var m=L[i],a=[].slice.call(m.addedNodes);if(a.some(function(x){return x.nodeType===1&&!/^(on99|cp99|drn98)/.test(x.className||'')&&x.id!=='cp99';})){yerles();if(window.__dr98)__dr98.iste();return;}}});
[document.getElementById('app')].concat(['fl54','sb63','sl79'].map(function(i){return document.getElementById(i);})).forEach(function(e){if(e)G.observe(e,{childList:true,subtree:true});});
addEventListener('resize',function(){requestAnimationFrame(yerles);});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(yerles);
var st=document.createElement('style');st.textContent='.boy68:has(>.bdn99)>.on99{position:absolute;z-index:3;max-width:none!important;max-height:none!important;pointer-events:none;-webkit-mask-image:linear-gradient(#000 var(--b),#0000 var(--b));mask-image:linear-gradient(#000 var(--b),#0000 var(--b))}'+/* kişi ve eşya birlikte aşağıya doğru karanlığa karışır; eşyanın içinden kişi görünmez */'.boy68:has(>.on99)::after{content:"";position:absolute;z-index:4;left:var(--l99);width:var(--w99);top:78%;bottom:-56px;background:linear-gradient(#0b070500,#0b0705 calc(100% - 58px));pointer-events:none}'+
'#fl54.yy main,#sb63.yy main,#sl79.yy main{z-index:4!important}.fon68[data-f99]::after{background:linear-gradient(#0b070599,#0b070500 16%,#0b070500 calc(var(--k99) - 60px),#0b0705a6 var(--k99),#0b0705 var(--a99))}html body .fon68[data-r99]{background-color:#0b0705}';document.head.appendChild(st);
window.__ks99={yerles:yerles,E:E,sec:sec};
})();
