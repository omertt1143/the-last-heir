/* KADINA ÖZEL SOHBETLER (window.__ozl99; Ömer, 31 Aralık: "kadınların sohbetlerinin hepsi flörtöz ve kendine has dertleri, neşeleri, günlük hayatları olmalı… hem mektuplarda hem normal sohbetlerde").
   Metinler oyun_99_soz_oz*.js (OZ_KISA), yazım kılavuzu kaynak/sohbet_kilavuzu.md. Biçim oyun_55_soz1'in aynısıdır, başına @kadın gelir:
   @konya_s   (şehir_l lordun evinden, şehir_s şehirli, şehir_h lordun hanımı)
   # kimlik | en az gönül | başlık | etiketler     f flört (kırgınken açılmaz) · b yalnız bekâr · once hikâyesi bitmeden · sonra hikâyesi bittikten sonra · hanımlarda sofra ya da gizli
   · _l ve _s: sahneler oyun_54'ün yüz yüze sohbetinde, huyuna göre ortak sahnelerden ÖNCE açılır (havuz, sirada). Kural, puan ve kayıt oyun_54'ündür.
   · _h: "sofra" lordun sofrasında, "gizli" gizli buluşmada ortak sahnelerden önce açılır (oyun_79_salon sofraAc, bulusma). Görülen S.sl79.oz'dadır.
   Oyuncu erkekken çalışır (kimin). Yalnız metindir, yeni kural ya da pencere yoktur. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ozl99||!window.OZ_KISA)return;
var K={},ESKI={edirne:'edirne_s',nurnberg:'nurnberg_s',istanbul:'istanbul_l'};
(function(){var L=null,s=null,n=null,a='';String(window.OZ_KISA).split('\n').forEach(function(r){r=r.trim();if(!r||r.slice(0,2)==='//')return;var c=r[0],v=r.slice(1).trim(),p;
 if(c==='@'){if(K[v]&&window.console)console.error('özel iki kez',v);a=v;L=K[v]=[];s=n=null;}
 else if(!L)return;
 else if(c==='#'){p=v.split('|').map(function(x){return x.trim();});s={id:'oz.'+a+'.'+p[0],g:'oz',oz:a,min:+p[1]||0,ad:p[2],et:(p[3]||'').split(/\s+/).filter(Boolean),n:[]};if(!/_h$/.test(a))s.et.push('y');n=null;L.push(s);}
 else if(!s)return;
 else if(c==='>'||c==='~'){if(!n||n.o.length){n={h:[],o:[]};s.n.push(n);}n.h.push([c==='~'?1:0,v]);}
 else if(c==='-'){p=v.split('|').map(function(x){return x.trim();});n.o.push({t:p[0],p:+p[1]||0,k:p[2]||'',b:null});}
 else if(window.console)console.error('özel satır',r);});})();
var DT=function(){return window.__dt99;};
function ad(w){var a=w&&DT()?DT().kimin(w):null;return a?ESKI[a]||a:null;}
/* yüz yüze: bu kadının sahneleri; kırgınken flört, hikâyesinin hâline uymayan sahne girmez */
function sahneler(w){if(!w||w.sv||!S||S.cins==='kadin')return [];var a=ad(w),L=a&&K[a];if(!L)return [];var bt=DT().biten(w)>0,kr=!!(window.__at99&&window.__at99.kirgin(w));
 return L.filter(function(s){var e=s.et;return !(e.indexOf('sonra')>=0&&!bt)&&!(e.indexOf('once')>=0&&bt)&&!(e.indexOf('f')>=0&&kr);});}
function ekle(h){Object.keys(K).forEach(function(a){if(!/_h$/.test(a))K[a].forEach(function(s){h[s.id]=s;});});}
/* lordun hanımı: tür 'sofra' ya da 'gizli' */
var gor=function(){var d=S.sl79=S.sl79||{};return d.oz=d.oz||{};};
function hanimS(c,tur,g){if(!S||S.cins==='kadin')return null;return (K[c+'_h']||[]).find(function(s){return s.et.indexOf(tur)>=0&&!gor()[s.id]&&(g==null||s.min<=g);})||null;}
window.__ozl99={K:K,ad:ad,sahneler:sahneler,ekle:ekle,hanim:hanimS,gordu:function(s){gor()[s.id]=S.gun||1;}};
})();
