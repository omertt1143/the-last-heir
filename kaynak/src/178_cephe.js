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
.cpad{display:flex;justify-content:space-between;align-items:baseline;gap:6px}.cpad b{font-size:14px;color:#f2c75c;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.cpad small{font-size:11.5px;color:#c9b48a;white-space:nowrap}
.cpsira{display:flex;align-items:center;gap:3px;flex-wrap:nowrap}.cpsira::before{content:'Sıra';font-size:11px;color:#c9b48a;margin-right:3px}.cpsira span{display:inline-flex;align-items:center;gap:1px;padding:2px 5px;border-radius:9px;background:rgba(0,0,0,.4);border:1px solid #5a4a30;font-size:13px}
.cpsira span b{font-size:11px;color:#f3e6c6}.cpsira span.s1{border-color:#ff7a5a;background:rgba(150,30,10,.55);animation:cpnab .6s ease-in-out infinite alternate}.cpsira i{font-style:normal;color:#8a7a5a;font-size:11px}
.cpniyet{font-size:12.5px;line-height:1.3;padding:5px 9px;border-radius:9px;background:rgba(242,199,92,.1);border-left:3px solid #f2c75c;color:#f3e6c6;min-height:34px}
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
.cppop.olu text{fill:#ff8a6a}.cppop.blok text{fill:#b8d0e8;font-size:15px}.cppop.yedi text{fill:#ff5a4a;font-size:24px}.cppop.denge text,.cppop.kir text,.cppop.kom text{fill:#f2c75c;font-size:15px}.cppop.alan text{fill:#e8d6aa}
@keyframes cppop{0%{opacity:0;transform:translateY(8px)}25%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-14px)}}
.cpkiv circle{animation:cpkiv .5s ease-out forwards}@keyframes cpkiv{to{transform:translate(var(--dx),var(--dy));opacity:0}}
.cpsars{animation:d177sars .35s linear}
.cpE.cplunge .cpG{animation:cpLunge .5s cubic-bezier(.2,.9,.3,1)}@keyframes cpLunge{30%{transform:translateY(8px) scale(1.16)}100%{transform:none}}
.cpiz{fill:none;stroke:#fff3d0;stroke-width:4;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;filter:drop-shadow(0 0 4px #ffd27a);animation:cpIz .42s ease-out forwards}
@keyframes cpIz{45%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0;stroke-width:1}}
.cplog{min-height:30px;font-size:12px;line-height:1.3;color:#e8d6aa}.cplog p{margin:0}
.cpbars{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;font-size:12px}.cpbars>div{display:flex;align-items:center;gap:3px}.cpbars .bar{flex:1;height:8px}.cpbars b{font-size:11.5px;min-width:22px;text-align:right}
.cphedef{font-size:12.5px;color:#c9b48a}.cphedef b{color:#f2c75c}
.cpbtn{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.cpb{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:58px;border-radius:11px;border:1.5px solid #6a4a2a;color:#f3e6c6;font-family:inherit;font-size:13.5px;font-weight:700;padding:4px 2px;background:linear-gradient(#3a2818,#1e140c)}
.cpb b{font-size:19px}.cpb small{font-size:10px;font-weight:400;color:#d8c8a4}.cpb em{position:absolute;top:3px;right:5px;font-style:normal;font-size:10px;color:#8fc0e8}
.cpb.hizli,.cpb.delici,.cpb.savur{background:linear-gradient(#7a2a1e,#4a160e);border-color:#b04a32}.cpb.savun{background:linear-gradient(#3a4a5e,#22303e);border-color:#5a7a9a}.cpb.toparlan{background:linear-gradient(#2e4a2e,#18281a);border-color:#4a7a4a}.cpb.don{border-style:dashed}
.cpb[disabled]{opacity:.45}.cpb:active{transform:scale(.95)}
.cpson{text-align:center;padding:10px 6px}.cpson h2{font-size:30px;color:#e08060;margin:6px 0}.cpson.z h2{color:#f2c75c}.cpson p{font-size:14px;color:#e8d6aa}
.cpchg{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:10px 0}.cpchg span{padding:5px 10px;border-radius:10px;background:rgba(0,0,0,.4);border:1px solid #6a5a3a;font-size:13px}.cpchg .i{color:#9fe09f}.cpchg .k{color:#ff8a6a}
.meydanbtn{width:100%;margin-top:4px!important;padding:7px 10px!important;min-height:0!important;display:block!important;text-align:center;font-size:15px!important}.meydanbtn small{display:inline!important;font-size:11.5px}
.ss176:has(.meydanbtn) .svnot{display:none}.ss176:has(.meydanbtn) .svsahne{height:clamp(130px,20vh,160px)!important}
@media (max-height:700px){.cpsvg{height:clamp(160px,30vh,210px)}.cpb{min-height:48px}.cpb small{display:none}.cpniyet{min-height:0}}`;document.head.appendChild(st);}
window.__cp178={kur,hamle,bitir,cepheHTML,TIP,ceteBaskin};
})();
