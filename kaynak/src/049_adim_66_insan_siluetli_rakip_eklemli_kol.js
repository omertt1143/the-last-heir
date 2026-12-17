/* ===== Adım 66: insan siluetli rakip (eklemli kollar, gölge, nefes, kol savurma) ===== */
(function(){
 const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;const m=f<0?0:255,t=Math.abs(f);r=Math.round(r+(m-r)*t);g=Math.round(g+(m-g)*t);b=Math.round(b+(m-b)*t);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1);};
 const POZ={ // [Lüst,Lalt,Rüst,Ralt, kılıç tarafı, kalkan tarafı]
  sol:[140,20,-14,-22,'L',null], sag:[14,22,-140,-20,'R',null], ust:[150,54,-150,-54,'R',null],
  gsol:[8,160,-50,-100,'R','L'], gsag:[50,100,-8,-160,'L','R'], acik:[12,18,-20,-26,'R',null]};
 rakipSVG=function(d){
  const h=d.faz==='sonuc'&&d.anim?d.anim.h:d.hamle;const r=tohum('rakip'+d.ad);
  const ten=['#e0b48c','#c99a72','#b07f58','#d8a983'][(r>>>0)%4],elb=['#a83a2e','#3a6a9a','#5a7a32','#7a4a8a','#9a6a2a'][(r>>>3)%5],sakal=['#2a1a10','#4a3020','#1a1a1a'][(r>>>5)%3];
  const kul=d.kul||(d.tip==='arena'?(S.sehir?SEHIR_KULTUR(S.sehir):'osm'):'osm');
  const P=POZ[h]||POZ.acik,ok=P[0],tk=ph=>ph;
  const koyu=shade(elb,-.35),acik=shade(elb,.25),tenK=shade(ten,-.25),pan=['#5a4636','#46505a','#4e3a2c'][(r>>>7)%3];
  const E='#1a1008',alt='#d9ad4a';
  const kilic=`<path d="M-3.6 50L-3 100Q0 110 7 113Q4 100 3.6 50Z" fill="#e4eaef" stroke="#4c545c" stroke-width="1.4"/><path d="M0 52V104" stroke="#fff" stroke-width="1.3" opacity=".8"/><rect x="-9" y="46" width="18" height="4.5" rx="2" fill="${alt}" stroke="#6a4a10" stroke-width="1"/><rect x="-2.6" y="37" width="5.2" height="11" rx="2" fill="#5a3a1e" stroke="${E}" stroke-width="1"/><circle cx="0" cy="36" r="3.2" fill="${alt}" stroke="#6a4a10"/>`;
  const kalkan=`<g transform="translate(0 20)"><circle r="43" fill="#6a4a28" stroke="${E}" stroke-width="2.5"/><circle r="40" fill="#8a6434" stroke="${alt}" stroke-width="5"/><circle r="26" fill="none" stroke="#4a3018" stroke-width="3"/><circle r="26" fill="none" stroke="${alt}" stroke-width=".8" stroke-dasharray="3 4"/><circle r="11" fill="${alt}" stroke="#6a4a10" stroke-width="1.5"/><circle r="4" fill="#f6d98a"/><path d="M-30-28Q-6-40 20-34" stroke="#fff" stroke-opacity=".25" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  const kol=(x,a,b,silah,kal)=>`<g transform="translate(${x} 142)"><g class="ua" style="--a:${a}deg"><line x1="0" y1="0" x2="0" y2="44" stroke="${E}" stroke-width="22" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="44" stroke="${elb}" stroke-width="19" stroke-linecap="round"/><line x1="-5" y1="2" x2="-5" y2="40" stroke="${acik}" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/><g transform="translate(0 44)"><g class="fa" style="--b:${b}deg"><line x1="0" y1="0" x2="0" y2="30" stroke="${E}" stroke-width="18" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="30" stroke="${shade(elb,-.1)}" stroke-width="15" stroke-linecap="round"/><rect x="-8.5" y="27" width="17" height="5" rx="2" fill="${alt}" stroke="#6a4a10" stroke-width=".8"/>${silah?kilic:''}<circle cx="0" cy="38" r="8.5" fill="${ten}" stroke="${E}" stroke-width="1.6"/><path d="M-4 35Q0 33 4 35" stroke="${tenK}" stroke-width="1.5" fill="none"/>${kal?kalkan:''}</g></g></g></g>`;
  const basl=(kul==='osm'||kul==='saf')?`<path d="M121 80Q122 44 150 40Q178 44 179 80Q180 90 150 88Q120 90 121 80Z" fill="#efe7d3" stroke="#8a7c5c" stroke-width="2"/><path d="M123 78Q150 62 177 78M125 70Q150 54 175 70M129 60Q150 48 171 60" stroke="#b8aa88" stroke-width="2.4" fill="none"/><path d="M123 84Q150 94 177 84" stroke="#9a8c6c" stroke-width="3" fill="none"/><circle cx="150" cy="46" r="5" fill="${elb}" stroke="${E}"/>`
   :(kul==='mos'||kul==='kir')?`<path d="M121 82Q122 46 150 42Q178 46 179 82Z" fill="#6a4426" stroke="${E}" stroke-width="2"/><rect x="118" y="74" width="64" height="15" rx="7" fill="#3a2614" stroke="${E}" stroke-width="2"/><path d="M122 80h56" stroke="#5a4028" stroke-width="2" stroke-dasharray="3 3"/>`
   :`<path d="M120 88Q120 46 150 42Q180 46 180 88L172 90Q150 80 128 90Z" fill="#a8b0b8" stroke="#4c545c" stroke-width="2.2"/><path d="M150 42V88" stroke="#4c545c" stroke-width="3"/><path d="M128 66Q150 54 172 66" stroke="#fff" stroke-opacity=".5" stroke-width="3" fill="none"/><rect x="146" y="86" width="8" height="18" rx="2" fill="#8a929a" stroke="#4c545c"/>`;
  const kiz=h==='acik'?0:1;
  const yuz=`<g class="rhead" transform="rotate(${h==='acik'?8:0} 150 104)"><rect x="141" y="118" width="18" height="18" fill="${tenK}"/><ellipse cx="124.5" cy="102" rx="4" ry="6.5" fill="${ten}" stroke="${E}" stroke-width="1.5"/><ellipse cx="175.5" cy="102" rx="4" ry="6.5" fill="${ten}" stroke="${E}" stroke-width="1.5"/><path d="M126 94Q126 70 150 70Q174 70 174 94Q174 128 150 134Q126 128 126 94Z" fill="${ten}" stroke="${E}" stroke-width="2"/><path d="M126 104Q128 126 150 134" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="7"/>
   <path d="M132 ${kiz?90:92}L146 ${kiz?95:92}M168 ${kiz?90:92}L154 ${kiz?95:92}" stroke="${E}" stroke-width="3.4" stroke-linecap="round"/><ellipse cx="139" cy="100" rx="5.2" ry="3.6" fill="#fff" stroke="${E}" stroke-width="1"/><ellipse cx="161" cy="100" rx="5.2" ry="3.6" fill="#fff" stroke="${E}" stroke-width="1"/><circle cx="140" cy="100.5" r="2.6" fill="#2a1608"/><circle cx="160" cy="100.5" r="2.6" fill="#2a1608"/><circle cx="141" cy="99.5" r=".9" fill="#fff"/><circle cx="161" cy="99.5" r=".9" fill="#fff"/>
   <path d="M150 100Q146 112 150 114Q154 113 152 111" stroke="${tenK}" stroke-width="2" fill="none" stroke-linecap="round"/>
   <path d="M134 118Q150 109 166 118Q164 134 150 138Q136 134 134 118Z" fill="${sakal}"/><path d="M140 117Q150 112 160 117Q150 121 140 117Z" fill="${sakal}" stroke="${E}" stroke-width=".6"/>${h==='acik'?'<path d="M144 124Q150 130 156 124" stroke="#5a1a10" stroke-width="3" fill="none" stroke-linecap="round"/>':'<path d="M145 124Q150 126 155 124" stroke="#e8c0a0" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>'}${basl}</g>`;
  const govde=`<path d="M112 138Q150 124 188 138L180 214L120 214Z" fill="${elb}" stroke="${E}" stroke-width="2.2"/><path d="M112 138Q150 124 188 138L180 214L120 214Z" fill="url(#rgS)"/><path d="M150 132L150 214" stroke="#000" stroke-opacity=".28" stroke-width="2.5"/><path d="M134 130L150 152L166 130" fill="#efe7d3" stroke="${E}" stroke-width="1.6"/><path d="M118 140Q124 176 124 210M182 140Q176 176 176 210" stroke="${acik}" stroke-opacity=".35" stroke-width="3" fill="none"/>`;
  const etek=`<path d="M120 206L180 206L194 268L106 268Z" fill="${koyu}" stroke="${E}" stroke-width="2.2"/><path d="M120 206L180 206L194 268L106 268Z" fill="url(#rgS)"/><path d="M150 206V268M132 210L126 266M168 210L174 266" stroke="#000" stroke-opacity=".28" stroke-width="2"/><path d="M107 262L193 262" stroke="${alt}" stroke-width="3.5" opacity=".85"/>`;
  const kusak=`<path d="M119 204Q150 214 181 204L182 220Q150 230 118 220Z" fill="${alt}" stroke="#6a4a10" stroke-width="2"/><path d="M119 204Q150 214 181 204" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none"/><path d="M146 216L140 244L148 240L152 246L156 218Z" fill="${shade(alt,-.25)}" stroke="#6a4a10" stroke-width="1.2"/>`;
  const bacak=`<g class="rleg"><path d="M126 262L118 322L140 322L150 266Z" fill="${pan}" stroke="${E}" stroke-width="2"/><path d="M174 262L182 322L160 322L150 266Z" fill="${pan}" stroke="${E}" stroke-width="2"/><path d="M126 262L118 322L140 322L150 266Z M174 262L182 322L160 322L150 266Z" fill="url(#rgS)"/><path d="M114 312Q112 330 124 332L146 332Q144 318 142 312Z" fill="#2a1a10" stroke="${E}" stroke-width="2"/><path d="M186 312Q188 330 176 332L154 332Q156 318 158 312Z" fill="#2a1a10" stroke="${E}" stroke-width="2"/><path d="M118 320h24M158 320h24" stroke="${alt}" stroke-width="2" opacity=".7"/></g>`;
  const [aL,bL,aR,bR,sw,kl]=P,sL=sw==='L',sR=sw==='R';
  const ok2=HAMLE2[h]&&HAMLE2[h].k==='sal'?(h==='sol'?`<path class="dok" d="M60 160 L10 160 M10 160 L30 142 M10 160 L30 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:h==='sag'?`<path class="dok" d="M240 160 L290 160 M290 160 L270 142 M290 160 L270 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:`<path class="dok" d="M150 -30 L150 10 M150 10 L132 -8 M150 10 L168 -8" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`):'';
  return `<svg viewBox="0 -44 300 384" preserveAspectRatio="xMidYMid meet"><defs><linearGradient id="rgS" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".38"/></linearGradient></defs><ellipse cx="150" cy="332" rx="86" ry="11" fill="#000" opacity=".4"/><g class="rbody">${bacak}${etek}${govde}${kusak}${kol(114,aL,bL,sL,kl==='L')}${yuz}${kol(186,aR,bR,sR,kl==='R')}</g>${ok2}</svg>`;};
})();

let ZEMIN_C={k:null,s:''};
const DENIZ_ORAN={};function denizOran(A,B){const key=A.x.toFixed(1)+','+A.y.toFixed(1)+'|'+B.x.toFixed(1)+','+B.y.toFixed(1);if(DENIZ_ORAN[key]!=null)return DENIZ_ORAN[key];return DENIZ_ORAN[key]=denizOran0(A,B);}
function denizOran0(A,B){let n=0;for(let i=1;i<24;i++){const t=i/24;if(denizde(A.x+(B.x-A.x)*t,A.y+(B.y-A.y)*t))n++;}return n/23;}
function yolBilgi(hedef){const yer=YER[hedef]&&!CITIES[hedef]?YER[hedef]:null,B=yer||CITIES[hedef],A=CITIES[S.sehir];let g=gunNokta(A,B);const deniz=denizOran(A,B)>=0.25;if(deniz)g=Math.max(1,Math.round(g*0.75));
 const navlun=deniz?Math.ceil((3+partiSayi()*0.35)*g):0,to=yer?yer.c:hedef,sinir=!yer&&sahipOf(to)!==sahipOf(S.sehir)&&sahipOf(to)!=='oyuncu';
 return {g,deniz,navlun,sinir,gider:Math.ceil(g*gunlukGider())+navlun+(sinir?SINIR_HARC:0)};}
/* ---------- 3. sahiplik, fetih, yönetim, devlet ---------- */
const ORIJ_LORD={};Object.keys(CITY_EK).forEach(c=>ORIJ_LORD[c]={lord:CITY_EK[c].lord,unvan:CITY_EK[c].unvan});
const sahipOf=c=>(S&&S.sahip&&S.sahip[c])||CITY_EK[c].kul;
const sahipRenk=c=>sahipOf(c)==='oyuncu'?'#f2c75c':KUL_RENK[sahipOf(c)];
const sahipAd=c=>sahipOf(c)==='oyuncu'?(S.devlet?S.devlet.ad:'Senin topraklar'):KUL_AD[sahipOf(c)];
const mulkler=()=>Object.keys(S.mulk||{}).filter(c=>sahipOf(c)==='oyuncu');
function unvanOyuncu(){const n=mulkler().length;return n>=22?'Cihan Hükümdarı':n>=12?'Sultan':n>=6?'Melik':n>=3?'Emir':n>=1?'Bey':'';}
function lordUygula(){if(!S)return;Object.keys(CITY_EK).forEach(c=>{const O=ORIJ_LORD[c];if(sahipOf(c)==='oyuncu'){const M=(S.mulk||{})[c];CITY_EK[c].lord=M&&M.vali?M.vali.ad:S.ad;CITY_EK[c].unvan=M&&M.vali?'Valin':(unvanOyuncu()||'Bey');}
 else{CITY_EK[c].lord=(S.lordAd&&S.lordAd[c])||O.lord;CITY_EK[c].unvan=(S.unvanAd&&S.unvanAd[c])||O.unvan;}});}
function sehirGarnizon(c){const b=CITY_EK[c].b;return Math.round(0.6*Z().dusman*(90+b*90+(b>=3?80:0))*(1+Math.min(1,yilNow()-(S.yil0||1550))/40))+((S.garAI&&S.garAI[c])||0);}
function kusatmaSartHTML(c){if(sahipOf(c)==='oyuncu'||!acik('fetih'))return '';const n=nam(),ord=orduSay(),efendi=S.hizmet&&sahipOf(S.hizmet.lord)===sahipOf(c);
 const engel=n<2?`Nam ${NAM[2].ad} gerek.`:ord<50?'En az 50 askerin olmalı.':efendi?'Hizmetindeki lordun ülkesine savaş açamazsın; önce hizmetten ayrıl.':'';
 return `<button class="chip savasac" data-a="sehirKusat" ${engel||S.aktif?'disabled':''}>🏰 ${ekle(CITIES[c].ad,'yi')} kuşat<small>${engel||`≈${sehirGarnizon(c)} savunan. Kazanırsan şehir senin olur; ${KUL_AD[sahipOf(c)]} seninle düşman olur.`}</small></button>`;}
function sehirKusatBas(){const c=S.sehir,G=sehirGarnizon(c);if(sahipOf(c)==='oyuncu'||nam()<2||orduSay()<50)return null;
 S.kusatma={id:'sehir_'+c,sehir:c,ad:CITIES[c].ad,garnizon:G,ilk:G,sur:100,moral:85,gun:0,kayit:[],sizdi:false,rusvet:false};S.panel=null;S.mod='dunya';
 Object.keys(CITIES).filter(k=>sahipOf(k)===sahipOf(c)).forEach(k=>S.lordIliski[k]=clamp((S.lordIliski[k]||0)-20,0,100));
 akisEkle(`🏰 ${S.ad} ${ekle(CITIES[c].ad,'yi')} kuşattı! ${KUL_AD[sahipOf(c)]} öfkeli.`,'oyuncu');
 return `${CITIES[c].ad} surlarının önüne çadırlarını kurdun. ${G} savunan surlarda; ${CITY_EK[c].unvan} ${CITY_EK[c].lord} teslim olmayı reddetti.`;}
function fethet(c){const eski=sahipOf(c);S.sahip=S.sahip||{};S.mulk=S.mulk||{};const n=Math.min(200,Math.round(orduSay()*0.25));askerKayip(n);
 S.sahip[c]='oyuncu';S.mulk[c]={garnizon:n+30,vergi:'orta',huzur:40,vali:null,alinan:S.gun,eski,eskiLord:CITY_EK[c].lord};S.lordIliski[c]=100;
 if(S.hizmet&&S.hizmet.lord===c)S.hizmet=null;itibarEkle(Math.round(150*CITY_EK[c].b/namBolen())+50);lordUygula();
 const m=`👑 ${S.ad}, ${ekle(CITIES[c].ad,'yi')} ${KUL_AD[eski]} elinden aldı!`;akisEkle(m,'oyuncu');gunlukYaz(m);toast(m);hikayeKontrol();
 const yag=Math.round(CITY_EK[c].b*500*(0.8+Math.random()*0.5));S.para+=yag;return `Şehir artık senin! Hazineden ve ileri gelenlerden ${fmt(yag)} akçe ele geçirdin. ${n} askerini garnizon olarak bıraktın; 30 şehirli de nöbete yazıldı. Saraya gidip vergiyi, garnizonu ve valiyi ayarla.`;}
const VERGI={dusuk:{ad:'Düşük',c:0.6,h:3},orta:{ad:'Orta',c:1,h:0},yuksek:{ad:'Yüksek',c:1.5,h:-4}};
function mulkGelir(c){const M=S.mulk[c];return Math.round(CITY_EK[c].b*460*VERGI[M.vergi].c*(0.4+M.huzur/100*0.8)/(1+0.03*Math.max(0,Object.keys(S.mulk||{}).length-1)));}
function mulkSavunma(c){const M=S.mulk[c];return Math.round(M.garnizon*1.6*(1+M.huzur/250)+(M.vali?40+(M.vali.lvl||1)*8:0)+(S.sehir===c&&!S.aktif?orduGucHam():0));}
function mulkTehdit(c){return Math.round(Z().dusman*(120+CITY_EK[c].b*90+Math.max(0,yilNow()-(S.yil0||1550))*6)*(1+Math.min(3,0.05*Math.max(0,Object.keys(S.mulk||{}).length-2))));}
function mulkGun(){const L=mulkler();if(!L.length)return;const hafta=S.gun%7===0;let top=0;
 L.forEach(c=>{const M=S.mulk[c];
  if(hafta){const g=mulkGelir(c),gid=Math.round(M.garnizon*0.8)+150*CITY_EK[c].b;top+=g-gid;let dh=VERGI[M.vergi].h+(M.vali?3:0)+(M.huzur<60?1:-1);M.huzur=clamp(M.huzur+dh,0,100);
   if(M.huzur<15){mulkKaybet(c,'isyan');return;}}
  if(false){const t=mulkTehdit(c)+Math.floor(Math.random()*120),s=mulkSavunma(c);
   if(s>=t){M.garnizon=Math.max(10,Math.round(M.garnizon*0.9));const m=`🛡 ${KUL_AD[M.eski]} ordusu ${ekle(CITIES[c].ad,'yi')} geri almaya geldi; garnizonun surlarda püskürttü (savunma ${s} / saldırı ${t}).`;akisEkle(m,'oyuncu');gunlukYaz(m);toast('Şehrin saldırıya uğradı, savundun!');}
   else mulkKaybet(c,'saldiri',s,t);}});
 if(hafta&&L.length){S.para=Math.max(0,S.para+top);S.raporlar.unshift({gun:S.gun,m:`👑 Haftalık şehir geliri: ${isaret(top)} akçe (${L.map(c=>CITIES[c].ad).join(', ')}).`});S.raporlar=S.raporlar.slice(0,14);}}
function mulkKaybet(c,neden,s,t){const M=S.mulk[c];S.sahip[c]=M.eski;if(M.vali&&S.yoldas.length<3)S.yoldas.push(M.vali);delete S.mulk[c];S.lordAd=S.lordAd||{};S.lordAd[c]=erkekAd(M.eski==='osm'?'osm':M.eski)+' '+({osm:'Bey',saf:'Han',kir:'Mirza',mos:'Knez',leh:'Pan',alm:'von '+CITIES[c].ad,fra:'de '+CITIES[c].ad,ita:'di '+CITIES[c].ad,ven:'Contarini'}[M.eski]||'');lordUygula();
 const m=neden==='isyan'?`🔥 ${CITIES[c].ad} halkı ağır vergiye ve huzursuzluğa dayanamayıp ayaklandı; şehir ${KUL_AD[M.eski]} saflarına geçti!`:`⚔ ${KUL_AD[M.eski]} ordusu ${ekle(CITIES[c].ad,'yi')} geri aldı! (savunma ${s} / saldırı ${t})`;
 akisEkle(m,'oyuncu');gunlukYaz(m);toast(m.slice(0,70));}
function yonetimHTML(c){const M=S.mulk[c],mesgul=!!S.aktif,dis=mesgul?'disabled':'';const g=mulkGelir(c),gid=Math.round(M.garnizon*0.8)+150*CITY_EK[c].b,sv=mulkSavunma(c),th=mulkTehdit(c);
 const valiler=S.yoldas.filter(y=>!y.kervan);
 return `<div class="tx"><p>${M.vali?`Valin <b>${esc(M.vali.ad)}</b> seni sarayın kapısında karşıladı.`:'Sarayın senin. Kâtipler defterleri önüne koydu.'} ${CITIES[c].ad}, ${S.devlet?esc(S.devlet.ad)+'nin':'senin'} şehri.</p></div>
 <div class="sec"><h4>👑 Şehrin yönetimi</h4>
 ${statSatir('Huzur',M.huzur,100,M.huzur<30?'#b3261e':'#6fd18a')}${statSatir('Savunma',sv,Math.max(sv,th+120),'#4a8ad0')}
 <p class="note">Haftalık vergi ≈ <b>${g}</b> akçe · garnizon gideri ${gid} akçe · net ${isaret(g-gid)}. Eski sahibi ${KUL_AD[M.eski]} geri almak için zaman zaman ≈${th}–${th+120} güçle saldırır; savunman bunu geçerse şehir düşmez. Huzur 15'in altına düşerse halk ayaklanır.</p>
 <h5 class="tgrup">Vergi</h5><div class="seg">${Object.keys(VERGI).map(k=>`<button class="${M.vergi===k?'on':''}" data-a="vergi" data-k="${k}">${VERGI[k].ad}<small> ${VERGI[k].h>0?'huzur +':VERGI[k].h<0?'huzur −':''}</small></button>`).join('')}</div>
 <h5 class="tgrup">Garnizon: ${M.garnizon} asker</h5><div class="chips"><button class="chip" data-a="garnizon" data-n="10" ${orduSay()>=10&&!mesgul?'':'disabled'}>🛡 Ordundan 10 asker bırak<small>Savunma artar; garnizon askeri haftada 0,7 akçe tutar.</small></button><button class="chip" data-a="garnizon" data-n="-10" ${M.garnizon>20&&orduSay()+10<=cap()&&!mesgul?'':'disabled'}>⚔ Garnizondan 10 asker al<small>Ordun büyür, şehir zayıflar.</small></button></div>
 <h5 class="tgrup">Vali</h5>${M.vali?`<p class="note">Valin ${esc(M.vali.ad)} (seviye ${M.vali.lvl||1}): huzur her hafta +3, savunma +${40+(M.vali.lvl||1)*8}.</p><button class="mini" data-a="valiCagir" ${S.yoldas.length<3&&!mesgul?'':'disabled'}>Valiyi yanına çağır</button>`:valiler.length?`<p class="note">Bir yoldaşını vali yaparsan şehirde kalır: huzur ve savunma artar.</p><div class="chips">${valiler.map(y=>`<button class="chip" data-a="valiAta" data-ad="${esc(y.ad)}" ${dis}>🏛 ${esc(y.ad)} vali olsun<small>${SKAD(y.uzm)} · seviye ${y.lvl||1}</small></button>`).join('')}</div>`:'<p class="note">Vali atamak için yanında bir yoldaş olmalı (handa bulunur; büyüyen çocukların da yoldaş olabilir).</p>'}
 </div>${toplaHTML([tk('acemi',SEHIR_KULTUR(c)),tk('akinci',SEHIR_KULTUR(c))],'🛡 Şehrinden asker topla','Kendi şehrinde asker en ucuz fiyata yazılır.')}`;}
const DEVLET_AD=[s=>`${s.ad}oğulları Beyliği`,s=>`Devlet-i ${s.ad}`,s=>`${CITIES[s.dogum]?CITIES[s.dogum].ad:'Doğu'} Sultanlığı`];
function devletHTML(){const L=mulkler(),mesgul=!!S.aktif;if(!L.length)return '';
 return `<h4>👑 ${S.devlet?esc(S.devlet.ad):'Topraklarım'} · ${unvanOyuncu()}</h4><p class="note">${L.length} şehir: ${L.map(c=>`${CITIES[c].ad} (huzur ${S.mulk[c].huzur}, garnizon ${S.mulk[c].garnizon})`).join(' · ')}</p><p class="note">Unvanlar: 1 şehir Bey · 3 Emir · 6 Melik · 12 Sultan · 22 Cihan Hükümdarı (rüyanın gerçekleştiği gün).</p>
 ${!S.devlet&&L.length>=3?`<div class="chips">${DEVLET_AD.map((f,i)=>`<button class="chip" data-a="devletKur" data-i="${i}" ${mesgul?'disabled':''}>🏳 “${f(S)}” adıyla devlet kur</button>`).join('')}</div>`:!S.devlet?'<p class="note">Üç şehrin olunca kendi devletini ilan edebilirsin.</p>':''}`;}

/* ---------- 4. yaşayan dünya: lordlar ölür, şehirler el değiştirir ---------- */
function dunyaGun(){if(!S)return;ceteGun();S.lordAd=S.lordAd||{};S.unvanAd=S.unvanAd||{};S.sahip=S.sahip||{};
 if(Math.random()<44*0.035/365){const c=rnd(Object.keys(CITIES).filter(k=>sahipOf(k)!=='oyuncu'));if(!c)return;const k=sahipOf(c),eski=CITY_EK[c].lord,yeni=(erkekAd(k)+' '+(eski.split(' ').slice(1).join(' ')||'')).trim();
  S.lordAd[c]=yeni;lordUygula();akisEkle(`✝ ${CITY_EK[c].unvan} ${eski} öldü; yerine ${yeni} geçti. ${CITIES[c].ad} yas tutuyor.`);S.lordIliski[c]=Math.round((S.lordIliski[c]||0)/2);}
 if(false){const [k1,k2]=Math.random()<0.5?rnd(DUSMANLAR):rnd(DUSMANLAR).slice().reverse();const S1=Object.keys(CITIES).filter(c=>sahipOf(c)===k1&&CITY_EK[c].kul===k1),S2=Object.keys(CITIES).filter(c=>sahipOf(c)===k2&&CITY_EK[c].b<3);if(!S1.length||!S2.length)return;
  let en=null;S2.forEach(t=>S1.forEach(a=>{const d=hamGun(a,t);if(d<=7&&(!en||d<en.d))en={a,t,d};}));if(!en)return;
  const kaybeden=Object.keys(CITIES).filter(c=>CITY_EK[c].kul===k2&&sahipOf(c)!==k2).length;if(kaybeden>=2)return;
  S.sahip[en.t]=k1;S.lordAd[en.t]=erkekAd(k1)+' '+({osm:'Paşa',saf:'Han',kir:'Mirza',mos:'Knez',leh:'Pan',alm:'von '+CITIES[en.t].ad,fra:'de '+CITIES[en.t].ad,ita:'di '+CITIES[en.t].ad,ven:'Morosini'}[k1]||'');S.unvanAd[en.t]={osm:'Sancakbeyi',saf:'Beylerbeyi',kir:'Bey',mos:'Voyvoda',leh:'Starosta',alm:'Hauptmann',fra:'Vali',ita:'Vali',ven:'Provveditore'}[k1]||'Vali';S.garAI=S.garAI||{};S.garAI[en.t]=-40;lordUygula();
  const m=`🏴 ${KUL_AD[k1]} ordusu ${ekle(CITIES[en.a].ad,'den')} yürüdü ve ${ekle(CITIES[en.t].ad,'yi')} ${KUL_AD[k2]} elinden aldı! Harita değişti.`;akisEkle(m);if(S.ekran==='oyun')toast('🏴 '+CITIES[en.t].ad+' el değiştirdi');
  if(S.hizmet&&S.hizmet.lord===en.t){gunlukYaz('Hizmetindeki lordun şehri düştü; hizmetin sona erdi.');S.hizmet=null;}}}
TARIH.push(
 {y:1575.6,m:"Lehistan tahtına Erdel beyi Stefan Batory seçildi; Osmanlı'nın desteğiyle taç giydi.",sok:{c:'krakow',g:'at',gun:30}},
 {y:1578.6,m:"Osmanlı-Safevi savaşı yeniden başladı; Lala Mustafa Paşa Çıldır'da Safevi ordusunu yendi.",sok:{c:'tebriz',g:'kilic',gun:50},sok2:{c:'erzurum',g:'bugday',gun:40}},
 {y:1579.8,m:"Sadrazam Sokollu Mehmed Paşa divanda bir derviş kılığındaki suikastçı tarafından öldürüldü."},
 {y:1582.4,m:"İstanbul'da Şehzade Mehmed'in sünnet düğünü elli iki gün sürdü; çarşılar şenlikle doldu.",sok:{c:'istanbul',g:'sarap',gun:30}},
 {y:1583.4,m:"Özdemiroğlu Osman Paşa Meşaleler Savaşı'nda Safevileri yendi; Şirvan Osmanlı'ya geçti."},
 {y:1584.2,m:"Korkunç İvan öldü; Moskova tahtına zayıf oğlu Fyodor geçti.",sok:{c:'moskova',g:'kurk',gun:30}},
 {y:1585.6,m:"Osman Paşa Tebriz'i aldı; Safevi başkenti Osmanlı'nın eline geçti.",sok:{c:'tebriz',g:'hali',gun:50}},
 {y:1588.6,m:"İspanyol Armadası İngiltere açıklarında fırtına ve topla dağıldı.",sok:{c:'napoli',g:'kereste',gun:40}},
 {y:1588.3,m:"Mimar Sinan doksan yaşını aşmış olarak İstanbul'da öldü; arkasında yüzlerce eser bıraktı."},
 {y:1590.2,m:"Ferhad Paşa Antlaşması: Safeviler Kafkasya ve Tebriz'i Osmanlı'ya bıraktı."},
 {y:1593.5,m:"Sisak'ta Hasan Paşa'nın ordusu bozuldu; Osmanlı-Habsburg Uzun Savaşı başladı.",sok:{c:'budin',g:'bugday',gun:60},sok2:{c:'viyana',g:'demir',gun:50}},
 {y:1596.8,m:"Haçova Meydan Savaşı: III. Mehmed'in ordusu Habsburg ordusunu bozguna uğrattı.",sok:{c:'belgrad',g:'kilic',gun:40}},
 {y:1598.4,m:"Şah Abbas başkenti Kazvin'den İsfahan'a taşıdı; İsfahan nısf-ı cihan olacak.",sok:{c:'isfahan',g:'kumas',gun:40}},
 {y:1600.9,m:"Yeni bir yüzyıl başladı. Dünya senin adını konuşuyor mu?"});

/* ---------- 5. hikâye: intikamdan sonra rüyanın yolu ---------- */
const HIKAYE=[
 {n:1,hedef:'İlk şehrini fethet (nam Saygın ve 50+ asker gerekir; dünya haritasında şehir kapısından “kuşat”).',kart:['Yine o yaşlı adam. Bu kez ayakta, elinde bir harita.','“Yeminin yerine geldi. Ama kan davası bir yol değil, bir kapıydı.”','“Bir şehir al. Surlarına sancağını dik. Halkına adalet dağıt. Dünya bir şehirle başlar.”'],odul:{itibar:100,para:300}},
 {n:3,hedef:'Üç şehre sahip ol ve kendi devletini ilan et.',kart:['Yaşlı adam bir şehrin surlarında duruyor; rüzgâr sancağı dalgalandırıyor.','“Bir şehir bir beyliktir. Üç şehir bir devlet.”','“Adını koy. Tarih adsız olanları yazmaz.”'],odul:{itibar:200,para:600}},
 {cap:true,hedef:'Bir başkenti (büyük şehir) fethet.',kart:['Rüyada bir taht salonu. Taht boş.','“Başkenti olmayan devlet gölgedir. Bir başkent al; gölge tahta dönüşsün.”'],odul:{itibar:400,para:1200}},
 {n:12,hedef:'On iki şehre hükmet; Sultan ol.',kart:['Yaşlı adam yorgun, ama gözleri parlıyor.','“Şimdi sana sultan diyorlar. Unutma: taht yükseldikçe gölgesi uzar.”'],odul:{itibar:800,para:3000}},
 {n:22,hedef:'Dünyanın yarısına hükmet: 22 şehir.',kart:['Son rüya. Yaşlı adam gülümsüyor.','“Gördüğün rüya gerçek oldu. Artık ben senim, sen de ben.”','Uyandığında saray sessizdi. Pencereden bakınca bütün dünya ayaklarının altındaydı.'],odul:{itibar:2000,para:10000},son:true}];
function hikayeHedef(){const I=S.intikam;if(I&&!I.bitti)return null;const a=S.hikaye||0;return HIKAYE[a]||null;}
function hikayeKontrol(){if(!S||!S.intikam||!S.intikam.bitti)return;S.hikaye=S.hikaye||0;
 if(!S.hikayeAcildi&&S.intikam.iptal){S.hikayeAcildi=true;return;}
 if(!S.hikayeAcildi){S.hikayeAcildi=true;S.hikayeKart={baslik:'Rüya · Yolun ikinci yarısı',satir:HIKAYE[0].kart,dugme:'Uyan'};return;}
 const H=HIKAYE[S.hikaye];if(!H)return;const L=mulkler();
 const ok=H.cap?L.some(c=>CITY_EK[c].b>=3):H.n===3?L.length>=3&&!!S.devlet:L.length>=H.n;
 if(ok){S.para+=H.odul.para;itibarEkle(H.odul.itibar);S.hikaye++;const N=HIKAYE[S.hikaye];gunlukYaz('🎯 Rüyanın hedefi tamamlandı: '+H.hedef);
  S.hikayeKart={baslik:H.son?'Rüya gerçek oldu':'Rüya',satir:(N?N.kart:H.kart),odul:`Ödül: ${H.odul.para} akçe, itibar +${H.odul.itibar}.`,dugme:H.son?'Hükmetmeye devam et':'Uyan',son:!!H.son};}}
function hikayeKartHTML(){const K=S.hikayeKart;const yasli=portre({tip:'tuccar',kul:S.civ?S.civ.k:'osm',seed:'yasli-bilge',yas:82,ruh:'notr',konusuyor:true,uid:'hk'});
 const satir=K.satir.map((t,i)=>{const sen=/^—|^Sen:/.test(t);return `<div class="hksatir ${sen?'sen':''}" style="animation-delay:${(0.3+i*1.4).toFixed(1)}s"><p>${t}</p></div>`;}).join('');
 return `<div class="win ruya"><h3>❖ ${K.baslik}</h3><div class="hksohbet"><div class="hkpor">${yasli}<div class="dad">Yaşlı bilge<small>rüyalarda gelen</small></div></div><div class="hkbalonlar">${satir}</div></div><div class="tx">${K.odul?`<p class="note">${K.odul}</p>`:''}${hikayeHedef()?`<p class="note">🎯 Yeni hedef: ${hikayeHedef().hedef}</p>`:''}</div><div class="chips"><button class="go" data-a="hikayeKapat">${K.dugme}</button></div></div>`;}
/* ---------- 6. rehber: ilk adımlar ve “ne nerede” ---------- */
const REHBER=[
 {id:'sat',m:'Pazarda bir mal sat',ip:'Şehir › Pazar › bir mala dokun › Sat.',k:()=>(S.say&&S.say.sat)>0,o:{para:40}},
 {id:'asker',m:'5 asker topla',ip:'Şehir › 🏟 Arena › Asker al, ya da haritadan bir köy (🌾).',k:()=>orduSay()>=5,o:{para:60}},
 {id:'yol',m:'Başka bir şehre yolculuk et',ip:'Şehirden çık › haritada bir şehre dokun › Yola çık (ya da listede 🧭 Git).',k:()=>(S.say&&S.say.yol)>0,o:{para:40}},
 {id:'han',m:'Handa dinlen ya da hancıyla konuş',ip:'Şehir › Han.',k:()=>(S.say&&S.say.dinlen)>0||Object.keys(S.hanciGun||{}).length>0,o:{para:30}},
 {id:'silah',m:'Bir silah döv ya da kuşan',ip:'Şehir › Demirci › bir silah seç; malzemeler pazardan.',k:()=>S.kiliclar.length>0||!!(S.donanim.silah&&S.donanim.silah.t!=='sopa'),o:{para:60}},
 {id:'haydut',m:'Bir haydut çetesini yen',ip:'Yolda çıkan haydutlar ya da haritada ⛺ haydut kampı.',k:()=>(S.say&&S.say.haydut)>0,o:{para:80,itibar:20}},
 {id:'nam',m:'Nam: Tanınan ol (itibar 100)',ip:'Savaşlar, görevler, arena ve tarihî kişilerle tanışmak itibar verir.',k:()=>nam()>=1,o:{para:100}},
 {id:'gelir',m:'Bir kervan kur ya da atölye aç',ip:'Tüccar › 🐪 Kervanlar ya da Atölye / dükkân.',k:()=>(S.kervanlar||[]).length>0||S.atolyeler.length>0,o:{para:150}},
 {id:'hizmet',m:'Bir lordun hizmetine gir',ip:'Lordun salonu › Lordun hizmeti (paralı askerlik, tımar, vasallık).',k:()=>!!S.hizmet,o:{para:100,itibar:30}}];
function rehberKontrol(){if(!S||S.ekran!=='oyun')return;S.rehber=S.rehber||{};REHBER.forEach(R=>{if(S.rehber[R.id]==null&&R.k()){S.rehber[R.id]=S.gun;S.para+=R.o.para||0;if(R.o.itibar)itibarEkle(R.o.itibar);toast(`📌 Rehber: “${R.m}” tamam! +${R.o.para} akçe`);}});}
function aktifHedef(){const R=REHBER.find(r=>(S.rehber||{})[r.id]==null);const I=S.intikam;
 if(R&&Object.keys(S.rehber||{}).length<5)return {i:'📌',m:R.m,ip:R.ip};
 if(I&&!I.bitti)return {i:'🗡',m:'İntikam: '+CETE.ad+' çetesini bul',ip:'Hancılara “intikam”ı sor; izi sür.'};
 const H=hikayeHedef();if(H)return {i:'🎯',m:H.hedef};if(R)return {i:'📌',m:R.m,ip:R.ip};return null;}
function hedefSeritHTML(){const H=aktifHedef();return H?`<div class="hedefserit" data-a="sekme" data-v="defter">${H.i} <b>${H.m}</b>${H.ip?`<small>${H.ip}</small>`:''}</div>`:'';}
function rehberHTML(){S.rehber=S.rehber||{};const H=hikayeHedef();
 return `<h4>📌 Rehber · ilk adımlar (${Object.keys(S.rehber).length}/${REHBER.length})</h4><div class="rehber">${REHBER.map(R=>`<p class="${S.rehber[R.id]!=null?'ok':''}">${S.rehber[R.id]!=null?'✅':'⬜'} ${R.m} <span class="note">· ${R.ip} · ödül ${R.o.para} akçe</span></p>`).join('')}</div>
 ${H?`<h4>🎯 Rüyanın yolu</h4><p class="note">${H.hedef}</p>`:''}
 <details open><summary>🧭 Ne nerede?</summary><p class="note">• <b>Asker:</b> Şehir › 🏟 Arena › Asker al, köyler (haritada 🌾), başkent köylerinde özel ocaklar (🌟)<br>• <b>Turnuva ve nam:</b> 🏟 Arena › Turnuva (takvim orada)<br>• <b>Haydut çeteleri:</b> haritada S/O/B rozetli 🏴 işaretler (küçük, orta, büyük); dokun, git, saldır<br>• <b>Zırh:</b> Demirci › Zırhçı · <b>Kıyafet:</b> Tüccar › Terzi<br>• <b>Kervan:</b> Tüccar › 🐪 Kervanlar · <b>Atölye:</b> Atölye / dükkân<br>• <b>Yoldaş:</b> Han · <b>Dedikodu, iş, intikam izi:</b> Hancı<br>• <b>Moral ve can:</b> Cami/kilise, hamam/banya, eğlence mekânları<br>• <b>Erzak:</b> Pazar › Kısayol: 10 günlük erzak<br>• <b>Şehir fethi:</b> Dünya haritası › şehir kapısında 🏰 Kuşat (nam Saygın, 50+ asker)<br>• <b>Envanter:</b> alt menü 🎒 · yuvaya dokun, uyan eşya yeşil yanar<br>• <b>Kayıt yedeği:</b> sağ üst ☰ menü</p></details>`;}

/* ---------- 7. yaşlanma, ölüm, veraset ---------- */
const yas=()=>(S.yasBaz||15)+Math.floor((S.gun-(S.yasGun||0))/365);
function yasGun(){const y=yas();if(y<58||S.olum)return;const p=(y-55)*0.000045;if(Math.random()<p){S.olum={yas:y,gun:S.gun};gunlukYaz(`${S.ad} ${y} yaşında hayata gözlerini yumdu.`);}}
function varisler(){return (S.cocuklar||[]).filter(c=>Math.floor((S.gun-c.dogum)/365)>=16).concat(S.yoldas.filter(y=>y.cocuk&&!(S.cocuklar||[]).some(c=>c.ad===y.ad)).map(y=>({ad:y.ad,cins:y.cins||'e',dogum:y.dogum||S.gun-16*365,yoldas:true})));}
function olumHTML(){const O=S.olum,V=varisler();
 return `<div class="win ruya"><h3>❖ Bir devrin sonu</h3>${scene('cami')}<div class="tx"><p class="rsatir" style="animation-delay:.4s">${esc(S.ad)}, ${O.yas} yaşında, ${tarih()} günü son nefesini verdi.</p><p class="rsatir" style="animation-delay:2s">${mulkler().length?`${mulkler().length} şehir yasa büründü. `:''}${S.itibar>=1500?'Adı destanlara geçti.':'Adını bilenler bir süre andı.'}</p>${V.length?'<p class="rsatir" style="animation-delay:3.6s">Ama soy sürüyor. Mirası kim devralacak?</p>':'<p class="rsatir" style="animation-delay:3.6s">Arkasında yolunu sürdürecek bir evlat kalmadı.</p>'}</div>
 <div class="chips">${V.map((c,i)=>`<button class="chip" data-a="varisSec" data-i="${i}">${c.cins==='k'?'👧':'👦'} ${esc(c.ad)} mirası devralsın<small>${Math.floor((S.gun-c.dogum)/365)} yaşında. Para, ordu, şehirler ve kervanlar ona geçer; beceriler ve nam bir miktar azalır.</small></button>`).join('')||`<button class="go" data-a="sifirla">↺ Yeni bir hayata başla</button>`}</div></div>`;}
function varisSec(i){const V=varisler(),c=V[i];if(!c)return null;const ad0=S.ad,y=Math.floor((S.gun-c.dogum)/365);
 S.ad=c.ad;S.cins=c.cins==='k'?'kadin':'erkek';S.yasBaz=y;S.yasGun=S.gun;S.cocuklar=(S.cocuklar||[]).filter(x=>x.ad!==c.ad);S.yoldas=S.yoldas.filter(x=>x.ad!==c.ad);
 Object.keys(S.beceri).forEach(k=>S.beceri[k]=Math.round(S.beceri[k]*0.6));S.itibar=Math.round(S.itibar*0.7);S.es=null;S.esGun=null;S.can=100;S.olum=null;S.ruyaGoruldu=true;lordUygula();
 const m=`${ad0} toprağa verildi. ${S.ad}, ${y} yaşında mirası devraldı.`;gunlukYaz(m);akisEkle('✝ '+m,'oyuncu');return m+' Babanın sancağı artık senin elinde.';}
function aileEkHTML(){const C=(S.cocuklar||[]).filter(c=>Math.floor((S.gun-c.dogum)/365)>=16);if(!C.length)return '';
 return `<div class="chips">${C.map(c=>{const yan=S.yoldas.some(y=>y.ad===c.ad);return `<button class="chip" data-a="cocukYoldas" data-ad="${esc(c.ad)}" ${yan||S.yoldas.length>=3?'disabled':''}>${c.cins==='k'?'👧':'👦'} ${esc(c.ad)}'${c.cins==='k'?'yı':'yu'} yanına al<small>${yan?'Zaten yanında.':S.yoldas.length>=3?'En çok 3 yoldaş.':'Ücretsiz yoldaş olur; seviye atlar, vali ya da kervanbaşı yapılabilir.'}</small></button>`;}).join('')}</div>`;}

/* ---------- 8. yoldaş gelişimi ---------- */
const ylvl=y=>y.lvl||1;
function yoldasGun(){S.yoldas.forEach(y=>{y.xp=(y.xp||0)+1;yoldasSeviye(y);});Object.values(S.mulk||{}).forEach(M=>{if(M.vali){M.vali.xp=(M.vali.xp||0)+1;yoldasSeviye(M.vali,true);}});(S.kervanlar||[]).forEach(k=>{if(k.yoldas){k.yoldas.xp=(k.yoldas.xp||0)+1;yoldasSeviye(k.yoldas,true);}});}
function yoldasSeviye(y,sessiz){const l=ylvl(y);if(l>=10)return;if((y.xp||0)>=l*25){y.xp-=l*25;y.lvl=l+1;if(!sessiz)toast(`⬆ ${y.ad} seviye ${y.lvl} oldu`);gunlukYaz(`${y.ad} tecrübe kazandı: seviye ${y.lvl}.`);}}
function yoldasXP(n){S.yoldas.forEach(y=>{y.xp=(y.xp||0)+n;yoldasSeviye(y);});}
function yoldasPanelHTML(){if(!S.yoldas.length&&!Object.values(S.mulk||{}).some(M=>M.vali)&&!(S.kervanlar||[]).some(k=>k.yoldas))return '';
 const ef=y=>({dovus:`dövüş gücü +${60+ylvl(y)*12}`,izsurme:'pusuları önceden görür, kuşatmada sızar',muhendis:'mancınık ve top kurar (mühendislik '+(150+ylvl(y)*20)+')',hekimlik:`savaş kayıpları −%${Math.round(Math.min(40,(150+ylvl(y)*20)/10))}`,binicilik:`yolculuk −%${Math.round((1-Math.max(0.72,0.85-ylvl(y)*0.012))*100)}`}[y.uzm]||'');
 return `<h4>🤝 Yoldaşlar</h4>${S.yoldas.map(y=>`<div class="sk"><span>${esc(y.ad)} · ${SKAD(y.uzm)} · sv ${ylvl(y)}</span><span class="bar"><i style="width:${Math.min(100,(y.xp||0)/(ylvl(y)*25)*100)}%"></i></span><b>${ylvl(y)}</b></div><p class="note" style="margin-top:-4px">${ef(y)}${y.cocuk?' · evladın':''}</p>`).join('')}
 ${Object.keys(S.mulk||{}).filter(c=>S.mulk[c].vali).map(c=>`<p class="note">🏛 ${esc(S.mulk[c].vali.ad)} · ${CITIES[c].ad} valisi · sv ${ylvl(S.mulk[c].vali)}</p>`).join('')}${(S.kervanlar||[]).filter(k=>k.yoldas).map(k=>`<p class="note">🐪 ${esc(k.yoldas.ad)} · kervanbaşı · sv ${ylvl(k.yoldas)}</p>`).join('')}`;}
function oyuncuGuc(tarz){const carpan=tarz==='hucum'?(S.beceri.dovus>=300?1.1:0.9):1;return Math.round((50+S.beceri.dovus+zirh()*4+silahQ()*1.5+0.3*S.beceri.taktik+0.3*S.beceri.binicilik+S.yoldas.filter(y=>y.uzm==='dovus').reduce((a,y)=>a+60+ylvl(y)*12,0)+S.yoldas.length*15)*carpan*(0.5+(S.can??100)/200));}
function gunNokta(A,B){let g=Math.hypot(A.x-B.x,A.y-B.y)/5.8;if(S&&S.ozel&&S.ozel.harita)g*=0.9;const bin=S&&S.yoldas.filter(y=>y.uzm==='binicilik');if(bin&&bin.length)g*=Math.max(0.72,0.85-Math.max(...bin.map(ylvl))*0.012);if(S&&(S.stok.binek||0)>0)g*=0.85;if(S)g*=yukCarpani();return Math.max(1,Math.round(g));}

/* ---------- 9. ekonomi: yeni atölye türleri ---------- */
Object.assign(MALLAR,{kagit:{ad:'Kâğıt',b:30,t:.3,br:'top',kat:'mamul',w:1},havyar:{ad:'Havyar ve tuzlama',b:22,t:.3,br:'fıçı',kat:'mamul',w:1},nal:{ad:'Nal ve çivi',b:64,t:.2,br:'sandık',kat:'mamul',w:1}});
Object.assign(IKON,{kagit:'📜',havyar:'🥫',nal:'🧲'});
Object.assign(ATOLYE_TUR,{kagithane:{ad:'Kâğıthane',g:'kereste',c:'kagit'},tuzlama:{ad:'Tuzlama ve havyarhane',g:'balik',c:'havyar'},nalbant:{ad:'Nal ve çivi ocağı',g:'demir',c:'nal'}});

/* kervana yoldaş */
function kvYoldasAta(id,ad){const kv=(S.kervanlar||[]).find(x=>x.id===id),i=S.yoldas.findIndex(y=>y.ad===ad);if(!kv||kv.yoldas||i<0)return null;kv.yoldas=S.yoldas.splice(i,1)[0];return `${kv.yoldas.ad} artık ${ekle(kv.ad,'in')} kervanının başında: yağma riski azalır, kâr artar.`;}
function kvYoldasCagir(id){const kv=(S.kervanlar||[]).find(x=>x.id===id);if(!kv||!kv.yoldas||S.yoldas.length>=3)return null;const y=kv.yoldas;kv.yoldas=null;S.yoldas.push(y);return `${y.ad} kervandan ayrılıp yanına döndü.`;}
function yolaBasla(zorla){const yer=S.hedefYer&&YER[S.hedefYer]?YER[S.hedefYer]:null,to=yer?yer.c:S.hedef;if(!to)return;
 const YB=yolBilgi(yer?yer.id:to),g=YB.g;
 
 if(S.para<YB.gider)return;
 const e=erzakGun();if(!zorla&&partiSayi()&&(e||0)<g){UI.erzakUyari={g,e:e||0};render();return;}
 UI.erzakUyari=null;
 if(YB.sinir){S.para-=SINIR_HARC;gunlukYaz(`${sahipAd(to)} sınırını geçtin (${SINIR_HARC} akçe gümrük).`);}
 if(YB.navlun){S.para-=YB.navlun;gunlukYaz(`Limanda bir gemi kiraladın; navlun ${YB.navlun} akçe.`);}
 const duraklar=[];if(!YB.deniz&&g>=14)for(let d=11;d<g-2;d+=11)duraklar.push(d/g);
 if((UI.harZoom||1)<2){UI.harZoom=2;UI.harOto=true;}
 S.mod='dunya';const o={tur:'yol',from:S.sehir,to,gun:g,sure:clamp(3+g*0.9,3,45),encAt:0.3+Math.random()*0.4,duraklar,durakI:0,deniz:YB.deniz};if(yer)o.yer=yer.id;
 S.hedefYer=null;isBaslat(o);}
