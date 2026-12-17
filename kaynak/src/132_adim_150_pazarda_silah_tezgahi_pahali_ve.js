/* ================= ADIM 150: PAZARDA SİLAH TEZGÂHI, PAHALI VE ÇEŞİTLİ ZIRHLAR, YER TANITIMLARI ================= */
(function(){
/* ---------- zırhlar: pahalı ve çeşitli ---------- */
const ZF={deribas:120,migfer:600,tolga:1600,kece:350,zincir:2000,pullu:5500,cicak:3200,korazin:3600,krug:14000,derikol:100,demirkol:450,dizcek:400,
 kulahhud:1800,cahar:5200,bazuband:1100,safdiz:1000,armet:4000,jandarm:11000,levhadiz:1800,karacena:6500,sisak:2200,bekhter:3800,morion:1500,celata:1700,brigandin:2800};
const YENI={
 kecekulah:{ad:'Keçe külah',slot:'bas',z:2,b:20,kes:2,del:1,ag:1,f:60},
 demirkasket:{ad:'Demir kasket',slot:'bas',z:6,b:80,kes:6,del:5,ag:2,f:380},
 kasnakli:{ad:'Kasnaklı miğfer',slot:'bas',z:10,b:160,kes:10,del:9,ag:3,f:1100},
 celikmig:{ad:'Çelik miğfer',slot:'bas',z:13,b:220,kes:14,del:12,ag:3,f:2400,buyuk:1},
 gambeson:{ad:'Pamuklu gambeson',slot:'govde',z:4,b:50,kes:4,del:5,ag:2,f:200},
 derizirh:{ad:'Pişmiş deri zırh',slot:'govde',z:9,b:120,kes:8,del:7,ag:3,f:700},
 halkazirh:{ad:'Halka zırh',slot:'govde',z:13,b:260,kes:14,del:7,ag:5,f:1500},
 levhagogus:{ad:'Levha göğüslük',slot:'govde',z:22,b:520,kes:24,del:21,ag:7,f:6500,buyuk:1},
 ustazirh:{ad:'Usta işi tam zırh',slot:'govde',z:36,b:2000,kes:38,del:34,ag:11,f:22000,buyuk:1},
 derimanset:{ad:'Deri manşet',slot:'kol',z:3,b:40,kes:3,del:2,ag:1,f:160},
 zinckol:{ad:'Zincir kolluk',slot:'kol',z:6,b:100,kes:6,del:4,ag:2,f:550},
 levhakol:{ad:'Levha kolçak',slot:'kol',z:10,b:200,kes:11,del:9,ag:3,f:2200,buyuk:1},
 derizeyl:{ad:'Deri tozluk',slot:'bacak',z:2,b:35,kes:2,del:2,ag:1,f:110},
 zincbac:{ad:'Zincir bacaklık',slot:'bacak',z:6,b:110,kes:6,del:5,ag:3,f:700},
 celikbac:{ad:'Çelik bacaklık',slot:'bacak',z:9,b:240,kes:10,del:9,ag:4,f:2000,buyuk:1}};
Object.keys(YENI).forEach(k=>{if(!ZIRHLAR[k])ZIRHLAR[k]=YENI[k];});
Object.keys(ZIRHLAR).forEach(k=>{if(ZIRHLAR[k].f==null)ZIRHLAR[k].f=ZF[k]!=null?ZF[k]:ZIRHLAR[k].b*5;});
zirhFiyat=function(c,k){const Z=ZIRHLAR[k];return Math.round(Z.f*Math.sqrt(fiyat(c,'demir')/18)*(SEHIR_KULTUR(c)==='saf'?0.8:1));};
const ZSAT=0.25;
const zSat=(c,k)=>Math.round(zirhFiyat(c,k)*ZSAT);
const _es=envSat;envSat=function(id){if(typeof id==='string'&&/^z\d+$/.test(id)){if(!sehirdeMi())return null;const c=S.sehir,i=+id.slice(1),k=S.canta[i];if(!k||!ZIRHLAR[k])return null;
  const f=zSat(c,k);S.canta.splice(i,1);S.para+=f;UI.envSec=null;return `${ZIRHLAR[k].ad} ikinci el olarak ${f} akçeye gitti.`;}return _es.apply(this,arguments);};
const _pg=pazarGiysiHTML;pazarGiysiHTML=function(){let h=_pg.apply(this,arguments);const c=S.sehir;
 (S.canta||[]).forEach(k=>{if(!ZIRHLAR[k])return;const eski=`${ZIRHLAR[k].ad} → ${Math.round(zirhFiyat(c,k)/2)} akçe`,yeni=`${ZIRHLAR[k].ad} → ${zSat(c,k)} akçe`;h=h.replace(eski,yeni);});
 return h.replace('yarı fiyatına satılır','ikinci el, çeyrek fiyatına satılır');};
/* ---------- pazar: hazır silah tezgâhı ---------- */
const TZ_KATSAYI=2.1;
function rngTz(seed){let s=(typeof hsh==='function'?hsh(seed):0)>>>0||1;return()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296;};}
function tezgah(c){const d=Math.floor(S.gun/10),b=CITY_EK[c].b,r=rngTz(c+'tz'+d);const tur=Object.keys(SILAHLAR).filter(t=>{if(t==='sopa'||!(SILAHLAR[t].b>=60))return false;const z=SILAHLAR[t].zor||0;return z<=0||(z<=100&&b>=2)||(z<=160&&b>=3)||(z>160&&b>=3&&r()<.7);});
 const n=4+Math.floor(r()*3)+(b>=3?1:0),L=[];
 for(let i=0;i<n;i++){const t=tur[Math.floor(r()*tur.length)];const lo=b>=3?44:b>=2?34:24,hi=b>=3?88:b>=2?72:52;const q=Math.round(lo+Math.pow(r(),1.4)*(hi-lo));L.push({i,t,q,d});}
 return L;}
const satilmis=(c,w)=>!!(S.tezgahSat&&S.tezgahSat[c+'_'+w.d+'_'+w.i]);
function tezFiyat(c,w){return Math.max(30,Math.round(Math.sqrt(fiyat(c,'kilic')/90)*silahDeger(w)*TZ_KATSAYI*(1+marj())));}
function tezgahHTML(){const c=S.sehir,mes=!!S.aktif,L=tezgah(c).filter(w=>!satilmis(c,w)),sec=UI.tezSec;
 const sat=L.map(w=>{const f=tezFiyat(c,w),T=SILAHLAR[w.t],on=sec===w.d+'_'+w.i,st=silahStat(w),su=S.donanim.silah,gu=silahGucu(w),sg=su?silahGucu(su):0;
  const row=`<button class="mal ${on?'on':''}" data-a="krl" data-t="z150" data-k="sec" data-n="${w.d}_${w.i}"><span class="mik">${silahIkon(w.t)}</span><span class="mad"><b>${T.ad}</b><small><span class="tag">kalite ${w.q}</span>${su?`<span class="tag" style="color:${gu>=sg?'var(--green)':'var(--red)'}">güç ${gu} ${gu>=sg?'▲':'▼'}${Math.abs(gu-sg)}</span>`:`<span class="tag">güç ${gu}</span>`}</small></span><span class="mfi"><span><b>${f}</b> akçe</span><small>hazır</small></span></button>`;
  const det=on?`<div class="detay">${st.map((v,j)=>statSatir(STATAD[j],v,100)).join('')}<p class="note">${su?`Şu an kuşandığın: ${silahAd(su)} (güç ${sg}).`:'Elin boş.'} Tezgâhtan alınan silah demircide dövdüğünden pahalıdır; ama zanaat ve malzeme istemez. Aldığın silah çantana girer, Envanter'den kuşanırsın.</p><button class="go" data-a="krl" data-t="z150" data-k="al" data-n="${w.d}_${w.i}" ${S.para>=f&&!mes?'':'disabled'}>🛒 Satın al · ${f} akçe</button></div>`:'';
  return row+det;}).join('');
 return `<div class="sec"><h4>🗡 Silah tezgâhı</h4><p class="note">Hazır silahlar, her on günde değişir. Büyük şehirlerde daha iyisi çıkar. Demirciden daha pahalı; ama dövmeyi bilmen gerekmez.</p><div class="mlist">${sat||'<p class="note">Bu hafta tezgâhta silah kalmadı; on gün sonra yenisi gelir.</p>'}</div></div>`;}
const _ph=pazarHTML;pazarHTML=function(){const h=_ph.apply(this,arguments);let t='';try{t=tezgahHTML();}catch(e){if(window.console)console.error('tezgah',e);}
 const i=h.indexOf('<div class="sec"><h4>⚔ Silahların');return i>=0?h.slice(0,i)+t+h.slice(i):h+t;};
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='z150'){const d=b.dataset;
  if(d.k==='sec'){UI.tezSec=UI.tezSec===d.n?null:d.n;render();return true;}
  if(d.k==='al'){const c=S.sehir,[dd,ii]=String(d.n).split('_').map(Number);const w=tezgah(c).find(x=>x.d===dd&&x.i===ii);
   if(!w||satilmis(c,w)||S.aktif){render();return true;}const f=tezFiyat(c,w);if(S.para<f){toast('Paran yetmiyor.');return true;}
   S.para-=f;S.tezgahSat=S.tezgahSat||{};S.tezgahSat[c+'_'+w.d+'_'+w.i]=1;const sw={t:w.t,q:w.q};S.kiliclar.push(sw);UI.tezSec=null;
   try{S.pazar[c].kilic=Math.max(0,S.pazar[c].kilic-0.5);}catch(e){}try{kazan('ticaret',3);}catch(e){}
   S.son={metin:`${silahAd(sw)} aldın (${f} akçe). Çantana girdi; Envanter'den kuşanabilirsin.`,chg:[]};kaydet();render();return true;}
  return true;}
 return _kt.apply(this,arguments);};
/* ---------- yer tanıtımları (yeni oyunda, her yere ilk girişte bir kez) ---------- */
const TANIT={
 pazar:{ad:'Pazar',i:'⚖',m:['Her malın bir <b>alış</b>, bir <b>satış</b> fiyatı var. Aradaki fark (marj) ticaret becerin arttıkça daralır.','▼ ucuz, ▲ pahalı demektir. Ucuz mal al, pahalı olduğu yerde sat.','Çok miktarda alınca toptan indirim, çok satınca prim gelir.','🗡 Aşağıdaki silah tezgâhından demirci olmadan da silah alabilirsin; ama demircide dövmekten pahalıdır.']},
 arena:{ad:'Arena',i:'🏟',m:['<b>Turnuva:</b> giriş ücreti ödersin, üç tur düello yaparsın (çeyrek, yarı, final). Ödül akçe ve nam.','<b>Asker al:</b> ordun için; askerin ücreti ve erzağı günlük gider olur.','<b>Eğitim:</b> dövüş ve taktik dersi alırsın, kendin güçlenirsin.','Üst üste dövüşünce yorulursun; enerji düşünce dövüş zayıflar. Handa dinlen.']},
 han:{ad:'Han',i:'🏚',m:['<b>Bir gece kal:</b> can ve enerji dolar, günler ilerler.','<b>Hancıyla sohbet:</b> söylenti, yol ve intikam izi buradan duyulur.','Yeni şehre gidince hancıya sormayı unutma; şehrin haberini en çok o bilir.']},
 tuccar:{ad:'Tüccar',i:'🧳',m:['<b>Terzi:</b> iyi giyim saygınlık ve ilişki kazandırır.','<b>Sohbet ve haber:</b> başka şehirlerin fiyat dedikodusu; kârlı yolu buradan öğrenirsin.','Tüccarın sekmeleri ilerledikçe açılır: sahaf (kitap), kervanlar.']},
 demirci:{ad:'Demirci',i:'⚒',m:['<b>Silah dövme:</b> türü ve malzemeyi seç, eksikleri pazardan al. Zanaatin arttıkça kalite artar.','<b>Zırhçı:</b> zırhlar pahalıdır ve fiyatı şehirdeki demire göre değişir. Büyük şehirde en iyisi çıkar.','Dövmek istemezsen pazardaki silah tezgâhına bak.']},
 arka:{ad:'Arka sokaklar',i:'🕳',m:['<b>Yasak dövüşler:</b> saygı kazandırır, ama <b>aranma</b> (ısı) artar.','<b>Kaçak mal:</b> yasak mallar ucuz alınır, başka şehirde pahalı satılır. Yakalanırsan mal elden gider.','Saygın arttıkça yeni dövüşler ve çeteler açılır. Yorulmadan dövüş.']},
 mekan:{ad:'Mekân',i:'🕌',m:['<b>Hamam:</b> canını yeniler, dedikoduyu burada duyarsın.','İbadethane ve eğlence yerleri ordunun moralini yükseltir.','Kalabalıkta kişilerle tanışır, ilişki kurarsın.']},
 atolye:{ad:'Atölye',i:'🏗',m:['Bir atölye kurarsın; her hafta kendiliğinden mal üretip satar.','Kâr sabit değil: kimi hafta az, kimi hafta çok kazandırır.','Yakında hammadde köyü olan şehirde atölye daha kârlıdır. Sen yoldayken de çalışır.']},
 lord:{ad:'Lordun salonu',i:'🏛',m:['<b>Hediye ve sofra:</b> lorda ve ailesine yakınlaşırsın. İlişki arttıkça kapılar açılır.','<b>Hizmet:</b> paralı askerlik, tımar ve vasallık. Haftalık gelir ve daha büyük ordu sınırı verir.','Lordun ailesiyle evlilik de buradan yol bulur.']},
 banka:{ad:'Banka · Sarraf',i:'🏦',m:['Para yatırırsan vade sonunda faiz kazanırsın.','Gerekirse borç alırsın; borcu ödemeyen sarraf takibine girer.']},
 mulk:{ad:'Mülk',i:'🏡',m:['Çiftlik, maden ocağı, han ve liman payı alırsın; haftalık gelir getirir.','Büyük yatırımlar pahalıdır ve yaklaşık on haftada geri öder. Kâr sabit değil, dalgalanır.']},
 kervan:{ad:'Kervanlar',i:'🐪',m:['Bir kervanbaşı tutar, iki şehir arasında senin yerine ticaret yaptırırsın.','Muhafız koyarsan yağma riski azalır. Kâr bazı gün düşük, bazı gün yüksek gelir.']},
 sahaf:{ad:'Sahaf',i:'📚',m:['Eski kitaplar bulunur; her kitap bir beceri ya da savaş düzeni öğretir.','Okuduğun kitap kalıcı fayda sağlar. Kitaplar nadirdir, bulunca al.']},
 harita:{ad:'Dünya haritası',i:'🗺',m:['Bir şehre dokun, yol süresi ve gideri görünür.','Uzun yolda <b>erzak</b> gerekir; bitince ordu dağılır, can düşer.','Yolda haydut ve konak olabilir. Özel yerlere (köy, kamp) uğrayabilirsin.','Güçlenince şehirleri kuşatıp fethedebilirsin.']}};
function tanitAnahtar(){if(!S||S.ekran!=='oyun')return null;
 if(S.mod==='dunya')return 'harita';
 if(S.mod!=='sehir')return null;const p=S.panel||'';
 if(p){if(p==='tuccar'){const t=UI.tucSek;if(t==='kervan'||t==='sahaf')return t;return 'tuccar';}if(p.startsWith('m_'))return 'mekan';return TANIT[p]?p:null;}
 if(UI.sehirSek==='mulk')return 'mulk';return null;}
function tanitKontrol(){if(!S||!S.zincir||typeof sakinMi!=='function'||!sakinMi())return;const k=tanitAnahtar();if(!k||!TANIT[k])return;S.tanit=S.tanit||{};if(S.tanit[k]!=null)return;
 S.tanit[k]=S.gun;const T=TANIT[k];S.hikayeKart={zk:1,tanit:1,baslik:'Tanıtım · '+T.ad,ikon:T.i,maddeler:T.m,kisi:null,hedef:'',dugme:'Anladım'};try{kaydet();}catch(e){}}
const _hk=hikayeKartHTML;hikayeKartHTML=function(){const K=S.hikayeKart;if(!K||!K.tanit)return _hk.apply(this,arguments);
 return `<div class="win"><h3>❖ ${K.baslik}</h3><div class="tx" style="padding:10px 14px"><div style="font-size:42px;text-align:center;margin:4px 0 8px">${K.ikon||'📖'}</div><ul style="margin:0;padding-left:18px;line-height:1.5">${(K.maddeler||[]).map(m=>`<li style="margin:7px 0">${m}</li>`).join('')}</ul></div><div class="chips"><button class="go" data-a="hikayeKapat">${K.dugme||'Anladım'}</button></div></div>`;};
const _r=render;render=function(){try{if(window.__z149)window.__z149.zKontrol();tanitKontrol();}catch(e){if(window.console)console.error('p150',e);}return _r.apply(this,arguments);};
/* ---------- karaborsa turnuvası: kendine bahis ---------- */
const KB=[50,150,400];const KB_ORAN_F=()=>(Z().kb||2);const YY=()=>S.yeralti=S.yeralti||{};
const _pi2=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 try{const i=h.indexOf('<div class="chips"><button class="chip" data-a="trn113"');if(i<0)return h;const s=UI.kbahis||0,mes=!!S.aktif;
  const row=`<div class="chips kbahis">${[0].concat(KB).map(n=>`<button class="chip ${s===n?'on':''}" data-a="krl" data-t="z150" data-k="kb" data-n="${n}" ${n&&S.para<n?'disabled':''}>${n?`🎲 ${n} akçe`:'Bahis yok'}<small>${n?`şampiyon olursan ×${KB_ORAN_F()} · elenirsen gider`:'yalnız dövüş'}</small></button>`).join('')}</div><p class="note">Kendine bahis: giriş ücretinin üstüne, turnuvaya girerken yatırılır. Kaçak bahisçi yalnız şampiyonluğa öder.${s?` Seçili: <b>${s}</b> akçe.`:''}</p>`;
  h=h.slice(0,i)+row+h.slice(i);}catch(e){}return h;}});
const _kt2=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='z150'&&b.dataset.k==='kb'){const n=+b.dataset.n;UI.kbahis=(UI.kbahis===n||!n)?0:n;render();return true;}
 if(a==='trn113'){const y=YY(),once=!!y.trn113;let st=UI.kbahis||0;if(st&&!once&&S.gun-(y.kbSon==null?-99:y.kbSon)<4){st=0;toast('Kaçak bahisçi seni daha yeni gördü; 4 gün bekle.');}if(st&&!once)y.kbSon=S.gun;const r=_kt2.apply(this,arguments);
  try{if(!once&&YY().trn113&&st){if(S.para>=st){S.para-=st;YY().trn113.bahis=st;S.son=S.son||{metin:'',chg:[]};S.son.metin=(S.son.metin||'')+` 🎲 Kaçak bahisçiye kendine ${st} akçe yatırdın (şampiyon olursan ${st*KB_ORAN_F()}).`;}else toast('Bahis için paran yetmedi; bahissiz girdin.');kaydet();render();}}catch(e){}
  return r;}
 return _kt2.apply(this,arguments);};
const _dk2=duelloKapat;duelloKapat=function(){const d=S.duello;let isKb=false,st=0;
 try{if(d&&d.trn&&d.tip==='sokak'&&d.bitti){const y=YY();if(y.trn113&&y.trn113.bahis){isKb=true;st=y.trn113.bahis;}}}catch(e){}
 const r=_dk2.apply(this,arguments);
 try{if(isKb){const fin=d.zafer&&d.rd>=2;
  if(fin){const p=st*KB_ORAN_F();S.para+=p;S.son=S.son||{metin:'',chg:[]};S.son.metin+=` 🎲 Bahisçi ${p} akçe saydı.`;kaydet();render();}
  else if(!d.zafer){S.son=S.son||{metin:'',chg:[]};S.son.metin+=` 🎲 Yatırdığın ${st} akçe bahisçiye kaldı.`;kaydet();render();}}}catch(e){}
 return r;};
window.__p150={tezgah,tezFiyat,TANIT,tanitAnahtar};
})();
