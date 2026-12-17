/* ================= DÜELLO v2 — tam ekran, adım adım, sol/sağ vuruş ve blok ================= */
const HAMLE2={
 sol:{m:'⟵ SOLDAN savuruyor!',k:'sal',dogru:'bsol',w:2.4},
 sag:{m:'SAĞDAN savuruyor! ⟶',k:'sal',dogru:'bsag',w:2.4},
 ust:{m:'⬇ TEPEDEN indiriyor!',k:'sal',dogru:'egil',w:1.4},
 gsol:{m:'Solunu kalkanla kapattı',k:'kor',acik:'vsag',w:1.5},
 gsag:{m:'Sağını kalkanla kapattı',k:'kor',acik:'vsol',w:1.5},
 acik:{m:'Nefes nefese… AÇIK verdi!',k:'acik',w:1}
};
const DUEL_BTN=[['bsol','🛡','Sol blok'],['egil','⬇','Eğil'],['bsag','🛡','Sağ blok'],['vsol','⚔','Sol vuruş'],['vsag','⚔','Sağ vuruş']];
let DUEL_T2=null,DUEL_A=null;
function duelloBaslat(o){const cm=100+zirh()*3,g=vurusGerek(o.ek||0);
 S.duello=Object.assign({can:cm,canMax:cm,kalan:g,gerek:g,tur:0,kayit:[],bitti:false},o);
 S.duello.sure=o.tip==='ogretici'?9:o.tip==='ogrreis'?6:Math.max(2.4,Math.round((o.sure||3.5)*1.05*10)/10);if(!['ogretici','ogrreis'].includes(o.tip)){S.duello.kalan+=1;S.duello.gerek+=1;if(silahsiz()){S.duello.kalan=Math.round(S.duello.kalan*3)+2;S.duello.gerek=S.duello.kalan;S.duello.silahsiz=true;}if(zirh()<3)S.duello.zirhsiz=true;}
 duelloTur();}
function duelloSec(){const d=S.duello;d.karsi=false;if(d.sonraki){const k=d.sonraki;d.sonraki=null;d.karsi=true;return k;}
 const L=Object.keys(HAMLE2);let t=L.reduce((a,k)=>a+HAMLE2[k].w,0)*Math.random();
 for(const k of L){t-=HAMLE2[k].w;if(t<=0)return k;}return 'sol';}
function duelloSaat(){clearTimeout(DUEL_T2);const d=S&&S.duello;if(!d||d.bitti||d.faz!=='sec')return;const t=d.tur;
 d.basla=Date.now();
 DUEL_T2=setTimeout(()=>{if(S&&S.duello&&!S.duello.bitti&&S.duello.tur===t&&S.duello.faz==='sec')duelloCevap(null);},d.sure*1000);}
function duelloTur(){const d=S.duello;if(!d||d.bitti)return;clearTimeout(DUEL_A);
 d.hamle=duelloSec();d.tur++;d.faz='sec';d.anim=null;duelloSaat();}
function duelloCevap(c){const d=S.duello;if(!d||d.bitti||d.faz!=='sec')return;clearTimeout(DUEL_T2);clearTimeout(DUEL_T);
 const H=HAMLE2[d.hamle]||HAMLE2.sol;
 const zor=!['ogretici','ogrreis'].includes(d.tip),tam0=Math.max(4,Math.round(d.hasar*(zor?1.3:1)*(d.zirhsiz?1.5:1)*(1-Math.min(0.4,zirh()/130)))),bekle=(c===null&&!d.girdi),tam=bekle?0:tam0;if(c!==null)d.girdi=1;
 let yedi=0,vur=0,m,anim='bos';
 const vurus=c==='vsol'||c==='vsag';
 if(H.k==='sal'){
  if(c===H.dogru&&c!=='egil'&&zor&&typeof blokTutar==='function'&&d.can>d.canMax*0.25&&Math.random()>blokTutar(d)){const kv=kalkanVar();yedi=Math.min(Math.round(tam*(kv?0.35:0.6)),Math.max(0,Math.floor(d.can-d.canMax*0.25)));/* 162: blok kırılması can götürür ama canı %25'in altına indiremez; doğru oynayan sırf kırılmadan ölmez */d.sonKir=true;m=kv?'💥 Blok kırıldı! Kalkanın sarsıldı, darbenin bir kısmı geçti.':'💥 Blok kırıldı! Boş kolla tutamadın, darbe geçti. Bir kalkan iyi olurdu.';anim='yedi';d.blokKir=(d.blokKir||0)+1;}
  else if(c===H.dogru){d.sonKir=false;m=c==='egil'?'Eğildin! Kılıç başının üstünden geçti; dengesi bozuldu.':'Darbeyi kalkanla karşıladın! Dengesi bozuldu.';d.sonraki=(!zor||Math.random()<0.6)?'acik':(Math.random()<0.5?'sol':'sag');if(d.sonraki!=='acik')m+=' Ama hemen toparlandı!';anim='blok';}
  else if(c===null){yedi=tam;m=bekle?'Rakip seni süzüyor; hazırlan, ilk hamleni yap!':`Geç kaldın! Darbe tam yerine indi.`;anim=bekle?'bos':'yedi';}
  else if(vurus){yedi=tam;if(Math.random()<(zor?0.25:0.4)){vur=1;m='Aynı anda vurdunuz! İkiniz de yara aldınız.';anim='takas';}else{m='Saldırırken açık verdin; onun kılıcı önce indi.';anim='yedi';}}
  else if(c==='egil'||(H.dogru==='egil'&&c!=='egil')){yedi=Math.round(tam*0.5);m=c==='egil'?'Eğildin ama kılıç yandan sıyırdı.':'Kalkanı kaldırdın ama tepeden gelen darbe yarı yarıya geçti.';anim='yedi';}
  else{yedi=tam;m='Yanlış tarafı kapattın! Darbe öbür yandan geldi.';anim='yedi';}
 }else if(H.k==='kor'){
  if(c===H.acik){vur=1;m='Açık tarafından vurdun! Darbe yerine oturdu.';anim='vur';}
  else if(vurus){yedi=Math.round(tam*0.4);m='Kılıcın kalkana çarptı; kısa bir karşılık yedin.';anim='blok';}
  else if(c===null){m='İkiniz de birbirinizi kolladınız.';}
  else{m='Bekledin; o da kalkanının ardında bekledi.';}
 }else{
  if(vurus&&zor&&!d.karsi&&typeof rakipBlok==='function'&&Math.random()<rakipBlok(d)){m='🛡 Rakip son anda kalkanını kaldırdı; darbeni karşıladı!';anim='blok';d.rBlok=(d.rBlok||0)+1;}
  else if(vurus){vur=d.karsi?1:2;m=d.karsi?'Dengesi bozukken vurdun! Darbe yerine oturdu.':'Açığı yakaladın! Ağır bir darbe indirdin.';anim='vur';}
  else{if(!d.karsi&&c!==null&&Math.random()<0.35){yedi=Math.round(tam*0.6);m='Beklerken nefeslendi ve ani bir hamleyle seni yakaladı!';anim='yedi';}else m=c===null?'Fırsatı kaçırdın; toparlandı.':'Fırsatı savunmada harcadın.';}
 }
 d.can=Math.max(0,d.can-yedi);d.kalan=Math.max(0,d.kalan-vur);
 d.anim={t:anim,yedi,vur,m,c,h:d.hamle,id:d.tur};d.faz='sonuc';
 d.kayit.unshift(m+(yedi?` (−${yedi} can)`:'')+(vur?` (${vur} darbe)`:''));d.kayit=d.kayit.slice(0,8);
 render();
 DUEL_A=setTimeout(()=>{const x=S&&S.duello;if(!x||x.bitti)return;
  if(x.kalan<=0)duelloBitir(true);else if(x.can<=0)duelloBitir(false);else duelloTur();render();},['ogretici','ogrreis'].includes(S.duello.tip)?900:520);}
function duelloTeslim(){const d=S.duello;if(!d||d.bitti)return;clearTimeout(DUEL_T2);clearTimeout(DUEL_A);d.kayit.unshift('Kılıcını yere bıraktın.');duelloBitir(false);kaydet();render();}
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(!S||!S.duello||S.duello.bitti)return;if(document.hidden)clearTimeout(DUEL_T2);else if(S.duello.faz==='sec'){duelloSaat();render();}else if(S.duello.faz==='sonuc'){duelloTur();render();}});

function rakipSVG(d){const h=d.faz==='sonuc'&&d.anim?d.anim.h:d.hamle;const r=tohum('rakip'+d.ad);
 const ten=['#e0b48c','#c99a72','#b07f58','#d8a983'][(r>>>0)%4],elb=['#a83a2e','#3a6a9a','#5a7a32','#7a4a8a','#9a6a2a'][(r>>>3)%5],sakal=['#2a1a10','#4a3020','#1a1a1a'][(r>>>5)%3];
 const kul=d.kul||(d.tip==='arena'?(S.sehir?SEHIR_KULTUR(S.sehir):'osm'):'osm');
 const basl=(kul==='osm'||kul==='saf')?`<path d="M118 82 Q150 40 182 82 Q186 94 150 92 Q114 94 118 82Z" fill="#ece4d0" stroke="#b8ab90" stroke-width="2"/><path d="M124 76 Q150 60 176 76" stroke="#c9bc9c" stroke-width="3" fill="none"/><circle cx="150" cy="58" r="5" fill="${elb}"/>`
  :(kul==='mos'||kul==='kir')?`<path d="M116 86 Q118 50 150 48 Q182 50 184 86Z" fill="#5a3a22"/><rect x="114" y="80" width="72" height="12" rx="6" fill="#3a2614"/>`
  :`<path d="M116 88 Q116 50 150 46 Q184 50 184 88 L176 90 Q150 80 124 90Z" fill="#9aa2aa" stroke="#5a6068" stroke-width="2"/><line x1="150" y1="46" x2="150" y2="88" stroke="#5a6068" stroke-width="3"/>`;
 const kilic=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d8dde2" stroke-width="7" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
 const kol=(sx,sy,hx,hy)=>`<path d="M${sx} ${sy} Q${(sx+hx)/2+(hx<150?-10:10)} ${(sy+hy)/2} ${hx} ${hy}" stroke="${elb}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="10" fill="${ten}"/>`;
 const kalkan=(x)=>`<g><circle cx="${x}" cy="170" r="46" fill="#7a5a32" stroke="#c9a24a" stroke-width="6"/><circle cx="${x}" cy="170" r="12" fill="#c9a24a"/><circle cx="${x}" cy="170" r="30" fill="none" stroke="#5a3e1e" stroke-width="3"/></g>`;
 const _P=(DONEM.al().dovus.poz.rakip[h]||DONEM.al().dovus.poz.rakip.acik)({kilic,kol,kalkan});let kollar=_P.kollar||'',on=_P.on||'',arka=_P.arka||'',bas=_P.bas||0;
 const yuz=`<g transform="translate(0 ${bas}) rotate(${h==='acik'?8:0} 150 100)"><circle cx="150" cy="100" r="30" fill="${ten}"/><path d="M128 92 L142 96 M172 92 L158 96" stroke="#1a1008" stroke-width="3.5" stroke-linecap="round"/><circle cx="139" cy="101" r="3" fill="#1a1008"/><circle cx="161" cy="101" r="3" fill="#1a1008"/><path d="M134 116 Q150 108 166 116 Q160 132 150 134 Q140 132 134 116Z" fill="${sakal}"/>${h==='acik'?'<path d="M144 120 Q150 126 156 120" stroke="#5a1a10" stroke-width="3" fill="none"/><text x="196" y="80" font-size="22" fill="#cfe0f0">💨</text>':''}${basl}</g>`;
 const ok=HAMLE2[h]&&HAMLE2[h].k==='sal'?(h==='sol'?`<path class="dok" d="M60 160 L10 160 M10 160 L30 142 M10 160 L30 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:h==='sag'?`<path class="dok" d="M240 160 L290 160 M290 160 L270 142 M290 160 L270 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:`<path class="dok" d="M150 -30 L150 10 M150 10 L132 -8 M150 10 L168 -8" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`):'';
 return `<svg viewBox="0 -44 300 384" preserveAspectRatio="xMidYMid meet"><ellipse cx="150" cy="330" rx="90" ry="12" fill="#000" opacity=".35"/>${arka}
 <path d="M126 236 L112 326 L134 326 L148 244 M174 236 L188 326 L166 326 L152 244" fill="#6a5040" stroke="#1a1008" stroke-width="2"/><path d="M108 318 h30 v12 h-34Z M162 318 h30 l4 12 h-34Z" fill="#2a1a10"/><rect x="140" y="124" width="20" height="14" fill="${ten}"/>
 <path d="M112 134 Q150 122 188 134 L176 242 L124 242Z" fill="${elb}"/><path d="M124 210 L176 210 L177 222 L123 222Z" fill="#c9a24a"/><path d="M150 134 L150 210" stroke="#000" stroke-opacity=".2" stroke-width="3"/>
 ${kollar}${yuz}${on}${ok}</svg>`;}

function duelloHTML(){const d=S.duello;
 if(d.bitti)return `<div class="duelfs">${fsArka(fsDuel(d))}<div class="dsonuc ${d.zafer?'z':'y'}"><h2>${d.zafer?'⚔ Zafer!':'Yenilgi'}</h2><p class="dalt">${esc(d.ad)}</p>${scene('savas')}<p>${esc(d.sonMetin)}</p><div class="log">${d.kayit.slice(0,5).map(x=>`<p>${esc(x)}</p>`).join('')}</div><button class="go" data-a="duelloKapat">Devam et</button></div></div>`;
 const H=HAMLE2[d.hamle]||HAMLE2.sol,A=d.faz==='sonuc'?d.anim:null;
 const seg=Array.from({length:d.gerek},(_,i)=>`<i class="${i<d.kalan?'on':''}"></i>`).join('');
 const cp=d.can/d.canMax;
 const kalanSn=d.faz==='sec'&&d.basla?Math.max(0.3,d.sure-(Date.now()-d.basla)/1000):d.sure;
 const ust=A?`<div class="dmesaj ${A.t}">${esc(A.m)}</div>`:`<div class="dmesaj tel ${H.k}">${esc(H.m)}</div>`;
 const ipucu=A?'':H.k==='sal'?(H.dogru==='egil'?'Eğil!':'Doğru tarafı blokla!'):H.k==='kor'?'Açık tarafa vur!':'Şimdi vur!';
 return `<div class="duelfs">${fsArka(fsDuel(d))}
 <div class="dust"><div class="dad2">${esc(d.ad)}${d.silahsiz?' <small class="uyari">✊ silahsız</small>':''}${d.zirhsiz?' <small class="uyari">zırhsız</small>':''}</div><div class="dseg">${seg}</div><button class="dteslim" data-a="duelloTeslim">🏳 Teslim</button></div>
 ${ust}
 <div class="dsaat">${d.faz==='sec'?`<i style="animation-duration:${kalanSn}s" data-t="${d.tur}"></i>`:''}</div>
 <div class="dsahne ${A?'a-'+A.t:''}" data-k="${A?A.id:''}">${rakipSVG(d)}${A&&A.vur?`<b class="dsayi vur">−${A.vur} darbe</b>`:''}${A&&A.yedi?`<b class="dsayi yedi">−${A.yedi}</b>`:''}${A&&A.t==='blok'?'<b class="dkivilcim">✦</b>':''}${!A?`<span class="dipucu">${ipucu}</span>`:''}</div>
 <div class="dcan"><span>${esc(S.ad)}</span><span class="bar"><i style="width:${cp*100}%;background:${cp<0.35?'var(--red)':'var(--green)'}"></i></span><b>${d.can}</b></div>
 <div class="dbtn">${DUEL_BTN.map(([k,i,a])=>`<button class="${k[0]==='v'?'vur':'blk'} ${A&&A.c===k?'sec':''} ${!A&&d.tip==='ogretici'&&duelDogru(H,k)?'ipucu':''}" data-a="duello" data-k="${k}" ${A?'disabled':''}><b>${i}</b>${a}</button>`).join('')}</div>
 <p class="dnot">Sol/sağ: ekranda gördüğün taraf. Saldırıyı doğru bloklarsan dengesi bozulur, ardından vur. Kalkanla kapattığı tarafa değil, öbür tarafa vur.</p>
 </div>`;}
