/* EV HALKI VE HİKÂYE KADINLARI (Ömer, 27 Aralık; 27 kadının çizimi onun): window.__kd99, durum S.kd99
   {gl: biten hikâye ('kalfa.0'), b: ev kadınının bağlılığı, iz: hatırlanan şeyler, bek: gelecek devamlar [{i,z,n,g,y}], son: son çıktığı gün, sonEv, git: evden ayrılan}.
   · EV: oyuncunun kendi evinde o krallığın kâhyası. Eş evdeyse eş karşılar (oyun_99_evhali kars), bu çıkmaz. Hikâyesi 12 günde bir; arada bazı günler yalnız küçük kart.
   · OLAY: handa, pazarda ya da haritada, en sık ARA (21) günde bir. Biten bir daha çıkmaz; yarıda kapatılan sonra baştan gelir (etki yalnız sonda işler).
   · Başka yerde geçen konuşmaya önce haber gelir (cag), gitmek oyuncuya kalır; kimse oyuncuyu taşımaz.
   · Etki yazıları gerçek değişimdir (etki() döndürür). Zar yok: sıradaki uygun hikâye.
   · İngilizcesi yok; dil Türkçe değilse hiç çıkmaz. Çevrilince DIL satırı kalkar.
   Metin oyun_99_soz_kadin.js, resimler por/boy/x_kd_*.webp. Sınama kaynak/test/kadin99.py */
(function(){
'use strict';
if(typeof window==='undefined'||window.__kd99||!window.KD_SOZ)return;
var NODE=typeof process!=='undefined'&&process.versions&&process.versions.node,DOM=!NODE&&typeof document!=='undefined'&&!!document.body;
var EV=KD_SOZ.EV,OL=KD_SOZ.OLAY,ARA=21,EVARA=12,H={};EV.concat(OL).forEach(function(k){H[k.id]=k;});
var DIL=function(){return !window.__dil||!window.__dil.k||window.__dil.k==='tr';};
var D=function(){return S.kd99=S.kd99||{gl:{},b:{},iz:{},bek:[],son:S.gun-ARA+8,sonEv:S.gun-EVARA,git:{}};};
var kul=function(){try{return SEHIR_KULTUR(S.sehir)||'osm';}catch(e){return 'osm';}},cl=function(x,a,b){return Math.max(a,Math.min(b,x));};
var mulkS=function(){try{return mulkler();}catch(e){return [];}},kis=function(){return Math.floor((S.gun%365)/91.3)>=3;},asker=function(){return (S.asker&&S.asker.sayi)||0;};
/* kadın oyuncuya hitap */
var CEV=[[/\bbeyim\b/g,'hanımım'],[/\bBeyim\b/g,'Hanımım'],[/bir beyi anlatıyordum/g,'bir hanımı anlatıyordum'],[/O bey ben miyim/g,'O hanım ben miyim'],[/Erkek kısmı\./g,'İnat kısmı.']];
function V(s){s=String(s||'');if(S.cins==='kadin')CEV.forEach(function(c){s=s.replace(c[0],c[1]);});return s;}
var SART={mulk:function(){return mulkS().length>0;},asker40:function(){return asker()>=40;},asker5:function(){return asker()>=5;},boncuk:function(d){return !!d.iz.boncuk;},kayip:function(){var b=S.om99&&S.om99.b;return !!b&&(b.y||0)+(b.c||0)>0;},gerda:function(d){return !!d.gl['gerda.0'];},kupesiz:function(d){return !d.iz.kupe;},mahzensiz:function(d){return !d.iz.mahzen;}};

/* ================= ETKİ: yalnız gerçekten değişeni yazar ================= */
function etki(e,k){var L=[],d=D(),n,y;if(!e)return L;
 if(e.para){n=e.para<0?-Math.min(S.para,-e.para):e.para;S.para+=n;if(n)L.push((n>0?'+':'−')+Math.abs(n)+' akçe');}
 if(e.can){y=S.can==null?100:S.can;S.can=cl(y+e.can,5,100);if(S.can>y)L.push('Sağlık +'+Math.round(S.can-y));}
 if(e.moral&&S.asker&&asker()>0){y=S.asker.moral||50;S.asker.moral=cl(y+e.moral,5,100);if(S.asker.moral>y)L.push('Ordu morali +'+Math.round(S.asker.moral-y));}
 if(e.nam){y=S.itibar;itibarEkle(e.nam);if(S.itibar>y)L.push('Nam +'+Math.round(S.itibar-y));}
 if(e.huzur){var c=S.mulk&&S.mulk[S.sehir]?S.sehir:mulkS()[0],m=c&&S.mulk&&S.mulk[c];if(m&&typeof m.huzur==='number'){y=m.huzur;m.huzur=cl(y+e.huzur,0,100);n=Math.round(m.huzur-y);if(n)L.push((CITIES[c]||{}).ad+' huzuru '+(n>0?'+':'−')+Math.abs(n));}else if(e.huzur>0)L=L.concat(etki({nam:Math.min(3,e.huzur)},k));}
 if(e.erzak){var F=YEMEKLER.filter(function(x){return MALLAR[x];}),g;n=0;if(e.erzak>0){g=F.indexOf('bugday')>=0?'bugday':F[0];S.stok[g]=(S.stok[g]||0)+e.erzak;try{maliyetEkle(g,e.erzak,0);}catch(x){}n=e.erzak;}else for(var i=0;i<-e.erzak;i++){g=F.filter(function(x){return (S.stok[x]||0)>=1;}).sort(function(a,b){return S.stok[b]-S.stok[a];})[0];if(!g)break;S.stok[g]--;n--;}if(n)L.push((n>0?'+':'−')+Math.abs(n)+' çuval erzak');}
 if(e.mal&&MALLAR[e.mal[0]]){S.stok[e.mal[0]]=(S.stok[e.mal[0]]||0)+e.mal[1];try{maliyetEkle(e.mal[0],e.mal[1],e.para?Math.round(-e.para/e.mal[1]):0);}catch(x){}L.push('+'+e.mal[1]+' '+MALLAR[e.mal[0]].ad.toLocaleLowerCase('tr'));}
 if(e.k)Object.keys(e.k).forEach(function(b){try{kazan(b,e.k[b]);L.push(({bilgi:'Bilgi',binicilik:'Binicilik'}[b]||b)+' becerin arttı');}catch(x){}});
 var bg=e.bagk||(e.bag&&H[k.id]&&EV.indexOf(k)>=0?[k.id,e.bag]:null);if(bg){d.b[bg[0]]=cl((d.b[bg[0]]||0)+bg[1],-60,100);L.push(H[bg[0]].ad+': bağlılık '+(bg[1]>0?'arttı':'azaldı'));}
 return L;}

/* ================= NE ZAMAN ================= */
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var mesgul=function(){return !S||S.ekran!=='oyun'||S.aktif||ogr()||['konusma','sohbet','duello','savas','hikayeKart','huzur','tanis','hanciKonus','dugun','ruya','parsomen','olay161','ogretici','olum','yerOlay','mola','enc','dv67','kusatma','aw','son','esirSecim','esir207','kr226','kov218'].some(function(k){return S[k];})||['__sb63','__sl79','__al99','__om99','__fl54'].some(function(k){var w=window[k];return !!(w&&typeof w.acik==='function'&&w.acik());})||!!AC;};
var izin=function(dk){try{return window.__yt78.izin(dk);}catch(e){return true;}};
/* kendi evi, kiralık değil, eş evde değil */
function evK(){var e=S.ev2;if(!e||e.c!==S.sehir||e.kira||!(e.sv>=1))return null;try{if(window.__evh99&&window.__evh99.evde().length)return null;}catch(x){}var k=kul(),q=EV.find(function(x){return x.k===k;});return q&&!D().git[q.id]?q:null;}
function yerler(){if(S.mod==='dunya')return S.panel?[]:['yol'];var p=S.panel,o=[];if(p==='han')o=['han','her'];else if(p==='pazar')o=['pazar','her'];else if(p==='evim'){var e=S.ev2;if(e&&e.c===S.sehir){o=['her','evim'];if(kul()==='osm'&&!e.kira)o.push('evosm');}}return o;}
/* {k: kişi, z: hikâye sırası, n: düğüm, b: bekleyen devam mı} */
function sec(){if(window.__kd99.kapali)return null;/* yalnız sınamalar için */var d=D(),Y=yerler(),i,k,q;if(!Y.length||!DIL()||!resit()||S.gun<20)return null;if(S.al99&&S.al99.son===S.gun||S.om99&&S.om99.son===S.gun)return null;
 if(S.gun-d.son>=4&&izin(8))for(i=0;i<d.bek.length;i++){q=d.bek[i];k=H[q.i];if(!k||S.gun<q.g)continue;if(q.y==='ev'?Y.indexOf('evim')>=0&&evK()===k:Y.indexOf(q.y)>=0)return {k:k,z:q.z,n:q.n,b:q};}
 if(Y.indexOf('evim')>=0){k=evK();if(k&&S.gun-d.sonEv>=EVARA&&S.gun-d.son>=4&&izin(8))for(i=0;i<k.z.length;i++)if(!d.gl[k.id+'.'+i]&&(!k.kis||!k.kis[i]||kis())&&!d.bek.some(function(b){return b.i===k.id;}))return {k:k,z:i,n:'bas'};return null;}
 if(S.gun-d.son<ARA||!izin(15))return null;var c=kul(),n=OL.length;
 for(i=0;i<n;i++){k=OL[(i+Math.floor(S.gun/7))%n];if(d.gl[k.id+'.0']||k.k.split(' ').indexOf(c)<0||Y.indexOf(k.yer)<0||k.kis&&!kis())continue;try{if(k.sart&&!SART[k.sart](d))continue;}catch(e){continue;}return {k:k,z:0,n:'bas'};}return null;}

/* ================= EKRAN ================= */
var AC=null,el=null,bic=0;
function bicim(){if(bic)return;var a=[].find.call(document.querySelectorAll('style'),function(x){return x.textContent.indexOf('#fl54[hidden]')>=0;});if(!a)return;bic=1;var st=document.createElement('style');st.textContent=a.textContent.replace(/#fl54/g,'#kd99')+'#kd99 footer .op,#kd99 footer .go{min-height:48px;margin:0 0 8px}#kd99 footer button:disabled{opacity:.5}'+
 '#kd99 .et99{position:relative;z-index:4;width:100%;max-width:560px;align-self:center;box-sizing:border-box;padding:0 18px 10px;display:flex;flex-wrap:wrap;gap:6px}#kd99 .et99 span{font-size:15px;line-height:1.3;padding:4px 10px;border-radius:9px;background:#1d4a34;color:#eafbe9}#kd99 .et99 .k{background:#5a2420;color:#ffe9e2}'+
 'html body #kd99 .kg99{flex:0 1 auto;margin:auto auto 10px;width:min(340px,88%);box-sizing:border-box;padding:20px 22px 16px;background:radial-gradient(ellipse at 45% 35%,#f1dfb8,#dcc08a 75%,#b98f52);border-radius:3px;box-shadow:0 14px 34px #000c;transform:rotate(-1deg);position:relative;z-index:2}#kd99 .kg99 p{margin:0 0 10px;font-size:17px;line-height:1.45;color:#2c1a0c;text-shadow:none}#kd99 .kg99 i{display:block;text-align:right;font-size:16px;color:#7a1f16}';document.head.appendChild(st);}
function kapat(){if(AC&&!AC.bit){var d=D();d.son=Math.max(d.son,S.gun-ARA+5);if(EV.indexOf(AC.k)>=0)d.sonEv=S.gun-EVARA+3;if(AC.b)AC.b.g=S.gun+3;}AC=null;if(el){el.hidden=true;el.innerHTML='';}kaydet();render();}
function bitir(n){var d=D(),w=AC;w.bit=1;if(w.b)d.bek=d.bek.filter(function(x){return x!==w.b;});else d.gl[w.k.id+'.'+w.z]=1;d.son=S.gun;if(EV.indexOf(w.k)>=0)d.sonEv=S.gun;if(n.gitti){d.git[w.k.id]=1;d.bek=d.bek.filter(function(x){return x.i!==w.k.id;});}
 w.et=etki(n.e,w.k);if(n.dv)d.bek.push({i:w.k.id,z:w.z,n:n.dv[2],g:S.gun+n.dv[0],y:n.dv[1]});if(n.iz)d.iz[n.iz]=1;}
function dugum(a){var w=AC,n=w.k.z[w.z][a];w.n=n;w.log=w.log.filter(function(q){return q[0]!==2;}).slice(-1);if(n.an)w.log.push([2,V(n.an)]);if(!n.m)w.log.push([0,V(n.s)]);
 if(n.c)w.op=n.c.filter(function(x){return !x[3]||D().iz[x[3]];}).map(function(x){return {t:V(x[0]),kap:x[2]&&S.para<x[2],f:function(){w.log=w.log.filter(function(q){return q[0]!==2;}).slice(-1);if(!n.m)w.log.push([1,V(x[0])]);dugum(x[1]);}};});
 else{bitir(n);w.op=[{t:'Devam et',go:1,f:kapat}];}if(n.iz&&n.c)D().iz[n.iz]=1;}
function ac(q){AC={k:q.k,z:q.z,b:q.b||null,log:[],op:[],et:[]};if(q.n==='bas'&&q.k.cag){AC.cag=1;AC.log=[[2,V(q.k.cag)]];AC.op=[{t:'Git',f:function(){AC.cag=0;AC.log=[];dugum('bas');}},{t:'Şimdi değil',f:kapat}];}else dugum(q.n);ciz();return true;}
function yerF(){var w=AC,k=w.k;if(w.cag||w.b||EV.indexOf(k)>=0)return window.__fon68.resim(S.panel==='evim'?{yer68:'evim'}:S.mod==='dunya'?{yol:1}:{});return k.fon;}
function ciz(){if(!AC||!el)return;bicim();var w=AC,n=w.n||{},k=w.k,ad=n.ad||k.ad,kim=n.kim||k.kim,sehir=(CITIES[S.sehir]||{}).ad||'';el.hidden=false;
 el.innerHTML='<header><button data-f="kapat" class="ge" aria-label="Geri">‹</button><div><b>'+esc(w.cag?'Bir haber':n.m?'Mektup':ad)+'</b><small>'+esc(w.cag?sehir:n.m?ad+' yazmış':kim)+'</small></div></header>'+window.__fon68.html({fon:yerF()})+
 (n.m?'<div class="kg99"><p>'+esc(V(n.s))+'</p><i>'+esc(ad)+'</i></div>':'<div class="boy68"'+(w.cag?' style="visibility:hidden"':'')+'>'+(w.cag?'':'<img class="bdn99" alt="" decoding="sync" data-ruh="'+(n.d||'sakin')+'" src="por/boy/'+(n.f||k.f[EV.indexOf(k)>=0?w.z%k.f.length:0])+'.webp" onerror="this.remove()">')+'</div>')+
 '<main>'+(n.m?'':w.log.slice(-3).map(function(x){return x[0]===2?'<p class="an">'+esc(x[1])+'</p>':'<div class="b '+(x[0]?'sen':'o')+'"><p>'+esc(x[1])+'</p></div>';}).join(''))+'</main>'+(w.et.length?'<div class="et99">'+w.et.map(function(x){return '<span'+(/−|azaldı/.test(x)?' class="k"':'')+'>'+esc(x)+'</span>';}).join('')+'</div>':'')+
 '<footer>'+w.op.map(function(q,i){return '<button data-f="op" data-i="'+i+'" class="'+(q.go?'go':'op')+'"'+(q.kap?' disabled':'')+'>'+esc(q.t)+'</button>';}).join('')+'</footer>';}

/* evin ilk ekranındaki küçük kart: eş yoksa, bazı günler, o evin kadını */
var KS={
 s:['Hoş geldiniz. Ocak yanıyor, su da ısındı.','Çizmeleri kapıda bırakın, yerleri yeni sildim.','Bugün gelen giden olmadı. Ev sizi bekledi.','Sofra hazır, bir haber verin yeter.','Pencereyi araladım, içerisi ferahlasın diye.','Yolunuz iyi geçmiş, yüzünüzden belli.'],
 i:['Geldiniz! Sevdiğiniz yemeği bugün yapmıştım, içime doğmuş.','Siz yokken yatağınızı her sabah havalandırdım.','Bu ev siz girince ev oluyor.','Size bir tabak ayırdım. Her akşam ayırıyorum zaten.','Yorgunsunuz. Oturun, gerisini bana bırakın.'],
 k:['Geldiniz demek. Yemek ocakta.','İşlerim bitti. Bir emriniz yoksa odamdayım.','Söylediğiniz gibi yaptım. Yalnız söylediğiniz gibi.']};
function kart(){if(!S||!DIL()||window.__kd99.kapali)return '';var k=evK(),d=D(),b,L,g=S.gun||0;if(!k||g%3===1)return '';b=d.b[k.id]||0;L=b<0?KS.k:b>=20?KS.i:KS.s;
 return '<div class="kar99"><span class="fg99"><img class="bdn99" alt="" decoding="sync" src="por/boy/'+k.f[Math.floor(g/3)%k.f.length]+'.webp" onerror="this.closest(\'.kar99\').remove()"></span><div><b>'+esc(k.ad)+'</b><p>“'+esc(L[(Math.floor(g/3)*5+k.id.length)%L.length])+'”</p></div></div>';}
if(window.__evh99){var _k=window.__evh99.kars;window.__evh99.kars=function(){var h=_k.apply(this,arguments);if(h)return h;try{return kart();}catch(e){return '';}};}

if(DOM){el=document.createElement('div');el.id='kd99';el.className='yy';el.hidden=true;document.body.appendChild(el);
 el.addEventListener('click',function(ev){ev.stopPropagation();var b=ev.target.closest('[data-f]');if(!AC||!b||b.disabled)return;if(b.dataset.f==='kapat')return kapat();var o=AC.op[+b.dataset.i];if(!o||o.kap)return;o.f();if(AC)ciz();kaydet();},true);
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&AC)kapat();});
 var on=null,ist=null,_r=render;render=function(){if(AC&&(!S||S.ekran!=='oyun')){AC=null;el.hidden=true;}var x=_r.apply(this,arguments);
  try{var y=S&&S.ekran==='oyun'?(S.mod==='dunya'?'dunya':S.panel||'sehir')+'|'+S.sehir:null,o=on;on=y;if(y&&o&&o!==y)ist=y;else if(ist!==y)ist=null;/* gelişte başka kart açıksa o kapanınca bakılır */
   if(y&&ist===y&&!mesgul()){ist=null;var q=sec();if(q)ac(q);}}catch(e){console.error('kd99',e);}return x;};}
window.__kd99={H:H,EV:EV,OL:OL,D:D,sec:sec,ac:ac,etki:etki,kart:kart,V:V,acik:function(){return !!AC;},kapat:kapat,get hal(){return AC;}};
})();
