/* CANLI PORTRE (Ömer, 26-27 Aralık): konuşma ekranında boydan duran kişinin yüzü canlanır, söz ağzıyla birlikte akar. window.__cp99
   Yalnız görünüştür, kural içermez. Kıyafete ve gövdeye dokunulmaz. Çizen motor oyun_99_canli_motor.js, ölçüler oyun_99_canli_veri.js (ev kıyafetleri _veri_ev.js), derinlik por/boy/derin.webp (derin_ev.webp).
   • Eve girince karşılayan eş de (.kar99>.fg99, oyun_99_evhali) aynı yolla canlanır.
   • oyun_99_boydan'ın koyduğu figür (.boy68>.bdn99) neyse onun üstüne, aynı yere tuval gelir. Figürü ya da ölçüsü olmayan kişi, "Animasyonlar" kapalı, düşük efekt, WebGL2 yok ya da resim inmedi: figür düz resim olarak durur.
   • Olay ve hikâye ekranında (.olfs) da canlıdır (Ömer, 27 Aralık: "oyundaki yerlerine ekle"). HIKAYE=0 yapılırsa orada düz resim kalır.
   • Yazı ekrana bütünüyle basılır, henüz söylenmeyen kısmı görünmez (CSS Highlight; yoksa ek düğüm). Böylece yerleşim oynamaz, oyunun yazısı değişmez.
   • render() sayfayı yeniden kurunca tuval yeni sahneye taşınır, konuşma kaldığı yerden sürer. Boş yere dokunmak sözü tamamlar; cevap düğmeleri hep çalışır.
   • Konuşma hızı: Ayarlar → Oyun (CanliPortre.hiz). Sınama kaynak/test/canli99.py. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!document.head||window.__cp99||!window.CanliPortre||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
var HIKAYE=1,VR=window.CANLI_PORTRE_VERI||{},CP=window.CanliPortre,cl=function(x,a,b){return Math.max(a,Math.min(b,x));},VUR=!!(window.CSS&&CSS.highlights&&window.Highlight);
var dis=document.createElement('div'),kutu=document.createElement('div');dis.id='cp99';dis.appendChild(kutu);dis.setAttribute('aria-hidden','true');
var p=null,yok=0,sahne=null,ad='',hazir=0,bozuk={},RUH={},yuva=null;
/* söz: es = ekrandaki yazı düğümleri, tam = bütün söz, n = söylenen harf, bas = şu an söylenen parçanın başı */
var es=[],tam='',n=0,soyler=0,sira=0;
function acik(){try{return !yok&&!(typeof CFG!=='undefined'&&(CFG.az||CFG.fx==='d'));}catch(e){return !yok;}}
/* resim + (resmin kendi saydamlığı ve derinlik karesi) = motorun beklediği maske */
var dr={};function rsm(u){return new Promise(function(o,h){var i=new Image();i.onload=function(){o(i);};i.onerror=function(){h(new Error('inmedi: '+u));};i.src=u;});}
function bulR(k){var q=/_ev\d$/.test(k)?'derin_ev':'derin';/* ev kıyafetlerinin derinliği ayrı dosyadadır, gerekince iner */if(!dr[q]){dr[q]=rsm('por/boy/'+q+'.webp');dr[q].catch(function(){dr[q]=null;});}return Promise.all([rsm('por/boy/'+k+'.webp'),dr[q]]).then(function(r){var im=r[0],w=im.width,h=im.height,n=VR[k][9],c=document.createElement('canvas');c.width=w;c.height=h+140;var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);var d=x.getImageData(0,0,w,h),a=d.data;for(var i=0;i<a.length;i+=4){a[i]=a[i+1]=a[i+2]=a[i+3];a[i+3]=255;}x.putImageData(d,0,0);x.imageSmoothingQuality='high';x.drawImage(r[1],n%20*60,Math.floor(n/20)*70,60,70,0,h,120,140);return [im,c];});}
/* tuval figürle birebir üst üste: baş oynayınca kırpılmasın diye yukarıdan ve yanlardan biraz geniştir */
var UST=.14,EN=1.3;function otur(k){var v=VR[k],F=1/(1+UST);dis.style.left=((v[0]/1168-EN/2)*100).toFixed(2)+'%';p.olcek(F*2*960*v[2]/1552/.746,1-F*(1-v[1]/1552));}
function motor(){if(p)return p;p=CP.ac(kutu,{bul:bulR,alt:[2.4,2.5],oran:2.5,koptu:function(){p=null;hazir=0;ad='';hepsi();tara();}});if(!p.destek){yok=1;p=null;}else if(isk)p.isik(isk);return p;}var isk=null;
/* ---- yazı ---- */
var ham=function(x){return x.__c!==undefined?x.__c:x.data;};
function dugumler(L){var o=[],b=0;L.forEach(function(e,i){if(i)b++;var w=document.createTreeWalker(e,4),d;while(d=w.nextNode()){if(d.parentNode.className==='cp99g')continue;var t=ham(d);if(!VUR&&d.nextSibling&&d.nextSibling.className==='cp99g')t=d.__t;if(!t)continue;o.push({d:d,b:b,t:t});b+=t.length;}});return o;}
function boya(){if(VUR){var R=[];es.forEach(function(e){var k=cl(n-e.b,0,e.t.length);if(k<e.t.length&&e.d.isConnected)try{var r=document.createRange();r.setStart(e.d,k);r.setEnd(e.d,e.t.length);R.push(r);}catch(x){}});if(R.length)CSS.highlights.set('cp99',new Highlight(...R));else CSS.highlights.delete('cp99');return;}
 if(window.__dil&&window.__dil.k!=='tr')return;es.forEach(function(e){var k=cl(n-e.b,0,e.t.length),g=e.d.nextSibling;if(!g||g.className!=='cp99g'){if(k>=e.t.length)return;g=document.createElement('span');g.className='cp99g';e.d.after(g);}e.d.__t=e.t;e.d.data=e.t.slice(0,k);g.textContent=e.t.slice(k);});}
function hepsi(){sira++;soyler=0;n=tam.length;boya();if(sahne)sahne.classList.remove('cp99s');}
function soyle(){var t=++sira,b=n,m=tam.slice(n);if(!m.trim())return hepsi();soyler=1;sahne.classList.add('cp99s');var r=RUH[ad],q=sahne.querySelector('.bdn99'),dr_=q&&q.dataset.ruh;
 p.konus(m,{duygu:dr_&&CP.ifadeler.indexOf(dr_)>=0?dr_:r==='mutlu'?'memnun':r==='kizgin'?'kizgin':r==='korkmus'?'uzgun':'sakin',bekle:.25,yaz:function(x){if(t!==sira)return;var y=b+m.indexOf(m.trim())+x.length;if(y!==n){n=y;boya();}}}).then(function(){if(t!==sira)return;soyler=0;n=b+m.length;if(n<tam.length)soyle();else hepsi();});}
/* sahnedeki son söz: olay ekranında .soz68, sohbette sondaki art arda balonlar */
function sozler(s){var q=s.querySelector('.soz68');if(!q&&s.classList.contains('kar99'))q=s.querySelector('p');if(q)return /^\(/.test(q.textContent)?[]:[q];var L=[].slice.call(s.querySelectorAll('main>.b')),o=[];while(L.length){var e=L.pop();if(e.classList.contains('yz'))continue;if(!e.classList.contains('o'))break;var y=e.querySelector('p');if(y)o.unshift(y);}return o;}
/* ---- mizaç (Ömer, 27 Aralık: "kişiye göre mimik"): kişinin dururkenki yüzü rolünden gelir. Sıra önemlidir, ilk uyan alınır. [ad, resim adı ya da unvan, ölçüler, konuşma temposu] ---- */
var TIP={},MZ={
 agir:[{kx:2.5,ki1:1.5,ki2:1.5,goz:.1,a1:1.2,a2:1.2,one:.012},1.16],sert:[{ki1:6,ki2:6,kd1:-2,kd2:-2,kx:3.5,a1:3,a2:3,ax:-1.5,goz:.1,kis:1.6,one:.028},.95],
 gulec:[{ax:4.5,a1:-5.5,a2:-5.5,kis:2.4,ki1:-1.5,ki2:-1.5,kd1:-2.5,kd2:-2.5,egik:.012},.96],kurnaz:[{ax:2,a1:-5,a2:-1,ki1:-4,kd1:-6,ki2:1.5,kis:1.6,goz:.07,egik:-.02,yan:-.03},.98],
 sarhos:[{goz:.32,ax:3,a1:-3.5,ki1:-3,kd1:-3,egik:.045,one:.02},1.22],dertli:[{ki1:-6,ki2:-6,kd1:2.5,kd2:2.5,kx:2,a1:3,a2:3,goz:.13,one:.025,by:1},1.12],
 bilge:[{goz:.1,ax:1,a1:-2.2,a2:-2.2,ki1:-1.5,ki2:-1.5,kis:1,one:.012},1.14],dik:[{ki1:3,ki2:3,kx:1.2,a1:1,a2:1,goz:.04},1],
 merak:[{ki1:-4,ki2:-4,kd1:-4,kd2:-4,ax:1.5,a1:-2,a2:-2,egik:.02},.93],sicak:[{ax:2.5,a1:-3.8,a2:-3.8,kis:1.5,kd1:-1.5,kd2:-1.5,egik:.018},1.02],
 magrur:[{ki1:1,kd1:-3,kd2:-3,goz:.13,a1:.6,a2:.6,one:-.025},1.08],cekingen:[{ki1:-3.5,ki2:-3.5,ax:-1.5,a1:-1,a2:-1,by:1.6,one:.022,egik:.02},1.08],sade:[{},1]},
 KUR=[['agir',/^(01_|16_|18_|19_|20_|21_|22_|47_|62_|69_|7[1-9]_|8\d_|9[0-7]_)/,/padişah|\bkral|şahı|\bçar\b|dojesi|\bpapa|\bhan\b|imparator|hükümdar/],['sarhos',/sarhos/,/sarhoş|ayyaş/],['dertli',/dertli|yarali|kimsesiz|siyah_ortulu/,/dertli|yetim|öksüz|yaslı/],
 ['kurnaz',/yankesici|sahte|kuyumcu/,/sarraf|kuyumcu|tefeci|yankesici|dolandır|simsar|casus/],['sert',/haydut|kabadayi|korsan|komsu_reis|yd_davut/,/haydut|kabadayı|korsan|çete|\breis|eşkıya|cellat/],['gulec',/kervan|sandikli|yl_iase|sutnine|gezgin_ozan/,/hancı|meyhaneci|ozan|aşçı|soytarı|kervan/],
 ['bilge',/dervis|kesis|alim|bilge|rahip|hekim|saatci|muhendis|katip|0[34]_|2[79]_|3[0-3]_|49_/,/şeyh|derviş|hoca|imam|rahip|keşiş|hekim|kâtip|müderris|molla|âlim|mimar|vakanüvis|kadı\b/],['dik',/asker|pehlivan|bekci|demirci|korucu|_dovus|_binicilik|izci|izsurme/,/asker|yeniçeri|muhafız|bekçi|pehlivan|demirci|usta|subaşı|komutan|paşa|\bbey\b|voyvoda/],['gulec',/^$/,/tüccar|bezirgân|pazarcı|esnaf/]];
function mizacSec(k,un,tip){var v=VR[k],f=v&&v[8]||0,h=7,i,c;for(i=0;i<k.length;i++)h=(h*31+k.charCodeAt(i))>>>0;if(f&2)return 'merak';un=String(un||'').toLocaleLowerCase('tr');
 for(i=0;i<KUR.length;i++)if(KUR[i][1].test(k)||un&&KUR[i][2].test(un))return KUR[i][0];
 if(tip==='haydut'||tip==='cetelider')return 'sert';if(tip==='hanci')return 'gulec';if(tip==='padisah')return 'agir';if(f&1){c=['sicak','magrur','cekingen','gulec','sade'];return tip==='dul'&&h%3===0?'dertli':c[h%5];}
 if(tip==='lord')return ['dik','magrur','bilge','kurnaz'][h%4];if(tip==='tuccar')return ['gulec','kurnaz','sicak'][h%3];return ['sade','sicak','dik','kurnaz'][h%4];}
function mizac(k){var u=sahne&&(sahne.querySelector('.iktur')||sahne.querySelector('header small')),m=mizacSec(k,u&&u.textContent,TIP[k]),r=RUH[k];if(r==='mutlu'&&/sert|dertli|agir/.test(m))m='sicak';else if(r==='kizgin')m='sert';else if(r==='korkmus')m='dertli';mzAd=m;var q={},j;for(j in MZ[m][0])q[j]=MZ[m][0][j]*(/^(goz|one|egik|yan|by)$/.test(j)?1.25:1.9);p.mizac(q,MZ[m][1]);}var mzAd='';
/* ---- hangi konuşma ekranda ---- */
function bul(){var L=document.querySelectorAll('.boy68,.fg99');for(var i=L.length-1;i>=0;i--){var s=L[i].parentElement;if(!s.getClientRects().length)continue;if(!HIKAYE&&s.classList.contains('olfs'))return null;var g=L[i].querySelector('.bdn99'),m=/por\/boy\/(\w+)\.webp/.exec(g&&g.getAttribute('src')||'');return m&&VR[m[1]]&&CP.var_mi(m[1])&&!bozuk[m[1]]?{s:s,y:L[i],ad:m[1]}:null;}return null;}
function birak(){if(sahne)sahne.classList.remove('cp99v','cp99s','cp99h');sira++;soyler=0;if(!VUR&&tam){n=tam.length;boya();}tam='';es=[];n=0;ad='';hazir=0;sahne=yuva=null;if(VUR)CSS.highlights.delete('cp99');if(p){p.bitir();p.dur(true);}dis.remove();}
function tara(){var B=acik()?bul():null;if(!B||!motor()){if(sahne)birak();return;}
 if(sahne!==B.s||dis.parentElement!==B.y){if(sahne&&sahne!==B.s)sahne.classList.remove('cp99v','cp99s','cp99h');sahne=B.s;yuva=B.y;yuva.appendChild(dis);}
 sahne.classList.add('cp99v');sahne.classList.toggle('cp99h',!!hazir);sahne.classList.toggle('cp99s',!!soyler);p.dur(false);
 if(ad!==B.ad){var k=ad=B.ad;hazir=0;sahne.classList.remove('cp99h');hepsi();tam='';n=0;var son=setTimeout(function(){if(ad===k&&!hazir){bozuk[k]=1;setTimeout(function(){delete bozuk[k];},2e4);tara();}},6000);
  p.goster(k).then(function(){clearTimeout(son);if(ad!==k||!sahne)return;otur(k);mizac(k);if(yuva&&yuva.className==='fg99')p.isik({a:[1,1,1],b:[1,1,1],titre:0});hazir=1;requestAnimationFrame(function(){requestAnimationFrame(function(){if(ad!==k||!sahne)return;sahne.classList.add('cp99h');if(tam&&!soyler)soyle();});});},function(){clearTimeout(son);if(ad!==k)return;bozuk[k]=1;setTimeout(function(){delete bozuk[k];},6e4);tara();});}
 /* söz değişti mi */
 var L=sozler(sahne);if(L.length){es=dugumler(L);var y='';es.forEach(function(e){while(y.length<e.b)y+=' ';y+=e.t;});if(y!==tam){var ek=tam&&y.indexOf(tam+' ')===0;tam=y;if(!ek){sira++;soyler=0;n=0;}if(hazir&&!soyler)soyle();}boya();}
}
var bekle=0;function iste(){if(!bekle)bekle=requestAnimationFrame(function(){bekle=0;tara();});}
/* kendi taşıdığımız düğümler sayılmaz; konuşma ekranı yoksa iş yapılmaz */
function izle(L){if(!sahne&&!document.querySelector('.boy68,.fg99'))return;for(var i=0;i<L.length;i++){var m=L[i];if(dis.contains(m.target))continue;var a=[].concat([].slice.call(m.addedNodes),[].slice.call(m.removedNodes));if(m.type==='attributes'||a.some(function(x){return x!==dis&&!/^(cp99g|drn98|on99|vk99)/.test(x.className||'')&&(x.nodeType===1);}))return tara();}}
var G=new MutationObserver(function(L){try{izle(L);}catch(e){console.error('cp99',e);yok=1;birak();}});
[document.getElementById('app')].concat(['fl54','sb63','sl79','al99','om99','kd99'].map(function(i){return document.getElementById(i);})).forEach(function(e){if(e)G.observe(e,{childList:true,subtree:e.id==='app',attributes:e.id!=='app',attributeFilter:e.id!=='app'?['hidden']:undefined});});
/* yüzün duygusu: oyun portreyi çizerken söyler */
if(typeof portre==='function'){var _p=portre;portre=function(o){var h=_p.apply(this,arguments);if(o&&typeof h==='string'){var m=/href="por\/(\w+)\.jpg/.exec(h);if(m){RUH[m[1]]=o.ruh||'';TIP[m[1]]=o.tip||'';}}return h;};}
document.addEventListener('click',function(e){if(soyler&&sahne&&sahne.contains(e.target)&&!e.target.closest('button,a,[data-a],[data-f]')&&p)p.bitir();},true);
addEventListener('resize',iste);
/* Ayarlar → Oyun: konuşma hızı (oyun_35 sayfayı çizer) */
window.addEventListener('click',function(ev){var b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="khSet"]');if(!b)return;ev.preventDefault();ev.stopImmediatePropagation();CP.hiz(b.dataset.v);[].forEach.call(b.parentElement.children,function(x){var s=x===b;x.classList.toggle('on',s);x.setAttribute('aria-pressed',s);});},true);
var st=document.createElement('style');st.textContent='#cp99{position:absolute;z-index:1;top:-14%;height:114%;width:130%;pointer-events:none;visibility:hidden;-webkit-mask-image:linear-gradient(#000 82.5%,#0000 99.1%);mask-image:linear-gradient(#000 82.5%,#0000 99.1%)}#cp99>div{position:absolute;inset:0}html body .cp99h>.boy68>#cp99,html body .cp99h>.fg99>#cp99{visibility:visible}html body .cp99h>.boy68>.bdn99,html body .cp99h>.fg99>.bdn99{visibility:hidden}'+
'.cp99v footer button,.cp99v .olsec button,.cp99v .sfic>button{transition:opacity .3s}html body .cp99s footer .op,html body .cp99s footer .go,html body .cp99s .olsec button,html body .cp99s .sfic>button{opacity:.6}'+
(VUR?'::highlight(cp99){color:transparent;-webkit-text-fill-color:transparent;text-shadow:none}':'.cp99g{visibility:hidden}');document.head.appendChild(st);
window.__cp99={mizacSec:mizacSec,get mizac(){return mzAd;},isik:function(o){isk=o;if(p)p.isik(o);},tara:tara,get p(){return p;},get hal(){return {ad:ad,hazir:hazir,soyler:soyler,n:n,tam:tam,sahne:!!sahne};}};
})();
