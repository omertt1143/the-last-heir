/* ================= HANE: eşi orduya alma, çocuğu sancağa/göreve gönderme, ev içi olaylar ve entrika =================
   Kurallar:
   · Orduya alınan eş yoldaş yeri tutar (S.yoldas, y.es = kişi id). Ordudayken görev yapmaz, çocuk olmaz.
   · Çocuk 16 yaşında gönderilebilir. Sancak = kendi şehrinin valiliği (S.mulk[c].vali, y.cocuk). Görev = c.gor {t,bit,c}.
   · Zar yok: her seçeneğin sonucu beceriye, eğitime ya da bağlılığa bakar; gereken sayı seçenekte yazar.
   · Olaylar oyun_15'in portreli sahnesini kullanır (window.__ol161). Sıra: S.hane {son,gec,kuy,bek}.
   · Bir olay oyuncuyu başka yere götürmez; yalnız şehirde, açık pencere yokken çıkar. */
(function(){
if(typeof window==='undefined'||window.__h53||!window.__a52||!window.__ol161)return;
const A5=window.__a52,O=window.__ol161;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)],yil=d=>Math.floor((S.gun-d)/365);
const kisi=id=>(S.kisiler||[]).find(x=>x.id===id),bec=k=>(S.beceri&&S.beceri[k])||0;
const A9=()=>window.__as9&&window.__as9.A9?window.__as9.A9():{hr:[],ent:{}};
const H=()=>{const h=S.hane=S.hane||{};h.gec=h.gec||{};h.kuy=h.kuy||[];if(h.son==null)h.son=S.gun;return h;};
const mulkL=()=>{try{return mulkler();}catch(e){return [];}};
const cocuk=ad=>(S.cocuklar||[]).find(c=>c.ad===ad),bag=c=>c.bag==null?60:c.bag;
const sehirAd=c=>(CITIES[c]||{}).ad||'';

/* ---------- eş orduda ---------- */
const ESU={lord:['dovus','⚔','ordunun gücü +%5'],tuccar:['iase','🌾','levazımcı olur, erzak az gider'],han:['hitabet','🙂','moral sınırı +10, moral çabuk artar'],dul:['hekimlik','🩺','hekim olur, yaralı kurtarır']};
const esY=id=>(S.yoldas||[]).find(y=>y.es===id);
const esOrdu=tur=>(S.yoldas||[]).some(y=>y.es&&(kisi(y.es)||{}).tur===tur);
/* eş nerede: ordu | vali şehri | kervan | null = evde */
function esYer(id){if(esY(id))return 'ordu';const c=Object.keys(S.mulk||{}).find(c=>S.mulk[c].vali&&S.mulk[c].vali.es===id);if(c)return c;return (S.kervanlar||[]).some(k=>k.yoldas&&k.yoldas.es===id)?'kervan':null;}
function esAl(id){const k=kisi(id);if(!k||esYer(id)||S.yoldas.length>=3+(window.__bcV?window.__bcV('Yoldaşlık'):0)||((S.evl||{}).is||{})[id])return null;
 S.yoldas.push({ad:k.ad,uzm:(ESU[k.tur]||ESU.dul)[0],ucret:0,es:id,cins:k.cins,lvl:k.ylvl||1,xp:k.yxp||0});return `${k.ad} atına bindi; artık orduda yanında.`;}
function esYolla(id){const i=S.yoldas.findIndex(y=>y.es===id);if(i<0)return null;const y=S.yoldas.splice(i,1)[0],k=kisi(id);if(k){k.ylvl=y.lvl;k.yxp=y.xp;}return `${y.ad} eve döndü.`;}
{const f=orduGucHam;orduGucHam=function(){const g=f.apply(this,arguments);try{return esOrdu('lord')?g*1.05:g;}catch(e){return g;}};}
{const f=moralTavani;moralTavani=function(){const t=f.apply(this,arguments);try{return esOrdu('han')?Math.min(100,t+10):t;}catch(e){return t;}};}
{const f=moralArtis;moralArtis=function(){const t=f.apply(this,arguments);try{return esOrdu('han')?t+1:t;}catch(e){return t;}};}
{const f=yoldasPanelHTML;yoldasPanelHTML=function(){let h=f.apply(this,arguments);try{(S.yoldas||[]).filter(y=>y.es).forEach(y=>{const k=kisi(y.es);if(k)h=h.replace(`<span>${esc(y.ad)} · `,`<span>💍 ${esc(y.ad)} (eşin) · `);});}catch(e){}return h;};}
{const f=savasBitir;savasBitir=function(s){const sv=S.savas,once=sv&&sv.bitti,r=f.apply(this,arguments);try{if(sv&&!once&&s!=='zafer')(S.yoldas||[]).filter(y=>y.es).forEach(y=>{const k=kisi(y.es);if(k)k.gonul=cl(k.gonul-6,0,100);});}catch(e){}return r;};}

/* ---------- çocuk nerede, nereye gider ---------- */
const GOR={lord:['🏛','Lordun yanına',60,'siyaset','ilişki +12, nam +15','ilişki +4'],kervan:['🐪','Kervanla ticarete',40,'ticaret','250+ akçe','60 akçe'],sinir:['🛡','Sınır boyuna',60,'dovus','nam +30','yaralı döner']};
const sancak=ad=>Object.keys(S.mulk||{}).find(c=>S.mulk[c].vali&&S.mulk[c].vali.cocuk&&S.mulk[c].vali.ad===ad);
function cYer(c){if(c.asi)return {k:'asi',m:c.asi==='bey'?'Kendi şehrinin beyi':'Sana başkaldırdı'};if(c.surg)return {k:'surgun',m:'Sürgünde'};if(c.gor)return {k:'gorev',m:`${GOR[c.gor.t][1]} gitti · ${Math.max(0,c.gor.bit-S.gun)} gün`};if(S.yoldas.some(y=>y.ad===c.ad&&y.cocuk))return {k:'ordu',m:'Orduda, yanında'};
 const s=sancak(c.ad);if(s)return {k:'sancak',c:s,m:`${sehirAd(s)} sancağında`};if((S.kervanlar||[]).some(k=>k.yoldas&&k.yoldas.cocuk&&k.yoldas.ad===c.ad))return {k:'kervan',m:'Kervanının başında'};
 if((c.yara||0)>S.gun)return {k:'yara',m:`Yarası iyileşiyor · ${c.yara-S.gun} gün`};return {k:'ev',m:'Evde'};}
const hazir=(c,t)=>(c.puan||0)+(c.uzm===GOR[t][3]?1:0)>=2;
const bosSancak=()=>mulkL().filter(c=>!S.mulk[c].vali);
function gonder(ad,t,yer){const c=cocuk(ad);if(!c||yil(c.dogum)<16||cYer(c).k!=='ev')return null;
 if(t==='sancak'){if(!bosSancak().includes(yer))return null;S.mulk[yer].vali={ad:c.ad,uzm:c.uzm||'siyaset',ucret:0,cocuk:true,cins:c.cins,dogum:c.dogum,lvl:Math.max(c.lvl||1,1+Math.min(4,c.puan||0)),xp:0};lordUygula();c.bag=cl(bag(c)+10,0,100);H().kuy.push({id:'h_sancak',gun:S.gun+25+Math.floor(Math.random()*15),v:{c:ad}});return `${c.ad}, ${sehirAd(yer)} sancağına çıktı. Ondan mektup bekle.`;}
 if(!GOR[t]||(t==='lord'&&sahipOf(S.sehir)==='oyuncu'))return null;c.gor={t,bit:S.gun+GOR[t][2],c:S.sehir};return `${c.ad} yola çıktı; ${GOR[t][2]} gün sonra döner.`;}
function cagir(ad){const c=cocuk(ad);if(!c)return null;const y=cYer(c);
 if(y.k==='sancak'&&S.is70&&S.is70.c===ad)return `${c.ad} haber yolladı: “İşim var.” Gelmiyor. Sen gitmelisin.`;/* oyun_70 */
 if(y.k==='sancak'){c.lvl=S.mulk[y.c].vali.lvl;S.mulk[y.c].vali=null;lordUygula();c.bag=cl(bag(c)-5,0,100);return `${c.ad} sancaktan ayrılıp eve döndü.`;}
 if(y.k==='ordu'){S.yoldas=S.yoldas.filter(x=>!(x.ad===ad&&x.cocuk));return `${c.ad} eve döndü.`;}return null;}

/* ---------- olay yardımcıları ---------- */
/* etki: a,b = eş gönlü · ka,kb,kall = kıskançlık · bag = çocuğun bağlılığı · il = lord ilişkisi [şehir,n] · hz = huzur [şehir,n] */
function et(e,v){const m=[],A=A9(),hr=id=>A.hr.find(w=>w.id===id),y=(t,n,iyi)=>m.push([`${t} ${n>0?'+':'−'}${Math.abs(n)}`,(n>0)===(iyi!==false)]);
 for(const q of ['a','b']){const k=kisi(v[q]);if(e[q]&&k){k.gonul=cl(k.gonul+e[q],0,100);y(`💗 ${k.ad}`,e[q]);}const w=hr(v[q]);if(e['k'+q]&&w){w.kisk=cl(w.kisk+e['k'+q],0,100);y(`🔥 ${w.ad} kıskançlık`,e['k'+q],false);}}
 if(e.kall){A.hr.forEach(w=>w.kisk=cl(w.kisk+e.kall,0,100));y('🔥 Kıskançlık',e.kall,false);}
 if(e.ic&&A.hr.length>1){A.ent.ic=cl((A.ent.ic||0)+e.ic,0,100);y('🕸 Entrika',e.ic,false);}
 if(e.can){S.can=cl((S.can??100)+e.can,5,100);y('❤ Can',e.can);}
 if(e.mor&&S.asker.sayi){S.asker.moral=cl(S.asker.moral+e.mor,0,100);y('🙂 Moral',e.mor);}
 if(e.halk){halkGonulEkle(S.sehir,e.halk);y('👥 Halkın gönlü',e.halk);}
 if(e.korku){S.korku=cl((S.korku||0)+e.korku,0,100);y('😨 Korku',e.korku,false);}
 if(e.il&&e.il[0]){S.lordIliski[e.il[0]]=cl((S.lordIliski[e.il[0]]||0)+e.il[1],0,100);y(`🤝 ${sehirAd(e.il[0])} ilişki`,e.il[1]);}
 if(e.hz&&S.mulk&&S.mulk[e.hz[0]]){const M=S.mulk[e.hz[0]];M.huzur=cl(M.huzur+e.hz[1],0,100);y(`🏙 ${sehirAd(e.hz[0])} huzur`,e.hz[1]);}
 if(e.bag){const c=cocuk(v.c);if(c){c.bag=cl(bag(c)+e.bag,0,100);y(`🧒 ${c.ad} bağlılık`,e.bag);}}
 if(e.para)S.para=Math.max(0,S.para+e.para);if(e.nam)itibarEkle(e.nam);if(e.bec)kazan(e.bec[0],e.bec[1]);
 return m;}
const esP=(k,ruh)=>({tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:ruh||'notr'});
const cP=(c,ruh)=>({tip:c.cins==='k'?'kiz':'delikanli',yas:Math.max(16,yil(c.dogum)),kul:c.kul||(S.civ&&S.civ.k)||'osm',seed:'c'+c.ad+c.dogum,ruh:ruh||'notr'});
const evde=()=>!!(S.ev2&&S.ev2.c===S.sehir);
const haber=t=>evde()?t:`Evden bir ulak geldi. ${t}`;
const par=(n)=>S.para<n?`${n} akçe gerek`:'';
const kayin=k=>Object.keys(CITY_EK).find(c=>k.kim&&k.kim.indexOf(CITY_EK[c].lord)===0);
let CTX={};
const L=[];/* {id,ara:tekrar arası gün, cok:en az 2 eş, sart, ctx, kur(v), sec(k,v)} ; kur/sec bağlamı v = {a,b,c} */
const es=(v,q)=>kisi(v[q||'a'])||{ad:'Eşin',cins:'k',kim:'',id:'x',yas:25,gonul:50};
const esKur=(v,q,ruh,anlat,soz,sec)=>{const k=es(v,q);return {ad:k.ad,kim:'Eşin',p:esP(k,ruh),anlat:haber(anlat),soz,sec};};
const kuyruk=(id,g,v)=>H().kuy.push({id,gun:S.gun+g,v});

/* ---------- 1) tek eşte de olan ev içi hikâyeler ---------- */
L.push({id:'h_yalniz',ara:70,sart:v=>es(v).gonul<60||S.gun-(es(v).son||0)>20,
 kur:v=>esKur(v,'a','kizgin',`${es(v).ad} sofrayı iki kişilik kurmuş, ama senin tabağın yine boş kalmış.`,'Ben bu evle mi evlendim, seninle mi? Artık cevabını bilmek istiyorum.',
  [['🌹 Gönlünü al, sözünü tut (40 akçe)','al',par(40)],['🗣 Dürüstçe konuş (hitabet 60 ister)','kon'],['🧾 “İşlerim var” deyip geç','gec']]),
 sec:(k,v)=>{if(k==='al')return {anlat:'O akşam hiçbir işe bakmadın. Çarşıdan sevdiği tatlıyı aldın, geç saate kadar oturdunuz.',soz:'Demek isteyince oluyormuş. Bunu unutma.',ruh:'mutlu',chg:et({a:12,para:-40},v)};
  if(k==='kon')return bec('hitabet')>=60?{anlat:'Lafı dolandırmadın. Korkularını da anlattın, onu özlediğini de.',soz:'Bunu duymam yeterdi. Bir dahakine bekletme.',ruh:'mutlu',chg:et({a:10,bec:['hitabet',4]},v)}:{anlat:'Sözler ağzında dolandı; özür mü diledin, bahane mi buldun, belli olmadı.',soz:'Boş ver. Yemeğin soğudu.',ruh:'kizgin',chg:et({a:-4,bec:['hitabet',3]},v)};
  kuyruk('h_gitti',12,{a:v.a});return {anlat:'Kapıyı çekip çıktın. Arkandan ses gelmedi, bu daha kötüydü.',soz:'(Tabağını sessizce kaldırdı.)',ruh:'kizgin',chg:et({a:-10},v)};}});
L.push({id:'h_gitti',zincir:1,sart:v=>es(v).gonul<60&&!esYer(v.a),
 kur:v=>{const k=es(v);return {ad:'Kâhya kadın',kim:'Evin emektarı',p:{tip:'dul',yas:56,kul:SEHIR_KULTUR(S.sehir),seed:'kahya-kadin',ruh:'notr'},anlat:haber(`${k.ad} sandığını toplayıp akrabalarının konağına gitmiş. Kapıda bir mendil bırakmış.`),soz:'Beyim, kızgın değildi, yorgundu. İnsan en çok yorulunca gider.',
  sec:[['🎁 Hediyeyle ara bul (100 akçe)','git',par(100)],['✉ Güzel bir mektup yaz (hitabet 100 ister)','yaz'],['⏳ “Kendi döner” de, bekle','bek']]};},
 sec:(k,v)=>{const e=es(v),c=kayin(e);if(k==='git')return {ad:e.ad,kim:'Eşin',p:esP(e,'mutlu'),anlat:`Gönderdiğin hediyenin yanına kendi elinle iki satır ekledin. ${e.ad} ertesi gün eve döndü.`,soz:'Hediyeye değil, o iki satıra döndüm.',chg:et({a:18,para:-100},v)};
  if(k==='yaz')return bec('hitabet')>=100?{ad:e.ad,kim:'Eşin',p:esP(e,'mutlu'),anlat:'Mektubun konakta elden ele okundu. Akşama kapı çalındı.',soz:'Böyle yazmayı biliyordun da neden bunca zaman sustun?',chg:et({a:15,bec:['hitabet',6]},v)}:{anlat:'Mektup kuru kaçtı. İki gün sonra döndü ama yüzü gülmüyordu.',soz:'“Hal hatır sormuş, o kadar” dedi beyim.',chg:et({a:-3,bec:['hitabet',4]},v)};
  return {anlat:`Günler sonra döndü. Bu arada ${c?'babası da duydu, lordun salonunda adın soğuk anıldı':'mahalle olanı biteni konuştu'}.`,soz:'Kapı komşusuna bile laf yetiştiremedim beyim.',chg:et(c?{a:-8,il:[c,-10]}:{a:-8,halk:-4},v)};}});
L.push({id:'h_kayin',ara:120,sart:v=>es(v).tur!=='dul',
 kur:v=>{const k=es(v),n=k.tur==='lord'?300:120;return esKur(v,'a','notr',`${k.ad} elinde bir mektupla geldi. Mühür ailesinin mührü.`,`Ailem darda kalmış, ${n} akçe istiyorlar. Senden istemek bana ağır geliyor ama başka kapımız yok.`,
  [[`💰 Yolla (${n} akçe)`,'ver',par(n)],['⚖ Borç olarak ver (ticaret 80 ister)','borc',par(n)],['🙏 “Şimdi olmaz” de','yok']]);},
 sec:(k,v)=>{const e=es(v),n=e.tur==='lord'?300:120,c=kayin(e);if(k==='ver')return {anlat:'Keseyi aynı gün yolladın. Pazarlık etmedin.',soz:'Bunu evimin insanına yaptın. Ben de senin evinin insanıyım artık.',ruh:'mutlu',chg:et(Object.assign({a:12,para:-n},c?{il:[c,12]}:{nam:8}),v)};
  if(k==='borc'){if(bec('ticaret')>=80){kuyruk('h_borc',30,{a:v.a,n});return {anlat:'İki satırlık bir senet yazdınız; kimsenin gururu kırılmadı.',soz:'Doğrusu bu. Babam da borcu hediyeden çok sever.',ruh:'mutlu',chg:et({a:5,para:-n,bec:['ticaret',5]},v)};}return {anlat:'Faizi, vadeyi öyle sordun ki aile meselesi pazar yerine döndü.',soz:'Onlar senin müşterin değil…',ruh:'kizgin',chg:et({a:-6,para:-n,bec:['ticaret',4]},v)};}
  return {anlat:'Mektubu katlayıp geri verdin.',soz:'Anladım. Ben yazarım onlara.',ruh:'kizgin',chg:et(Object.assign({a:-9},c?{il:[c,-6]}:{}),v)};}});
L.push({id:'h_borc',zincir:1,sart:()=>true,kur:v=>esKur(v,'a','mutlu',`${es(v).ad} masana bir kese koydu.`,'Ailem borcunu yolladı. Bir de yanında selam var, onu saymadım.',[['💰 Keseyi al','al'],['🎁 “Sende kalsın” de','ver']]),
 sec:(k,v)=>{const n=Math.round((v.n||120)*1.15);return k==='al'?{anlat:'Senedi mumda yaktınız.',soz:'Hesabı temiz insanın gönlü de temiz olur.',ruh:'mutlu',chg:et({para:n},v)}:{anlat:`${es(v).ad} keseyi iki eliyle tuttu.`,soz:'Bununla avluya bir çeşme yaptıracağım. Adımızı yazdırırım.',ruh:'mutlu',chg:et({a:15,nam:12,halk:4},v)};}});
L.push({id:'h_hizmetci',ara:110,sart:()=>true,
 kur:v=>esKur(v,'a','kizgin','Sandıktaki gümüş taslar kayıp. Genç hizmetçi avluda başı önde bekliyor; herkes ona bakıyor.','Eminim diyemem. Ama emin olmadan bir kızın ekmeğiyle oynanmaz.',
  [['🔎 İz sür, gerçeği bul (iz sürme 60 ister)','iz'],['🚪 Hizmetçiyi kov','kov'],['🤲 Affet, işinde kalsın','af']]),
 sec:(k,v)=>{if(k==='iz')return bec('izsurme')>=60?{anlat:'Çamurdaki iz mutfağa değil, ahıra çıktı. Seyis tasları samanın altına saklamış.',soz:'Bak, iyi ki sormuşuz. Kız bana sarılıp ağladı.',ruh:'mutlu',chg:et({a:8,para:80,bec:['izsurme',5]},v)}:{anlat:'İzler birbirine karıştı. Kimseyi suçlayamadın, taslar da bulunmadı.',soz:'En azından denedin.',chg:et({a:1,para:-40,bec:['izsurme',4]},v)};
  if(k==='kov')return {anlat:'Kız bohçasını alıp gitti. Bir hafta sonra taslar seyisin yatağında bulundu.',soz:'O kızın yüzünü unutamıyorum.',ruh:'kizgin',chg:et({a:-7,halk:-3},v)};
  kuyruk('h_vefa',28,{a:v.a});return {anlat:'“Bu evde kimse açken suçlanmaz” dedin. Kız elini öpmek istedi, izin vermedin.',soz:'Herkes böyle yapmazdı.',ruh:'mutlu',chg:et({a:6,para:-40},v)};}});
L.push({id:'h_vefa',zincir:1,sart:()=>true,kur:()=>({ad:'Genç hizmetçi',kim:'Affettiğin kız',p:{tip:'kiz',yas:20,kul:SEHIR_KULTUR(S.sehir),seed:'hizmetci-kiz',ruh:'korkmus'},anlat:haber('Affettiğin hizmetçi gece vakti kapına geldi; çok korkmuş.'),soz:'Efendim, mutfağa yeni gelen adamın koynunda bir şişe gördüm. Yemeğinize yaklaştırmayın onu.',
  sec:[['🗡 Adamı hemen yakalat','yak'],['🕵 Belli etme, kime çalıştığını öğren (siyaset 100 ister)','izle']]}),
 sec:(k,v)=>{if(k==='yak')return {anlat:'Şişe zehir çıktı. Adam kimin yolladığını söylemeden zindana indi.',soz:'Siz bana inanmıştınız. Ben de borcumu ödedim.',chg:et({nam:10,korku:3},v)};
  if(bec('siyaset')>=100){const c=Object.keys(S.lordIliski||{}).filter(c=>sahipOf(c)!=='oyuncu').sort((a,b)=>(S.lordIliski[a]||0)-(S.lordIliski[b]||0))[0];return {anlat:`Üç gün izlettin. Altının izi ${c?ekTR(sehirAd(c),'ye'):'rakip bir konağa'} çıktı. Elindeki kanıt, o kapıda çok söz demek.`,soz:'Artık onlar sizden korksun efendim.',chg:et({nam:25,para:250,bec:['siyaset',8]},v)};}
  return {anlat:'Fazla bekledin. Adam şişeyi şerbetine boşalttı; hekim zor yetişti.',soz:'Keşke daha erken bağırsaydım…',chg:et({can:-25,bec:['siyaset',5]},v)};}});
L.push({id:'h_hasta',ara:130,ctx:()=>{const c=(S.cocuklar||[]).filter(c=>yil(c.dogum)<13);return c.length?{c:pick(c).ad}:null;},
 kur:v=>esKur(v,'a','korkmus',`${v.c} ateşler içinde yatıyor. ${es(v).ad} iki gecedir uyumamış.`,'Elimden geleni yaptım. Artık ne yapacağımı sen söyle.',
  [['🩺 Şehrin hekimini getir (100 akçe)','hek',par(100)],['🌿 Kendin bak (hekimlik 60 ister)','ben'],['🧕 Kocakarı ilacına bırak','koca']]),
 sec:(k,v)=>{if(k==='hek')return {anlat:`Hekim sabaha kadar başında durdu. Gün ağarırken ${v.c} su istedi.`,soz:'Yanımızdaydın. Ateşten çok bu iyi geldi ona.',ruh:'mutlu',chg:et({a:9,bag:10,para:-100},v)};
  if(k==='ben')return bec('hekimlik')>=60?{anlat:'Ihlamur, soğuk bez, sabır. Ateş üçüncü gece düştü.',soz:'Bu ellerin kılıçtan başka şey de bildiğini görmek güzelmiş.',ruh:'mutlu',chg:et({a:12,bag:16,bec:['hekimlik',6]},v)}:{anlat:'Bildiklerin yetmedi. Sonunda hekim çağırdınız, hem geç hem pahalı oldu.',soz:'İyileşti ya, gerisi önemli değil.',chg:et({a:2,bag:8,para:-Math.min(S.para,150),bec:['hekimlik',5]},v)};
  return {anlat:`${v.c} iyileşti ama haftalarca süzgün gezdi.`,soz:'Bir dahakine paraya kıy, olur mu?',ruh:'kizgin',chg:et({a:-8,bag:-6},v)};}});
L.push({id:'h_kardes',ara:110,ctx:()=>{const c=(S.cocuklar||[]).filter(c=>yil(c.dogum)>=6&&!c.torun);if(c.length<2)return null;const s=c.slice().sort((a,b)=>a.dogum-b.dogum);return {c:s[0].ad,d:s[1].ad};},
 kur:v=>esKur(v,'a','kizgin',`${v.c} ile ${v.d} senin kılıcın için birbirine girmiş. Birinin dudağı patlak, ötekinin gömleği yırtık.`,'İkisi de “babam beni daha çok seviyor” diyor. Hangisine ne söyleyeceksen, ötekinin yanında söyle.',
  [['⚖ İkisini de dinle, adil karar ver (siyaset 60 ister)','adil'],['👑 Kılıcı büyüğe ver','buyuk'],['🤼 Talime çıkar, güçlerini orada harcasınlar','talim']]),
 sec:(k,v)=>{const d=cocuk(v.d),ek=n=>{if(d)d.bag=cl(bag(d)+n,0,100);return [[`🧒 ${v.d} bağlılık ${n>0?'+':'−'}${Math.abs(n)}`,n>0]];};
  if(k==='adil')return bec('siyaset')>=60?{anlat:'Kılıcı duvara astın: “Kim ötekini korursa onundur.” İkisi de sustu, sonra birbirine baktı.',soz:'Bunu ben söyleseydim dinlemezlerdi.',ruh:'mutlu',chg:et({a:5,bag:8,bec:['siyaset',5]},v).concat(ek(8))}:{anlat:'Hükmün uzadıkça uzadı. İkisi de haksızlığa uğradığını düşünüyor.',soz:'Olsun. Dinlemen de bir şey.',chg:et({bag:-3,bec:['siyaset',4]},v).concat(ek(-3))};
  if(k==='buyuk'){kuyruk('h_kin',60,{a:v.a,c:v.d,d:v.c});return {anlat:`${v.c} kılıcı iki eliyle kavradı. ${v.d} hiçbir şey demedi; asıl korkutucu olan buydu.`,soz:'Küçüğün gözüne dikkat et.',chg:et({bag:12},v).concat(ek(-18))};}
  return {anlat:'Akşama kadar tahta kılıçla dövüştüler. Eve kol kola, çamur içinde döndüler.',soz:'Yıkaması bana, gururu sana düştü yine.',ruh:'mutlu',chg:et({a:3,bag:5,bec:['dovus',4]},v).concat(ek(5))};}});
L.push({id:'h_kin',zincir:1,sart:v=>!!cocuk(v.c),kur:v=>{const c=cocuk(v.c);return yil(c.dogum)>=16?{ad:c.ad,kim:'Evladın',p:cP(c,'kizgin'),anlat:haber(`${c.ad} seninle yalnız konuşmak istiyor. Kılıç meselesini unutmamış.`),soz:`O gün ${ekTR(v.d,'yi')} seçtin. Bana da bir şey bırakacak mısın, yoksa ben hep ikinci miyim?`,sec:[['🤗 “İkiniz de benimsiniz” de, vakit ayır','sar'],['⚔ Ona da kendi kılıcını yaptır (150 akçe)','kilic',par(150)],['🧊 “Erkek adam kıskanmaz” de','sert']]}:
   esKur(v,'a','notr',`${v.c} kardeşiyle konuşmuyor. Kılıç meselesi içinde kalmış.`,'Çocuk unutur sanırsın. Unutmaz, saklar.',[['🤗 Onunla baş başa vakit geçir','sar'],['⚔ Ona da küçük bir kılıç yaptır (150 akçe)','kilic',par(150)],['🧊 “Geçer” de','sert']]);},
 sec:(k,v)=>k==='sar'?{anlat:'Bütün gün onunla dolaştın. Akşama doğru ilk kez güldü.',soz:'Bunu daha sık yapalım mı?',ruh:'mutlu',chg:et({bag:18},v)}:k==='kilic'?{anlat:'Kabzasına kendi adını kazıttın. Gece kılıçla uyudu.',soz:'Bunu hak edeceğim.',ruh:'mutlu',chg:et({bag:26,para:-150},v)}:{anlat:'Konuyu kapattın. O kapatmadı.',soz:'(Başını eğdi ve çıktı.)',ruh:'kizgin',chg:et({bag:-20},v)}});

/* ---------- 2) birden çok eş: huzursuzluk ve entrika ---------- */
L.push({id:'h_oda',ara:80,cok:1,sart:()=>true,
 kur:v=>esKur(v,'a','kizgin',`${es(v).ad} avluya bakan büyük odayı istiyor. O odada ${es(v,'b').ad} oturuyor ve çıkmaya niyeti yok.`,'Bu evde kimin nerede oturduğu, kimin ne olduğunu söyler. Bana ne olduğumu söyle.',
  [[`🚪 Odayı ${ekTR(es(v).ad,'ye')} ver`,'ver'],['🔨 İki odayı da aynı döşet (200 akçe)','dose',par(200)],['🗣 İkisini oturtup konuştur (hitabet 100 ister)','kon']]),
 sec:(k,v)=>{if(k==='ver')return {anlat:`${es(v,'b').ad} yatağını kendi taşıdı, kimseden yardım istemedi.`,soz:'Şimdi cevabımı aldım.',ruh:'mutlu',chg:et({a:8,b:-10,ka:-12,kb:18,ic:5},v)};
  if(k==='dose')return {anlat:'Aynı halı, aynı sedir, aynı gümüş ibrik. Ustalar aradaki farkı kendileri bile bulamadı.',soz:'Akıllıca. Kızacak bir şey bırakmadın.',ruh:'mutlu',chg:et({a:4,b:4,kall:-10,ic:-6,para:-200},v)};
  return bec('hitabet')>=100?{anlat:'Önce bağırdılar, sonra ağladılar, sonunda birlikte sana güldüler.',soz:'Odayı dönüşümlü kullanacağız. Seni de sıraya koyduk.',ruh:'mutlu',chg:et({a:6,b:6,kall:-14,ic:-10,bec:['hitabet',6]},v)}:{anlat:'Lafı yanlış yerden açtın. Eski defterlerin hepsi ortaya döküldü.',soz:'Keşke hiç konuşmasaydık!',ruh:'kizgin',chg:et({kall:12,ic:8,bec:['hitabet',4]},v)};}});
L.push({id:'h_mektup',ara:120,cok:1,sart:()=>true,
 kur:v=>esKur(v,'a','notr',`${es(v).ad} kapıyı arkasından kapattı ve önüne buruşuk bir mektup koydu.`,`Bunu ${ekTR(es(v,'b').ad,'in')} sandığında buldum. Düşmanlarına senin ne zaman evde olmadığını yazıyor.`,
  [['🔍 Mührü ve yazıyı incele (bilgi 80 ister)','ince'],[`👂 Önce ${ekTR(es(v,'b').ad,'yi')} dinle`,'din'],['🔥 Mektubu yak, konuyu kapat','yak']]),
 sec:(k,v)=>{const a=es(v),b=es(v,'b');if(k==='ince')return bec('bilgi')>=80?{ad:b.ad,p:esP(b,'mutlu'),anlat:`Mürekkep daha taze, yazı da çarşıdaki kâtibin. Mektubu ${a.ad} yazdırmış. ${b.ad} iftirayı duyunca uzun uzun sustu.`,soz:'Bana inandın, hem de ben daha bir şey söylemeden.',chg:et({b:15,a:-6,ka:8,kb:-12,ic:-12,bec:['bilgi',6]},v)}:{anlat:'Yazıdan bir şey çıkaramadın. Şüphe evin içinde asılı kaldı.',soz:'Ben uyardım. Gerisi sana kalmış.',chg:et({b:-6,ic:8,bec:['bilgi',4]},v)};
  if(k==='din'){kuyruk('h_itiraf',20,{a:v.a,b:v.b});return {ad:b.ad,p:esP(b,'kizgin'),anlat:`${b.ad} mektubu okudu, elleri titredi ama gözünü kaçırmadı.`,soz:'Bu benim yazım değil. Biraz bekle, yalan kendi ayağına dolanır.',chg:et({b:6,ka:6},v)};}
  return {anlat:'Kâğıt ocakta kıvrıldı. Soru yanmadı.',soz:'Demek bilmek istemiyorsun.',ruh:'kizgin',chg:et({kall:6,ic:12},v)};}});
L.push({id:'h_itiraf',zincir:1,cok:1,sart:()=>true,kur:v=>esKur(v,'a','korkmus',`${es(v).ad} sabaha karşı kapında. Çarşıdaki kâtip konuşmuş, mektubu kimin yazdırdığı artık belli.`,`Evet, ben yazdırdım. ${ekTR(es(v,'b').ad,'ye')} bakışını gördüm ve korktum. Ne ceza verirsen haklısın.`,
  [['🤲 Affet, ama özür dilesin','af'],['⛓ Bir ay odasından çıkmasın','ceza'],['🤐 Yalnız sen bil, kimseye söyleme','sus']]),
 sec:(k,v)=>k==='af'?{anlat:`Özür avluda, herkesin önünde dilendi. ${es(v,'b').ad} elini uzattı.`,soz:'Bunu ömrümce taşıyacağım.',chg:et({a:6,b:10,kall:-14,ic:-15},v)}:k==='ceza'?{anlat:'Kapısına bir kadın diktin. Ev sessizleşti ama ısınmadı.',soz:'(Başını kaldırmadı.)',ruh:'kizgin',chg:et({a:-15,b:6,ka:10,kb:-10,ic:-6,korku:2},v)}:{anlat:`${es(v).ad} sana borçlandı. ${es(v,'b').ad} ise hâlâ bir cevap bekliyor.`,soz:'Bunu unutmam.',chg:et({a:14,b:-8,kb:10,ic:4},v)}});
L.push({id:'h_tadim',ara:160,cok:1,ctx:()=>{const c=(S.cocuklar||[]).filter(c=>!c.torun);if(!c.length)return null;let v=null;try{v=krl().varis;}catch(e){}return {c:(c.find(x=>x.ad===v)||c[0]).ad};},sart:()=>(A9().ent.ic||0)>=25,
 kur:v=>esKur(v,'b','korkmus',`Mutfakta bir kedi ölmüş. ${ekTR(v.c,'in')} yarım bıraktığı çorbayı yalamış.`,'Bu çorba senin evladına gidiyordu. İçimizden biri fazla ileri gitti.',
  [['🥄 Çeşnici tut (150 akçe)','tad',par(150)],['🔎 Mutfağın izini sür (iz sürme 100 ister)','iz'],['⚖ Herkesi avluda sorguya çek (siyaset 120 ister)','sor']]),
 sec:(k,v)=>{if(k==='tad')return {anlat:`Bundan sonra ${ekTR(v.c,'in')} lokmasını önce başkası tadacak. Suçlu bulunmadı ama eli de boş kaldı.`,soz:'Hiç değilse bu gece uyuyabileceğim.',chg:et({b:6,ic:-10,para:-150},v)};
  if(k==='iz')return bec('izsurme')>=100?{anlat:'Baharat kesesi seni aşçı yamağına, yamak da şehir dışındaki bir rakibe götürdü. Evden kimse suçlu değilmiş.',soz:'Aylardır birbirimizden şüpheleniyorduk, düşman kapının dışındaymış.',ruh:'mutlu',chg:et({a:6,b:10,bag:8,kall:-15,ic:-25,nam:15,bec:['izsurme',7]},v)}:{anlat:'Yamak sen varmadan kaçtı. Ev birbirine yan gözle bakıyor.',soz:'Bu gece çocukların kapısında ben yatacağım.',chg:et({kall:8,ic:8,bec:['izsurme',5]},v)};
  return bec('siyaset')>=120?{anlat:'Soruları öyle sırayla sordun ki yamak kendi yalanına takıldı ve her şeyi anlattı.',soz:'Seni o an hükümdar gibi gördüm.',ruh:'mutlu',chg:et({a:5,b:8,ic:-20,korku:2,nam:12,bec:['siyaset',8]},v)}:{anlat:'Avluda herkes herkesi suçladı. Akşam şerbetinde acı bir tat vardı.',soz:'Bu iş böyle çözülmez…',chg:et({kall:12,ic:10,can:-15,bec:['siyaset',5]},v)};}});

/* ---------- 3) çocuk büyüdü: istek, sancak, dönüş ---------- */
const buyuk=()=>(S.cocuklar||[]).filter(c=>yil(c.dogum)>=16&&!c.torun);
L.push({id:'h_istek',ara:90,essiz:1,ctx:()=>{const c=buyuk().filter(c=>cYer(c).k==='ev');return c.length?{c:pick(c).ad}:null;},
 kur:v=>{const c=cocuk(v.c),s=bosSancak()[0];return {ad:c.ad,kim:c.cins==='k'?'Kızın':'Oğlun',p:cP(c),anlat:haber(`${c.ad} yol kıyafetini giymiş, karşında dimdik duruyor.`),soz:'Bu avlunun duvarlarını ezberledim. Bana bir iş ver; adını nasıl taşıdığımı gör.',
  sec:[s?[`🏰 ${sehirAd(s)} sancağını ver`,'sancak']:['🛡 Sınır boyuna yolla (60 gün)','sinir'],['🐪 Kervanla ticarete yolla (40 gün)','kervan'],['⏳ “Daha erken” de','bekle']]};},
 sec:(k,v)=>{const c=cocuk(v.c);if(k==='bekle')return {anlat:`${c.ad} itiraz etmedi. Yol kıyafetini akşama kadar çıkarmadı.`,soz:'Peki. Ama bir gün sormadan giderim.',ruh:'kizgin',chg:et({bag:-10},v)};
  const m=gonder(v.c,k,bosSancak()[0]);return {anlat:m||'Şimdi olmadı.',soz:k==='sancak'?'Bir şehri bana emanet ediyorsun. Yüzünü yere eğdirmem.':'Döndüğümde beni tanımayabilirsin.',ruh:'mutlu',chg:et({bag:8},v)};}});
L.push({id:'h_sancak',zincir:1,tekrar:45,essiz:1,sart:v=>!!cocuk(v.c)&&!!sancak(v.c),
 kur:v=>{const c=cocuk(v.c),s=sancak(v.c),t=pick(['vergi','asker','eskiya']);v.t=t;const M={vergi:['Halk vergiden dertli; kapımda her sabah kalabalık var. Ne yapayım?',[['🌾 Bir ay vergi alma (200 akçe)','1',par(200)],['📜 “Vergi vergidir” yaz','2'],['🫱 Kararı ona bırak (eğitim 3 ister)','3']]],asker:['Surlarda nöbet tutacak adam kalmadı. Garnizonu büyütmem gerek.',[['💰 Asker parası yolla (200 akçe)','1',par(200)],['⛓ Halktan zorla topla','2'],['🫱 Kararı ona bırak (eğitim 3 ister)','3']]],eskiya:['Yol kesenler köylere indi. Peşlerine kendim düşmek istiyorum.',[['⚔ Yanına adam ver (200 akçe)','1',par(200)],['🏰 “Surdan çıkma” yaz','2'],['🫱 Kararı ona bırak (eğitim 3 ister)','3']]]}[t];
  return {ad:c.ad,kim:`${sehirAd(s)} sancağında`,p:cP(c),anlat:`${ekTR(sehirAd(s),'den')} mühürlü bir mektup geldi. Yazı ${ekTR(c.ad,'in')}.`,soz:M[0],sec:M[1]};},
 sec:(k,v)=>{const c=cocuk(v.c),s=sancak(v.c),M=S.mulk[s],g=v.t==='asker'?n=>{M.garnizon=Math.max(0,M.garnizon+n);return [[`🛡 Garnizon +${n}`,true]];}:()=>[];
  if(k==='1')return {anlat:'Keseyi aynı ulakla geri yolladın. Bir hafta sonra şehirden dua haberi geldi.',soz:'Arkamda olduğunu bilmek, yarım ordu demek.',ruh:'mutlu',chg:et({bag:10,hz:[s,12],para:-200},v).concat(g(30))};
  if(k==='2')return v.t==='eskiya'?{anlat:'Mektubu okuyup kapıyı kapattı. Köylüler o geceyi unutmadı.',soz:'Emrin yerine geldi. İçime sinmedi.',chg:et({bag:-8,hz:[s,-6]},v)}:{anlat:'Emrin harfi harfine uygulandı. Şehir sustu, ama iyi bir susuş değildi.',soz:'Dediğini yaptım. Artık bana da senin gibi bakıyorlar.',chg:et({bag:-6,hz:[s,-10],korku:2,para:v.t==='vergi'?250:0},v).concat(g(35))};
  if((c.puan||0)>=3){M.vali.lvl=Math.min(10,(M.vali.lvl||1)+1);return {anlat:`${c.ad} meseleyi senden iyi çözdü. Divanda adı anılır oldu.`,soz:'Bana güvendin. Bunu kimseye anlatmadım ama yazmadan da edemedim.',ruh:'mutlu',chg:et({bag:16,hz:[s,10],nam:15},v).concat([[`⬆ ${c.ad} valilik seviyesi ${M.vali.lvl}`,true]]).concat(g(20))};}
  return {anlat:'Tecrübesi yetmedi. İki yanlış kararı bir doğruyla düzeltmeye çalışıyor.',soz:'Öğreniyorum. Pahalıya öğreniyorum.',chg:et({bag:5,hz:[s,-8]},v).concat((c.puan=(c.puan||0)+1,[['🎓 Eğitim +1',true]]))};}});
L.push({id:'h_fisilti',ara:200,essiz:1,ctx:()=>{const c=buyuk().filter(c=>sancak(c.ad));return c.length?{c:pick(c).ad}:null;},
 kur:v=>{const c=cocuk(v.c),s=sancak(v.c);return {ad:'Yaşlı kâtip',kim:'Divandan',p:{tip:'tuccar',yas:62,kul:SEHIR_KULTUR(S.sehir),seed:'yasli-katip',ruh:'notr'},anlat:'Divan kâtibi herkes çıkınca kaldı, sesini alçalttı.',soz:`${sehirAd(s)} pazarında artık senin değil, ${ekTR(c.ad,'in')} adına dua ediliyormuş. Bir evlat ne zaman rakip olur, bilinmez.`,
  sec:[['🤝 Evladına güven','guven'],['🕵 Gizlice araştır (iz sürme 100 ister)','ara'],['📯 Hemen geri çağır','cagir']]};},
 sec:(k,v)=>{const c=cocuk(v.c),s=sancak(v.c),b=bag(c);
  if(k==='cagir'){cagir(v.c);return {ad:c.ad,kim:'Evladın',p:cP(c,'kizgin'),anlat:`${c.ad} üç gün sonra karşındaydı. Tozunu bile silkelememişti.`,soz:'Bana sorsaydın söylerdim. Sormadın.',chg:et({bag:-20,ic:-4},v)};}
  if(k==='ara')return bec('izsurme')>=100?{anlat:b>=45?'Söylentinin ucu bir rakibin kesesine çıktı. Evladın senin adını herkesten önce anıyormuş.':'Söylenti yarı doğruymuş: çevresini dalkavuklar sarmış. İkisini sessizce uzaklaştırdın.',soz:'Demek fısıltının da sahibi varmış.',chg:et({bag:b>=45?4:10,nam:12,bec:['izsurme',7]},v)}:{ad:c.ad,kim:'Evladın',p:cP(c,'kizgin'),anlat:'Adamların yakalandı ve sana geri yollandı, yanlarında bir notla.',soz:'Casusların aç kalmış, doyurdum. Bir dahakine sen gel.',chg:et({bag:-14,bec:['izsurme',5]},v)};
  if(b>=45)return {ad:c.ad,kim:'Evladın',p:cP(c,'mutlu'),anlat:`${c.ad} fısıltıyı senden önce duymuş. Kâtibin eline değil, senin eline bir mektup yolladı.`,soz:'Adıma dua edene senin adını öğrettim. Merak etme.',chg:et({bag:14,hz:[s,6],nam:10},v)};
  const p=Math.min(S.para,300);return {ad:c.ad,kim:'Evladın',p:cP(c,'kizgin'),anlat:'Güvenin karşılıksız kaldı: o ayın vergisi gelmedi, yerine soğuk bir mektup geldi.',soz:'Bana yıllarca sırtını döndün. Şimdi güveniyorsun, öyle mi?',chg:et({hz:[s,-10],para:-p,bag:-5},v)};}});
L.push({id:'h_donus',zincir:1,essiz:1,sart:v=>!!cocuk(v.c),
 kur:v=>{const c=cocuk(v.c),T={lord:v.ok?'Lordun sofrasında oturmayı da susmayı da öğrendim. Sana selamı var.':'Çok dinledim, az konuştum. Beni sevdiler mi, bilmiyorum.',kervan:v.ok?'Üç pazarda alıp dördüncüde sattım. Kese burada, hesabı da.':'Malın yarısını ederinden ucuza verdim. Bir daha olmaz.',sinir:v.ok?'İlk gece korktum. İkinci gece başkalarının korkusunu ben yatıştırdım.':'Omzumdan yedim. Geri çekilmedim ama… canım yandı.'}[v.t];
  return {ad:c.ad,kim:c.cins==='k'?'Kızın':'Oğlun',p:cP(c,v.ok?'mutlu':'notr'),anlat:haber(`${c.ad} yoldan döndü. ${v.ozet}`),soz:T,sec:[['🤗 Sarıl, sofraya oturt','sar'],['🎁 Ödüllendir (100 akçe)','odul',par(100)],['🧊 “Daha iyisini beklerdim” de','sert']]};},
 sec:(k,v)=>k==='sar'?{anlat:'O gece sofradan kimse erken kalkmadı.',soz:'Yolda en çok bu sofrayı özledim.',ruh:'mutlu',chg:et({bag:10},v)}:k==='odul'?{anlat:'Keseyi almadı önce, sonra gülerek aldı.',soz:'Bunun yarısını yol arkadaşlarıma vereceğim.',ruh:'mutlu',chg:et({bag:16,para:-100,nam:4},v)}:{anlat:'Yüzü değişti ama başını eğmedi. Ertesi sabah talime herkesten önce indi.',soz:'Göreceksin.',ruh:'kizgin',chg:et({bag:-12},v).concat((cocuk(v.c).puan=(cocuk(v.c).puan||0)+1,[['🎓 Eğitim +1',true]]))}});
L.push({id:'h_ordu',ara:90,ctx:()=>{const y=(S.yoldas||[]).find(y=>y.es);return y&&S.asker.sayi>=10?{a:y.es}:null;},
 kur:v=>{const k=es(v);return {ad:k.ad,kim:'Eşin, ordugâhta',p:esP(k),anlat:`${k.ad} gece yarısı yaralıların çadırından çıktı; kolları dirseğe kadar kan içinde.`,soz:'Askerlerin bana “bey hanımı” demiyor artık, adımı söylüyorlar. Buna kızar mısın?',sec:[['🔥 Ateş başında yanına otur','otur'],['📣 Askerin önünde onu öv','ov'],['⛺ “Çadırından çıkma” de','kal']]};},
 sec:(k,v)=>k==='otur'?{anlat:'Sabaha kadar konuştunuz. Nöbetçiler ateşe odun atmayı ihmal etmedi.',soz:'Evde bu kadar konuşmamıştık.',ruh:'mutlu',chg:et({a:12},v)}:k==='ov'?{anlat:'Safların arasından bir uğultu yükseldi, sonra kılıçlar kalkanlara vuruldu.',soz:'Utandırdın beni. Bir daha yap.',ruh:'mutlu',chg:et({a:6,mor:10},v)}:{anlat:'Çadıra döndü. Ertesi gün yaralılar onu sordu.',soz:'Peki. Ama sen de onlara kendin anlat.',ruh:'kizgin',chg:et({a:-10,mor:-4},v)}});

/* ---------- sahne kaydı ---------- */
function duz(e){const o=Object.assign(e.kur(CTX),{v:Object.assign({},CTX)});o.p.duz=1;return o;}
const BY={};const kayit=e=>{BY[e.id]=e;O.OLAY.push({id:e.id,yer:[],w:0,kur:()=>duz(e),sec:(k,o)=>{const r=e.sec(k,o.v||{});if(r.p)r.p.duz=1;return r;}});};L.forEach(kayit);
const uygun=(e,v)=>{try{return (e.essiz||!!kisi(v.a))&&(!e.cok||(kisi(v.b)&&v.a!==v.b))&&(!e.sart||e.sart(v));}catch(x){return false;}};
function esSec(){const E=A5.esler().filter(x=>!esYer(x.k.id));if(!E.length)return {};const s=E.slice().sort(()=>Math.random()-.5);if(E.length>1){/* kavgayı daha kıskanç olan başlatır */s.sort((x,y)=>(y.w?y.w.kisk:0)+Math.random()*30-(x.w?x.w.kisk:0)-Math.random()*30);}return {a:s[0].k.id,b:s[1]&&s[1].k.id};}
function sec(){const v0=esSec(),h=H(),A=[];L.filter(e=>!e.zincir&&S.gun-(h.gec[e.id]??-999)>=e.ara*2.5).forEach(e=>{let c={};if(e.ctx){try{c=e.ctx();}catch(x){c=null;}if(!c)return;}const v=Object.assign({},v0,c);if(uygun(e,v))A.push([e,v]);});
 if(!A.length)return null;const top=A.map(([e])=>e.cok?2:e.essiz?2:1);let x=Math.random()*top.reduce((a,b)=>a+b,0);const i=top.findIndex(w=>(x-=w)<0);return A[i<0?0:i];}
function gun(){const h=H();if(S.rp229z&&!S.rp229serbest){h.son=S.gun;return;}
 (S.cocuklar||[]).forEach(c=>{const g=c.gor;if(!g||S.gun<g.bit)return;c.gor=null;const ok=hazir(c,g.t),p={para:S.para,it:S.itibar};let oz='';
  if(g.t==='lord'){const n=ok?12:4;S.lordIliski[g.c]=cl((S.lordIliski[g.c]||0)+n,-100,100);if(ok)itibarEkle(15);oz=`${sehirAd(g.c)} lorduyla ilişkin ${n} arttı.`;}
  else if(g.t==='kervan'){const n=ok?250+Math.min(5,c.puan||0)*50:60;S.para+=n;oz=`Heybesinde ${n} akçe var.`;}
  else if(ok){itibarEkle(30);oz='Adı sınır boyunda söyleniyor, namın arttı.';}else{c.yara=S.gun+30;itibarEkle(5);oz='Omzu sarılı, bir ay dinlenmesi gerek.';}
  c.puan=(c.puan||0)+1;if(!c.uzm)c.uzm=GOR[g.t][3];gunlukYaz(`${c.ad} görevden döndü. ${oz}`);h.kuy.push({id:'h_donus',gun:S.gun,v:{c:c.ad,t:g.t,ok,ozet:oz}});});
 if(h.bek)return;
 const i=h.kuy.findIndex(q=>S.gun>=q.gun);
 if(i>=0){const q=h.kuy.splice(i,1)[0],e=BY[q.id];if(e&&uygun(e,q.v)){h.bek={id:q.id,v:q.v};h.son=S.gun;if(e.tekrar)h.kuy.push({id:q.id,gun:S.gun+e.tekrar+Math.floor(Math.random()*15),v:{c:q.v.c}});}return;}
 const n=A5.esler().length;if(!n&&!buyuk().length)return;if(h.ara==null)h.ara=15;if(S.gun-h.son<h.ara)return;
 const r=sec();h.son=S.gun;h.ara=(n>1?40:50)+Math.floor(Math.random()*14);if(r){h.bek={id:r[0].id,v:r[1]};h.gec[r[0].id]=S.gun;}}

/* aile üyesi yoldaşken: maaş yüzünden ayrılmaz, zam ya da evlilik istemez */
const aileden=y=>!!(y&&(y.es||y.cocuk||y.ozel));/* ozel: oyun_72 */
{const f=gunIsle;gunIsle=function(){if(!S||S.ekran!=='oyun')return f.apply(this,arguments);const once=(S.yoldas||[]).filter(aileden);if(once.length)S.yoldas=once.concat(S.yoldas.filter(y=>!aileden(y)));
 const uzak=A5.esler().filter(e=>esYer(e.k.id)),eg=S.esGun,ana=uzak.some(e=>e.k.id===S.es),sak=uzak.filter(e=>e.w).map(e=>[e.w,e.w.son]);
 /* uzaktaki eşten o gün çocuk olmaz */if(ana)S.esGun=S.gun+2000;sak.forEach(([w])=>w.son=S.gun+1);
 let r;try{r=f.apply(this,arguments);}finally{if(ana&&S.esGun>S.gun+1000)S.esGun=eg;sak.forEach(([w,s])=>w.son=s);}
 try{once.forEach(y=>{if(!S.yoldas.includes(y)&&!Object.values(S.mulk||{}).some(M=>M.vali===y))S.yoldas.push(y);});
  const K=window.__bl208&&window.__bl208.kartlar&&window.__bl208.kartlar();if(K)for(let i=K.length-1;i>=0;i--)if(K[i].tip==='yoldas'&&(S.yoldas||[]).some(y=>y.ad===K[i].y&&aileden(y)))K.splice(i,1);
  uzak.forEach(e=>{if(!esY(e.k.id))return;if(e.k.gonul<15){esYolla(e.k.id);gunlukYaz(`💔 ${e.k.ad} küsüp ordudan ayrıldı, eve döndü.`);toast(`💔 ${e.k.ad} küsüp eve döndü.`);return;}e.k.son=Math.max(e.k.son||0,S.gun-10);});/* yanında olan eş ilgisizlikten soğumaz */
  gun();}catch(e){if(window.console)console.error('h53',e);}return r;};}
/* eski harem olayı yeni hikâyenin üstüne binmesin */
{const X=window.__as9;if(X&&X.olayUret){const f=X.olayUret;X.olayUret=function(ic){if(ic&&(H().bek||S.gun-H().son<15))return;return f.apply(this,arguments);};}}
/* miras: varis valiyse ya da görevdeyse oyuncu olur; babanın eşleri ordudan ayrılır */
{const f=varisSec;varisSec=function(i){const r=f.apply(this,arguments);try{Object.values(S.mulk||{}).forEach(M=>{if(M.vali&&M.vali.cocuk&&M.vali.ad===S.ad)M.vali=null;});S.yoldas=S.yoldas.filter(y=>!y.es);S.hane=null;lordUygula();}catch(e){}return r;};}

/* bekleyen hikâyeyi uygun anda aç */
const ogr=()=>!!(S.rp229z&&!S.rp229serbest);/* öğretici sürerken oyun_24 olayları siler */
const bos=()=>S&&S.ekran==='oyun'&&!ogr()&&S.mod==='sehir'&&(!S.panel||S.panel==='evim')&&!(S.aktif||S.konusma||S.sohbet||S.duello||S.savas||S.hikayeKart||S.huzur||S.tanis||S.hanciKonus||S.dugun||S.ruya||S.parsomen||S.olay161||S.ogretici||S.olum||S.yerOlay||S.mola||S.enc||S.son||S.aw||S.kusatma||S.esirSecim||S.esir207)&&(UI.sekme==='harita'||UI.sekme==='harem');
function ac(){const h=S&&S.hane;if(!h||!h.bek||!bos()||window.__yt78&&!/^i_(yuz|kapi|yuru|hukum|yenik)$/.test(h.bek.id)/* yere ya da savaşa bağlı sahne beklemez */&&!window.__yt78.izin(10))return false;const b=h.bek,e=BY[b.id];h.bek=null;if(!e||!uygun(e,b.v))return false;CTX=b.v;
 try{O.olayBaslat({id:b.id,kur:()=>duz(e)},false);Object.assign(S.olay161,{baslik:e.essiz?'Evladın':'Evinde',sahne:e.sahne?e.sahne:b.id==='h_ordu'?'cadir':b.id==='h_fisilti'||b.id==='h_sancak'?'divan':'ev',fon:(S.olay161||{}).fon||(e.sahne==='cadir'||b.id==='h_ordu'?'arka/s_isyan_cadiri.jpg':b.id==='p_teklif'?'arka/s_elci_salonu.jpg':undefined),yerAd:e.sahne?sehirAd(S.sehir):evde()&&b.id!=='h_ordu'?'Ev':sehirAd(S.sehir)});if(UI.sekme==='harem')UI.a52don=true;return true;}catch(x){S.olay161=null;if(window.console)console.error('h53',x);return false;}}
{const f=render;render=function(){let y=false;try{y=ac();}catch(e){}const r=f.apply(this,arguments);if(y)kaydet();return r;};}
window.__h53={ekle:e=>{L.push(e);kayit(e);},L,BY,H,ESU,GOR,esYer,esAl,esYolla,cYer,gonder,cagir,hazir,bosSancak,bag,gun,et};
})();
