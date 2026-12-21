/* ===== Adım 68: KÖKEN & AİLE — karakter oluşturma (ailen, çocukluğun) + oyun içi aile ===== */
(function(){
 const KOKEN=[
  {k:'esnaf',ik:'⚒',ad:'Esnaf ailesi',tanim:'Küçük bir atölye, nasırlı eller, dürüst kazanç.',para:60,beceri:{zanaat:14,dovus:4},gelir:6,kard:[1,3],uz:'zanaat',
   baba:{osm:'demirci',saf:'bakırcı',ven:'cam ustası',alm:'silah ustası',mos:'dülger',kir:'eyerci',ita:'kuyumcu',fra:'dokumacı',leh:'bira ustası'},anne:'dokumacı'},
  {k:'tuccar',ik:'⚖',ad:'Tüccar ailesi',tanim:'Terazi, defter ve kervan yolları; evde hep yabancı diller.',para:160,beceri:{ticaret:14,hitabet:4},gelir:10,kard:[1,2],uz:'ticaret',
   baba:{osm:'bezzaz',saf:'ipek tüccarı',ven:'baharat tüccarı',alm:'kumaş tüccarı',mos:'kürk tüccarı',kir:'at tüccarı',ita:'banker',fra:'şarap tüccarı',leh:'tahıl tüccarı'},anne:'defter tutan'},
  {k:'asker',ik:'⚔',ad:'Asker ailesi',tanim:'Duvarda eski bir kılıç, avluda talim sesi.',para:80,beceri:{dovus:12,binicilik:8,taktik:4},gelir:5,kard:[1,3],uz:'dovus',
   baba:{osm:'sipahi',saf:'kızılbaş süvarisi',ven:'tersane muhafızı',alm:'Landsknecht',mos:'boyar askeri',kir:'Kırım süvarisi',ita:'kondotiyer',fra:'kral muhafızı',leh:'hüsar'},anne:'çiftlik idarecisi'},
  {k:'koylu',ik:'🌾',ad:'Köylü ailesi',tanim:'Toprak, sürü ve çok kardeş; az para ama sağlam bir beden.',para:40,beceri:{izsurme:10,binicilik:6,dovus:4},gelir:3,kard:[2,4],uz:'izsurme',
   baba:{osm:'çiftçi',saf:'çiftçi',ven:'balıkçı',alm:'çiftçi',mos:'çiftçi',kir:'çoban',ita:'bağcı',fra:'çiftçi',leh:'çiftçi'},anne:'sütçü'},
  {k:'alim',ik:'📚',ad:'İlim ailesi',tanim:'Kitaplar, mürekkep kokusu ve sessiz bir ev.',para:70,beceri:{bilgi:14,hitabet:6},gelir:4,kard:[0,2],uz:'bilgi',
   baba:{osm:'medrese hocası',saf:'molla',ven:'noter',alm:'üniversite hocası',mos:'papaz',kir:'kadı',ita:'hümanist hoca',fra:'Sorbonne hocası',leh:'akademi hocası'},anne:'ebe'},
  {k:'dusmus',ik:'🏚',ad:'Düşmüş soylu aile',tanim:'Eski görkem, yeni borçlar; kapılar hâlâ tanıdık ama cepler boş.',para:120,beceri:{siyaset:12,hitabet:6},gelir:2,kard:[1,2],uz:'siyaset',
   baba:{osm:'eski beyzade',saf:'eski han soyundan',ven:'yoksullaşmış patrisyen',alm:'yoksul şövalye',mos:'küçük boyar',kir:'eski mirza',ita:'iflas etmiş banker soyundan',fra:'topraksız şövalye',leh:'yoksul szlachcic'},anne:'konak hanımı'},
  {k:'oksuz',ik:'🕯',ad:'Öksüz',tanim:'Anne babanı haydutlar öldürdü. Kimsen yok; geriye intikam kaldı.',para:0,beceri:{izsurme:6,dovus:6},gelir:0,kard:[0,0],uz:'izsurme',oksuz:true}];
 window.KOKEN=KOKEN;
 const rolAd={baba:'Baban',anne:'Annen',kardes:'Kardeşin',dede:'Dedenin'};
 const lcg=s=>{let x=tohum(String(s))||7;return()=>{x=(x*1664525+1013904223)>>>0;return x/4294967296;};};
 const kokenOf=k=>KOKEN.find(x=>x.k===k);
 function soyKur(){const k=S.koken||'oksuz',K=kokenOf(k),civ=S.civ?S.civ.k:'osm',R=lcg(S.ad+k+civ+(S.dogum||''));
  if(K.oksuz){S.soy={civ170:civ+'|'+(S.dogum||''),koken:k,uyeler:[],ev:S.dogum,olay:null,gecmis:[]};return;}
  const E=(ADLAR.e[civ]||ADLAR.e.osm),Kz=(ADLAR.k[civ]||ADLAR.k.osm),used=new Set([S.ad,(S.ad||'').replace(/İ/g,'I'),(S.ad||'').replace(/I/g,'İ')]);
  const ad=(c)=>{const L=c==='e'?E:Kz;let a=L[Math.floor(R()*L.length)],n=0;while(used.has(a)&&n++<12)a=L[Math.floor(R()*L.length)];used.add(a);return a;};
  const U=[],mk=(rol,cins,yas0,meslek)=>{const u={id:rol+U.length,rol,cins,ad:ad(cins),yas0,meslek,saglik:Math.round(88-Math.max(0,yas0-45)*1.1+R()*8),iliski:Math.round(55+R()*20),hayatta:true,mek:-99};U.push(u);return u;};
  const bm=typeof K.baba==='object'?(K.baba[civ]||K.baba.osm):K.baba;
  mk('baba','e',Math.round(38+R()*10),bm);mk('anne','k',Math.round(34+R()*10),K.anne);
  const n=K.kard[0]+Math.floor(R()*(K.kard[1]-K.kard[0]+1));
  for(let i=0;i<n;i++){const c=R()<.5?'e':'k';mk('kardes',c,Math.max(9,Math.round(15+(R()*14-7))),c==='e'?'çırak':'ev işlerine bakıyor');}
  if(R()<.4){const c=R()<.5?'e':'k';mk('dede',c,Math.round(62+R()*10),'emekli');}
  S.soy={civ170:civ+'|'+(S.dogum||''),koken:k,uyeler:U,ev:S.dogum,olay:null,gecmis:[]};}
 window.soyKur=soyKur;
 const yasU=(u,a)=>Math.floor(u.yas0+((a!=null?a-15:(S.gun||0)/365)));
 const yasUX=(u)=>Math.floor(u.yas0+(S.ekran==='oyun'?(S.gun||0)/365:0));
 const pg=u=>{const g=S.gorunum||{},aa=yasUX(u);const kad=u.cins==='k';return {tip:kad?(aa>=45?'dul':'kiz'):(aa>=62?'hanci':'delikanli'),kul:S.civ?S.civ.k:'osm',seed:'soy-'+S.ad+u.id,ten:g.ten,sac:u.rol==='dede'||aa>=55?undefined:(u.rol==='kardes'?g.sac:undefined),goz:u.rol==='kardes'?g.goz:undefined,yas:aa,uid:'sy'+u.id,ruh:'notr',sakal:undefined};};
 const por=(u,a)=>{try{const o=pg(u);if(a!=null)o.yas=yasU(u,a);return portre(o);}catch(e){return '';}};
 const uAd=(r)=>{const L=(S.soy&&S.soy.uyeler)||[];const u=L.find(x=>x.rol===r);return u?u.ad:null;};
 /* ---- çocukluk aşamaları ---- */
 function asamaKur(){const k=S.koken,K=kokenOf(k),U=(S.soy&&S.soy.uyeler)||[],b=uAd('baba')||'komşun',a=uAd('anne')||'komşun',k1=uAd('kardes')||'komşunun oğlu';const T=s=>s.replace(/\{(baba|anne)\}'n[ıi]n/g,(m,x)=>{const n=uAd(x);return n?window.ekTR(n,'in'):'komşunun';}).replace(/\{baba\}/g,b).replace(/\{anne\}/g,a).replace(/\{k1\}/g,k1);
  const o=(m,e,r,x)=>({m:T(m),e,r,x});
  const G5=[o('Sokakta komşu çocuklarla koşturdun, güreştin.',{dovus:12,binicilik:6}),o('Ağaçlara tırmanıp atlara baktın.',{binicilik:12,izsurme:6}),o('Büyüklerin konuşmalarını kulak misafiri dinledin.',{bilgi:8,hitabet:6})];
  const G8=[o('Yan mahalleyle taş savaşına katıldın.',{dovus:10}),o('Pazarda seyyar satıcıların peşinden koştun.',{ticaret:8,hitabet:4}),o('İlk derslerini aldın.',{bilgi:10})];
  const G10=[o('Bakkalda çalıştın.',{ticaret:10}),o('Ormanda avlanıp iz sürdün.',{izsurme:10,dovus:4})];
  const G12=[o('Gece boyunca başında bekledin.',{bilgi:6,hitabet:4},'h',{il:12}),o('Hekim için para kazanmaya çalıştın.',{ticaret:8,zanaat:6},'h',{il:6,sg:10}),o('Şifalı otlar toplayıp dua ettin.',{izsurme:8,bilgi:8},'h',{il:5,sg:6})];
  const G15=[o('Bir lordun atlarına baktın.',{binicilik:12,taktik:6}),o('Bir kervana katılıp yola çıktın.',{ticaret:8,izsurme:6})];
  const O={
   esnaf:[[o('{baba}\'nın atölyesinde körük çevirdin.',{zanaat:12,dovus:3},'baba',{il:8}),o('{anne}\'nin tezgâhında iplik sarmayı öğrendin.',{zanaat:8,ticaret:6},'anne',{il:8})],
    [o('Çekiç tutmayı öğrendin; ilk çivini sen çaktın.',{zanaat:12,dovus:4},'baba',{il:6}),o('Siparişleri müşterilere sen taşıdın.',{ticaret:6,zanaat:4})],
    [o('{baba}\'nın siparişini tek başına bitirdin.',{zanaat:14},'baba',{il:10}),o('Çırakların başına geçip işi yönettin.',{siyaset:4,zanaat:8,hitabet:4})],
    [o('Atölyedeki en iyi aleti satıp ilaç aldın.',{ticaret:6,zanaat:4},'h',{il:12,sg:20})],
    [o('Usta olarak ilk siparişini aldın.',{zanaat:14}),o('Şehirde kendi atölyeni açmayı hayal ettin.',{ticaret:8,siyaset:4})]],
   tuccar:[[o('{baba}\'nın terazisiyle oynarken tartıyı öğrendin.',{ticaret:12,bilgi:3},'baba',{il:8}),o('{anne}\'nin defterine çizgiler çizdin; o da sana saymayı öğretti.',{bilgi:8,ticaret:6},'anne',{il:8})],
    [o('Dükkânda müşterilere ürün gösterdin.',{ticaret:12,hitabet:4}),o('Kervanları karşılamaya gittin.',{ticaret:6,izsurme:6})],
    [o('{baba} ile ilk kervan yolculuğuna çıktın.',{ticaret:10,izsurme:6},'baba',{il:10}),o('Pazarlıkta müşteriyi ikna ettin.',{hitabet:12,ticaret:4})],
    [o('{baba}\'nın tüccar dostlarından borç istedin.',{hitabet:10,ticaret:4},'h',{il:10,sg:20})],
    [o('Kendi ilk ticaretini yaptın.',{ticaret:14}),o('Bir loncaya girip tanıdık edindin.',{siyaset:10,hitabet:4})]],
   asker:[[o('{baba}\'nın kılıcını gizlice kuşanıp avluda savurdun.',{dovus:12,taktik:4},'baba',{il:6}),o('{baba}\'nın atının yelesine sarılıp koşturdun.',{binicilik:12},'baba',{il:8})],
    [o('Ahırda atlara bakmayı öğrendin.',{binicilik:12}),o('Askerlerin talimini izledin.',{taktik:10})],
    [o('{baba}\'nın seferine yaverlik yaptın.',{taktik:10,dovus:6},'baba',{il:10}),o('Tahta kılıçla ağabeylerini yendin.',{dovus:14})],
    [o('{baba}\'nın silah arkadaşlarından yardım istedin.',{siyaset:8,dovus:4},'h',{il:10,sg:20})],
    [o('Beyin sipahilerine katılıp ilk seferini gördün.',{dovus:12,taktik:6}),o('Av turnuvasında yarıştın.',{binicilik:10,dovus:6})]],
   koylu:[[o('Sürüyle birlikte yaylaya çıktın.',{izsurme:12,binicilik:4}),o('{anne} ile tarlaya tohum ektin.',{izsurme:6,zanaat:4},'anne',{il:8})],
    [o('Bir kuzuyu kurtlardan korudun.',{dovus:6,izsurme:10}),o('Hasat zamanı bütün gün çalıştın.',{izsurme:6,zanaat:6},'baba',{il:6})],
    [o('Hayvanları panayıra götürdün.',{ticaret:8,binicilik:6}),o('Av tuzakları kurmayı öğrendin.',{izsurme:14})],
    [o('Bir kuzuyu satıp ilaç aldın.',{ticaret:6,izsurme:4},'h',{il:12,sg:20})],
    [o('Bir kervana yol göstericiliği yaptın.',{izsurme:12,ticaret:4}),o('Köy meclisinde söz aldın.',{hitabet:10,siyaset:6})]],
   alim:[[o('{baba}\'nın dizinin dibinde harfleri öğrendin.',{bilgi:14},'baba',{il:8}),o('{anne} ile hastalara şifa dağıttın.',{hitabet:4,bilgi:8},'anne',{il:8})],
    [o('Kitap istinsahında babana yardım ettin.',{bilgi:12,hitabet:4},'baba',{il:6}),o('Hasta ziyaretlerinde annene eşlik ettin.',{bilgi:8,siyaset:4},'anne',{il:6})],
    [o('İlim meclislerine girdin.',{bilgi:14,hitabet:4}),o('Yabancı bir dil öğrendin.',{bilgi:8,siyaset:8})],
    [o('{anne}\'nin tıp kitaplarından şifa tarif ettin.',{bilgi:12},'h',{il:10,sg:25})],
    [o('Bir saray katibine yamak oldun.',{siyaset:10,bilgi:8}),o('Köy köy dolaşıp mektup okuyup yazdın.',{hitabet:8,bilgi:8})]],
   dusmus:[[o('Eski konağın harap odalarında saklambaç oynadın.',{siyaset:8,izsurme:4}),o('{baba}\'nın eski görkemini anlatışını dinledin.',{siyaset:6,hitabet:6},'baba',{il:8})],
    [o('Eski dostların davetlerine {baba} ile gittin.',{siyaset:12},'baba',{il:6}),o('Saray âdâbını öğrendin.',{hitabet:8,siyaset:6})],
    [o('Borç mektuplarını okuyup alacaklılarla konuştun.',{hitabet:8,siyaset:8}),o('Eski silahları ve armaları temizledin.',{dovus:6,taktik:6})],
    [o('{anne}\'nin mücevherini rehine verip ilaç aldın.',{ticaret:8,siyaset:4},'h',{il:12,sg:20})],
    [o('Eski bir dostun aracılığıyla saraya girdin.',{siyaset:14}),o('Ailenin borçlarının bir kısmını ödedin.',{ticaret:10,hitabet:4},'baba',{il:12})]],
   oksuz:[[o('Sokakta tek başına hayatta kalmayı öğrendin.',{izsurme:8,dovus:6}),o('Bir fırıncının kapısında yetim diye ekmek buldun.',{hitabet:8,ticaret:4})],
    [o('Çöplükte bulduğun bir bıçağı bilemeyi öğrendin.',{dovus:10}),o('Seyyar satıcılara hamallık ettin.',{ticaret:8,izsurme:4})],
    [o('Bir hancıya çıraklık ettin.',{hitabet:8,ticaret:6}),o('Ormanda avlanıp iz sürdün.',{izsurme:12,dovus:4})],
    [o('Kışın bir ahırda atların sıcağında uyudun.',{binicilik:10,izsurme:6}),o('Bir imamın yanında okuma yazma öğrendin.',{bilgi:12})],
    [o('Katillerin izini sürmeye karar verdin.',{izsurme:12,taktik:4}),o('Bir kervana katılıp yola çıktın.',{ticaret:8,izsurme:6})]]};
  const OK=O[k]||O.esnaf,hep=k==='oksuz';
  const mk=(yas,b,ig,ik)=>({yas,b:T(b),s:(hep?[]:ig).concat(ik)});
  const A=[mk(5,'Beş yaşındasın. '+(hep?'Annenle babanı kaybettiğin o gece hâlâ rüyalarında.':'{anne} seni kucağından indirdi; artık kendi ayakların üzerindesin.'),hep?[]:G5,OK[0]),
   mk(8,'Sekiz yaşındasın. '+(hep?'Sokaklar ev oldu.':U.length>2?'{k1} ile aranda bitmeyen bir yarış var.':'Evde senden başka çocuk yok.'),hep?[]:G8.slice(0,2),OK[1]),
   mk(10,'On yaşındasın. '+(hep?'Birileri sana iş vermeye başladı.':'{baba} artık seni yetişkin gibi dinliyor.'),hep?[]:G10,OK[2]),
   mk(12,hep?'On iki yaşındasın. Kış çok sert.':U.some(u=>u.rol==='kardes')?'On iki yaşındasın. {k1} ağır hastalandı; evde herkes sessiz.':'On iki yaşındasın. {anne} ateşler içinde yatıyor.',hep?[]:G12,OK[3]),
   mk(15,'On beş yaşındasın. Hayat artık senin.',hep?[]:G15,OK[4])];
  A.forEach(a=>a.s.forEach(s=>{if(s.r==='h'){s.r=U.some(u=>u.rol==='kardes')?'kardes':'anne';}}));
  return A;}
 /* seçim uygula */
 function ksecim(i){const a=ASAMALAR[S.asama],s=a&&a.s[i];if(!s)return;for(const k in s.e)beceriArt(k,s.e[k]);
  if(S.soy&&S.soy.uyeler.length&&s.r){const u=S.soy.uyeler.find(x=>x.rol===s.r)||S.soy.uyeler[0];if(u){u.iliski=Math.min(100,u.iliski+((s.x&&s.x.il)||4));if(s.x&&s.x.sg)u.saglik=Math.min(100,u.saglik+s.x.sg);}}
  S.hayat=S.hayat||[];S.hayat.push({yas:a.yas,m:s.m});
  S.asama++;if(S.asama>=ASAMALAR.length)S.ekran='hikaye';render();window.scrollTo(0,0);}
 /* ---- ekranlar ---- */
 const stepBar=(n)=>`<div class="steps">${[0,1,2,3,4].map(i=>`<span class="${i<=n?'on':''}"></span>`).join('')}</div>`;
 function uKart(u,a){const yy=a!=null?yasU(u,a):yasUX(u);if(yy<0)return '';return `<div class="uk"><div class="up">${por(u,a)}</div><b>${esc(u.ad)}</b><span class="note">${rolAd[u.rol].replace('Baban','Baba').replace('Annen','Anne').replace('Kardeşin','Kardeş').replace('Dedenin',u.cins==='k'?'Nine':'Dede')} · ${yy}</span><small>${esc(u.meslek)}</small></div>`;}
 window.ekranKoken=function(){const sec=S.koken,K=kokenOf(sec);
  const YOLU={esnaf:'⚖ Kervan yolu · ticaret, atölye',tuccar:'⚖ Kervan yolu · ticaret, kervan',asker:'⚔ Kılıç yolu · arena, asker, haydut',alim:'🏛 Saray yolu · lord, divan',dusmus:'🏛 Saray yolu · lord, tımar',oksuz:'🕯 Sokak yolu · arka sokak, çete'};
  const lst=KOKEN.filter(x=>YOLU[x.k]).map(x=>{const on=sec===x.k;return `<button class="chip kd200 ${on?'on':''}" data-a="koken" data-k="${x.k}">${x.ik} ${x.ad}<em>${YOLU[x.k]}</em><small>${x.tanim}</small></button>`;}).join('');
  let det='';
  if(K){if(!S.soy||S.soy.koken!==K.k||S.soy.civ170!==((S.civ&&S.civ.k)||'osm')+'|'+(S.dogum||''))soyKur();const U=S.soy.uyeler,para=K.oksuz?340:220+K.para;
   det=`<div class="sec koden"><h4>${K.ik} ${K.ad}</h4>${K.oksuz?`<p class="note">Yanında kimse yok. Ama bir söz verdin: ailenin katillerini bulacaksın. Oyunda intikam görevi bu yüzden açılır.</p>`:`<p class="note">${esc(S.ad)}, ${ekle(CITIES[S.dogum].ad,'da')} doğdun. Ailen şu an hayatta ve seni bekliyor.</p><div class="ukizg">${U.map(u=>uKart(u,15)).join('')}</div>`}
   <p class="note"><b>Etkisi:</b> başlangıç parası ${para} akçe · ${Object.entries(K.beceri).map(([s,v])=>SKAD(s)+' +'+v).join(' · ')}${K.gelir?` · ailenden ayda yaklaşık ${K.gelir*3} akçe destek`:''}.</p></div>`;}
  return `${stepBar(1)}<div class="win"><h3>❖ Kaderini belirle</h3><div class="tx"><p>Hangi evde büyüdün? Doğduğun aile <b>yolunu</b> belirler: oyunun başında görevlerin ona göre gelir.</p></div><div class="chips">${lst}</div>${det}
  <div class="sec"><div class="err" id="hata"></div><button class="go" data-a="kokenIleri">İleri → çocukluğun</button><button class="link" data-a="kokenGeri">← Geri</button></div></div>`;};
 const _ec=ekranCocuk;ekranCocuk=function(){const a=ASAMALAR[S.asama];if(!a||!S.koken)return _ec.apply(this,arguments);
  const U=(S.soy&&S.soy.uyeler)||[],son=(S.hayat||[]).slice(-1)[0],nokta=ASAMALAR.map((x,i)=>`<span class="ydot ${i<S.asama?'bit':i===S.asama?'on':''}">${x.yas}</span>`).join('<i></i>');
  return `${stepBar(2)}<div class="win"><h3>❖ Çocukluk · ${a.yas} yaşın</h3>${scene(a.yas===5?'koy':a.yas===10?'pazar':a.yas===12?'han':'kapi')}<div class="yzaman">${nokta}</div>
  ${U.length?`<div class="ukizg ky">${U.map(u=>uKart(u,a.yas)).join('')}</div>`:''}
  <div class="tx"><p>${esc(a.b)}</p>${son?`<p class="note">Önceki yıl: ${esc(son.m)}</p>`:''}<p class="muted">Bu yaşta ne yaptın?</p></div>
  <div class="chips">${a.s.map((s,i)=>`<button class="chip" data-a="ksecim" data-i="${i}">${esc(s.m)}<small>${Object.entries(s.e).map(([k,v])=>SKAD(k)+' +'+v).join(' · ')}${s.r&&s.x&&s.x.il&&S.soy&&S.soy.uyeler.length?' · aile bağı +'+s.x.il:''}</small></button>`).join('')}</div></div>`;};
 const _eh=ekranHikaye;ekranHikaye=function(){if(!S.koken)return _eh.apply(this,arguments);if(S.koken==='oksuz')return _eh.apply(this,arguments).replace('150 akçe',(220+kokenOf('oksuz').para)+' akçe');
  const c=S.civ,sh=CITIES[S.dogum].ad,K=kokenOf(S.koken),U=S.soy.uyeler,b=U.find(x=>x.rol==='baba'),a=U.find(x=>x.rol==='anne'),n=U.filter(x=>x.rol==='kardes').length,para=220+K.para;
  return `${stepBar(3)}<div class="win"><h3>❖ Hikâyen</h3>${scene('kapi')}<div class="tx"><p>${esc(S.ad)}, ${ekle(sh,'da')} doğdun. ${esc(b.ad)} ${esc(b.meslek)}, ${esc(a.ad)} ${esc(a.meslek)}.${n?` ${n} kardeşinle birlikte büyüdün.`:' Evin tek çocuğuydun.'} Bugün on beş yaşındasın ve ilk kez kendi yolunu seçiyorsun. Cebinde ${para} akçe var; ailen her zaman ${ekle(sh,'da')} seni bekleyecek.</p><p class="muted">İlk adımını nerede atacaksın?</p></div>
  <div class="chips"><button class="chip" data-a="yer" data-y="han">🏚 ${c.han} · ${sh}<small>Ucuz, kalabalık; kervancılar ve tüccarlar burada konuşur.</small></button>
  <button class="chip" data-a="yer" data-y="merkez">🏛 ${c.merkez} · ${sh}<small>Şehrin kalbi; pazar ve lordun salonu birkaç adım ötede.</small></button></div></div>`;};
 const _eo=ekranOzet;ekranOzet=function(){let h=_eo.apply(this,arguments);try{const K=kokenOf(S.koken||'oksuz');const U=(S.soy&&S.soy.uyeler)||[];
  const ek=`<div class="sec"><h4>${K.ik} ${K.ad}</h4>${U.length?`<div class="ukizg">${U.map(u=>uKart(u,15)).join('')}</div>`:'<p class="note">Ailen yok; yalnızsın.</p>'}<h4>Hayat çizgin</h4><div class="hayat">${(S.hayat||[]).map(x=>`<div><b>${x.yas}</b><span>${esc(x.m)}</span></div>`).join('')}</div></div>`;
  h=h.replace('<div class="sec"><h4>Başlangıç becerileri</h4>',ek+'<div class="sec"><h4>Başlangıç becerileri</h4>').replace('Para: 400 akçe',`Para: ${K.oksuz?340:220+K.para} akçe`);}catch(e){}return h;};
 /* eylemler (oluşturma ekranları): yakalama aşamasında */
 if(document.body)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest?ev.target.closest('[data-a]'):null;if(!b)return;const a=b.dataset.a;
  if(a==='kimlikIleri'&&S.ekran==='kimlik'){ev.stopImmediatePropagation();if(!S.ad){hata('Önce bir ad yaz.');return;}if(!S.civ){hata('Bir medeniyet seç.');return;}S.ekran='koken';render();window.scrollTo(0,0);return;}
  if(a==='koken'){ev.stopImmediatePropagation();S.koken=b.dataset.k;soyKur();render();return;}
  if(a==='kokenGeri'){ev.stopImmediatePropagation();S.ekran='kimlik';render();window.scrollTo(0,0);return;}
  if(a==='kokenIleri'){ev.stopImmediatePropagation();if(!S.koken){const e=document.getElementById('hata');if(e)e.textContent='Bir köken seç.';return;}if(!S.soy||S.soy.koken!==S.koken)soyKur();const A=asamaKur();ASAMALAR.length=0;A.forEach(x=>ASAMALAR.push(x));S.asama=0;S.hayat=[];S.ekran='cocuk';render();window.scrollTo(0,0);return;}
  if(a==='ksecim'){ev.stopImmediatePropagation();ksecim(+b.dataset.i);return;}
  if(a==='rastAd'){ev.stopImmediatePropagation();const civ=S.civ?S.civ.k:'osm',L=(S.cins==='kadin'?ADLAR.k:ADLAR.e)[civ]||ADLAR.e.osm;S.ad=L[Math.floor(Math.random()*L.length)];render();return;}
 }catch(e){}},true);
 /* oyuna başlarken: köken parası, becerisi, intikam */
 const _ik=intikamKur;intikamKur=function(){const r=_ik.apply(this,arguments);try{if(S.soy&&!S.soy.basladi){S.soy.basladi=true;const K=kokenOf(S.koken||'oksuz');if(!K.oksuz){S.para=220+K.para;for(const k in K.beceri)beceriArt(k,K.beceri[k]);S.intikam={asama:9,sorulan:[],yol:null,bitti:true,iptal:true};S.soy.ev=S.dogum;}}}catch(e){}return r;};
 /* kimlik ekranına rastgele ad */
 const _ek=ekranKimlik;ekranKimlik=function(){let h=_ek.apply(this,arguments);try{h=h.replace('<label>Cinsiyet</label>','<button class="mini" data-a="rastAd" style="margin:4px 0 8px">🎲 Bu medeniyetten bir ad öner</button><label>Cinsiyet</label>');}catch(e){}return h;};
 /* ---- oyun içi aile ---- */
 const OLAY=[
  {k:'kardesPara',uy:'kardes',m:u=>`${u.ad} kapına mektup yolladı: iş kurmak için ${'80'} akçeye ihtiyacı var.`,s:[['💰 80 akçe gönder',(u)=>{if(S.para<80)return 'Yeterli akçen yok.';S.para-=80;u.iliski=Math.min(100,u.iliski+12);return `${u.ad} sevinçten ağladı. Aranız sıkılaştı.`;}],['Elinde yok, bekle',(u)=>{u.iliski=Math.max(0,u.iliski-8);return `${u.ad} kırıldı ama anladı.`;}]]},
  {k:'hasta',uy:'*',m:u=>`${u.ad} (${rolAd[u.rol].toLowerCase().replace('baban','baban').replace('dedenin',u.cins==='k'?'nine':'dede')}) ağır hastalandı. Köyün hekimi ilaç için 100 akçe istiyor.`,s:[['🩺 Hekim tut · 100 akçe',(u)=>{if(S.para<100)return 'Yeterli akçen yok.';S.para-=100;u.saglik=Math.min(100,u.saglik+40);u.iliski=Math.min(100,u.iliski+10);return `${u.ad} günden güne iyileşiyor.`;}],['Dua et, bekle',(u)=>{u.saglik=Math.min(100,u.saglik+8);u.iliski=Math.max(0,u.iliski-2);return `${u.ad} kendi gücüyle atlatmaya çalışıyor.`;}]]},
  {k:'dugun',uy:'kardes',min:18,m:u=>`${u.ad} evleniyor! Düğüne gelemesen de bir hediye beklenir.`,s:[['🎁 Hediye gönder · 120 akçe',(u)=>{if(S.para<120)return 'Yeterli akçen yok.';S.para-=120;u.iliski=Math.min(100,u.iliski+15);itibarEkle&&itibarEkle(3);return `Düğünde adın hürmetle anıldı. Nam +3.`;}],['Sadece mektup yaz',(u)=>{u.iliski=Math.min(100,u.iliski+3);return `${u.ad} teşekkür etti.`;}]]},
  {k:'borc',uy:'baba',m:u=>`${u.ad} bir borca girmiş; alacaklı kapıya dayandı. 200 akçe gerekiyor.`,s:[['💰 Borcu öde · 200 akçe',(u)=>{if(S.para<200)return 'Yeterli akçen yok.';S.para-=200;u.iliski=Math.min(100,u.iliski+16);return `${u.ad} gözleri dolarak sana sarıldı.`;}],['Karışma',(u)=>{u.iliski=Math.max(0,u.iliski-12);return `${u.ad} borcu kendi başına ödedi; sana küstü.`;}]]},
  {k:'tavsiye',uy:'*',m:u=>`${u.ad} sana bir mektup yazdı: "Yolun uzun, oğul/kızım. Şu öğüdü unutma."`,s:[['📖 Öğüdü dinle',(u)=>{const K=kokenOf(S.koken);beceriArt(K.uz,5);u.iliski=Math.min(100,u.iliski+4);return `${ekTR(u.ad,'in')} öğüdü aklında kaldı: ${SKAD(K.uz)} +5.`;}],['Mektubu sakla',(u)=>{u.iliski=Math.min(100,u.iliski+1);return 'Mektubu cebine koydun.';}]]}];
 const hayatta=()=>((S.soy&&S.soy.uyeler)||[]).filter(u=>u.hayatta);
 function soyGun(){try{if(!S||S.ekran!=='oyun'||!S.soy||!S.soy.uyeler.length)return;const K=kokenOf(S.soy.koken);
  if(S.gun>0&&S.gun%30===0&&K&&K.gelir){const iy=hayatta().filter(u=>u.iliski>=50&&(u.rol==='baba'||u.rol==='anne')).length;if(iy){const g=K.gelir*(1+iy);S.para+=g;gunlukYaz('Ailen ev kazancından sana '+g+' akçe gönderdi.');}}
  if(S.gun%7!==0)return;
  hayatta().forEach(u=>{const y=yasUX(u);let d=(y>=55?Math.random()*2.2:Math.random()*.6);if(u.saglik<50)d+=1.5;u.saglik=Math.max(0,u.saglik-d);u.iliski=Math.max(0,u.iliski-(S.gun-u.mek>60?.4:.1));
   if(u.saglik<=0||(y>=78&&Math.random()<.05)){u.hayatta=false;S.soy.gecmis.push({gun:S.gun,m:`${u.ad} (${rolAd[u.rol].toLowerCase()}) hayata veda etti.`});gunlukYaz(`🕯 ${u.ad} vefat etti. Ailenden haber geldi.`);S.soy.olay=null;try{S.hikayeKart={baslik:'Kara haber',satir:[`${u.ad} vefat etti.`,'Yüreğin ağır; ama yola devam etmen gerek.'],odul:'',dugme:'Tamam'};}catch(e){}}});
  if(!S.soy.olay&&Math.random()<.09){const L=hayatta();if(L.length){const adaylar=OLAY.filter(o=>L.some(u=>(o.uy==='*'||u.rol===o.uy)&&(!o.min||yasUX(u)>=o.min)));if(adaylar.length){const o=P_(adaylar),us=L.filter(u=>(o.uy==='*'||u.rol===o.uy)&&(!o.min||yasUX(u)>=o.min)),u=P_(us);S.soy.olay={k:o.k,u:u.id,gun:S.gun};gunlukYaz('📜 Ailenden mektup var: '+u.ad+'.');}}}
  if(S.soy.olay&&S.gun-S.soy.olay.gun>20){const o=S.soy.olay,u=S.soy.uyeler.find(x=>x.id===o.u);if(u)u.iliski=Math.max(0,u.iliski-5);S.soy.olay=null;gunlukYaz('Mektuba cevap vermedin; ailen üzüldü.');}
 }catch(e){}}
 const P_=a=>a[Math.floor(Math.random()*a.length)];
 const _yg=yasGun;yasGun=function(){const r=_yg.apply(this,arguments);soyGun();return r;};
 const bar=(v,cl)=>`<span class="bar"><i style="width:${Math.max(0,Math.min(100,v))}%;${cl?'background:'+cl:''}"></i></span>`;
 function soyHTML(){try{if(!S.soy||!S.koken)return '';const K=kokenOf(S.soy.koken);if(!K)return '';
  let h=`<h4>${K.ik} Köken: ${K.ad}</h4>`;
  const U=S.soy.uyeler;
  if(!U.length)h+=`<p class="note">Ailen yok; yalnızsın. Bir gün kendi ailen olacak.</p>`;
  else{h+=`<p class="note">Ev: ${CITIES[S.soy.ev].ad}${S.sehir===S.soy.ev?' · şu an evdesin':''}</p>`;
   if(S.soy.olay){const o=OLAY.find(x=>x.k===S.soy.olay.k),u=U.find(x=>x.id===S.soy.olay.u);if(o&&u)h+=`<div class="soyolay"><b>📜 Ailenden haber</b><p>${esc(o.m(u))}</p><div class="chips">${o.s.map((s,i)=>`<button class="chip" data-a="soy" data-t="olay" data-i="${i}">${s[0]}</button>`).join('')}</div></div>`;}
   h+=`<div class="soyliste">${U.map(u=>{const y=yasUX(u);const kd=u.hayatta?'':' olu';return `<div class="soyu${kd}"><div class="up">${por(u)}</div><div class="ub"><b>${esc(u.ad)}</b> <span class="note">${rolAd[u.rol].replace('Baban','Baba').replace('Annen','Anne').replace('Kardeşin','Kardeş').replace('Dedenin',u.cins==='k'?'Nine':'Dede')} · ${y} yaşında${u.hayatta?'':' · vefat etti'}</span><br><span class="note">${esc(u.meslek)}</span>${u.hayatta?`<div class="sk"><span>Sağlık</span>${bar(u.saglik,u.saglik<40?'#e05a4a':'')}<b>${Math.round(u.saglik)}</b></div><div class="sk"><span>Bağ</span>${bar(u.iliski,'#d9a441')}<b>${Math.round(u.iliski)}</b></div>
   <div class="soybtn"><button class="mini" data-a="soy" data-t="mektup" data-i="${u.id}" ${S.gun-u.mek<10?'disabled':''}>✉ Mektup${S.gun-u.mek<10?' ('+(10-(S.gun-u.mek))+' gün)':''}</button><button class="mini" data-a="soy" data-t="para" data-i="${u.id}">💰 50 akçe</button>${S.sehir===S.soy.ev?`<button class="mini" data-a="soy" data-t="ziyaret" data-i="${u.id}" ${S.gun-(u.zyr||-99)<5?'disabled':''}>🏠 Ziyaret</button>`:''}</div>`:''}</div></div>`;}).join('')}</div>`;}
  const hy=(S.hayat||[]);if(hy.length)h+=`<details class="hayatd"><summary>Hayat çizgin</summary><div class="hayat">${hy.map(x=>`<div><b>${x.yas}</b><span>${esc(x.m)}</span></div>`).join('')}${(S.soy.gecmis||[]).map(x=>`<div><b>${Math.floor(x.gun/365)+15}</b><span>${esc(x.m)}</span></div>`).join('')}</div></details>`;
  return h;}catch(e){return '';}}
 const _kh=karakterHTML;karakterHTML=function(){let h=_kh.apply(this,arguments);try{h=h.replace('<h4>⚜ Hizmet</h4>',soyHTML()+'<h4>⚜ Hizmet</h4>');}catch(e){}return h;};
 const _kt=krlTik;krlTik=function(a,b){if(a==='soy'){const t=b.dataset.t;
   if(t==='olay'){const o=OLAY.find(x=>x.k===(S.soy.olay||{}).k),u=S.soy.uyeler.find(x=>x.id===(S.soy.olay||{}).u);if(!o||!u)return true;const f=o.s[+b.dataset.i][1];yap(()=>{const m=f(u);if(!/Yeterli akçen yok/.test(m))S.soy.olay=null;return m;});return true;}
   const u=S.soy.uyeler.find(x=>x.id===b.dataset.i);if(!u)return true;
   if(t==='mektup'){yap(()=>{u.mek=S.gun;u.iliski=Math.min(100,u.iliski+4);const K=kokenOf(S.koken);let m=`${ekTR(u.ad,'ye')} uzun bir mektup yazdın. Cevap günler sonra geldi.`;const r=Math.random();if(r<.3){const g=Math.round(K.gelir*3+10);S.para+=g;m+=` İçinden ${g} akçe çıktı.`;}else if(r<.5){beceriArt(K.uz,2);m+=` Öğüdü aklında kaldı: ${SKAD(K.uz)} +2.`;}return m;});return true;}
   if(t==='para'){yap(()=>{if(S.para<50)return 'Yeterli akçen yok.';S.para-=50;u.iliski=Math.min(100,u.iliski+6);u.saglik=Math.min(100,u.saglik+(u.saglik<60?12:4));return `${ekTR(u.ad,'ye')} 50 akçe yolladın.`;});return true;}
   if(t==='ziyaret'){yap(()=>{u.zyr=S.gun;u.iliski=Math.min(100,u.iliski+8);u.saglik=Math.min(100,u.saglik+5);S.enerji=Math.min(100,(S.enerji||0)+25);return `${u.ad} ile evde bir akşam geçirdin. Yemek sıcaktı, sohbet tatlıydı. Enerjin tazelendi.`;});return true;}
   return true;}return _kt(a,b);};
 const _ku=krlUyariHTML;krlUyariHTML=function(){let h=_ku.apply(this,arguments);try{if(S.soy&&S.soy.olay){const u=S.soy.uyeler.find(x=>x.id===S.soy.olay.u);if(u)h=`<div class="kocbar" data-a="sekme" data-v="karakter" style="cursor:pointer">📜 <b>Ailenden haber var</b> · ${esc(u.ad)} <small>(Karakter sekmesinde)</small></div>`+h;}}catch(e){}return h;};
 if(document.head){const st=document.createElement('style');st.textContent=`.ukizg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:4px 0}.ukizg.ky{padding:6px 12px}.uk{display:flex;flex-direction:column;align-items:center;text-align:center;font-size:13px;line-height:1.2;background:rgba(0,0,0,.2);border:1px solid var(--line);border-radius:12px;padding:6px 4px}.uk .up{width:68px;height:78px;border-radius:10px;overflow:hidden;border:2px solid var(--gold2);margin-bottom:4px}.uk .up svg,.soyu .up svg{width:100%;height:100%;display:block}.uk small{color:var(--muted);font-size:11.5px}
 .yzaman{display:flex;align-items:center;justify-content:center;gap:0;padding:8px 10px}.yzaman i{width:22px;height:2px;background:var(--line);display:block}.ydot{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;border:2px solid var(--line);color:var(--muted);background:rgba(0,0,0,.25)}.ydot.bit{border-color:var(--gold2);color:var(--gold1);background:rgba(234,191,92,.15)}.ydot.on{border-color:#ffeab0;color:#2a1a05;background:linear-gradient(180deg,#f0cb6c,#b8862a);font-weight:700}
 .hayat{display:flex;flex-direction:column;gap:6px;padding:4px 0}.hayat div{display:flex;gap:10px;align-items:baseline;font-size:14.5px;line-height:1.35}.hayat b{min-width:28px;height:28px;border-radius:50%;background:rgba(234,191,92,.18);border:1px solid var(--gold2);color:var(--gold1);display:flex;align-items:center;justify-content:center;font-size:12.5px;flex:none}
 .soyliste{display:flex;flex-direction:column;gap:10px}.soyu{display:flex;gap:10px;background:rgba(0,0,0,.18);border:1px solid var(--line);border-radius:12px;padding:8px}.soyu.olu{opacity:.55;filter:grayscale(1)}.soyu .up{width:70px;height:82px;flex:none;border-radius:10px;overflow:hidden;border:2px solid var(--gold2)}.soyu .ub{flex:1;min-width:0}.soybtn{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
 .soyolay{border:1.5px solid var(--gold2);border-radius:12px;padding:8px 10px;margin:8px 0;background:linear-gradient(180deg,rgba(234,191,92,.12),rgba(0,0,0,.15))}.soyolay p{margin:4px 0 6px}.hayatd summary{cursor:pointer;color:var(--accent);margin:8px 0}`;document.head.appendChild(st);}
})();
