/* ESİRLER (window.__es88, durum S.es88 {n yanındaki esir, g ortalama yakalanma günü, kk küsur kaçak, is {mülk id: sayı}, bg {şehir: son bağış günü}, km [komutan {ad,kul,c,g,gon,sg,zin}]}).
   Savaştan sonra esirler yanında yürür. Sınır asker sayısının payıdır, pay namla büyür. Handa satılır, şehrin zindanına bağışlanır (beyle ilişki), tarlanda ya da ocağında çalışır, hemen kereste keser ya da bırakılır.
   Yan etkisi: kaldıkça kaçarlar. Zar yoktur, yarın kaç kişinin eksileceği yazar. Büyük savaşta düşen komutan ayrı tutulur: beyiyle pazarlık edilir ya da kendi tarafına çekilir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__es88)return;
var DOM=!(typeof process!=='undefined'&&process.versions&&process.versions.node)&&typeof document!=='undefined'&&!!document.body;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},cAd=function(c){return (CITIES[c]||{}).ad||'';},fm=function(n){return Math.round(n).toLocaleString('tr-TR');},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');},ek=function(a,b){return window.ekle(a,b);},bec=function(k){return Math.floor((S.beceri||{})[k]||0);};
var D=function(){var d=S.es88=S.es88||{};d.n=d.n||0;d.kk=d.kk||0;d.is=d.is||{};d.bg=d.bg||{};d.km=d.km||[];return d;};
var benim=function(c){try{return sahipOf(c)==='oyuncu';}catch(e){return false;}},il=function(c,n){var L=S.lordIliski=S.lordIliski||{};L[c]=cl((L[c]||0)+n,-100,100);};
var haber=function(m){gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m:m});S.raporlar=S.raporlar.slice(0,14);if(window.__sy79&&!(DOM&&document.getElementById('es88')))window.__sy79.bil(m);};
var sinir=function(){return Math.max(4,Math.floor(orduSay()*(.2+.08*nam())));};
var gunu=function(){return Math.max(0,S.gun-(D().g==null?S.gun:D().g));};
/* yarın kaçacak pay: ilk günler %1, her gün biraz artar; sınırın üstü ya da askersizlik ikiye katlar */
var oran=function(){return Math.min(.12,.01+.006*gunu())*(D().n>sinir()?2:1);},yarin=function(){return Math.min(D().n,Math.floor(D().kk+D().n*oran()));};
function al(n){var d=D(),k=Math.max(0,Math.min(n,sinir()-d.n));if(k<=0)return 0;var y=d.n+k;d.g=d.g==null||!d.n?S.gun:Math.round((d.g*d.n+S.gun*k)/y);d.n=y;return k;}
function eksil(n){var d=D();d.n=Math.max(0,d.n-n);if(!d.n){d.g=null;d.kk=0;}}
/* ---------------- savaş sonrası seçim ---------------- */
/* oyun_03 esirHTML bu düğmeyi ister */
function dugme(e){var k=Math.max(0,Math.min(e,sinir()-D().n));return '<button class="chip" data-a="esir" data-k="yanina"'+(k?'':' disabled')+'>⛓ Yanına al · '+k+' kişi<small>'+(k?(k<e?'sınırın '+sinir()+', yerin bu kadar':'sat, çalıştır, bağışla'):'esir sınırın dolu')+'</small></button>';}
{var _es=esirSec;esirSec=function(k){if(k!=='yanina')return _es.apply(this,arguments);var E=S.esirSecim,n=al(E.esir),kal=E.esir-n;S.esirSecim=null;S.savas=null;if(S.aktif)S.aktif.durdu=false;
  return n+' esir askerlerinin arasında yürüyor.'+(kal?' Kalan '+kal+' kişiyi tutacak adamın yok, dağıldılar.':'')+' Ordu sayfasındaki Esirler\'den ne yapacağını seçersin. Uzun tutma, kaçarlar.';};}
/* ---------------- komutan ---------------- */
function kulBul(sv){if(sv.kus&&S.kusatma)return {k:sahipOf(S.kusatma.sehir),c:S.kusatma.sehir};var a=String(sv.dusman&&sv.dusman.ad||''),k=Object.keys(KUL_AD).filter(function(q){return q!=='oyuncu'&&a.indexOf(KUL_AD[q])>=0;})[0];if(!k)return null;
  var L=Object.keys(CITIES).filter(function(c){return sahipOf(c)===k;}).sort(function(a,b){return gunSayisi(S.sehir,a)-gunSayisi(S.sehir,b);});return L.length?{k:k,c:L[0]}:null;}
{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,once=sv&&sv.bitti,b=null;try{if(sv&&!once&&s==='zafer'&&sv.ilk>=60)b=kulBul(sv);}catch(e){}var r=_sb.apply(this,arguments);
  try{var d=D();if(b&&b.k!=='oyuncu'&&d.km.length<3&&S.gun-(d.kg==null?-99:d.kg)>=12){d.kg=S.gun;var a=adSec(b.k,'e');d.km.push({id:'k'+S.gun+'_'+Math.floor(Math.random()*1e4),ad:a,kul:b.k,c:b.c,g:S.gun,gon:0,sg:-9});sv.kayit.push('⛓ '+a+' adlı komutanları kılıcını sana teslim etti.');gunlukYaz('⛓ '+KUL_AD[b.k]+' komutanı '+a+' esirin.');}}catch(e){if(window.console)console.error('es88',e);}return r;};}
var kmBul=function(id){return D().km.filter(function(k){return k.id===id;})[0];},kmSil=function(k){var d=D();d.km=d.km.filter(function(x){return x!==k;});};
var kmSure=function(k){return k.zin?null:Math.max(0,45-(S.gun-k.g));};
var fidye=function(k){return Math.round((300+((CITY_EK[k.c]||{}).b||1)*220+nam()*60)/10)*10;};
/* ikna: hitabet, sana duyduğu saygı ve geçen gün; eşik beyine bağlılığıdır */
var esik=function(k){return 70+(hsh('es88'+k.id)%4)*10;},ikna=function(k){return Math.round(bec('hitabet')*.5+k.gon+Math.min(20,S.gun-k.g)+nam()*4);};
var savasMi=function(k){try{return typeof savasta==='function'&&savasta(k.kul)&&mulkler().length>0;}catch(e){return false;}};
if(window.__zn67)(function(){var N=window.__zn67,K=function(v){return kmBul(v.id)||{gon:0,g:S.gun,sg:-9};/* komutan gitmişse sahne kırılmasın */};
 N.ekle('esirk',{ana:1,isim:'Esir komutan',oran:0,bas:'gor',sart:function(){return false;},kur:function(){return {c:S.sehir};},
 d:{gor:{yer:'es88',dogrudan:1,fon:'arka/s_kamp_gece.jpg',kim:'{ad}|{kd} komutanı, esirin',tip:'delikanli',yas:40,a:{
  bas:['{an}','{so}',[['Bir şeye ihtiyacın var mı?','su',0,function(v){return S.gun-K(v).sg>=3;}],['Benim sancağımda dövüş.','katil',0,function(v){return ikna(K(v))>=esik(K(v));}],['Benim sancağımda dövüş.','hayir',0,function(v){return ikna(K(v))<esik(K(v));}],['Beyine haber yollayacağım.','haber'],['Şimdilik bu kadar.','git']]],
  su:['Uzattığın suyu aldı, yarısını yanındaki askere verdi, sonra içti.','Askerlerimin yarasına baktırmışsın. Gördüm. Beyim olsa bakar mıydı bilmem.',0,{is:function(v){var k=K(v);k.gon+=10;k.sg=S.gun;}}],
  hayir:['Başını salladı, ama gözünü yere indirmedi.','{ne}',0],
  katil:['Uzun sustu. Sonra ayağa kalktı, zincir ayağında gerildi.','Bir ay bekledim, beyimden tek kelime gelmedi. Senden her gün su geldi. Kılıcımı geri ver, kimin için çektiğimi bu sefer bileyim.',0,{nam:8,k:{hitabet:10},is:function(v){var k=K(v),y=S.yoldas.length<3+(window.__bcV?window.__bcV('Yoldaşlık'):0);kmSil(k);if(y)S.yoldas.push({ad:k.ad,uzm:'dovus',ucret:2,lvl:5,xp:0});else askerEkle('sekban',12);il(k.c,-6);haber('🤝 '+k.ad+' artık senin sancağında'+(y?', yoldaşların arasında.':'; yanında on iki adamı da geldi.'));}}],
  haber:['Omuz silkti ama kulağını dört açtı.','Ne isteyeceksin benden? Söyle de kaç para ettiğimi ben de öğreneyim.',[['{fi} akçe fidye.','para'],['Hiçbir şey. Beyine selamımı götür.','selam'],['İki devlet arasında ateşkes.','baris',0,function(v){return savasMi(K(v));}],['Vazgeçtim.','git']]],
  para:['Ulak beş günde döndü. Kese ağırdı, mektup kısaydı.','Demek bu kadarım. Az da değil. Yolumuz bir daha kesişirse bu sefer ben seni bağlarım, darılma.',0,{is:function(v){var k=K(v),f=fidye(k);S.para+=f;kmSil(k);il(k.c,2);gunlukYaz('🪙 '+k.ad+' için '+fm(f)+' akçe fidye geldi.');}}],
  selam:['İnanmadı. Atı getirilince bile inanmadı.','Bunu anlatacağım. Beyime de, askerime de. İkisi de inanmayacak, ama ikisi de unutmayacak.',0,{nam:12,is:function(v){var k=K(v);kmSil(k);il(k.c,18);S.halkSev=cl((S.halkSev==null?50:S.halkSev)+2,0,100);gunlukYaz('🕊 '+k.ad+' karşılıksız bırakıldı; '+cAd(k.c)+' beyi bunu unutmaz.');}}],
  baris:['Doğruldu. Artık bir esir değil, bir elçi gibi duruyordu.','Bunu götürürüm. Kabul ederler, çünkü ben oradayken kim kazandı biliyorlar.',0,{k:{siyaset:12},is:function(v){var k=K(v),X=diplo(k.kul);X.d='ateskes';X.ateskeBit=S.gun+90;kmSil(k);haber('🕊 '+KUL_AD[k.kul]+' ile doksan günlük ateşkes; '+k.ad+' haberi kendi götürdü.');}}],
  git:['Başıyla selam verdi.','Buradayım. Nereye gideceğim ki.',0]}}}});
 /* yüzü kendi diyarındandır ve değişmez */
 var E=N.ZN.esirk.d.gor.E,f=E.kur;E.kur=function(){var r=f.apply(this,arguments),k=K(N.D().esirk.v);if(k.id&&r.p){r.p.kul=k.kul;r.p.seed='es88'+k.id;}return r;};})();
function konus(id){var k=kmBul(id),N=window.__zn67;if(!k||!N)return;var z=N.basla('esirk');z.v={c:S.sehir,ch:S.sehir,id:id,ad:k.ad,kd:KUL_AD[k.kul],fi:fm(fidye(k))};var e=ikna(k),g=S.gun-k.g;
  z.v.an=g<=1?'Kılıcını kendi eliyle bırakmış, kınını hâlâ belinde taşıyor.':'Sen girince ayağa kalktı. Alışkanlık, saygı değil. Belki biraz saygı.';z.v.so=k.gon>=20?'Yine sen. Zindancı bile bu kadar sık gelmiyor.':g<=1?'Güzel dövüştün. Bunu söylemek zorunda değildim.':'Beyimden haber var mı? ... Anladım.';
  z.v.ne=e>=esik(k)-15?'Biraz daha zaman ver. Hayır demiyorum, dikkat et, hayır demiyorum.':bec('hitabet')<40?'Sözün güzel ama kısa kalıyor. Beni ikna edecek adam önce konuşmayı bilmeli.':'Beyimin ekmeğini yedim ben. Bir bardak suyla unutulmaz o ekmek.';
  kapa();N.cagir(N.ZN.esirk.d.gor.E,false,{dogrudan:1});kaydet();render();}
/* ---------------- işler ---------------- */
var fiyat1=function(){return 75+((CITY_EK[S.sehir]||{}).b||1)*15;}/* 29 Aralık savaş ekonomisi: 8+2b iken esir 12 akçeye gidiyordu */,mulkYer=function(e){return e.lvl*20;},burada=function(){return !S.aktif&&S.mod!==undefined&&!!CITIES[S.sehir]&&!S.kusatma;};
var tarlalar=function(){return (S.emlak||[]).filter(function(e){return e.sehir===S.sehir&&(e.tur==='ciftlik'||e.tur==='maden'||e.tur==='hara');});};
function sat88(){var n=D().n,p=n*fiyat1();if(!n)return null;eksil(n);S.para+=p;S.halkSev=cl((S.halkSev==null?50:S.halkSev)-(n>=20?1:0),0,100);return '⛓ Handaki simsar '+n+' esiri '+fm(p)+' akçeye aldı.';}
var bagisI=function(){return cl(Math.round(D().n/3),1,10);},bagisB=function(){var g=D().bg[S.sehir];return g==null?0:Math.max(0,10-(S.gun-g));};
function bagisla(){var n=D().n,c=S.sehir,i=bagisI();if(!n||bagisB()||benim(c))return null;eksil(n);D().bg[c]=S.gun;il(c,i);return '🏛 '+n+' esir '+cAd(c)+' zindanına indi. '+CITY_EK[c].lord+' adını sordu: ilişki +'+i+'.';}
function calistir(id){var e=(S.emlak||[]).filter(function(x){return x.id===id;})[0],d=D();if(!e||!d.n)return null;var y=Math.min(d.n,mulkYer(e)-(d.is[id]||0));if(y<=0)return 'Bu mülkte yer kalmadı.';eksil(y);d.is[id]=(d.is[id]||0)+y;return '🌾 '+y+' esir '+EMLAK_TUR[e.tur].ad.toLocaleLowerCase('tr')+' işine verildi. Haftada yaklaşık '+fm(d.is[id]*6)+' akçe getirirler.';}
function kestir(){var n=D().n;if(!n)return null;eksil(n);S.stok.kereste=(S.stok.kereste||0)+n;return '🪵 '+n+' esir bir gün odun kesti, '+n+' kereste yükledin. Akşam dağılmalarına ses çıkarmadın.';}
function birak(){var n=D().n;if(!n)return null;eksil(n);S.halkSev=cl((S.halkSev==null?50:S.halkSev)+Math.min(4,1+Math.floor(n/8)),0,100);itibarEkle(Math.min(12,2+Math.floor(n/4)));return '🕊 '+n+' esiri yola bıraktın. Haberin senden önce köylere vardı.';}
function zindan(id){var k=kmBul(id);if(!k||!benim(S.sehir))return null;k.zin=S.sehir;return '⛓ '+k.ad+' '+cAd(S.sehir)+' zindanında. Buradan kaçamaz.';}
function gun(){var d=D();if(d.n){d.kk+=d.n*oran();var k=Math.min(d.n,Math.floor(d.kk));if(k>0){d.kk-=k;d.n-=k;d.kac=(d.kac||0)+k;if(!d.n){d.g=null;d.kk=0;}}}
  if(S.gun%7===0){if(d.kac){haber('⛓ Bu hafta '+d.kac+' esir kaçtı'+(d.n?', yanında '+d.n+' kişi kaldı.':', yanında esir kalmadı.'));d.kac=0;}
    var g=0;Object.keys(d.is).forEach(function(id){if(!(S.emlak||[]).some(function(e){return e.id===id;})){delete d.is[id];return;}g+=d.is[id]*6;d.is[id]-=Math.max(1,Math.round(d.is[id]*.05));if(d.is[id]<=0)delete d.is[id];});if(g){S.para+=g;S.raporlar.unshift({gun:S.gun,m:'🌾 Mülklerinde çalışan esirler '+fm(g)+' akçe kazandırdı.'});S.raporlar=S.raporlar.slice(0,14);}}
  d.km.slice().forEach(function(k){if(k.zin&&!benim(k.zin)){kmSil(k);haber('⛓ '+cAd(k.zin)+' elinden çıkınca '+k.ad+' da serbest kaldı.');}else if(kmSure(k)===0){kmSil(k);haber('⛓ '+k.ad+' bir gece ipini kesip kaçtı.');}});}
{var _gi=gunIsle;gunIsle=function(){var r=_gi.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.es88)gun();}catch(e){if(window.console)console.error('es88',e);}return r;};}
var varMi=function(){var d=S&&S.es88;return !!(d&&(d.n||(d.km||[]).length||Object.keys(d.is||{}).length));};
window.__es88={dugme:dugme,D:D,sinir:sinir,yarin:yarin,al:al,oran:oran,var:varMi,ac:ac,konus:konus,ikna:ikna,esik:esik,fidye:fidye,gun:gun};
/* ---------------- pencere (Ordu › Esirler, Han › Esirler) ---------------- */
var msj='';
function ciz(){var o=document.getElementById('es88');if(!o)return;var d=D(),b=function(v,i,a,s,x){return '<button type="button" data-es88="'+v+'"'+(x?' disabled':'')+'><i>'+i+'</i><span><b>'+a+'</b><small>'+s+'</small></span></button>';},y=burada(),c=S.sehir,n=d.n;
  var h='<div class="k"><header><b>⛓ Esirler '+n+' / '+sinir()+'</b><button type="button" data-es88="kapat" aria-label="Kapat">✕</button></header>';if(msj)h+='<p class="m">'+es(msj)+'</p>';
  if(n){h+='<p>'+(gunu()?gunu()+' gündür yanındalar. ':'Bugün yakalandılar. ')+(yarin()?'Yarın <b>'+yarin()+' kişi</b> kaçar.':'Yarın kaçan olmaz.')+'</p><div class="iki">';
    h+=b('sat','🏚','Handa sat',y?fm(n*fiyat1())+' akçe':'bir şehirde',!y);
    if(!(y&&benim(c)))h+=b('bagis','🏛','Zindana bağışla',!y?'bir şehirde':bagisB()?bagisB()+' gün sonra':cAd(c)+' beyi +'+bagisI(),!y||!!bagisB());
    h+=b('kes','🪵','Odun kestir',n+' kereste')+b('birak','🕊','Serbest bırak','nam, halkın gönlü');h+='</div>';
    if(y)tarlalar().slice(0,2).forEach(function(e){var bos=mulkYer(e)-(d.is[e.id]||0);h+=b('is:'+e.id,EMLAK_TUR[e.tur].i,EMLAK_TUR[e.tur].ad+' işine ver',bos>0?bos+' kişilik yer · kişi başı haftada 6 akçe':'yer dolu',bos<=0);});}
  else if(!msj)h+='<p>Yanında esir yok. Savaştan sonra “Yanına al” dersen buraya gelirler.</p>';
  var it=Object.keys(d.is).reduce(function(a,k){return a+d.is[k];},0);if(it)h+='<p class="s">🌾 Mülklerinde '+it+' esir çalışıyor, haftada '+fm(it*6)+' akçe.</p>';
  d.km.forEach(function(k){h+='<div class="km"><p><b>'+es(k.ad)+'</b> · '+es(KUL_AD[k.kul])+' komutanı<br><small>'+(k.zin?es(cAd(k.zin))+' zindanında':'yanında, '+kmSure(k)+' gün sonra kaçabilir')+'</small></p><button type="button" data-es88="ko:'+k.id+'"'+(S.aktif||(k.zin&&k.zin!==c)?' disabled':'')+'>Konuş</button>'+(y&&benim(c)&&!k.zin?'<button type="button" data-es88="zi:'+k.id+'">Zindana</button>':'')+'</div>';});
  o.innerHTML=h+'</div>';}
function ac(){if(!DOM)return;msj='';var o=document.getElementById('es88');if(!o){o=document.createElement('div');o.id='es88';o.className='pn88';document.body.appendChild(o);}ciz();}
function kapa(){var o=document.getElementById('es88');if(o)o.remove();}
if(!DOM)return;
{var _oh=orduHTML;orduHTML=function(){var h=_oh.apply(this,arguments);try{if(varMi()){var d=D();h=h.replace('</h3>','</h3><button class="chip es88b" data-es88="ac">⛓ Esirler · '+d.n+' / '+sinir()+(d.km.length?' · '+d.km.length+' komutan':'')+'</button>');}}catch(e){}return h;};}
window.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-es88]');if(!b){if(ev.target.id==='es88'){ev.stopImmediatePropagation();kapa();}return;}ev.preventDefault();ev.stopImmediatePropagation();if(b.disabled||!S)return;var v=b.dataset.es88,r=null;
  if(v==='ac')return ac();if(v==='kapat')return kapa();if(v.indexOf('ko:')===0)return konus(v.slice(3));
  r=v==='sat'?sat88():v==='bagis'?bagisla():v==='kes'?kestir():v==='birak'?birak():v.indexOf('is:')===0?calistir(v.slice(3)):v.indexOf('zi:')===0?zindan(v.slice(3)):null;if(r){msj=r;gunlukYaz(r);}kaydet();render();ciz();},true);
{var _r=render;render=function(){var x=_r.apply(this,arguments);try{if(document.getElementById('es88')&&(!S||S.ekran!=='oyun'||S.savas||S.enc||S.duello||S.konusma||S.olay161))kapa();}catch(e){}return x;};}
var st=document.createElement('style');st.textContent='.pn88{position:fixed;inset:0;z-index:8200;display:flex;align-items:flex-end;justify-content:center;background:rgba(4,12,24,.72);padding:12px 12px calc(16px + env(safe-area-inset-bottom,0px))}.pn88 .k{width:100%;max-width:440px;background:var(--card,#12305f);border:2px solid var(--accent,#e6bd62);border-radius:18px;padding:14px;color:var(--fg,#f4efe2);display:grid;gap:9px;box-shadow:0 14px 40px #000a}.pn88 header{display:flex;justify-content:space-between;align-items:center}.pn88 header b{font-size:21px;color:var(--accent,#e6bd62)}.pn88 header button{width:44px;height:44px;min-height:0;font-size:18px;background:none;border:0;color:inherit}.pn88 p{margin:0;font-size:15.5px;line-height:1.4}.pn88 .m{padding:10px 12px;border-radius:12px;background:#0005}.pn88 .iki{display:grid;grid-template-columns:1fr 1fr;gap:8px}.pn88 button:not(header button){display:flex;align-items:center;gap:10px;min-height:60px;margin:0;padding:8px 12px;text-align:left;font:inherit;color:inherit;border-radius:14px;border:1px solid var(--accent,#e6bd62);background:#0003}.pn88 button:disabled{opacity:.55}.pn88 i{font-style:normal;font-size:23px}.pn88 span b{display:block;font-size:16px}.pn88 span small{display:block;font-size:13.5px;opacity:.88;margin-top:2px}.pn88 .km{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:14px;background:#0004}.pn88 .km p{flex:1}.pn88 .km small{font-size:13.5px;opacity:.85}.pn88 .km button{min-height:46px!important;font-size:15px;font-weight:700}#app .win .es88b{width:auto!important;margin:8px 10px!important;min-height:46px;font-size:16px!important}';document.head.appendChild(st);
})();
