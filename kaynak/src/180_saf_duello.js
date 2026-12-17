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
