/* EV HÂLİ (Ömer, 27 Aralık; yeni özellik olduğu söylendi, onayladı): evlenilen kadın evde konuşma kıyafetiyle değil ev kıyafetiyle durur, eve girince de oyuncuyu öyle karşılar.
   Aynı görünüş lordun hanımıyla gizli buluşmada da kullanılır. Her hanımın dört kıyafeti vardır (por/boy/<ad>_ev1…_ev4.webp), üç günde bir değişir.
   Kıyafet huya göredir: C cesur, U utangaç. Listede olmayanlar (yüzü genç duranlar) bilerek yoktur, her zamanki kapalı kıyafetleriyle kalır. Yalnız görünümdür, kural içermez. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__evh99)return;
var V={},HUY={};
var C='L00 L01 L02 L20 L21 L22 L30 L32 M00 M01 M02 M03 M21 M31 M33 alm00 alm03 alm05 alm07 alm08 alm09 alm11 alm14 asb00 asb02 asb03 asb07 asb08 asb11 asb13 asb15 asc00 asc02 asc03 asc07 asc12 asi00 asi02 asi03 asi08 asi11 asi13 asi15 bat01 bat03 bat05 bat07 bat09 bat11 bat14 dog00 dog01 dog03 dog06 dog07 dog08 dog09 dog11 dog13 dog14 dog15 har00 kir01 kir03 kir05 kir07 kir08 kir09 kir11 kir12 kir14 kir15 leh03 leh05 leh07 leh09 leh11 leh14 leh15 mos03 mos05 mos07 mos09 mos11 mos14 sar00 sar02 sar05 sar06 sar11 sar13 sul04 sul08 sul12 tac00 tac02',U='L03 L11 L12 L13 L23 L31 L33 M10 M13 M22 M23 M30 M32 N13 O30 Q20 alm02 alm13 alm15 asb01 asb05 asb09 asb12 asb14 asc05 asc10 asc11 asc15 asi01 asi09 asi10 asi12 bab00 bab01 bab05 bab10 bab11 bat00 bat08 bat12 bat13 dog02 dog05 hal00 hal01 hal02 hal03 hal04 hal05 hal07 hal09 hal10 hal11 hal13 hal14 kir00 kir13 koy00 koy01 koy04 koy08 leh00 leh02 leh08 mey00 mey01 mey04 mey05 mey08 mey10 mey12 mos02 mos08 mos13 mos15 sar03 sar10 seh00 seh01 seh03 seh04 seh05 seh08 seh09 seh11 seh12 seh13 sul00 sul01 sul02 sul06 sul10 sul14';
C.split(' ').forEach(function(k){V['x_'+k]=1;HUY['x_'+k]='c';});U.split(' ').forEach(function(k){V['x_'+k]=1;HUY['x_'+k]='u';});
var topla=function(s){var n=0;for(var i=0;i<s.length;i++)n=(n*31+s.charCodeAt(i))%997;return n;};
function ad(k){return V[k]?k+'_ev'+(1+((Math.floor((S&&S.gun||0)/3)+topla(k))%4)):'';}
/* eve girince karşılama: evde olan eşlerden biri, sırayla */
var SOZ={
 c:['Kapıyı ben açtım, hizmetçiler bu akşam erken yattı.','Geç kaldın. Affettirmek için bütün bir akşamın var.','Bu elbiseyi beğeneceğini biliyordum. Yüzüne bakmam yetti.','Kılıcını kapıda bırak. Bu evde sana benden başka hasım yok.','Şarap soğudu, ben soğumadım. Gel otur.','Bütün gün seni düşündüm, sakın bana yollardan söz etme.','Kapı gıcırdayınca sen olduğunu anladım. Adımlarını ezberledim.'],
 u:['Hoş geldin. Ocağı yakmıştım, belki bu akşam gelirsin diye.','Üstüm başım ev hâli, kusura bakma. Seni bu kadar erken beklemiyordum.','Yoldan geldin, acıkmışsındır. Sofrayı kurayım.','Pencereden baktım durdum. Şükür, sağ salim geldin.','Sen yokken ev pek sessizdi. İyi ki geldin.','Ellerin buz gibi. Gel, ocağın yanına otur.','Bir şey söyleyecektim, seni görünce unuttum.'],
 s:['Geldin demek. Yemek mutfakta.','Nerede kaldığını sormayacağım. Sorarsam üzülürüm.','Hoş geldin. Yorgunum, sonra konuşuruz.']};
function evde(){try{var A=window.__a52,IS=(S.evl&&S.evl.is)||{};return !A||S.aktif?[]:A.esler().map(function(e){return e.k;}).filter(function(k){return k&&k.cins!=='e'&&!IS[k.id]&&!(S.yoldas||[]).some(function(y){return y.es===k.id;});});}catch(e){return [];}}
function yuz(k){return portre({tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:k.gonul>=60?'mutlu':'notr',uid:'evh'+k.id});}
function kars(){var L=evde();if(!L.length||!window.__bd99)return '';var g=S.gun||0,k=L[g%L.length],y=yuz(k),p=window.__bd99.ad(y);if(!p)return '';var e=ad(p),h=HUY[p]||'u',D=k.gonul<35?SOZ.s:SOZ[h];
 return '<div class="kar99"><span class="fg99"><img class="bdn99" alt="" decoding="sync" src="por/boy/'+(e||p)+'.webp" onerror="var k=\''+p+'\';if(this.src.indexOf(k+\'.webp\')<0)this.src=\'por/boy/\'+k+\'.webp\';else this.closest(\'.kar99\').remove()"></span><div><b>'+esc(k.ad)+'</b><p>“'+esc(D[(g+topla(k.id+k.ad))%D.length])+'”</p><small>♥ '+Math.round(k.gonul)+'</small></div></div>';}
window.__evh99={V:V,HUY:HUY,ad:ad,kars:kars,evde:evde};
if(typeof document==='undefined'||!document.head||!document.createElement)return;
var st=document.createElement('style');st.textContent=
'#app#app .kar99{position:relative;height:clamp(150px,25vh,204px);margin:8px 4px 2px;border-radius:14px;overflow:hidden;border:1px solid var(--accent,#e6bd62);background:linear-gradient(90deg,#0000 30%,#000b 62%),url(kart/mekan/harem.jpg) 50% 40%/cover}'+
'#app#app .kar99 .fg99{position:absolute;left:-14px;top:8px;height:178%;aspect-ratio:584/776;display:block}#app#app .kar99 .bdn99{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;filter:drop-shadow(0 4px 10px #000a);margin:0;border:0;border-radius:0}'+
'#app#app .kar99>div{position:absolute;right:10px;top:0;bottom:0;width:49%;display:flex;flex-direction:column;justify-content:center;gap:5px;color:#fff;text-shadow:0 1px 3px #000}#app#app .kar99 b{font-size:18px;color:#f3d48a}#app#app .kar99 p{font-size:15.5px;line-height:1.35;margin:0;color:#fff}#app#app .kar99 small{font-size:14px;color:#ffb3b3}';
document.head.appendChild(st);
})();
