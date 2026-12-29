/* EVLENME TEKLİFİ (window.__nk98; LISTE.md 2.1, 26 Aralık)
   Gönül 70 olunca teklif düğmesi konuşma ve mektup ekranının altında hep durur; şartlar (ev, akçe, nam, lordla ilişki) tek tek yazar.
   Zar ve ikna turu yoktur. Şartlar tamamsa önce babasının huzuruna çıkılır (SINAV: lord huysuz at, tüccar üç fincan, hancı bilek güreşi; bozkırda hep at). Kazanan ağırlığı ucuza verir; kaybeden 7 gün sonra yine dener ya da ağırlığı artırır, hiç kapanmaz. Dul kendi karar verir, sınavı yoktur.
   Tuzlu kahve bilerek yoktur (Ömer, 26 Aralık): dönemin âdeti değildir. Ağırlık, 16.-17. yüzyıl kayıtlarında kızın velisine verilen paradır. Kural yine oyun_03 evlilikTeklif / oyun_09 haremAl'dadır, burası yalnız gösterir ve çağırır.
   Eski yol (konuşma bitince "Armağan…" ekranı, orada zarlı ikna) yüzünden gönlü 70-80 olan oyuncu evlenemiyordu. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__nk98)return;
var ESIK=70,kac=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var KD=function(){return S.cins==='kadin';},ilk=function(){return !S.es;};
var kadar=function(){try{return window.__a52.esler().length;}catch(e){return S.es?1:0;}},enCok=function(){return window.__a52?window.__a52.EN_COK:4;};
function ham(k){var m=MEHIR[k.tur]||300;return ilk()?m:window.__a52.bedel(k);}
var AY=function(w){return window.__ak99?window.__ak99.A(w):{};};
function bedel(k){var a=S.ak99&&S.ak99.a&&S.ak99.a['k:'+k.id];return Math.round(ham(k)*(a&&a.ag||1));}
/* babanın sınavı: [oyun, başlık, babanın sözü, kazanınca, kaybedince, arka] */
var SINAV={
 at:['r_at','Babasının atına bin','Ahırda bir at var, üç kişiyi yere vurdu. Üstünde duran, evladımı da taşır.','İndiğinde babası alkışladı: “At seni tuttu. Ben de tutarım.”','At seni otların içine bıraktı. Babası gülmedi: “Bir hafta sonra gel. At burada.”'],
 fincan:['r_fincan','Babasının üç fincanı','Ben mal satarım, göz bilirim. Üç fincan, bir nohut. Gözü kaçana evladımı vermem.','Nohudu buldun. Babası onu avucuna bıraktı: “Gözün malda değil, bendeydi. İyi.”','Fincanı kaldırdın, altı boştu. “Bir hafta sonra gel,” dedi babası. “Gözünü de getir.”'],
 bilek:['bilek','Babasıyla bilek güreşi','Bu masada kırk yıldır bilek tutarım. Otur karşıma. Kolunu gördükten sonra konuşuruz.','Babası bileğini ovuşturdu, sonra herkese çorba söyledi: “Benden! Aileye biri geldi!”','Elin masaya değdi. Babası omzuna vurdu: “Bir hafta sonra yine otur. Kolun dinlensin.”']};
function sinav(w){var t=w.k.tur;if(t==='dul'||(t!=='lord'&&!ilk()&&window.__a52&&window.__a52.hukum()))return null;/* ilk evlilikten sonra hükümdarı sınava çeken baba olmaz; lord yine sınar */if(w.p&&w.p.kul==='kir')return SINAV.at;return {lord:SINAV.at,tuccar:SINAV.fincan,han:SINAV.bilek}[t]||SINAV.bilek;}
var riza=function(w){return !sinav(w)||!!AY(w).raz;};
/* babanın huzurundan dönüş: kazanan %25 indirim alır */
function huzur(w,z){var a=AY(w),x=sinav(w);if(!x)return '';if(z){a.raz=1;a.ag=.75;a.sb=null;}else a.sb=S.gun+7;return x[z?3:4];}
function artir(w){var a=AY(w);a.raz=1;a.ag=1.5;a.sb=null;}
/* bu kişiyle evlenmek söz konusu mu: saray hanımı (evli) ve eşin için değil */
function var_(w){if(!w||w.sv||w.es||!w.k||w.k.evli||(typeof resit==='function'&&!resit()))return false;return (w.k.gonul||0)>=ESIK&&kadar()<enCok();}
/* [tamam mı, şart, nasıl olur] */
function sartlar(w){var k=w.k,L=[],n=nam(),il=Math.round((S.lordIliski||{})[k.sehir]||0),b=bedel(k),E=CITY_EK[k.sehir]||{},e=S.ev2;
  L.push([k.gonul>=ESIK,'Gönlü 70 olsun','şimdi '+k.gonul]);
  if(ilk())L.push([!!e,'Bir evin olsun',e?'':'Şehirde Mülkler’den al ya da kirala; küçük bir ev yeter']);
  else if(!window.__a52.hukum())L.push([!!(e&&e.harem),'Evinde haremlik olsun',e&&e.harem?'':'Evin sayfasından yaptırılır']);
  var g=Math.max(k.tur==='lord'?2:k.tur==='tuccar'?1:0,ilk()||window.__a52.hukum()?0:2);if(g)L.push([n>=g,'Namın “'+NAM[g].ad+'” olsun',n>=g?'':'şimdi “'+NAM[n].ad+'”']);
  if(window.__dt99&&window.__dt99.bagli(w))L.push([false,'Kocasından kâğıdı gelsin','Kocası kayıp, hâlâ nikâhlı. Derdini mektuplarında anlatıyor, sen başka şehirdeyken yazar']);
  if(k.tur==='lord')L.push([il>=40,E.lord+' ile ilişkin 40 olsun','şimdi '+il+(il>=40?'':' · armağan, sohbet ve verdiği işler artırır')]);
  if(k.tur!=='lord'&&window.__ak99&&window.__ak99.yasak(w))L.push([false,'Ailesinin rızası olsun','Görüşmenizi yasakladılar. 200 akçelik armağan gönüllerini alır']);
  var a=AY(w);L.push([S.para>=b,(ilk()?KD()?'Düğün ve çeyiz':'Mehir ve düğün':'Düğün')+' için '+b+' akçe','kesende '+Math.floor(S.para)+(a.ag===.75?' · babası ağırlığı indirdi':a.ag===1.5?' · ağırlığı artırdın':'')]);return L;}
var eksik=function(w){return sartlar(w).filter(function(x){return !x[0];}).length;};
var SOR=[['Benimle evlenir misin?','Uzun uzun yüzüne baktı. Sonra gülümsedi: “Bunu sormanı bekliyordum. Evet.”'],
  ['Yolum uzun. Kalanını seninle yürümek istiyorum.','Elini uzattı, avucuna koydu: “Yürüyelim o zaman. Ben hızlı yürürüm, geride kalma.”'],
  ['Bir evim var ama ışığı yok. Gelir misin?','“Gelirim,” dedi, sesi titredi. “Ama ışığı ikimiz yakacağız.”']];
var k_=function(w){return w.k.tur!=='lord'&&window.__ak99&&window.__ak99.yasak(w);};
function huzurHTML(w,dg){var x=sinav(w),a=AY(w),bk=Math.max(0,(a.sb||0)-S.gun),u=Math.round(ham(w.k)*1.5);
  return '<p class="nt baba">“'+kac(x[2])+'”</p>'+(bk?'<p class="nt">Babası '+bk+' gün sonra yeniden bekliyor.</p>':dg('huz',kac(x[1])+' <small>· geçersen ağırlık ucuzlar</small>','go'))+(a.sb?dg('agir','Ağırlığı artır <small>· '+u+' akçe, sınav aranmaz</small>','dz',S.para<u):'');}
/* sayfa: g gövde, f düğmeler (oyun_54 #fl54 içinde çizilir) */
function sayfa(w,dg,yan){var L=sartlar(w),e=eksik(w);
  var g='<div class="nk98"><h2>💍 '+kac(w.ad)+' ile evlenmek</h2>'+(ilk()?'':'<p>'+(kadar()+1)+'. eşin olur. '+window.__a52.sebepYazi()+'</p>')+'<ul>'+L.map(function(x){return '<li class="'+(x[0]?'ok':'')+'"><i>'+(x[0]?'✓':'✗')+'</i><span>'+kac(x[1])+(x[2]?'<small>'+kac(x[2])+'</small>':'')+'</span></li>';}).join('')+'</ul></div>';
  var f=e?'<p class="nt">Kırmızı işaretliler tamamlanınca teklif edebilirsin. Gönlü bu yüzden düşmez.</p>':yan&&!riza(w)?huzurHTML(w,dg):yan?'<p class="nt">Her şey hazır. Nasıl soracaksın?</p>'+SOR.map(function(x,i){return dg('evls',kac(x[0]),'op',0,'data-i="'+i+'"');}).join(''):'<p class="nt">Her şey hazır, ama bu söz mektupla söylenmez. '+kac((CITIES[w.c]||{}).ad||'')+' şehrine git, yüzüne sor.</p>'+(S.aktif?'':dg('git','Yanına yola çık','go'));
  if(yan&&window.__ak99&&window.__ak99.talip(w))f+=dg('tlp','⚔ '+kac(window.__ak99.adi(w,'talip'))+' ile dövüş <small>· öteki talibi</small>','dz');
  if(k_(w))f=dg('ailg','Ailesine armağan yolla · 200 akçe','go',S.para<200)+f;
  return {g:g,f:f+dg('evlk','‹ Geri','dz')};}
/* döner: boş = evlendiniz, dolu = neden olmadığı */
function sor(w,i){if(!var_(w)||eksik(w)||!riza(w))return 'Şartlardan biri eksik.';var k=w.k,c=SOR[i]||SOR[0],n=kadar(),fk=bedel(k)-ham(k);if(fk<0)S.para-=fk;/* eski kural tam bedeli keser, fark burada denkleşir */
  if(ilk()){S.sohbet={id:k.id,konular:[],sonuc:null};evlilikTeklif(k);var m=S.sohbet&&S.sohbet.sonuc&&S.sohbet.sonuc.m;S.sohbet=null;if(S.es!==k.id){if(fk<0)S.para+=fk;return m||'Bu iş bugün olmadı.';}if(fk>0)S.para-=fk;if(S.dugun)S.dugun.m=c[1]+' '+S.dugun.m;return '';}
  window.__as9.haremAl(k.id);if(kadar()>n){if(fk>0)S.para-=fk;return '';}if(fk<0)S.para+=fk;return 'Bu iş bugün olmadı.';}
window.__nk98={sinav:sinav,riza:riza,huzur:huzur,artir:artir,SINAV:SINAV,ham:ham,ESIK:ESIK,var_:var_,sartlar:sartlar,eksik:eksik,sayfa:sayfa,sor:sor,SOR:SOR,bedel:bedel};
if(typeof document==='undefined'||!document.head||!document.head.appendChild||typeof window.HTMLElement!=='function')return;
/* eski sohbet ekranındaki "Evlenme teklif et" de aynı sayfaya gider (zarlı ikna turu kalktı) */
if(window.__fl54&&window.__fl54.evlSayfa){var _ss=sohbetSec;sohbetSec=function(sec){var sh=S.sohbet;if(sec==='teklif'&&sh&&sh.iknaOk!=='teklif'){var w=window.__fl54.kim('k:'+sh.id);if(w&&var_(w)){S.sohbet=null;setTimeout(function(){window.__fl54.evlSayfa(w);},0);return null;}}return _ss.apply(this,arguments);};}
var st=document.createElement('style');st.textContent='#fl54 .baba{font-size:16.5px;font-style:italic;line-height:1.4;color:#f3ead8}#fl54 .go small,#fl54 .dz small{font-weight:400;font-size:13.5px}#fl54 .nk98{margin:auto 0!important;padding:18px 16px;border-radius:16px;background:#0c0f16d9;border:1px solid var(--fr)}#fl54 .nk98 h2{font-size:22px;line-height:1.2;margin:0 0 10px}#fl54 .nk98 ul{list-style:none;margin:10px 0 0;padding:0;display:grid;gap:11px}#fl54 .nk98 li{display:flex;gap:11px;font-size:16.5px;line-height:1.3}#fl54 .nk98 li i{font-style:normal;flex:none;width:18px;font-weight:700;color:#ff9d8a}#fl54 .nk98 li.ok i{color:#8fe08a}#fl54 .nk98 small{display:block;font-size:14px;color:#cfc5b2;margin-top:2px}'+
 'html body #fl54.yy:has(.nk98) main{flex:1 1 auto!important;max-height:none!important}html body #fl54.yy:has(.nk98) footer{flex:none!important}#fl54 .evl{border-color:#e07a94!important;font-weight:600}#fl54 .evl small{display:inline;font-weight:400;font-size:13.5px;color:#cfc5b2}';document.head.appendChild(st);
})();
