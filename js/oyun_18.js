/* ================= ADIM 178: CEPHE ÇATIŞMASI — savaşta "⚔ Saflara dal" artık düello değil, bir düşman mangasına karşı taktik çarpışma =================
   Düellodan farkı: tek rakip ve refleks yerine birden çok düşman, sıra ve hedef seçimi. Süre baskısı yok; düşünerek oynanır.
   ÜST  : düşman mangası, kalanlar, SIRA şeridi (kim ne zaman vuracak) ve en yakın tehdidin niyeti.
   ORTA : meydan — ön safta 3 er, arkada nişancı ve komutan; duman, kıvılcım, cephe hareketi.
   ALT  : can · enerji · moral, hedef bilgisi ve 6 hamle.
   DÜŞMANLAR (her birinin zayıf noktası ayrı):
     🛡 Kalkanlı Er  — hızlı vuruş kalkana işlemez; 🔨 Delici darbe kalkanı kırar. Yanındaki düşerse açıktan (yandan) hızlı vuruş da işler.
     🔱 Mızrakçı     — saplamaya hazırlanırken (⚠) ya 🛡 Savun (mızrak boşa düşer, dengesi bozulur) ya da ⚡ Hızlı vuruşla menzili kapat (çift hasar).
     🏹 Nişancı      — arkada nişan alır (3→2→1). Ön hat yarılınca vurulabilir; her isabet ya da 🌀 Savurma nişanını bozar.
     👑 Komutan      — ön hat ayaktayken baskı yapar (moralin düşer, erleri sertleşir). Ön hat çökünce öne çıkar;
                       hızlı vuruşları savuşturur. Vuruşunu 🛡 Savun ile karşılarsan dengesi bozulur → o an 🔨 Delici darbe.
   HAMLELER: ⚡ Hızlı (8 enerji) · 🔨 Delici (22) · 🌀 Savurma (26 enerji, −4 moral: tüm ön safı sarsar, sıralarını geciktirir)
             🛡 Savun (+4 enerji) · 😮‍💨 Toparlan (+35 enerji, +6 moral ama korunmasızsın) · ↩ Saflara dön
   MORAL: düşman düşürmek yükseltir; yara almak ve komutan baskısı düşürür. 25'in altında elin titrer; 0'da geri çekilirsin. */
(function(){
if(typeof window==='undefined'||window.__cp178||typeof savasTamHTML!=='function')return;window.__cp178=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__cpTmp=fab(f);try{(0,eval)(ad+'=window.__cpTmp');}catch(e){}}
let _sd=8080;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const TIP={
 kalkan:{ad:'Kalkanlı Er',ik:'🛡',can:3,sira:3,vur:7},
 mizrak:{ad:'Mızrakçı',ik:'🔱',can:2,sira:3,vur:13},
 nisan:{ad:'Nişancı',ik:'🏹',can:1,sira:3,vur:15},
 komutan:{ad:'Komutan',ik:'👑',can:4,sira:2,vur:11}};
const HAMLE={hizli:{ik:'⚡',ad:'Hızlı',en:8},delici:{ik:'🔨',ad:'Delici',en:22},savur:{ik:'🌀',ad:'Savurma',en:26},savun:{ik:'🛡',ad:'Savun',en:0},toparlan:{ik:'😮‍💨',ad:'Toparlan',en:0}};
const POS={on:[[55,205],[150,212],[245,205]],arka:[[95,128],[205,128]]};
const kul=()=>{try{const sv=S.savas;return /korsan|reis/i.test(sv.dusman.ad)?'kor':/haydut|eşkıya|çete|Deli|Kara|Kanlı/i.test(sv.dusman.ad)?'hay':'ord';}catch(e){return 'ord';}};
function adlar(){const k=kul();return k==='hay'?{kalkan:'Kalkanlı eşkıya',mizrak:'Mızraklı haydut',nisan:'Tüfekli haydut',komutan:'Çete reisi'}:k==='kor'?{kalkan:'Kalkanlı korsan',mizrak:'Kancalı korsan',nisan:'Tüfekli korsan',komutan:'Korsan reisi'}:{kalkan:'Kalkanlı er',mizrak:'Mızrakçı',nisan:'Nişancı',komutan:'Bölükbaşı'};}
function kur(o){o=o||{};const A=o.adlar||adlar();const on=o.on||(R()<0.5?['kalkan','mizrak','kalkan']:['mizrak','kalkan','mizrak']);const arka=['nisan','komutan'];
 const D=[];on.forEach((t,i)=>D.push({t,ad:(o.onAd&&o.onAd[i])||A[t],sira:1+((i+1)%3)+(t==='mizrak'?1:0),can:TIP[t].can,max:TIP[t].can,row:'on',p:i,kalkan:t==='kalkan'}));
 arka.forEach((t,i)=>D.push({t,ad:A[t],sira:t==='nisan'?3:2,can:TIP[t].can,max:TIP[t].can,row:'arka',p:i}));
 const can=cl(Math.round(S.can??100),20,100);
 S.cephe={mod:o.mod||'savas',c:o.c||null,ad:o.ad||null,gk:o.gk||1,d:D,can,canMax:100,en:100,mor:o.mod==='cete'?60:cl(Math.round(S.asker&&S.asker.moral||60),40,90),tur:1,hedef:1,olu:0,komOlu:false,fx:null,fxId:0,log:[],bitti:false,baskiMsg:false,ilkOn:3};}
const yasar=C=>C.d.filter(e=>e.can>0);
const onYasar=C=>C.d.filter(e=>e.can>0&&e.row==='on');
function hedefOlur(C,e){if(!e||e.can<=0)return false;if(e.row==='on')return true;return onYasar(C).length<C.ilkOn;}
function hedefDuzelt(C){if(!hedefOlur(C,C.d[C.hedef])){const i=C.d.findIndex(e=>hedefOlur(C,e));C.hedef=i<0?0:i;}}
const zr=()=>{try{return 1-Math.min(0.4,zirh()/130);}catch(e){return 1;}};
function fx(C,i,t,txt){C.fxId++;C.fx={i,t,txt,id:C.fxId};}
function yanAcik(C,e){if(e.row!=='on')return false;return C.d.some(o=>o.row==='on'&&o!==e&&o.can<=0&&Math.abs(o.p-e.p)===1);}
/* ---- oyuncu hamlesi ---- */
function hamle(k){const C=S.cephe;if(!C||C.bitti)return;hedefDuzelt(C);const e=C.d[C.hedef],H=HAMLE[k],M=[];
 if(k==='delici'&&C.en<H.en){toast('Enerjin yetmiyor; savun ya da toparlan.');return;}
 if(k==='savur'&&C.en<H.en){toast('Savurma için enerjin yetmiyor.');return;}
 C.en-=H.en;let savun=false,acik=false,iptal=null;const titrek=C.mor<25&&R()<0.3;
 const vur=(x,n,neden)=>{if(n<=0)return;if(titrek&&n>0){n-=1;M.push('Elin titriyor; darbe hafif kaldı.');if(n<=0)return;}x.can=Math.max(0,x.can-n);x.dengesiz=false;
  if(x.t==='nisan'&&x.can>0){x.sira=Math.max(x.sira,3);M.push(`${x.ad}: nişanı bozuldu.`);}
  if(x.can<=0){C.olu++;C.mor=cl(C.mor+8,0,100);if(x.t==='komutan')C.komOlu=true;M.push(`☠ ${x.ad} düştü!${neden?' '+neden:''}`);fx(C,C.d.indexOf(x),'olu','☠ DÜŞTÜ');}
  else{M.push(`${neden||'İsabet'} (−${n})`);fx(C,C.d.indexOf(x),'vur','💥 −'+n);}};
 if(k==='hizli'){const bitkin=C.en<0;if(bitkin)C.en=0;
  if(bitkin&&R()<0.5){M.push('Nefesin kesik; vuruşun boşa gitti.');fx(C,C.hedef,'blok','boşa');}
  else if(e.t==='kalkan'&&e.kalkan&&!yanAcik(C,e)){M.push(`Kılıcın ${e.ad.toLowerCase()} kalkanına çarptı.`);fx(C,C.hedef,'blok','🛡 KALKAN');}
  else if(e.t==='komutan'&&!e.dengesiz){M.push(`${e.ad} hızlı vuruşunu kolayca savuşturdu.`);fx(C,C.hedef,'blok','SAVUŞTURDU');}
  else if(e.t==='mizrak'&&e.sira===1){iptal=e;vur(e,2,'Menzili kapattın, mızrağın içine girdin!');}
  else vur(e,e.dengesiz?2:1,e.dengesiz?'Dengesi bozukken vurdun!':e.t==='kalkan'?'Yanından açık buldun!':'');}
 else if(k==='delici'){
  if(e.t==='kalkan'&&e.kalkan){e.kalkan=false;C.mor=cl(C.mor+4,0,100);vur(e,1,'🔨 Kalkanı parçaladın!');if(e.can>0)fx(C,C.hedef,'kir','🔨 KALKAN KIRILDI');}
  else if(e.t==='komutan')vur(e,e.dengesiz?3:1,e.dengesiz?'🔨 Dengesi bozukken ağır darbe!':'Ağır darbeyi zırhı tuttu.');
  else vur(e,2,'🔨 Delici darbe!');}
 else if(k==='savur'){C.mor=cl(C.mor-4,0,100);let n=0;onYasar(C).forEach(x=>{x.sira+=1;if(!(x.t==='kalkan'&&x.kalkan)&&x.t!=='komutan'){x.can=Math.max(0,x.can-1);n++;if(x.can<=0){C.olu++;C.mor=cl(C.mor+8,0,100);M.push(`☠ ${x.ad} düştü!`);}}});
  C.d.filter(x=>x.t==='nisan'&&x.can>0).forEach(x=>{x.sira+=1;});fx(C,-1,'alan','🌀 SAF SARSILDI');M.push(`Geniş bir savurmayla ön safı geri ittin${n?'; '+n+' kişiyi yaraladın':''}. Toz dumandan nişancı göremiyor.`);}
 else if(k==='savun'){savun=true;C.en=Math.min(100,C.en+4);M.push('Kalkanını kaldırıp safı tuttun.');}
 else if(k==='toparlan'){acik=true;C.en=Math.min(100,C.en+35);C.mor=cl(C.mor+6,0,100);M.push('Bir adım geri çekilip soluklandın.');}
 /* ---- düşman sırası ---- */
 const on2=onYasar(C).length,kom=C.d.find(x=>x.t==='komutan'&&x.can>0);
 if(kom&&kom.row==='arka'&&on2<=1){kom.row='on';{const dol=onYasar(C).map(x=>x.p);kom.p=[1,0,2].find(q=>!dol.includes(q));if(kom.p==null)kom.p=1;}kom.sira=2;M.push(`👑 ${kom.ad} öne çıktı! "Bana bırakın!"`);fx(C,C.d.indexOf(kom),'kom','👑 KOMUTAN ÖNE ÇIKTI');}
 let yedi=0;const baski=kom&&kom.row==='arka'&&on2>=2;C.akt=[];
 if(baski){C.mor=cl(C.mor-2,0,100);}
 yasar(C).forEach(x=>{if(x===iptal){x.sira=TIP[x.t].sira;return;}x.sira-=1;if(x.sira>0)return;x.sira=TIP[x.t].sira+(R()<0.25?1:0);if(!(x.t==='komutan'&&x.row==='arka'))C.akt.push(C.d.indexOf(x));
  if(x.t==='komutan'&&x.row==='arka'){M.push(`👑 ${x.ad} adamlarını kamçılıyor: "Sıkı durun!"`);return;}
  let d=Math.round(TIP[x.t].vur*(C.gk||1))+(baski&&x.t!=='komutan'?2:0);
  if(x.t==='mizrak'){if(savun){x.dengesiz=true;x.sira+=1;M.push(`🔱 ${x.ad} saplayışı kalkanına kaydı; dengesi bozuldu!`);fx(C,C.d.indexOf(x),'denge','💫 DENGESİ BOZUK');return;}}
  else if(x.t==='komutan'){if(savun){x.dengesiz=true;M.push(`👑 ${x.ad} vuruşunu karşıladın; sendeledi!`);fx(C,C.d.indexOf(x),'denge','💫 DENGESİ BOZUK');return;}}
  else if(x.t==='nisan'){d=Math.round(d*(savun?(typeof kalkanVar==='function'&&kalkanVar()?0.2:0.55):1));M.push(`🏹 ${x.ad} ateş etti!`);}
  else if(savun)d=Math.round(d*0.25);
  if(acik)d=Math.round(d*1.25);
  d=Math.max(1,Math.round(d*zr()));yedi+=d;if(x.t!=='nisan')M.push(`${TIP[x.t].ik} ${x.ad} vurdu.`);});
 if(yedi){C.can=Math.max(0,C.can-yedi);C.mor=cl(C.mor-5,0,100);C.yedi={n:yedi,id:C.fxId+1};if(!C.fx||C.fx.t!=='olu')fx(C,-2,'yedi','🩸 −'+yedi);else C.fxId++;}
 C.en=Math.min(100,C.en+6);C.tur++;C.log=M.slice(-3);C.aktId=C.fxId;
 hedefDuzelt(C);
 if(!yasar(C).length)return bitir('zafer');
 if(C.can<=15)return bitir('yarali');
 if(C.mor<=0)return bitir('moral');
 render();}
function bitir(n){const C=S.cephe;C.bitti=n;const sv=C.mod==='savas'?S.savas:null;let chg=[];
 if(C.mod==='cete'){try{const y=S.yeralti||{};const Ce=y.cete&&y.cete[C.c];const k0=S.can??100;S.can=cl(Math.round(C.can),5,100);
   if(n==='zafer'){kazan('dovus',10+C.olu*2);kazan('taktik',3);if(Ce)Ce.n=Math.max(5,Ce.n-2);y.kapi={c:C.c,rd:4,hp:Math.min(1,C.can/100+0.15)};chg.push([`☠ ${C.olu} adam düştü`,true]);}
   else{if(Ce)Ce.il=Math.max(0,Ce.il-(n==='don'?10:15));if(n!=='don')S.para=Math.max(0,S.para-150);S.can=Math.max(5,S.can-(n==='don'?5:15));y.kapi=null;kazan('dovus',4+C.olu);chg.push([`☠ ${C.olu} adam düştü`,C.olu>0]);chg.push([`🏴 Çete ilişkisi −${n==='don'?10:15}`,false]);if(n!=='don')chg.push(['💰 −150 akçe',false]);}
   if(S.can!==k0)chg.push([`❤ Can ${S.can-k0}`,S.can>=k0]);try{y.heat=Math.min(100,(y.heat||0)+4);}catch(e){}}catch(e){if(window.console)console.error('cp178 cete',e);}C.chg=chg;render();return;}
 try{if(sv){const k=Math.min(C.olu,sv.dusman.sayi);sv.dusman.sayi-=k;sv.benOldurdum=(sv.benOldurdum||0)+k;sv.dmoral=cl(sv.dmoral-3*k-(C.komOlu?20:0),0,100);S.asker.moral=cl(S.asker.moral+k+(C.komOlu?6:0),0,100);
  sv.kayit.push(n==='zafer'?`Saflara daldın; ${k} düşmanı kendi elinle düşürdün${C.komOlu?', komutanları da aralarında':''}.`:`Saflara daldın, ${k} düşman düşürdün ama geri çekilmek zorunda kaldın.`);}
  const k0=S.can??100;S.can=cl(Math.round(C.can),5,100);if(S.can!==k0)chg.push([`❤ Can ${S.can-k0}`,S.can>=k0]);
  kazan('dovus',3+C.olu*2);kazan('taktik',2);chg.unshift([`☠ ${C.olu} düşman`,true]);if(C.komOlu)chg.push(['👑 Komutanları düştü · düşman morali −20',true]);}catch(e){}
 C.chg=chg;render();}
function kapat(){const C=S.cephe;if(C&&C.mod==='cete'){S.cephe=null;if(C.bitti==='zafer'&&window.__kapi154){try{S.son=null;window.__kapi154.baslat(C.c,4);}catch(e){}}try{kaydet();}catch(e){}render();return;}const sv=S.savas;S.cephe=null;if(sv&&!sv.bitti){sv.faz='sec';try{savasSonKontrol();}catch(e){}}try{kaydet();}catch(e){}render();}
/* ---- çizim ---- */
const IMG={kalkan:['cp_kalkan',257],mizrak:['cp_mizrak',221],nisan:['cp_nisanci',280],komutan:['cp_komutan',284]};
const IMGC={kalkan:['cp_c_bekci',229],mizrak:['cp_c_kolcu',310],nisan:['cp_c_tufekli',271],komutan:['cp_c_sagkol',225]};
const FH=124;
function figImg(e,C){const T=(C.mod==='cete'?IMGC:IMG)[e.t];if(!T)return '';const w=Math.round(FH*T[1]/380);const ayna=e.row==='on'&&e.p===2&&e.t!=='komutan';
 return `<image href="kart/cephe/${T[0]}.webp" x="${-w/2}" y="${-FH}" width="${w}" height="${FH}" ${ayna?'transform="scale(-1 1)"':''} class="cpimg"/>`;}
function silu(e,i,C){const sec=i===C.hedef&&!C.bitti,ol=e.can<=0,hd=hedefOlur(C,e),uyar=e.can>0&&e.sira===1&&!(e.t==='komutan'&&e.row==='arka');
 const P=e.row==='on'?POS.on[e.p]:POS.arka[e.p],sc=e.row==='on'?(e.t==='komutan'?1.12:1):0.7;
 const ten='#140d08',rim=e.t==='komutan'?'#f2c75c':'#c0502a';
 let s=`<path d="M-9 -30 L-13 0 L-5 0 L0 -26 L5 0 L13 0 L9 -30Z" fill="${ten}"/><path d="M-13 -68 Q0 -74 13 -68 L11 -30 L-11 -30Z" fill="${ten}" stroke="${rim}" stroke-width="1.2"/><circle cx="0" cy="-79" r="9" fill="${ten}" stroke="${rim}" stroke-width="1.2"/>`;
 if(e.t==='kalkan')s+=`<path d="M-4 -86 Q0 -96 4 -86Z" fill="${rim}"/>`+(e.kalkan?`<ellipse cx="-9" cy="-48" rx="15" ry="21" fill="#3a2614" stroke="#b08a4a" stroke-width="2.2"/><circle cx="-9" cy="-48" r="4" fill="#b08a4a"/>`:`<path d="M-20 -60 L-10 -52 L-16 -40 L-6 -34 L-12 -28" stroke="#8a6a3a" stroke-width="3" fill="none"/>`)+`<path d="M10 -62 L22 -40" stroke="#c8ced6" stroke-width="3" stroke-linecap="round"/>`;
 if(e.t==='mizrak')s+=uyar?`<path d="M6 -56 L-14 30" stroke="#8a6a3a" stroke-width="3.2"/><path d="M-14 30 L-19 16 L-8 20Z" fill="#ff6a4a"/><circle cx="-14" cy="28" r="7" fill="#ff6a4a" opacity=".35" class="cpnab"/>`:`<path d="M8 -50 L-10 -130" stroke="#8a6a3a" stroke-width="3.2"/><path d="M-10 -130 L-14 -116 L-5 -118Z" fill="#c8ced6"/>`;
 if(e.t==='nisan')s+=`<path d="M-4 -62 L34 -66" stroke="#5a4030" stroke-width="4" stroke-linecap="round"/><path d="M8 -62 L4 -52" stroke="#2a1a10" stroke-width="3"/><path d="M-8 -86 Q0 -98 10 -86Z" fill="#3a2a1a"/>`+(e.can>0?`<g class="cpnisan"><circle cx="40" cy="-66" r="${4+(3-Math.max(0,e.sira))*3}" fill="none" stroke="#ff5a4a" stroke-width="1.5" opacity="${0.3+(3-Math.max(0,e.sira))*0.22}"/></g>`:'');
 if(e.t==='komutan')s+=`<path d="M0 -88 Q-6 -110 4 -120 Q2 -104 6 -92Z" fill="#f2c75c"/><path d="M-13 -66 Q-24 -30 -18 -4 L-8 -30Z" fill="#5a1010"/><path d="M12 -64 L26 -36" stroke="#e8c25a" stroke-width="3.4" stroke-linecap="round"/>`+(e.row==='arka'?`<path d="M-26 0 V-120" stroke="#2a1a0e" stroke-width="2.4"/><path d="M-26 -120 h26 l-6 8 l6 8 h-26Z" fill="${C.mod==='cete'||kul()==='hay'?'#2a2a2a':'#8b1d1d'}"/>`:'');
 const im=figImg(e,C);if(im){s=(uyar?`<ellipse cx="0" cy="1" rx="30" ry="8" fill="#ff3a1a" opacity=".55" class="cpnab"/>`:'')+im;
  if(e.t==='kalkan'&&!e.kalkan&&e.can>0)s+=`<g transform="translate(${e.p===2?-18:18} -62)"><circle r="10" fill="#1a0e08" stroke="#c0502a" stroke-width="1.5"/><text y="4" text-anchor="middle" font-size="11">💔</text></g>`;
  if(e.t==='nisan'&&e.can>0)s+=`<circle cx="44" cy="-104" r="${4+(3-Math.max(0,e.sira))*3}" fill="none" stroke="#ff5a4a" stroke-width="1.6" opacity="${0.3+(3-Math.max(0,e.sira))*0.22}" class="cpnab"/>`;}
 if(e.dengesiz&&e.can>0)s+=`<text x="0" y="-${FH+6}" text-anchor="middle" font-size="16">💫</text>`;
 const pip=Array.from({length:e.max},(_,j)=>`<rect x="${-e.max*5+j*10}" y="-${FH+16}" width="8" height="5" rx="1.5" fill="${j<e.can?'#e0614f':'#3a2a1a'}" stroke="#000" stroke-width=".6"/>`).join('');
 const sr=e.can>0?(e.t==='komutan'&&e.row==='arka'?`<g transform="translate(22 ${-FH-24})"><circle r="10" fill="#3a2a10" stroke="#f2c75c"/><text y="4" text-anchor="middle" font-size="11">📯</text></g>`:`<g transform="translate(22 ${-FH-24})"><circle r="10" fill="${uyar?'#b3261e':'#2a1c10'}" stroke="${uyar?'#ffd0a0':'#c99a3c'}" stroke-width="1.4" class="${uyar?'cpnab':''}"/><text y="4" text-anchor="middle" font-size="${uyar?11:12}" font-weight="bold" fill="#fff">${uyar?'⚠':e.sira}</text></g>`):'';
 const kilit=e.can>0&&!hd?`<text x="0" y="-50" text-anchor="middle" font-size="13" fill="#c9b48a">🔒</text>`:'';
 const vuruldu=C.fx&&C.fx.i===i&&['vur','kir','olu'].includes(C.fx.t);const saldirdi=C.akt&&C.aktId===C.fxId&&C.akt.includes(i)&&e.can>0;
 return `<g class="cpE${ol?' olu':''}${sec?' sec':''}${vuruldu?' cpvur':''}${saldirdi?' cplunge':''}" transform="translate(${P[0]} ${P[1]}) scale(${sc})" data-cp="hedef" data-i="${i}">${sec?`<ellipse cx="0" cy="2" rx="26" ry="7" fill="none" stroke="#f2c75c" stroke-width="2.4" class="cpnab"/>`:''}<ellipse cx="0" cy="2" rx="22" ry="5" fill="#000" opacity=".4"/><g class="cpG" style="animation-delay:-${(i*0.37).toFixed(2)}s">${s}</g>${ol?'':pip+sr+kilit}<rect x="-34" y="${-FH-30}" width="68" height="${FH+40}" fill="transparent"/></g>`;}
function sahne(C){const k=C.mod==='cete'?'hay':kul();const fxx=C.fx;let pop='';
 if(fxx){const e=fxx.i>=0?C.d[fxx.i]:null;const P=e?(e.row==='on'?POS.on[e.p]:POS.arka[e.p]):[150,150];pop=`<g class="cppop ${fxx.t}" data-k="${fxx.id}"><text x="${P[0]}" y="${(fxx.t==='yedi'?190:P[1]-(e&&e.row==='on'?110:90))}" text-anchor="middle">${fxx.txt}</text></g>`+(e&&(fxx.t==='vur'||fxx.t==='kir'||fxx.t==='olu')?`<path d="M${P[0]-40} ${P[1]-110} Q${P[0]+10} ${P[1]-70} ${P[0]+36} ${P[1]-10}" class="cpiz" pathLength="100"/><g class="cpkiv" data-k="${fxx.id}">${[0,1,2,3,4,5].map(j=>`<circle cx="${P[0]}" cy="${P[1]-50}" r="2" fill="#ffd27a" style="--dx:${Math.round(Math.cos(j)*30)}px;--dy:${Math.round(Math.sin(j*1.7)*24)}px"/>`).join('')}</g>`:'');}
 return `<svg viewBox="0 0 300 236" preserveAspectRatio="xMidYMid slice" class="cpsvg"><defs><radialGradient id="cpG1" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="${k==='kor'?'#3a3a4a':'#5a3a1e'}"/><stop offset="1" stop-color="#0c0806"/></radialGradient><radialGradient id="cpT" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffb04a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient></defs>
 <rect width="300" height="236" fill="url(#cpG1)"/><image href="kart/cephe/${C.mod==='cete'?'cp_arka_sokak':'cp_arka_meydan'}.jpg" x="0" y="0" width="300" height="236" preserveAspectRatio="xMidYMid slice"/><rect width="300" height="236" fill="#000" opacity=".18"/>${false&&C.mod==='cete'?`<path d="M0 0 H70 V150 L0 170Z" fill="#1a120c"/><path d="M300 0 H230 V150 L300 170Z" fill="#1a120c"/><path d="M70 40 H230 V150 H70Z" fill="#221710"/><path d="M128 70 H172 V150 H128Z" fill="#0c0806" stroke="#5a3e1e" stroke-width="3"/><path d="M130 72 Q150 56 170 72" fill="none" stroke="#5a3e1e" stroke-width="3"/>${[0,1,2,3].map(j=>`<path d="M${8+j*14} ${30+j*22} h40 M${252-j*14} ${30+j*22} h40" stroke="#2e2016" stroke-width="2"/>`).join('')}<path d="M0 150 L70 150 L230 150 L300 150 V236 H0Z" fill="#2a1e14"/><path d="M0 170 L300 170 M0 196 L300 196 M60 150 L20 236 M150 150 V236 M240 150 L280 236" stroke="#1a120c" stroke-width="1.5"/>`:``}
 <circle cx="${C.mod==='cete'?40:30}" cy="${C.mod==='cete'?80:70}" r="46" fill="url(#cpT)" class="cpmesale"/><circle cx="${C.mod==='cete'?262:270}" cy="${C.mod==='cete'?80:70}" r="46" fill="url(#cpT)" class="cpmesale" style="animation-delay:-.7s"/>
 ${[0,1,2,3].map(j=>`<ellipse cx="${40+j*70}" cy="${118+(j%2)*10}" rx="46" ry="14" fill="#6a5a4a" opacity=".16" class="cpduman" style="animation-delay:-${j*2.3}s"/>`).join('')}
 ${C.d.map((e,i)=>e.row==='arka'?silu(e,i,C):'').join('')}${C.d.map((e,i)=>e.row==='on'?silu(e,i,C):'').join('')}
 ${[0,1,2,3,4,5,6].map(j=>`<circle cx="${20+j*44}" cy="230" r="1.6" fill="#ffb04a" class="cpkor" style="animation-delay:-${(j*0.9).toFixed(1)}s"/>`).join('')}
 <path d="M0 236 L0 222 Q20 214 30 222 L40 210 L52 222 Q70 212 84 224 L96 212 L108 224 Q130 214 150 224 L162 212 L174 224 Q196 214 214 224 L226 210 L238 224 Q260 214 276 222 L290 212 L300 222 V236Z" fill="#0a0604"/>${pop}</svg>`;}
function siraSerit(C){const L=yasar(C).filter(e=>!(e.t==='komutan'&&e.row==='arka')).slice().sort((a,b)=>a.sira-b.sira);const kom=C.d.find(x=>x.t==='komutan'&&x.can>0&&x.row==='arka');
 return L.map(e=>`<span class="${e.sira===1?'s1':''}">${TIP[e.t].ik}<b>${e.sira===1?'⚠':e.sira}</b></span>`).join('<i>›</i>')+(kom?`<span class="km">👑<b>📯</b></span>`:'');}
function niyet(C){const n=yasar(C).filter(e=>e.sira===1&&!(e.t==='komutan'&&e.row==='arka'));const kom=C.d.find(x=>x.t==='komutan'&&x.can>0);
 if(!n.length){if(kom&&kom.row==='arka'&&onYasar(C).length>=2)return '👑 Komutan arkadan baskı yapıyor: erleri sertleşti, moralin eriyor. Ön hattı kır!';return 'Bu tur kimse vurmayacak: saldırmanın tam zamanı.';}
 const p=n.map(e=>e.t==='mizrak'?`🔱 ${e.ad} saplayacak — 🛡 Savun ya da ⚡ ile menzili kapat`:e.t==='nisan'?`🏹 ${e.ad} ateş edecek — 🛡 Savun ya da onu vur`:e.t==='komutan'?`👑 ${e.ad} vuracak — 🛡 Savun, dengesini boz`:`🛡 ${e.ad} vuracak`);return '⚠ '+p.join(' · ');}
function ipucu(C,k){const e=C.d[C.hedef];if(!e||e.can<=0)return '';
 if(k==='hizli'){if(e.t==='kalkan'&&e.kalkan&&!yanAcik(C,e))return 'kalkana işlemez';if(e.t==='komutan'&&!e.dengesiz)return 'savuşturur';if(e.t==='mizrak'&&e.sira===1)return 'menzili kapat ×2';if(e.dengesiz)return 'dengesiz ×2';return '1 hasar';}
 if(k==='delici'){if(e.t==='kalkan'&&e.kalkan)return 'kalkanı kırar';if(e.t==='komutan')return e.dengesiz?'×3 !':'zırh tutar';return '2 hasar';}
 if(k==='savur')return 'ön saf geri';if(k==='savun')return '+4 · karşıla';if(k==='toparlan')return '+35 · açık';return '';}
function cepheHTML(){const C=S.cephe,sv=S.savas;hedefDuzelt(C);const e=C.d[C.hedef];
 const bar=(v,c)=>`<span class="bar"><i style="width:${cl(v,0,100)}%;background:${c}"></i></span>`;
 if(C.bitti){const z=C.bitti==='zafer',ct=C.mod==='cete';return `<div class="duelfs svfs cpfs">${typeof fsArka==='function'?fsArka(ct?'arka':'savas'):''}<div class="cpson ${z?'z':''}"><h2>${z?(ct?'🚪 Kapı açıldı!':'⚔ Saf yarıldı!'):C.bitti==='moral'?'Cesaretin kırıldı':C.bitti==='don'?(ct?'Kapıdan kaçtın':'Saflarına döndün'):'Yaralı geri çekildin'}</h2><p>${ct?(z?`Reisin adamları yerde inliyor. ${esc(C.ad||'Reis')} kılıcını çekip avluya çıktı: “Demek sensin…”`:'Adamlar seni sokağa fırlattı; kapı arkandan çarpıldı.'):z?'Karşındaki manga dağıldı; adamların arkandan haykırarak ilerliyor.':C.bitti==='moral'?'Saflar üstüne yürüdü; adamların seni kendi hattına çekti.':C.bitti==='don'?'Bir nefes için saflarının arkasına çekildin.':'Kan kaybediyorsun; yoldaşların seni kalkanlarla geri çekti.'}</p>${sahne(C)}<div class="cpchg">${(C.chg||[]).map(([t,iyi])=>`<span class="${iyi?'i':'k'}">${t}</span>`).join('')}</div><button class="go" data-cp="kapat">${ct?(z?'⚔ Reisle düelloya':'Sokağa dön'):'Savaşa dön'}</button></div></div>`;}
 const kal=yasar(C).length,top=C.d.length,ct=C.mod==='cete',kom=C.d.find(x=>x.t==='komutan');const gerg=kom&&kom.row==='on'&&kom.can>0;
 const B=k=>{const H=HAMLE[k],yok=(k==='delici'||k==='savur')&&C.en<H.en;return `<button class="cpb ${k}" data-cp="h" data-k="${k}" ${yok?'disabled':''}><b>${H.ik}</b>${H.ad}<small>${yok?'enerji yok':ipucu(C,k)}</small>${H.en?`<em>${H.en}</em>`:''}</button>`;};
 return `<div class="duelfs svfs cpfs${gerg?' gergin':''}${C.yedi&&C.fx&&C.fx.t==='yedi'?' cpsars':''}" data-k="${C.fxId}">${typeof fsArka==='function'?fsArka(ct?'arka':'savas'):''}
 <div class="cpust"><div class="cpad"><b>${C.mod==='cete'?'🏴 '+esc(C.ad||'Çete')+' · kapıdakiler':'⚔ '+esc(sv?sv.dusman.ad:'Düşman')+' · ön saf'}</b><small>${kal}/${top} ayakta · tur ${C.tur}</small></div><div class="cpsira">${siraSerit(C)}</div></div>
 <div class="cpniyet">${niyet(C)}</div>
 <div class="cpsahne">${sahne(C)}</div>
 <div class="cplog">${C.log.map(x=>`<p>${esc(x)}</p>`).join('')||'<p>Hedefe dokun, sonra hamleni seç.</p>'}</div>
 <div class="cpbars"><div>❤ ${bar(C.can,C.can<35?'#b3261e':'#5aa05a')}<b>${C.can}</b></div><div>⚡ ${bar(C.en,C.en<22?'#d9a03a':'#5aa0d8')}<b>${C.en}</b></div><div>🔥 ${bar(C.mor,C.mor<25?'#b3261e':'#e0a040')}<b>${C.mor}</b></div></div>
 <div class="cphedef">🎯 Hedef: <b>${e?TIP[e.t].ik+' '+esc(e.ad):'-'}</b>${e&&e.t==='kalkan'&&!e.kalkan?' · kalkanı kırık':''}${e&&e.dengesiz?' · 💫 dengesiz':''}</div>
 <div class="cpbtn">${B('hizli')}${B('delici')}${B('savur')}${B('savun')}${B('toparlan')}<button class="cpb don" data-cp="don"><b>↩</b>${C.mod==='cete'?'Kaç':'Saflara dön'}<small>${C.mod==='cete'?'ilişki −10':'kazancı koru'}</small></button></div></div>`;}
/* ---- bağlantılar ---- */
let cpTik=0;
bagla('meydanDuello',f=>function(){const sv=S.savas;if(Date.now()-cpTik>2000)return;/* yalnız düğmeyle: kendiliğinden açılmaz */
 if(!sv||sv.bitti||sv.faz!=='sec'||sv.duelTur===sv.tur)return;
 if(!sv.enerjiAlindi){if(typeof enerji==='function'&&enerji()<20){toast('⚡ Saflara dalmak için 20 enerji gerek; çadırdan yönet.');return;}S.enerji=Math.max(0,(typeof enerji==='function'?enerji():100)-20);sv.enerjiAlindi=true;}
 sv.kendin=true;sv.okcuBen=false;sv.duelTur=sv.tur;kur();});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{if(ev.target&&ev.target.closest&&ev.target.closest('[data-a="meydan"]'))cpTik=Date.now();},true);
bagla('savasTamHTML',f=>function(){if(S.cephe&&S.savas&&!S.savas.bitti){try{return cepheHTML();}catch(e){if(window.console)console.error('cp178',e);S.cephe=null;}}return f.apply(this,arguments);});
bagla('savasTamHTML',f=>function(){let h=f.apply(this,arguments);try{const sv=S.savas;if(!S.cephe&&sv&&!sv.bitti){
  h=h.replace(/<button[^>]*data-a="kendin" data-v="1"[^>]*>[\s\S]*?<\/button>/,'');
  h=h.replace(/<button class="chip meydanbtn"[\s\S]*?<\/button>/,'');h=h.replace(/<p class="svnot">⚡ Kendin savaşmak[^<]*<\/p>/,'');
  const son=sv.faz==='sonuc'||(sv.rapor&&!sv.raporAcik);
  if(!son&&sv.faz==='sec'&&sv.duelTur!==sv.tur&&!sv.okcuBen&&!sv.ogr&&h.indexOf('<div class="svbtn')>=0){const yor=typeof enerji==='function'&&enerji()<20&&!sv.enerjiAlindi;
   h=h.replace('<div class="svbtn',`<button class="chip meydanbtn" data-a="meydan" ${yor?'disabled':''}>⚔ Saflara dal <small>${yor?'enerjin yetmiyor':'ön safa atıl'+(sv.enerjiAlindi?'':' · 20 enerji')}</small></button><div class="svbtn`);}}}catch(e){}return h;});
bagla('ekranOyun',f=>function(){if(S&&S.cephe&&S.cephe.mod==='cete'&&!S.duello){try{if(document.body&&document.body.classList)document.body.classList.add('kilit');return cepheHTML();}catch(e){if(window.console)console.error('cp178 ekran',e);S.cephe=null;}}return f.apply(this,arguments);});
function ceteBaskin(c){const y=S.yeralti||{};let Ce=y.cete&&y.cete[c];try{if(!Ce){y.cete=y.cete||{};const h=hsh('cete85'+c),L=kulIsim(c).h;Ce=y.cete[c]={lider:L[h%L.length],n:7+CITY_EK[c].b*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}}catch(e){}if(!Ce)return false;let b=2;try{b=CITY_EK[c].b;}catch(e){}
 kur({mod:'cete',c,ad:Ce.lider,gk:1+b*0.08+Math.min(0.4,Ce.n/60),on:['kalkan','mizrak','kalkan'],onAd:['Kapı bekçisi','Bıçaklı kolcu','Demirci kolu'],adlar:{kalkan:'Kapı bekçisi',mizrak:'Bıçaklı kolcu',nisan:'Damdaki tüfekli',komutan:'Sağ kol'}});
 try{y.heat=Math.min(100,(y.heat||0)+6);}catch(e){}S.son=null;render();return true;}
bagla('krlTik',f=>function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='y85'&&d.k==='meydan'&&window.__kapi154){const c=S.sehir,y=S.yeralti||{};
  const eks=(y.saygi||0)<40||(S.gun||0)<40||((S.beceri&&S.beceri.dovus)||0)<60;if(y.lider&&y.lider[c]||(S.can??100)<=30||eks||S.aktif||S.duello||S.cephe||(S.yaraliGun&&S.gun<S.yaraliGun))return true;
  if(ceteBaskin(c))return true;}
 return f.apply(this,arguments);});
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(k==='arka'&&typeof h==='string')h=h.replace(/Önce kapıdaki 4 adamı sırayla yenmen gerek, sonra reisle düello\. Çok zor; canın turlar arasında tam dolmaz\./,'Önce kapıdaki beş adamla cephe çatışmasına girersin (bekçiler, kolcu, damdaki tüfekli, sağ kol); geçersen reisle düello. Çok zor.');}catch(e){}return h;}});}catch(e){}
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-cp]');if(!b||!S||!S.cephe)return;ev.stopPropagation();ev.preventDefault();const C=S.cephe,k=b.dataset.cp;
 try{if(k==='hedef'){if(C.bitti)return;const i=+b.dataset.i,e=C.d[i];if(!e||e.can<=0)return;if(!hedefOlur(C,e)){toast('Önce ön hattı yar: '+e.ad+' safların arkasında.');return;}C.hedef=i;C.fx=null;C.yedi=null;render();}
 else if(k==='h'){if(b.disabled)return;hamle(b.dataset.k);}
 else if(k==='don'){if(!C.bitti)bitir('don');}
 else if(k==='kapat')kapat();}catch(e){if(window.console)console.error('cp178 tık',e);}},true);
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='cp178css';st.textContent=`
.cpfs{display:flex;flex-direction:column;overflow:hidden!important;gap:5px}
.cpfs::before{content:'';position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,transparent 45%,rgba(0,0,0,.55) 100%);z-index:0}
.cpfs.gergin::before{background:radial-gradient(ellipse at 50% 40%,transparent 35%,rgba(120,10,0,.5) 100%);animation:cpgerg 1.4s ease-in-out infinite alternate}
@keyframes cpgerg{from{opacity:.6}to{opacity:1}}
.cpfs>*{position:relative;z-index:1}
.cpust{display:flex;flex-direction:column;align-items:stretch;gap:4px;padding:6px 8px;border-radius:12px;background:linear-gradient(180deg,rgba(60,38,22,.92),rgba(26,16,9,.92));border:1px solid #8a6a3a}
.cpad{display:flex;justify-content:space-between;align-items:baseline;gap:6px}.cpad b{font-size:15px;color:#f2c75c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cpad small{font-size:11px;color:#c9b48a;white-space:nowrap}
.cpsira{display:flex;align-items:center;gap:3px;flex-wrap:nowrap}.cpsira::before{content:'Sıra';font-size:11px;color:#c9b48a;margin-right:3px}.cpsira span{display:inline-flex;align-items:center;gap:1px;padding:2px 5px;border-radius:9px;background:rgba(0,0,0,.4);border:1px solid #5a4a30;font-size:13px}
.cpsira span b{font-size:11px;color:#f3e6c6}.cpsira span.s1{border-color:#ff7a5a;background:rgba(150,30,10,.55);animation:cpnab .6s ease-in-out infinite alternate}.cpsira i{font-style:normal;color:#8a7a5a;font-size:11px}
.cpniyet{font-size:13px;line-height:1.3;padding:5px 9px;border-radius:9px;background:rgba(242,199,92,.1);border-left:3px solid #f2c75c;color:#f3e6c6;min-height:34px}
.cpsahne{border-radius:12px;overflow:hidden;border:1.5px solid #8a6a3a;box-shadow:0 0 18px rgba(0,0,0,.7) inset}
.cpsvg{display:block;width:100%;height:clamp(200px,36vh,300px)}
.cpE{cursor:pointer}.cpimg{filter:drop-shadow(0 3px 4px rgba(0,0,0,.8))}.cpE.sec .cpimg{filter:drop-shadow(0 0 4px #f2c75c) drop-shadow(0 3px 4px rgba(0,0,0,.8))}.cpE.cpvur .cpimg{animation:cpvur .45s ease-out}@keyframes cpvur{0%{filter:brightness(2.4) sepia(1) hue-rotate(-30deg) saturate(4)}100%{filter:drop-shadow(0 3px 4px rgba(0,0,0,.8))}}.cpE .cpG{animation:cpsal 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}
@keyframes cpsal{0%,100%{transform:translateX(0) rotate(0)}50%{transform:translateX(1.5px) rotate(1.2deg)}}
.cpE.olu .cpG{animation:cpdus .7s ease-in forwards}@keyframes cpdus{to{transform:rotate(-80deg) translateY(10px);opacity:.25}}
.cpnab{animation:cpnab .55s ease-in-out infinite alternate}@keyframes cpnab{from{opacity:.55}to{opacity:1}}
.cpmesale{animation:cpmes 1.3s ease-in-out infinite alternate}@keyframes cpmes{from{opacity:.6}to{opacity:1}}
.cpalev{animation:cpalev .35s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes cpalev{from{transform:scaleY(.85)}to{transform:scaleY(1.15)}}
.cpduman{animation:cpdum 9s linear infinite}@keyframes cpdum{0%{transform:translateX(-30px);opacity:0}20%{opacity:1}100%{transform:translateX(60px);opacity:0}}
.cpkor{animation:cpkor 3.2s linear infinite}@keyframes cpkor{0%{transform:translateY(0);opacity:0}15%{opacity:1}100%{transform:translateY(-120px) translateX(10px);opacity:0}}
.cppop text{font-size:19px;font-weight:bold;fill:#ffe07a;stroke:#000;stroke-width:3px;paint-order:stroke;animation:cppop .9s ease-out both}
.cppop.olu text{fill:#ff8a6a}.cppop.blok text{fill:#b8d0e8;font-size:15px}.cppop.yedi text{fill:#ff5a4a;font-size:22px}.cppop.denge text,.cppop.kir text,.cppop.kom text{fill:#f2c75c;font-size:15px}.cppop.alan text{fill:#e8d6aa}
@keyframes cppop{0%{opacity:0;transform:translateY(8px)}25%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-14px)}}
.cpkiv circle{animation:cpkiv .5s ease-out forwards}@keyframes cpkiv{to{transform:translate(var(--dx),var(--dy));opacity:0}}
.cpsars{animation:d177sars .35s linear}
.cpE.cplunge .cpG{animation:cpLunge .5s cubic-bezier(.2,.9,.3,1)}@keyframes cpLunge{30%{transform:translateY(8px) scale(1.16)}100%{transform:none}}
.cpiz{fill:none;stroke:#fff3d0;stroke-width:4;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 4px #ffd27a);animation:cpIz .42s ease-out forwards}
@keyframes cpIz{45%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0;stroke-width:1}}
.cplog{min-height:30px;font-size:13px;line-height:1.3;color:#e8d6aa}.cplog p{margin:0}
.cpbars{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:13px}.cpbars>div{display:flex;align-items:center;gap:3px}.cpbars .bar{flex:1;height:8px}.cpbars b{font-size:11px;min-width:22px;text-align:right}
.cphedef{font-size:13px;color:#c9b48a}.cphedef b{color:#f2c75c}
.cpbtn{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.cpb{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;border-radius:11px;border:1.5px solid #6a4a2a;color:#f3e6c6;font-family:inherit;font-size:13px;font-weight:700;padding:4px 2px;background:linear-gradient(#3a2818,#1e140c)}
.cpb b{font-size:19px}.cpb small{font-size:11px;font-weight:400;color:#d8c8a4}.cpb em{position:absolute;top:3px;right:5px;font-style:normal;font-size:11px;color:#8fc0e8}
.cpb.hizli,.cpb.delici,.cpb.savur{background:linear-gradient(#7a2a1e,#4a160e);border-color:#b04a32}.cpb.savun{background:linear-gradient(#3a4a5e,#22303e);border-color:#5a7a9a}.cpb.toparlan{background:linear-gradient(#2e4a2e,#18281a);border-color:#4a7a4a}.cpb.don{border-style:dashed}
.cpb[disabled]{opacity:.45}.cpb:active{transform:scale(.95)}
.cpson{text-align:center;padding:10px 6px}.cpson h2{font-size:28px;color:#e08060;margin:6px 0}.cpson.z h2{color:#f2c75c}.cpson p{font-size:15px;color:#e8d6aa}
.cpchg{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}.cpchg span{padding:5px 10px;border-radius:10px;background:rgba(0,0,0,.4);border:1px solid #6a5a3a;font-size:13px}.cpchg .i{color:#9fe09f}.cpchg .k{color:#ff8a6a}
.meydanbtn{width:100%;margin-top:4px!important;padding:7px 10px!important;min-height:0!important;display:block!important;text-align:center;font-size:15px!important}.meydanbtn small{display:inline!important;font-size:11px}
.ss176:has(.meydanbtn) .svnot{display:none}.ss176:has(.meydanbtn) .svsahne{height:clamp(130px,20vh,160px)!important}
@media (max-height:700px){.cpsvg{height:clamp(160px,30vh,210px)}.cpb{min-height:48px}.cpb small{display:none}.cpniyet{min-height:0}}`;document.head.appendChild(st);}
window.__cp178={kur,hamle,bitir,cepheHTML,TIP,ceteBaskin};
})();

/* ================= ADIM 179: BOYALI GÖRSELLER — düello rakibi pozları + savaş meydanı arazileri ve birlik blokları =================
   Düello: rakibin 7 duruşu (hazır, soldan, sağdan, tepeden, sol kapalı, sağ kapalı, dengesi bozuk) gerçek resim.
     Osmanlı/İran/Kırım diyarında Pehlivan, arka sokak ve çetede Kabadayı, Avrupa'da paralı asker.
     Çıplak yumruk dövüşü (sokak) eski çizimle kalır.
   Savaş: 4 arazinin boyalı manzarası; piyade/okçu/süvari blokları emirlere göre ilerler, çarpışır, ok yağdırır. */
(function(){
if(typeof window==='undefined'||window.__gs179)return;window.__gs179=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__gsTmp=fab(f);try{(0,eval)(ad+'=window.__gsTmp');}catch(e){}}
/* ---------- DÜELLO ---------- */
const POZ={sol:2,sag:3,ust:4,gsol:5,gsag:6,acik:7};
const DOGU=['osm','saf','kir','mem','arap','tatar'];
const HAV={osm:['pehlivan','yeniceri','pehlivan'],kir:['tatar','tatarok'],saf:['kizilbas','arap','bedevi'],mos:['moskof','tatar'],leh:['landsk','moskof','parali'],alm:['landsk','parali'],fra:['eskrim','parali'],ita:['eskrim','parali','korsan'],ven:['eskrim','korsan','parali'],arap:['arap','bedevi'],mem:['arap','bedevi']};
const CETE=['kabadayi','bicakci','dervis','yumruk2','korsan'];const HAYDUT=['dervis','bicakci','bedevi','kabadayi','tatar'];
function hs(x){let h=7;x=String(x||'');for(let i=0;i<x.length;i++)h=(Math.imul(h,31)+x.charCodeAt(i))>>>0;return h;}
function set(d){if(d.set179)return d.set179;const ad=String(d.ad||'').replace(/\s*\(\d+\/\d+\)$/,'');let L;
 if(d.tip==='sokak')L=['yumruk','yumruk2'];
 else if(['cetelider','cetekapi','arka'].includes(d.tip)||d.cete)L=CETE;
 else if(/haydut|eşkıya|reis|çete|yol kesen|Deli|Kara|Kanlı/i.test(ad)||d.tip==='ogrreis')L=HAYDUT;
 else if(/korsan|reis/i.test(ad))L=['korsan','bicakci'];
 else{let k=d.kul;try{if(!k&&S.sehir&&typeof SEHIR_KULTUR==='function')k=SEHIR_KULTUR(S.sehir);}catch(e){}L=HAV[k]||HAV.osm;}
 return d.set179=L[hs(ad)%L.length];}
bagla('rakipSVG',f=>function(d){const o=f.apply(this,arguments);try{if(!d)return o;
  const A=d.faz==='sonuc'?d.anim:null;let h=A?A.h:d.hamle;let n=POZ[h]||1;const st=set(d);
  const ok=(o.match(/<path class="dok"[^>]*\/>/g)||[]).join('');const H=HAMLE2[h]||{};
  const img=(k,cls)=>`<g class="dimg ${cls||''}"><svg x="0" y="-44" width="300" height="384" viewBox="${(k-1)*360} 0 360 470" preserveAspectRatio="xMidYMid meet"><image href="kart/duel/${st}.webp" width="2520" height="470"/></svg></g>`;
  const iz=(dd,cls)=>`<path d="${dd}" class="dslash ${cls||''}" pathLength="100"/>`;
  const ARC={sol:'M10 40 Q120 10 250 230',sag:'M290 40 Q180 10 50 230',ust:'M150 -40 Q185 110 150 300'};
  let fig='',fx='';
  if(!A){/* hazırlık: hazır duruştan saldırı duruşuna geçer (omuz, kol kalkar) */
   if(n!==1){fig=`<g class="dgov">${img(1,'dhaz')}${img(n,'dyuk'+(H.k==='sal'?' dsal':''))}</g>`;}else fig=`<g class="dgov">${img(1,'dnefes')}</g>`;}
  else{const vur=A.t==='vur'||A.vur>0,biz=A.c==='vsol'||A.c==='vsag';
   if(H.k==='sal'&&(A.t==='yedi'||A.t==='takas'||A.t==='blok')){/* rakip vurdu: öne atılır, kılıç izi */
    fig=`<g class="dgov dlunge">${img(POZ[h]||1)}</g>`;fx+=iz(ARC[h]||ARC.sol,A.t==='blok'?'kesik':'');
    if(A.t==='blok')fx+=`<g class="dclang" transform="translate(${h==='sol'?70:h==='sag'?230:150} ${h==='ust'?40:120})"><circle r="16" fill="#fff3c0"/>${[0,1,2,3,4,5,6,7].map(j=>`<path d="M0 0 L${Math.round(Math.cos(j*0.785)*34)} ${Math.round(Math.sin(j*0.785)*34)}" stroke="#ffd27a" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`;}
   if(biz&&(vur||A.t==='blok')){/* senin vuruşun: iz rakibin üstünden geçer, sarsılır */
    const sol=A.c==='vsol';fig=`<g class="dgov ${vur?(sol?'drec-s':'drec-g'):'dsek'}">${img(vur?7:(POZ[h]||1))}</g>`;
    fx+=iz(sol?'M-10 70 Q140 120 300 250':'M310 70 Q160 120 0 250',vur?'biz':'biz kesik');
    if(vur)fx+=`<g class="dkan" transform="translate(150 130)">${[0,1,2,3,4,5].map(j=>`<circle r="3" fill="#a3140c" style="--dx:${Math.round(Math.cos(j*1.1+(sol?0:3))*46)}px;--dy:${Math.round(Math.sin(j*1.3)*30-10)}px"/>`).join('')}</g>`;}
   if(!fig)fig=`<g class="dgov">${img(n)}</g>`;}
  return `<svg viewBox="0 -44 300 384" preserveAspectRatio="xMidYMid meet" class="dsvg179"><ellipse cx="150" cy="331" rx="84" ry="11" fill="#000" opacity=".4"/>${fig}${fx}${ok}</svg>`;}catch(e){return o;}});
/* ---------- SAVAŞ MEYDANI ---------- */
const f2=n=>(+n).toFixed(1);
function blok(ad,x,y,w,cls,st,oran){const H={biz_piyade:335,biz_okcu:279,biz_suvari:232,dusman_piyade:322,dusman_suvari:199,dusman_okcu:307,biz_top:225,biz_piyade2:296,dusman_piyade2:258,dusman_suvari2:229,dusman_suvari3:257}[ad]||300;const sc=Math.max(0.72,Math.min(1,0.6+0.4*(oran==null?1:oran)));const ww=w*sc,hh=ww*H/420;
 return `<g class="${cls||''}" style="${st||''}"><ellipse cx="${f2(x+ww/2)}" cy="${f2(y+hh-3)}" rx="${f2(ww*0.46)}" ry="${f2(hh*0.12)}" fill="#000" opacity=".35"/><image href="kart/savas/${ad}.webp" x="${f2(x+(w-ww)/2)}" y="${f2(y+(w*H/420-hh))}" width="${f2(ww)}" height="${f2(hh)}" class="sbimg"/></g>`;}
bagla('savasAlaniSVG',f=>function(sv,ciplak){if(!ciplak)return f.apply(this,arguments);try{
 const A=sv.arazi||'ova',an=sv.anim||'';if(!sv.bg179){const kis=(typeof mevsim==='function'&&mevsim()==='kis');const V={ova:['ova','koy','nehir','bataklik'],tepe:['tepe','tepe','koy'],orman:['orman','nehir','bataklik'],gecit:['gecit','gecit']}[A]||['ova'];sv.bg179=(sv.kusatma||sv.kus)?(Math.random()<0.5?'kusatma':'kusatma2'):kis&&Math.random()<0.7?'kar':V[Math.floor(Math.random()*V.length)];const h=hs(sv.dusman.ad);sv.dv179={p:h%2?'dusman_piyade2':'dusman_piyade',s:['dusman_suvari','dusman_suvari2','dusman_suvari3'][h%3]};}const DV=sv.dv179||{p:'dusman_piyade',s:'dusman_suvari'};const yen=S.civ&&S.civ.k==='osm'&&Object.keys(S.ordu||{}).some(k=>/yeni|tufek|tüfek/.test(k));const top=Object.keys(S.ordu||{}).some(k=>/top/.test(k));const oran=orduOran();const kp=sv.komp||'karma';
 const dOran=Math.max(0,sv.dusman.sayi)/Math.max(1,sv.ilk||sv.dusman.sayi||1);const bOran=Math.min(1,(orduSay()||1)/Math.max(1,sv.biz||orduSay()||1));
 const pCls=an==='merkez'||an==='yedek'?'ilerle':'',sCls=an==='kanat'?'hucum':'';
 let g='';
 /* bizim ordu (solda, sağa bakar) */
 if(oran.okcu>0.02)g+=blok('biz_okcu',-4,8,94,'','',bOran);
 g+=blok(yen?'biz_piyade2':'biz_piyade',62,30,106,pCls+(an==='kalkan'?' sbtut':''),'',bOran);
 if(oran.suvari>0.02)g+=blok('biz_suvari',18,84,112,sCls,'',bOran);if(top)g+=blok('biz_top',-8,92,90,'','',1);
 if(an==='yedek')g+=`<g class="yedekgel">${blok('biz_piyade',-10,50,70,'','',1)}</g>`;
 if(an==='pusu')g+=`<g class="pusucik">${blok('biz_piyade',200,0,64,'','',1)}</g>`;
 let dh='';
 if(kp==='okcu'||kp==='karma')dh+=blok('dusman_okcu',232,6,92,'','',dOran);
 dh+=blok(DV.p,164,30,104,'','',dOran);
 if(kp==='suvari'||kp==='karma')dh+=blok(DV.s,196,92,112,'','',dOran);
 g+=`<g class="${an&&(sv.sonNiyet==='hucum'||sv.sonNiyet==='kanat')?'dsaldir':an==='merkez'?'karsila':''}${an&&sv.son&&sv.son.iyi?' sbvur':''}">${dh}</g>`;
 /* sancaklar */
 g+=`<g class="bayrak"><line x1="150" y1="14" x2="150" y2="40" stroke="#2a1a0a" stroke-width="1.2"/><path d="M150 14 h14 l-3.5 3.5 3.5 3.5 h-14z" fill="#b3261e"/></g><g class="bayrak"><line x1="170" y1="14" x2="170" y2="40" stroke="#2a1a0a" stroke-width="1.2"/><path d="M170 14 h-14 l3.5 3.5 -3.5 3.5 h14z" fill="#2a2a2a"/></g>`;
 /* oklar */
 if(an&&sv.sonNiyet==='ok'){for(let i=0;i<22;i++){const x0=258+(i%4)*6,y0=40+(i%6)*5,dx=-(150+((i*37)%50)),dy=((i*13)%40)-6;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(0.3+i*0.045).toFixed(2)}s" stroke="#2a0a06" stroke-width="1.3"/>`;}}
 if(an==='okcu'||an==='pusu'){for(let i=0;i<26;i++){const x0=40+(i%4)*6,y0=36+(i%6)*5,dx=150+((i*37)%50),dy=((i*13)%40)-4;g+=`<line class="ok" x1="-4" y1="0" x2="4" y2="0" transform="translate(${x0} ${y0})" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(i*0.045).toFixed(2)}s" stroke="#1a0f08" stroke-width="1.3"/>`;}}
 if(an)g+=Array.from({length:6},(_,i)=>`<ellipse class="toz" cx="${150+i*9}" cy="${70+i*11}" rx="16" ry="7" fill="#d8c8a0" style="animation-delay:${(0.8+i*0.1).toFixed(2)}s"/>`).join('');
 if(an==='merkez'||an==='kanat'||an==='yedek'||an==='kalkan')g+=Array.from({length:10},(_,i)=>`<circle class="kv3" cx="${160+(i%3)*7}" cy="${50+i*7}" r="1.7" fill="#ffd27a" style="animation-delay:${(1+i*0.07).toFixed(2)}s"/>`).join('');
 return `<svg viewBox="0 0 320 150" class="savasalan sb179" preserveAspectRatio="xMidYMid slice"><image href="kart/savas/arazi_${sv.bg179||'ova'}.jpg" x="0" y="-15" width="320" height="180" preserveAspectRatio="xMidYMid slice"/><rect width="320" height="150" fill="#1a0e04" opacity=".12"/>${g}<rect width="320" height="150" fill="url(#sb179v)"/><defs><radialGradient id="sb179v" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></radialGradient></defs></svg>`;
 }catch(e){if(window.console)console.error('gs179',e);return f.apply(this,arguments);}});
try{bagla('savasSonTamHTML',f=>function(){const h=f.apply(this,arguments);try{const r=S.savas&&S.savas.sonuc;return h.replace('class="duelfs svfs','class="duelfs svfs '+(r==='zafer'?'gs179z':'gs179y'));}catch(e){return h;}});}catch(e){}
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='gs179css';st.textContent=`

.gs179z::before,.gs179y::before{content:'';position:fixed;inset:0;background:url(kart/mekan/sonuc_zafer.jpg) center/cover;filter:brightness(.42);z-index:0}.gs179y::before{background-image:url(kart/mekan/sonuc_yenilgi.jpg);filter:brightness(.45)}.gs179z .dsonuc,.gs179y .dsonuc{position:relative;z-index:1}.gs179z .fsarka,.gs179y .fsarka{display:none}
.dimg{filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}g.dimg{transform-box:view-box!important;transform-origin:150px 340px!important}
.dsvg179 .dgov{transform-box:fill-box;transform-origin:50% 100%}
.dsvg179 .dnefes{transform-box:fill-box;transform-origin:50% 100%;animation:gsNef 2.2s ease-in-out infinite}
@keyframes gsNef{50%{transform:scaleY(1.012) translateY(-1px)}}
.dsvg179 .dhaz{animation:gsHaz .42s ease-in forwards}@keyframes gsHaz{to{opacity:0}}
.dsvg179 .dyuk{opacity:0;transform-box:fill-box;transform-origin:50% 100%;animation:gsYuk .42s ease-out forwards}
.dsvg179 .dyuk.dsal{animation:gsYuk .42s ease-out forwards,gsGer 1.4s .42s ease-in-out infinite}
@keyframes gsYuk{0%{opacity:0;transform:scale(.97) translateY(2px)}100%{opacity:1;transform:none}}
@keyframes gsGer{50%{transform:scale(1.025) translateY(-2px) rotate(.6deg)}}
.dsvg179 .dlunge{animation:gsLunge .42s cubic-bezier(.2,.9,.3,1)}
@keyframes gsLunge{0%{transform:none}30%{transform:translateY(14px) scale(1.2)}100%{transform:none}}
.dsvg179 .drec-s{animation:gsRecS .5s ease-out}.dsvg179 .drec-g{animation:gsRecG .5s ease-out}
@keyframes gsRecS{0%{filter:brightness(1.7) sepia(.6) hue-rotate(-25deg) saturate(2.5)}25%{transform:translateX(16px) rotate(5deg) scale(.94)}100%{transform:none}}
@keyframes gsRecG{0%{filter:brightness(1.7) sepia(.6) hue-rotate(-25deg) saturate(2.5)}25%{transform:translateX(-16px) rotate(-5deg) scale(.94)}100%{transform:none}}
.dsvg179 .dsek{animation:gsSek .3s ease-out}@keyframes gsSek{40%{transform:translateY(-3px) scale(1.02)}}
.dslash{fill:none;stroke:#fff;stroke-width:9;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 6px #ffe7a0);animation:gsIz .45s ease-out forwards;opacity:.95}
.dslash.biz{stroke:#ffe0a0;stroke-width:7}
.dslash.kesik{animation:gsIzK .4s ease-out forwards}
@keyframes gsIz{0%{stroke-dashoffset:100;opacity:1}45%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0;stroke-width:2}}
@keyframes gsIzK{0%{stroke-dashoffset:100;opacity:1}50%{stroke-dashoffset:45;opacity:1}100%{stroke-dashoffset:45;opacity:0}}
.dclang{opacity:0;animation:gsClang .45s .15s ease-out forwards}@keyframes gsClang{0%{opacity:1;transform-box:fill-box}100%{opacity:0}}
.dkan circle{animation:gsKan .6s ease-out forwards}@keyframes gsKan{to{transform:translate(var(--dx),var(--dy));opacity:0}}
@keyframes gs179vur{0%{transform:translateY(0)}30%{transform:translateY(-6px) scale(1.03)}100%{transform:none}}
@keyframes gs179sars{0%{filter:brightness(2.2) sepia(1) hue-rotate(-30deg) saturate(4)}35%{transform:translateX(8px) rotate(2deg)}100%{transform:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.6))}}
.sb179 .sbimg{filter:drop-shadow(0 2px 2px rgba(0,0,0,.7))}
.sb179 .sbtut{animation:gs179tut .9s ease-in-out}@keyframes gs179tut{30%{transform:translateX(-4px)}60%{transform:translateX(3px)}100%{transform:none}}
.sb179 .sbvur .sbimg{animation:gs179kir 1.6s ease-out}@keyframes gs179kir{40%{filter:brightness(1.8) sepia(.6) hue-rotate(-20deg)}100%{filter:drop-shadow(0 2px 2px rgba(0,0,0,.7))}}`;document.head.appendChild(st);}
})();

/* ================= ADIM 180: SAFLARA DAL = ARKA ARKAYA DÜELLO =================
   Savaşta "⚔ Saflara dal" deyince karşına 5 kişilik bir manga çıkar. Biri öne çıkar, onunla düello edersin;
   ötekiler arkada bekler. O yere yıkılınca kamera sıradakine yaklaşır ve yeni düello başlar.
   Canın düellodan düelloya taşınır. Aralarda "↩ Saflarına dön" ile çekilebilirsin; düşürdüklerin sayılır.
   Sonuncusu bölükbaşıdır: daha sert vurur, düşerse düşman morali çöker. */
(function(){
if(typeof window==='undefined'||window.__sd180||typeof duelloBaslat!=='function')return;window.__sd180=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__sdTmp=fab(f);try{(0,eval)(ad+'=window.__sdTmp');}catch(e){}}
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const IMG={kalkan:'cp_kalkan',mizrak:'cp_mizrak',komutan:'cp_komutan'};
const DIZI=['kalkan','mizrak','kalkan','mizrak','komutan'];
function kimler(){const sv=S.savas,ad=(sv&&sv.dusman.ad)||'';const hay=/haydut|eşkıya|çete|Deli|Kara|Kanlı|reis/i.test(ad),kor=/korsan/i.test(ad);
 const A=hay?{kalkan:'Kalkanlı eşkıya',mizrak:'Mızraklı haydut',komutan:'Çete reisi'}:kor?{kalkan:'Kalkanlı korsan',mizrak:'Kancalı korsan',komutan:'Korsan reisi'}:{kalkan:'Kalkanlı er',mizrak:'Mızrakçı',komutan:'Bölükbaşı'};
 const set=hay||kor?'kabadayi':(()=>{let k='osm';try{k=(sv&&sv.dusmanKul)||SEHIR_KULTUR(S.sehir);}catch(e){}return ['osm','saf','kir','mem','arap','tatar'].includes(k)?'pehlivan':'parali';})();
 return {A,set};}
let tik=0,ZT=null;
function sonraki(){const D=S.dal;if(!D)return;D.gecis=null;const i=D.i,t=D.dizi[i],sv=S.savas;
 duelloBaslat({tip:'saf',ad:`${D.adlar[i]} (${i+1}/${D.dizi.length})`,hasar:(t==='komutan'?14:10)+Math.min(8,Math.round(((sv&&sv.ilk)||20)/12)),sure:t==='komutan'?2.8:3.1,ek:t==='komutan'?2:0});
 const d=S.duello;d.set179=D.set;if(D.mod==='cete')d.cete=D.c;const g=t==='komutan'?4:t==='kalkan'?3:2;d.kalan=d.gerek=d.silahsiz?g*2:g;d.can=Math.max(8,Math.round(d.canMax*D.can));render();}
function basla(o){o=o||{};const K=kimler();const dz=o.dizi||DIZI.slice();
 S.dal={mod:o.mod||'savas',c:o.c||null,reis:o.reis||null,dizi:dz,adlar:o.adlar||dz.map(t=>K.A[t]),img:o.img||dz.map(t=>IMG[t]),set:o.set||K.set,bg:o.bg||null,i:0,olu:0,can:cl((S.can??100)/100,0.3,1),komOlu:false};S.dal.gecis={i:0,ilk:1};render();}
function bitir(neden){const D=S.dal,sv=S.savas;S.dal=null;clearTimeout(ZT);bekle=false;let m='';const p=typeof snap==='function'?snap():null;
 if(D&&D.mod&&typeof window['__dalBitir_'+D.mod]==='function'){S.duello=null;try{window['__dalBitir_'+D.mod](D,neden,p);}catch(e){if(window.console)console.error(e);}return;}
 if(D&&D.mod==='cete'){const y=S.yeralti||(S.yeralti={});const Ce=y.cete&&y.cete[D.c];S.duello=null;
  try{S.can=cl(Math.round(D.can*100),5,100);kazan('dovus',4+D.olu*3);y.heat=Math.min(100,(y.heat||0)+4);}catch(e){}
  if(neden==='hepsi'){if(Ce)Ce.n=Math.max(5,Ce.n-2);y.kapi={c:D.c,rd:4,hp:Math.max(0.3,D.can)};try{kaydet();}catch(e){}
   S.son={metin:`Kapıdaki dört adam da yerde inliyor. ${D.reis||'Reis'} kılıcını çekip avluya çıktı: “Demek sensin…”`,chg:p?fark(p):[],_ks:true};render();
   setTimeout(()=>{try{S.son=null;window.__kapi154&&window.__kapi154.baslat(D.c,4);render();}catch(e){}},50);return;}
  if(Ce)Ce.il=Math.max(0,Ce.il-(neden==='cekil'?10:15));if(neden!=='cekil')S.para=Math.max(0,S.para-150);y.kapi=null;
  S.son={metin:neden==='cekil'?`Kapıdan geri çekildin; ${D.olu} adam düşürmüştün. Çete bunu unutmayacak.`:`Adamlar seni sokağa fırlattı; kapı arkandan çarpıldı. ${D.olu} kişiyi yere serdin ama reise ulaşamadın. −150 akçe.`,chg:p?fark(p):[],_ks:true};try{kaydet();}catch(e){}render();return;}
 try{if(sv){const k=Math.min(D.olu,sv.dusman.sayi);sv.dusman.sayi-=k;sv.benOldurdum=(sv.benOldurdum||0)+k;sv.dmoral=cl(sv.dmoral-3*k-(D.komOlu?20:0),0,100);S.asker.moral=cl(S.asker.moral+k+(D.komOlu?6:0),0,100);
  m=neden==='hepsi'?`Saflara daldın ve mangayı tek tek yere serdin: ${k} düşman${D.komOlu?', komutanları da aralarında':''}. Arkandan adamların haykırarak ilerliyor.`:neden==='yenildi'?`Saflara daldın; ${k} düşman düşürdün ama ağır yara alınca yoldaşların seni geri çekti.`:`Saflara daldın, ${k} düşman düşürdün ve saflarına geri çekildin.`;
  sv.kayit.push(m);}
  S.can=cl(Math.round(D.can*100),5,100);kazan('dovus',3+D.olu*3);}catch(e){}
 S.duello=null;if(sv&&!sv.bitti){sv.faz='sec';try{savasSonKontrol();}catch(e){}}
 S.son={metin:m,chg:p?fark(p):[],_ks:true};try{kaydet();}catch(e){}render();}
/* başlangıç: savaştaki "Saflara dal" düğmesi */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{if(ev.target&&ev.target.closest&&ev.target.closest('[data-a="meydan"]'))tik=Date.now();},true);
bagla('meydanDuello',f=>function(){const sv=S.savas;if(Date.now()-tik>2000)return;if(!sv||sv.bitti||sv.faz!=='sec'||sv.duelTur===sv.tur||S.dal)return;
 if(!sv.enerjiAlindi){if(typeof enerji==='function'&&enerji()<20){toast('⚡ Saflara dalmak için 20 enerji gerek; çadırdan yönet.');return;}S.enerji=Math.max(0,enerji()-20);sv.enerjiAlindi=true;}
 sv.kendin=true;sv.okcuBen=false;sv.duelTur=sv.tur;basla();});
/* arka sokak: reisin kapısı da aynı zincir */
bagla('krlTik',f=>function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='y85'&&d.k==='meydan'&&window.__kapi154){const c=S.sehir,y=S.yeralti||{};
  const eks=(y.saygi||0)<40||(S.gun||0)<40||((S.beceri&&S.beceri.dovus)||0)<60;if(y.lider&&y.lider[c]||(S.can??100)<=30||eks||S.aktif||S.duello||S.dal||(S.yaraliGun&&S.gun<S.yaraliGun))return true;
  let Ce=y.cete&&y.cete[c];try{if(!Ce){y.cete=y.cete||{};const h=hsh('cete85'+c),L=kulIsim(c).h;Ce=y.cete[c]={lider:L[h%L.length],n:7+CITY_EK[c].b*5+(h>>>5)%8,il:0,tefeci:(h>>>9)%2===0,son:-9};}}catch(e){}
  y.heat=Math.min(100,(y.heat||0)+6);S.son=null;
  basla({mod:'cete',c,reis:Ce&&Ce.lider,dizi:['kalkan','mizrak','kalkan','komutan'],adlar:['Kapı bekçisi','Bıçaklı kolcu','Demirci kolu','Sağ kol'],img:['cp_c_bekci','cp_c_kolcu','cp_c_bekci','cp_c_sagkol'],set:'kabadayi',bg:'kart/cephe/cp_arka_sokak.jpg'});return true;}
 return f.apply(this,arguments);});
/* düello bitişi: kazanırsan sıradakine geç, kaybedersen zincir biter */
bagla('duelloBitir',f=>function(z){const d=S.duello;if(!d||d.tip!=='saf'||!S.dal)return f.apply(this,arguments);const D=S.dal;
 clearTimeout(typeof DUEL_T2!=='undefined'?DUEL_T2:0);clearTimeout(typeof DUEL_A!=='undefined'?DUEL_A:0);
 D.can=cl(d.can/Math.max(1,d.canMax),0,1);
 if(z){D.olu++;if(D.dizi[D.i]==='komutan')D.komOlu=true;D.i++;
  if(D.i>=D.dizi.length){S.duello=null;bitir('hepsi');return;}
  D.gecis={i:D.i,dus:D.i-1};S.duello=null;render();return;}
 S.duello=null;bitir('yenildi');});
bagla('duelloTeslim',f=>function(){const d=S.duello;if(d&&d.tip==='saf'&&S.dal){clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.dal.can=cl(d.can/Math.max(1,d.canMax),0,1);S.duello=null;bitir('cekil');return;}return f.apply(this,arguments);});
/* arka plan: meydan + arkada bekleyen manga */
function sira(D,odak){const L=D.dizi.map((t,i)=>({t,i})).filter(x=>x.i>=D.i&&x.i!==odak);
 const P=[[],[82],[18,82],[12,30,82],[8,26,74,92]][Math.min(4,L.length)];return L.map((x,j)=>{const pos=P[j]!=null?P[j]:50;return `<img src="kart/cephe/${D.img[x.i]}.webp" class="sd180f" style="left:${pos}%" alt="">`;}).join('');}
function bgUrl(){const D=S.dal;if(D&&D.bg)return D.bg;return 'kart/savas/arazi_'+arazi()+'.jpg';}
function arazi(){const A=(S.savas&&S.savas.arazi)||'ova';return ['ova','tepe','orman','gecit'].includes(A)?A:'ova';}
bagla('duelloHTML',f=>function(){const d=S.duello;let h=f.apply(this,arguments);try{if(d&&d.tip==='saf'&&S.dal&&!d.bitti){
  const kat=`<div class="sd180bg" style="background-image:url(${bgUrl()})"></div><div class="sd180sira">${sira(S.dal,S.dal.i)}</div>`;
  h=h.replace(/<div class="duelfs([^"]*)">/,'<div class="duelfs$1 sd180d">'+kat);
  h=h.replace('🏳 Teslim','↩ Geri çekil');}}catch(e){}return h;});
/* geçiş ekranı: düşen yere yığılır, kamera sıradakine yaklaşır */
function gecisHTML(){const D=S.dal,g=D.gecis,t=D.dizi[g.i];const dus=g.dus!=null?D.dizi[g.dus]:null;
 const L=D.dizi.map((x,i)=>({x,i})).filter(o=>o.i>=g.i);const n=L.length;const odakPos=50;
 return `<div class="duelfs sd180g"><div class="sd180bg" style="background-image:url(${bgUrl()})"></div>
 <div class="sd180ust"><b>${g.ilk?(D.mod==='in195'?'🏕 İne daldın!':D.mod==='cete'?'🚪 Kapıya dayandın!':'⚔ Saflara daldın!'):`☠ ${esc(D.adlar[g.dus])} yere yıkıldı`}</b><small>${D.olu} düştü · ${D.dizi.length-D.i} kaldı · can %${Math.round(D.can*100)}</small></div>
 <div class="sd180sahne">${dus?`<img src="kart/cephe/${D.img[g.dus]}.webp" class="sd180dus" alt="">`:''}
 <div class="sd180kam">${L.map((o,j)=>{const pos=n<=1?50:12+j*(76/(n-1));return `<img src="kart/cephe/${D.img[o.i]}.webp" class="sd180f ${o.i===g.i?'odak':'bek'}" style="left:${pos}%" alt="">`;}).join('')}</div></div>
 <div class="sd180alt"><p>${t==='komutan'?`👑 ${esc(D.adlar[g.i])} kılıcını çekip öne çıkıyor: “Hepsini ben mi halledeceğim?”`:`${esc(D.adlar[g.i])} ${D.mod==='in195'?'çadırların arasından':D.mod==='cete'?'kapının önünden':'safından'} fırlayıp üstüne yürüyor!`}</p>
 ${g.ilk?'':`<button class="chip exit" data-sd180="cekil">↩ ${D.mod==='saf'||D.mod==='savas'?'Saflarına dön':'Geri çekil'}<small>${D.mod==='in195'?'reis kaçmaz, in yerinde kalır':D.mod==='cete'?'çete ilişkisi −10':D.olu+' düşürdüğün sayılır'}</small></button>`}</div></div>`;}
bagla('ekranOyun',f=>function(){if(S&&S.dal&&S.dal.gecis&&!S.duello){try{if(document.body&&document.body.classList)document.body.classList.add('kilit');return gecisHTML();}catch(e){if(window.console)console.error('sd180',e);}}return f.apply(this,arguments);});
bagla('savasTamHTML',f=>function(){if(S&&S.dal&&S.dal.gecis&&!S.duello){try{return gecisHTML();}catch(e){}}return f.apply(this,arguments);});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sd180]');if(!b||!S.dal)return;ev.stopPropagation();ev.preventDefault();clearTimeout(ZT);bitir('cekil');},true);
/* kayıtlı oyunda yarıda kalmış zincir: kaldığı yerden sürsün */
let bekle=false;
bagla('render',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.dal&&S.dal.gecis&&!S.duello&&!bekle){bekle=true;ZT=setTimeout(()=>{bekle=false;if(S&&S.dal&&S.dal.gecis&&!S.duello)sonraki();},1750);}}catch(e){}return r;});
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='sd180css';st.textContent=`
.sd180bg{z-index:0!important;position:absolute!important;inset:0!important;width:auto!important;height:auto!important;margin:0!important;background-size:cover;background-position:center 40%;z-index:0;filter:brightness(.55) saturate(.9)}
.sd180bg::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 30%,rgba(0,0,0,.75) 100%)}
.duelfs>.sd180bg~*{position:relative;z-index:1}.sd180d .fsarka{display:none!important}
.sd180sira{position:absolute!important;left:0;right:0;top:21%;height:19%;z-index:1!important;pointer-events:none}
.sd180sira .sd180f{height:100%;opacity:.85;filter:brightness(.62) blur(.5px)}
.sd180f{position:absolute;bottom:0;transform:translateX(-50%);height:100%}
.sd180g{display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}
.sd180ust{text-align:center;padding:14px 10px 0}.sd180ust b{display:block;font-size:22px;color:#f2c75c;text-shadow:0 2px 6px #000}.sd180ust small{color:#e8d6aa;font-size:13px}
.sd180sahne{position:relative;flex:1;min-height:0;margin:6px 0}
.sd180kam{position:absolute;left:0;right:0;bottom:8%;height:38%;animation:sdKam 1.6s ease-in-out forwards}
@keyframes sdKam{0%{transform:none}35%{transform:none}100%{transform:scale(1.9) translateY(-6%)}}
.sd180kam .odak{z-index:2;animation:sdOdak 1.6s ease-in-out forwards}
@keyframes sdOdak{0%,35%{}100%{left:50%;filter:drop-shadow(0 0 10px rgba(242,199,92,.7))}}
.sd180kam .bek{animation:sdBek 1.6s ease-in forwards;filter:brightness(.6)}@keyframes sdBek{0%,35%{opacity:1}100%{opacity:.15}}
.sd180dus{position:absolute;left:50%;bottom:6%;height:40%;transform-origin:50% 100%;animation:sdDus .9s ease-in forwards;z-index:3}
@keyframes sdDus{0%{transform:translateX(-50%) rotate(0)}100%{transform:translateX(-50%) rotate(-85deg) translateY(30%);opacity:0}}
.sd180alt{padding:0 12px 22px;text-align:center}.sd180alt p{font-size:15px;color:#f3e6c6;text-shadow:0 2px 5px #000;margin:0 0 10px}
.sd180alt .chip{width:100%}`;document.head.appendChild(st);}
window.__sd180={basla,bitir,sonraki};
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(k==='arka'&&typeof h==='string')h=h.replace(/Önce kapıdaki beş adamla cephe çatışmasına girersin[^.]*\.[^.]*\. Çok zor\./,'Önce kapıdaki dört adamla sırayla düello edersin (bekçi, kolcu, demirci kolu, sağ kol); canın taşınır. Geçersen reisle düello. Çok zor.');}catch(e){}return h;}});}catch(e){}
})();

/* ================= ADIM 181: BOYALI GÖRSELLER — mekânlar, dövüş arka planları, oyuncu figürü =================
   • Han, saray, pazar, demirci ve köy sahneleri artık resim (kodla çizilmiş sahnelerin yerine).
   • Düello arka planı: turnuva meydanı, kasaba arenası, arka sokak halkası, köy meydanı.
   • Oyuncu boydan figürü (karakter oluşturma + envanter): kültüre ve cinsiyete göre; gövdeye zırh giyince zırhlı hali.
     Yüz ayarları (ten, saç, göz, sakal...) "🔍 Yüz" görünümünde çizimli portrede kalır. */
(function(){
if(typeof window==='undefined'||window.__gm181)return;window.__gm181=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__gmTmp=fab(f);try{(0,eval)(ad+'=window.__gmTmp');}catch(e){}}
/* ---------- mekân sahneleri ---------- */
const MEKAN={yer_harabe:'kart/savas/arazi_kusatma2.jpg',yer_oba:'kart/savas/arazi_ova.jpg',yer_kacak:'kart/savas/arazi_orman.jpg',yer_cete:'kart/savas/arazi_tepe.jpg',divan:'kart/mekan/divan.jpg',pazar:'kart/mekan/pazar.jpg',meyhane:'kart/mekan/meyhane.jpg',demirhane:'kart/mekan/demirhane.jpg',koy:'kart/arka/koy.jpg',cadir:'kart/mekan/cadir.jpg',
 kapi:'kart/mekan/sehir_kapisi.jpg',ev:'kart/sahne_oda.jpg',harem:'kart/mekan/harem.jpg',mektup:'kart/sahne_kitaplik.jpg',varis:'kart/mekan/kutuphane.jpg',arena:'kart/arka/arena.jpg',arka:'kart/arka/sokak.jpg',savas:'kart/cephe/cp_arka_meydan.jpg',
 liman:'kart/mekan/liman.jpg',cami:'kart/mekan/cami.jpg',kilise:'kart/mekan/kilise.jpg',hamam:'kart/mekan/hamam.jpg',eglence:'kart/mekan/eglence.jpg',casus:'kart/mekan/casus.jpg',yakala:'kart/mekan/yakala.jpg',
 fal:'kart/mekan/fal.jpg',gece:'kart/mekan/gece.jpg',satranc:'kart/mekan/satranc.jpg',dogum:'kart/mekan/dogum.jpg',sarraf:'kart/mekan/sarraf.jpg',atolye:'kart/mekan/atolye.jpg',han:'kart/mekan/han.jpg',
 hekim:'kart/mekan/hekim.jpg',hazine:'kart/mekan/hazine.jpg',kutuphane:'kart/mekan/kutuphane.jpg',ordugah:'kart/mekan/ordugah.jpg',kale:'kart/mekan/kale_avlu.jpg'};
/* aynı mekânın şehirden şehre değişen resimleri */
const CESIT={demirhane:['kart/mekan/demirhane.jpg','kart/mekan/demirhane2.jpg','kart/mekan/demirhane3.jpg'],meyhane:['kart/mekan/meyhane.jpg','kart/mekan/meyhane2.jpg'],pazar:['kart/mekan/pazar.jpg','kart/mekan/pazar2.jpg']};
const DOGU=['osm','saf','kir'];
function sec181(k){let src=MEKAN[k];try{let h=0;for(const ch of String(S.sehir))h=(h*31+ch.charCodeAt(0))>>>0;const kul=typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(S.sehir):'osm';
 if(CESIT[k]){let L=CESIT[k];if(k==='pazar'&&DOGU.indexOf(kul)<0)L=[L[0]];src=L[h%L.length];}
 if(k==='cami'&&DOGU.indexOf(kul)<0)src=MEKAN.kilise;}catch(e){}return src;}
const POSY={divan:'50% 55%',pazar:'50% 55%',meyhane:'50% 60%',demirhane:'50% 45%',koy:'50% 30%'};
const ISIK={meyhane:'ates',demirhane:'ates',divan:'mum',pazar:'',koy:'',fal:'mum',satranc:'mum',hazine:'ates',yakala:'ates',dogum:'ates',eglence:'mum'};
/* binaların kendi sahneleri */
try{BINALAR.forEach(b=>{const m={banka:'sarraf',atolye:'atolye',mulk:'atolye',han:'han',evim:'ev'}[b.k];if(m)b.sahne=m;});}catch(e){}
window.MEKAN181=MEKAN;window.sec181=sec181;
bagla('scene',f=>function(k){let src=sec181(k);if(src)return `<div class="asahne s-${k} m181"><img src="${src}" alt="" class="m181img" style="object-position:${POSY[k]||'50% 50%'}">${ISIK[k]==='ates'?'<i class="m181ates"></i>':ISIK[k]==='mum'?'<i class="m181mum"></i>':''}<i class="m181toz"></i></div>`;return f.apply(this,arguments);});
/* ---------- dövüş arka planları ---------- */
function dbg(d){const t=d.tip;if(t==='turnuva')return ['kart/arka/turnuva.jpg',.82];if(t==='arena'){let b=2;try{b=CITY_EK[S.sehir].b;}catch(e){}return [b>=3?'kart/arka/arena_buyuk.jpg':'kart/arka/arena.jpg',.8];}
 if(t==='sokak'||t==='cetelider'||t==='cetekapi')return ['kart/arka/sokak.jpg',.85];if(t==='ogretici'||t==='ogrreis')return ['kart/arka/koy.jpg',.8];
 if(t==='saf')return null;return ['kart/arka/koy.jpg',.7];}
bagla('duelloHTML',f=>function(){let h=f.apply(this,arguments);try{const d=S.duello;if(!d||h.indexOf('sd180bg')>=0)return h;const B=dbg(d);if(!B)return h;
  h=h.replace(/<div class="duelfs([^"]*)">/,`<div class="duelfs$1 sd180d m181d"><div class="sd180bg m181bg" style="background-image:url(${B[0]});filter:brightness(${B[1]})"></div>`);}catch(e){}return h;});
/* ---------- oyuncu figürü ---------- */
const KUL=['osm','kir','saf','mos','leh','alm','fra','ita','ven'];
function zirhli(){try{const g=S.donanim&&S.donanim.govde;return !!(g&&ZIRHLAR[g]&&(ZIRHLAR[g].z||0)>=12);}catch(e){return false;}}
function figUrl(zr){const k=(S.civ&&KUL.includes(S.civ.k))?S.civ.k:'osm';const c=S.cins==='kadin'?'k':'e';return `kart/oyuncu/${c}${zr?'z':''}_${k}.webp`;}
window.oyuncuFigUrl181=figUrl;
/* oyuncu figürü: katmanlı (yüz+sakal+saç+başlık+kıyafet) resimler gelene kadar çizim kalır */
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='gm181css';st.textContent=`
.asahne.m181{position:relative;overflow:hidden;background:#1a0f08}
.asahne.m181 .m181img{display:block;width:100%;height:100%;min-height:132px;object-fit:cover;animation:m181kay 26s ease-in-out infinite alternate}
@keyframes m181kay{from{transform:scale(1.04) translateX(-1.2%)}to{transform:scale(1.09) translateX(1.2%)}}
.asahne.m181::after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(0,0,0,.05) 40%,rgba(20,10,4,.55) 100%)}
.m181ates{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 22% 55%,rgba(255,140,40,.28),transparent 45%);animation:m181fl 1.3s ease-in-out infinite alternate;mix-blend-mode:screen}
.m181mum{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 20%,rgba(255,200,110,.18),transparent 55%);animation:m181fl 2.2s ease-in-out infinite alternate;mix-blend-mode:screen}
@keyframes m181fl{from{opacity:.55}to{opacity:1}}
.m181toz{position:absolute;inset:0;pointer-events:none;background-image:radial-gradient(circle,rgba(255,230,180,.5) 1px,transparent 1.5px);background-size:60px 60px;opacity:.25;animation:m181toz 18s linear infinite}
@keyframes m181toz{to{background-position:60px -120px}}
.m181d .sd180bg::after{background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(0,0,0,.6) 100%)}
.m181fig{display:block;height:100%;max-height:100%;width:auto;margin:0 auto;object-fit:contain;filter:drop-shadow(0 10px 14px rgba(0,0,0,.7))}
.mankenkutu:has(.m181manken) .benbas{display:none}.m181manken{display:block;height:clamp(240px,42vh,330px);width:auto;margin:0 auto;object-fit:contain;filter:drop-shadow(0 8px 10px rgba(0,0,0,.6))}`;document.head.appendChild(st);}
})();
/* ADIM 188: kale içi — çizim avlu yerine resim; seçili bölüme göre (kışla, revir, burç, defter) */
(function(){if(typeof window==='undefined'||window.__kale188)return;window.__kale188=1;
 const R={kisla:'kart/mekan/kale_avlu.jpg',revir:'kart/mekan/hekim.jpg',burc:'kart/mekan/kale_avlu.jpg',hazine:'kart/mekan/hazine.jpg'};
 try{const _ag=anaGorunum;anaGorunum=function(){let h=_ag.apply(this,arguments);try{if(typeof h==='string'&&h.indexOf('data-t="kl141"')>=0){const i=h.indexOf('</h3>'),a=h.indexOf('<svg',i),b=h.indexOf('</svg>',a);
  if(i>=0&&a>=0&&b>a&&a-i<200){const p=(S.kale141&&S.kale141.p)||'kisla';h=h.slice(0,a)+`<div class="asahne m181 kale188"><img src="${R[p]||R.kisla}" alt="" class="m181img" style="object-position:50% ${p==='kisla'||p==='burc'?'45%':'50%'}"><i class="m181toz"></i></div>`+h.slice(b+6);}}}catch(e){}return h;};}catch(e){}
})();
/* ADIM 189: tam ekran arka planlar (sohbet, tanışma, olay) ve asker kartları resimli */
(function(){if(typeof window==='undefined'||window.__fs189)return;window.__fs189=1;
 function gfn2(ad){try{return (0,eval)(ad);}catch(e){return null;}}
 function bagla2(ad,fab){const f=gfn2(ad);if(typeof f!=='function')return;window.__fsTmp=fab(f);try{(0,eval)(ad+'=window.__fsTmp');}catch(e){}}
 try{window.MEKAN181.evcal='kart/mekan/kutuphane.jpg';}catch(e){}
 bagla2('fsArka',f=>function(k){try{const ik=()=>{try{if(S.hanciKonus||S.panel==='han')return 'meyhane';if(S.panel==='harem')return 'harem';if(S.panel==='lord'||S.panel==='saray')return 'divan';if(S.mod==='sehir'&&!S.aktif)return S.panel==='pazar'||!S.panel?'pazar':'meyhane';}catch(e){}return 'koy';};const sk={savas:'savas',arena:'arena',koy:'koy',ikna:ik(),cadir:'cadir'}[k]||k;const src=window.sec181&&window.sec181(sk);
  if(src)return `<div class="fsarka fs-${k}" aria-hidden="true"><div class="fsres" style="position:absolute;inset:0;background:url('${src}') center/cover"></div><div class="fskarart"></div></div>`;}catch(e){}return f.apply(this,arguments);});
 /* olay sahneleri (gizli işler, cami/hamam etkinlikleri, savaş sonucu kartları) */
 try{const X=window.__as9;if(X&&X.SAH){const SA=X.SAH;const im=(src,pos)=>`<img class="as9img" src="${src}" alt="" style="object-position:${pos||'50% 50%'}">`;
  const M={gece:m=>m==='yakala'?'kart/mekan/yakala.jpg':'kart/mekan/gece.jpg',mektup:()=>'kart/sahne_kitaplik.jpg',harem:()=>'kart/mekan/harem.jpg',casus:()=>'kart/mekan/casus.jpg',varis:()=>'kart/mekan/divan.jpg',dogum:()=>'kart/mekan/dogum.jpg',
   hamam:()=>'kart/mekan/hamam.jpg',cami:k=>k?'kart/mekan/kilise.jpg':'kart/mekan/cami.jpg',kilise:()=>'kart/mekan/kilise.jpg',fal:()=>'kart/mekan/fal.jpg',satranc:()=>'kart/mekan/satranc.jpg',yenilgi:()=>'kart/mekan/sonuc_yenilgi.jpg',zafer:()=>'kart/mekan/sonuc_zafer.jpg',
   yakala:()=>'kart/mekan/yakala.jpg'};
  Object.keys(M).forEach(k=>{const eski=SA[k];SA[k]=function(m){try{return im(M[k](m));}catch(e){return eski?eski.apply(this,arguments):'';}};});}}catch(e){}
 const AF={acemi:'kart/cephe/cp_mizrak.webp',azap:'kart/cephe/cp_kalkan.webp',sekban:'kart/cephe/cp_c_tufekli.webp',yeniceri:'kart/cephe/cp_komutan.webp',okcu:'kart/savas/biz_okcu.webp',kemankes:'kart/savas/biz_okcu.webp',akinci:'kart/savas/biz_suvari.webp',sipahi:'kart/savas/biz_suvari.webp'};
 bagla2('askerKartSVG',f=>function(t){const src=AF[t];if(src)return `<div class="askersvg ak189" style="background-image:url(${src})"></div>`;return f.apply(this,arguments);});
 if(document.head){const st=document.createElement('style');st.id='fs189css';st.textContent='.as9img{width:100%;aspect-ratio:2/1;object-fit:cover;display:block}.ss176r .as9img{height:100%;aspect-ratio:auto}.ak189{background:center bottom/contain no-repeat;filter:drop-shadow(0 3px 5px rgba(0,0,0,.6));min-height:90px}';document.head.appendChild(st);}
})();

/* ===== ADIM 182: şehir panoraması resim (elde olan kültürler); etiketler aynı yerde ===== */
(function(){
if(typeof window==='undefined'||window.__sp182||typeof sehirSVG!=='function')return;window.__sp182=1;
const VAR={ven:1,fra:1,leh:1,ita:1,alm:1,mos:1,osm:1,kir:1,saf:1};
const _s=sehirSVG;
sehirSVG=function(c){const h=_s.apply(this,arguments);try{const k=SEHIR_KULTUR(c);if(!VAR[k])return h;
 const a=h.indexOf('<g transform="translate(180 107.5) scale(1.018)'),b=h.indexOf('<g class="bina etiket"');if(a<0||b<0)return h;
 const vk=typeof gunVakti==='function'?gunVakti():'';const gece=vk==='gece';
 const img=`<image href="kart/sehir/${k}.jpg" x="0" y="58" width="360" height="157" preserveAspectRatio="xMidYMid slice" class="sp182"/>${gece?'<rect y="58" width="360" height="157" fill="#0a0820" opacity=".35"/>':''}<rect y="150" width="360" height="65" fill="url(#sp182g)"/><defs><linearGradient id="sp182g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>`;
 return h.slice(0,a)+img+h.slice(b);}catch(e){return h;}};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='.sp182{animation:sp182 30s ease-in-out infinite alternate;transform-origin:50% 60%}@keyframes sp182{from{transform:scale(1)}to{transform:scale(1.04) translateX(-4px)}}';document.head.appendChild(st);}
})();

/* ================= ADIM 183: KATMANLI KARAKTER — boyalı taban + saç, sakal, kaş, göz, başlık, kıyafet, zırh =================
   Karakter oluşturmada ve envanterde aynı figür. Ten ve saç rengi renk süzgeciyle. Zırh/miğfer envanterde giyilene göre. */
(function(){
if(typeof window==='undefined'||window.KK181)return;
const Y={"B": {"e": {"W": 493, "H": 1219, "cx": 247, "top": 61, "browY": 128, "eyeY": 142, "eyeL": 224, "eyeR": 270, "noseY": 175, "mouthY": 190, "chinY": 222, "headW": 110, "faceW": 90, "neckY": 246, "shW": 295, "browSpan": 86}, "k": {"W": 477, "H": 1192, "cx": 239, "top": 60, "browY": 131, "eyeY": 146, "eyeL": 214, "eyeR": 262, "noseY": 176, "mouthY": 193, "chinY": 222, "headW": 115, "faceW": 91, "neckY": 246, "shW": 263, "browSpan": 84}}, "P": {"h_short": {"e": [175.0, 54, 143.2, 121.9], "k": [163.8, 53, 149.7, 127.5]}, "h_renaissance_wavy": {"e": [163.9, 54, 169.0, 175.9], "k": [152.2, 53, 176.7, 183.9]}, "h_french_bob": {"e": [167.4, 54, 165.1, 143.7], "k": [155.8, 53, 172.6, 150.2]}, "h_polish_czupryna": {"e": [165.4, 54, 175.0, 162.2], "k": [153.7, 53, 182.9, 169.6]}, "h_slav_thick": {"e": [173.5, 54, 147.6, 139.8], "k": [162.2, 53, 154.3, 146.2]}, "h_safavid_silk": {"e": [164.9, 54, 165.9, 178.6], "k": [153.2, 53, 173.4, 186.8]}, "h_m1": {"e": [173.7, 54, 146.3, 150.6], "k": [162.3, 53, 152.9, 157.4]}, "h_m2": {"e": [162.9, 54, 173.3, 181.3], "k": [151.1, 53, 181.2, 189.6]}, "h_m3": {"e": [178.3, 54, 142.8, 194.4], "k": [167.2, 53, 149.3, 203.2]}, "h_m4": {"e": [173.4, 54, 146.8, 122.6], "k": [162.0, 53, 153.5, 128.1]}, "h_m5": {"e": [140.3, 54, 211.9, 225.8], "k": [127.4, 53, 221.5, 236.1]}, "h_m6": {"e": [159.7, 54, 175.1, 160.2], "k": [147.7, 53, 183.1, 167.5]}, "h_m7": {"e": [166.1, 54, 159.9, 174.5], "k": [154.4, 53, 167.2, 182.4]}, "h_m8": {"e": [161.5, 54, 173.5, 173.9], "k": [149.6, 53, 181.3, 181.8]}, "h_m9": {"e": [169.1, 54, 153.4, 152.7], "k": [157.6, 53, 160.4, 159.6]}, "h_m10": {"e": [164.0, 54, 154.4, 195.7], "k": [152.2, 53, 161.5, 204.6]}, "h_m11": {"e": [170.1, 54, 153.1, 154.6], "k": [158.6, 53, 160.1, 161.7]}, "h_m12": {"e": [171.9, 54, 151.3, 143.9], "k": [160.5, 53, 158.2, 150.5]}, "h_k1": {"e": [162.8, 55, 169.3, 271.8], "k": [150.9, 54, 177.0, 284.1]}, "h_k2": {"e": [181.4, 55, 133.5, 280.7], "k": [170.4, 54, 139.6, 293.4]}, "h_k3": {"e": [154.4, 55, 184.5, 267.8], "k": [142.2, 54, 192.9, 279.9]}, "h_k4": {"e": [176.4, 55, 143.7, 172.1], "k": [165.2, 54, 150.2, 179.9]}, "h_k5": {"e": [161.2, 55, 172.7, 296.1], "k": [149.3, 54, 180.6, 309.6]}, "h_k6": {"e": [175.0, 55, 144.9, 138.7], "k": [163.8, 54, 151.5, 145.0]}, "h_k7": {"e": [169.5, 55, 160.6, 298.3], "k": [158.0, 54, 167.9, 311.8]}, "h_k8": {"e": [175.2, 55, 143.6, 276.8], "k": [163.9, 54, 150.2, 289.3]}, "h_k9": {"e": [143.6, 55, 207.8, 269.3], "k": [130.9, 54, 217.3, 281.5]}, "h_k10": {"e": [177.2, 55, 139.5, 168.0], "k": [166.1, 54, 145.8, 175.6]}, "h_k11": {"e": [154.2, 55, 186.6, 148.8], "k": [142.0, 54, 195.1, 155.5]}, "h_k12": {"e": [162.6, 55, 169.4, 294.6], "k": [150.8, 54, 177.1, 308.0]}, "h_k13": {"e": [178.8, 55, 135.0, 255.6], "k": [167.7, 54, 141.1, 267.2]}, "h_k14": {"e": [174.4, 55, 146.1, 134.9], "k": [163.1, 54, 152.8, 141.1]}, "h_k15": {"e": [150.1, 55, 197.8, 229.8], "k": [137.7, 54, 206.8, 240.2]}, "h_k16": {"e": [176.6, 55, 141.8, 181.6], "k": [165.4, 54, 148.3, 189.9]}, "b_ottoman_pala": {"e": [204.2, 176, 85.5, 23.5]}, "b_safavid_mustache": {"e": [211.0, 176, 72.0, 75.3]}, "b_italian_goatee": {"e": [215.5, 177, 63.0, 42.4]}, "b_polish_sarmatian": {"e": [208.8, 176, 76.5, 60.2]}, "b_german_forked": {"e": [192.0, 160, 110.0, 67.9]}, "b_boyar_full": {"e": [192.0, 160, 110.0, 134.2]}, "b_steppe_sparse": {"e": [192.0, 160, 110.0, 127.1]}, "b_short_full": {"e": [192.0, 160, 110.0, 79.0]}, "br_eastern_arched": {"e": [204.0, 122.6, 86, 9.9], "k": [197.0, 125.7, 84, 9.7]}, "br_fierce_thick": {"e": [204.0, 121.0, 86, 12.7], "k": [197.0, 124.2, 84, 12.4]}, "br_renaissance_thin": {"e": [204.0, 124.1, 86, 7.1], "k": [197.0, 127.2, 84, 6.9]}, "br_steppe_sharp": {"e": [204.0, 120.5, 86, 13.6], "k": [197.0, 123.7, 84, 13.2]}, "br_warrior_straight": {"e": [204.0, 122.7, 86, 9.6], "k": [197.0, 125.8, 84, 9.4]}, "ey_almond": {"e": [205.8, 126.6, 82.4, 26.6], "k": [196.0, 129.9, 85.9, 27.8]}, "ey_sharp": {"e": [206.1, 127.8, 81.9, 23.8], "k": [196.3, 131.2, 85.4, 24.8]}, "ey_wide": {"e": [206.2, 129.8, 81.9, 29.0], "k": [196.4, 133.3, 85.5, 30.3]}, "ey_steppe": {"e": [205.9, 127.1, 82.1, 24.7], "k": [196.2, 130.4, 85.6, 25.8]}, "ht_kavuk": {"e": [174.4, -19.3, 145.2, 143.3], "k": [163.1, -22.8, 151.8, 149.8]}, "ht_safavid_taj": {"e": [175.5, -56.099999999999994, 143.0, 180.1], "k": [164.2, -61.3, 149.5, 188.3]}, "ht_venetian_beret": {"e": [167.2, 29.4, 159.5, 94.6], "k": [155.6, 28.1, 166.8, 98.9]}, "ht_french_plume": {"e": [137.0, -2.1999999999999993, 220.0, 126.2], "k": [124.0, -4.9, 230.0, 131.9]}, "ht_german_landsknecht": {"e": [139.8, -28.9, 214.5, 152.9], "k": [126.9, -32.9, 224.2, 159.9]}, "ht_polish_kolpak": {"e": [170.0, -36.3, 154.0, 160.3], "k": [158.5, -40.6, 161.0, 167.6]}, "ar_deri": {"e": [77.81800000000001, 235, 338.247, 392.41799999999995], "k": [88.18700000000001, 235, 301.50899999999996, 349.83]}, "ar_zincir": {"e": [44.122000000000014, 235, 405.63899999999995, 365.39099999999996], "k": [58.11800000000002, 235, 361.647, 325.84499999999997]}, "ar_lamel": {"e": [67.054, 235, 359.892, 337.662], "k": [78.59300000000002, 235, 320.81399999999996, 301.041]}, "ar_gogus": {"e": [33.59200000000001, 235, 426.93299999999994, 596.934], "k": [48.64100000000002, 235, 380.601, 532.233]}, "ar_mig_sivri": {"e": [176.6, -27.3, 140.8, 210.1], "k": [165.4, -32.3, 147.2, 219.7]}, "ar_mig_morion": {"e": [150.8, -42.1, 192.5, 229.1], "k": [138.4, -47.8, 201.2, 239.5]}, "c_m1": {"e": [45.994, 231, 403.299, 590.382], "k": [59.75600000000003, 231, 359.541, 526.3829999999999]}, "c_m2": {"e": [30.783999999999992, 231, 431.02799999999996, 617.6429999999999], "k": [46.301000000000016, 231, 384.34499999999997, 550.7189999999999]}, "c_m3": {"e": [24.700000000000017, 231, 444.48299999999995, 648.882], "k": [40.91900000000001, 231, 396.27899999999994, 578.5649999999999]}, "c_m4": {"e": [22.711000000000013, 231, 448.578, 643.734], "k": [39.047, 231, 400.02299999999997, 573.885]}, "c_m5": {"e": [42.36700000000002, 231, 409.14899999999994, 648.531], "k": [56.59700000000001, 231, 364.806, 578.2139999999999]}, "c_m6": {"e": [46.696000000000026, 231, 401.77799999999996, 621.387], "k": [60.45800000000003, 231, 358.137, 553.995]}, "c_m7": {"e": [39.559, 231, 414.882, 638.469], "k": [54.140000000000015, 231, 369.837, 569.2049999999999]}, "c_m8": {"e": [36.75100000000003, 231, 420.381, 656.1359999999999], "k": [51.56600000000003, 231, 374.751, 585.0]}, "c_m9": {"e": [27.976000000000028, 231, 437.931, 641.394], "k": [43.727000000000004, 231, 390.429, 571.896]}, "c_m10": {"e": [35.464, 231, 421.66799999999995, 648.297], "k": [50.396000000000015, 231, 375.921, 577.98]}, "c_m11": {"e": [37.804, 231, 419.796, 637.65], "k": [52.50200000000001, 231, 374.28299999999996, 568.5029999999999]}, "c_m12": {"e": [39.793000000000006, 231, 415.8179999999999, 644.319], "k": [54.257000000000005, 231, 370.656, 574.4699999999999]}, "c_r1": {"e": [11.830000000000013, 231, 470.34, 654.615], "k": [29.336000000000013, 231, 419.328, 583.596]}, "c_r2": {"e": [49.03600000000003, 231, 397.91700000000003, 681.2909999999999], "k": [62.447, 231, 354.74399999999997, 607.464]}, "c_r3": {"e": [12.41500000000002, 231, 471.15899999999993, 660.582], "k": [29.804000000000002, 231, 420.03, 588.861]}, "c_r4": {"e": [36.86800000000002, 231, 449.631, 635.193], "k": [51.68300000000002, 231, 400.842, 566.28]}, "c_r5": {"e": [53.01400000000001, 231, 388.674, 574.938], "k": [66.07399999999998, 231, 346.554, 512.577]}, "c_r6": {"e": [38.38900000000001, 231, 418.041, 628.407], "k": [53.08700000000002, 231, 372.762, 560.313]}, "c_w1": {"e": [30.667, 231, 435.942, 800.1629999999999], "k": [46.184, 231, 388.674, 713.349]}, "c_w2": {"e": [37.68700000000001, 231, 420.381, 789.6329999999999], "k": [52.38500000000002, 231, 374.751, 703.989]}, "c_w3": {"e": [28.795000000000016, 231, 436.29299999999995, 822.744], "k": [44.54600000000002, 231, 389.025, 733.5899999999999]}, "c_w4": {"e": [44.35600000000002, 231, 407.04299999999995, 824.499], "k": [58.352000000000004, 231, 362.93399999999997, 735.1109999999999]}, "c_w5": {"e": [56.75800000000001, 231, 383.643, 746.577], "k": [69.35000000000002, 231, 342.10799999999995, 665.6129999999999]}, "c_w6": {"e": [44.82400000000001, 231, 406.107, 777.114], "k": [58.70300000000003, 231, 361.99799999999993, 692.757]}, "c_w7": {"e": [23.29600000000002, 231, 447.291, 833.9759999999999], "k": [39.632000000000005, 231, 398.85299999999995, 743.535]}, "c_w8": {"e": [43.888000000000005, 231, 409.5, 753.129], "k": [57.883999999999986, 231, 365.03999999999996, 671.3459999999999]}, "c_w9": {"e": [34.29400000000001, 231, 427.28399999999993, 870.8309999999999], "k": [49.34300000000002, 231, 380.952, 776.295]}, "c_w10": {"e": [31.60300000000001, 231, 430.911, 842.4], "k": [46.886000000000024, 231, 384.111, 751.0229999999999]}, "c_w11": {"e": [49.73800000000003, 231, 398.03399999999993, 772.317], "k": [63.149, 231, 354.861, 688.545]}, "c_w12": {"e": [28.44399999999999, 231, 438.867, 794.8979999999999], "k": [44.07800000000003, 231, 391.24799999999993, 708.669]}}};
const TEN={fair:'',wheat:'sepia(.14) brightness(.95)',olive:'sepia(.3) brightness(.84) saturate(1.12)',bronze:'sepia(.4) brightness(.78) saturate(1.15)',dark:'sepia(.5) brightness(.63) saturate(1.2)'};
const SAC={black:'brightness(.34) saturate(.6)',darkbrown:'brightness(.74)',auburn:'sepia(.45) saturate(2.3) hue-rotate(-14deg) brightness(.92)',blonde:'sepia(.55) saturate(1.25) brightness(1.7)',gray:'grayscale(1) brightness(1.6)'};
const OE={ottoman_kaftan:'c_r1',safavid_silk:'c_r2',venetian_velvet:'c_r3',french_doublet:'c_r4',german_doublet:'c_r5',polish_kontusz:'c_r6',muscovy_shuba:'c_m12',crimean_steppe:'c_m8',m_koylu:'c_m1',m_yetim:'c_m2',m_tuccar:'c_m3',m_kurk:'c_m4',m_deri:'c_m5',m_parali:'c_m6',m_zanaat:'c_m7',m_alim:'c_m9',m_avci:'c_m10',m_dilenci:'c_m11'};
const OK={ottoman_kaftan:'c_w4',safavid_silk:'c_w3',venetian_velvet:'c_w8',french_doublet:'c_w6',german_doublet:'c_w5',polish_kontusz:'c_w10',muscovy_shuba:'c_w7',crimean_steppe:'c_w2',k_salvar:'c_w1',k_sade:'c_w9',k_yamali:'c_w11',k_saray:'c_w12'};
const OL_E=[['ottoman_kaftan','Osmanlı sırmalı kaftan'],['safavid_silk','Safevi ipek kaftan'],['venetian_velvet','Venedik kadife cübbe'],['french_doublet','Fransız dublet ve pelerin'],['german_doublet','Alman yırtmaçlı dublet'],['polish_kontusz','Leh kontusz'],['muscovy_shuba','Moskova kürk şuba'],['crimean_steppe','Kırım kaytanlı kaftan'],['m_koylu','Köylü yelek ve şalvar'],['m_yetim','Yamalı keten'],['m_tuccar','Çizgili tüccar entarisi'],['m_kurk','Kürk yakalı ceket'],['m_deri','Deri yelek'],['m_parali','Kayışlı deri (paralı asker)'],['m_zanaat','Zanaatkâr önlüğü'],['m_alim','Âlim cübbesi'],['m_avci','Avcı ceketi'],['m_dilenci','Yırtık yetim gömleği']];
const OL_K=[['ottoman_kaftan','Osmanlı kaftan ve entari'],['safavid_silk','Safevi brokar'],['venetian_velvet','Venedik kadife elbise'],['french_doublet','Fransız köylü elbisesi'],['german_doublet','Alman önlüklü elbise'],['polish_kontusz','Leh yelekli elbise'],['muscovy_shuba','Moskova kürk yakalı'],['crimean_steppe','Kırım önlüklü elbise'],['k_salvar','Entari ve şalvar'],['k_sade','Sade koyu elbise'],['k_yamali','Yamalı yoksul elbise'],['k_saray','Saray kaftanı']];
const HL_E=[['short','Kısa askeri'],['renaissance_wavy','Omuzda dalgalı'],['french_bob','Kıvırcık kısa'],['polish_czupryna','Leh perçemi'],['slav_thick','Gür Slav'],['safavid_silk','Uzun ipek'],['m1','Dağınık kısa'],['m2','Uzun örgülü'],['m3','Yana perçem'],['m4','Kısa kâkül'],['m5','Tepede topuz'],['m6','Kâküllü uzun'],['m7','Uçları açık uzun'],['m8','Bukleli'],['m9','Katlı kısa'],['m10','Arkadan bağlı'],['m11','Dağınık orta'],['m12','Kıvırcık gür']];
const HL_K=[['k1','Yandan tek örgü'],['k2','Uzun dalgalı'],['k3','Düz uzun'],['k4','Ensede topuz'],['k5','İki örgü, kurdeleli'],['k6','Taç örgü'],['k7','Yarım örgülü dalgalı'],['k8','İki ince örgü'],['k9','Örgülü dalgalı uzun'],['k10','Örgü topuz'],['k11','Yan topuzlar'],['k12','Çok örgülü'],['k13','Yana savrulmuş örgü'],['k14','Taç örgü (sade)'],['k15','Kıvırcık uzun'],['k16','Taç örgü kurdeleli']];
const KDEF={osm:'k4',saf:'k3',ven:'k6',alm:'k5',mos:'k1',kir:'k12',ita:'k2',fra:'k10',leh:'k8'};
const PR={osm:['wheat','short','black','kavuk','eastern_arched','almond','ottoman_pala','ottoman_kaftan'],saf:['olive','safavid_silk','black','safavid_taj','eastern_arched','almond','safavid_mustache','safavid_silk'],ven:['fair','renaissance_wavy','darkbrown','venetian_beret','renaissance_thin','wide','italian_goatee','venetian_velvet'],alm:['fair','french_bob','blonde','german_landsknecht','fierce_thick','sharp','german_forked','german_doublet'],mos:['fair','slav_thick','auburn','muscovy_boyar','fierce_thick','sharp','boyar_full','muscovy_shuba'],kir:['wheat','short','black','crimean_bork','steppe_sharp','steppe','steppe_sparse','crimean_steppe'],ita:['olive','renaissance_wavy','darkbrown','venetian_beret','renaissance_thin','wide','italian_goatee','venetian_velvet'],fra:['fair','french_bob','darkbrown','french_plume','renaissance_thin','wide','italian_goatee','french_doublet'],leh:['fair','polish_czupryna','auburn','polish_kolpak','fierce_thick','sharp','polish_sarmatian','polish_kontusz']};
function varsay(){const p=PR[(S&&S.civ&&S.civ.k)||'osm']||PR.osm;return {skin:p[0],hairStyle:p[1],hairColor:p[2],headwear:p[3],brow:p[4],eyeShape:p[5],beard:p[6],outfit:p[7]};}
const L=a=>a.map(([id,label])=>({id,label}));
function g(){return S&&S.cins==='kadin'?'k':'e';}
const AT={"A":{"1":[2600,2628],"2":[2600,2729]},"p":{"h_k7":[1,0,0,286,531],"ht_safavid_taj":[1,288,0,420,529],"h_k12":[1,710,0,299,520],"h_k13":[1,1011,0,274,519],"h_k5":[1,1287,0,301,516],"h_k9":[1,1590,0,392,508],"h_k8":[1,1984,0,259,499],"h_k15":[1,0,533,420,487],"h_m10":[1,422,533,374,474],"h_m3":[1,798,533,338,460],"h_m7":[1,1138,533,406,443],"h_m2":[1,1546,533,420,439],"ht_polish_kolpak":[1,1968,533,420,437],"h_m8":[1,0,1022,420,420],"ht_kavuk":[1,422,1022,420,414],"h_m11":[1,844,1022,402,406],"h_m9":[1,1248,1022,398,396],"h_k16":[1,1648,1022,303,388],"h_m12":[1,1953,1022,408,388],"h_m1":[1,0,1444,376,387],"h_m6":[1,378,1444,420,384],"h_k2":[1,800,1444,176,370],"h_k3":[1,978,1444,246,357],"h_k1":[1,1226,1444,218,350],"h_k10":[1,1446,1444,279,336],"h_safavid_silk":[1,1727,1444,286,308],"h_renaissance_wavy":[1,2015,1444,294,306],"ht_german_landsknecht":[1,0,1833,420,299],"b_steppe_sparse":[1,422,1833,258,298],"h_m5":[1,682,1833,274,292],"h_k6":[1,958,1833,303,290],"b_boyar_full":[1,1263,1833,236,288],"h_k14":[1,1501,1833,300,277],"h_k11":[1,1803,1833,345,275],"h_french_bob":[1,2150,1833,308,268],"h_m4":[1,0,2134,321,268],"h_slav_thick":[1,323,2134,266,252],"ht_venetian_beret":[1,591,2134,420,249],"ht_french_plume":[1,1013,2134,420,240],"h_k4":[1,1435,2134,172,206],"b_polish_sarmatian":[1,1609,2134,234,184],"b_safavid_mustache":[1,1845,2134,176,184],"h_polish_czupryna":[1,2023,2134,192,178],"h_short":[1,2217,2134,202,172],"b_short_full":[1,0,2404,220,158],"ey_wide":[1,222,2404,420,148],"ey_almond":[1,644,2404,420,135],"b_german_forked":[1,1066,2404,204,126],"ey_steppe":[1,1272,2404,420,126],"ey_sharp":[1,1694,2404,420,122],"b_italian_goatee":[1,2116,2404,144,97],"br_steppe_sharp":[1,0,2564,406,64],"b_ottoman_pala":[1,408,2564,226,62],"br_fierce_thick":[1,636,2564,399,59],"br_eastern_arched":[1,1037,2564,409,47],"br_warrior_straight":[1,1448,2564,410,46],"br_renaissance_thin":[1,1860,2564,390,32],"c_r2":[2,0,0,403,690],"c_r6":[2,405,0,420,631],"ar_mig_sivri":[2,827,0,420,626],"c_r5":[2,1249,0,420,621],"c_r4":[2,1671,0,420,593],"c_r3":[2,2093,0,420,588],"ar_gogus":[2,0,692,420,587],"c_r1":[2,422,692,420,584],"c_m5":[2,844,692,318,504],"c_m8":[2,1164,692,321,501],"ar_mig_morion":[2,1487,692,420,499],"c_m12":[2,1909,692,322,499],"c_m6":[2,2233,692,322,498],"c_m10":[2,0,1281,322,495],"c_m4":[2,324,1281,345,495],"c_m9":[2,671,1281,338,495],"c_m3":[2,1011,1281,337,492],"c_m7":[2,1350,1281,319,491],"ar_deri":[2,1671,1281,420,487],"c_m1":[2,2093,1281,332,486],"c_w7":[2,0,1778,258,481],"c_w9":[2,260,1778,236,481],"c_m11":[2,498,1778,316,480],"c_m2":[2,816,1778,335,480],"c_w12":[2,1153,1778,265,480],"c_w4":[2,1420,1778,237,480],"c_w10":[2,1659,1778,245,479],"c_w3":[2,1906,1778,254,479],"c_w8":[2,2162,1778,255,469],"c_w1":[2,0,2261,255,468],"c_w5":[2,257,2261,240,467],"c_w6":[2,499,2261,243,465],"c_w2":[2,744,2261,247,464],"c_w11":[2,993,2261,236,458],"ar_lamel":[2,1231,2261,420,394],"ar_zincir":[2,1653,2261,420,378]}};
function img(nm,gg,f,cls){const p=Y.P[nm]&&Y.P[nm][gg];if(!p)return '';const B=Y.B[gg];const a=AT.p[nm];
 const st=`left:${(p[0]/B.W*100).toFixed(2)}%;top:${(p[1]/B.H*100).toFixed(2)}%;width:${(p[2]/B.W*100).toFixed(2)}%;${f?'filter:'+f+';':''}`;
 if(!a)return `<img src="kart/kk/${nm}.webp" alt="" class="kkL ${cls||''}" style="${st}">`;
 const [ai,x,y,w,h]=a,[AW,AH]=AT.A[ai];
 return `<div class="kkL kkA ${cls||''}" style="${st}aspect-ratio:${w}/${h};background:url(kart/kk/atlas${ai}.webp) ${(x/(AW-w)*100).toFixed(3)}% ${(y/(AH-h)*100).toFixed(3)}%/${(AW/w*100).toFixed(3)}% ${(AH/h*100).toFixed(3)}% no-repeat"></div>`;}
function zirhNe(){const D=S&&S.donanim||{};let gv=null,mg=null;try{const z=D.govde&&ZIRHLAR[D.govde];if(z){const a=z.ad||'';gv=/zincir|halka/i.test(a)?'ar_zincir':/pul|lamel|korazin|bekhter|çahar|karacena/i.test(a)?'ar_lamel':/levha|plaka|jandarm|göğüs|tam zırh|brigandin|krug|yaldız/i.test(a)?'ar_gogus':'ar_deri';}
 const b=D.bas&&ZIRHLAR[D.bas];if(b&&!/deri başlık|keçe/i.test(b.ad||''))mg=/morion|celata|armet|çelik/i.test(b.ad||'')?'ar_mig_morion':'ar_mig_sivri';}catch(e){}return {gv,mg};}
function res(k,o){o=o||{};const gg=g(),kad=gg==='k';k=k||(S&&S.kk)||varsay();const B=Y.B[gg];
 let hs=k.hairStyle||'short';if(kad&&!/^k\d+$/.test(hs))hs=KDEF[(S.civ&&S.civ.k)||'osm']||'k4';if(!kad&&/^k\d+$/.test(hs))hs='short';
 const hn=/^m\d+$|^k\d+$/.test(hs)?'h_'+hs:'h_'+hs;
 const hf=SAC[k.hairColor]||'',tf=TEN[k.skin]||'';
 let out=(kad?OK:OE)[k.outfit]||(kad?'c_w4':'c_r1');
 const Z=o.zirh?zirhNe():{};
 let h=`<img src="kart/kk/base_${gg}.webp" alt="" class="kkL kkB" style="left:0;top:0;width:100%;${tf?'filter:'+tf:''}">`;
 h+=img(out,gg);if(Z.gv)h+=img(Z.gv,gg);
 h+=img('ey_'+(k.eyeShape||'almond'),gg,tf);h+=img('br_'+(k.brow||'eastern_arched'),gg,hf);
 if(!kad&&k.beard&&k.beard!=='clean')h+=img('b_'+k.beard,'e',hf);
 const hw=k.headwear&&k.headwear!=='none'?({muscovy_boyar:'polish_kolpak',crimean_bork:'polish_kolpak'}[k.headwear]||k.headwear):null;
 if(!(Z.mg)&&!(hw&&/kavuk|taj|kolpak/.test(hw)&&!/^k/.test(hs)&&/short|czupryna|m1$|m4$|m9$/.test(hs)))h+=img(hn,gg,hf);
 if(Z.mg)h+=img(Z.mg,gg);else if(hw)h+=img('ht_'+hw,gg);
 return `<div class="kkfig kk181 ${o.cls||''}" style="aspect-ratio:${B.W}/${B.H}">${h}</div>`;}
window.KK181={res,saclar:kad=>L(kad?HL_K:HL_E),kiyafetler:kad=>L(kad?OL_K:OL_E),Y};
/* envanter mankeni */
try{const _m=mankenSVG;mankenSVG=function(){try{if(S)return res(S.kk||varsay(),{zirh:true,cls:'kk181inv'});}catch(e){}return _m.apply(this,arguments);};}catch(e){}
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='kk181css';st.textContent=`
.kk181{position:relative;display:block;height:244px;width:auto;margin:0 auto;filter:drop-shadow(0 14px 18px rgba(0,0,0,.75))}
.kk181 .kkL{position:absolute;display:block;height:auto;max-width:none;pointer-events:none}
.kk181inv{height:clamp(240px,42vh,330px)!important}
.mankenkutu:has(.kk181inv) .benbas{display:none}
#kkg-nose,[data-a="kkGit"][data-k="nose"],#kkg-eye small,#kkg-eye .kkdr,#kkg-outfit small,#kkg-outfit .kkdr{display:none!important}`;document.head.appendChild(st);}
})();

/* ================= ADIM 184: GÖRSEL ÖN YÜKLEME =================
   Görseller ekrana gelmeden arka planda indirilir ve bellekte tutulur; ekran açılınca anında görünür.
   Önce karakter yaratma, oyun başlayınca mekânlar, sonra savaş/düello, kültürün portreleri. Aynı anda 3 indirme. */
(function(){
if(typeof window==='undefined'||window.__oy184)return;window.__oy184=1;
const ILK=["kart/med_alm.jpg", "kart/med_fra.jpg", "kart/med_ita.jpg", "kart/med_kir.jpg", "kart/med_leh.jpg", "kart/med_mos.jpg", "kart/med_osm.jpg", "kart/med_saf.jpg", "kart/med_ven.jpg", "kart/aile_alim.jpg", "kart/aile_asker.jpg", "kart/aile_dusmus.jpg", "kart/aile_esnaf.jpg", "kart/aile_koylu.jpg", "kart/aile_oksuz.jpg", "kart/aile_tuccar.jpg", "kart/sahne_cocukluk_10.jpg", "kart/sahne_cocukluk_14.jpg", "kart/sahne_cocukluk_5.jpg", "kart/giris_arka.jpg", "kart/kk/base_e.webp", "kart/kk/base_k.webp", "kart/kk/atlas1.webp", "kart/kk/atlas2.webp"],OYUN=["kart/arka/arena.jpg", "kart/arka/arena_buyuk.jpg", "kart/arka/koy.jpg", "kart/arka/sokak.jpg", "kart/arka/turnuva.jpg", "kart/cep/barbut_masa.jpg", "kart/cep/bezirgan.webp", "kart/cep/carsi_bati.jpg", "kart/cep/carsi_dogu.jpg", "kart/cep/cingene.webp", "kart/cep/cukur.jpg", "kart/cep/dervis.webp", "kart/cep/efendi.webp", "kart/cep/ekmekci.webp", "kart/cep/el_carp.jpg", "kart/cep/el_kes.jpg", "kart/cep/el_suz.jpg", "kart/cep/ev_bakirci.jpg", "kart/cep/ev_dul.jpg", "kart/cep/ev_kadi.jpg", "kart/cep/ev_kuyumcu.jpg", "kart/cep/ev_tuccar.jpg", "kart/cep/ev_uyandi.jpg", "kart/cep/floransali.webp", "kart/cep/haci.webp", "kart/cep/hamal.webp", "kart/cep/hanim.webp", "kart/cep/kacis.jpg", "kart/cep/katip.webp", "kart/cep/kilit.jpg", "kart/cep/kocakari.webp", "kart/cep/koylu.webp", "kart/cep/muderris.webp", "kart/cep/muhafiz_geveze.webp", "kart/cep/muhafiz_keskin.webp", "kart/cep/muhafiz_rusvet.webp", "kart/cep/muhafiz_yorgun.webp", "kart/cep/namli_tac.jpg", "kart/cep/oda_calisma.jpg", "kart/cep/oda_dukkan.jpg", "kart/cep/oda_kasa.jpg", "kart/cep/oda_kiler.jpg", "kart/cep/oda_mutfak.jpg", "kart/cep/oda_sandik.jpg", "kart/cep/oda_tezgah.jpg", "kart/cep/oda_yatak.jpg", "kart/cep/sarayli.webp", "kart/cep/sarhos.webp", "kart/cep/tuccar.webp", "kart/cep/yabanci.webp", "kart/cep/yasmakli.webp", "kart/cep/yol_ana.jpg", "kart/cep/yol_gedik.jpg", "kart/cep/yol_su.jpg", "kart/cep/yuk_teslim.jpg", "kart/mekan/atolye.jpg", "kart/mekan/cadir.jpg", "kart/mekan/cami.jpg", "kart/mekan/casus.jpg", "kart/mekan/demirhane.jpg", "kart/mekan/demirhane2.jpg", "kart/mekan/demirhane3.jpg", "kart/mekan/divan.jpg", "kart/mekan/dogum.jpg", "kart/mekan/eglence.jpg", "kart/mekan/fal.jpg", "kart/mekan/gece.jpg", "kart/mekan/hamam.jpg", "kart/mekan/han.jpg", "kart/mekan/harem.jpg", "kart/mekan/hazine.jpg", "kart/mekan/hekim.jpg", "kart/mekan/kale_avlu.jpg", "kart/mekan/kilise.jpg", "kart/mekan/kutuphane.jpg", "kart/mekan/liman.jpg", "kart/mekan/meyhane.jpg", "kart/mekan/meyhane2.jpg", "kart/mekan/ordugah.jpg", "kart/mekan/pazar.jpg", "kart/mekan/pazar2.jpg", "kart/mekan/sarraf.jpg", "kart/mekan/satranc.jpg", "kart/mekan/sehir_kapisi.jpg", "kart/mekan/sonuc_yenilgi.jpg", "kart/mekan/sonuc_zafer.jpg", "kart/mekan/yakala.jpg", "kart/sahne_dugun.jpg", "kart/sahne_dugun_dogu.jpg", "kart/sahne_dugun_osm.jpg", "kart/sahne_kitaplik.jpg", "kart/sahne_oda.jpg"],SAVAS=["kart/savas/arazi_bataklik.jpg", "kart/savas/arazi_gecit.jpg", "kart/savas/arazi_kar.jpg", "kart/savas/arazi_koy.jpg", "kart/savas/arazi_kusatma.jpg", "kart/savas/arazi_kusatma2.jpg", "kart/savas/arazi_nehir.jpg", "kart/savas/arazi_orman.jpg", "kart/savas/arazi_ova.jpg", "kart/savas/arazi_tepe.jpg", "kart/savas/biz_okcu.webp", "kart/savas/biz_piyade.webp", "kart/savas/biz_piyade2.webp", "kart/savas/biz_suvari.webp", "kart/savas/biz_top.webp", "kart/savas/dusman_okcu.webp", "kart/savas/dusman_piyade.webp", "kart/savas/dusman_piyade2.webp", "kart/savas/dusman_suvari.webp", "kart/savas/dusman_suvari2.webp", "kart/savas/dusman_suvari3.webp", "kart/cephe/cp_arka_meydan.jpg", "kart/cephe/cp_arka_sokak.jpg", "kart/cephe/cp_c_bekci.webp", "kart/cephe/cp_c_kolcu.webp", "kart/cephe/cp_c_sagkol.webp", "kart/cephe/cp_c_tufekli.webp", "kart/cephe/cp_kalkan.webp", "kart/cephe/cp_komutan.webp", "kart/cephe/cp_mizrak.webp", "kart/cephe/cp_nisanci.webp", "kart/duel/arap.webp", "kart/duel/bedevi.webp", "kart/duel/bicakci.webp", "kart/duel/dervis.webp", "kart/duel/eskrim.webp", "kart/duel/kabadayi.webp", "kart/duel/kizilbas.webp", "kart/duel/korsan.webp", "kart/duel/landsk.webp", "kart/duel/moskof.webp", "kart/duel/parali.webp", "kart/duel/pehlivan.webp", "kart/duel/tatar.webp", "kart/duel/tatarok.webp", "kart/duel/yeniceri.webp", "kart/duel/yumruk.webp", "kart/duel/yumruk2.webp"],ROL=["por/rol_bati_asker.jpg", "por/rol_bati_kabadayi.jpg", "por/rol_bati_kadin.jpg", "por/rol_bati_kervan.jpg", "por/rol_bati_koylu.jpg", "por/rol_bati_kuyumcu.jpg", "por/rol_bati_pehlivan.jpg", "por/rol_bati_sarhos.jpg", "por/rol_bati_ulak.jpg", "por/rol_bati_yankesici.jpg", "por/rol_demircilik_ustasi.jpg", "por/rol_dertli_kadin.jpg", "por/rol_dervis_osm.jpg", "por/rol_gece_bekcisi.jpg", "por/rol_gezgin_ozan.jpg", "por/rol_haydut_bati.jpg", "por/rol_haydut_kir.jpg", "por/rol_haydut_mos.jpg", "por/rol_haydut_saf.jpg", "por/rol_kabadayi.jpg", "por/rol_kervan_tuccari.jpg", "por/rol_kesis_bati.jpg", "por/rol_kir_asker.jpg", "por/rol_kir_kabadayi.jpg", "por/rol_kir_kadin.jpg", "por/rol_kir_kervan.jpg", "por/rol_kir_koylu.jpg", "por/rol_kir_kuyumcu.jpg", "por/rol_kir_pehlivan.jpg", "por/rol_kir_sarhos.jpg", "por/rol_kir_ulak.jpg", "por/rol_kir_yankesici.jpg", "por/rol_korsan_kaptani.jpg", "por/rol_koy_bilgesi.jpg", "por/rol_koylu.jpg", "por/rol_liman_iscisi.jpg", "por/rol_mos_asker.jpg", "por/rol_mos_kabadayi.jpg", "por/rol_mos_kadin.jpg", "por/rol_mos_kervan.jpg", "por/rol_mos_koylu.jpg", "por/rol_mos_kuyumcu.jpg", "por/rol_mos_pehlivan.jpg", "por/rol_mos_sarhos.jpg", "por/rol_mos_ulak.jpg", "por/rol_mos_yankesici.jpg", "por/rol_orman_korucusu.jpg", "por/rol_pehlivan.jpg", "por/rol_saf_asker.jpg", "por/rol_saf_kabadayi.jpg", "por/rol_saf_kadin.jpg", "por/rol_saf_kervan.jpg", "por/rol_saf_koylu.jpg", "por/rol_saf_kuyumcu.jpg", "por/rol_saf_pehlivan.jpg", "por/rol_saf_sarhos.jpg", "por/rol_saf_ulak.jpg", "por/rol_saf_yankesici.jpg", "por/rol_sahte_kuyumcu.jpg", "por/rol_sarhos.jpg", "por/rol_seyyah_alim.jpg", "por/rol_ulak.jpg", "por/rol_yankesici.jpg", "por/rol_yarali_asker.jpg"];
const KUL=['osm','saf','kir','mos','ven','ita','alm','fra','leh'];
const tut=window.__oyTut=[],gor=new Set(),kuy=[];let akan=0;
function ekle(a,on){a.forEach(u=>{if(!u||gor.has(u))return;gor.add(u);on?kuy.unshift(u):kuy.push(u);});pompa();}
function pompa(){while(akan<3&&kuy.length){const u=kuy.shift();akan++;const im=new Image();im.decoding='async';
 const bit=()=>{akan--;setTimeout(pompa,30);};im.onload=()=>{tut.push(im);try{im.decode&&im.decode().catch(()=>{});}catch(e){}bit();};im.onerror=bit;im.src=u;}}
function kulPor(k){if(KUL.indexOf(k)<0)return[];return ['cocuk_erkek','cocuk_kiz','genc_erkek','genc_kadin','hukumdar','lord','tuccar','yasli_erkek','yasli_kadin'].map(t=>'por/'+k+'_'+t+'.jpg');}
let faz=0,sonKul='';
function bak(){try{if(typeof S==='undefined'||!S)return;
 if(faz<1){faz=1;ekle(ILK,true);}
 const basladi=S.mekan&&S.sehir!=null&&!S.yaratim;
 if(basladi&&faz<2){faz=2;setTimeout(()=>{ekle(OYUN);ekle(['kart/sehir/'+((S.civ&&S.civ.k)||'osm')+'.jpg']);ekle(SAVAS);ekle(['por/haydut_haydut.jpg','por/haydut_reis.jpg']);setTimeout(()=>ekle(ROL),4000);},800);}
 let k='';try{k=typeof SEHIR_KULTUR==='function'&&S.sehir!=null?SEHIR_KULTUR(S.sehir):(S.civ&&S.civ.k);}catch(e){}
 if(k&&k!==sonKul){sonKul=k;ekle(kulPor(k),true);ekle(['kart/sehir/'+k+'.jpg'],true);}
}catch(e){}}
setTimeout(()=>{ekle(ILK,true);faz=1;},300);
setInterval(bak,2500);
})();

/* ================= ADIM 185: SOKAK YOLU — Namlılar listesi + Yankesicilik =================
   Arka sokaklar kendi başına bir yol: krallıkla uğraşmadan şehir şehir dövüşüp nam salarsın.
   · Namlılar: 20 kişilik sokak sıralaması. #1 Demir Dalan. Her şehrin mahalle şampiyonunu yenip listeye girersin,
     kendinden en çok 3 sıra yukarıdakine meydan okursun. İlk üçe çıkmak için sokak namı gerekir.
     Dövüşçüler şehir değiştirir, kendi aralarında dövüşür; 30 gün dövüşmezsen sıran düşer.
   · Yankesicilik: düello gibi okuma. Hedefin dikkatini oku, yaklaş, keseyi al; yakalanırsan kaç, yalan söyle ya da dövüş. */
(function(){
if(typeof window==='undefined'||window.__sy185)return;window.__sy185=1;
let _x=0x5a17c3;const R=()=>{_x^=_x<<13;_x^=_x>>>17;_x^=_x<<5;return ((_x>>>0)%100000)/100000;};
const sec=a=>a[Math.floor(R()*a.length)];
const gun=()=>S.gun||0;
const SRP=n=>{try{window.__sr187&&window.__sr187.puan&&window.__sr187.puan(n);}catch(e){}};
const shAd=c=>{try{return CITIES[c].ad;}catch(e){return c;}};
const kulOf=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const YR=()=>{const y=S.yeralti=S.yeralti||{};y.heat=y.heat||0;y.saygi=y.saygi||0;return y;};
const heat=n=>{const y=YR();y.heat=Math.max(0,Math.min(100,y.heat+n));};
function gfn(ad){try{return (0,eval)(ad);}catch(e){return null;}}
function bagla(ad,fab){const f=gfn(ad);if(typeof f!=='function')return;window.__syTmp=fab(f);try{(0,eval)(ad+'=window.__syTmp');}catch(e){}}

/* ---------------- NAMLILAR ---------------- */
const STIL={gures:['Güreş','pehlivan'],bicak:['Bıçak','bicakci'],bicak2:['Bıçak','kabadayi'],yumruk:['Yumruk','yumruk'],yumruk2:['Yumruk','yumruk2']};
const F0=[
 ['dalan','Demir Dalan','gures','istanbul'],['yusuf','Kanlı Yusuf','bicak','halep'],['ivan','Ayı İvan','yumruk2','moskova'],
 ['marco','Marco il Toro','yumruk','venedik'],['murtaza','Kara Murtaza','bicak2','izmir'],['hans','Hans Demiryumruk','yumruk2','nurnberg'],
 ['tugay','Tuğay Bey','gures','bahcesaray'],['rustem','Rüstem-i Tebrizi','gures','tebriz'],['jean','Kasap Jean','bicak','marsilya'],
 ['zbig','Zbigniew Kurt','yumruk','krakow'],['selim','Topal Selim','bicak2','selanik'],['nikola','Nikola Taşkafa','yumruk2','belgrad'],
 ['hasan','Deli Hasan','yumruk','kahire'],['gaspar','Gaspar Ratto','bicak','napoli'],['omer','Çolak Ömer','gures','bursa'],
 ['fyodor','Fyodor Kemik','yumruk2','kazan'],['ali','Kıvırcık Ali','bicak2','edirne'],['piet','Çekiç Piet','yumruk','danzig'],
 ['mahmud','Kedi Mahmud','bicak','sam'],['bekir','Sırık Bekir','gures','konya']];
const FD={};F0.forEach(([id,ad,st,sh])=>FD[id]={id,ad,st,ev:sh});
const AD={osm:['Hüseyin','Veli','Rıza','Kerim','Davut'],saf:['Bahram','Kâmran','Ferhad'],kir:['Kurtka','Aydar','Bulat'],mos:['Grigori','Stepan','Yegor'],ven:['Nino','Bepi','Toni'],ita:['Paolo','Rocco','Enzo'],alm:['Klaus','Jörg','Matthis'],fra:['Pierre','Gilles','Rémy'],leh:['Janek','Bolek','Stach']};
const LAK=['Taş','Boğa','Kara','Yaralı','Çelik','Kırık Burun','Uzun','Sağır','Demir','Kör'];
function NL(){const n=S.nl185=S.nl185||{};
 if(!n.L){n.L=F0.map(f=>f[0]);n.F={};F0.forEach(([id,,,sh],i)=>n.F[id]={sh,g:Math.max(2,40-i*2+Math.floor(R()*5)),y:Math.floor(R()*6)+i%4});n.nam=0;n.haber=[];n.yerel={};n.son=gun();n.ay=gun();n.g=0;n.y=0;}
 return n;}
const sira=()=>{const i=NL().L.indexOf('BEN');return i<0||i>=20?0:i+1;};
const namGerek=r=>r<=1?180:r<=3?120:r<=6?70:30;
const rakipGuc=r=>21-r+(r<=3?(4-r)*2:0);   /* 1..20 */
function yerel(c){const n=NL();let l=n.yerel[c];if(!l||gun()-l.t>30&&l.yenik){const k=kulOf(c);l=n.yerel[c]={ad:sec(LAK)+' '+sec(AD[k]||AD.osm),st:sec(Object.keys(STIL)),t:gun(),yenik:0};}return l;}
function haber(m){const n=NL();n.haber.unshift({g:gun(),m});n.haber=n.haber.slice(0,6);}
function burada(){const n=NL(),c=S.sehir;return n.L.slice(0,20).map((id,i)=>({id,r:i+1})).filter(o=>o.id!=='BEN'&&n.F[o.id].sh===c);}
function meydanOK(r){const n=NL(),s=sira()||21;if(r>=s||r<s-3)return 'sira';if(n.nam<namGerek(r))return 'nam';return '';}
function enerjiOK(){let e=100;try{e=enerji();}catch(x){}return e>=15&&(S.can??100)>35;}
function dovusBaslat(o){/* o: {ad,st,r(0=yerel)} */
 const g=o.r?rakipGuc(o.r):2.5;
 duelloBaslat({tip:'sokak',ad:o.ad,hasar:Math.round(7+g*0.9),sure:Math.max(2.2,Math.round((3.4-g*0.055)*10)/10),ek:Math.floor(g/5),odul:o.r?60+g*30:50,sg:2+Math.floor(g/4)});
 const d=S.duello;if(!d)return;d.ad=o.ad;d.namli185=o.id||'yerel';d.r185=o.r||0;d.set179=STIL[o.st]?STIL[o.st][1]:'yumruk';d.arc=d.arc==null?0:d.arc;}
function sonuc185(z,d){const n=NL();n.son=gun();let m='';
 if(d.namli185==='yerel'){const l=yerel(S.sehir);
  if(z){l.yenik=1;n.nam+=5;SRP(10);n.g++;YR().saygi+=2;heat(3);try{kazan('dovus',12);}catch(e){}
   const once=sira();if(!once){n.L=n.L.filter(x=>x!=='BEN');n.L.splice(19,0,'BEN');haber(`${ekTR(shAd(S.sehir),'in')} mahalle şampiyonu ${l.ad} yere serildi. Yeni bir isim listeye girdi: #20 ${S.ad}.`);}
   m=`🥊 ${l.ad} yere serildi! Bahisçiler omzunda taşıdı: +${fmt(d.odul)} akçe, sokak namı +5.`+(once?'':`\n🏆 Artık Namlılar listesindesin: #20. Şimdi bir üsttekilere meydan okuyabilirsin.`);}
  else{n.y++;m=`🥊 ${l.ad} seni yere serdi. Can −15. Mahalle güldü; biraz toparlanıp yeniden dene.`;}
  return m;}
 const F=n.F[d.namli185],id=d.namli185,i=n.L.indexOf(id),ad=FD[id].ad;
 if(z){F.y++;n.g++;SRP(15+Math.round((21-(i+1))*1.5));const ns=3+Math.round((21-(i+1))/3);n.nam+=ns;YR().saygi+=3;heat(4);try{kazan('dovus',16);}catch(e){}
  n.L=n.L.filter(x=>x!=='BEN');n.L.splice(i,0,'BEN');const yeni=sira();
  haber(`${ekTR(shAd(S.sehir),'de')} ${S.ad}, ${ekTR(ad,'yi')} yere serdi. Artık #${yeni}.`);
  m=`🏆 ${ad} toza düştü! Bahisçiler çıldırdı: +${fmt(d.odul)} akçe, sokak namı +${ns}.\nArtık Namlılar listesinde #${yeni}'sın.`;
  if(yeni===1){n.unvan=1;m+=`\n👑 Sokakların Sultanı sensin. Her şehrin arka sokağında adın fısıltıyla anılıyor.`;try{S.hikayeKart={baslik:'Sokakların Sultanı',satir:['Demir yumruklar, kanlı bıçaklar, hepsi önünde eğildi.','Bundan sonra seni yenen, senin yerini alacak.'],odul:'Namlılar listesinin bir numarası sensin.',dugme:'Devam et'};}catch(e){}}}
 else{F.g++;n.y++;n.nam=Math.max(0,n.nam-2);
  const s=n.L.indexOf('BEN');if(s>=0&&s<n.L.length-1){n.L.splice(s,1);n.L.splice(s+1,0,'BEN');}
  m=`🥊 ${ad} seni yere serdi. Can −15, sokak namı −2.`+(sira()?` Bir sıra düştün: #${sira()}.`:'');}
 return m;}
/* günlük: NPC maçları, gezinme, unutulma */
function gunNL(){const n=NL();
 if(gun()%7===0){const i=1+Math.floor(R()*18),a=n.L[i],b=n.L[i+1];if(a&&b&&a!=='BEN'&&b!=='BEN'&&R()<0.4){n.L[i]=b;n.L[i+1]=a;n.F[b].g++;n.F[a].y++;haber(`${ekTR(shAd(n.F[a].sh),'de')} ${FD[b].ad}, ${ekTR(FD[a].ad,'yi')} devirdi; artık #${i+1}.`);}
  else if(a&&b&&a!=='BEN'&&b!=='BEN'){n.F[a].g++;n.F[b].y++;}}
 if(gun()%30===0){const ks=Object.keys(CITIES);n.L.slice(5,20).forEach(id=>{if(id!=='BEN'&&R()<0.3){const c=sec(ks);n.F[id].sh=c;haber(`${FD[id].ad} ${ekTR(shAd(c),'ye')} geçti.`);}});}
 const s=sira();if(s&&gun()-n.son>30&&s<20){n.L.splice(s-1,1);n.L.splice(s,0,'BEN');n.son=gun()-20;haber(`Sokak unutkandır: ${S.ad} uzun süredir dövüşmedi, #${s+1}'e düştü.`);}}

/* ---------------- YANKESİCİLİK ---------------- */
/* dikkat durumları ve sonraki duruma işaret eden ipuçları */
const DUR={dalgin:{ik:'🙈',ad:'Dalgın'},doner:{ik:'↻',ad:'Başını çeviriyor'},bakar:{ik:'👁',ad:'Etrafa bakıyor'}};
const IPUCU={dalgin:{dalgin:['Pazarlığa dalmış, sesi yükseliyor.','Esniyor, gözü tezgâhta.'],doner:['Pazarlık bitiyor, kesesine dokundu.','Omzunun üstünden bir ses duydu.']},
 doner:{bakar:['Kaşlarını çattı, kalabalığa dönüyor.'],dalgin:['Bir tanıdık görüp el sallıyor.']},
 bakar:{bakar:['Gözü hâlâ kalabalıkta, elini kemerine koydu.'],dalgin:['Bakışını tezgâhtaki kumaşa çevirdi.','Satıcı ona bir şey gösteriyor.']}};
const HEDEF=[
 {k:'tuccar',ad:'Şişman tüccar',kese:[60,140],dik:2,yakala:'Bağırır, muhafız çağırır.'},
 {k:'sarhos',ad:'Sarhoş asker',kese:[15,45],dik:1,yakala:'Kılıcına davranır.'},
 {k:'haci',ad:'Hacı amca',kese:[30,80],dik:1,yakala:'Söylenir, yalvarana acır.'},
 {k:'katip',ad:'Kadı kâtibi',kese:[40,90],dik:3,yakala:'Adını sorar, kadıya yazar.'},
 {k:'yabanci',ad:'Venedikli tüccar',kese:[80,180],dik:2,yakala:'Dilini bilmeden bağırır.',taki:.35},
 {k:'hanim',ad:'Feraceli hanım',kese:[50,120],dik:2,yakala:'Çığlık atar, herkes döner.',taki:.3},
 {k:'sarayli',ad:'Saraylı hanım',kese:[120,240],dik:3,yakala:'Hizmetkârları peşine düşer.',taki:.55},
 {k:'efendi',ad:'Divan efendisi',kese:[100,200],dik:3,yakala:'Kâğıtlarını düşürür, subaşıyı çağırır.'},
 {k:'ekmekci',ad:'Fırıncı kadın',kese:[15,40],dik:1,yakala:'Sepetiyle kafana vurur.'},
 {k:'kocakari',ad:'Yaşlı kadın',kese:[5,20],dik:1,yakala:'Ağlar; kalabalık sana döner.'},
 {k:'cingene',ad:'Çingene çalgıcı',kese:[20,60],dik:3,yakala:'Seni senden iyi tanır, güler geçer.'},
 {k:'koylu',ad:'Köylü kadın',kese:[15,45],dik:1,yakala:'Bağırır, kocası koşar gelir.'},
 {k:'hamal',ad:'Sarhoş hamal',kese:[10,35],dik:1,yakala:'Testiyi kafana indirir.'},
 {k:'bezirgan',ad:'Kürklü bezirgân',kese:[90,190],dik:2,yakala:'Uşaklarını çağırır.',taki:.3},
 {k:'dervis',ad:'Yaşlı derviş',kese:[10,40],dik:1,yakala:'Beddua eder, kalabalık utanır.'},
 {k:'floransali',ad:'Floransalı tüccar',kese:[90,200],dik:2,yakala:'Kılıcını çeker.',taki:.35},
 {k:'muderris',ad:'Medrese hocası',kese:[30,70],dik:2,yakala:'Seni tanır, mahalleye söyler.'},
 {k:'yasmakli',ad:'Yaşmaklı hanım',kese:[60,130],dik:2,yakala:'Çığlık atar, kardeşleri koşar.',taki:.3}];
function sonraki(dur,dik){/* dikkat seviyesine göre bir sonraki durum */const r=R();
 if(dur==='dalgin')return r<0.42+dik*0.1?'doner':'dalgin';
 if(dur==='doner')return r<0.72?'bakar':'dalgin';
 return r<0.25+dik*0.12?'bakar':'dalgin';}
function cepYeni(){const c=S.sehir,b=(CITY_EK[c]&&CITY_EK[c].b)||1,n=NL();n.cg=n.cg||{};const tt=n.cg[c]&&n.cg[c].g===gun()?n.cg[c].n:0;
 const BATI={yabanci:1,floransali:1,koylu:1,ekmekci:1,sarhos:1,hamal:1,cingene:1,kocakari:1};const dogu=['osm','saf','kir'].indexOf(kulOf(c))>=0;const hs=HEDEF.filter(h=>dogu||BATI[h.k]).sort(()=>R()-0.5).slice(0,5).map(h=>{const k=Object.assign({},h);k.para=Math.round((h.kese[0]+R()*(h.kese[1]-h.kese[0]))*(0.7+b*0.3));const gv=(window.__sh192?window.__sh192.guv(c):55);k.dik=Math.max(1,Math.min(3,h.dik+(tt>=3?1:0)+(gv>=75?1:0)-(gv<30?1:0)));k.seed='cep'+c+h.k+gun();return k;});
 return {faz:'sec',hs,tetik:tt};}
function cepDurumYeni(C){const h=C.h;C.dur=R()<0.5?'dalgin':'doner';C.nx=sonraki(C.dur,h.dik);C.ip=sec(IPUCU[C.dur][C.nx]||['…']);}
function cepIlerle(C){C.dur=C.nx;C.nx=sonraki(C.dur,C.h.dik);C.ip=sec(IPUCU[C.dur][C.nx]||['…']);}
const izB=()=>Math.min(25,(S.beceri.izsurme||0)/40);
/* ganimet kimden çaldığına göre: tüccardan para ve ticaret pusulası, askerden mühür ya da gizli emir, kâtipten resmî mühür,
   hocadan yasak kitap; yoksuldan çalmak mahallede adını kötüye çıkarır (halkın gönlü düşer, nam değişmez) */
const GAN={tuccar:{pus:.35},yabanci:{pus:.3},floransali:{pus:.3},bezirgan:{pus:.3},sarhos:{muhur:.22,mektup:.28},katip:{muhur:.4,mektup:.2},efendi:{muhur:.3,mektup:.3},muderris:{kitap:.4},
 haci:{yoksul:2},dervis:{yoksul:3},kocakari:{yoksul:3},ekmekci:{yoksul:2},koylu:{yoksul:2},hamal:{yoksul:1}};
function ganIpucu(x){const G=GAN[x.k]||{};const L=[];if(G.pus)L.push('📜 pusula');if(G.muhur)L.push('🔏 mühür');if(G.mektup)L.push('✉ mektup');if(G.kitap)L.push('📕 kitap');if(x.taki)L.push('💍 takı');if(G.yoksul)L.push('🥖 yoksul');return L.join(' · ');}
function esya(){const y=S.yeralti=S.yeralti||{};y.esya=y.esya||{};return y.esya;}
function pusula(){try{let best=null;for(const c in CITIES){if(c===S.sehir||!S.pazar||!S.pazar[c])continue;for(const g in S.pazar[c]){if(!MALLAR[g])continue;const f=fiyat(c,g),o=f/MALLAR[g].b,sk=(f-MALLAR[g].b);if(o>=1.15&&(!best||sk>best.sk))best={c,g,f,o,sk};}}
  if(!best)return '';const m=`📜 Kesenin içinden bir tüccar pusulası çıktı: ${ekle(shAd(best.c),'de')} ${MALLAR[best.g].ad.toLowerCase()} pahalı (≈${Math.round(best.f)} akçe).`;try{gunlukYaz(m);}catch(e){}return m;}catch(e){return '';}}
function ganimet(h,k){const G=GAN[h.k]||{},L=[];const E=esya();
 if(G.pus&&R()<G.pus){const m=pusula();if(m)L.push(m);}
 if(G.muhur&&k!=='suz'&&R()<G.muhur){E.muhur=(E.muhur||0)+1;L.push('🔏 Kesenin yanında bir mühür vardı. Sahte evrakta işine yarar.');}
 if(G.mektup&&k!=='suz'&&R()<G.mektup){E.mektup=(E.mektup||0)+1;L.push('✉ Mühürlü bir mektup! Biri bir sırrı saklıyor; iz sürmede seni doğru kişiye götürür.');}
 if(G.kitap&&k!=='suz'&&R()<G.kitap){try{const y=S.yeralti;y.kacak=y.kacak||{};y.kacak.kitap=(y.kacak.kitap||0)+1;L.push('📕 Heybesinden yasak bir kitap çıktı (kaçak deponda).');}catch(e){}}
 if(G.yoksul){try{halkGonulEkle(S.sehir,-G.yoksul);}catch(e){}L.push('🥖 Yoksulun kesesini kestin; mahallede adın kötüye çıkıyor (halkın gönlü −'+G.yoksul+').');}
 return L.join(' ');}
function cepHamle(C,k){const h=C.h;
 if(C.faz==='yaklas'){
  if(k==='adim'){const art={dalgin:6,doner:28,bakar:50}[C.dur]-izB()/4;C.supe=Math.min(100,C.supe+Math.max(2,Math.round(art*(0.8+h.dik*0.15))));C.adim++;
   C.not=C.dur==='dalgin'?'Fark etmeden bir adım yaklaştın.':C.dur==='doner'?'Tam döndüğü anda kıpırdadın; bir şey sezdi.':'Gözünün önünde yürüdün! Seni süzüyor.';}
  else if(k==='karis'){C.supe=Math.max(0,C.supe-16);C.not='Bir sepetçinin arkasına geçip kalabalığa karıştın.';}
  if(C.supe>=100){C.faz='kac';C.not=`"Hırsız var!" ${h.ad} seni gördü. ${h.yakala}`;C.kac=kacYeni();return;}
  if(C.adim>=3){C.faz='cek';C.not='Dibindesin. Kese kemerinde sallanıyor.';}
  cepIlerle(C);return;}
 if(C.faz==='cek'){C.hamle=k;let ok={kes:{dalgin:90,doner:48,bakar:8},suz:{dalgin:74,doner:62,bakar:28},carp:{dalgin:58,doner:52,bakar:42}}[k][C.dur]+izB()-h.dik*4-C.supe/8;if(C.tm!=null){ok=Math.max(5,Math.min(97,ok*0.4+C.tm*62+(C.tm>0.9?8:0)));C.tm=null;}
  const pay=k==='suz'?0.6:1;
  if(R()*100<ok){const p=Math.round(h.para*pay);C.kaz=p;S.para+=p;SRP(k==='carp'?3:5);if(h.taki&&k!=='suz'&&R()<h.taki){try{const y=S.yeralti;y.kacak=y.kacak||{};y.kacak.mucevher=(y.kacak.mucevher||0)+1;C.taki=1;}catch(e){}}heat(k==='carp'?6:3);C.gan=ganimet(h,k);try{kazan('izsurme',k==='carp'?6:9);}catch(e){}YR().saygi+=1;
   if(k==='carp'&&R()<0.45){C.faz='kac';C.not=`Keseyi aldın (+${p} akçe) ama ${h.ad} çarpmayı fark etti! Peşinde.`+(C.gan?' '+C.gan:'');C.kac=kacYeni();return;}
   C.faz='son';C.zafer=1;C.not=(C.gan?C.gan+' ':'')+(C.taki?'Kesenin içinde bir de yüzük var! 💎 Çalıntı mücevher deponda (atölyede işle). ':'')+(k==='kes'?`İpi tek hamlede kestin; kese avucunda. +${p} akçe.`:k==='suz'?`Parmakların cebin içinden geçti; birkaç sikke süzdün. +${p} akçe.`:`Omuz omuza çarptın, özür dileyip uzaklaştın. +${p} akçe.`);return;}
  C.faz='kac';C.not=`Elin keseye değdi ama ${h.ad} bileğini yakaladı! ${h.yakala}`;C.kac=kacYeni();return;}
 if(C.faz==='kac'){
  if(k==='yalan'){const ok=35+(S.beceri.hitabet||0)/25-h.dik*6+(h.k==='haci'?25:0);
   if(R()*100<ok){C.faz='son';C.zafer=C.kaz?1:0;C.not='"Yanlış adam efendim, ben de hırsızı kovalıyordum!" İnandı, kalabalık dağıldı.';try{kazan('hitabet',5);}catch(e){}return;}
   return yakalandi(C,'Yalanın tutmadı. Muhafızlar kollarına girdi.');}
  if(k==='dovus'){C.faz='dovus';return;}
  /* kaçış: üç sokaktan biri */
  const s=C.kac.s[+k];if(!s)return;
  if(s.t==='guvenli'){C.kac.tur++;if(C.kac.tur>=2){C.faz='son';C.zafer=C.kaz?1:0;C.not='Kedilerin kaçıştığı karanlık geçitten sıvıştın. Peşindekiler seni kaybetti.'+(C.kaz?` Kese sende: +${C.kaz}.`:'');try{kazan('izsurme',5);}catch(e){}heat(2);return;}
   C.not='Bir köşe daha döndün; ayak sesleri hâlâ arkanda.';C.kac.s=kacSokak();return;}
  if(s.t==='cikmaz')return yakalandi(C,'Çıkmaz sokak! Sandıklara takıldın, yakaladılar.');
  return yakalandi(C,'Düdük sesine doğru koştun; muhafızın kucağına düştün.');}}
function kacSokak(){const t=['guvenli','cikmaz','muhafiz'].sort(()=>R()-0.5);const az=(S.beceri.izsurme||0)<150;const gizle=az?Math.floor(R()*3):-1;
 const IP={guvenli:['🐈 kediler kaçışıyor, karanlık','🧺 çamaşırlar, kimse yok','🚪 açık bir kapı aralığı'],cikmaz:['📦 sandık yığını, duvar','🧱 dar ve dik','🪵 odun istifi'],muhafiz:['📯 düdük sesi','🔦 fener ışığı','🛡 demir sesi']};
 return t.map((x,i)=>({t:x,ip:i===gizle?'❔ göremiyorsun':sec(IP[x])}));}
function kacYeni(){return {tur:0,s:kacSokak()};}
function yakalandi(C,m){const c=Math.round(40+C.h.para*0.8);S.para=Math.max(0,S.para-c);if(C.kaz){C.kaz=0;}S.can=Math.max(5,(S.can??100)-12);heat(12);C.faz='son';C.zafer=0;C.not=`${m} Keseyi geri aldılar, ${c} akçe ceza, dayak (can −12), aranma +12.`;}

/* ---------------- EKRANLAR ---------------- */
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fig=(st,cls)=>`<div class="sy-fig ${cls||''}" style="background-image:url(kart/duel/${STIL[st]?STIL[st][1]:'yumruk'}.webp)"></div>`;
function ekranNamli(){const n=NL(),s=sira(),c=S.sehir;
 const top=FD[n.L[0]]||null;
 const sat=(id,r)=>{if(id==='BEN')return `<div class="sy-sat ben"><b>#${r}</b><span>⭐ ${esc2(S.ad)} <small>sen</small></span><i></i></div>`;
  const F=FD[id],f=n.F[id],ok=meydanOK(r),here=f.sh===c;
  let bt;if(here&&!ok)bt=`<button class="sy-mo" data-sy="meydan" data-id="${id}" ${enerjiOK()?'':'disabled'}>⚔</button>`;
  else bt=`<i class="sy-not">${ok==='nam'?'🔒 nam '+namGerek(r):here?'':'📍 '+esc2(shAd(f.sh))}</i>`;
  return `<div class="sy-sat${here?' here':''}"><b>#${r}</b><span>${esc2(F.ad)} <small>${STIL[F.st][0]} · ${f.g}G ${f.y}Y</small></span>${bt}</div>`;};
 const ss=s||21,ids=new Set([1,2,3]);for(let r=Math.max(4,ss-3);r<=Math.min(20,ss+1);r++)ids.add(r);burada().forEach(o=>ids.add(o.r));if(ids.size<8)for(let r=4;ids.size<8&&r<=20;r++)ids.add(r);
 const liste=[...ids].sort((a,b)=>a-b).map(r=>sat(n.L[r-1],r)).join('');
 const L=yerel(c),bh=burada();
 const yerelBt=s?'':`<button class="sy-yerel" data-sy="yerel" ${enerjiOK()&&!L.yenik?'':'disabled'}>${fig(L.st,'mini')}<span><b>🥊 ${esc2(L.ad)}</b><small>${L.yenik?'Bu ay yenildi':'Mahalle şampiyonu · yen, listeye #20 gir'}</small></span></button>`;
 const h=n.haber[0];
 return `<div class="sy-ust"><b>🏆 Sokağın Namlıları</b><button class="sy-x" data-sy="kapat">✕</button></div>
 <div class="sy-sampiyon">${n.L[0]==='BEN'?`<div class="sy-fig taç">👑</div>`:fig(FD[n.L[0]].st,'buyuk')}<div><small>#1 · Sokakların Sultanı</small><b>${n.L[0]==='BEN'?esc2(S.ad):esc2(FD[n.L[0]].ad)}</b><small>${n.L[0]==='BEN'?'sensin':'📍 '+esc2(shAd(n.F[n.L[0]].sh))+' · '+n.F[n.L[0]].g+' galibiyet'}</small></div></div>
 <div class="sy-ben"><span>Sen: <b>${s?'#'+s:'listede yoksun'}</b></span><span class="sy-nam"><i style="width:${Math.min(100,n.nam)}%"></i></span><span>nam <b>${n.nam}</b></span></div>
 ${yerelBt}<div class="sy-liste">${liste}</div>
 <div class="sy-alt">${bh.length?`📍 Burada: ${bh.map(o=>'#'+o.r+' '+esc2(FD[o.id].ad)).join(', ')}`:h?`📰 ${esc2(h.m)}`:'Kendinden en çok 3 sıra yukarıdakine meydan okuyabilirsin. Dövüşçüler şehir şehir dolaşır.'}</div>`;}
/* ---- çarşı sahnesi: kalabalıkta kişiler, seçilen kişiye adım adım yakınlaşma ---- */
const CG=window.__cepGorsel=window.__cepGorsel||{bg:1,fig:1,el:1,kacis:1};   /* yeni görseller gelince: {bg:1,fig:1,el:1,kacis:1} */
const POZ5=[[13,88,1],[32,73,.78],[51,93,1.12],[70,75,.8],[88,89,1.02]];
const ZOOM=[1,1.45,2.05,2.7,3.2];
function carsiBg(){const k=kulOf(S.sehir),dogu=['osm','saf','kir'].indexOf(k)>=0;if(CG.bg)return `kart/cep/carsi_${dogu?'dogu':'bati'}.jpg`;return dogu?'kart/mekan/pazar2.jpg':'kart/mekan/pazar.jpg';}
function figHTML(x,dur){if(CG.fig){const n={dalgin:0,doner:1,bakar:2}[dur||'dalgin'];return `<i class="cs-fig" style="background-image:url(kart/cep/${x.k}.webp);background-position:${n*50}% 0"></i>`;}
 return `<i class="cs-mad">${portreHTML(x)}</i><i class="cs-govde"></i>`;}
function carsi(C){const sel=C.faz==='sec'?C.sel:C.hs.indexOf(C.h);const z=C.faz==='sec'?1:C.faz==='cek'?ZOOM[4]:ZOOM[Math.min(3,1+(C.adim||0))];
 const P=sel>=0&&sel!=null?[POZ5[sel][0],POZ5[sel][1]-14*POZ5[sel][2]]:[50,55];
 return `<div class="cs-sahne f-${C.faz}"><div class="cs-ic" style="transform-origin:${P[0]}% ${P[1]}%;transform:scale(${z})"><img class="cs-bg" src="${carsiBg()}" alt="">
  ${C.hs.map((x,i)=>{const Q=POZ5[i];const on=i===sel;const dur=on&&C.faz!=='sec'?C.dur:'dalgin';
   return `<button class="cs-kisi${on?' sec':''}${C.faz!=='sec'&&!on?' sis':''} d-${dur}" data-sy="kisi" data-i="${i}" style="left:${Q[0]}%;top:${Q[1]}%;width:${(CG.fig?17:12)*Q[2]}%;z-index:${Math.round(Q[1])}" ${C.faz==='sec'?'':'disabled'}>${figHTML(x,dur)}</button>`;}).join('')}
  </div>${C.faz!=='sec'?`<div class="cs-dikkat d-${C.dur}">${(DUR[C.dur]||DUR.dalgin).ik} ${(DUR[C.dur]||DUR.dalgin).ad}</div><div class="cs-adim">${[0,1,2].map(i=>`<i class="${i<(C.adim||0)?'on':''}">👣</i>`).join('')}<i class="${C.faz==='cek'?'on':''}">👛</i></div>`:''}
  <div class="cs-supe"><b style="width:${C.supe||0}%"></b></div></div>`;}
function ekranCep(){const C=UI.cp185;const h=C.h;
 if(C.faz==='sec'){const x=C.sel!=null?C.hs[C.sel]:null;
  return `<div class="sy-ust"><b>👛 ${esc2(shAd(S.sehir))} çarşısı</b><button class="sy-x" data-sy="kapat">✕</button></div>${carsi(C)}
  ${x?`<div class="cs-kart"><span><b>${x.ad}</b><small>Kese ${'💰'.repeat(x.para>110?3:x.para>55?2:1)} · Dikkat ${'👁'.repeat(x.dik)}</small>${ganIpucu(x)?`<small>Olabilir: ${ganIpucu(x)}</small>`:''}<small class="y">Yakalarsa: ${x.yakala}</small></span><button class="cs-bu" data-sy="hedef" data-i="${C.sel}">🎯 Bu kese</button></div>`
   :`<p class="sy-not2">Kalabalığa bak; kesesi şişkin birini seç.${C.tetik>=3?' <b>Bugün çarşı tetikte, herkes daha dikkatli.</b>':''}</p><p class="sy-not2 k">Yaklaşırken dikkatini oku: dalgınken adım at, bakarken kalabalığa karış. İpucu bir sonraki hâlini söyler.</p>`}`;}
 if(C.faz==='yaklas')return `<div class="sy-ust"><b>👛 ${esc2(h.ad)}</b><button class="sy-x" data-sy="vazgec">↩</button></div>${carsi(C)}
  <div class="sy-ipucu">💭 ${esc2(C.ip)}</div>${C.not?`<div class="sy-olay">${esc2(C.not)}</div>`:''}
  <div class="sy-btn2"><button data-sy="h" data-k="adim">👣 Yaklaş</button><button data-sy="h" data-k="karis">🧍 Kalabalığa karış</button></div>`;
 if(C.faz==='cek')return `<div class="sy-ust"><b>👛 ${esc2(h.ad)}</b><span></span></div>${carsi(C)}
  <div class="sy-ipucu">💭 ${esc2(C.ip)}</div><div class="sy-olay">${esc2(C.not||'')}</div>
  <div class="sy-btn3"><button data-sy="h" data-k="kes">✂<b>İpi kes</b><small>Dalgınken kesin</small></button><button data-sy="h" data-k="suz">🤏<b>Süzdür</b><small>Az ama güvenli</small></button><button data-sy="h" data-k="carp">💥<b>Çarp, al</b><small>Her an, ama sezer</small></button></div>`;
 if(C.faz==='kac')return `<div class="sy-ust kirmizi"><b>🚨 Yakalanmak üzeresin!</b><span></span></div>
  <div class="sy-olay k">${esc2(C.not||'')}</div><p class="sy-not2">${C.kac.tur?'Bir sokak daha:':'Üç sokak ağzı var. Kulak ver, göz at:'}</p>
  <div class="sy-sokaklar">${C.kac.s.map((s,i)=>`<button data-sy="h" data-k="${i}"><b>${['⬅ Sol','⬆ Düz','➡ Sağ'][i]}</b><small>${esc2(s.ip)}</small></button>`).join('')}</div>
  ${C.kac.tur?'':`<div class="sy-btn2"><button data-sy="h" data-k="yalan">💬 Yalan söyle</button><button data-sy="h" data-k="dovus">🥊 Dövüş</button></div>`}`;
 if(C.faz==='son')return `<div class="sy-ust"><b>${C.zafer?'👛 Temiz iş':'⛓ Kötü bitti'}</b><span></span></div>
  <div class="sy-sonuc ${C.zafer?'iyi':'kotu'}">${C.zafer&&CG.el&&C.hamle?`<img class="cs-el" src="kart/cep/el_${C.hamle}.jpg" alt="">`:`<div class="sy-buyukik">${C.zafer?'💰':'⛓'}</div>`}<p>${esc2(C.not)}</p><small>Aranma ${Math.round(YR().heat)}/100 · Akçe ${fmt(S.para)}</small></div>
  <div class="sy-btn2"><button data-sy="cepBas">👛 Başka kese</button><button data-sy="kapat">🚪 Arka sokağa dön</button></div>`;
 return '';}
const ROLP={tuccar:['kervan_tuccari','kervan'],sarhos:['sarhos','sarhos'],haci:['dervis_osm',null],katip:['seyyah_alim',null],yabanci:['sahte_kuyumcu','kuyumcu'],hanim:['dertli_kadin','kadin']};
function portreHTML(h){const k=kulOf(S.sehir),on={kir:'kir',mos:'mos',saf:'saf',osm:''}[k],p=on===undefined?'bati':on,r=ROLP[h.k]||ROLP.tuccar;
 let f=p&&r[1]?p+'_'+r[1]:r[0];if(h.k==='haci'&&p)f='koy_bilgesi';
 return `<img src="por/rol_${f}.jpg" alt="">`;}
function ac(mod){UI.sy185=mod;let o=document.getElementById('sy185');if(!o){o=document.createElement('div');o.id='sy185';document.body.appendChild(o);}ciz();}
function ciz(){const o=document.getElementById('sy185');if(!o)return;const m=UI.sy185;if(m==='namli')o.style.backgroundImage=`url(kart/cep/${NL().L[0]==='BEN'?'namli_tac':'cukur'}.jpg)`;else o.style.backgroundImage='';if(m==='cep'&&UI.cp185&&UI.cp185.faz==='son'&&UI.cp185.zafer&&!UI.cp185.pv){UI.cp185.pv=1;SRP(5);}o.className='sy-'+m+(UI.cp185&&m==='cep'?' f-'+UI.cp185.faz+(UI.cp185.faz==='son'&&!UI.cp185.zafer?' kotu':''):'');o.innerHTML=`<div class="sy-ic">${m==='namli'?ekranNamli():ekranCep()}</div>`;}
function kapat(){UI.sy185=null;UI.cp185=null;const o=document.getElementById('sy185');if(o)o.remove();try{render();}catch(e){}}
window.__sy185={ac,NL,sira,yerel,gunNL,meydanOK,dovusBaslat,cepYeni,cepHamle,cepDurumYeni,FD,kapat};

function tikla(b){const a=b.dataset.sy;
 if(a==='kapat'||a==='vazgec')return kapat();
 if(a==='namli')return ac('namli');
 if(a==='cep'||a==='cepBas'){let e=100;try{e=enerji();}catch(x){}if(e<10&&a==='cep'){toast('Çok yorgunsun; önce dinlen.');return;}try{S.enerji=Math.max(0,e-10);}catch(x){}UI.cp185=cepYeni();const n=NL();n.cg=n.cg||{};const c=S.sehir;if(!n.cg[c]||n.cg[c].g!==gun())n.cg[c]={g:gun(),n:0};n.cg[c].n++;return ac('cep');}
 if(a==='kisi'){UI.cp185.sel=+b.dataset.i;return ciz();}
 if(a==='hedef'){const C=UI.cp185;C.h=C.hs[+b.dataset.i];C.faz='yaklas';C.adim=0;C.supe=0;C.not='';cepDurumYeni(C);return ciz();}
 if(a==='h'){const C=UI.cp185;cepHamle(C,b.dataset.k);
  if(C.faz==='dovus'){const h=C.h;UI.sy185=null;const o=document.getElementById('sy185');if(o)o.remove();
   duelloBaslat({tip:'sokak',ad:h.ad,hasar:h.k==='sarhos'?16:10,sure:3,ek:0,odul:0,sg:1});const d=S.duello;if(d){d.ad=h.ad;d.cep185=1;d.set179=h.k==='sarhos'?'yumruk2':'yumruk';}UI.cp185=null;heat(6);try{render();}catch(e){}return;}
  return ciz();}
 if(a==='meydan'){const id=b.dataset.id,r=NL().L.indexOf(id)+1;if(meydanOK(r)||!enerjiOK())return;kapat();dovusBaslat({id,ad:FD[id].ad,st:FD[id].st,r});try{render();}catch(e){}return;}
 if(a==='yerel'){const L=yerel(S.sehir);if(L.yenik||!enerjiOK())return;kapat();dovusBaslat({id:'yerel',ad:L.ad,st:L.st,r:0});try{render();}catch(e){}return;}}
if(typeof document!=='undefined'&&document.body&&document.addEventListener){document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-sy]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();try{tikla(b);}catch(e){if(window.console)console.error('sy185',e);}},true);
/* eski "cep kes" düğmesi yeni mekaniğe açılsın */
document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('button[data-k="cep"][data-t="y85"]');if(!b||b.disabled)return;ev.preventDefault();ev.stopPropagation();tikla({dataset:{sy:'cep'}});},true);}

/* düello sonucu */
bagla('duelloBitir',f=>function(z){const d=S.duello;const r=f.apply(this,arguments);
 try{if(d&&d.namli185){d.sonMetin=sonuc185(z,d);}
  else if(d&&d.cep185){d.sonMetin=z?`🥊 ${d.ad} yere serildi. Yol açıldı, karanlığa sıvıştın. Aranma arttı.`:`⛓ ${d.ad} seni yere serdi; muhafızlar geldi. 60 akçe ceza, can −15.`;if(!z){S.para=Math.max(0,S.para-60);heat(8);}}}catch(e){if(window.console)console.error('sy185 son',e);}
 return r;});
/* para, saygı ve can, sokak dövüşünün kendi sonucunda (ADIM 85) işlenir; burada yalnız sıra ve nam */
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.nl185)gunNL();}catch(e){}return r;});

/* ---------------- ARKA SOKAK GİRİŞİ ---------------- */
function bant(){const n=NL(),s=sira(),bh=burada(),L=yerel(S.sehir);
 const alt=bh.length?`📍 Burada: #${bh[0].r} ${esc2(FD[bh[0].id].ad)}`:!s?`🥊 Mahalle şampiyonu: ${esc2(L.ad)}`:n.haber[0]?esc2(n.haber[0].m):'';
 return `<div class="sy-bant"><button class="sy-kart nm" data-sy="namli"><span class="sy-kik">🏆</span><b>Namlılar</b><small>${s?'Sıran #'+s:'Listede yoksun'} · nam ${n.nam}</small></button>
 <button class="sy-kart gi" data-gi="hub"><span class="sy-kik">🕶</span><b>Gizli işler</b><small>Kese, kilit, zar, sahte evrak…</small></button></div>${alt?`<div class="sy-bantalt">${alt}</div>`:''}`;}
try{PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;if(UI.arkaSek&&UI.arkaSek!=='dovus')return h;try{let i=h.indexOf('<div class="tx">');if(i<0)i=h.indexOf('<div class="seg wrap">');if(i>=0)return h.slice(0,i)+bant()+h.slice(i);return h+bant();}catch(e){return h;}}});}catch(e){}

if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.id='sy185css';st.textContent=`
.sy-bant{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:8px 0 4px}
.sy-kart{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:1px;padding:10px 10px 9px 46px;border-radius:12px;border:1.5px solid #c99a3c;color:#f6e7c4;text-align:left;min-height:58px;background:linear-gradient(135deg,rgba(80,20,14,.92),rgba(30,14,8,.95));box-shadow:0 3px 10px rgba(0,0,0,.5)}
.sy-kart.cp{background:linear-gradient(135deg,rgba(28,46,38,.92),rgba(12,20,14,.95))}.sy-kart.gi{background:linear-gradient(135deg,rgba(30,34,70,.92),rgba(10,10,24,.95))}.sy-kart.ev{background:linear-gradient(135deg,rgba(30,34,70,.92),rgba(10,10,24,.95))}.sy-kart.kc{background:linear-gradient(135deg,rgba(80,58,18,.92),rgba(30,20,6,.95))}
.sy-kart b{font-size:15px}.sy-kart small{font-size:11px;opacity:.85}.sy-kik{position:absolute;left:10px;top:50%;transform:translateY(-50%);font-size:28px}
.sy-bantalt{font-size:13px;color:#e9cf96;margin:0 2px 6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
#sy185{position:fixed;inset:0;z-index:9600;display:flex;justify-content:center;background:#120b07 url(kart/arka/sokak.jpg) center/cover;color:#f3e6c6}
#sy185.sy-cep{background-image:url(kart/cep/carsi_dogu.jpg)}#sy185.sy-cep.f-kac{background-image:url(kart/cep/kacis.jpg)}#sy185.sy-cep.kotu{background-image:url(kart/mekan/yakala.jpg)}
#sy185::before{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,6,4,.55),rgba(10,6,4,.86) 45%,rgba(10,6,4,.95))}
.sy-ic{position:relative;width:100%;max-width:440px;height:100%;display:flex;flex-direction:column;gap:7px;padding:max(10px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));box-sizing:border-box;overflow:hidden}
.sy-ust{display:flex;align-items:center;justify-content:space-between;font-size:17px;color:#ffd98a;min-height:34px}.sy-ust.kirmizi{color:#ff8a70}
.sy-x{background:rgba(0,0,0,.4);border:1px solid #c99a3c;color:#f3e6c6;border-radius:50%;width:34px;height:34px;font-size:17px}
.sy-fig{width:72px;aspect-ratio:360/470;background-size:700% 100%;background-position:0 0;background-repeat:no-repeat;flex:none;filter:drop-shadow(0 4px 6px rgba(0,0,0,.6))}
.sy-fig.buyuk{width:96px}.sy-fig.mini{width:38px}.sy-fig.taç{display:flex;align-items:center;justify-content:center;font-size:54px;background:none}
.sy-sampiyon{display:flex;align-items:center;gap:12px;padding:6px 12px;border-radius:14px;border:1.5px solid #e0b354;background:radial-gradient(circle at 20% 50%,rgba(170,110,30,.35),rgba(20,10,5,.8))}
.sy-sampiyon div{display:flex;flex-direction:column}.sy-sampiyon b{font-size:22px;color:#ffe2a0}.sy-sampiyon small{font-size:13px;opacity:.85}
.sy-ben{display:flex;align-items:center;gap:8px;font-size:13px}.sy-nam{flex:1;height:8px;border-radius:5px;background:rgba(255,255,255,.12);overflow:hidden}.sy-nam i{display:block;height:100%;background:linear-gradient(90deg,#c99a3c,#ffd98a)}
.sy-yerel{display:flex;align-items:center;gap:10px;padding:4px 10px;border-radius:12px;border:1.5px dashed #c99a3c;background:rgba(60,25,10,.7);color:#f3e6c6;text-align:left}
.sy-yerel span{display:flex;flex-direction:column}.sy-yerel small{font-size:11px;opacity:.85}
.sy-liste{flex:1;min-height:0;display:flex;flex-direction:column;gap:3px;overflow:hidden}
.sy-sat{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:9px;background:rgba(0,0,0,.38);font-size:15px;min-height:34px}
.sy-sat>b{width:30px;color:#e0b354}.sy-sat span{flex:1;display:flex;flex-direction:column;line-height:1.15}.sy-sat small{font-size:11px;opacity:.7}
.sy-sat.ben{background:rgba(201,154,60,.28);border:1px solid #e0b354}.sy-sat.here{border:1px solid #6fbf73}
.sy-mo{background:#7a1c12;border:1.5px solid #ff9b6b;color:#fff;border-radius:9px;padding:4px 12px;font-size:17px}.sy-mo:disabled{opacity:.4}
.sy-not{font-style:normal;font-size:11px;opacity:.75}
.sy-alt{font-size:13px;color:#e9cf96;min-height:30px}
.sy-not2{font-size:13px;margin:0}.sy-not2.k{font-size:13px;opacity:.8}
.sy-hedefler{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px}
.sy-hedef{flex:1;min-height:0;display:flex;align-items:center;gap:12px;padding:6px 10px 6px 6px;text-align:left;border-radius:12px;border:1.5px solid #c99a3c;background:rgba(0,0,0,.45);color:#f3e6c6}
.sy-hedef .sy-por{width:auto;height:100%;max-height:150px;flex:none}.sy-hedef span{display:flex;flex-direction:column;gap:3px}.sy-hedef b{font-size:17px;color:#ffd98a}.sy-hedef small{font-size:13px;opacity:.9}.sy-hedef small.y{font-size:13px;opacity:.7;font-style:italic}
.sy-por{width:100%;aspect-ratio:120/140;border-radius:8px;overflow:hidden;background:#000}.sy-por img{width:100%;height:100%;object-fit:cover;display:block}
.sy-sahne{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px}
.sy-por.b{width:62%;max-width:250px;border:3px solid #6fbf73;transition:border-color .3s,filter .3s;box-shadow:0 6px 18px rgba(0,0,0,.6)}
.sy-por.b.doner{border-color:#e8b33c}.sy-por.b.bakar{border-color:#e0503c;animation:syBak 1.2s ease-in-out infinite}
@keyframes syBak{50%{transform:scale(1.03)}}
.sy-dikkat{font-size:17px;font-weight:700;padding:3px 14px;border-radius:20px;background:#2f6b33}.sy-dikkat.doner{background:#8a6514}.sy-dikkat.bakar{background:#8a2414}
.sy-mesafe{display:flex;gap:8px;align-items:center}.sy-mesafe i{width:22px;height:22px;border-radius:50%;border:2px solid #c99a3c;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:13px}.sy-mesafe i.on{background:#c99a3c}.sy-mesafe i.kese{border-style:dashed}
.sy-supe{display:flex;align-items:center;gap:8px;font-size:13px}.sy-supe i{flex:1;height:10px;border-radius:6px;background:rgba(255,255,255,.12);overflow:hidden}.sy-supe b{display:block;height:100%;background:linear-gradient(90deg,#e8b33c,#e0503c);transition:width .35s}
.sy-ipucu{font-size:15px;font-style:italic;color:#ffe9b8;padding:7px 10px;border-radius:10px;background:rgba(0,0,0,.45);border-left:3px solid #c99a3c}
.sy-olay{font-size:13px;opacity:.9;min-height:18px}.sy-olay.k{color:#ffb39e;font-size:15px}
.sy-btn2,.sy-btn3,.sy-sokaklar{display:grid;gap:8px;margin-top:auto}.sy-btn2{grid-template-columns:1fr 1fr}.sy-btn3,.sy-sokaklar{grid-template-columns:repeat(3,1fr)}
.sy-sokaklar{margin-top:0}
.sy-btn2 button,.sy-btn3 button,.sy-sokaklar button{min-height:58px;border-radius:12px;border:1.5px solid #c99a3c;background:linear-gradient(180deg,#4a2a18,#24140b);color:#f6e7c4;font-size:15px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px}
.sy-btn3 button{font-size:22px}.sy-btn3 b,.sy-sokaklar b{font-size:15px}.sy-btn3 small,.sy-sokaklar small{font-size:11px;opacity:.8;text-align:center}
.sy-sonuc{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:6px;padding:14px;border-radius:14px;background:rgba(0,0,0,.5);border:1.5px solid #c99a3c}
.sy-sonuc.kotu{border-color:#c0503c}.sy-buyukik{font-size:58px;animation:syPop .5s ease-out}.sy-sonuc p{font-size:15px;margin:0}.sy-sonuc small{opacity:.75}
@keyframes syPop{0%{transform:scale(.3);opacity:0}70%{transform:scale(1.15)}100%{transform:none;opacity:1}}
.cs-sahne{position:relative;flex:1;min-height:200px;max-height:52vh;border-radius:14px;overflow:hidden;border:1.5px solid #c99a3c;background:#000}
.cs-ic{position:absolute;inset:0;transition:transform .7s cubic-bezier(.3,.7,.3,1)}
.cs-bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cs-kisi{position:absolute;transform:translate(-50%,-100%);background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;transition:opacity .5s,filter .5s;animation:csGez 3.2s ease-in-out infinite alternate}
.cs-kisi:nth-child(odd){animation-duration:4.1s;animation-delay:-1.3s}
@keyframes csGez{to{margin-left:10px}}
.cs-kisi.sis{opacity:.35;filter:blur(1px) grayscale(.6)}.cs-kisi:disabled{opacity:1}.cs-kisi.sis:disabled{opacity:.35}
.cs-mad{width:52px;max-width:100%;height:auto;aspect-ratio:1;border-radius:50%;overflow:hidden;border:2.5px solid #e0b354;box-shadow:0 3px 8px rgba(0,0,0,.7);display:block}
.cs-mad img{width:100%;height:100%;object-fit:cover;display:block}
.cs-govde{display:block;width:30px;height:30px;margin-top:-6px;border-radius:12px 12px 4px 4px;background:linear-gradient(180deg,#5a3a20,#2a1a0c);box-shadow:0 3px 6px rgba(0,0,0,.6)}
.cs-kisi.sec .cs-mad{border-color:#fff;box-shadow:0 0 0 3px #e0b354,0 0 18px #ffd98a}
.cs-kisi.d-doner .cs-mad{border-color:#e8b33c}.cs-kisi.d-bakar .cs-mad{border-color:#e0503c;animation:syBak 1s infinite}
.cs-fig{display:block;width:100%;aspect-ratio:360/470;background-size:300% 100%;background-repeat:no-repeat;filter:drop-shadow(0 4px 6px rgba(0,0,0,.7))}
.cs-kisi.sec .cs-fig{filter:drop-shadow(0 0 8px #ffd98a)}
.cs-dikkat{position:absolute;top:8px;left:50%;transform:translateX(-50%);font-size:15px;font-weight:700;padding:4px 14px;border-radius:20px;background:#2f6b33;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.6)}
.cs-dikkat.d-doner{background:#8a6514}.cs-dikkat.d-bakar{background:#8a2414}
.cs-adim{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:6px}.cs-adim i{font-style:normal;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.6);border:1.5px solid #8a7a5a;display:flex;align-items:center;justify-content:center;font-size:15px;opacity:.5}.cs-adim i.on{opacity:1;border-color:#ffd98a;background:rgba(120,80,20,.8)}
.cs-supe{position:absolute;left:0;right:0;bottom:0;height:6px;background:rgba(0,0,0,.5)}.cs-supe b{display:block;height:100%;background:linear-gradient(90deg,#e8b33c,#e0503c);transition:width .35s}
.cs-kart{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:12px;border:1.5px solid #c99a3c;background:rgba(0,0,0,.55)}.cs-kart span{flex:1;display:flex;flex-direction:column;gap:2px}.cs-kart b{font-size:17px;color:#ffd98a}.cs-kart small{font-size:13px}.cs-kart small.y{opacity:.7;font-style:italic}
.cs-bu{border-radius:12px;border:1.5px solid #ff9b6b;background:#7a1c12;color:#fff;padding:10px 14px;font-size:15px;font-weight:700}
.cs-el{width:100%;max-height:40vh;object-fit:cover;border-radius:12px;animation:syPop .5s ease-out}
@media (max-height:700px){.sy-fig.buyuk{width:72px}.sy-sat{min-height:30px;padding:3px 8px;font-size:13px}.sy-por.b{width:38%}.sy-btn2 button,.sy-btn3 button,.sy-sokaklar button{min-height:50px}}`;document.head.appendChild(st);}
})();

