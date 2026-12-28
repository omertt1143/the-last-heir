/* SARAY VE GÖREV DÜZENİ (window.__sy79, durum S.sy79 {iz: huzur izni, gg: emir günü}).
   1) Lordla tek konuşma: "Konuş" ile "Sohbet" birleşti (ekran oyun_63 #sb63). Uzun sohbet bitince ya da yoksa konu düğmeleri gelir; siyaset, hizmet, himaye ve küçük emirler oradadır.
      Namı yetmeyeni kapıda kâtip karşılar; verdiği küçük görev bitince huzur o hükümdarda kalıcı açılır.
   2) Görev listesi: yalnız kabul edilen işler, süren hikâyeler ve verilen sözler. Rehber, "yolun", ipuçları ve rüya hedefleri listede yoktur (Ömer, 25 Aralık).
   3) Emanet mektup: yolda ulaktan ya da lorddan alınan mektup S.gorevler'e girer (sy79:1), haritada işaretlidir, varınca haber verir.
   4) Handa Oda düğmesi, haritada Liman kapısı (oyun_36/60). bil(): kısa bildirim (üst bildirim #toast gizlidir). */
(function(){
'use strict';
if(typeof window==='undefined'||window.__sy79)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var D=function(){var d=S.sy79=S.sy79||{};d.iz=d.iz||{};d.gg=d.gg||{};return d;},kac=function(x){return String(x==null?'':x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},ek=function(a,b){return window.ekle(a,b);},cAd=function(c){return (CITIES[c]||{}).ad||'';},ruler=function(c){try{return window.__t152.rulerOf(c)||null;}catch(e){return null;}};
var lKey=function(c){var R=ruler(c);return R?R.id:c;},ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var il=function(c,n){var L=S.lordIliski=S.lordIliski||{},o=L[c]||0;L[c]=cl(o+n,-100,100);return L[c]-o;};
/* huzura kabul: nam yeter, bugünlük bahşiş verilmiş ya da görevle kazanılmış */
function kabul(c){var R=ruler(c);if(D().iz[lKey(c)]||c===S.sehir&&emanet())return true;if(S.kabulIzin&&S.kabulIzin[c]===S.gun&&(!R||R.nam<=1))return true;return nam()>=(R?R.nam:1);}

/* kısa bildirim: altta birkaç saniye durur, dokunmayı engellemez */
var bT=0;function bil(m){if(!DOM)return;var o=document.getElementById('bl79');if(!o){o=document.createElement('div');o.id='bl79';o.setAttribute('role','status');document.body.appendChild(o);}o.textContent=m;o.classList.remove('g');void o.offsetWidth;o.classList.add('g');clearTimeout(bT);bT=setTimeout(function(){o.remove();},Math.min(6500,2600+String(m).length*35));}

/* ================= EMANET MEKTUP ve küçük görev ================= */
var SINIR=5;
function yakin(c,en){var L=Object.keys(CITIES).filter(function(x){if(x===c)return false;try{return gunSayisi(c,x)<=en;}catch(e){return false;}});return L.length?L[Math.floor(Math.random()*L.length)]:null;}
function mektupVer(veren,sehir,hedef,o){o=o||{};if((S.gorevler||[]).length>=SINIR)return null;var gs=6;try{gs=gunSayisi(S.sehir||sehir,hedef);}catch(e){}var kim=CITY_EK[hedef]?CITY_EK[hedef].lord:cAd(hedef);
  var g={id:'g'+S.gun+'_sy'+Math.floor(Math.random()*1e6),tur:'mektup',sy79:1,veren:veren,sehir:sehir,hedef:hedef,odul:o.odul||40+gs*6,itibar:o.itibar||12,sure:gs*2+30,son:S.gun+gs*2+30,bas:S.gun,kapi:o.kapi||null,metin:'Mühürlü mektubu '+cAd(hedef)+' sarayına, '+ek(kim,'ye')+' götür.'};S.gorevler.push(g);gunlukYaz('Görev aldın: '+g.metin);return g;}
function haydutVer(c){var K=komsular(c).filter(function(k){try{return !DENIZ_YOL.includes(yolAnahtar(c,k));}catch(e){return true;}});if(!K.length||(S.gorevler||[]).length>=SINIR)return null;var k=K[Math.floor(Math.random()*K.length)],E=CITY_EK[c],g={id:'g'+S.gun+'_sy'+Math.floor(Math.random()*1e6),tur:'haydut',veren:E.unvan+' '+E.lord,sehir:c,yol:[c,k],sayi:Math.max(8,Math.round(orduSay()*.6)),odul:90+nam()*25,itibar:30,sure:35,son:S.gun+35,bas:S.gun,metin:cAd(c)+'–'+cAd(k)+' yolundaki çeteyi dağıt.'};S.gorevler.push(g);try{window.__dg172.ceteKur(g);}catch(e){}gunlukYaz('Görev aldın: '+g.metin);return g;}
function emanet(){return (S.gorevler||[]).find(function(g){return g.sy79&&g.tur==='mektup'&&g.hedef===S.sehir;});}
/* teslim: han yerine sarayda verilir, hükümdarın kapısını açar */
function teslim(){var g=emanet();if(!g)return null;var c=S.sehir;il(c,8);if(g.kapi){D().iz[g.kapi]=1;}D().iz[lKey(c)]=1;var m=gorevBitir(g,'Mektubu kendi elinle teslim ettin.');try{kazan('hitabet',5);}catch(e){}return m;}
{var _gt=gorevTeslim;gorevTeslim=function(id){var g=(S.gorevler||[]).find(function(x){return x.id===id;});if(g&&g.sy79&&g.tur==='mektup'){if(g.hedef!==S.sehir)return null;return teslim();}return _gt.apply(this,arguments);};}
{var _gm=gorevMetni;gorevMetni=function(g){var h=_gm.apply(this,arguments);return g&&g.sy79&&g.tur==='mektup'?h.replace(/hanına götür/,'sarayına götür'):h;};}

/* ================= GÖREV LİSTESİ ================= */
var AT=/^(İlk hedef|Yol\b|Rehber|İpucu|Rüya|Kan davası)/;
function liste(L){L=L.filter(function(x){return !x.ipucu&&!AT.test(String(x.b||''))||ogr()&&/^Yol\b/.test(String(x.b||''));});
  /* süren hikâyeler: nerede bekledikleri */
  try{var N=window.__zn67;Object.keys(N.IPU).forEach(function(a){var z=N.D()[a],n=z&&z.d!=='son'&&N.ZN[a].d[z.d],p=n&&N.IPU[a][z.d];if(!p||n.kos&&!n.kos(z.v))return;var k=(n.bek||0)-(S.gun-z.g),c=N.yeri(z,n);L.push({ik:'📖',b:(window.__oz82&&window.__oz82.ad(a)||'Hikâye')+(k>0?' · '+k+' gün sonra':''),m:N.V(p[0],z.v),ip:N.V(p[1],z.v),c:c,k:k>0?90+k:60});});}catch(e){}
  /* ana hikâye: kabul edilmiş görevdir, yeriyle durur (oyun_08) */
  try{var mr=!ogr()&&window.__v88&&window.__v88.gorev();if(mr)L.push(mr);}catch(e){}
  try{if(window.__ht78)L=L.concat(window.__ht78.gorevler());}catch(e){}
  L.forEach(function(x){if(x.k==null){var m=/(\d+) gün/.exec(x.b);x.k=m?+m[1]:x.b==='İntikam'?80:70;}if(x.c&&CITIES[x.c]&&!x.btn&&x.c!==S.sehir)x.btn='<button class="chip" data-sd203="sehirgit" data-c="'+x.c+'">🗺 Haritada</button>';});
  L.sort(function(a,b){return a.k-b.k;});var n=L.length;if(n>5){L=L.slice(0,5);L[4]=Object.assign({},L[4],{ip:(L[4].ip?L[4].ip+' · ':'')+'ve '+(n-5)+' iş daha, bunlar bitince görünür'});}
  /* ufuk: tek sakin satır, yer varsa en altta (oyun_84) */
  try{var uf=L.length<5&&window.__uf84&&window.__uf84.satir();if(uf)L.push(uf);}catch(e){}return L;}
window.__sade228eski=window.__sade228;window.__sade228=liste;
var pusSon='';
function pusula(){if(!DOM)return;var o=document.getElementById('gv79'),L=[],a=S&&S.ekran==='oyun'&&S.mod==='dunya'&&(UI.sekme||'harita')==='harita'&&!S.panel&&!ogr()&&!(S.enc||S.savas||S.duello||S.kov218||S.yerOlay||S.mola||S.hikayeKart||S.olay161||S.konusma||S.kusatma||S.son);if(a){try{L=window.__gorev203().filter(function(x){return !x.ufuk;});}catch(e){}}
  if(!a||!L.length){if(o)o.remove();pusSon='';return;}var x=L[0],h='<b>'+x.ik+' '+kac(String(x.m).replace(/<[^>]+>/g,''))+'</b><small>'+kac(x.b)+(L.length>1?' · toplam '+L.length+' iş':'')+'</small>';if(!o){o=document.createElement('button');o.id='gv79';o.type='button';o.dataset.sd203='gorev';document.body.appendChild(o);pusSon='';}
  var t=0;try{var b=document.querySelector('#app .top,#app header,.hudbar');var r=document.querySelector('#hud');t=Math.max(b?b.getBoundingClientRect().bottom:0,r?r.getBoundingClientRect().bottom:0);}catch(e){}o.style.top=Math.round(Math.max(60,t)+12)+'px';if(pusSon!==h){pusSon=h;o.innerHTML=h;}}

/* ================= VARIŞ HABERİ ================= */
var gordu='';
function varisKart(){if(!DOM)return;var o=document.getElementById('vr79'),g=S&&S.ekran==='oyun'&&!S.aktif&&S.mod==='sehir'&&!S.panel&&(UI.sekme||'harita')==='harita'&&typeof sakinMi==='function'&&sakinMi()&&!S.konusma&&!S.olay161&&!S.son&&!ogr()&&!(window.__fl54&&window.__fl54.acik&&window.__fl54.acik())&&emanet();if(!g||gordu===g.id+S.sehir){if(o)o.remove();return;}if(o)return;
  o=document.createElement('div');o.id='vr79';o.innerHTML='<p>✉ '+kac(cAd(S.sehir))+'. Koynundaki mühürlü mektup buraya, '+kac(CITY_EK[S.sehir].lord)+' için.</p><div><button type="button" data-v="1">Saraya götür</button><button type="button" data-v="0">Sonra</button></div>';o.onclick=function(e){e.stopPropagation();var b=e.target.closest('[data-v]');if(!b)return;gordu=g.id+S.sehir;o.remove();if(b.dataset.v==='1'){S.panel='lord';render();window.__sb63.ac('lord',S.sehir);}};document.body.appendChild(o);}

/* ================= LORDLA KONUŞMA ================= */
var temiz=function(x){return String(x||'').replace(/<[^>]+>/g,'').replace(/^["“]|["”]$/g,'').trim();};
/* eski huzur kurallarını çalıştırır, sonucu konuşma satırına çevirir; ekranı ve kayıt yazmayı araya sokmaz */
function eski(d,c){var R=ruler(c),r0=render,k0=kaydet,it=S.itibar,alt=R?NAM[R.nam].i:0,ks=S.konusma,sn=S.son,fark0=Math.max(0,alt-it);S.konusma=null;S.son=null;S.itibar=it+fark0;render=function(){};kaydet=function(){};var o=null;try{krlTik('krl',{dataset:d});o=S.konusma||S.son;}catch(e){if(window.console)console.error('sy79',e);}finally{render=r0;kaydet=k0;S.itibar-=fark0;S.konusma=ks;S.son=sn;}
  if(!o)return null;var L=[];if(o.anlat)L.push([2,temiz(o.anlat)]);if(o.metin){var m=/^(.*?[:“])\s*[“"]?(.+?)[”"]?$/.exec(o.metin);L.push([m&&/anlattı|açtı/.test(m[1])?0:2,m&&/anlattı|açtı/.test(m[1])?temiz(m[2]):temiz(o.metin)]);}if(o.soz)L.push([0,temiz(o.soz)]);var ch=(o.chg||[]).map(function(x){return Array.isArray(x)?x[0]:x;}).filter(function(x){return typeof x==='string'&&!/Can|Enerji/.test(x);}).slice(0,3).join(' · ');if(ch)L.push([2,ch]);return L;}
var kal=function(R,k,b){var g=(S.huz161||{})[R.id+':'+k];return g==null?0:Math.max(0,b-(S.gun-g));},kalH=function(R,k,b){var g=((S.huk152||{}).son||{})[R.id+':'+k];return g==null?0:Math.max(0,b-(S.gun-g));};
/* konu düğmeleri: [anahtar, yazı, alt yazı, kapalı mı] */
function konular(w){return hepsi(w).slice(0,window.__sb63.H(w).log.length>3?5:7);}
function hepsi(w){var c=w.c,R=w.R,r=(S.lordIliski||{})[c]||0,L=[],h=window.__sb63.H(w),b=window.__sb63.durum('lord',c);
  if(emanet())L.push(['mektup','✉ Mektubu ver','emanetin elinde']);
  if(b&&b.ac)L.push(['uzun','💬 Uzun uzun konuş',b.m]);
  var kg=S.kabulGun&&S.kabulGun[c];if(kg==null||S.gun-kg>=7)L.push(['dert','⚖ Siyaset konuş','halkın derdini sorar']);
  L.push(['hizmet','⚔ Hizmetine gir',S.hizmet&&S.hizmet.lord===c?HIZMET[S.hizmet.tur].ad:'sancağı altında']);
  if(D().gg[lKey(c)]==null||S.gun-D().gg[lKey(c)]>=12)L.push(['emir','📜 Bir emriniz var mı?','küçük bir görev']);
  if(R){var H=window.__h154&&window.__h154.HSOZ[R.id],gk=((S.huk152||{}).kon||{})[R.id]||[],i=H?H.kon.findIndex(function(t,j){return !gk.includes(j)&&r>=t[2];}):-1;if(i>=0)L.push(['konu:'+i,'📖 '+H.kon[i][0],'yeni konu']);
    if(!kalH(R,'gundem',3))L.push(['gundem','🏛 Divanda ne var?','günün haberi']);if(r>=30&&!kalH(R,'ferman',30))L.push(['ferman','👑 Himaye iste','akçe ve nam']);
    [['gorus','🗣 Görüşünü söyle',7,'siyaset'],['hatira','🕯 Gençliğini sor',5,'eski günler'],['sefer','🚩 Seferleri sor',5,'bilgi'],['fikra','😄 Fıkra anlat',7,'güler mi?'],['methiye','🌹 Methiye söyle',10,'hitabet']].forEach(function(x){if(!kal(R,x[0],x[2]))L.push([x[0],x[1],x[3]]);});}
  return L;}
function hizmetDe(w){var c=w.c,H=S.hizmet,r=(S.lordIliski||{})[c]||0,n=nam(),L=[],sor=[];
  if(H&&H.lord!==c){L.push([0,'Belinde '+ek(CITY_EK[H.lord].lord,'in')+' ekmeği duruyor daha. İki sofraya birden oturulmaz. Önce ondan helallik al, sonra gel.']);return [L,null];}
  var sira=!H?(n>=2&&r>=HIZMET.timar.iliski?'timar':'parali'):H.tur==='parali'?'timar':H.tur==='timar'?'zeamet':null;
  if(!sira){L.push([0,'Sana verecek bir rütbem kalmadı. Bundan sonrası isim değil, güven işi. Onu da zaten verdim.']);return [L,null];}
  var N=HIZMET[sira],np=n>=N.nam,ip=r>=N.iliski;
  if(np&&ip&&!(sira==='parali'&&S.para<PARALI_HARC)){L.push([0,sira==='parali'?'Kılıcını sancağımın altında görmek isterim. Kâtip adını yazar, günlüğünü alırsın. Harcı '+PARALI_HARC+' akçe.':sira==='timar'?'Seni tanıdım artık. Diz çök, yemin et, sana bir köyün gelirini vereyim. Haftada '+N.gelir+' akçe, ordun da büyür.':'Tımarın sana dar geliyor, görüyorum. Zeamet vereyim: haftada '+N.gelir+' akçe. Karşılığında çağırdığımda gelirsin.']);
    sor=[[sira==='parali'?'Yazdırın adımı.':'Yemin ederim.',function(){var m=hizmetAl(sira);return [[2,m||'Bu iş bugün olmadı.'],[0,'Hayırlı olsun. Artık seni ararsam bulurum.']];}],['Biraz düşüneyim.',function(){return [[0,'Düşün. Ama çok düşünen kılıç paslanır.']];}]];return [L,sor];}
  /* neyin eksik olduğu açık söylenir, yolu da gösterilir */
  var e=[];if(!np)e.push('namın “'+NAM[N.nam].ad+'” olmalı, şimdi “'+NAM[n].ad+'”');if(!ip)e.push('ilişkimiz '+N.iliski+' olmalı, şimdi '+Math.round(r));if(sira==='parali'&&S.para<PARALI_HARC)e.push('harç için '+PARALI_HARC+' akçen olmalı');
  L.push([0,'Niyetin güzel, ama sırası var. Önce bana bir iki iş gör, seni tanıyayım.']);L.push([2,'Eksik olan: '+e.join(', ')+'.']);return [L,[['O hâlde bir emir verin.',function(){return konu(w,'emir',1);}],['Beklerim.',function(){return [[0,'Bekleme. Çalış.']];}]]];}
function emirDe(w){var c=w.c,k=lKey(c),var_=(S.gorevler||[]).some(function(g){return g.sehir===c&&/^g\d+_sy/.test(g.id)&&!g.kapi;});if(var_)return [[[0,'Verdiğim iş duruyor daha. Onu bitir, sonra konuşuruz.']],null];if((S.gorevler||[]).length>=SINIR)return [[[0,'Elin dolu görünüyor. Dolu ele iş verilmez.']],null];
  var od=orduSay()<20&&window.__uf84&&!window.__uf84.D().od,hy=(od||orduSay()>=8)&&Math.random()<.5,hd=hy?null:yakin(c,14);if(!hy&&!hd)hy=1;
  return [[[0,hy?'Yolda bir çete türedi, kervanlarım geç kalıyor. Dağıt onları. Kellesini getirme, haberini getir.'+(od?' Yanına yirmi adamımı al, aylıkları benden. Yirmisini de geri isterim.':''):'Şu mektubu '+cAd(hd)+' sarayına götürecek birini arıyordum. Mührü bozulmasın. Kime güvendiğimi de kimse bilmesin.']],[['Emredersiniz.',function(){D().gg[k]=S.gun;if(hy&&od)window.__uf84.odunc(c,20,null);var g=hy?haydutVer(c):mektupVer(CITY_EK[c].unvan+' '+CITY_EK[c].lord,c,hd,{kapi:k});if(!g)return [[0,'Olmadı bu iş. Neyse.']];if(hy)g.son+=5;g.il=hy?cl(2+Math.floor((g.sayi||0)/12),2,5):cl(1+Math.round((g.sure-30)/8),2,5);if(hy&&od&&window.__uf84.D().od)window.__uf84.D().od.g=g.id;return [[0,hy?'Git. Dönüşte kapıda bekletmezler seni.':'Al. Koynunda taşı.'],[2,'Görevlerine yazıldı: '+g.metin+' '+(g.son-S.gun)+' gün, '+g.odul+' akçe, ilişki +'+g.il+'.']];}],['Bu sefer olmaz.',function(){return [[0,'Dürüst cevap. Yalan söyleyip yarı yolda bırakanı çok gördüm.']];}]]];}
function dertDe(w){var c=w.c,q=huzurSoru(c),bil=false,sy=(S.beceri||{}).siyaset||0;try{bil=huzurBiliyor(c,q.tip);}catch(e){}var A=q.sec.slice();if(sy>=60){var y=A.findIndex(function(x){return !x.d;});if(y>=0)A.splice(y,1);}
  return [[[0,'Laf lafı açtı, gelelim memlekete. '+temiz(q.soru)]],A.map(function(x){return [(bil&&x.d||sy>=150&&x.d?'💡 ':'')+temiz(x.m),function(){S.kabulGun=S.kabulGun||{};S.kabulGun[c]=S.gun;var n;if(x.d){n=il(c,6+Math.round(kiyHit()/4));kazan('siyaset',12);itibarEkle(3);return [[0,'Doğru söylüyorsun. Gözün kulağın açık, bu iyi. Bunu bana kendi adamlarım söylemedi.'],[2,'🤝 İlişki +'+Math.round(n)]];}n=il(c,-4);kazan('siyaset',3);return [[0,'Öyle değil. Halkın derdini çarşıda dinle, sonra gel bana anlat.'],[2,'🤝 İlişki −'+Math.abs(Math.round(n))]];}];}).concat([['Bilmiyorum. Öğrenip geleyim.',function(){return [[0,'Bilmediğini söyleyen az bulunur. Git, hancıya sor, pazarı gez. Beklerim.']];}]])];}
var BEN={dert:'Memleketin hâlini konuşalım istedim.',hizmet:'Hizmetinize girmek istiyorum.',emir:'Bir emriniz var mı?',gundem:'Divanda ne konuşuluyor bugünlerde?',ferman:'Himayenizi istemeye geldim.',gorus:'İzin verirseniz bir fikrim var.',hatira:'Gençliğiniz nasıldı?',sefer:'Seferler ne durumda?',fikra:'Size bir fıkra anlatayım.',methiye:'Sizi anlatan birkaç söz hazırladım.',mektup:'Size bir emanet getirdim.'};
/* döner: satırlar [[b,m]…]; w.sor: sıradaki cevap düğmeleri */
function konu(w,k,ic){var h=window.__sb63.H(w),c=w.c,o,L=[];if(ic!==1&&BEN[k])L.push([1,BEN[k]]);else if(/^konu:/.test(k)){var H=window.__h154.HSOZ[w.R.id];L.push([1,'“'+H.kon[+k.slice(5)][0]+'” meselesini sizden dinlemek isterim.']);}
  if(k==='dert')o=dertDe(w);else if(k==='hizmet')o=hizmetDe(w);else if(k==='emir')o=emirDe(w);
  else if(k==='mektup'){var m=teslim();o=[[[2,'Mührü çevirdi, sağlam olduğunu gördü, kırdı. Uzun uzun okudu.'],[0,'Bunu buraya kadar getirdin ve açmadın. Yolda kaç kişi merak ederdi. Kapım sana açık, bundan sonra kâtiple uğraşma.'],[2,(m||'')+' 🤝 İlişki +8']],null];}
  else{var d=/^konu:/.test(k)?{t:'k154',k:'konu',n:k.slice(5)}:k==='gundem'||k==='ferman'?{t:'h152',k:k}:{t:'hz161',k:k};o=[eski(d,c)||[[0,'Bunu başka gün konuşalım.']],null];}
  SOR=o[1]||null;return L.concat(o[0]);}
var SOR=null;
/* kapıdaki kâtip */
function katip(c){var R=ruler(c),E=CITY_EK[c],n=R?R.nam:1,b=n<=1,var_=(S.gorevler||[]).find(function(g){return g.kapi===lKey(c);}),hd=var_?null:yakin(c,10)||yakin(c,16),P={ad:'Saray kâtibi',kim:cAd(c)+' sarayı',p:{tip:'tuccar',kul:SEHIR_KULTUR(c),yas:49,seed:c+'katip79'}};
  var t=document.getElementById('kt79');if(t)t.remove();t=document.createElement('div');t.id='kt79';var yz='';try{yz=portre(Object.assign({},P.p,{uid:'kt79',ruh:'notr'}));}catch(e){}
  var soz=var_?'Mektup '+ek(cAd(var_.hedef),'ye')+' vardı mı? Varmadıysa burada konuşacak bir şeyimiz yok. Varsa, buyur, kapı senin.':E.lord+' her geleni kabul etmez. Adın henüz bu duvarların içine girmedi. Ama okur yazar, ağzı sıkı bir yolcuya ihtiyacım var. Şu mektubu '+(hd?ek(cAd(hd),'ye'):'yerine')+' götür, dönüşte seni huzura ben çıkarırım.';
  t.innerHTML='<div class="k"><div class="u"><span class="y">'+yz+'</span><div><b>'+P.ad+'</b><small>'+kac(P.kim)+'</small></div></div><p>“'+kac(soz)+'”</p>'+(var_?'':hd&&(S.gorevler||[]).length<SINIR?'<button data-k="al">✉ Mektubu al<small>'+kac(cAd(hd))+' · bitince '+kac(E.lord)+' seni hep kabul eder</small></button>':'')+(b&&S.para>=BAHSIS?'<button data-k="bah">🪙 Avucuna '+BAHSIS+' akçe koy<small>yalnız bugün içeri alır</small></button>':'')+'<p class="n">Namın “'+NAM[nam()].ad+'”. “'+NAM[n].ad+'” olunca kapı kendiliğinden açılır.</p><button data-k="git">Ayrıl</button></div>';
  t.onclick=function(e){e.stopPropagation();var q=e.target.closest('[data-k]');if(!q)return;t.remove();if(q.dataset.k==='al'){var g=mektupVer('Saray kâtibi',c,hd,{kapi:lKey(c)});if(g)bil('📋 Görevlerine yazıldı: '+g.metin);kaydet();render();}else if(q.dataset.k==='bah'){S.para-=BAHSIS;S.kabulIzin=S.kabulIzin||{};S.kabulIzin[c]=S.gun;kaydet();window.__sb63.ac('lord',c);}else render();};document.body.appendChild(t);}
window.__sy79={bil:bil,kabul:kabul,konular:hepsi,hepsi:hepsi,konu:konu,sor:function(){return SOR;},sorCevap:function(i){var x=SOR&&SOR[i];if(!x)return null;SOR=null;var L=x[1]()||[];return [[1,x[0].replace(/^💡 /,'')]].concat(L);},bitir:function(){SOR=null;},katip:katip,mektupVer:mektupVer,haydutVer:haydutVer,emanet:emanet,teslim:teslim,liste:liste,D:D,yakin:yakin};

/* ================= yolda bulunan ulak ================= */
try{var U=window.__ol161.YOL.find(function(e){return e.id==='ulak';});if(U){var _k=U.kur,_s=U.sec;
  U.kur=function(){var a=S.aktif,c0=a&&(a.to||a.from)||S.sehir,c=yakin(c0,12),r=c?null:_k.apply(this,arguments);if(!c)return r;var R=null;try{R=window.lordBilgi(c);}catch(e){}var n=0;try{n=gunSayisi(c0,c);}catch(e){}
    return {ad:'Yaralı ulak',kim:cAd(c)+' ulağı',v:{c:c,sy:1},p:{tip:'delikanli',kul:SEHIR_KULTUR(c),seed:'ul'+c,ruh:'korkmus',yas:24},anlat:'Yolun kenarında atı ölmüş, omzundan ok yemiş bir ulak yatıyor; göğsünde mühürlü bir kese.',soz:'Bu mektup '+cAd(c)+' sarayına, '+(R?window.ekle(R.ad,'ye'):'efendime')+' gidecek… Yetiştiremezsem kellem gider. Ne olur…',sec:[['✉ Yarasını sar, mektubu sen götür ('+cAd(c)+')','gotur',(S.gorevler||[]).length>=SINIR?'elinde çok iş var':''],['🐪 Yarasını sar, mektubu bir kervana ver','al'],['🚶 Geç','gec']]};};
  U.sec=function(k,o){if(k!=='gotur')return _s.apply(this,arguments);var g=mektupVer('Yaralı ulak',o.v.c,o.v.c);itibarEkle(3);return {anlat:'Omzunu sardın, keseyi koynuna koydun. Mühür hâlâ ılık.',soz:cAd(o.v.c)+'. Unutma, '+cAd(o.v.c)+'! Kapıda “ulaktan emanet” de, yeter.',chg:[['📋 Görevlerine yazıldı: '+cAd(o.v.c)+', '+(g?g.son-S.gun:30)+' gün',true]]};};}}catch(e){}

if(!DOM)return;
/* ================= giriş düğmeleri ================= */
window.addEventListener('click',function(ev){try{var b=ev.target.closest&&ev.target.closest('[data-sy79]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();var k=b.dataset.sy79;
  if(k==='is'){UI.m285=UI.m285||{};UI.m285.lord='sec';UI.lordSek='huzur';render();}else if(k==='oda'){UI.m285=UI.m285||{};UI.m285.han='sec';UI.hanSek='oda';UI.hanOdaSek=null;render();}
}catch(e){if(window.console)console.error('sy79',e);}},true);
/* eski görev zinciri: öğretici bitince kalkar */
function gorevTemizle(){if(!S||S.ekran!=='oyun')return;if(S.yol199&&S.rp229z!=null&&!ogr()){try{if(window.__uf84&&!window.__uf84.D().k)window.__uf84.sec(S.yol199.k);}catch(e){}S.yol199=null;var k=document.getElementById('yl199');if(k)k.remove();}}
{var _r=render;render=function(){try{gorevTemizle();}catch(e){}var r=_r.apply(this,arguments);try{pusula();varisKart();}catch(e){if(window.console)console.error('sy79r',e);}return r;};}
setInterval(function(){try{if(typeof S!=='undefined'&&S){pusula();varisKart();}}catch(e){}},700);
var st=document.createElement('style');st.textContent='html body #app .win [data-a="krl"][data-t="hz161"]{display:none!important}/* bu sorular konuşmanın içinde */#bl79{position:fixed;left:16px;right:16px;top:calc(92px + env(safe-area-inset-top,0px));z-index:99999;cursor:pointer;max-width:420px;margin:0 auto;padding:12px 16px;border-radius:14px;background:#f1e6cf;color:#2a2015;font-size:16px;line-height:1.35;text-align:center;box-shadow:0 8px 26px #000a;pointer-events:none;opacity:0}#bl79.g{opacity:1;pointer-events:auto;animation:bl79 .3s ease-out}@keyframes bl79{from{opacity:0;transform:translateY(12px)}}'+
'#app [data-sd203="konus"],#app .win [data-t="lord159"][data-k="konu"],#app .win [data-a="kabul"],.yl-kk{display:none!important}'+
'#gv79{position:fixed;left:10px;z-index:28;max-width:min(250px,60vw);text-align:left;padding:7px 12px;border-radius:12px;background:var(--card,#12305f);border:1px solid var(--accent,#e6bd62);color:var(--fg,#f4efe2);font:inherit;box-shadow:0 4px 12px #0007}#gv79 b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;font-size:14.5px;line-height:1.25;font-weight:600}#gv79 small{display:block;font-size:13px;color:var(--accent,#e6bd62);margin-top:1px}'+
'#vr79{position:fixed;left:10px;right:10px;bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:141;max-width:460px;margin:0 auto;padding:13px;border-radius:16px;background:var(--card,#12305f);border:2px solid var(--accent,#e6bd62);color:var(--fg,#f4efe2);box-shadow:0 10px 30px #000a}#vr79 p{margin:0 0 10px;font-size:16.5px;line-height:1.35}#vr79 div{display:grid;grid-template-columns:1fr 1fr;gap:8px}#vr79 button{min-height:48px;font:inherit;font-size:16px;border-radius:12px;border:1px solid var(--accent,#e6bd62);background:#0004;color:inherit}#vr79 [data-v="1"]{background:var(--accent,#e6bd62);color:#1a1206;font-weight:600}'+
'#kt79{position:fixed;inset:0;z-index:9700;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(5,8,14,.72)}#kt79 .k{width:100%;max-width:420px;display:flex;flex-direction:column;gap:10px;padding:16px;border-radius:18px;background:var(--card,#12305f);border:2px solid var(--accent,#e6bd62);color:var(--fg,#f4efe2)}#kt79 .u{display:flex;align-items:center;gap:12px}#kt79 .y{width:72px;height:84px;border-radius:12px;overflow:hidden;border:1px solid var(--accent,#e6bd62);flex:none}#kt79 .y svg{display:block;width:100%;height:100%}#kt79 b{font-size:19px;color:var(--accent,#e6bd62);display:block}#kt79 small{display:block;font-size:13.5px;opacity:.85}#kt79 p{margin:0;font-size:16.5px;line-height:1.42}#kt79 p.n{font-size:14px;opacity:.85}#kt79 button{min-height:50px;padding:8px 14px;border-radius:12px;border:1px solid var(--accent,#e6bd62);background:#0003;color:inherit;font:inherit;font-size:16px;text-align:left}#kt79 [data-k="al"]{background:var(--accent,#e6bd62);color:#1a1206;font-weight:600}#kt79 [data-k="git"]{text-align:center}'+
'#sb63 .kn79{display:grid;grid-template-columns:1fr 1fr;gap:7px}#sb63 .kn79 button{padding:7px 9px;font-size:15px;line-height:1.2;min-height:50px}#sb63 .kn79 small{display:block;font-size:13px;color:#cfc5b2}';document.head.appendChild(st);
})();
