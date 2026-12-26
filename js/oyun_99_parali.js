/* PARALI BİRLİKLER (window.__pr99, durum S.pr99; LISTE.md 6.1, 26 Aralık). Hiçbir krallığa bağlı olmayan altı bölük (BL).
   · Yeri: her bölük GOC günde bir başka şehrin hanına geçer (yer()), o şehrin yakınında haritada da görünür (S.ceteler, prl alanı). Handa ya da haritadaki kartından tutulur; aynı anda en çok iki bölük (EN).
   · Tutulunca askeri orduna katılır (ordu sınırına bakılmaz), haftalık parası YEDİ günde bir kesilir; günlük aylık ayrıca alınmaz. Kayıplar orduyla aynı oranda düşer (sag).
   · Para yetmezse uc gün bekler, sonra gider. Huyu "kotu" olan giderken erzaktan alır; "hain" olan peşine düşer (S.avk97 prl). Zar yok: ne yapacağı kartında yazar.
   · Onlarla savaşmak kimseyle arayı bozmaz: çete kuralıdır. Yenilen bölük BOZ gün toparlanamaz. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__pr99||!window.__sy79)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var GOC=45,YEDI=7,UC=3,BOZ=60,EN=2;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},E=function(a,b){try{return window.ekle(a,b);}catch(e){return a;}},fm=function(n){return Math.round(n).toLocaleString('tr-TR');},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');},bil=function(m){if(DOM)window.__sy79.bil(m);},ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
/* t asker türü · n kişi · h huy: sadik (sessizce gider) | kotu (erzak alır) | hain (peşine düşer) · s söz: tut, bekle, git, kayip */
var BL={
 kusak:{ad:'Kızıl Kuşaklılar',reis:'Deli Murtaza',t:'sekban',n:60,h:'hain',kul:['osm','saf','kir'],yas:44,ne:'Hepsi aynı kuşağı bağlar. Kuşağı çözen bölükten çıkmış sayılır, bugüne kadar kimse çözmedi.',tut:'Paranı gördüm, yüzünü sonra görürüm. Kimi döveceğiz?',bekle:'Kese boş geldi. Üç gün. Dördüncü gün ben kendim alırım, senden.',git:'Borçlu adamın yanında durmayız. Önünde dururuz.'},
 sagir:{ad:'Sağır Okçular',reis:'Üveys',t:'kemankes',n:36,h:'sadik',kul:['osm','saf','kir'],yas:58,ne:'Reisleri top patlamasında kulağını yitirdi; bölük o günden beri elle konuşur. Gece baskınında çok işe yarıyor.',tut:'(Elini göğsüne koydu, sonra üç parmağını kaldırdı: üç hafta, üç zafer, üç tas çorba.)',bekle:'(Boş keseyi ters çevirdi, silkeledi, üç parmağını kaldırdı: üç gün.)',git:'(Başını eğdi. Yaylarının kirişlerini söktüler, sessizce gittiler. Zaten hep sessizdiler.)'},
 bayrak:{ad:'Kara Bayrak',reis:'Götz',t:'sekban',n:90,h:'kotu',kul:['alm','leh','fra','ita','ven'],yas:39,ne:'Uzun mızrak, büyük tüylü şapka, yüksek ses. Her savaştan önce kendi cenaze şarkılarını söylerler.',tut:'Sözleşme iki satır: sen öde, biz ölelim. Tersi olursa birinci satır geçerli.',bekle:'Birinci satır bozuldu. Üç gün veriyorum, çünkü yemekleriniz iyi.',git:'Sözleşme bitti. Çuvallardan bir kısmını da faiz saydık.'},
 stradyot:{ad:'Stradyotlar',reis:'Merkür Bua',t:'sipahi',n:30,h:'sadik',kul:['ven','ita','osm','fra'],yas:41,ne:'Balkanlı hafif süvariler. Atlarını kendileri yetiştirir, kimseye satmazlar; satanı bölükten atarlar.',tut:'Atlar doydu mu biz de doyarız. Önce onların parasını ayır.',bekle:'Üç gün bekleriz. Atlar otlar, sorun değil. Dördüncü gün ot da biter.',git:'Gidiyoruz. Darılmadık. Atlar darıldı biraz.'},
 sakal:{ad:'Kırk Sakal',reis:'Koca Yusuf',t:'yeniceri',n:28,h:'sadik',kul:['osm','kir','mos','leh'],yas:67,ne:'Ocaktan ayrılmış yaşlı yeniçeriler. Kırk kişiydiler, yirmi sekiz kaldılar. Adı değiştirmediler.',tut:'Evlat, biz senin dedenin de savaşını gördük. Geç arkamıza.',bekle:'Unutmuşsundur parayı. Biz de unuturuz bazen. Üç gün sonra yine hatırlatırım.',git:'Parasız da gelirdik gençken. Şimdi ilaç pahalı.'},
 kazak:{ad:'Eyersizler',reis:'Ostap',t:'sipahi',n:40,h:'hain',kul:['mos','leh','kir'],yas:36,ne:'Eyersiz binerler. Sorana “ata ağır gelmesin diye” derler. Asıl sebebi eyerlerini kumarda kaybetmeleridir.',tut:'Para, at, bir de gülen adam. Üçü varsa cehenneme kadar.',bekle:'Gülüyorum, bak. Ama gözüm gülmüyor. Üç gün.',git:'Alacağımız kaldı sende. Alacaklı kovalar, bizim oralarda âdet.'}};
var HY={sadik:'Parası kesilirse sessizce gider.',kotu:'Parası kesilirse giderken erzağından alır.',hain:'Parası kesilirse sana döner, peşine düşer.'};
var D=function(){var d=S.pr99=S.pr99||{};d.tut=d.tut||{};d.boz=d.boz||{};return d;};
var hs=function(s){return hsh('pr99'+s);},ucr=function(id){return ASKERLER[BL[id].t].ucret;};
var haftaM=function(id,n){return Math.round((n==null?BL[id].n:n)*ucr(id)*YEDI*1.3/10)*10;},pesinM=function(id){return Math.round(BL[id].n*ASKERLER[BL[id].t].guc*8/50)*50;};
/* tarikatın sözü geçen yerde bölük ihanet etmez (oyun_99_sir) */
var huy=function(id){var h=BL[id].h;try{if(window.__tr99&&window.__tr99.uye('t'))h='sadik';}catch(e){}return h;};
function musait(id){var d=D();return !d.tut[id]&&!(d.boz[id]>S.gun);}
function yer(id){var L=Object.keys(CITIES).filter(function(c){return BL[id].kul.indexOf(SEHIR_KULTUR(c))>=0;}).sort();return L[(hs(id)+Math.floor((S.gun+hs(id)%GOC)/GOC)*7)%L.length];}
var burada=function(){return Object.keys(BL).filter(function(id){return musait(id)&&yer(id)===S.sehir;});},tutulan=function(){return Object.keys(D().tut);};
function tut(id){var p=pesinM(id);if(!musait(id)||S.para<p||tutulan().length>=EN||S.aktif)return false;S.para-=p;D().tut[id]={sag:BL[id].n,n:BL[id].n,od:S.gun+YEDI,g:S.gun};askerEkle(BL[id].t,BL[id].n);gorSil(id);try{gunlukYaz('⚔ '+BL[id].ad+' ('+BL[id].n+' kişi) yanında.');}catch(e){}return true;}
function cikar(id){var d=D(),x=d.tut[id];if(!x)return 0;var t=BL[id].t,n=Math.min(Math.round(x.sag),(S.ordu||{})[t]||0);delete d.tut[id];if(n>0){S.ordu[t]-=n;if(!S.ordu[t])delete S.ordu[t];orduSay();}return n;}
/* yol ver: borç yoksa dostça ayrılır */
function yolVer(id){var n=cikar(id);D().boz[id]=S.gun+10;try{gunlukYaz('⚔ '+BL[id].ad+' ile yolların ayrıldı.');}catch(e){}return n;}
function kus(id){var h=huy(id),n=cikar(id),m='⚔ '+BL[id].reis+': “'+BL[id].git+'” '+BL[id].ad+' gitti.';D().boz[id]=S.gun+BOZ;
  if(h==='kotu'){var al=0;['bugday','ekmek','et'].forEach(function(g){var k=Math.floor((S.stok[g]||0)*.35);if(k>0){S.stok[g]-=k;al+=k;}});if(al)m+=' Erzağından '+al+' yük eksildi.';}
  else if(h==='hain'&&n>=8){S.avk97={kar:0,prl:id,ad:BL[id].ad,oran:1,say:n,gun:S.gun+1};m+=' İlk uzun yolda karşına çıkacaklar: '+n+' kişi.';}
  try{gunlukYaz(m);}catch(e){}bil(m);}
/* kayıp orana göre düşer (oyun_02 vasKayip her asker kaybında çağrılır) */
{var _vk=vasKayip;vasKayip=function(b,l){var r=_vk.apply(this,arguments);try{var T=S.pr99&&S.pr99.tut;if(T&&b>0&&l>0)Object.keys(T).forEach(function(id){T[id].sag=Math.max(0,T[id].sag*Math.max(0,1-l/b));});}catch(e){}return r;};}
function gun(){var d=D(),T=d.tut;Object.keys(T).forEach(function(id){var x=T[id],v=(S.ordu||{})[BL[id].t]||0;x.sag=Math.min(x.sag,v);S.para+=Math.round(x.sag)*ucr(id);/* günlük aylık haftalığın içindedir */
   if(Math.round(x.sag)<3){cikar(id);d.boz[id]=S.gun+BOZ*2;var m='⚔ '+BL[id].ad+' dağıldı. Geriye bayrak kaldı, taşıyacak kimse kalmadı.';try{gunlukYaz(m);}catch(e){}bil(m);return;}
   if(S.gun<x.od)return;var p=haftaM(id,Math.round(x.sag));if(S.para>=p){S.para-=p;x.od=S.gun+YEDI;x.gec=0;return;}
   if(!x.gec){x.gec=1;x.od=S.gun+UC;x.haber=1;var b='⚔ '+BL[id].reis+': “'+BL[id].bekle+'” ('+fm(p)+' akçe)';try{gunlukYaz(b);}catch(e){}bil(b);return;}
   if(S.savas||S.kusatma){x.od=S.gun+1;return;}kus(id);});if(!ogr())gorKoy();}
{var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun')gun();}catch(e){if(window.console)console.error('pr99',e);}return r;};}
/* ordu tamamen dağılınca bölük de biter */
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,p=sv&&!sv.bitti&&S.encCete&&(S.ceteler||[]).find(function(c){return c.id===S.encCete&&c.prl;}),r=_sb.apply(this,arguments);try{if(p&&s==='zafer'){D().boz[p.prl]=S.gun+BOZ;p.olu=true;ceteSenkron();try{gunlukYaz('⚔ '+p.ad+' yenildi. Kimsenin adamı olmadıkları için kimse sormadı.');}catch(e){}}if(orduSay()<=0)Object.keys(D().tut).forEach(function(id){delete D().tut[id];D().boz[id]=S.gun+BOZ;});}catch(e){}return r;};}
{var _vs=varisSec;varisSec=function(){var r=_vs.apply(this,arguments);if(r&&S.pr99)S.pr99.gor={};return r;};}
/* ---- haritadaki figür: bulunduğu şehrin yakınında kamp kurar ---- */
var gorId=function(id){return 'cete_p_'+id;};
function gorSil(id){var n=(S.ceteler||[]).length;S.ceteler=(S.ceteler||[]).filter(function(c){return c.id!==gorId(id);});if(S.ceteler.length!==n)try{ceteSenkron();}catch(e){}}
function gorKoy(){if(!S.ceteler)return;var deg=0;Object.keys(BL).forEach(function(id){var k=gorId(id),c=(S.ceteler||[]).find(function(x){return x.id===k;});if(S.av97&&S.av97.id===k||S.aktif&&S.aktif.kv97&&S.aktif.kv97.id===k)return;if(!musait(id)){if(c&&!c.olu){gorSil(id);}return;}
   var y=yer(id);if(c&&c.c===y&&!c.olu){c.dog=S.gun;c.sayi=BL[id].n;return;}if(c)gorSil(id);var P=CITIES[y];for(var i=0;i<12;i++){var a=(hs(id+y)%60+i*5)/60*6.283,x=P.x+Math.cos(a)*7.5,z=P.y+Math.sin(a)*7.5;if(x<9||x>311||z<23||z>183||typeof denizde==='function'&&denizde(x,z))continue;S.ceteler.push({id:k,prl:id,c:y,x:+x.toFixed(2),y:+z.toFixed(2),sayi:BL[id].n,ad:BL[id].ad,dog:S.gun,omur:30});deg=1;break;}});if(deg)try{ceteSenkron();}catch(e){}}

window.__pr99={BL:BL,D:D,yer:yer,burada:burada,tutulan:tutulan,tut:tut,yolVer:yolVer,kus:kus,gun:gun,haftaM:haftaM,pesinM:pesinM,musait:musait,gorKoy:gorKoy,huy:huy,varMi:function(){return !!(tutulan().length||burada().length);},EN:EN};
if(!DOM)return;
/* ================= PENCERE ================= */
var msj='',sec=null;
function yuz(id){try{return portre({tip:'lord',yas:BL[id].yas,kul:BL[id].kul[0],seed:'pr99'+id,ruh:'notr',uid:'pr99'+id});}catch(e){return '';}}
function kart(id){var B=BL[id],x=D().tut[id],A=ASKERLER[B.t],p=pesinM(id),n=x?Math.round(x.sag):B.n,b=function(v,t,s,d,c){return '<button type="button" data-pr99="'+v+':'+id+'" class="'+(c||'')+'"'+(d?' disabled':'')+'><b>'+t+'</b><small>'+s+'</small></button>';};
  return '<div class="kt"><div class="bs"><span class="y">'+yuz(id)+'</span><div><b>'+es(B.ad)+'</b><small>Reisi '+es(B.reis)+'</small><small>'+n+' kişi · '+es(A.ad.replace(/ \(.*\)/,''))+' · güç '+String(A.guc).replace('.',',')+'</small></div></div><p>'+es(x?(x.gec?B.bekle:B.ne):B.ne)+'</p><p class="s">Haftada '+fm(haftaM(id,n))+' akçe'+(x?' · '+(x.gec?'borcun var, ':'')+Math.max(0,x.od-S.gun)+' gün sonra':'')+'. '+HY[huy(id)]+'</p>'+
   (x?(x.gec?b('ode','Borcunu öde',fm(haftaM(id,n))+' akçe',S.para<haftaM(id,n),'an'):'')+b('git','Yol ver','bölük ayrılır, dost kalır',!!S.aktif):b('tut','Tut · '+fm(p)+' akçe',tutulan().length>=EN?'en çok '+EN+' bölük tutulur':S.para<p?'keseni aşar':'peşin verilir, askerleri hemen katılır',S.para<p||tutulan().length>=EN||!!S.aktif,'an'))+'</div>';}
function ciz(){var o=document.getElementById('pr99');if(!o)return;var L=sec?[sec]:tutulan().concat(burada()),c=S.sehir;L=L.filter(function(x,i){return L.indexOf(x)===i;}).slice(0,2);var u=Object.keys(BL).filter(function(id){return musait(id)&&yer(id)!==c;}).map(function(id){var g=99;try{g=gunSayisi(c,yer(id));}catch(e){}return [g,id];}).sort(function(a,b){return a[0]-b[0];}).slice(0,L.length>1?1:3);
  o.innerHTML='<div class="k"><header><b>⚔ Paralı birlikler</b><button type="button" data-pr99="kapat:0" aria-label="Kapat">✕</button></header>'+(msj?'<p class="m">'+es(msj)+'</p>':'')+L.map(kart).join('')+(L.length?'':'<p>Bu şehirde kiralık bölük yok.</p>')+(sec||!u.length?'':'<p class="s">'+u.map(function(x){return es(BL[x[1]].ad)+': '+cAd(yer(x[1]))+', '+x[0]+' gün';}).join(' · ')+'</p>')+'</div>';}
function ac(id){msj='';var bl=document.getElementById('bl79');if(bl)bl.remove();sec=id||null;var o=document.getElementById('pr99');if(!o){o=document.createElement('div');o.id='pr99';o.className='pn88';document.body.appendChild(o);}ciz();}
function kapa(){var o=document.getElementById('pr99');if(o)o.remove();sec=null;}
window.__pr99.ac=ac;
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-pr99]');if(!b){if(ev.target.id==='pr99'){ev.stopImmediatePropagation();kapa();}return;}ev.preventDefault();ev.stopImmediatePropagation();if(b.disabled||!S)return;var v=b.dataset.pr99.split(':'),id=v[1];
  if(v[0]==='ac'){var np=document.getElementById('np169k');if(np)np.remove();return ac(BL[id]?id:null);}if(v[0]==='kapat')return kapa();
  if(v[0]==='tut'&&tut(id)){msj=BL[id].reis+': “'+BL[id].tut+'”';}
  else if(v[0]==='git'){yolVer(id);msj=BL[id].ad+' eşyasını topladı. Birkaç gün sonra başka bir handa bulursun.';if(sec===id)sec=null;}
  else if(v[0]==='ode'){var x=D().tut[id],p=x&&haftaM(id,Math.round(x.sag));if(x&&S.para>=p){S.para-=p;x.gec=0;x.od=S.gun+YEDI;msj=BL[id].reis+' keseyi tarttı, başını salladı.';}}
  kaydet();render();ciz();},true);
/* ordu sayfasında düğme */
{var _oh=orduHTML;orduHTML=function(){var h=_oh.apply(this,arguments);try{var T=tutulan();if(T.length)h=h.replace('</h3>','</h3><button class="chip es88b" data-pr99="ac:0">⚔ Paralı birlik · '+T.map(function(id){return BL[id].ad+' '+Math.round(D().tut[id].sag);}).join(', ')+'</button>');}catch(e){}return h;};}
/* şehre girince handa bölük varsa haber */
var son=null;{var _r=render;render=function(){var x=_r.apply(this,arguments);try{if(document.getElementById('pr99')&&(!S||S.ekran!=='oyun'||S.savas||S.enc||S.duello||S.konusma||S.olay161))kapa();
   if(S&&S.ekran==='oyun'&&S.mod==='sehir'&&!S.aktif&&!ogr()&&son!==S.sehir){son=S.sehir;var L=burada();if(L.length&&nam()>=1)bil('⚔ '+BL[L[0]].ad+' bu şehrin hanında, iş arıyor.');}else if(S&&S.mod!=='sehir')son=null;}catch(e){}return x;};}
var st=document.createElement('style');st.textContent='#pr99 .kt{display:grid;gap:8px;padding-top:9px;border-top:1px solid #ffffff26}#pr99 .bs{display:flex;gap:12px;align-items:center}#pr99 .y{flex:none;width:64px;height:76px;border-radius:12px;overflow:hidden;border:1px solid var(--accent,#e6bd62)}#pr99 .y svg{width:100%;height:100%;display:block}#pr99 .bs b{display:block;font-size:18px}#pr99 small{display:block;font-size:13.5px;line-height:1.3}#pr99 p{margin:0;font-size:15px;line-height:1.38}#pr99 p.s{font-size:13.5px;opacity:.9}#pr99 p.m{font-style:italic;color:var(--accent,#e6bd62)}html body #pr99 .kt button{display:block;width:100%;min-height:48px;padding:8px;margin:0;text-align:center;border-radius:12px;border:1px solid var(--accent,#e6bd62);background:#0004;color:inherit;font:inherit}html body #pr99 .kt button b{font-size:16px}html body #pr99 .kt button:disabled{opacity:.5}html body #pr99 .kt button.an{background:linear-gradient(#f0cd7c,#c8973c);color:#2a1a05}';document.head.appendChild(st);
})();
