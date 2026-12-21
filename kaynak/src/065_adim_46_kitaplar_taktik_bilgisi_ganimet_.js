/* ================= ADIM 46: KİTAPLAR, TAKTİK BİLGİSİ, GANİMET, TURNUVA ÖDÜL/BAHİS/İLİŞKİ, HUZURDA SİYASET ================= */
const KITAPLAR={
 vegetius:{ad:'Askerlik Sanatı',yazar:'Vegetius',b:{taktik:60},gun:4,f:220,kul:['alm','ven','ita','fra','leh'],ik:'📕'},
 makyavel:{ad:'Savaş Sanatı (1521)',yazar:'Machiavelli',b:{taktik:90},gun:5,f:380,kul:['ven','ita','fra'],ik:'📘'},
 taktika:{ad:'Taktika',yazar:'İmparator Leon',b:{taktik:50},gun:4,f:240,kul:['osm','ven','mos'],ik:'📗'},
 iskender:{ad:'İskendernâme',yazar:'Ahmedî',b:{taktik:25,hitabet:15},gun:3,f:140,kul:['osm','saf','kir'],ik:'📙'},
 tevarih:{ad:'Tevârîh-i Âl-i Osman',yazar:'Âşıkpaşazâde',b:{bilgi:40,taktik:20},gun:4,f:180,kul:['osm'],ik:'📜'},
 kabus:{ad:'Kâbusnâme',yazar:'Keykâvus',b:{hitabet:40},gun:3,f:120,kul:['osm','saf','kir'],ik:'📒'},
 siyasetname:{ad:'Siyasetnâme',yazar:'Nizâmülmülk',b:{siyaset:60},gun:4,f:260,kul:['osm','saf'],ik:'📕'},
 kutadgu:{ad:'Kutadgu Bilig',yazar:'Yusuf Has Hâcib',b:{siyaset:40,bilgi:20},gun:4,f:200,kul:['osm','kir','saf'],ik:'📗'},
 mukaddime:{ad:'Mukaddime',yazar:'İbn Haldun',b:{siyaset:40,bilgi:40},gun:6,f:420,kul:['osm','saf'],ik:'📘'},
 bahriye:{ad:'Kitâb-ı Bahriye',yazar:'Pîrî Reis',b:{bilgi:60},gun:5,f:300,kul:['osm','ven'],ik:'🗺'},
 pacioli:{ad:'Summa de Arithmetica',yazar:'Luca Pacioli',b:{ticaret:60},gun:4,f:260,kul:['ven','ita','alm','fra'],ik:'📒'},
 furusiyye:{ad:'Furûsiyye Risalesi',yazar:'Memlûk binicileri',b:{binicilik:50,dovus:20},gun:4,f:220,kul:['osm','kir','saf'],ik:'📙'},
 prens:{ad:'Hükümdar (Il Principe)',yazar:'Machiavelli',b:{siyaset:70},gun:4,f:340,kul:['ven','ita','fra','alm'],ik:'📕'}};
for(const k in KITAPLAR)KITAPLAR[k].f=Math.round(KITAPLAR[k].f*2.2);
function sahafKitaplari(c){const kul=SEHIR_KULTUR(c),d=Math.floor(S.gun/75);return Object.keys(KITAPLAR).filter(k=>KITAPLAR[k].kul.includes(kul)&&hsh(c+k+d)%100<(KITAPLAR[k].f>=700?14:24)).slice(0,2);}
function kitapNot(K){return Object.entries(K.b).map(([k,v])=>`${SKAD(k)} +${v}`).join(', ');}
function sahafHTML(){const c=S.sehir,mesgul=!!S.aktif;S.kitaplar=S.kitaplar||[];S.okunan=S.okunan||[];const L=sahafKitaplari(c);
 const satir=k=>{const K=KITAPLAR[k],var_=S.kitaplar.includes(k),ok=S.okunan.includes(k);if(!K)return "";return `<div class="kitap"><span class="kik">${K.ik}</span><span><b>${K.ad}</b><small>${K.yazar} · ${kitapNot(K)} · ${K.gun} günde okunur</small></span>${ok?'<span class="tag">okundu</span>':var_?`<button class="mini" data-a="kitapOku" data-k="${k}" ${mesgul?'disabled':''}>📖 Oku</button>`:`<button class="mini" data-a="kitapAl" data-k="${k}" ${S.para>=K.f&&!mesgul?'':'disabled'}>${K.f} akçe</button>`}</div>`;};
 const benim=S.kitaplar.filter(k=>!S.okunan.includes(k)&&!L.includes(k));
 return `<div class="tx"><p>Sahafın tozlu raflarında elyazması kitaplar. Taktik, siyaset ve hitabet ancak okuyarak ya da bir ustadan ders alarak öğrenilir; savaş meydanı ancak bildiğini pekiştirir.</p></div><div class="sec">${L.length?L.map(satir).join(''):'<p class="note">Sahafın rafları bu sefer boş. Değerli yazma eserler çok nadir bulunur; bir ay sonra ya da başka şehirde dene. Âlimler ve hükümdarlar bazen kitap hediye eder.</p>'}</div>${benim.length?`<div class="sec"><h4>📚 Okunmamış kitapların</h4>${benim.map(satir).join('')}</div>`:''}`;}
function kitapBitir(k){const K=KITAPLAR[k];S.okunan=S.okunan||[];if(!S.okunan.includes(k))S.okunan.push(k);for(const b in K.b)beceriArt(b,K.b[b]);enerjiYenile(30);return `${K.yazar}, ${K.ad} kitabını bitirdin: ${kitapNot(K)}.`;}
/* taktik bilgisi savaşta */
const EMIR_TAKTIK={kalkan:0,merkez:0,okcu:30,kanat:80,yedek:50,pusu:120};
function savasNiyetDogruluk(){return Math.min(0.95,0.5+S.beceri.taktik/1000*0.9+(S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme')?0.05:0)+(S.savas&&S.savas.ogr?1:0));}
function niyetKor(sv){return S.beceri.taktik<40&&!(sv&&sv.ogr);}
/* ganimet */
function ganimetUret(n){const L=[];const r=()=>Math.random();
 const sil=Math.min(4,Math.floor(n/10)+(r()<0.5?1:0));for(let i=0;i<sil;i++){const t=rnd(['kilic','balta','mizrak','pala','gurz','yay']);const w={t,q:Math.round(18+r()*35)};S.kiliclar.push(w);L.push(`🗡 ${silahAd(w)}`);}
 if(r()<Math.min(0.9,0.25+n/40)){const z=rnd(['deribas','kece','migfer','zincir'].filter(k=>ZIRHLAR[k]));if(z){S.canta.push(z);L.push(`🛡 ${ZIRHLAR[z].ad}`);}}
 const at=Math.floor(n/15)+(r()<0.3?1:0);if(at){S.stok.binek=(S.stok.binek||0)+at;L.push(`🐎 ${at} binek atı`);}
 const mal=rnd(['deri','kumas','sarap','tuz','yun'].filter(g=>MALLAR[g]));const mn=Math.max(1,Math.round(n/6));S.stok[mal]=(S.stok[mal]||0)+mn;maliyetEkle(mal,mn,0);L.push(`${MALLAR[mal].ad} ×${mn}`);
 if(n>=30&&r()<0.35){S.stok.mucevher=(S.stok.mucevher||0)+1;L.push('💎 Mücevher');}
 return L;}
/* turnuva ödülleri ve bahis */
const TRN_ODUL={para:{ad:'ağır bir kese',i:'💰'},at:{ad:'cins bir Arap atı',i:'🐎'},zirh:{ad:'işlemeli zırh',i:'🛡'},silah:{ad:'usta işi kılıç',i:'⚔'},mucevher:{ad:'mücevher kakmalı kupa',i:'💎'}};
function trnOdulTur(t){return Object.keys(TRN_ODUL)[hsh('odul'+t.c+t.d)%5];}
function trnOdulVer(t,b){const tr=trnOdulTur(t);let m;
 if(tr==='para'){const p=60*b;S.para+=p;m=`${p} akçelik ağır bir kese`;}
 else if(tr==='at'){S.stok.binek=(S.stok.binek||0)+1;S.para+=30*b;m=`cins bir Arap atı ve ${30*b} akçe`;}
 else if(tr==='zirh'){const z=b>=3?'zincir':'migfer';S.canta.push(z);S.para+=30*b;m=`${ZIRHLAR[z].ad} ve ${30*b} akçe`;}
 else if(tr==='silah'){const w={t:rnd(['kilic','pala','yatagan']),q:72+Math.floor(Math.random()*20)};S.kiliclar.push(w);S.para+=30*b;m=`${silahAd(w)} ve ${30*b} akçe`;}
 else{S.stok.mucevher=(S.stok.mucevher||0)+2;S.para+=30*b;m=`mücevher kakmalı bir kupa (2 mücevher) ve ${30*b} akçe`;}
 return m;}
const BAHIS_ORAN=[1.3,1.5,1.8];
function bahisHTML(){const T=S.turnuva;if(!T||T.bitti)return '';const o=BAHIS_ORAN[T.tur];
 return T.bahis?`<p class="note">🎲 Bu tura kendine ${T.bahis} akçe yatırdın (kazanırsan ${Math.round(T.bahis*o)}).</p>`:`<div class="chips bahis">${[20,50,100].map(n=>`<button class="chip" data-a="bahis" data-n="${n}" ${S.para>=n?'':'disabled'}>🎲 Kendine ${n} akçe yatır<small>kazanırsan ${Math.round(n*o)} · oran ×${o}</small></button>`).join('')}</div>`;}
function bahisSonuc(z){const T=S.turnuva;if(!T||!T.bahis)return '';const b=T.bahis;T.bahis=0;if(z){const p=Math.round(b*BAHIS_ORAN[T.tur]);S.para+=p;return ` Bahisçiden ${p} akçe aldın.`;}return ` Bahse yatırdığın ${b} akçe gitti.`;}
function turnuvaIliski(c,final){S.lordIliski[c]=clamp((S.lordIliski[c]||0)+(final?12:4),0,100);if(final){S.taninan=S.taninan||{};S.taninan[c]=S.gun;(S.kisiler||[]).filter(k=>k.sehir===c).forEach(k=>{k.gonul=clamp((k.gonul||0)+(k.id===S.turnuvaAdak?25:6),0,100);});}}
/* huzurda siyaset */
function huzurSoru(c){const ak0=(S.akis||[]).find(x=>x.t!=='oyuncu'&&S.gun-x.gun<40&&x.m&&x.m.length<140);const K0=komsular(c).filter(k=>!DENIZ_YOL.includes(yolAnahtar(c,k)));const tip=rnd(['pahali','pahali'].concat(K0.length>=3?['yol','yol']:[],ak0?['dunya']:[]));let soru,sec=[];
 if(tip==='pahali'){const L=Object.keys(MALLAR).filter(g=>MALLAR[g].kat==='yemek'||MALLAR[g].kat==='ham').map(g=>[g,fiyat(c,g)/MALLAR[g].b]).sort((a,b)=>b[1]-a[1]);
  soru='"Halk çarşıdan şikâyetçi. Söyle bakalım, en çok neyin pahalılığından yakınıyorlar?"';const d=L[0][0];const y=L.slice(-6).map(x=>x[0]).sort(()=>Math.random()-0.5).slice(0,2);
  sec=[{m:`${MALLAR[d].ad} çok pahalandı, efendim.`,d:true},...y.map(g=>({m:`${MALLAR[g].ad} fiyatından yakınıyorlar.`,d:false}))];}
 else if(tip==='yol'){const K=komsular(c).filter(k=>!DENIZ_YOL.includes(yolAnahtar(c,k)));const h=K.filter(k=>yolHaydutlu(c,k));
  soru='"Kervanlar tedirgin. Yollarda ne duydun? Hangi yol tehlikeli?"';const d=h[0];const y=K.filter(k=>k!==d).slice(0,2);
  sec=d?[{m:`${CITIES[d].ad} yolunda haydutlar pusuda.`,d:true},...y.map(k=>({m:`${CITIES[k].ad} yolu tehlikeli.`,d:false}))]:[{m:'Yollar şimdilik güvenli, efendim.',d:true},...y.map(k=>({m:`${CITIES[k].ad} yolu haydut dolu.`,d:false}))];}
 else{const ak=ak0;soru='"Uzak memleketlerden ne haber? Dünyada neler oluyor?"';
  const sahte=[`Venedik ile Osmanlı arasında barış imzalandı.`,`Moskova'da çar öldü, taht boş kaldı.`,`Kırım hanı İran'a sefere çıktı.`,`Viyana'yı veba kırıp geçiyor.`,`Fransa kralı Alman imparatoruyla ittifak yaptı.`].sort(()=>Math.random()-0.5).slice(0,2);
  sec=[{m:ak.m.replace(/<[^>]+>/g,''),d:true},...sahte.map(m=>({m,d:false}))];}
 return {c,tip,soru,sec:sec.sort(()=>Math.random()-0.5)};}
function huzurBiliyor(c,tip){const g=S.gun;return (tip==='pahali'&&S.fiyatDefteri&&S.fiyatDefteri[c]&&g-S.fiyatDefteri[c].gun<=3)||((tip==='yol'||tip==='dunya')&&((S.hanciGun&&g-(S.hanciGun[c]??-99)<=7)||(S.sohbetGun&&g-(S.sohbetGun[c]??-99)<=7)));}
function huzurHTML(){const H=S.huzur,c=S.sehir;if(!H||H.c!==c)return '';const sy=S.beceri.siyaset,bil=huzurBiliyor(c,H.tip);
 let sec=H.sec.map((x,i)=>({...x,i}));if(sy>=60&&!H.cevap){const y=sec.find(x=>!x.d);sec=sec.filter(x=>x!==y);}
 const ipucu=!H.cevap&&(sy>=150||bil);
 return `<div class="sec huzur">${diyalogHTML(portre({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:H.cevap?(H.cevap.d?'mutlu':'kizgin'):'notr',konusuyor:true,uid:'hz'}),CITY_EK[c].lord,CITY_EK[c].unvan,H.cevap?esc(H.cevap.tepki):H.soru,'o')}
 ${H.cevap?`<div class="chips"><button class="go" data-a="huzurKapat">Huzurdan çekil</button></div>`:`<p class="note">${bil?'💡 Halkın durumunu biliyorsun; doğru cevap belli.':'⚠ Şehrin derdini bilmiyorsun. Önce pazara, hancıya ya da tüccara uğrasaydın emin olurdun; yanlış söz ilişkini bozar.'}${sy>=60?' · Siyaset becerin bir yanlışı eledi.':''}</p><div class="chips">${sec.map(x=>`<button class="chip ${ipucu&&x.d?'ipucu':''}" data-a="huzurCevap" data-i="${x.i}">💬 ${esc(x.m)}</button>`).join('')}</div>`}</div>`;}
function huzurCevap(i){const H=S.huzur,c=S.sehir;const x=H.sec[i];if(!x||H.cevap)return;S.kabulGun[c]=S.gun;
 if(x.d){const n=6+Math.round(kiyHit()/4);S.lordIliski[c]=clamp((S.lordIliski[c]||0)+n,0,100);kazan('siyaset',12);itibarEkle(3);H.cevap={d:true,tepki:`"Doğru söylüyorsun. Gözün kulağın açık, bu iyi." (İlişki +${n})`};}
 else{S.lordIliski[c]=clamp((S.lordIliski[c]||0)-4,0,100);kazan('siyaset',3);H.cevap={d:false,tepki:'"Halkın derdini bilmeyen bana nasıl yol gösterecek? Boş laflarla vaktimi alma." (İlişki −4)'};}}

/* ---- savaşta kendin: arkada okçu ya da önde çarpışma ---- */
function yayVar(){const w=S.donanim&&S.donanim.silah;return !!((w&&['yay','arbalet'].includes(w.t))||S.kiliclar.some(x=>x&&['yay','arbalet'].includes(x.t)));}
function yayGuc(){const L=[S.donanim&&S.donanim.silah,...S.kiliclar].filter(x=>x&&['yay','arbalet'].includes(x.t));return L.length?Math.max(...L.map(x=>x.q||30)):0;}
function okHedefYeni(){const w=Math.round(clamp(11+S.beceri.dovus/45+yayGuc()/12,11,30));return {x:Math.round(4+Math.random()*(92-w)),w};}
function kendinSec(v){const sv=S.savas;if(!sv||sv.tur>0||sv.bitti)return;
 if(v!=='0'&&enerji()<20&&!sv.ogr){toast('Çok yorgunsun; bu savaşta ancak çadırdan yönetebilirsin.');return;}
 if(v==='2'&&!yayVar()){toast('Yayın yok. Demirciden ya da ganimetten bir yay edin.');return;}
 sv.kendin=v==='1';sv.okcuBen=v==='2';sv.okHak=sv.okcuBen?3:0;sv.okHedef=sv.okcuBen?okHedefYeni():null;sv.okSon=null;}
function savasSonKontrol(){const sv=S.savas;if(!sv||sv.bitti)return;
 if(sv.dusman.sayi<=0)return savasBitir('zafer');
 if(sv.dmoral<=18){sv.kayit.push(`Düşmanın morali çöktü; kalan ${sv.dusman.sayi} kişi silahını atıp kaçtı!`);return savasBitir('zafer');}}
function okAt(pos){const sv=S.savas;if(!sv||sv.bitti||!sv.okcuBen||sv.faz!=='sec'||!(sv.okHak>0))return;
 sv.okHak--;const H=sv.okHedef||okHedefYeni();if(pos==null||isNaN(pos))pos=Math.random()*100;
 const uz=Math.abs(pos-(H.x+H.w/2));let m,olu=0;
 if(uz<=H.w*0.2){olu=yayGuc()>=55?2:1;m=olu>1?'🎯 Tam isabet! Ok birini delip arkasındakini de düşürdü.':'🎯 Tam isabet! Bir düşman yere yığıldı.';}
 else if(uz<=H.w/2){olu=1;m='🏹 İsabet! Bir düşman yaralanıp saftan düştü.';}
 else m=rnd(['Ok bir kalkana saplandı.','Ok başlarının üstünden geçti.','Rüzgâr oku saptırdı.','Az kaldı! Ok toprağa gömüldü.']);
 olu=Math.min(olu,sv.dusman.sayi);sv.dusman.sayi-=olu;
 if(olu){sv.benOldurdum=(sv.benOldurdum||0)+olu;sv.dmoral=clamp(sv.dmoral-3*olu,0,100);S.asker.moral=clamp(S.asker.moral+1,0,100);kazan('dovus',3);sv.kayit.push(`Kendi okunla ${olu} düşman düşürdün.`);}
 sv.okSon={m,iyi:olu>0,id:(sv.okSon?sv.okSon.id:0)+1,pos:Math.round(pos)};sv.okHedef=okHedefYeni();
 savasSonKontrol();}
function meydanDuello(){const sv=S.savas;if(!sv||sv.bitti||!sv.kendin||sv.faz!=='sec'||sv.duelTur===sv.tur)return;sv.duelTur=sv.tur;
 const n=clamp(Math.round(sv.dusman.sayi/8)+2,2,4);
 duelloBaslat({tip:'meydan',ad:`${sv.dusman.ad} · ${n} nefer`,hasar:10+Math.min(10,Math.round(sv.ilk/8)),sure:3.1,ek:0,kul:'osm'});
 const d=S.duello;d.kalan=d.gerek=d.silahsiz?n*2:n;d.can=Math.max(10,Math.round(d.canMax*clamp((S.can??100)/100,0.3,1)));d.meydanN=n;}
function meydanSonuc(z,d){const sv=S.savas;if(!sv)return '';const vur=d.gerek-Math.max(0,d.kalan),olu=Math.min(sv.dusman.sayi,d.silahsiz?Math.floor(vur/2):vur);
 sv.dusman.sayi-=olu;sv.benOldurdum=(sv.benOldurdum||0)+olu;
 const kayip=Math.round((d.canMax-Math.max(0,d.can))/d.canMax*55);S.can=clamp((S.can??100)-kayip,5,100);let m;
 if(z){sv.dmoral=clamp(sv.dmoral-6-olu*3,0,100);S.asker.moral=clamp(S.asker.moral+6,0,100);kazan('dovus',10);m=`Saflara daldın ve ${olu} düşmanı kendi elinle devirdin! Askerlerin naralar atıyor.`;}
 else{sv.yarali=true;sv.kendin=false;S.asker.moral=clamp(S.asker.moral-6,0,100);kazan('dovus',4);m=`${olu?olu+' düşman devirdin ama ':''}ağır yara aldın; adamların seni saflardan çekip çadıra taşıdı.`;}
 sv.kayit.push(m);savasSonKontrol();return m;}
/* ---- savaş ekranı (taktik kilitleri, kişisel çarpışma) ---- */
function savasTamHTML(){const sv=S.savas,A=ARAZI[sv.arazi||'ova'],kesif=S.beceri.izsurme>=100||S.yoldas.some(y=>y.uzm==='izsurme');const tk=S.beceri.taktik,kilit=k=>!sv.ogr&&(EMIR_TAKTIK[k]||0)>tk;
 const ds=kesif||sv.ogr?sv.dusman.sayi:'~'+Math.round(sv.dusman.sayi/5)*5;const p=kazanmaOrani(sv);const son=sv.faz==='sonuc'?sv.son:null;
 const bar=(v,c)=>`<span class="bar"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></span>`;
 const N=DNIYET[sv.gorunen||sv.niyet];
 const ust=`<div class="svust"><div><b>🛡 Sen · ${Math.floor(S.asker.sayi)}</b>${bar(S.asker.moral,S.asker.moral<30?'var(--red)':'#5a9ad8')}<small>moral ${Math.round(S.asker.moral)}</small></div><div class="svoran"><b>%${p}</b><small>kazanma</small></div><div><b>${esc(sv.dusman.ad)} · ${ds} ⚔</b>${bar(sv.dmoral,sv.dmoral<30?'#e8c25a':'#c0502a')}<small>moral ${Math.round(sv.dmoral)} · 18'de bozulur</small></div></div>`;
 const niyet=son?`<div class="dmesaj ${son.iyi?'vur':son.kotu?'yedi':'bos'}">${esc(son.metin)}</div>`:niyetKor(sv)?`<div class="svniyet kor"><span class="svni">❓</span><span>Düşmanın ne yapacağını kestiremiyorsun.<em>Niyet okumak için taktik 40 gerek (şimdi ${tk}). Sahaftan kitap al ya da arenada ders al.</em></span></div>`:`<div class="svniyet"><span class="svni">${N.i}</span><span>Düşman <b>${N.ad}</b>${sv.kesin?'':' <em>(keşfin kesin değil)</em>'}</span></div>`;
 const koc=sv.ogr?`<div class="kocbar">🎓 Düşmanın niyetine karşı gelen emri seç: hücuma 🛡 kalkan, oka 🐎 süvari, dolanana ⚔ merkez, siperdekine 🏹 ok. Parlayan düğme doğru karşılık.</div>`:'';
 const sahne=`<div class="svsahne ${son?'sars a-'+(son.iyi?'vur':son.kotu?'yedi':'takas'):''}" data-k="${son?son.id:''}">${savasAlaniSVG(sv,true)}${son?`<b class="dsayi vur" style="left:72%">−${son.dk}</b><b class="dsayi yedi" style="left:28%;top:40%">−${son.bk}</b>`:''}${sv.okSon&&!son?`<b class="dsayi ${sv.okSon.iyi?'vur':'bos'} okucus" style="left:${clamp(sv.okSon.pos,10,90)}%" data-k="${sv.okSon.id}">${sv.okSon.iyi?'🎯':'✕'}</b>`:''}</div>`;
 const yorgun=enerji()<20&&!sv.ogr,yay=yayVar();
 const ilk=sv.tur===0?`<div class="seg svkendin"><button class="${!sv.kendin&&!sv.okcuBen?'on':''}" data-a="kendin" data-v="0">⛺ Çadırdan</button><button class="${sv.okcuBen?'on':''}" data-a="kendin" data-v="2" ${yay&&!yorgun?'':'disabled'}>🏹 Arkada okçu${!yay?'<small>yay yok</small>':''}</button><button class="${sv.kendin?'on':''}" data-a="kendin" data-v="1" ${yorgun?'disabled':''}>⚔ Önde savaş</button></div>${yorgun?'<p class="svnot">⚡ Yorgunsun; ancak çadırdan yönetebilirsin.</p>':(sv.kendin||sv.okcuBen)&&!sv.ogr?'<p class="svnot">⚡ Kendin savaşmak 20 enerji harcar.</p>':''}`:'';
 let kisi='';
 if(!son&&sv.okcuBen&&sv.okHak>0){const H=sv.okHedef||(sv.okHedef=okHedefYeni());const hiz=(1.5-Math.min(0.5,S.beceri.dovus/1200)).toFixed(2);
  kisi=`<div class="okmini"><div class="okbar"><i class="okhedef" style="left:${H.x}%;width:${H.w}%"><b></b></i><i class="okisaret" style="animation-duration:${hiz}s;animation-delay:-${(Math.random()*1.4).toFixed(2)}s"></i></div><button class="okbtn" data-a="okAt">🏹 Bırak<small>${sv.okHak} ok</small></button></div>${sv.okSon?`<p class="oksonuc ${sv.okSon.iyi?'iyi':''}">${esc(sv.okSon.m)}</p>`:'<p class="oksonuc">Nişangâh altın bölgedeyken bırak; ortası tam isabet.</p>'}`;}
 else if(!son&&sv.okcuBen&&sv.okSon)kisi=`<p class="oksonuc ${sv.okSon.iyi?'iyi':''}">${esc(sv.okSon.m)} Okların bitti; emrini ver.</p>`;
 else if(!son&&sv.kendin&&sv.duelTur!==sv.tur)kisi=`<button class="chip meydanbtn" data-a="meydan">⚔ Saflara dal: karşına çıkanlarla göğüs göğüse<small>Her darbe bir düşman düşürür. Yenilirsen yaralanırsın.</small></button>`;
 const btn=`<div class="svbtn">${EMIR2.map(e=>{const kl=kilit(e.k);return `<button class="${sv.ogr&&!son&&DOGRU_KARSI[sv.niyet]===e.k?'ipucu':''} ${kl?'kilitli':''}" data-a="emir2" data-k="${e.k}" ${kl?'disabled':''}><b>${kl?'🔒':e.i}</b>${e.ad}<small>${kl?'taktik '+EMIR_TAKTIK[e.k]+' gerek':e.not}</small></button>`;}).join('')}</div>
 <div class="svek">${!sv.yedek?`<button class="chip" data-a="emir2" data-k="yedek" ${kilit('yedek')?'disabled':''}>🎺 Yedeği sür<small>${kilit('yedek')?'🔒 taktik 50':'bir kez, +%35'}</small></button>`:''}${sv.arazi==='orman'&&sv.tur===0?`<button class="chip" data-a="emir2" data-k="pusu" ${kilit('pusu')?'disabled':''}>🌲 Pusu<small>${kilit('pusu')?'🔒 taktik 120':'+%60'}</small></button>`:''}<button class="chip exit" data-a="emir2" data-k="cek">🏳 Geri çekil<small>%15 kayıp</small></button></div>`;
 return `<div class="duelfs svfs">${fsArka('savas')}${ust}${koc}${niyet}${sahne}<div class="svalt"><span>${A.ik} ${A.ad} · tur ${Math.min(sv.tur+1,sv.max)}/${sv.max}</span><span>${Object.keys(S.ordu).filter(t=>S.ordu[t]>0).map(t=>ASKERLER[t].ik+S.ordu[t]).join(' ')}</span></div>${ilk}${kisi}${btn}</div>`;}
function savasSonTamHTML(){const sv=S.savas;const bs={zafer:'⚔ Zafer!',yenilgi:'Yenilgi',cekildi:'Geri çekildin',bozgun:'Bozgun!'}[sv.sonuc];
 const gn=sv.sonuc==='zafer'?`<div class="ganimet"><h4>🎁 Ganimet</h4><div class="gnl"><span>💰 ${sv.ganimet} akçe</span>${(sv.loot||[]).map(x=>`<span>${esc(x)}</span>`).join('')}${sv.esir?`<span>⛓ ${sv.esir} esir</span>`:''}<span>⭐ nam +${sv.itibar}</span></div></div>`:'';
 return `<div class="duelfs svfs">${fsArka('savas')}<div class="dsonuc ${sv.sonuc==='zafer'?'z':'y'}"><h2>${bs}</h2><p class="dalt">${esc(sv.dusman.ad)}</p><div class="svsahne">${savasAlaniSVG(sv,true)}</div>${sv.benOldurdum?`<p class="koc">Kendi elinle <b>${sv.benOldurdum}</b> düşman devirdin.</p>`:''}${gn}<div class="log">${sv.kayit.slice(-4).map(x=>`<p>${esc(x)}</p>`).join('')}</div><button class="go" data-a="savasKapat">Devam et</button></div></div>`;}
/* ---- turnuva: ödül, bahis, şenlik, adak ---- */
function turnuvaListeHTML(){const sim=turnuvalar(),son=turnuvalar(Math.floor(S.gun/30)+1);
 const sat=t=>{const ac=S.gun>=t.bas&&S.gun<=t.bit,bitti=S.gun>t.bit,yb=t.c!==S.sehir?yolBilgi(t.c):null;const kat=(S.turnuvaKatil||{})[t.c+'_'+t.d];const od=TRN_ODUL[trnOdulTur(t)];
  const durum=bitti?'bitti':ac?`${t.bit-S.gun} gün kaldı`:`${t.bas-S.gun} gün sonra`;
  return `<button class="chip" ${t.c!==S.sehir&&!bitti?`data-a="turnuvaHedef" data-c="${t.c}"`:'disabled'}>${od.i} ${CITIES[t.c].ad} · ${durum}<small>${t.silah} · ödül: ${od.ad}${yb?' · '+yb.g+' gün yol':' · buradasın'}${kat?' · katıldın':''}${(S.taninan||{})[t.c]!=null?' · seni tanırlar':''}</small></button>`;};
 const kume=L=>`<div class="chips">${L.map(sat).join('')}</div>`;
 return `<div class="sec"><h4>📅 Turnuva takvimi</h4><p class="note">Kareye dokun: haritada hedeflenir.</p>${kume(sim)}<h4 class="trnsonra">Gelecek ay</h4>${kume(son)}</div>`;}
function trnSeyirciHTML(c){const L=(S.kisiler||[]).filter(k=>k.sehir===c&&k.tanis&&(k.gonul||0)>=15);if(!L.length)return '';
 return `<p class="note">💐 Seyirciler arasında ${L.map(k=>`<b>${esc(k.ad)}</b>`).join(', ')} da var.${S.turnuvaAdak&&L.some(k=>k.id===S.turnuvaAdak)?` Zaferini ${esc(ekle(L.find(k=>k.id===S.turnuvaAdak).ad,'ye'))} adadın.`:' Onunla konuşup zaferini adayabilirsin.'}</p>`;}
function turnuvaHTML(){const c=S.sehir,t=turnuvaBurada(c),T=S.turnuva,mesgul=!!S.aktif,b=CITY_EK[c].b,gir=15*b,E=CITY_EK[c];let h;
 if(T&&T.c===c&&!T.bitti){const tur=['Çeyrek final','Yarı final','Final'][T.tur];const od=TRN_ODUL[trnOdulTur(T)];
  h=`<div class="sec trnaktif"><h4>🏆 ${ekTR(E.lord,'in')} şenliği · ${tur}</h4><p>Sıradaki rakibin: <b>${esc(T.rakip[T.tur])}</b>. Şampiyonluk ödülü: ${od.i} ${od.ad}.</p>${trnSeyirciHTML(c)}${bahisHTML()}<button class="go" data-a="turnuvaTur" ${mesgul?'disabled':''}>⚔ ${tur} dövüşüne çık</button><button class="chip exit" data-a="turnuvaBirak">Turnuvadan çekil</button></div>`;}
 else if(t){const kat=(S.turnuvaKatil||{})[c+'_'+t.d];const od=TRN_ODUL[trnOdulTur(t)];
  h=`<div class="sec trnaktif"><h4>🏆 ${ekTR(E.lord,'in')} şenliği · ${t.silah} turnuvası</h4><p>${E.unvan} ${E.lord} şehrin meydanında şenlik kurdurdu; davullar çalıyor, ileri gelenler locada. Üç tur düello var: çeyrek final, yarı final ve final.</p><p class="note">Şampiyona: ${od.i} <b>${od.ad}</b>, nam +${90+40*b}; ${E.lord} ve şehrin ileri gelenleriyle ilişkin artar. Çeyrek finali geçmek nam +15, yarı finali geçmek nam +40. Her tur öncesi kendine bahis yatırabilirsin. Giriş ${gir} akçe.</p>${trnSeyirciHTML(c)}<button class="go" data-a="turnuvaGir" ${kat||mesgul||S.para<gir?'disabled':''}>${kat?'Bu turnuvaya zaten katıldın':'🏆 Turnuvaya yazıl · '+gir+' akçe'}</button></div>`;}
 else h=`<div class="tx"><p>Bu ay ${CITIES[c].ad} arenasında turnuva yok. Aşağıdaki takvimden en yakın turnuvayı seç; "📍 Yol" düğmesi haritada hedefler. Her turnuvanın ödülü başkadır.</p></div>`;
 return h+turnuvaListeHTML();}
function turnuvaSonuc(z){const T=S.turnuva,b=CITY_EK[T.c].b,E=CITY_EK[T.c];let m;ITIBAR_SERBEST=true;const bh=bahisSonuc(z);
 if(!z){T.bitti=true;m=`${T.rakip[T.tur]} seni turnuvadan eledi. ${T.tur>0?'Yine de seyirci adını öğrendi.':''}`;if(T.tur>0){itibarEkle(5);turnuvaIliski(T.c,false);}kazan('dovus',10);S.turnuvaAdak=null;}
 else if(T.tur<2){const n=T.tur===0?15:40;itibarEkle(n);kazan('dovus',14);T.tur++;m=`${T.rakip[T.tur-1]} yere serildi! Nam +${n}. Sıradaki tur: ${['','yarı final','final'][T.tur]}.`;}
 else{T.bitti=true;const n=90+40*b;itibarEkle(n);const od=trnOdulVer(T,b);kazan('dovus',24);S.kupalar=(S.kupalar||[]);S.kupalar.push({c:T.c,gun:S.gun});
  const ak=S.turnuvaAdak&&(S.kisiler||[]).find(k=>k.id===S.turnuvaAdak&&k.sehir===T.c);turnuvaIliski(T.c,true);
  m=`🏆 ŞAMPİYONSUN! ${CITIES[T.c].ad} meydanı adını haykırıyor. Nam +${n}. ${E.unvan} ${E.lord} ödül olarak ${od} verdi. Bey ve şehrin ileri gelenleri artık seni tanıyor (ilişki +12).`+(ak?` Zaferini ${ekle(ak.ad,'ye')} adamıştın; locadan sana işlemeli bir mendil attı (gönül +25).`:'');
  S.turnuvaAdak=null;gunlukYaz(`${CITIES[T.c].ad} turnuvasını kazandın.`);akisEkle&&akisEkle(`${S.ad}, ${CITIES[T.c].ad} turnuvasında şampiyon oldu.`);}
 ITIBAR_SERBEST=false;return m+bh;}
function trnKonuHTML(k){if(!k||k.trnGun===S.gun)return '';const t=turnuvaBurada(k.sehir),T=S.turnuva&&S.turnuva.c===k.sehir&&!S.turnuva.bitti?S.turnuva:null;if(!t&&!T)return '';
 if(T)return S.turnuvaAdak===k.id?'':`<button class="chip" data-a="sohbetSec" data-k="turnuva">🏆 Zaferimi sana adayacağım<small>Turnuvaya yazıldın. Şampiyon olursan gönül +25.</small></button>`;
 return `<button class="chip" data-a="sohbetSec" data-k="turnuva">🏆 ${ekTR(esc(CITY_EK[k.sehir].lord),'in')} şenliğinden, turnuvadan bahset<small>Şehirde turnuva var; o da seyircilerin arasında olacak.</small></button>`;}
function trnKonus(k){k.trnGun=S.gun;const T=S.turnuva&&S.turnuva.c===k.sehir&&!S.turnuva.bitti;
 if(T){S.turnuvaAdak=k.id;return {d:8,m:`Yanakları kızardı: "Meydanda gözüm üzerinde olacak. Mendilimi şampiyona saklıyorum."`};}
 return {d:5,m:`"${k.tur==='lord'?'Babamın':'Beyimizin'} şenliği bu şehrin gururu," dedi gözleri parlayarak. "Sen de meydana çıkacak mısın?"`};}
/* ---- huzur penceresi ---- */
function huzurWin(){const c=S.sehir,E=CITY_EK[c];return `<div class="win"><h3 class="sabit"><button class="geri" data-a="huzurKapat" aria-label="Geri">←</button>❖ Huzurda · ${esc(E.unvan)} ${esc(E.lord)}</h3><div class="sahne">${scene('divan')}</div>${huzurHTML()}</div>`;}

/* ---- her şehre bir tarihî şahsiyet ---- */
(function(){
const T=[
['edirne','Mimar Davud Ağa',"Sinan'ın kalfası, Selimiye şantiyesi",'osm','tuccar','zanaat',1598,1562,0,'"Kubbe ustası mısın yoksa kubbeye bakan mı? Taş bizi sınar evlat."'],
['selanik','Moşe Almosnino','Selanik hahamı ve tarihçi','osm','tuccar','bilgi',1580,0,0,'"Selanik dillerin ve kitapların şehridir. Aradığın sır hangi dilde saklı?"'],
['belgrad','Sokollu Mehmed Paşa','Rumeli beylerbeyi','osm','lord','siyaset',1579.8,0,2,'"Sınır beyi uykusuz olur. Söyle, derdin devleti mi ilgilendiriyor, yoksa kendini mi?"'],
['bursa','Şeyh Üftâde','Bursa\'nın ünlü mutasavvıfı','osm','tuccar','hitabet',1580,0,0,'"Söz, gönülden çıkarsa gönle girer. Otur, dinle; sonra konuşuruz."'],
['izmir','Turgut Reis','Trablusgarp beylerbeyi, denizci','osm','lord','taktik',1565.6,0,2,'"Deniz haritası olmayan kaptan, yolunu kaybeder. Karada da böyle: önce düşmanı oku."'],
['ankara','Aziz Mahmud Hüdâyî','Genç âlim ve dervîş','osm','delikanli','bilgi',1628,1560,0,'Gözleri ışıl ışıl bir genç: "Bilgi yolda düşer, yolcu toplar. Ankara\'dan geçenin bir sorusu mutlaka vardır."'],
['konya','Mevlevî Postnişini',"Mevlânâ dergâhının çelebisi",'osm','tuccar','hitabet',1700,0,0,'Sema kıyafetli yaşlı bir adam: "Gel, bir kâse çorba, bir söz. Hangisi önce?"'],
['halep','İbn el-Hanbelî','Halep tarihçisi ve âlimi','osm','tuccar','bilgi',1563.5,0,0,'Kalın bir defterden başını kaldırdı: "Halep her kervanı yazar. Sen hangi sayfaya düşeceksin?"'],
['sam','Takiyüddin','Şam\'dan çıkma gökbilimci ve mühendis','osm','tuccar','bilgi',1585.3,1550,0,'Bir usturlabı ışığa tutuyordu: "Yıldızlar yalan söylemez; yalan, onları okuyanın dilindedir."'],
['kudus','Kudüs Kustosu','Franciscan rahip, Kutsal Kabir bekçisi','ita','tuccar','hitabet',1700,0,0,'"Üç dinin şehrinde sabır, kılıçtan keskindir. Hoş geldin yolcu."'],
['erzurum','İskender Paşa','Erzurum beylerbeyi','osm','lord','taktik',1571,0,2,'"Doğu sınırı deli rüzgârla sınar. Kalan, kışı bilendir."'],
['trabzon','Hasan Reis','Karadeniz kaptanı','osm','tuccar','ticaret',1700,0,0,'"Karadeniz tatlı su gibi görünür ama tuzu içeridedir. Mal mı taşıyorsun, dert mi?"'],
['sofya','Sofyalı Bâlî Efendi','Sofya\'nın şeyhi','osm','tuccar','hitabet',1553.5,0,0,'"Gönül defterine ne yazarsan yaz, kalem sabırdır."'],
['kefe','Kefeli Hacı Hüseyin','Sarraf ve köle tüccarı','osm','tuccar','ticaret',1700,0,0,'"Kefe\'de her şeyin bir fiyatı var, evlat. Pazarlık bilmeyenin cebi delik."'],
['azak','Azak Beyi','Azak kalesi muhafızı','osm','lord','izsurme',1700,0,1,'"Bozkır iz bırakmaz derler; yanlış. Bırakır, ama görmeyi bilene."'],
['budin','Arslan Paşa','Budin beylerbeyi','osm','lord','siyaset',1566,1550,2,'"Budin Macar ile Alman arasında bir dikendir. Dikenin yanında nazik olmayı öğrenirsin."'],
['zara','Zara Podestà\'sı','Venedik\'in Dalmaçya valisi','ven','tuccar','siyaset',1700,0,1,'"Cumhuriyet sabırlıdır, sabırsız tüccarı sever ama çabuk unutur."'],
['kandiye','Domenikos Theotokopoulos','Genç ikon ressamı (El Greco)','ven','delikanli','bilgi',1567,1556,0,'Fırçalı elini sildi: "Girit\'te herkes boyar, az kişi görür. Sen ne görüyorsun?"'],
['prag','Mordekay Maisel','Prag\'ın zengin tüccarı ve hayırseveri','alm','tuccar','ticaret',1601,1562,0,'"Prag altın ister, ama altın adalet ister. İkisini birlikte taşıyabilir misin?"'],
['novgorod','Başpiskopos Pimen','Novgorod başpiskoposu','mos','tuccar','hitabet',1571,0,1,'"Çar\'ın gazabı Volhov\'dan buzdan da soğuk akar. Ama dua taşları da yumuşatır."'],
['smolensk','Smolensk Voyvodası','Litvanya sınırının bekçisi','mos','lord','taktik',1700,0,1,'"Smolensk iki devletin anahtarıdır. Kapıyı kim tutarsa mektubu o yazar."'],
['orkapi','Perekop Kapıcıbaşısı','Kırım\'ın bozkır kapısı','kir','lord','izsurme',1700,0,1,'"Kapıdan sessiz geçen çoktur, ama izi silmek zordur. Ben hepsini bilirim."'],
['tebriz','Sâdıkî Bey','Safevî saray nakkaşı','saf','tuccar','zanaat',1610,1560,0,'"Bir çizgi yanlış giderse bin çizgi düzelmez. Elini titretme."'],
['kazvin','I. Tahmasb','Safevî şahı','saf','lord','siyaset',1576.5,1555,3,'"Kazvin\'in kapıları dosta açık, düşmana kapalı. Hangisisin?"'],
['isfahan','Gıyâseddin Ustası','İsfahan halı dokumacısı','saf','tuccar','zanaat',1700,0,0,'"Bir halı bir ömürdür; düğüm düğüm, nefes nefes."'],
['erdebil','Erdebil Dergâh Şeyhi','Safevî ocağının şeyhi','saf','tuccar','hitabet',1700,0,1,'"Bu ocağın külünden kılıçlar çıktı. Bak sakın külü karıştırma."'],
['hemedan','Bayram Han','Kızılbaş emiri','saf','lord','taktik',1700,0,1,'"Kızılbaş kılıcı Safevî tahtını taşıdı. Ya sen neyi taşıyorsun?"'],
['resht','Mirza Ipekçi','Gilan ipek tüccarı','saf','tuccar','ticaret',1700,0,0,'"Hazar kıyısının ipeği, İstanbul kapılarında altın eder. Sırrı bilir misin?"'],
['napoli','Giambattista della Porta','Napoli\'nin bilgini ve tabiatçısı','ita','delikanli','bilgi',1615,0,0,'"Doğa sırlarla doludur, evlat. Aynalar, mercekler, şifreler… Hangisinden başlayalım?"'],
['lyon','Louise Labé','Lyon\'un şair ve silahşor kadını','fra','kiz','hitabet',1566,0,0,'"Kılıçla da kalemle de dövüşürüm. Sen hangisinden korkarsın?"'],
['varsova','Jan Kochanowski','Lehçe şiirin kurucusu','leh','delikanli','hitabet',1584.6,0,0,'"Türkçede şiir ne kadar eskiyse Lehçede o kadar yenidir. Bana bir mısra anlat."'],
['lviv','İvan Fedorov','Matbaacı, ilk Slav kitap basan','mos','tuccar','zanaat',1583.9,1572,0,'Mürekkepli ellerini sildi: "Harf, kılıçtan uzun yaşar. Gel, dizgiyi göster."'],
['kazan','Kazan Molla','Fethedilmiş Kazan\'ın Tatar âlimi','mos','tuccar','bilgi',1700,0,0,'"Hanlığımız düştü ama dilimiz ayakta. İlim, kaleden kalıcıdır."'],
['nijni','Grigori Stroganov','Tuz ve kürk tüccarı','mos','tuccar','ticaret',1577,1555,1,'"Urallara kadar tuz, kürk, demir… Kâr bilen kazanır, korku bilen kaybeder."'],
['yaroslavl','Yaroslavl Tüccarı','Volga\'nın kürk tüccarı','mos','tuccar','ticaret',1700,0,0,'"Kürk ağır, ama cebin ağırlığını kimse tartmaz."'],
['pskov','Başrahip Kornili','Mağaralar Manastırı başrahibi','mos','tuccar','hitabet',1570.9,0,0,'"Dağda mağara, gönülde sessizlik. Orada söz azdır ama dolu."'],
['ryazan','Ryazan Sınır Voyvodası','Bozkır akınlarına karşı bekçi','mos','lord','taktik',1700,0,1,'"Tatar'+"'"+'ın atı hızlıdır, ama pusuya düşmeyi öğretirsen ağır."'],
['vologda','Anthony Jenkinson','Moskova Şirketi\'nin İngiliz tüccarı','alm','tuccar','ticaret',1611,1557,0,'"Londra\'dan Kuzey Buz Denizi\'ne, oradan Hazar\'a. Pazarın sınırı yok."'],
['hacitarhan','Hacıtarhan Hanı','Astrahan\'ın Hanı','kir','lord','siyaset',1700,0,2,'"Volga\'nın ağzında her kervan benimdir. Dostsan kapım açık."'],
['saraycik','İsmail Bey','Nogay Mirzası','kir','lord','binicilik',1563.5,0,2,'"Nogayın evi ata sığar. Atın nasıl, sen nasılsın?"'],
['wilno','Mikołaj Radziwiłł','Litvanya\'nın büyük hetmanı ve soylusu','leh','lord','siyaset',1584,0,3,'"Litvanya başka, Lehistan başka; ama taht bir. Söyle, tarafın hangisi?"'],
['kiev','Konstantin Ostrogski','Kiev voyvodası, Ortodoks prens','leh','lord','taktik',1608,0,3,'"Bozkır sınırı atın nal sesine uyanır. Biz nöbetle yaşarız."'],
['minsk','Simon Budny','Kitap yayıncısı ve düşünür','leh','tuccar','bilgi',1593,1562,0,'"Din, siyaset ve dil; her kitapta üçü kavga eder. Hangisini okumak istersin?"'],
['danzig','Danzig Patriği','Hansa tüccar loncası başı','alm','tuccar','ticaret',1700,0,1,'"Hansa kuralları taştan da sağlamdır. Hanseatik tüccar sözünden dönmez."'],
['poznan','Poznan Kuyumcusu','Altın işçisi','leh','tuccar','zanaat',1700,0,0,'"Altının dilini bilen, insanın da dilini bilir."'],
['konigsberg','Prusya Dükü Albrecht','Teutonik Düzen\'in Lutherci dükü','alm','lord','siyaset',1568.3,0,3,'"Şövalyelikten dükalığa dönüşen biri olarak diyebilirim ki: ayakta kalan, uyum sağlayandır."'],
['riga','Gotthard Kettler','Livonya Şövalyeleri\'nin son üstadı','alm','lord','taktik',1587,0,2,'"Livonya çöküyor, evlat. Çöken yerde tek kurtuluş akıllı ittifaktır."']
];
const DERS={zanaat:['işçilik','Ustalık sırlarını öğrendin.'],bilgi:['kitap ve bilim','Bilgi dağarcığın genişledi.'],siyaset:['devlet ve siyaset','Devlet işlerinin derinliğini kavradın.'],hitabet:['söz sanatı','Sözün gücünü yeniden keşfettin.'],taktik:['savaş sanatı','Meydanı yeni bir gözle okudun.'],ticaret:['ticaret','Pazarın ince hesabını anladın.'],izsurme:['iz sürme','Bozkırın ve yolun dilini öğrendin.'],binicilik:['binicilik','Atın ruhunu anladın.']};
const KITAP_ARM={zanaat:null,bilgi:'tevarih',siyaset:'siyasetname',hitabet:'kabus',taktik:'taktika',ticaret:'pacioli',izsurme:null,binicilik:'furusiyye'};
T.forEach(([sehir,ad,unvan,kul,tip,b,son,bas,nam,giris])=>{
 const id=sehir+'_sahis';if(SAHISLAR.some(x=>x.id===id))return;
 const d=DERS[b],kt=KITAP_ARM[b];
 const P={id,ad,unvan,sehir,son,bas:bas||0,nam,p:{tip,kul,seed:id+ad,yas:tip==='delikanli'?24:tip==='kiz'?32:58},giris,
  sec:[{m:`${d[0]} hakkında sohbet ettim.`,o:`${ad} uzun uzun anlattı. ${d[1]}`,e:{beceri:{[b]:14},itibar:10}},
   {m:`Hatırını sormaya geldim; küçük bir hediye getirdim. (80 akçe)`,m2:80,o:`${ad} hediyeye gülümsedi: "Bu cömertliği unutmam."${kt?' Karşılığında eski bir kitabı emanet etti.':''} Sarayda ve çarşıda adın iyi anılıyor.`,e:{para:-80,itibar:30,beceri:{[b]:6},kitap:kt}}]};
 SAHISLAR.push(P);});
const _ts=tanisSec;
tanisSec=function(i){const T0=S.tanis,P=SAHISLAR.find(x=>x.id===T0.id),C=P&&P.sec[i];const kt=C&&C.e&&C.e.kitap;const r=_ts(i);
 if(r&&kt&&S.tanis.secildi===i){S.kitaplar=S.kitaplar||[];if(!S.kitaplar.includes(kt)&&!(S.okunan||[]).includes(kt)){S.kitaplar.push(kt);S.tanis.cevap+=` <b>📚 ${KITAPLAR[kt].ad}</b> kitabını edindin.`;}}
 return r;};
})();
