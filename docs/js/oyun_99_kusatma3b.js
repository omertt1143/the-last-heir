/* 3 BOYUTLU KUŞATMA VE ŞEHİR SAVUNMASI (window.__k3b).
   Görüntü ayrı sayfadadır (kusatma3b/index.html, three.js), deniz haritası gibi çerçeve içinde açılır. Kurallar burada kalır:
   oyun_11 (günler, eylemler), oyun_45 (hücum sonucu), oyun_46 (gizli işler), oyun_48/50 (savunma). Bu dosya sayfanın çağırdığı köprüdür, kendi dengesi yoktur.
   Açık değilse (WebGL ya da importmap yok, dosya:// ile açıldı, sayfa yüklenemedi, Ayarlar › Görüntü › Klasik) eski 2B ekranlar (oyun_45, 47, 50) aynen çalışır. */
(function(){
'use strict';
if(typeof document==='undefined'||!document.body||!document.createElement||window.__sim196||window.__k3b||!window.__kf41f||!window.__ab43||!window.__gv42||!window.__kc216f)return;
const KF=window.__kf41f,KC=window.__kc216f,GV=window.__gv42,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),R=Math.random,ATIS=3;
const erz=()=>{try{return erzakGun()||0;}catch(e){return 0;}},muh=()=>{try{return muhEf();}catch(e){return 0;}},oran=()=>{try{return orduOran();}catch(e){return {piyade:1,okcu:0};}},M=k=>k.motor214=k.motor214||{};
let KUTU=null,W3=null,hazir=false,bozuk=false,BEK=0,SIL=0,ZA=0,SV=null,YAY=null,glv=null,MSJ='',SAK=null;
/* ---------- açık mı ---------- */
function gl(){if(glv!=null)return glv;glv=false;try{const c=document.createElement('canvas'),g=c.getContext('webgl2');glv=!!g&&!!(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('importmap'));const e=g&&g.getExtension('WEBGL_lose_context');if(e)e.loseContext();}catch(e){}return glv;}
const var_=()=>!bozuk&&!window.__eskiSavas&&!window.__k3yok/* eski ekranın sınamaları */&&location.protocol!=='file:'&&!(typeof CFG!=='undefined'&&CFG&&CFG.k3b==='0')&&gl();
const kus=()=>{const k=typeof S!=='undefined'&&S&&S.kusatma;return !!(k&&!k.bitti&&!S.savas&&!S.duello&&!S.esirSecim&&document.querySelector('#app .kf41y'));};
/* ---------- çerçeve ---------- */
function kutuAc(){if(KUTU)return;hazir=false;W3=null;const o=document.createElement('div');o.id='k3b';o.hidden=true;o.innerHTML='<div class="k3y"><b>Kale hazırlanıyor…</b><button type="button" hidden>Klasik ekranla aç</button></div>';
 const f=document.createElement('iframe');f.title='Kuşatma';f.setAttribute('allow','autoplay');f.addEventListener('load',()=>{try{const c=getComputedStyle(o),r=f.contentDocument.documentElement.style;r.setProperty('--ust',c.paddingTop);r.setProperty('--alt',c.paddingBottom);}catch(e){}});f.src='kusatma3b/index.html';o.insertBefore(f,o.firstChild);document.body.appendChild(o);KUTU=o;
 const b=o.querySelector('.k3y button');b.onclick=()=>vazgec();clearTimeout(BEK);BEK=setTimeout(()=>{b.hidden=false;},9000);}
function kutuSil(){clearTimeout(BEK);clearTimeout(SIL);if(KUTU)KUTU.remove();KUTU=null;W3=null;hazir=false;}
/* 3B açılamadı: bu oturumda eski ekranla sürer */
function vazgec(){bozuk=true;ZA=0;const s=SV;SV=null;kutuSil();document.body.classList.remove('k3bacik');if(s)s.klasik();render();}
const acikMi=()=>!!KUTU&&!KUTU.hidden;
function bagla(){const k=S&&S.kusatma,v=var_();
 if(v&&hazir&&k&&k.bitti&&k.zafer&&!k.k3z&&!S.savas&&!S.esirSecim){k.k3z=1;ZA=1;KUTU.hidden=false;W3.zafer(k.ad);setTimeout(zaferBit,window.__k3hiz?0:4300);}
 if(ZA&&!(k&&k.bitti))ZA=0;const ac=v&&(ZA||!!SV||kus());if(ac)kutuAc();if(!KUTU)return document.body.classList.remove('k3bacik');
 const once=!KUTU.hidden;KUTU.hidden=!ac;KUTU.classList.toggle('sav',!!SV);document.body.classList.toggle('k3bacik',ac);
 if(ac){clearTimeout(SIL);SIL=0;if(hazir&&!ZA){const m=SV?'':MSJ;MSJ='';W3.guncelle(m);}}
 else if(!SIL&&!(k&&!k.bitti)){SIL=setTimeout(()=>{SIL=0;if(KUTU&&KUTU.hidden)kutuSil();},15000);}
 if(once!==ac&&hazir)W3.gorunur(ac);}
function zaferBit(){if(!ZA)return;ZA=0;if(SAK){S.son=SAK;SAK=null;}render();}
/* ---------- kuralı çalıştırır; yardım ordusu geldiyse meydan savaşı çıkar (oyun_45 islem ile aynı) ---------- */
function islem(f){const k=S.kusatma;let son='';try{let m=f()||'';if(S.kusatma===k&&!k.bitti&&k.tetik==='yardim'&&window.__ks114f){window.__ks114f.yardimSavas(k,false);m+=' Yardım ordusu geldi! Meydan savaşı başlıyor.';}son=String(m).replace(/\s+/g,' ').trim();if(S.kusatma===k&&!k.bitti&&!S.savas){S.son=null;MSJ=son;}else S.son=m?{metin:m,chg:[]}:null;kaydet();render();}catch(e){if(window.console)console.error('k3b',e);render();}return son;}
const surYaz=()=>{const k=S.kusatma;if(k)k.sur=KC.hesapSur(KC.C(k));};
/* ---------- gizli işler: 2B oyunlar oyun_46'da kalır; pusu ve gece baskını 3B oynanır, sonucu aynı uygula() yazar ---------- */
function is(k){if(k==='muttefik')return islem(()=>{window.__mutYardim.cagir();return (S.kusatma.kayit&&S.kusatma.kayit[0])||'';});return GV.ac(k,S.kusatma,islem);}
function uygula(is_,tur,ek,o,b,son){return islem(()=>{const k=S.kusatma;try{kusGun(0);}catch(e){}GV.kur42(tur,ek);let m=GV.ISLER[is_].uygula.call(o,k,b);if(son)m+=son()||'';if(S.kusatma===k&&!k.bitti){if(k.garnizon<=0)return kusZafer();(k.kayit=k.kayit||[]).unshift(m);k.kayit=k.kayit.slice(0,8);}return m;});}
/* gece baskını (oyun_45 geceBaskin): çıkar mı, nöbetçilere bırakılırsa ne olur */
const geldiMi=k=>{const z=KF.komutan(k).z;if((k.gun||0)-(k.gb41==null?-9:k.gb41)<4||R()>.08+.17*z||k.garnizon<k.ilk*.25)return false;k.gb41=k.gun||0;return true;};
const AD={koc:'Koçbaşı',mancinik:'Mancınık',top:'Top',kule:'Kule'};
const kayit=(k,m)=>{(k.kayit=k.kayit||[]).unshift(m);k.kayit=k.kayit.slice(0,8);};
/* o gün yazılan yeni olay; eski kayıt yeniden söylenmez */
const yeni=()=>{const o=(S.kusatma.kayit||[])[0];return ()=>{const k=S.kusatma,m=k&&k.kayit&&k.kayit[0];return m&&m!==o?m:'';};};
const api={
 get S(){return S;},get K(){return S.kusatma;},get C(){return KC.C(S.kusatma);},get acik(){return acikMi()&&!window.__gv42on;},get SV(){return SV;},
 var:var_,olur:()=>location.protocol!=='file:'&&gl(),get hazir(){return hazir;},get W3(){return W3;},get kutu(){return KUTU;},
 bagla3(w){W3=w;},
 oldu(){hazir=true;clearTimeout(BEK);if(KUTU){const y=KUTU.querySelector('.k3y');if(y)y.hidden=true;}bagla();},hata(e){if(window.console)console.error('k3b',e);vazgec();},
 ses(){if(typeof CFG==='undefined'||!CFG)return 1;if(CFG.ses===false)return 0;const a=CFG.vMas==null?1:CFG.vMas,b=CFG.vSfx==null?1:CFG.vSfx;return a*b;},tit(n){try{if(CFG.tit!==false&&navigator.vibrate)navigator.vibrate(n);}catch(e){}},
 tip:()=>SV?SV.kale:KC.geo(S.kusatma).ad,dusman:()=>{let k='';try{k=sahipOf(S.kusatma.sehir);}catch(e){}const D=window.SAVUNMA48&&window.SAVUNMA48.DUSMAN[k];return D?D.p:'e_p';},
 asama:()=>window.__ab43.asama(S.kusatma),ordu:()=>orduSay(),oran,erzak:erz,muh,zeka:()=>KF.komutan(S.kusatma).z,komutan:()=>KF.komutan(S.kusatma),
 biz(){return orduGucHam()*(S.asker.moral/100)*(1+S.beceri.taktik/1000)*(.8+.4*oran().piyade)*(erz()>0?1:.85);},bcSur:t=>window.__bcSur?window.__bcSur(t):1,
 bil(){const k=S.kusatma;return !!(k.gorYemek||k.kesif||(S.beceri.izsurme||0)>=100||k.gun>5);},yemekTam(){let b=3;try{b=CITY_EK[S.kusatma.sehir].b;}catch(e){}return 26+b*3;},
 para:()=>S.para,fmt:n=>{try{return fmt(Math.round(n));}catch(e){return String(Math.round(n));}},
 basla(){try{kusGun(0);}catch(e){}},surYaz,kaydet(){try{kaydet();}catch(e){}},
 /* kamp: atış, alet, gün */
 atis(a){const k=S.kusatma,g=k.gun||0,e=k.bm41&&k.bm41.g===g?k.bm41.el:{mancinik:ATIS,top:ATIS};return a==null?e:e[a]||0;},atti(a){const e=api.atis();k3bEl(e,a);},
 vurdu(huc){const k=S.kusatma;k.sur=KC.hesapSur(KC.C(k));k.moral=cl(k.moral-3,5,100);try{kazan('muhendis',3);}catch(e){}if(huc)return;if(k.garnizon<=0)yap(()=>kusZafer());else api.kaydet();},
 kayip:n=>askerKayipSv(Math.max(0,Math.round(n))),yandi(t){const k=S.kusatma;M(k)[t]=0;kayit(k,`${AD[t]} yandı.`);api.kaydet();},
 motor:()=>M(S.kusatma),AD,malz:k=>k==='kule'?{kereste:Math.round(20*(1-.2*(window.__bcV?window.__bcV('Tutumlu marangoz'):0)))}:kusMalz(k),stok:k=>S.stok[k]||0,
 sure:k=>({koc:2,mancinik:Math.max(3,5-Math.floor(muh()/200)),top:Math.max(4,6-Math.floor(muh()/250)),kule:4})[k],
 eksik(k){if(k==='mancinik'&&muh()<100)return 'Mühendislik 100 ya da bir mühendis yoldaş gerek.';if(k==='top'&&muh()<300)return 'Mühendislik 300 ya da usta bir mühendis yoldaş gerek.';const m=api.malz(k);for(const x in m)if((S.stok[x]||0)<m[x])return `${AD[k]} için ${Object.keys(m).map(a=>m[a]+' '+(MALLAR[a]?MALLAR[a].ad.toLocaleLowerCase('tr'):a)).join(', ')} gerek.`;return '';},
 malzYaz:k=>{const m=api.malz(k);return Object.keys(m).map(a=>m[a]+' '+(MALLAR[a]?MALLAR[a].ad.toLocaleLowerCase('tr'):a)).join(', ');},
 kur(k){if(k==='kule')return islem(()=>{const K=S.kusatma,ke=api.malz('kule').kereste;if(M(K).kule)return '';if((S.stok.kereste||0)<ke)return `Kule için ${ke} kereste gerek.`;S.stok.kereste-=ke;M(K).kule=1;kusGun(4);try{kazan('muhendis',10);}catch(e){}kayit(K,'Dört günde bir kuşatma kulesi yükselttin.');return 'Kule hazır, hücumda sura yapışacak.';});
  return islem(()=>{const K=S.kusatma,c=KC.C(K),d=c.duvar.slice(),kp=c.kapi,s0=K.sur,g0=K.gun||0,m=kusEylem(k);if(S.kusatma!==K||!M(K)[k])return m;c.duvar=d;c.kapi=kp;K.sur=s0;return `${AD[k]} ${K.gun-g0} günde hazır oldu. ${k==='koc'?'Hücumda kapıya kendisi yürür.':'Surları onunla döversin.'}`;});},
 gun(){const y=yeni();islem(()=>{kusGun(1);return 'Bir gün geçti. '+y();});},
 gunGec(){let g=false;const y=yeni();islem(()=>{kusGun(1);const k=S.kusatma;if(!k||k.bitti)return '';if(k.tetik!=='yardim')g=geldiMi(k);return g?'':'Bir gün geçti. '+y();});if(g&&kus()&&W3)W3.gece();},
 geceOto(L){return islem(()=>{const k=S.kusatma;if(L.length&&!k.tahkim){const t=L[0|R()*L.length];M(k)[t]=0;kayit(k,`Gece baskını: ${AD[t]} yandı.`);return `Gece baskın yaptılar! Başında asker olmayan alet yandı: ${AD[t]}.`;}
  const d=Math.max(2,Math.round(k.garnizon*.05));k.garnizon=Math.max(1,k.garnizon-d);const l=askerKayipSv(Math.max(1,Math.round(d*.6)));return `Nöbetçilerin baskını püskürttü: ${d} savunan düştü, ${l} asker kaybettin.`;});},
 /* 3B gece baskını: kayıp ölçüsü tahkim oyunuyla aynı */
 baskin(p){return islem(()=>{const k=S.kusatma,d=Math.round(p.oldu*k.garnizon*.004);k.garnizon=Math.max(1,k.garnizon-d);if(p.bey)k.moral=cl(k.moral-5,5,100);p.yan.forEach(t=>{M(k)[t]=0;kayit(k,`Gece baskını: ${AD[t]} yandı.`);});const l=askerKayipSv(Math.max(1,Math.round(orduSay()*(p.ok?.008*p.ko+.025*(1-p.p)+.004:.05))));try{kazan('taktik',4);}catch(e){}return `Kalede ${d} savunan eksildi, ${l} asker kaybettin.${p.bey?' Beyi düşünce kalenin direnci kırıldı.':''}`;});},
 ey:k=>islem(()=>kusEylem(k)),is,engel:k=>GV.bitmis(k,S.kusatma)||GV.engel(k,S.kusatma),bitmis:k=>GV.bitmis(k,S.kusatma),GUN:GV.GUN,
 birlik:n=>GV.turler(n).map(t=>({t,ad:ASKERLER[t].ad,n:Math.min(n,S.ordu[t]),q:GV.nit(t),okcu:ASKERLER[t].sinif==='okcu'})),
 pusu(tur,ek,p,b){return uygula('abluka',tur,ek,p,b,()=>{if(p.haz){S.para+=200;return ' Hazine arabasından 200 akçe çıktı.';}return '';});},
 tahkim(tur,ek,p,b){return uygula('tahkim',tur,ek,p,b,()=>{if(p.bey){S.kusatma.moral=cl(S.kusatma.moral-5,5,100);return ' Beyi düşünce kalenin direnci kırıldı.';}return '';});},
 muttefik(){const m=window.__mutYardim;return m&&m.var()?{ad:m.ad(),yeter:m.yeter()}:null;},casus:()=>!!(window.__cs91&&window.__cs91.hazir(S.kusatma)),casusAc:()=>islem(()=>window.__cs91.kapiAc(S.kusatma)),
 kamp(dogrudan){const k=S.kusatma,c=KC.C(k);k.asama43='kamp';if(dogrudan){if(c.kapi<=12)c.kapi=0;c.duvar=c.duvar.map(v=>v<=12?0:v);k.sur=KC.hesapSur(c);k.hemen41=1;kaydet();render();}else islem(()=>{kusGun(1);return 'Kamp kuruldu. Sağ üstteki menüden aletini kur.';});},
 envanter(){UI.sekme='envanter';render();},klasik(){if(typeof CFG!=='undefined'&&CFG){CFG.k3b='0';try{cfgKaydet();}catch(e){}}const s=SV;SV=null;kutuSil();if(s)s.klasik();render();},
 /* hücum */
 yayAl(){YAY=window.__ok62?window.__ok62.savas():null;return YAY;},get yay(){return YAY;},okAtti(){if(!YAY)return;YAY.n--;YAY.at++;window.__ok62.esit(YAY);},okVar:()=>YAY?YAY.n:Math.round(S.oklar||0),
 hucumBitti(h){const y=YAY;YAY=null;KF.bitir3(h,y);},
 /* savunma (oyun_50 çağırır) */
 islem,
 sav(a){SV=a;bagla();return true;},savBitti(){SV=null;},zaferBit};
function k3bEl(e,a){const k=S.kusatma;k.bm41={g:k.gun||0,el:Object.assign({mancinik:0,top:0},e,{[a]:Math.max(0,(e[a]||0)-1)})};api.kaydet();}
window.__k3b=api;
/* kuşatma sürerken oyunun sonuç yazısı 3B ekranda gösterilir, ayrıca bildirim çıkmaz */
const _r=render;render=function(){try{const k=S&&S.kusatma;if(k&&!k.bitti&&!S.savas&&S.son&&S.son.metin&&acikMi()&&hazir&&!SV){MSJ=S.son.metin;S.son=null;}/* zafer sahnesi bitmeden sonuç kartı üstünü örtmesin */else if(k&&k.bitti&&k.zafer&&!k.k3z&&hazir&&!SV&&var_()&&!S.savas&&!S.esirSecim&&S.son){SAK=S.son;S.son=null;}}catch(e){}const x=_r.apply(this,arguments);try{bagla();}catch(e){if(window.console)console.error('k3b',e);}if(SAK&&!ZA){S.son=SAK;SAK=null;return render();}return x;};
/* Ayarlar › Görüntü (düğmesi oyun_35'te) */
window.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-a="k3bSet"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();const v=b.dataset.v;CFG.k3b=v;bozuk=false;try{cfgKaydet();}catch(x){}b.dataset.v=v==='1'?'0':'1';b.setAttribute('aria-checked',v==='1'?'true':'false');if(v==='0'&&!SV)kutuSil();if(S&&S.kusatma)render();},true);
const y=document.createElement('style');y.textContent='body.k3bacik{overflow:hidden}body.k3bacik #nav,body.k3bacik #topbar{display:none!important}body.k3bacik #app{visibility:hidden}#k3b{position:fixed;inset:0;z-index:62;background:#1d1712;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}#k3b.sav{z-index:9000}#k3b[hidden],#k3b [hidden]{display:none!important}#k3b iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}#k3b .k3y{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;background:#1d1712;color:#f6e7c6;font:600 20px Lora,Georgia,serif}#k3b .k3y button{min-height:50px;padding:8px 24px;font:inherit;font-size:17px;color:#fff0cc;background:#5b3718;border:1.5px solid #d9ab56;border-radius:12px}';document.head.appendChild(y);
})();
