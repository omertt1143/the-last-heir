/* DENİZ: liman şehirlerinden denize açılma (harita, filo, deniz savaşı).
   Oyunun kendisi deniz/ klasöründe ayrı bir sayfadır ve tam ekran bir çerçevede açılır; kural ve çizim oradadır.
   Burada yalnız bağlantı vardır: akçe, gün, beceri, nam, savaşlar ve kayıt (S.dnz = {l: filo ve tersane, h: deniz haritası, yolda}).
   Denizde geçen günler limana yanaşınca toplu işler (varis); yanaşılan şehir oyuncunun şehri olur. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||window.__dnz)return;
var LIM=['istanbul','izmir','selanik','trabzon','kefe','venedik','zara','kandiye','cenova','napoli','marsilya'];
var KUTU=null,BEK=0,HATA=0;
var yt=function(ad){try{return window.__bcV?window.__bcV(ad):0;}catch(e){return 0;}};
var st=function(){return S.dnz=S.dnz||{l:null,h:null,yolda:0};};
var limanVar=function(c){return LIM.indexOf(c)>=0&&!!CITIES[c];};
var kls=function(a,b,c){return Math.max(b,Math.min(c,a));};
function gunler(n){for(var i=0;i<n&&!S.olum;i++)gunIsle();}
var api={
  para:function(){return Math.round(S.para||0);},
  paraYaz:function(v){S.para=Math.max(0,Math.round(v)||0);},
  veri:function(){var d=st(),b=(S.beceri&&S.beceri.denizcilik)||0,ps=0;try{ps=window.__bcP?window.__bcP('denizcilik'):0;}catch(e){}
    return JSON.parse(JSON.stringify({ev:(S.civ&&S.civ.k)||'osm',sehir:limanVar(S.sehir)?S.sehir:'istanbul',yolda:d.yolda?1:0,liman:d.l,harita:d.h,
      yet:{den:Math.round(Math.min(300,b*.4)),levent:yt('Levent'),reis:yt('Korsan reisi'),avci:yt('Korsan avcısı'),ruz:yt('Rüzgâr bilir')},hizC:1+.015*ps,
      fx:typeof CFG!=='undefined'&&CFG.fx||'y',az:typeof CFG!=='undefined'&&CFG.az?1:0}));},
  savasta:function(k){try{return typeof savasta==='function'&&!!savasta(k);}catch(e){return false;}},
  benim:function(c){try{return sahipOf(c)==='oyuncu';}catch(e){return false;}},
  ses:function(){try{if(typeof CFG!=='undefined'&&CFG.ses===false)return 0;return window.sesVol?kls(window.sesVol('vSfx'),0,1):1;}catch(e){return 1;}},
  yaz:function(l,h,yolda){var d=st();d.l=JSON.parse(JSON.stringify(l));d.h=JSON.parse(JSON.stringify(h));d.yolda=yolda?1:0;try{kaydet();}catch(e){}},
  /* limana varış: günler işler, oyunun kendi yolculuk bitişi çalışır (beceri, varış olayları) */
  varis:function(c,n){try{if(!limanVar(c)||S.olum)return;if(c===S.sehir&&n<1)return;n=Math.max(1,Math.min(400,n));
      S.hedef=S.hedefYer=null;S.poz218=null;S.aktif={tur:'yol',from:S.sehir,to:c,gun:n,gecen:n,p:1,sure:1,durdu:true,encBakildi:true,duraklar:[],durakI:0,deniz:true,prev:snap()};
      gunler(n);if(S.aktif)bitir();S.sehir=c;S.mod='sehir';S.panel=null;kaydet();if(S.olum)api.kapat();}
    catch(e){S.aktif=null;S.sehir=c;if(window.console)console.error('deniz varis',e);}},
  savas:function(o){try{if(o.s==='zafer'){if(o.nam>0)itibarEkle(o.nam*.5);kazan('denizcilik',8+3*(o.batan||0));kazan('taktik',3);}else kazan('denizcilik',4);
      if(o.korku<0)S.korku=kls((S.korku||0)+Math.round(o.korku/2),0,100);/* merhamet korkuyu azaltır */
      if(o.korku>0&&typeof korkuEkle==='function')korkuEkle(Math.round(o.korku/2));
      /* dost krallığın gemisine saldırdıysa liman beyleri soğur */
      if(o.dost0&&S.lordIliski)LIM.forEach(function(c){if(CITIES[c]&&sahipOf(c)===o.kul)S.lordIliski[c]=kls((S.lordIliski[c]||0)-(o.tur==='bey'?10:6),-100,100);});
      if(o.s==='zafer')gunlukYaz(o.kul==='kor'?'Denizde bir korsan filosunu yendin.':(KUL_AD[o.kul]||'Yabancı')+(o.tur==='yuk'?' tüccarını denizde soydun.':' filosunu denizde yendin.'));}
    catch(e){if(window.console)console.error('deniz savas',e);}},
  /* ana haritanın karası: parseller, şehirler, bölge adları; deniz haritası bunları aynı renklerle çizer */
  kara:function(){var o={P:[],S:[],I:{},Y:null},rk=function(k){return k==='oyuncu'?'#f2c75c':(KUL_RENK[k]||'#dddddd');},G=null;try{G=window.__gl29api.G;}catch(e){}
    try{var g=parselGeo();Object.keys(g).forEach(function(c){var p=g[c];if(p&&p.length>2&&CITIES[c])o.P.push({c:rk(sahipOf(c)),k:sahipOf(c),n:p.map(function(e){return [e[0][0],e[0][1],e[1]===-1?null:e[1]!=null&&CITIES[e[1]]&&sahipOf(e[1])!==sahipOf(c)?1:0];})});});}catch(e){}
    try{Object.keys(CITIES).forEach(function(c){var k=sahipOf(c),b=(CITY_EK[c]&&CITY_EK[c].b>=3)?1:0,i=k+b;o.S.push({id:c,ad:CITIES[c].ad,x:CITIES[c].x,y:CITIES[c].y,b:b,r:rk(k),i:i});if(o.I[i]==null)o.I[i]=G&&G.ikon?G.ikon(k,b):'';});}catch(e){}
    try{o.Y=G&&G.yazilar?G.yazilar():null;}catch(e){}return JSON.parse(JSON.stringify(o));},
  ogrendi:function(v){var d=st();if(v)d.og=1;return !!d.og;},
  hazir:function(){HATA=0;clearTimeout(BEK);if(KUTU){var p=KUTU.querySelector('.dnzp');if(p)p.remove();}},
  kapat:function(){clearTimeout(BEK);var k=KUTU;KUTU=null;if(k)k.remove();document.body.classList.remove('dnzv');if(!S)return;
    if(S.dnz)S.dnz.yolda=0;S.aktif=null;S.panel=null;S.mod='dunya';UI.sekme='harita';UI.sm36=S.sehir;UI.sm36don=0;try{kaydet();}catch(e){}render();}
};
function ac(){if(KUTU)return;st();S.hedef=S.hedefYer=null;UI.sm36=null;UI.sm36don=0;S.panel=null;S.mod='sehir';
  /* çerçeve sayfanın dışında durur: render() ona dokunmaz */
  var o=document.createElement('div');o.id='dnz60';o.innerHTML='<div class="dnzp"><b>Limana iniliyor…</b><button type="button" hidden>Vazgeç</button></div>';
  var f=document.createElement('iframe');f.title='Deniz haritası';f.setAttribute('allow','autoplay');
  f.addEventListener('load',function(){try{var c=getComputedStyle(o),r=f.contentDocument.documentElement.style;r.setProperty('--ust',c.paddingTop);r.setProperty('--alt',c.paddingBottom);}catch(e){}});
  f.src='deniz/index.html';o.insertBefore(f,o.firstChild);document.body.appendChild(o);document.body.classList.add('dnzv');KUTU=o;
  var b=o.querySelector('button');b.onclick=function(){HATA=1;api.kapat();};BEK=setTimeout(function(){b.hidden=false;},7000);
  render();}
var y=document.createElement('style');
y.textContent='#dnz60{position:fixed;inset:0;z-index:9000;background:#0c3b52;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}#dnz60 iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}'+
'#dnz60 .dnzp{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#0a2148;color:#f4efe2;font-size:20px}#dnz60 .dnzp button{min-height:48px;padding:8px 26px;font:inherit;font-size:16px;color:#f4efe2;background:#12305f;border:1px solid #8f6a26;border-radius:12px}'+
'body.dnzv #app,body.dnzv #nav{visibility:hidden}';
document.head.appendChild(y);
/* oyun denizdeyken kapatıldıysa kaldığı yerden denizde açılır */
var _r=render;render=function(){var r=_r.apply(this,arguments);try{if(!KUTU&&!HATA&&S&&S.ekran==='oyun'&&S.dnz&&S.dnz.yolda&&!S.olum&&!S.aktif&&!S.savas&&!S.duello&&!S.kusatma)setTimeout(function(){if(!KUTU&&S&&S.ekran==='oyun'&&S.dnz&&S.dnz.yolda&&!S.olum)ac();},0);}catch(e){}return r;};
window.__dnz={api:api,ac:ac,var:limanVar,acik:function(){return !!KUTU;}};
})();
