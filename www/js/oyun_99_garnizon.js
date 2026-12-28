/* ÇALIŞAN GARNİZON (window.__gr99, durum S.mulk[c].gr; LISTE.md 9.3, Ömer, 28 Aralık: "3 devam"). Improved Garrisons modunun fikri, kuralı bizimdir.
   gr {yaz, tal, dev: açık işler (1), hd hedef sayı, tl talim 0–100, y:{from,to,t,gun} devriyenin yolu, i kaçıncı komşu, hf:{yz, ct, ak} haftanın dökümü}.
   · Asker yaz: haftada YAZ(c) kişi, hedefe kadar; kişi başı PESIN akçe, yazılan hafta huzur −1. Huzur 45 altında, kuşatmada, para yokken ya da halk savaştan bezginken (yr99 ≥75) durur. Yeni gelen talimi seyreltir.
   · Talim: haftada artar, bırakılırsa ağır ağır iner. Savunmanın garnizon payını en çok %40 büyütür; garnizondan alınan asker talime göre acemi, azap/okçu ya da içinde yeniçeri olan birliktir (al()).
   · Yol devriyesi (sokak devriyesi olan dv139 ile karıştırma): garnizonun beşte biri komşu yollarda gezer, haritada görünür. Çevresinde (YARI) kendinden küçük çeteyi beş günde bir dağıtır, yolcuyu, kervanı ve köyü korur (korur()). Kuşatmada surlara döner. Reisin çetesini dağıtmaz ama köyünü yaktırmaz.
   · Talim ve devriye parası sehirGider'e girer, ekrandaki bütün gelir hesapları kendiliğinden doğru kalır. Zar yok. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__gr99||typeof mulkSavunma!=='function')return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var HD=[100,200,300,400,600],PESIN=6,YARI=13,ENAZ=40;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},R0=Math.round,uz=function(a,b){return Math.hypot(a.x-b.x,a.y-b.y);},cAd=function(c){return (CITIES[c]||{}).ad||'';},bB=function(c){return (CITY_EK[c]||{}).b||1;},fm=function(n){return R0(n).toLocaleString('tr-TR');},bec=function(k){return Math.floor((S.beceri||{})[k]||0);};
var M=function(c){return S&&S.mulk&&S.mulk[c]||null;},bak=function(c){var m=M(c);return m&&m.gr||{};},G=function(c){var m=M(c),g=m.gr=m.gr||{};if(g.tl==null)g.tl=0;if(!g.hd)g.hd=HD.filter(function(h){return h>m.garnizon;})[0]||HD[HD.length-1];g.hf=g.hf||{yz:0,ct:0,ak:0};return g;};
var devN=function(c){var m=M(c);return m?cl(R0(m.garnizon*.2),8,60):0;},cikar=function(c){var m=M(c);return !!m&&!!bak(c).dev&&!m.kusat&&m.garnizon>=ENAZ;};
var YAZ=function(c){return 3+bB(c)*3+(M(c).huzur>=70?2:0);},talimG=function(c){var v=M(c).vali;return 3+Math.min(3,v?v.lvl||1:0)+Math.min(2,Math.floor(bec('taktik')/300));};
var talimP=function(c){return R0(M(c).garnizon*.3);},devP=function(c){return devN(c);};
/* yazma neden duruyor: boşsa sürer */
function engel(c){var m=M(c),g=G(c);if(m.kusat)return 'kuşatma var';if(m.garnizon>=g.hd)return 'hedef doldu';if(m.huzur<45)return 'huzur 45 altında, kimse yazılmıyor';if(window.__yr99&&savasB()>=75)return 'halk savaştan bezgin';if(S.para<PESIN*5)return 'kesede para yok';return '';}
function savasB(){var n=0;Object.keys(S.diplo||{}).forEach(function(k){var Y=S.diplo[k].d==='savas'&&S.diplo[k].yr;if(Y)n=Math.max(n,Y.b);});return n;}

/* ---------- savunma ve gider ---------- */
{var _s=mulkSavunma;mulkSavunma=function(c){var r=_s.apply(this,arguments),m=M(c),t=bak(c).tl||0;return m&&t>0?R0(r+m.garnizon*1.6*(1+m.huzur/250)*t*.004):r;};}
{var _g=sehirGider;sehirGider=function(c){var r=_g.apply(this,arguments),g=bak(c);if(g.tal)r+=talimP(c);if(cikar(c))r+=devP(c);return r;};}
/* ordunun aldığı asker, talimine göre */
function al(c,n){var t=bak(c).tl||0,k=SEHIR_KULTUR(c),L=t>=80?[['azap',.4],['okcu',.3],['yeniceri',.3]]:t>=40?[['azap',.6],['okcu',.4]]:[['acemi',1]],kal=n,s=[];L.forEach(function(x,i){var y=i===L.length-1?kal:Math.min(kal,R0(n*x[1])),tur=tk(x[0],k);kal-=y;if(y>0){askerEkle(tur,y);s.push(y+' '+ASKERLER[tur].ad.toLocaleLowerCase('tr'));}});return s.join(', ');}
var turAd=function(t){return t>=80?'içinde seçkinler olan bir birlik':t>=40?'azap ve okçu':'acemi';};

/* ---------- devriye ---------- */
/* n kişilik çete burada iş görebilir mi */
function korur(x,y,n,kat){if(!S||!S.mulk)return null;var P={x:x,y:y};for(var c in S.mulk)if(cikar(c)&&uz(CITIES[c],P)<=YARI&&n<=devN(c)*(kat||1.5))return c;return null;}
{var _y=yolHaydutlu;yolHaydutlu=function(p,q){return S&&S.mulk&&(cikar(p)||cikar(q))?false:_y.apply(this,arguments);};}
function yolla(c){var g=G(c),y=g.y,K=[];try{K=komsular(c).filter(function(q){return DENIZ_YOL.indexOf(yolAnahtar(c,q))<0;}).sort();}catch(e){}if(!K.length){g.y=null;return;}
  if(y&&K.indexOf(y.from===c?y.to:y.from)<0)y=null;
  if(y){y.t+=1/y.gun;if(y.t<1)return;if(y.to!==c){g.y={from:y.to,to:c,t:0,gun:y.gun};return;}}
  g.i=((g.i==null?-1:g.i)+1)%K.length;var d=3;try{d=Math.max(2,gunSayisi(c,K[g.i]));}catch(e){}g.y={from:c,to:K[g.i],t:0,gun:d};}
var hedefte=function(id){return S.aktif&&(S.aktif.yer===id||S.aktif.kv97&&S.aktif.kv97.id===id)||S.hedefYer===id||S.yerOlay&&S.yerOlay.id===id||S.av97&&S.av97.id===id||S.encCete===id;};
function supur(c){var n=devN(c),L=(S.ceteler||[]).filter(function(x){return !x.olu&&!x.rs&&!x.prl&&!x.gorev&&!x.kar&&!x.av&&!hedefte(x.id)&&x.sayi<=n&&uz(x,CITIES[c])<=YARI;}).sort(function(a,b){return uz(a,CITIES[c])-uz(b,CITIES[c])||(a.id<b.id?-1:1);});
  if(!L.length)return false;var x=L[0],g=G(c),p=x.sayi*2;S.ceteler=S.ceteler.filter(function(q){return q!==x;});S.para+=p;g.hf.ct++;g.hf.ak+=p;if(x.sayi>=12&&M(c).garnizon>ENAZ)M(c).garnizon-=Math.floor(x.sayi/12);return true;}

/* ---------- gün ---------- */
function gun(){if(!S||S.ekran!=='oyun'||!S.mulk)return;var deg=0,L=Object.keys(S.mulk).filter(function(c){return S.mulk[c].gr;});
  L.forEach(function(c){var m=M(c),g=G(c);if(cikar(c)){yolla(c);if(S.gun%5===hsh('gr'+c)%5&&supur(c))deg=1;}else g.y=null;
    if(S.gun%7!==3)return;
    if(g.yaz&&!engel(c)){var n=Math.min(YAZ(c),g.hd-m.garnizon,Math.floor(S.para/PESIN));if(n>0){S.para-=n*PESIN;g.tl=g.tl*m.garnizon/(m.garnizon+n);m.garnizon+=n;m.huzur=cl(m.huzur-1,0,100);g.hf.yz+=n;}}
    if(g.tal&&!(S.para<=0))g.tl=cl(g.tl+talimG(c),0,100);else g.tl=Math.max(0,g.tl-1);});
  if(deg)try{ceteSenkron();}catch(e){}
  if(S.gun%7===3){var s=[];L.forEach(function(c){var g=G(c),h=g.hf,p=[];if(h.yz)p.push(h.yz+' asker yazıldı');if(h.ct)p.push(h.ct+' çete dağıtıldı (+'+h.ak+' akçe)');if(p.length)s.push(cAd(c)+': '+p.join(', '));g.hf={yz:0,ct:0,ak:0};});
    if(s.length){S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m:'🛡 Garnizonlar · '+s.join(' · ')+'.'});S.raporlar=S.raporlar.slice(0,14);}}}
{var _gi=gunIsle;gunIsle=function(){var r=_gi.apply(this,arguments);try{gun();}catch(e){if(window.console)console.error('gr99',e);}return r;};}

/* ---------- düğmeler ---------- */
function ac(c,k){var g=G(c);if(k==='hd'){g.hd=HD[(HD.indexOf(g.hd)+1)%HD.length];return;}if(k==='dev'&&!g.dev&&M(c).garnizon<ENAZ)return;g[k]=g[k]?0:1;if(k==='dev'){if(g.dev&&cikar(c))yolla(c);else g.y=null;}}
function hepsi(c){var g=G(c);mulkler().forEach(function(q){if(q===c)return;var h=G(q);h.yaz=g.yaz;h.tal=g.tal;h.hd=g.hd;h.dev=g.dev&&M(q).garnizon>=ENAZ?1:0;});}
/* Krallık › şehir › Garnizon (oyun_99_krallik çizer) */
function sayfa(c,kare){var m=M(c),g=G(c),e=engel(c),d=function(k){return 'data-gr99="'+k+':'+c+'"';},az=m.garnizon<ENAZ;
  return kare([[d('yaz'),'📯','Asker yaz',g.yaz?(e||'haftada '+Math.min(YAZ(c),Math.max(0,g.hd-m.garnizon))+' kişi'):'kapalı',g.yaz?'benim':''],[d('hd'),'🎯','Hedef: '+g.hd,'dolunca haftada '+fm(g.hd*.8)+' akçe',''],[d('tal'),'🏹','Talim: '+R0(g.tl),g.tal?'haftada +'+talimG(c)+' · '+fm(talimP(c))+' akçe':'kapalı',g.tal?'benim':''],
    [az?'data-kr99y="Yol devriyesi için garnizonda en az '+ENAZ+' asker olmalı."':d('dev'),'🐎','Yol devriyesi',az?ENAZ+' asker ister':g.dev?(m.kusat?'surlara döndü':devN(c)+' atlı · '+fm(devP(c))+' akçe'):'kapalı',az?'engel':g.dev?'benim':'']].concat(mulkler().length>1?[[d('hep'),'🏰','Hepsine uygula',(mulkler().length-1)+' şehre daha','']]:[]))+
   '<p class="note bn28 gr99n">'+(function(n){return '<b'+(n<0?' style="color:#ff8f7a"':'')+'>Kasana haftada '+(n<0?'−':'+')+fm(Math.abs(n))+' akçe</b> kalıyor. ';})(sehirNet(c))+(g.tl>=1?'Talim: savunma <b>+'+fm(m.garnizon*1.6*(1+m.huzur/250)*g.tl*.004)+'</b>, orduna '+turAd(g.tl)+' verir.':'Talimli garnizon şehri daha iyi savunur, orduna daha iyi asker verir.')+(g.dev&&!az?' Devriye '+devN(c)+' kişiye kadar çeteleri dağıtır, yolu ve köyü korur.':'')+'</p>';}
window.__gr99={G:G,bak:bak,gun:gun,korur:korur,al:al,turAd:turAd,devN:devN,cikar:cikar,YAZ:YAZ,talimG:talimG,engel:engel,sayfa:sayfa,ac:ac,hepsi:hepsi,supur:supur,yolla:yolla,ENAZ:ENAZ,HD:HD,
  /* harita (oyun_29 birimSenk): yürüyen devriyeler */
  yol:function(){var L=[];if(S&&S.mulk)for(var c in S.mulk){var y=cikar(c)&&bak(c).y;if(y)L.push({id:'dv_'+c,from:y.from,to:y.to,t:y.t,gun:y.gun,kul:'oyuncu',gk:SEHIR_KULTUR(c),sayi:devN(c),dv:c});}return L;}};
if(!DOM)return;
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-gr99]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();var v=b.dataset.gr99.split(':');if(!M(v[1]))return;if(v[0]==='hep'){hepsi(v[1]);toast('Bütün şehirlere uygulandı.');}else ac(v[1],v[0]);kaydet();render();},true);
/* haritadaki devriyeye dokununca */
window.__gr99.kart=function(id){var c=String(id).slice(3);if(!M(c)||!cikar(c))return false;var o=document.getElementById('np169k');if(o)o.remove();o=document.createElement('div');o.id='np169k';o.innerHTML='<div class="k" data-g94="or"><h4>🐎 '+cAd(c)+' devriyesi</h4><p class="a">'+devN(c)+' atlı, senin askerlerin. '+cAd(c)+' çevresinde küçük çeteleri dağıtıyor, yolları ve köyleri koruyorlar.</p><div class="b"><button class="k2" data-np2="kapat">Kapat</button></div></div>';document.body.appendChild(o);return true;};
})();
