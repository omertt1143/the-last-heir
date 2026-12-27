/* DERİN RESİM (Ömer, 27 Aralık: "düğmeler ve hafif 2.5D birlikte"): window.__dr99.
   Ekran ve düğmeler yerinde kalır; yalnız üstteki resim (.hy-s.sl) büyür, derinleşir, parmakla sağa sola kayar ve saray halkı içinde durur. Şimdilik yalnız lordun salonunda.
   • Yalnız ön yüzdür: kişiye dokununca oyunun kendi düğmesi basılır (bas()), kural ve sınır eskisidir. Tanınmayan düğme lordun kartına eklenir.
   • Resim kutusu tektir; render() ekranı yeniden kurunca yerine takılır (tak()), böylece çizim kesilmez. Ekrandan çıkınca 20 sn sonra ekran kartı boşaltılır.
   • WebGL2 yoksa ya da resim inmezse eski sahne kalır. Kendi şehrin (sarayın) eski sahnesinde.
   • Düğme düzeltmeleri de burada: üst simgeler 44 piksel, davet kartı (#dv67) düğmelerin değil resmin üstüne gelir, lordun düğmeleri resimli kart.
   Çizen: oyun_99_oda_cizer.js. Resimler: kaynak/gorsel/oda/salon_carsi.py. Sınama: kaynak/test/derin99.py. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||typeof render!=='function'||window.__dr99||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
var I='!important;',st=document.createElement('style');st.textContent=
'html body .tbb button{min-width:44px'+I+'min-height:44px'+I+'font-size:19px'+I+'}'+
'.dr99{position:relative;overflow:hidden;background:#120b06;touch-action:pan-y;border-bottom:1px solid rgba(0,0,0,.5)}'+
'.dr99 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.dr99::after{content:"";position:absolute;inset:auto 0 0;height:74px;background:linear-gradient(transparent,rgba(10,6,3,.82));pointer-events:none}'+
'.dr99 .pr{position:absolute;inset:0;background:#120b06;transition:opacity .35s;pointer-events:none;z-index:2}.dr99.hz .pr{opacity:0}'+
'.dr99 .dr-e{position:absolute;left:0;top:0;z-index:1;margin:0;min-width:44px;min-height:44px;padding:0;border:0'+I+'background:none'+I+'box-shadow:none'+I+'display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;color:#fff3d8;font:600 13.5px/1.15 inherit;font-family:inherit;text-shadow:0 1px 3px #000,0 0 8px #000;white-space:nowrap;will-change:transform;pointer-events:none}'+
'.dr99 .dr-e i{position:relative;pointer-events:auto;cursor:pointer}.dr99 .dr-e i::after{content:"";position:absolute;inset:-10px}'+'.dr99 .dr-e span{opacity:0;transition:opacity .2s}.dr99 .dr-e.ad span{opacity:1}.dr99 .dr-e i{width:9px;height:9px;rotate:45deg;background:#cfd3da;border:1.5px solid #14100a;box-shadow:0 0 0 1px rgba(255,255,255,.35)}.dr99 .dr-e.var i{background:#f0c65c}'+
'.dr99 .dr-e:focus-visible{outline:2px solid #f0c65c;outline-offset:2px}'+
'.dr99 .dr-l{position:absolute;left:12px;right:12px;bottom:12px;z-index:3;margin:0;text-align:center;color:#fff3d8;font-size:15px;line-height:1.35;font-style:italic;text-shadow:0 1px 3px #000;pointer-events:none;transition:opacity .25s}.dr99 .dr-l:empty{opacity:0}'+
'.dr99 .dr-k{position:absolute;left:8px;right:8px;bottom:8px;z-index:4;padding:12px;border-radius:10px;background:rgba(24,15,8,.95);border:1px solid var(--line,#7a6236);color:#f6e7c6;box-shadow:0 6px 24px rgba(0,0,0,.6)}'+
'.dr99 .dr-k b{display:block;font-size:17px}.dr99 .dr-k p{margin:3px 0 10px;font-size:14px;line-height:1.35;opacity:.88}.dr99 .dr-k div{display:grid;gap:7px}.dr99 .dr-k div button{min-height:44px;margin:0;padding:8px 12px;font-size:15px;width:100%}.dr99 .dr-k .x{position:absolute;right:2px;top:2px;width:44px;height:44px;margin:0;padding:0;border:0'+I+'background:none'+I+'color:inherit;font-size:20px;box-shadow:none'+I+'}'+
/* lordun düğmeleri: Ticaret ekranındaki gibi resimli kart */
'html body #app .win.dr-w .m285g{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))'+I+'gap:8px;margin:10px}'+
'html body #app .win.dr-w .m285g button{position:relative;min-height:118px;padding:7px'+I+'display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-end;gap:2px;text-align:left;overflow:hidden;background:linear-gradient(transparent 12%,rgba(14,9,5,.9) 78%),var(--kr) center/cover'+I+'color:#fff3d8'+I+'}'+
'html body #app .win.dr-w .m285g button i{position:absolute;left:6px;top:6px;width:30px;height:30px;display:grid;place-items:center;border-radius:50%;background:rgba(20,13,7,.82);border:1px solid rgba(255,235,190,.4);font-size:16px'+I+'margin:0}'+
'html body #app .win.dr-w .m285g button b{max-width:100%;overflow-wrap:anywhere;font-size:15px'+I+'line-height:1.1;text-shadow:0 1px 3px #000}html body #app .win.dr-w .m285g button small{font-size:12.5px'+I+'line-height:1.2;opacity:1'+I+'color:#ecdcb8'+I+'text-shadow:0 1px 2px #000}';
document.head.append(st);
var E=function(t,c,y){var e=document.createElement(t);if(c)e.className=c;if(y!=null)e.textContent=y;return e;},kis=function(v,a,b){return Math.max(a,Math.min(b,v));};
var R=function(u){return new Promise(function(o,h){var i=new Image();i.onload=function(){o(i);};i.onerror=function(){h(new Error('inmedi: '+u));};i.src=u;});};
var ulke=function(c){var k='osm';try{k=SEHIR_KULTUR(c)||'osm';}catch(e){}return /^(osm|saf|ven|alm|mos|kir|ita|fra|leh)$/.test(k)?k:'osm';};
var kP=function(k,ruh){return {tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:ruh||'notr'};};
var ROL={alm:'rol_bati_',fra:'rol_bati_',ita:'rol_bati_',ven:'rol_bati_',leh:'rol_bati_',mos:'rol_mos_',saf:'rol_saf_',kir:'rol_kir_',osm:'rol_'};
function rol(k,n){var r=ROL[k]+n;if(k==='osm'&&n==='kervan')r='rol_kervan_tuccari';if(k==='osm'&&n==='asker')r='rol_yarali_asker';return r;}
var fig=function(p){try{return window.__bd99.ad(portre(Object.assign({uid:'ho'},p)));}catch(e){return '';}};
var dogu=function(c){return /^(osm|saf|kir)$/.test(ulke(c));},sec1=function(L){return L[Math.floor(Math.random()*L.length)];};
var ODALAR={
 salon_b:{W:1520,H:1114,ufuk:590,orta:760,yan:.5,ana:260,zum:1.2,cy:640,gun:.22,acil:[395,620],ates:[0,0,0],pencere:[0,0,0],ay:[0,0,0],isik:[[259,655,200,.55],[206,480,170,.5],[470,520,120,.35],[530,50,260,.3],[1239,665,190,.55],[1148,590,130,.4],[830,240,200,.25],[1172,240,200,.25]],
  masa:[['kutuphane',1,1320,720,1120,1520,643,885],['sini',2,1000,740,820,1180,648,895],['cadir',0,390,740,130,650,633,965],['satranc',1,790,852,625,955,808,1006]]},
 salon_d:{W:1980,H:1114,ufuk:520,orta:1050,yan:.6,ana:412,zum:1.2,cy:640,gun:.12,acil:[700,980],ates:[412,735,1],pencere:[0,0,0],ay:[0,0,0],isik:[[412,740,240,.75],[911,685,190,.6],[600,686,150,.45],[1056,110,280,.35],[600,275,170,.25],[1410,370,170,.25],[60,840,130,.3],[1650,820,170,.2]],
  masa:[['kutuphane',1,690,710,470,910,630,895],['sini',0,1190,700,1000,1380,626,885],['satranc',1,1645,792,1430,1860,712,966],['cadir',0,180,768,0,420,684,991]]}};
/* yer: [masa, x, alt kenar, boy] */
var YER={
 salon_b:{lord:['cadir',290,790,.38],vezir:['cadir',490,790,.38],hanim:['sini',920,745,.33],kiz:['sini',1080,745,.32],m0:['kutuphane',1240,770,.33],m1:['kutuphane',1410,770,.33],bey:['satranc',785,892,.38]},
 salon_d:{lord:['kutuphane',600,735,.34],vezir:['kutuphane',790,735,.33],hanim:['sini',1110,735,.32],kiz:['sini',1260,735,.32],m0:['satranc',1570,812,.37],bey:['satranc',1750,812,.37],m1:['cadir',110,828,.37],m2:['cadir',300,828,.37]}};
var H={ulke:ulke,kP:kP,rol:rol,fig:fig,sor:sor,fisilda:fisilda};
/* boş yer ve ikizi olmayan figür */
function dizici(oda){var Y=YER[oda],o=[],al={};return {o:o,koy:function(y,e){if(!y||!Y[y]||o.some(function(q){return q.yer===y;}))y=Object.keys(Y).filter(function(k){return !o.some(function(q){return q.yer===k;})&&k!=='lord';})[0];if(!y)return false;
  var A=[e.r].concat(e.yd||[]).filter(function(x){return x&&!al[x]&&window.__bd99.V[x];});if(!A.length)return false;al[e.r=A[0]]=1;var q=Y[y];o.push(Object.assign({m:q[0],x:q[1],y:q[2],h:q[3],yer:y},e));return true;}};}
/* ekranda olmayan bir düğmeye bas: düğme bir an görünmez bir kutuya konur, oyun onu kendi düğmesi sanır (öyledir) */
function bas(b){if(!b||b.disabled)return toast('Şimdi olmaz.');var w=document.querySelector('#app .win')||document.body,k=document.createElement('div');k.hidden=true;b=b.cloneNode(true);k.append(b);w.append(k);b.click();k.remove();}
var temiz=function(b){return String(b.textContent||'').replace(/\s+/g,' ').replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü0-9%]+/,'').trim();},alt=function(b){var s=b.querySelector('small');return s?temiz(s):'';},ust=function(b){var k=b.cloneNode(true);[].slice.call(k.querySelectorAll('small')).forEach(function(x){x.remove();});return temiz(k);};
/* ================= SALON ================= */
function oku(){var a=UI.lordSek,b=UI.m285&&UI.m285.lord,t=document.createElement('template');try{UI.lordSek='kisi';UI.m285.lord='sec';t.innerHTML=panelIcerik('lord');}finally{UI.lordSek=a;UI.m285.lord=b;}return t.content;}
var LF={lord:['Yaklaş, sesin buraya gelmiyor.','Her gelen bir şey ister. Sen ne istiyorsun?','Bugün üç dilekçe okudum, dördü şikâyetti.'],vezir:['Hazine dolu görünür. Görünür.','Beyimin öfkesi kısa, hafızası uzundur.','Kapıda bekleyenlerin adını ben yazarım.'],hanim:['Bu salonda duvarlar benden iyi duyar.','Yeni bir yüz. Uzun zaman olmuştu.'],kiz:['Babam konuşurken esnemek yasak.','Dışarıda hava nasıl? Kimse söylemiyor.'],bey:['Atlar eyerli. Emir bekliyoruz.','Salonda kılıç ağır geliyor insana.'],misafir:['Otur, laf ayakta soğur.','Burada herkes dinler, kimse duymaz.']};
function salon(){var c=S.sehir,k=H.ulke(c),E=CITY_EK[c]||{},D=dizici(dogu(c)?'salon_d':'salon_b'),P=oku(),B=[].slice.call(P.querySelectorAll('button')).filter(function(b){return !b.classList.contains('detaybtn')&&b.dataset.m285!=='back'&&!(b.dataset.t==='lord159');}),al=function(f){for(var i=0;i<B.length;i++)if(f(B[i],B[i].dataset))return B.splice(i,1)[0];return null;},hepsi=function(f){var L=[],b;while((b=al(f)))L.push(b);return L;};
 var lp=H.fig({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:'notr'}),kendi=null,misafir=hepsi(function(b,d){return d.a==='tanisAc';}).map(function(b){var q=SAHISLAR.find(function(x){return x.id===b.dataset.id;});return {b:b,q:q,r:q?H.fig(q.p):''};});
 misafir=misafir.filter(function(m){if(m.r&&m.r===lp){kendi=m;return false;}return true;});
 /* hanım: kartındaki not ve düğmeler */
 var kart=P.querySelector('.kart79'),hn=null;if(kart){try{hn=window.__sl79.hanim(c);}catch(e){}var hb=hepsi(function(b,d){return b.closest('.dg79')||d.t==='sl79'&&(d.k==='sofra'||d.k==='gizli');}),not=(kart.querySelector('small')||{}).textContent||'';
  if(hn)var hanim={id:'hanim',ad:hn.tanis?hn.ad:hn.kim,r:H.fig({tip:'kiz',kul:hn.kul||'osm',yas:hn.yas,seed:hn.id+hn.ad,ruh:hn.gonul>=60?'mutlu':'notr'}),yd:[H.rol(k,'kadin'),'x_kd_emine','x_kd_gerda','x_kd_ursula','z_yazmaci'],lf:LF.hanim,yeni:hb.some(function(b){return !b.disabled;}),
   ac:function(){var A=hb.filter(function(b){return !b.disabled;});if(!A.length)return H.fisilda('hanim',not);H.sor(hn.tanis?hn.ad:hn.kim,not,A.map(function(b){return [ust(b),function(){bas(b);}];}));}};}
 var vz=al(function(b,d){return d.vz89==='konus';}),bey=al(function(b,d){return d.t==='sl79'&&d.k==='bey';}),kisi=hepsi(function(b,d){return d.a==='sohbetAc';}),kalan=B.filter(function(b){return !b.disabled;});
 var ana=document.querySelector('#app .win .m285g [data-t="sl79"]'),izin=true;try{izin=window.__sy79.kabul(c);}catch(e){}
 D.koy('lord',{id:'lord',ad:E.lord||'Lord',r:lp,yd:[H.rol(k,'kervan')],yeni:true,lf:izin?LF.lord:['Kâtibim adını defterde bulamamış. Önce onunla konuş.'],ac:function(){var L=[[izin?'Konuş':'Huzura çıkmak iste',function(){bas(ana);}]];if(kendi)L.push(['Yanına otur, soru sor',function(){bas(kendi.b);}]);kalan.forEach(function(b){L.push([ust(b),function(){bas(b);}]);});if(L.length<2)return bas(ana);H.sor(E.lord,E.unvan||'',L);}});
 if(vz){var v={};try{v=window.__vz89.kisi(c)||{};}catch(e){}D.koy('vezir',{id:'vezir',ad:ust(vz),r:v.p?H.fig(v.p):'',yd:[H.rol(k,'kuyumcu'),'rol_seyyah_alim'],yeni:true,lf:LF.vezir,ac:function(){bas(vz);}});}
 if(hanim)D.koy('hanim',hanim);
 kisi.slice(0,3).forEach(function(b,i){var q=(S.kisiler||[]).find(function(x){return x.id===b.dataset.id;});if(q)D.koy(i?'':'kiz',{id:'k:'+q.id,ad:q.tanis?q.ad:q.kim,r:H.fig(H.kP(q)),yd:[H.rol(k,'kadin'),'x_kd_emine','x_kd_gerda','x_kd_ursula','z_yazmaci'],yeni:q.son!==S.gun&&!b.disabled,lf:LF.kiz,ac:function(){bas(b);}});});
 misafir.slice(0,3).forEach(function(m,i){D.koy('m'+i,{id:'m'+i,ad:m.q?m.q.ad:ust(m.b),r:m.r,yd:['rol_seyyah_alim',H.rol(k,'koylu')],yeni:!(S.tanisilan||{})[m.b.dataset.id],lf:LF.misafir,ac:function(){bas(m.b);}});});
 if(bey){var bi=null;try{bi=window.__d155.BEY.find(function(x){return x.c===c;});}catch(e){}var n=bi?('0'+hsB(bi.id)%16).slice(-2):'00';D.koy('bey',{id:'bey',ad:ust(bey),r:bi?H.fig({tip:'lord',kul:SEHIR_KULTUR(c),seed:'bey'+bi.id,ruh:'notr',res:{d:'efe'+n,b:'baj'+n}}):'',yd:[H.rol(k,'asker'),H.rol(k,'pehlivan')],yeni:false,lf:LF.bey,ac:function(){bas(bey);}});}
 return D.o;}
/* oyun_79_salon.js'teki hs ile aynı sayı çıkmalı ki komutanın yüzü konuşma penceresindekiyle aynı olsun */
var hsB=function(s){var h=2166136261;s=String(s);for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>15;h=Math.imul(h,2246822519);return (h^h>>>13)>>>0;};
/* ================= OTURAN ALT GÖVDE ================= */
/* Figürlerin hepsi kalçadan kesik çizilmiş (Ömer, 28 Aralık: "ayakları ve modellemesi yok"). Koltuk, kucak, etek ya da çizme kart/oda/alt_*.webp'ten gelir (üç boyutlu modelden çizildi);
   rengi kişinin kendi kıyafetinden alınır. Çizimin üst gövdesine dokunulmaz. AYAK: o masada ayakların bastığı y. */
/* masanın arka kenarı: gövde orada masaya değer, hemen üstü gölgelenir */
var DEGME={salon_b:{cadir:712,sini:712,kutuphane:742,satranc:862},salon_d:{kutuphane:738,sini:702,satranc:776,cadir:756}};
var AYAK={salon_b:{cadir:915,sini:866,kutuphane:852,satranc:978},salon_d:{kutuphane:856,sini:850,satranc:922,cadir:945}},altR=null;
function altlar(){return altR=altR||Promise.all([0,1,2].map(function(i){return R('kart/oda/alt_'+i+'.webp');}));}
function tur(e){var k=ulke(S.sehir);if(/^x_(kd_|as|hal|mey|koy_k)|kadin|hatun|yazmaci/.test(e.k)||e.id==='hanim'||e.id==='kiz'||e.id.slice(0,2)==='k:'&&((S.kisiler||[]).find(function(q){return 'k:'+q.id===e.id;})||{}).cins==='k')return 1;return e.id==='lord'||dogu(S.sehir)||k==='mos'||/alim|bilge|dervis|sinan|ebussuud|matrakci/.test(e.k)?0:2;}
function giydir(im,e,A){var w=im.width,ay=(AYAK[oda]||{})[e.m];if(!ay)return im;var ust=722/776*im.height,dip=im.height+(ay-e.y)/e.h,c=document.createElement('canvas');c.width=w;c.height=Math.round(dip+26);var x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);
 /* kıyafetin rengi: eteğin ortasından, tenle ağarmış yerler sayılmadan */
 var q=x.getImageData(w*.24|0,im.height*.72|0,w*.52|0,im.height*.2|0).data,P=[];for(var i=0;i<q.length;i+=28){var r=q[i],g=q[i+1],b=q[i+2];if(q[i+3]>240&&!(r>g*1.22&&g>b*1.08&&r>120))P.push([r,g,b]);}
 var med=function(k){var a=P.map(function(p){return p[k];}).sort(function(m,n){return m-n;});return a.length?a[a.length*.6|0]:70;},T_=tur(e),K=[med(0),med(1),med(2)],m=Math.max(K[0],K[1],K[2],1);if(m<52)K=K.map(function(v){return v*52/m;});if(T_===2)K=K.map(function(v){return v*.72+10;});
 var a=A[T_],en=Math.round(w*1.18),bo=Math.round((dip-ust)*1.02),t=document.createElement('canvas');t.width=en;t.height=bo;var y=t.getContext('2d',{willReadFrequently:true});y.drawImage(a,0,0,en,bo);var D=y.getImageData(0,0,en,bo),z=D.data;
 for(var j=0;j<z.length;j+=4){var u=z[j]/255*1.55,v=z[j+1]/255*1.5,n=z[j+2]/255*1.35,sa=Math.min(1,(j/4/en|0)/(bo*.12));var kr=.92-.3*((j/4/en|0)/bo);z[j]=(u*K[0]+v*88+n*112)*kr;z[j+1]=(u*K[1]+v*58+n*72)*kr;z[j+2]=(u*K[2]+v*38+n*42)*kr;z[j+3]*=sa;}
 var dg=im.height+((DEGME[oda]||{})[e.m]-e.y)/e.h;if(dg>0){x.globalCompositeOperation='source-atop';var gd=x.createLinearGradient(0,dg-190,0,dg);gd.addColorStop(0,'rgba(12,7,3,0)');gd.addColorStop(1,'rgba(12,7,3,.62)');x.fillStyle=gd;x.fillRect(0,dg-190,w,190);x.fillStyle='rgba(12,7,3,.62)';x.fillRect(0,dg,w,im.height);x.globalCompositeOperation='source-over';}
 y.putImageData(D,0,0);
 /* yere basan gölge, gövdenin arkasında kalır */
 x.drawImage(t,(w-en)/2,ust);x.globalCompositeOperation='destination-over';x.save();x.translate(w/2,dip-10);x.scale(1,.17);var g_=x.createRadialGradient(0,0,w*.12,0,0,w*.5);g_.addColorStop(0,'rgba(0,0,0,.9)');g_.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g_;x.fillRect(-w/2,-w/2,w,w);x.restore();return c;}
/* ================= RESİM KUTUSU ================= */
var kut=null,tuv,O=null,ket,pr,lf,kart=null,bozuk=0,oda='',anahtar='',L=[],el={},z0=.6,yuk={},yok={},son=0,T=0,hiz=0,hedef=null,tut=null,bekle=0,bosalt=0,az=false,ks=0,ksn=0,yv=0;
function uygun(){try{return !bozuk&&S&&S.ekran==='oyun'&&S.mod==='sehir'&&S.panel==='lord'&&UI.sekme==='harita'&&!(UI.m285&&UI.m285.lord)&&!UI.lordSek&&sahipOf(S.sehir)!=='oyuncu'&&!!document.querySelector('#app .win .m285g [data-t="sl79"]');}catch(e){return false;}}
function kur(){if(O)return true;kut=E('div','dr99');tuv=E('canvas');tuv.setAttribute('role','img');tuv.setAttribute('aria-label','Lordun salonu');O=window.ODA?window.ODA(tuv,{koptu:function(){yik();}}):null;if(!O){bozuk=1;kut=null;return false;}
 for(var a in ODALAR)O.kur(a,ODALAR[a]);ket=E('div');pr=E('div','pr');lf=E('p','dr-l');lf.setAttribute('role','status');kut.append(tuv,ket,lf,pr);
 tuv.addEventListener('pointerdown',function(e){if(tut)return;hedef=null;tut={id:e.pointerId,x:e.clientX,x0:e.clientX,y0:e.clientY,t:performance.now(),s:performance.now(),v:0};hiz=0;try{tuv.setPointerCapture(e.pointerId);}catch(x){}});
 tuv.addEventListener('pointermove',function(e){if(!tut||e.pointerId!==tut.id)return;var n=performance.now(),dt=Math.max(4,n-tut.s)/1000,dx=e.clientX-tut.x;tut.v+=(-dx/O.cam.z/dt-tut.v)*.45;tut.x=e.clientX;tut.s=n;O.cam.x=sx(O.cam.x-dx/O.cam.z);});
 var bit=function(e){if(!tut||e.pointerId!==tut.id)return;var t=tut;tut=null;if(e.type==='pointercancel')return;if(Math.abs(e.clientX-t.x0)+Math.abs(e.clientY-t.y0)<9&&performance.now()-t.t<600){var r=kut.getBoundingClientRect();vur(e.clientX-r.left,e.clientY-r.top);}else if(performance.now()-t.s<90)hiz=kis(t.v,-1800,1800);};
 tuv.addEventListener('pointerup',bit);tuv.addEventListener('pointercancel',bit);return true;}
/* ekran kartını bırak; dönünce yeniden kurulur */
function yik(){if(!O)return;var o=O;O=null;cancelAnimationFrame(bekle);bekle=0;if(kut)kut.remove();kut=null;kart=null;L=[];yuk={};anahtar='';oda='';o.boz();}
function sx(x){var y=kut.clientWidth/2/O.cam.z*1.08;return kis(x,y,O.W-y);}
/* boş kalan yer resme verilir: düğmeler alttaki çubuğun hemen üstünde biter */
function olc(){var w=kut.parentNode;if(!w)return;var g=w.querySelector('.m285g'),alt=innerHeight,n=document.querySelector('nav')||document.querySelector('.nav');var B=[].slice.call(document.querySelectorAll('#app [data-a="sekme"]')).filter(function(b){var r=b.getBoundingClientRect();return r.height&&r.top>innerHeight*.7;});B.forEach(function(b){alt=Math.min(alt,b.getBoundingClientRect().top);});
 var ust=kut.getBoundingClientRect().top+(document.scrollingElement?document.scrollingElement.scrollTop:0),ka=w.getBoundingClientRect().bottom-kut.getBoundingClientRect().bottom;var h=Math.round(kis(alt-ust-ka-16,280,560));if(kut.offsetHeight!==h)kut.style.height=h+'px';
 var en=kut.clientWidth;z0=Math.max(h/600,en/760);O.cam.z=z0;O.boyut();davet();}
/* salondakileri değiştirebilecek ne varsa: tanışma, gönül, izin */
function dokusu(){try{var t=oku().textContent,h=0;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))|0;return h+(window.__sy79.kabul(S.sehir)?'e':'h');}catch(e){return '';}}
function tak(){var s=document.querySelector('#app .win .hy-s.sl');if(!s||!kur())return;clearTimeout(bosalt);bosalt=0;var w=s.closest('.win');w.classList.add('dr-w');s.replaceWith(kut);
 var d=dogu(S.sehir),g=w.querySelector('.m285g');[].forEach.call(g.children,function(b){b.style.setProperty('--kr','url('+(b.dataset.t==='sl79'?(d?'kart/mekan/divan.jpg':'kart/arka/s_saray_bati.jpg'):b.dataset.t==='lord159'?'kart/arka/s_elci_salonu.jpg':/Cami/.test(b.textContent)?'kart/mekan/cami.jpg':'kart/mekan/kilise.jpg')+')');});
 var y=d?'salon_d':'salon_b',a=[y,S.sehir,S.gun,S.cins,dokusu()].join('|'),kisi=anahtar.split('|').slice(0,3).join()===a.split('|').slice(0,3).join();az=!!(typeof CFG!=='undefined'&&CFG.az)||matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(a!==anahtar){kapaKart();lf.textContent='';}
 if(!yuk[y]){kut.classList.remove('hz');yuk[y]=Promise.all([R('kart/oda/'+y+'.webp'),R('kart/oda/'+y+'_m.webp')]).then(function(r){if(!O)return;for(var q in ODALAR)if(q!==y&&O.hazir(q)){O.birak(q);delete yuk[q];}O.oda(y,r[0],r[1]);});}
 var o=O;yuk[y].then(function(){if(!O||O!==o||!kut.isConnected)return;var ilk=anahtar!==a;oda=y;O.gec(y);var q=ODALAR[y];if(ilk&&kisi){anahtar=a;olc();diz();}else if(ilk){anahtar=a;olc();O.cam.y=q.cy+2;O.cam.x=sx(q.acil[1]);diz();hedef={x:sx(q.acil[0]),a:O.cam.x,t:0};if(az){O.cam.x=hedef.x;hedef=null;}}else olc();
  O.durum.gun=q.gun||0;O.durum.az=az?0:1;O.durum.kor=0;kut.classList.add('hz');if(!bekle){son=0;bekle=requestAnimationFrame(dongu);}}).catch(function(e){if(window.console)console.error('dr99',e);bozuk=1;yik();render();});}
var salonL=[];
function diz(){salonL=salon();ket.textContent='';el={};O.temizle([]);
 L=salonL.map(function(e,i){var v=(window.CANLI_PORTRE_VERI||{})[e.r];if(v){var q=Math.min(1.3,.74/v[2]);e.y-=kis((596-(776-v[1]/2)*q)*e.h*.8,0,45);e.h*=q;}
  return Object.assign(e,{k:e.r,f:i*1.7,soluk:0,egim:0,bas:0,yon:1,par:1,golge:0,sr:0});});
 L.forEach(function(e){if(!O.var_(e.k)&&!yok[e.k]){var o=O;Promise.all([R('por/boy/'+e.k+'.webp'),altlar().catch(function(){return null;})]).then(function(r){if(O!==o)return;var c=r[1]?giydir(r[0],e,r[1]):r[0];if(!e.dip){e.dip=1;e.y+=(c.height-r[0].height)*e.h;e.bo=r[0].height;}O.kisi(e.k,c);},function(){yok[e.k]=1;});}
  var b=E('button','dr-e'+(e.yeni?' var':''));b.type='button';b.append(E('span','',e.ad),E('i'));b.setAttribute('aria-label',e.ad);b.onclick=function(x){x.stopPropagation();dokun(e);};ket.append(b);el[e.id]=b;});}
function kutu(e){var b=O.boy[e.k]||[584,776],d=O.masaD(e.m),alt=e.dip?(b[1]-e.bo)*e.h:0,a=O.ekran(e.x,e.y-(b[1]-(e.bo||b[1])*.07)*e.h,d),c=O.ekran(e.x,e.y-alt,d);return {x:a[0],ust:a[1],alt:c[1],y:b[0]*e.h*O.cam.z*.36};}
function vur(x,y){if(kart)return kapaKart();var en=null,m=1e9;L.forEach(function(e){var q=kutu(e),u=Math.abs(x-q.x);if(u<Math.max(26,q.y)&&y>q.ust-12&&y<q.alt+30){var s=u-O.masaD(e.m)*40;if(s<m){m=s;en=e;}}});if(en)dokun(en);}
function dokun(e){if(!O||!kut.isConnected)return;kapaKart();lf.textContent='';hedef={x:sx(e.x),a:O.cam.x,t:0};if(az){O.cam.x=hedef.x;hedef=null;}e.ac();}
/* ---- söz ve seçenek ---- */
var lt=0;function fisilda(id,s){if(!lf)return;lf.textContent=s;clearTimeout(lt);lt=setTimeout(function(){if(lf)lf.textContent='';},3200+s.length*45);}
function kapaKart(){if(kart){kart.remove();kart=null;}}
function sor(ad,s,B){kapaKart();if(!kut)return;kart=E('div','dr-k');kart.setAttribute('role','group');kart.setAttribute('aria-label',ad);var x=E('button','x','×');x.type='button';x.setAttribute('aria-label','Kapat');x.onclick=kapaKart;var d=E('div');B.forEach(function(q){var b=E('button','',q[0]);b.type='button';b.onclick=function(){kapaKart();q[1]();};d.append(b);});kart.append(E('b','',ad));if(s)kart.append(E('p','',s));kart.append(d,x);kut.append(kart);}
/* ---- döngü ---- */
var atla=0,sz=6,bk=0;
function dongu(ms){bekle=0;if(!O||!kut||!kut.isConnected||!oda)return;bekle=requestAnimationFrame(dongu);if(document.hidden)return;var g=son?(ms-son)/1000:.016,dt=Math.min(.05,g);son=ms;T+=dt;
 if((bk-=dt)<0){bk=.5;var r=kut.getBoundingClientRect(),t=document.elementFromPoint(innerWidth/2,kis(r.top+r.height*.4,1,innerHeight-1));atla=t&&!kut.contains(t)||r.bottom<0?1:0;}
 if(atla&&++atla%10)return;
 if(g<.5&&!atla){ks++;ksn+=g;if(ksn>=1){var fp=ks/ksn;ks=ksn=0;yv=T>5&&fp<42?yv+1:0;if(yv>=4){yv=-9;O.kis();}}}
 var c=O.cam;if(hedef){hedef.t+=dt/.9;var q=Math.min(1,hedef.t),u=q*q*(3-2*q);c.x=hedef.a+(hedef.x-hedef.a)*u;if(q>=1)hedef=null;}else if(!tut&&hiz){c.x=sx(c.x+hiz*dt);hiz*=Math.exp(-dt*3.4);if(Math.abs(hiz)<4)hiz=0;}
 if((sz-=dt)<0&&!kart&&!atla&&L.length){sz=9+Math.random()*8;var W_=kut.clientWidth,Y=L.filter(function(e){var p=kutu(e);return e.lf&&p.x>30&&p.x<W_-30;});if(Y.length&&!lf.textContent){var e_=sec1(Y);fisilda(e_.id,e_.ad+': “'+sec1(e_.lf)+'”');}}
 var W=kut.clientWidth,en=null,m=1e9;L.forEach(function(e){e.soluk=az?0:.0035*Math.sin(T*1.7+e.f);e.egim=az?0:.012*Math.sin(T*.55+e.f*2);if(O.var_(e.k))e.sr+=(1-e.sr)*(1-Math.exp(-dt*7));e.p=kutu(e);var u=Math.abs(e.p.x-W/2);if(u<m){m=u;en=e;}});
 L.forEach(function(e){var b=el[e.id],g_=e.p.x>14&&e.p.x<W-14&&e.sr>.3&&!kart;b.style.visibility=g_?'visible':'hidden';if(!g_)return;b.classList.toggle('ad',e===en);if(!e.w)e.w=b.offsetWidth||60;b.style.transform='translate('+(e.p.x-e.w/2).toFixed(1)+'px,'+Math.max(2,e.p.ust-50).toFixed(1)+'px)';});
 /* adı uzun olanın yazısı kenardan taşmasın */
 if(en&&el[en.id]){var yarim=en.w/2,ks_=kis(en.p.x,yarim+4,W-yarim-4)-en.p.x;el[en.id].firstChild.style.translate=ks_.toFixed(1)+'px 0';}
 O.ciz(T,L);}
/* davet kartı düğmeleri örtmesin: resmin üstüne, düğmelerin yukarısına */
function davet(){var k=document.getElementById('dv67'),g=document.querySelector('#app .win .m285g');if(!k)return;if(!g){k.style.top=k.style.bottom='';return;}var r=g.getBoundingClientRect(),h=k.offsetHeight,u=r.top-h-8;if(u<50){k.style.top=k.style.bottom='';return;}k.style.bottom='auto';k.style.top=Math.round(u)+'px';}
var ro=typeof ResizeObserver==='function'?new ResizeObserver(davet):null,roK=null;
new MutationObserver(function(){var k=document.getElementById('dv67');if(k!==roK){if(ro){ro.disconnect();if(k)ro.observe(k);}roK=k;}davet();}).observe(document.body,{childList:true});addEventListener('scroll',davet,{passive:true});addEventListener('resize',function(){if(O&&kut&&kut.isConnected&&oda){olc();O.cam.x=sx(O.cam.x);}davet();});
/* ekranın boyu sonradan değişse de yeri doğru kalsın */
setInterval(function(){if(document.getElementById('dv67'))davet();},400);
var _r=render;render=function(){var r=_r.apply(this,arguments);try{if(uygun())tak();else if(O&&!bosalt)bosalt=setTimeout(function(){bosalt=0;if(O&&(!kut||!kut.isConnected))yik();},20000);davet();}catch(e){if(window.console)console.error('dr99',e);}return r;};
window.__dr99={acik:function(){return !!(kut&&kut.isConnected&&oda);},L:function(){return L;},O:function(){return O;},dokun:dokun,oku:oku,kut:function(){return kut;},kutu:kutu,uygun:uygun,yik:yik};
})();
