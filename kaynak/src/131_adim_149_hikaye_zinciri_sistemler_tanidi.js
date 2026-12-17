/* ================= ADIM 149: HİKÂYE ZİNCİRİ — sistemler tanıdık yüzlerle açılır (yalnız yeni oyunlarda) ================= */
(function(){
const MAP={tuccar:'tuccar',demirci:'demirci',mekan:'hamam',saray:'saray',sarraf:'saray',emlak:'saray',atolye:'lonca',kervan:'lonca',fetih:'harita'};
const TILE={pazar:'pazar',arena:'arena',tuccar:'tuccar',demirci:'demirci',atolye:'lonca',lord:'saray',banka:'saray',arka:'arka'};
const ZY=()=>(typeof S!=='undefined'&&S&&S.zincir)?S.zincir:null;
const zAc=g=>{const Z=ZY();return !Z||Z.ac[g]!=null||(typeof CFG!=='undefined'&&CFG.hepsiAcik);};
const hanci=()=>{const h=(typeof HANLAR!=='undefined'&&HANLAR[ZY().c])||['Han','Hancı'];return h[1];};
const pn=()=>(S.panel||'');
const dinlenYeri=()=>{const L=mekanlar(S.sehir);return L.find(m=>m.tur!=='ibadet')||L[0];};
const trnBitti=()=>!!(S.turnuva&&S.turnuva.bitti)||(S.kupalar||[]).length>0;
const trnKatildi=()=>Object.keys(S.turnuvaKatil||{}).length>0||!!(S.turnuva&&S.turnuva.c);
const ZINCIR=[
 {id:'han0',loc:()=>pn()==='han',cond:()=>true,ac:[],
  kisi:()=>({ad:hanci(),rol:'Hancı',tip:'tuccar',yas:48}),
  baslik:'Handa · İlk iş',
  satir:()=>['Hoş geldin evlat. Yüzün yorgun, ceketin ince; ama omuzların dik.','Bu şehirde cebinde akçe olmadan kimse kimseyi dinlemez. Bak şuraya: İş verenler. Hancı kimin ne istediğini bilir.','Bir iş seç, ayrıntısına bak, uygunsa kabul et. İlk akçeni kazan; gerisi arkadan gelir.'],
  hedef:'İş verenlerden birini seç ve kabul et.',ip:'📜 Han › İş verenler.'},
 {id:'pazar',loc:()=>pn()==='han'||pn()==='',cond:()=>(S.gorevler||[]).length>0||S.gun>=2,ac:['pazar'],
  kisi:()=>({ad:hanci(),rol:'Hancı',tip:'tuccar',yas:48}),
  baslik:'Hancıdan haber · Pazarın yolu',
  satir:()=>['İş aldın, güzel. Ama iş bitene kadar karnını doyuracak bir şeyler lazım.','Meydandaki pazara uğra. Elindeki bir şeyi sat, ihtiyacın olanı al; fiyatlar her gün değişir, gözünü açık tut.','Pazar, bu şehrin kalbidir; kim neyi pahalıya alıyor oradan anlarsın.'],
  hedef:'Pazara git ve bir mal sat ya da al.',ip:'⚖ Pazar (şehir ekranı).'},
 {id:'arena',loc:()=>pn()==='pazar',cond:()=>((S.say||{}).sat||0)>0||S.gun>=(ZY().t.pazar||0)+2,ac:['arena'],
  kisi:()=>({ad:'Pazarcı Kerim',rol:'Pazar esnafı',tip:'tuccar',yas:44}),
  baslik:'Pazar · Davul sesleri',
  satir:()=>['Duyuyor musun davulları? Bu hafta meydanda turnuva var.','Arena’ya uğra, adını yazdır. Kazanırsan nam yaparsın; kaybedersen de kimin kim olduğunu öğrenirsin.','Kalabalığın önünde kılıç sallayan adam, bir şehrin gözüne girer.'],
  hedef:'Arena’ya git, turnuvaya bak.',ip:'🏟 Arena (şehir ekranı).'},
 {id:'tuccar',loc:()=>pn()==='han',cond:()=>trnBitti()||S.gun>=(ZY().t.arena||0)+7,ac:['tuccar'],
  kisi:()=>({ad:'Gemici Yusuf',rol:'Gemici',tip:'tuccar',yas:38}),
  baslik:'Handa · Tuzlu bir tanıdık',
  satir:()=>['Seni meydanda gördüm; kol sallayışın fena değil. Ben Yusuf; gemiyle mal taşırım.','Yanında biraz sermaye varsa, limandaki tüccarlara uğra. Kim neyi nerede pahalıya alıyor, onlardan öğrenirsin.','Tüccar dediğin elinin kiriyle zengin olmaz, kulağıyla olur. Söyle, selamım var.'],
  hedef:'Tüccara uğra.',ip:'🧳 Tüccar (şehir ekranı).'},
 {id:'demirci',loc:()=>pn()==='tuccar',cond:()=>true,ac:['demirci'],
  kisi:()=>({ad:'Tüccar Rıdvan',rol:'Tüccar',tip:'tuccar',yas:55}),
  baslik:'Tüccar · Kuzenin demirhanesi',
  satir:()=>['Yusuf mu gönderdi? Hay aksi... sağ olsun, adam iyidir.','Sopayla dolaştığını görüyorum. Bu şehirde sopa ile fazla yol alınmaz. Kuzenim Davud demirci; iyi çelik döver.','Bir ara demir dövmek istersen yanına uğra. Benim adımı söylersen eline fazla yüklenmez.'],
  hedef:'Demirciye uğra.',ip:'⚒ Demirci (şehir ekranı).'},
 {id:'arka',loc:()=>pn()==='demirci',cond:()=>true,ac:['arka'],
  kisi:()=>({ad:'Demirci Davud',rol:'Demirci',tip:'tuccar',yas:50}),
  baslik:'Demirhane · Kılıç denemek',
  satir:()=>['Rıdvan’ın adamı demek. Gel bakalım; ocak yanıyor, çekiç elde.','Demir dövmek bir şey; o silahı kana batırıp denemek başka. Meydanda turnuvalar sınırlı.','Köşeden arka sokağa dön. Orada paraya kavga eden adamlar var. Tehlikeli, ama el tezgâhtan çıkar. Gözünü açık tut.'],
  hedef:'Arka sokaklara gir ve bir düello yap.',ip:'🕳 Arka sokaklar (şehir ekranı).'},
 {id:'hamam',loc:()=>pn()==='arka',cond:()=>(ZY().duel||0)>=1,ac:['hamam'],
  kisi:()=>({ad:'Çolak Hasan',rol:'Sokak adamı',tip:'tuccar',yas:42}),
  baslik:'Arka sokak · Kan ve toz',
  satir:()=>{const M=dinlenYeri(),T=M.tur;return ['Dövüştün, kirlendin. Üstünde kan, saçında toz.',`Uğraman gereken yer: ${M.ad}. ${T==='hamam'?'Hamam yarayı da, yorgunluğu da yıkar.':T==='zurhane'?'Zurhanede pehlivanlar ter döker; gücünü orada toplarsın.':T==='kimiz'?'Kımız çadırında yorgunluk kalmaz.':'Orada herkes gevşer, yorgunluk gider.'}`,'Hem orada insanlar rahat konuşur. Kim kimin adamı, hangi lord neye bakıyor; bir yudum sohbetle öğrenirsin.'];},
  hedef:'Dinlenme mekânına uğra.',ip:'🏛 Mekânlar (şehir ekranı).'},
 {id:'hoca',loc:()=>pn()==='m_'+dinlenYeri().tur,cond:()=>true,ac:['hoca'],
  kisi:()=>({ad:'Hoca Nureddin',rol:'Bilge sohbeti',tip:'lord',yas:63}),
  baslik:'Mekân · Kitap ve kılıç',
  satir:()=>['Soluklandın; şimdi kitabın sırası. Ben burada ders veririm; kılıçla kafayı beraber taşıyanın yolu açık.','Savaş düzenleri, hekimlik, ticaret, siyaset: hepsi kitapta. Sahaf Tüccar’ın yanında; eski yazmalar bulursan al, oku.','Kitap okuyan ordu, okumayandan bir adım öndedir.'],
  hedef:'Tüccar’da sahafa göz at.',ip:'🧳 Tüccar › 📚 Sahaf.'},
 {id:'lonca',loc:()=>pn()==='tuccar',cond:()=>(S.gun>=(ZY().t.hoca||0)+2)||S.para>=600,ac:['lonca'],
  kisi:()=>({ad:'Lonca Kâhyası Salih',rol:'Tüccar loncası',tip:'tuccar',yas:58}),
  baslik:'Tüccar · Lonca kapısı',
  satir:()=>['Seni epeydir izliyoruz. Çalışkansın, dilin de tutuyor.','Loncaya girdin sayılır. Artık atölye kurabilirsin; kervanbaşı tutup iki şehir arasında senin yerine ticaret yaptırabilirsin.','Ama dikkat: büyük sermaye büyük kayıp demek. Bir gün yüz kazanırsın, bir gün bin; bir gün de hiç.'],
  hedef:'Bir atölye kur ya da kervan çıkar.',ip:'🏗 Atölye ya da 🧳 Tüccar › 🐪 Kervanlar.'},
 {id:'harita',loc:()=>pn()==='han',cond:()=>S.gun>=(ZY().t.lonca||0)+2,ac:['harita'],
  kisi:()=>({ad:'Haberci Mahmud',rol:'Yolcu',tip:'tuccar',yas:34}),
  baslik:'Handa · Şehrin dışı',
  satir:()=>['Bu şehir senin için küçüldü. Kervanlar geliyor, yolcular gidiyor; dünya han kapısından başlıyor.','Başka şehirlerde hancılara sorarsan ailenin katillerinin izini duyarsın. Yol uzun ama yolcusu çok.','Haritayı sana bırakıyorum. Şehir kapısından çıkınca gerisi sende.'],
  hedef:'Şehir kapısından çık ve haritaya bak.',ip:'🗺 Harita (şehir ekranı).'},
 {id:'saray',loc:()=>pn()==='han',cond:()=>nam()>=1&&S.gun>=(ZY().t.harita||0)+3,ac:['saray'],
  kisi:()=>({ad:'Divan Kâtibi Ferhat',rol:'Saray adamı',tip:'lord',yas:45}),
  baslik:'Handa · Saraydan davet',
  satir:()=>['Adın artık meydanlarda anılıyor. Lordun salonunda seni soranlar var.','Sarayda paralı askerlik, tımar ve vasallık yolu açık; borç veren sarraflar, mülk ve vakıf işleri de.','Adım adım yükselirsin. Kapı açık, ama oraya çıplak ayakla girilmez.'],
  hedef:'Saray’a git, lordun hizmetini dinle.',ip:'🏛 Saray (şehir ekranı).'}
];
function kisiKart(s){const Z=ZY();const k=s.kisi();return {zk:1,baslik:s.baslik,satir:s.satir(),kisi:k,hedef:s.hedef||'',dugme:'Tamam'};}
function zKontrol(){const Z=ZY();if(!Z||!S||S.ekran!=='oyun'||S.mod!=='sehir')return;
 if(Z.adim>=ZINCIR.length||typeof sakinMi!=='function'||!sakinMi())return;
 const s=ZINCIR[Z.adim];let ok=false;try{ok=s.loc()&&s.cond();}catch(e){}if(!ok)return;
 if(Z.son===S.gun+'|'+pn())return;Z.son=S.gun+'|'+pn();
 Z.t[s.id]=S.gun;s.ac.forEach(g=>{if(Z.ac[g]==null)Z.ac[g]=S.gun;});Z.adim++;
 S.hikayeKart=kisiKart(s);try{gunlukYaz('🧭 '+s.baslik);}catch(e){}try{kaydet();}catch(e){}}
function zGoc154(){const Z=ZY();if(!Z||Z.mig154)return;Z.mig154=1;if(Z.adim>=1){Z.adim+=2;const g=Z.t.han0!=null?Z.t.han0:S.gun;['pazar','arena'].forEach(k=>{if(Z.ac[k]==null)Z.ac[k]=g;if(Z.t[k]==null)Z.t[k]=g;});}}
function zBasla(){if(!S||S.ekran!=='oyun'||S.zincir||S.gun!==0)return;if(typeof CFG!=='undefined'&&CFG.hepsiAcik)return;
 S.zincir={c:S.sehir,adim:0,ac:{},t:{},duel:0,dn:0};}
/* yeni oyunda ilk şehirde turnuva her zaman var (ilk iki hafta) */
const _tvs=turnuvalar;turnuvalar=function(d){const L=_tvs.apply(this,arguments);const Z=ZY();
 if(Z&&(d==null||d===0)){const f=L.filter(x=>x.c!==Z.c);f.unshift({c:Z.c,bas:0,bit:13,d:0,silah:'kılıç'});return f;}return L;};
const _acik=acik;acik=function(id){const Z=ZY();if(Z&&MAP[id]!=null){if(typeof CFG!=='undefined'&&CFG.hepsiAcik)return true;
 if(Z.ac[MAP[id]]==null)return false;if(id==='tuccar'||id==='demirci'||id==='mekan')return true;return _acik(id);}return _acik(id);};
const _kk=kilitKontrol;kilitKontrol=function(){const r=_kk.apply(this,arguments);if(ZY()&&S.acilisK)S.acilisK=S.acilisK.filter(x=>x==='ordu');return r;};
const _ki=kilitIpucuHTML;kilitIpucuHTML=function(){return ZY()?'':_ki.apply(this,arguments);};
const _ah=aktifHedef;aktifHedef=function(){const Z=ZY();if(Z&&Z.adim<ZINCIR.length){if(Z.adim===0)return {i:'🧭',m:'Handa soluklan, hancıyla konuş',ip:'🏚 Han (şehir ekranı).'};const s=ZINCIR[Z.adim-1];return {i:'🧭',m:s.hedef,ip:s.ip};}return _ah.apply(this,arguments);};
/* şehir ekranı: kilitli döşemeler hiç görünmez */
window.__tileAcik=k=>{try{if(!ZY())return true;if(TILE[k]&&!zAc(TILE[k]))return false;if(/^m_/.test(k)&&!zAc('hamam'))return false;if(k==='mulk'&&!zAc('saray'))return false;if(k==='harita'&&!zAc('harita'))return false;}catch(e){}return true;};
/* tüccar sekmeleri: sahaf hocadan, kervan loncadan sonra */
const _ts=tuccarSekHTML;tuccarSekHTML=function(){let h=_ts.apply(this,arguments);if(!ZY())return h;
 if(!zAc('hoca'))h=h.replace(/<button[^>]*data-k="sahaf"[^>]*>[\s\S]*?<\/button>/,'');
 if(!zAc('lonca'))h=h.replace(/<button[^>]*data-k="kervan"[^>]*>[\s\S]*?<\/button>/,'');return h;};
/* düello sayacı: arka sokak dersi “dövüştün” diyebilsin */
const _db=duelloBaslat;duelloBaslat=function(){const Z=ZY();if(Z)Z.duel=(Z.duel||0)+1;return _db.apply(this,arguments);};
/* kişi kartı */
const _hkh=hikayeKartHTML;hikayeKartHTML=function(){const K=S.hikayeKart;if(!K||!K.zk)return _hkh.apply(this,arguments);
 const k=K.kisi||{};let por='';try{por=k.rol==='Hancı'?portre({tip:'hanci',kul:SEHIR_KULTUR(S.sehir),seed:S.sehir+'hanci',ruh:'notr',konusuyor:true,uid:'zk'}):portre({tip:k.tip||'tuccar',kul:S.civ?S.civ.k:'osm',seed:'z149-'+(k.ad||''),yas:k.yas||45,ruh:'notr',konusuyor:true,uid:'zk'});}catch(e){}
 const sat=(K.satir||[]).map((t,i)=>`<div class="hksatir" style="animation-delay:${(0.2+i*1.1).toFixed(1)}s"><p>${t}</p></div>`).join('');
 return `<div class="win"><h3>❖ ${K.baslik}</h3><div class="hksohbet"><div class="hkpor">${por}<div class="dad">${esc(k.ad||'')}<small>${esc(k.rol||'')}</small></div></div><div class="hkbalonlar">${sat}</div></div>${K.hedef?`<div class="tx"><p class="note">🧭 Sıradaki: ${K.hedef}</p></div>`:''}<div class="chips"><button class="go" data-a="hikayeKapat">${K.dugme||'Tamam'}</button></div></div>`;};
/* Rüyalar (yaşlı adam, Külhan Bey) yalnız handa uyuyunca gelir */
const uyudu=()=>S.uyku149Gun!=null&&S.gun-S.uyku149Gun<=1;
function uykuTakip(){if(!S||S.ekran!=='oyun')return;const dn=(S.say&&S.say.dinlen)||0;if(S.dn149==null)S.dn149=dn;if(dn>S.dn149){S.dn149=dn;S.uyku149Gun=S.gun;}}
if(typeof hikayeKontrol==='function'){const _hk=hikayeKontrol;hikayeKontrol=function(){if(!uyudu())return;return _hk.apply(this,arguments);};}
/* Külhan Bey’in teklifi: handa uyumadıysa geri al, sonra tekrar denenir */
const _gi=gunIsle;gunIsle=function(){try{uykuTakip();}catch(e){}const r=_gi.apply(this,arguments);try{uykuTakip();if(S&&S.hikayeKart&&S.hikayeKart.varis==='teklif'&&!uyudu()){S.hikayeKart=null;S.varis=undefined;}}catch(e){}return r;};
const _r=render;render=function(){try{uykuTakip();zBasla();zGoc154();zKontrol();}catch(e){if(window.console)console.error('z149',e);}return _r.apply(this,arguments);};
window.__z149={ZINCIR,zAc,zBasla,zKontrol};
})();
