/* ================= ADIM 135: SIRLI AŞK — lord hanımlarıyla gizli ilişki (baştan yazıldı, ekrana dağıtıldı) ================= */
(function(){
if(typeof window==='undefined'||window.__sir135)return;window.__sir135=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const SR=()=>{S.sir135=S.sir135||{w:{}};S.sir135.w=S.sir135.w||{};return S.sir135;};
const AD={osm:['Zehra','Hatice','Gülnuş','Şirin','Nigâr','Sâliha','Fahriye','Hümâ'],saf:['Gülnâz','Pervin','Nergis','Mahperi','Şirin'],kir:['Nurbike','Saadet','Hanzade','Ayşe'],ita:['Lucrezia','Isabella','Caterina','Chiara','Beatrice'],ven:['Lucrezia','Isabetta','Chiara','Paola','Cecilia'],fra:['Isabeau','Marguerite','Jeanne','Aliénor','Catherine'],alm:['Anna','Katharina','Margarethe','Elisabeth','Ursula'],mos:['Anastasia','Yelena','Marfa','Yevdokia','Irina'],leh:['Jadwiga','Barbara','Katarzyna','Zofia']};
const TIP={yalniz:{ad:'yalnız ve duygusal',m:{konus:1,hediye:.8,siir:1.5,mektup:1.4},sad:62,not:'Şiir ve mektuplara zayıf.'},
 nese:{ad:'neşeli ve cana yakın',m:{konus:1.3,hediye:1.2,siir:1,mektup:1},sad:58,not:'Sohbet ve hediyeden hoşlanır.'},
 hirsli:{ad:'hırslı ve hesaplı',m:{konus:.8,hediye:1.6,siir:.7,mektup:.9},sad:66,not:'Değerli hediyelere meyilli.'},
 dindar:{ad:'dindar ve ağırbaşlı',m:{konus:.6,hediye:.5,siir:.8,mektup:.5},sad:88,not:'Çok zor ikna olur; sabır ister.'},
 kurnaz:{ad:'kurnaz ve temkinli',m:{konus:1,hediye:1,siir:1,mektup:1},sad:70,not:'İzlerini iyi siler; ama seni de sınar.'}};
const TIPK=Object.keys(TIP);
const kul=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const lordVar=c=>{try{return CITY_EK[c]&&CITY_EK[c].lord&&sahipOf(c)!=='oyuncu';}catch(e){return false;}};
function esHan(c){if(!lordVar(c))return null;const R=SR(),L=CITY_EK[c].lord;let w=R.w[c];
 if(!w||w.lord!==L){const h=hs('sir135'+c+L),k=kul(c),pool=AD[k]||AD.osm;
  w=R.w[c]={c,lord:L,ad:pool[h%pool.length],yas:19+h%17,tip:TIPK[(h>>>3)%TIPK.length],asama:0,gonul:0,sup:0,sad:0,bul:0,mek:0,son:-99,kd:{},kor:0,cocuk:[],not:[]};
  w.sad=TIP[w.tip].sad+(h>>>7)%12;}
 return w;}
const ASAMA=['Tanımıyor','Takdim edildi','Sırdaş','Buluşmaya razı','Sevgili','Kader birliği'];
const gun=()=>S.gun;
const hit=()=>(S.beceri&&S.beceri.hitabet)||0;
function sup(w,n){const k=w.kor&&gun()<w.kor?.5:1;w.sup=cl(w.sup+n*(n>0?k:1),0,100);}
function not(w,t){w.not.unshift({g:gun(),t});w.not=w.not.slice(0,6);}
function terfi(w){const eski=w.asama;
 if(w.asama===1&&w.gonul>=25)w.asama=2;
 if(w.asama===2&&w.gonul>=(w.tip==='dindar'?70:50)&&w.mek>=2)w.asama=3;
 if(w.asama===3&&w.bul>=1)w.asama=4;
 if(w.asama===4&&w.bul>=6&&w.gonul>=85)w.asama=5;
 return w.asama>eski?` (${ASAMA[w.asama]})`:'';}
function kart(b,satir,odul){S.hikayeKart={baslik:b,satir,odul:odul||'',dugme:'Tamam'};}
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
/* ---- ARAYÜZ BÖLÜMLERİ ---- */
function bar(l,v,c){return `<div class="sk"><span>${l}</span><span class="bar"><i style="width:${v}%;background:${c}"></i></span><b>${Math.round(v)}</b></div>`;}
function lordBolum(c){const w=esHan(c);if(!w)return '';const dis=mesgul()?'disabled':'',L=CITY_EK[c];
 const gir=(typeof nam==='function'&&nam()>=1)||(S.kabulIzin&&S.kabulIzin[c]===gun());
 if(!gir)return '';
 const il=(S.lordIliski&&S.lordIliski[c])||0;
 let h=`<div class="sec"><h4>🍽 ${esc(L.unvan)} ${esc(L.lord)}’un sofrası</h4>`;
 if(w.asama===0){h+=`<p class="note">Sofrada lordun eşi yer alıyor. ${il>=15?'Lord seni sofrasına alacak kadar tanıyor.':'Lord seni henüz yakın saymıyor; sofraya oturmak için ilişkini artır (15+).'}</p>`;
  h+=il>=15&&!dis?`<div class="chips"><button class="chip" data-a="krl" data-t="sir135" data-k="takdim">🍽 Sofraya otur, hanımefendiyle tanış<small>Lord eşini sana takdim eder.</small></button></div></div>`:'</div>';return h;}
 h+=`<p class="note"><b>${esc(w.ad)}</b> · ${w.yas} yaşında · ${TIP[w.tip].ad}. ${TIP[w.tip].not} <br>Durum: <b>${ASAMA[w.asama]}</b> · son sohbet ${w.son>-90?(gun()-w.son)+' gün önce':'—'}</p>`;
 h+=bar('Gönül',w.gonul,'#e8a2b8')+(w.asama>=2?bar('Lordun şüphesi',w.sup,w.sup>=60?'#c4402e':'#a8601c'):'');
 const kd=(k,n)=>(w.kd[k]||-99)+n<=gun();
 const bek=(k,n)=>Math.max(1,(w.kd[k]||-99)+n-gun());
 let btn='',not2=[];
 if(kd('konus',1)&&!dis)btn+=`<button class="chip" data-a="krl" data-t="sir135" data-k="konus">🗣 Sofrada sohbet et<small>Herkesin gözü önünde; şüphe az artar.</small></button>`;else if(!kd('konus',1))not2.push(`Sohbet için ${bek('konus',1)} gün bekle.`);
 const st=Object.keys(S.stok||{}).filter(g=>S.stok[g]>0&&typeof MALLAR!=='undefined'&&MALLAR[g]&&!MALLAR[g].ozel);
 const gv=st.map(g=>[g,(()=>{try{return satis1(c,g);}catch(e){return 0;}})()]).sort((a,b)=>b[1]-a[1]).slice(0,2);
 if(kd('hediye',3)&&!dis)gv.forEach(([g,d])=>{btn+=`<button class="chip" data-a="krl" data-t="sir135" data-k="hediye" data-g="${g}">🎁 ${esc(MALLAR[g].ad)} armağan et<small>Değeri ${d} akçe.</small></button>`;});else if(!kd('hediye',3)&&gv.length)not2.push(`Armağan için ${bek('hediye',3)} gün bekle.`);
 const ESR=window.__eser133||[],bil=Object.keys(((S.oz133||{}).bil)||{});
 if(w.asama>=1&&!dis)bil.forEach(id=>{const e=ESR.find(x=>x.id===id);if(!e)return;btn+=`<button class="chip" data-a="krl" data-t="oz133" data-k="oku" data-id="${id}" data-h="kiz">📜 ${esc(e.ad)} oku<small>${esc(e.sair)} · ${w.asama>=1?'hanıma okursun':''}</small></button>`;});
 if(w.asama>=1&&!bil.length)not2.push('Şiir okumak için handaki ozanlardan bir şiir öğren.');
 h+=(btn?`<div class="chips">${btn}</div>`:'')+(not2.length?`<p class="note">${not2.join(' ')}</p>`:'');
 try{const G0=(S.oz133||{}).goster;if(G0&&w.asama>=1)h+=`<div class="tx"><p><b>${esc(G0.baslik)}</b></p><p class="muted"><i>${esc(G0.metin).replace(/\n/g,'<br>')}</i></p></div><div class="chips"><button class="chip" data-a="krl" data-t="oz133" data-k="kapat">✖ Kapat</button></div>`;}catch(e){}
 if(w.asama>=2)h+=`<p class="note">🕯 Gizli haberleşme ve buluşma ayarlamak için han ve arka sokaklara uğra: oradaki aracılar işini görür.</p>`;
 return h+'</div>';}
function hanBolum(c){const w=esHan(c);if(!w||w.asama<2)return '';const dis=mesgul()?'disabled':'',kd=(k,n)=>(w.kd[k]||-99)+n<=gun();
 let h=`<div class="sec"><h4>🕯 Gizli haberleşme · ${esc(w.ad)}</h4><p class="note">Handa ağzı sıkı bir haberci ve oda kiralayan hancı var. ${w.asama>=3?'Buluşmayı buradan ayarlayabilirsin.':'Önce mektuplaşıp gönlünü kazan.'}</p><div class="chips">`;
 h+=`<button class="chip" data-a="krl" data-t="sir135" data-k="mektup" ${kd('mektup',3)&&S.para>=30&&!dis?'':'disabled'}>✉ Mektup yazdır · 30 akçe<small>Haberci saraya sokulur; ele geçerse şüphe artar. 3 günde bir.</small></button>`;
 if(w.asama>=3){[['bahce','🌳 Bahçe kapısı',0,'Ücretsiz; en çok nöbetçi olan yer.',.13],['oda','🛏 Han odası · 60 akçe',60,'Sessiz ve ağzı sıkı.',.08],['kervan','🐪 Kervansaray gecesi · 40 akçe',40,'Kalabalıkta kaybolursunuz.',.10]].forEach(([k,a,f,n])=>{h+=`<button class="chip" data-a="krl" data-t="sir135" data-k="bulus" data-y="${k}" ${kd('bulus',4)&&S.para>=f&&w.gonul>=(w.tip==='dindar'?70:50)&&!dis?'':'disabled'}>${a}<small>${n} 4 günde bir.</small></button>`;});}
 h+='</div></div>';return h;}
function arkaBolum(c){const w=esHan(c);if(!w||w.asama<2)return '';const dis=mesgul()?'disabled':'';
 return `<div class="sec"><h4>🤫 Saray hizmetkârları</h4><p class="note">Sokakta hizmetkârların dilini bağlayan ve söylenti satan biri var. ${w.kor&&gun()<w.kor?'Şu an ağızlar kapalı.':''}</p><div class="chips"><button class="chip" data-a="krl" data-t="sir135" data-k="rusvet" ${S.para>=80&&!dis&&!(w.kor&&gun()<w.kor)?'':'disabled'}>💰 Hizmetkârı kayır · 80 akçe<small>14 gün şüphe yarı hızla artar, şimdi de −10.</small></button></div></div>`;}
function karakterBolum(){const R=SR(),L=Object.values(R.w).filter(w=>w.asama>=1);if(!L.length)return '';
 let h='<h4>💋 Sırlarım</h4>';L.forEach(w=>{h+=`<p class="note"><b>${esc(w.ad)}</b> · ${esc(CITIES[w.c].ad)} (${esc(w.lord)}’un eşi) · ${ASAMA[w.asama]}${w.hamile?' · 🤰 hamile':''}${w.kopar?' · ilişki bitti':''}</p>`+bar('Gönül',w.gonul,'#e8a2b8')+(w.asama>=2?bar('Şüphe',w.sup,'#a8601c'):'');
  (w.cocuk||[]).forEach((k,i)=>{const yas=Math.floor((gun()-k.dogum)/365);h+=`<div class="chips"><button class="chip" ${k.destek||S.para<200||yas>=14?'disabled':''} data-a="krl" data-t="sir135" data-k="destek" data-c="${w.c}" data-i="${i}">👶 ${esc(k.ad)} (${yas} yaş)<small>${k.destek?'Gizlice destekliyorsun':'Gizlice destek ver · 200 akçe'} · ${k.durum==='bilinir'?'sır ortaya çıktı':'sır saklı'}</small></button></div>`;});});
 return h;}
/* ---- PANEL BAĞLAMA ---- */
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(typeof h!=='string')return h;
 try{if(k==='lord'){h=h.replace(/<div class="chips"><button class="chip" data-a="salon112"[\s\S]*?<\/button><\/div>/,'');h+=lordBolum(S.sehir);}
  else if(k==='arka')h=arkaBolum(S.sehir)+h;}catch(e){if(window.console)console.error('sir135',e);}return h;}});
try{const _hh=hanHTML;hanHTML=function(){let h=_hh.apply(this,arguments);try{h+=hanBolum(S.sehir);}catch(e){}return h;};}catch(e){}
try{const _ka=karakterHTML;karakterHTML=function(){let h=_ka.apply(this,arguments);try{const b=karakterBolum();if(b){const i=h.indexOf('<h4>🩸 Ün ve korku</h4>');h=i>=0?h.slice(0,i)+b+h.slice(i):h+b;}}catch(e){}return h;};}catch(e){}
/* eski ayrı ekran: yalnız harem varsa kalsın */

/* ---- EYLEMLER ---- */
function yakala(w,ek){const c=w.c;w.sup=Math.max(w.sup,78);w.gonul=cl(w.gonul-10,0,100);S.can=Math.max(5,(S.can??100)-10);
 if(S.lordIliski)S.lordIliski[c]=cl((S.lordIliski[c]||0)-20,0,100);
 kart('Basıldınız!',[`${esc(CITY_EK[c].lord)}’un bir nöbetçisi seni ${esc(w.ad)} ile görmüş.`,'Fısıltılar saraya kadar ulaştı; lord henüz kesin bir şey bilmiyor ama gözü üzerinde.',ek||'Kimseyle konuşmadan kaçıp gittin.'],'Lord ilişkisi −20, can −10, şüphe yüksek; bir süre uzak dur.');
 not(w,'Basıldınız; lord sinirli.');}
function patlama(w){const c=w.c;w.kopar=true;w.asama=Math.min(w.asama,2);w.sup=40;S.lordIliski[c]=0;S.halkSev=cl((S.halkSev==null?50:S.halkSev)-8,0,100);S.husumet=cl((S.husumet||0)+15,0,100);
 S.can=Math.max(5,(S.can??100)-20);S.para=Math.max(0,S.para-Math.min(S.para,300));
 const cc=(w.cocuk||[]).filter(k=>k.durum==='gizli');cc.forEach(k=>k.durum='bilinir');
 kart('Sır ortaya çıktı!',[`${esc(CITY_EK[c].unvan)} ${esc(CITY_EK[c].lord)} seni ve ${esc(w.ad)}’ı bir arada gördüğünü söyleyen şahitleri toplamış.`,'Gece adamları kapına dayandı; kılıç ve söz arasında sıyrılabildin.','Hanım köşke kapatıldı; mektuplar kesildi.'+(cc.length?' Çocuğun gerçek babası söylentilerle anılıyor.':'')],'Lord ilişkisi 0, halkın gönlü −8, husumet +15, can −20, 300 akçe tazminat.');
 try{gunlukYaz('Sır ortaya çıktı: '+CITY_EK[c].lord+' sana düşman.');}catch(e){}}
function yuk(c,k,d){const w=esHan(c);if(!w)return null;const M=TIP[w.tip].m;const ml=M[k]||1;return {w,ml};}
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='sir135'))return _kt.apply(this,arguments);
 const c=S.sehir,R=SR();let m=null,chg=[];
 try{
  if(d.k==='destek'){const w=R.w[d.c],k=w&&w.cocuk[+d.i];if(k&&!k.destek&&S.para>=200){S.para-=200;k.destek=true;m=`👶 ${k.ad} için gizlice kese gönderdin; bir ebe ve bir öğretmen tutuldu.`;}}
  else {
   const w=esHan(c);if(!w||mesgul())return true;
   const M=Object.fromEntries(Object.entries(TIP[w.tip].m).map(([k,v])=>[k,v*0.5]));
   if(d.k==='takdim'){if((S.lordIliski[c]||0)<15||w.asama>0)return true;w.asama=1;w.gonul=8;w.son=gun();sup(w,1);m=`🍽 ${CITY_EK[c].lord} seni sofraya oturttu ve eşi ${w.ad}’ı takdim etti. Kadın ${TIP[w.tip].ad} biri; kibarca başını eğdi.`;chg=[['Gönül +8',true]];}
   else if(d.k==='konus'){if((w.kd.konus||-99)+1>gun())return true;w.kd.konus=gun();const p=cl(.62+hit()/600+(w.tip==='nese'?.1:0)-(w.tip==='dindar'?.2:0)-(w.kopar?.3:0),.2,.9);
    if(Math.random()<p){const n=Math.round((3+Math.random()*4)*M.konus*(w.kopar?.5:1));w.gonul=cl(w.gonul+n,0,100);w.son=gun();sup(w,1);m=`🗣 ${w.ad} ile sofrada sohbet ettin; ${rnd(['sana güldü','gözlerini kaçırdı','şiir hakkında konuştunuz','yöre hikâyelerini anlattı'])}.`;chg=[['Gönül +'+n,true]];m+=terfi(w);}
    else{w.gonul=cl(w.gonul-1,0,100);sup(w,2);m=`${w.ad} çekingen kaldı; lordun bakışı üzerinde.`;chg=[['Gönül −1',false]];}}
   else if(d.k==='hediye'){if((w.kd.hediye||-99)+3>gun())return true;const g=d.g;if(!(S.stok[g]>0))return true;const v=satis1(c,g);S.stok[g]--;w.kd.hediye=gun();
    const p=cl(.7+v/1500-(w.tip==='dindar'?.25:0),.2,.95);
    if(Math.random()<p){const n=Math.round(cl(4+v/60,4,14)*M.hediye);w.gonul=cl(w.gonul+n,0,100);w.son=gun();sup(w,3);m=`🎁 ${MALLAR[g].ad} armağanı ${w.ad}’a ulaştı; ${w.tip==='hirsli'?'değerini bildi':'gülümsedi'}.`;chg=[['Gönül +'+n,true]];m+=terfi(w);}
    else{sup(w,5);w.gonul=cl(w.gonul-2,0,100);m=`🎁 ${w.ad} armağanı geri çevirdi; “Lordumun gözü var” dedi.`;chg=[['Şüphe +5',false]];}}
   else if(d.k==='mektup'){if(w.asama<2||(w.kd.mektup||-99)+3>gun()||S.para<30)return true;S.para-=30;w.kd.mektup=gun();
    if(Math.random()<.08+w.sup/400){sup(w,20);w.gonul=cl(w.gonul-5,0,100);m='✉ Mektup ele geçirildi! Hizmetkâr kâğıdı lorda götürdü; dil dökerek yırttın ama şüphe büyüdü.';chg=[['Şüphe +20',false],['Gönül −5',false]];not(w,'Mektup ele geçti.');}
    else{const n=Math.round((5+Math.random()*3)*M.mektup);w.gonul=cl(w.gonul+n,0,100);w.mek++;w.son=gun();sup(w,4);m=`✉ ${w.ad}’tan cevap geldi: ${rnd(['“Bahçedeki gülün kokusu hâlâ aklımda.”','“Seni düşünmekten uyuyamıyorum.”','“Lord bu hafta meşgul; yazmaya devam et.”'])}`;chg=[['Gönül +'+n,true]];m+=terfi(w);}}
   else if(d.k==='rusvet'){if(S.para<80||(w.kor&&gun()<w.kor))return true;S.para-=80;w.kor=gun()+14;sup(w,-10);m='💰 Hizmetkârın cebi doldu; iki hafta ağzını açmayacak.';chg=[['Şüphe −10',true]];}
   else if(d.k==='bulus'){if(w.asama<3||(w.kd.bulus||-99)+4>gun())return true;const Y={bahce:[0,.13,'bahçe kapısında'],oda:[60,.08,'han odasında'],kervan:[40,.10,'kervansarayın gölgesinde']}[d.y||'bahce'];if(!Y||S.para<Y[0])return true;
    S.para-=Y[0];w.kd.bulus=gun();let p=Y[1]+w.sup/250-(w.kor&&gun()<w.kor?.06:0)+(w.tip==='kurnaz'?-.05:0)-(w.firsat&&gun()<=w.firsat?.08:0);p=cl(p,.03,.7);
    if(Math.random()<p){yakala(w);m=null;}
    else{w.bul++;w.gonul=cl(w.gonul+4,0,100);w.son=gun();sup(w,10);m=`🌙 ${Y[2]} ${w.ad} ile gizlice buluştun. ${rnd(['Rüzgâr mum alevini oynattı.','Uzaktan bir bekçi öksürdü, nefesinizi tuttunuz.','Sabaha karşı ayrıldınız.'])}`;chg=[['Gönül +4',true],['Şüphe +10',false]];m+=terfi(w);
     if(!w.hamile&&w.bul>=2&&Math.random()<cl(.05+w.bul*.015,.05,.15)){w.hamile={gun:gun(),haber:false};}}}
  }
 }catch(e){if(window.console)console.error('sir135',e);}
 if(m){S.son={metin:m,chg};}
 kaydet();render();return true;};
/* ozan entegrasyonu */
window.__sir135={siir:function(c,n){const w=esHan(c);if(!w||w.asama<1)return null;const g=Math.round(n*TIP[w.tip].m.siir*0.5);w.gonul=cl(w.gonul+g,0,100);w.son=gun();sup(w,2);terfi(w);return {ad:w.ad,n:g};}};
/* ---- HAFTALIK/GÜNLÜK OLAYLAR ---- */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const R=SR();
 Object.keys(R.w).forEach(c=>{const w=R.w[c];if(!w||w.asama<1)return;
  /* hamilelik */
  if(w.hamile){if(!w.hamile.haber&&gun()-w.hamile.gun>=28){w.hamile.haber=true;kart(esc(w.ad)+' bir haber gönderdi',['Gizli bir mektup: “Gönlümde seninle bir can taşıyorum.”','Lordun kendi çocuğu sanması için sessiz kalacak; ama sır ağırlaşıyor.'],'Doğuma kadar yaklaşık 8 ay var.');not(w,'Hamile olduğunu bildirdi.');}
   if(gun()-w.hamile.gun>=270){const cins=Math.random()<.5?'k':'e';let ad;try{ad=adSec(kul(c),cins);}catch(x){ad=rnd(AD[kul(c)]||AD.osm);}w.cocuk.push({id:'sc'+gun()+c,ad,cins,dogum:gun(),durum:'gizli',destek:false});w.hamile=null;const lordBilir=Math.random()<w.sup/150;if(lordBilir)sup(w,20);
    kart('Bir bebek doğdu',[`${esc(w.ad)} ${esc(ad)} adında bir ${cins==='k'?'kız':'oğlan'} doğurdu.`,lordBilir?'Lord bebeğe uzun uzun bakmış; kaşları çatık.':'Lord çocuğu kendisinin sanıyor ve sevinçli.','Gerçek yalnız ikinizde: Karakter ekranından “Sırlarım”da gizlice destek verebilirsin.'],lordBilir?'Şüphe +20':'');}}
  /* yıllık benzerlik ve 14 yaş */
  (w.cocuk||[]).forEach(k=>{const yas=(gun()-k.dogum)/365;
   if(gun()%365===0&&k.durum==='gizli'&&Math.random()<.06){sup(w,15);try{gunlukYaz('Saray, '+k.ad+'’ın yüzünün kime benzediğini konuşuyor.');}catch(e){}}
   if(!k.on&&yas>=14){k.on=true;if(k.destek){S.cocuklar=S.cocuklar||[];S.cocuklar.push({id:k.id,ad:k.ad,cins:k.cins,dogum:k.dogum,anne:w.ad});kart(k.ad+' sana geldi',[`${esc(k.ad)} on dört yaşına bastı. Gizli desteğin sayesinde okuma yazma öğrendi, kılıç tutmayı biliyor.`,'Gerçeği öğrendi ve sana geldi.'],'Çocuğun hanene katıldı.');}
    else kart(k.ad+' hakkında',[`${esc(k.ad)} on dört yaşına bastı; seni hiç tanımadan büyüdü.`,'Desteksiz kalan çocuğun kaderi lordun sarayında geçiyor.'],'');}});
  /* haftalık */
  if(gun()%7===2){
   sup(w,-3);
   if(w.asama>=2&&w.gonul>=40&&Math.random()<.25){w.firsat=gun()+3;const m=`✉ ${w.ad}’tan haber: lord bu hafta ava çıkıyor; ${rnd(['bahçe kapısı açık kalacak','nöbetçiler gevşek olacak'])}. (3 gün buluşma riski düşük)`;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:gun(),m});try{toast(m.slice(0,70));}catch(e){}}
   if(w.sup>=60&&w.sup<85&&Math.random()<.4){S.lordIliski[c]=cl((S.lordIliski[c]||0)-5,0,100);const m='🤫 '+CITY_EK[c].lord+' saray fısıltılarını duydu; sana soğuk davranıyor. (Lord ilişkisi −5)';S.raporlar.unshift({gun:gun(),m});try{toast(m.slice(0,70));}catch(e){}}
   if(w.sup>=85&&Math.random()<.5)patlama(w);
   if(w.gonul>0&&w.son>-90&&gun()-w.son>60)w.gonul=Math.max(0,w.gonul-2);}
 });}catch(e){if(window.console)console.error('sir135g',e);}return r;};}catch(e){}
})();

/* ADIM 136: eski kaydı bir kez sil (yeni sürümle uyumsuz kayıt yüzünden yenilikler görünmüyordu) */
(function(){try{if(typeof localStorage==='undefined')return;
 if(localStorage.getItem('ta_build')==='b136')return;
 ['tg_yeni_save','tg_yeni_yedek','tg_onceki'].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});
 for(let i=0;i<30;i++){try{localStorage.removeItem('tg_slot_'+i);}catch(e){}}
 localStorage.setItem('ta_build','b136');
}catch(e){}})();
