/* DERİN RESİM (Ömer, 28 Aralık): window.__dr99.
   Ekran ve düğmeler yerinde kalır; yalnız üstteki resim (.hy-s.sl) büyür, derinleşir ve parmakla sağa sola kayar. Şimdilik yalnız lordun salonunda.
   • Resim tek parça bir tablodur (kart/tablo/salon_*.webp; şehrin kültürüne göre dokuz salon). Uzaktaki muhafız ve saraylılar kimsenin yüzü değildir: hükümdar yıla göre değişir, resim yanlış kalmasın diye taht boştur.
     Kesik figürleri salona oturtma denemesi "yapmacık, havada duruyor" diye bırakıldı; geri getirme.
   • Resimdeki iki işaret (NOK) ekrandaki düğmelere basar: taht Konuş'a, saraylılar Kişiler'e. Kural eklemez.
   • Resim kutusu tektir; render() ekranı yeniden kurunca yerine takılır (tak()). Ekrandan çıkınca 20 sn sonra ekran kartı boşaltılır.
   • WebGL2 yoksa ya da resim inmezse eski sahne kalır. Kendi şehrin (sarayın) eski sahnesinde.
   • Düğme düzeltmeleri de burada: üst simgeler 44 piksel, davet kartı (#dv67) düğmelerin değil resmin üstüne gelir, lordun düğmeleri resimli kart.
   Çizen: oyun_99_oda_cizer.js. Sınama: kaynak/test/derin99.py. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||typeof render!=='function'||window.__dr99||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
var I='!important;',st=document.createElement('style');st.textContent=
'html body .tbb button{min-width:44px'+I+'min-height:44px'+I+'font-size:19px'+I+'}'+
'.dr99{position:relative;overflow:hidden;background:#120b06;touch-action:pan-y;border-bottom:1px solid rgba(0,0,0,.5)}'+
'.dr99 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.dr99::after{content:"";position:absolute;inset:auto 0 0;height:74px;background:linear-gradient(transparent,rgba(10,6,3,.82));pointer-events:none}'+
'.dr99 .pr{position:absolute;inset:0;background:#120b06;transition:opacity .35s;pointer-events:none;z-index:2}.dr99.hz .pr{opacity:0}'+
'.dr99 .dr-e{position:absolute;left:0;top:0;z-index:1;margin:0;box-sizing:border-box;min-width:72px'+I+'min-height:48px'+I+'padding:0;border:0'+I+'background:none'+I+'box-shadow:none'+I+'display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;color:#fff3d8;font:600 13.5px/1.15 inherit;font-family:inherit;text-shadow:0 1px 3px #000,0 0 8px #000;white-space:nowrap;will-change:transform;cursor:pointer}'+
'.dr99 .dr-e i{width:9px;height:9px;rotate:45deg;background:#cfd3da;border:1.5px solid #14100a;box-shadow:0 0 0 1px rgba(255,255,255,.35)}'+
'.dr99 .dr-e:focus-visible{outline:2px solid #f0c65c;outline-offset:2px}'+
/* lordun düğmeleri: Ticaret ekranındaki gibi resimli kart */
'html body #app .win.dr-w .m285g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))'+I+'gap:8px;margin:10px}'+
'html body #app .win.dr-w .m285g button{position:relative;min-height:118px;padding:7px'+I+'display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:2px;text-align:left;overflow:hidden;background:linear-gradient(transparent 12%,rgba(14,9,5,.9) 78%),var(--kr) center/cover'+I+'color:#fff3d8'+I+'}'+
'html body #app .win.dr-w .m285g button i{position:absolute;left:6px;top:6px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:rgba(20,13,7,.82);border:1px solid rgba(255,235,190,.4);font-size:16px'+I+'margin:0}'+
'html body #app .win.dr-w .m285g button b{max-width:100%;overflow-wrap:anywhere;font-size:15px'+I+'line-height:1.1;text-shadow:0 1px 3px #000}html body #app .win.dr-w .m285g button small{font-size:12.5px'+I+'line-height:1.2;opacity:1'+I+'color:#ecdcb8'+I+'text-shadow:0 1px 2px #000}';
document.head.append(st);
var E=function(t,c,y){var e=document.createElement(t);if(c)e.className=c;if(y!=null)e.textContent=y;return e;},kis=function(v,a,b){return Math.max(a,Math.min(b,v));};
var R=function(u){return new Promise(function(o,h){var i=new Image();i.onload=function(){o(i);};i.onerror=function(){h(new Error('inmedi: '+u));};i.src=u;});};
var dogu=function(c){var k='osm';try{k=SEHIR_KULTUR(c);}catch(e){}return /^(osm|saf|kir)$/.test(k);};
/* hangi salon: şehrin kültüründen */
var SALON={osm:'dogu',saf:'iran',kir:'kirim',mos:'rus',leh:'leh',fra:'fransa',ita:'floransa',ven:'venedik'},salonu=function(c){var k='osm';try{k=SEHIR_KULTUR(c);}catch(e){}return 'salon_'+(SALON[k]||'bati');};
/* ölçü birimi 1980x1114; ufuk ve orta: resmin kaçış noktası. isik: [x, y, yarıçap, güç]. NOK: [düğme, x, y] */
var ODALAR={
 salon_bati:{W:1980,H:1114,ufuk:675,orta:850,yan:1,ana:1500,cy:640,ilk:[1300,900],ates:[1493,800,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1493,790,250,.42],[1701,610,110,.3],[1377,512,80,.3],[1620,483,90,.3],[973,696,90,.25]],masa:[]},
 salon_dogu:{W:1980,H:1114,ufuk:675,orta:790,yan:1,ana:1600,cy:640,ilk:[1350,860],ates:[1600,800,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1600,790,250,.42],[1398,665,90,.28],[1703,735,90,.28],[1420,470,110,.25]],masa:[]},
 salon_rus:{W:1980,H:1114,ufuk:648,orta:851,yan:1,ana:1550,cy:640,ilk:[1199,909],ates:[1634,774,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1634,774,250,.42],[1528,667,90,0.28],[1808,681,90,0.28],[1157,642,90,0.28]],masa:[]},
 salon_iran:{W:1980,H:1114,ufuk:638,orta:880,yan:1,ana:1550,cy:640,ilk:[1238,928],ates:[1735,735,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1735,735,250,.42],[1628,716,80,0.25]],masa:[]},
 salon_kirim:{W:1980,H:1114,ufuk:590,orta:1083,yan:1,ana:1550,cy:640,ilk:[1509,1238],ates:[1673,745,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1673,745,250,.42],[1773,700,90,0.28],[1553,629,70,0.2]],masa:[]},
 salon_fransa:{W:1980,H:1114,ufuk:677,orta:967,yan:1,ana:1550,cy:640,ilk:[1470,1083],ates:[1605,812,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1605,812,250,.42],[1719,677,90,0.28],[1439,661,90,0.28]],masa:[]},
 salon_floransa:{W:1980,H:1114,ufuk:648,orta:677,yan:1,ana:1550,cy:640,ilk:[1354,890],ates:[1692,754,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1692,754,250,.42],[1862,555,90,0.28],[1445,596,80,0.25],[1245,706,80,0.25]],masa:[]},
 salon_venedik:{W:1980,H:1114,ufuk:551,orta:899,yan:1,ana:1550,cy:640,ilk:[1431,1044],ates:[1499,648,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1499,648,250,.42],[1565,507,90,0.28],[1358,513,80,0.25],[1145,619,80,0.25]],masa:[]},
 salon_leh:{W:1980,H:1114,ufuk:648,orta:1073,yan:1,ana:1550,cy:640,ilk:[1509,1199],ates:[1760,793,1],pencere:[0,0,0],ay:[0,0,0],isik:[[1760,793,250,.42],[1810,619,110,0.3],[1630,609,80,0.22],[1497,596,80,0.22]],masa:[]}};
var NOK={salon_bati:[['[data-t="sl79"]',812,420],['[data-t="lord159"]',1275,602]],salon_dogu:[['[data-t="sl79"]',790,428],['[data-t="lord159"]',1812,578]],
 salon_rus:[['[data-t="sl79"]',861,456],['[data-t="lord159"]',1344,615]],
 salon_iran:[['[data-t="sl79"]',888,576],['[data-t="lord159"]',1447,590]],
 salon_kirim:[['[data-t="sl79"]',1207,418],['[data-t="lord159"]',1418,549]],
 salon_fransa:[['[data-t="sl79"]',971,445],['[data-t="lord159"]',1282,642]],
 salon_floransa:[['[data-t="sl79"]',704,456],['[data-t="lord159"]',1039,630]],
 salon_venedik:[['[data-t="sl79"]',899,329],['[data-t="lord159"]',1267,549]],
 salon_leh:[['[data-t="sl79"]',1066,306],['[data-t="lord159"]',1363,557]]};
var kut=null,tuv,O=null,ket,pr,bozuk=0,oda='',anahtar='',el=[],z0=.4,yuk={},son=0,T=0,hiz=0,hedef=null,tut=null,bekle=0,bosalt=0,az=false,ks=0,ksn=0,yv=0;
function uygun(){try{return !bozuk&&S&&S.ekran==='oyun'&&S.mod==='sehir'&&S.panel==='lord'&&UI.sekme==='harita'&&!(UI.m285&&UI.m285.lord)&&!UI.lordSek&&sahipOf(S.sehir)!=='oyuncu'&&!!document.querySelector('#app .win .m285g [data-t="sl79"]');}catch(e){return false;}}
function kur(){if(O)return true;kut=E('div','dr99');tuv=E('canvas');tuv.setAttribute('role','img');tuv.setAttribute('aria-label','Lordun salonu');O=window.ODA?window.ODA(tuv,{koptu:function(){yik();}}):null;if(!O){bozuk=1;kut=null;return false;}
 for(var a in ODALAR)O.kur(a,ODALAR[a]);ket=E('div');pr=E('div','pr');kut.append(tuv,ket,pr);
 /* kaydırma işaretin üstünden de başlar; parmak 7 pikselden az oynarsa dokunuştur */
 var oy=0;kut.addEventListener('pointerdown',function(e){oy=0;if(tut)return;hedef=null;tut={id:e.pointerId,x:e.clientX,b:e.clientX,s:performance.now(),v:0};hiz=0;});
 kut.addEventListener('pointermove',function(e){if(!tut||e.pointerId!==tut.id)return;if(!e.buttons){tut=null;return;}if(!oy){if(Math.abs(e.clientX-tut.b)<7)return;oy=1;tut.x=e.clientX;tut.s=performance.now();try{kut.setPointerCapture(e.pointerId);}catch(x){}return;}var n=performance.now(),dt=Math.max(4,n-tut.s)/1000,dx=e.clientX-tut.x;tut.v+=(-dx/O.cam.z/dt-tut.v)*.45;tut.x=e.clientX;tut.s=n;O.cam.x=sx(O.cam.x-dx/O.cam.z);});
 var bit=function(e){if(!tut||e.pointerId!==tut.id)return;var t=tut;tut=null;if(e.type!=='pointercancel'&&performance.now()-t.s<90)hiz=kis(t.v,-2200,2200);};
 kut.addEventListener('pointerup',bit);kut.addEventListener('pointercancel',bit);kut.addEventListener('click',function(e){if(oy){oy=0;e.stopPropagation();e.preventDefault();}},true);return true;}
/* ekran kartını bırak; dönünce yeniden kurulur */
function yik(){if(!O)return;var o=O;O=null;cancelAnimationFrame(bekle);bekle=0;if(kut)kut.remove();kut=null;el=[];yuk={};anahtar='';oda='';o.boz();}
/* kenardaki nokta en yakın (en hızlı kayan) derinlikte bile resmin dışına taşmaz */
function sx(x){var y=kut.clientWidth/2/O.cam.z;return kis(x,y/.93,O.W-y/.93);}
/* boş kalan yer resme verilir: düğmeler alttaki çubuğun hemen üstünde biter */
function olc(){var w=kut.parentNode;if(!w)return;var alt=innerHeight;[].forEach.call(document.querySelectorAll('#app [data-a="sekme"]'),function(b){var r=b.getBoundingClientRect();if(r.height&&r.top>innerHeight*.7)alt=Math.min(alt,r.top);});
 var u=kut.getBoundingClientRect(),ust=u.top+(document.scrollingElement?document.scrollingElement.scrollTop:0),ka=w.getBoundingClientRect().bottom-u.bottom,h=Math.round(kis(alt-ust-ka-16,280,560));if(kut.offsetHeight!==h)kut.style.height=h+'px';
 z0=Math.max(h/930,kut.clientWidth/1500);O.cam.z=z0;O.boyut();davet();}
function tak(){var s=document.querySelector('#app .win .hy-s.sl');if(!s||!kur())return;clearTimeout(bosalt);bosalt=0;var w=s.closest('.win');w.classList.add('dr-w');s.replaceWith(kut);
 var d=dogu(S.sehir),g=w.querySelector('.m285g'),y=salonu(S.sehir),a=y+'|'+S.sehir;[].forEach.call(g.children,function(b){b.style.setProperty('--kr','url('+(b.dataset.t==='sl79'?(d?'kart/mekan/divan.jpg':'kart/arka/s_saray_bati.jpg'):b.dataset.t==='lord159'?'kart/arka/s_elci_salonu.jpg':/Cami/.test(b.textContent)?'kart/mekan/cami.jpg':'kart/mekan/kilise.jpg')+')');});
 az=!!(typeof CFG!=='undefined'&&CFG.az)||matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(!yuk[y]){kut.classList.remove('hz');yuk[y]=R('kart/tablo/'+y+'.webp').then(function(r){if(!O)return;for(var q in ODALAR)if(q!==y&&O.hazir(q)){O.birak(q);delete yuk[q];}var m=document.createElement('canvas');m.width=m.height=1;m.getContext('2d');O.oda(y,r,m);});}
 var o=O;yuk[y].then(function(){if(!O||O!==o||!kut.isConnected)return;var q=ODALAR[y];oda=y;O.gec(y);olc();if(anahtar!==a){anahtar=a;O.cam.y=q.cy;O.cam.x=sx(q.ilk[0]);hedef={x:sx(q.ilk[1]),a:O.cam.x,t:0};if(az){O.cam.x=hedef.x;hedef=null;}}
  diz();O.durum.gun=0;O.durum.az=az?0:1;O.durum.kor=0;kut.classList.add('hz');if(!bekle){son=0;bekle=requestAnimationFrame(dongu);}}).catch(function(e){if(window.console)console.error('dr99',e);bozuk=1;yik();render();});}
/* işaretler: yazısını ekrandaki düğmeden alır, dokununca o düğmeye basar */
function diz(){ket.textContent='';el=NOK[oda].map(function(n){var g=document.querySelector('#app .win .m285g '+n[0]);if(!g)return null;var ad=(g.querySelector('b')||g).textContent.trim(),b=E('button','dr-e');b.type='button';b.append(E('span','',ad),E('i'));b.setAttribute('aria-label',ad);b.onclick=function(x){x.stopPropagation();var q=document.querySelector('#app .win .m285g '+n[0]);if(q)q.click();};ket.append(b);return {b:b,x:n[1],y:n[2],w:0};}).filter(Boolean);}
var atla=0,bk=0;
function dongu(ms){bekle=0;if(!O||!kut||!kut.isConnected||!oda)return;bekle=requestAnimationFrame(dongu);if(document.hidden)return;var g=son?(ms-son)/1000:.016,dt=Math.min(.05,g);son=ms;T+=dt;
 /* üstünde pencere varsa ya da ekran dışındaysa çizim yavaşlar */
 if((bk-=dt)<0){bk=.5;var r=kut.getBoundingClientRect(),t=document.elementFromPoint(innerWidth/2,kis(r.top+r.height*.4,1,innerHeight-1));atla=t&&!kut.contains(t)||r.bottom<0?1:0;}
 if(atla&&++atla%10)return;
 if(g<.5&&!atla){ks++;ksn+=g;if(ksn>=1){var fp=ks/ksn;ks=ksn=0;yv=T>5&&fp<42?yv+1:0;if(yv>=4){yv=-9;O.kis();}}}
 var c=O.cam;if(hedef){hedef.t+=dt/2.2;var q=Math.min(1,hedef.t),u=q*q*(3-2*q);c.x=hedef.a+(hedef.x-hedef.a)*u;if(q>=1)hedef=null;}else if(!tut&&hiz){c.x=sx(c.x+hiz*dt);hiz*=Math.exp(-dt*3.4);if(Math.abs(hiz)<4)hiz=0;}
 var W=kut.clientWidth;el.forEach(function(e){var p=O.ekran(e.x,e.y,O.derin(e.x,e.y+90)),v=p[0]>-24&&p[0]<W+24;e.b.style.visibility=v?'visible':'hidden';if(!v)return;if(!e.w)e.w=e.b.offsetWidth||60;e.b.style.transform='translate('+(kis(p[0],e.w/2+6,W-e.w/2-6)-e.w/2).toFixed(1)+'px,'+Math.max(2,p[1]-46).toFixed(1)+'px)';});
 O.ciz(T,[]);}
/* davet kartı düğmeleri örtmesin: resmin üstüne, düğmelerin yukarısına */
function davet(){var k=document.getElementById('dv67'),g=document.querySelector('#app .win .m285g');if(!k)return;if(!g){k.style.top=k.style.bottom='';return;}var r=g.getBoundingClientRect(),h=k.offsetHeight,u=r.top-h-8;if(u<50){k.style.top=k.style.bottom='';return;}k.style.bottom='auto';k.style.top=Math.round(u)+'px';}
var ro=typeof ResizeObserver==='function'?new ResizeObserver(davet):null,roK=null;
new MutationObserver(function(){var k=document.getElementById('dv67');if(k!==roK){if(ro){ro.disconnect();if(k)ro.observe(k);}roK=k;}davet();}).observe(document.body,{childList:true});addEventListener('scroll',davet,{passive:true});addEventListener('resize',function(){if(O&&kut&&kut.isConnected&&oda){olc();O.cam.x=sx(O.cam.x);}davet();});
/* ekranın boyu sonradan değişse de yeri doğru kalsın */
setInterval(function(){if(document.getElementById('dv67'))davet();},400);
var _r=render;render=function(){var r=_r.apply(this,arguments);try{if(uygun())tak();else if(O&&!bosalt)bosalt=setTimeout(function(){bosalt=0;if(O&&(!kut||!kut.isConnected))yik();},20000);davet();}catch(e){if(window.console)console.error('dr99',e);}return r;};
window.__dr99={salon:function(){return oda;},acik:function(){return !!(kut&&kut.isConnected&&oda);},O:function(){return O;},kut:function(){return kut;},isaret:function(){return el;},uygun:uygun,yik:yik};
})();
