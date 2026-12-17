/* ================= ADIM 33: MEVSİMLİ VE CANLI HARİTA, KATEGORİLİ DEMİRCİ ================= */
const ayNo=()=>Math.floor(((S?S.gun:0)+75)%365/30.42);
const AY_AD=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
function oyuncuIsaret(c){const C=CITIES[c];return `<g class="oyuncu durgun" transform="translate(${(C.x+3.6).toFixed(2)} ${(C.y-1.6).toFixed(2)}) scale(.9)">${birlikSVG({from:c,to:c,p:0}).replace('id="birlik"','')}</g>`;}
/* haritadaki hayat: dolaşan kervanlar, lord orduları, gemiler */
const SILAH_KAT=[['tek','🗡 Tek elli',['kilic','pala','yatagan','gurz','elbalta'],'Kalkanla kullanılır; hızlı.'],['cift','⚔ Çift elli',['cifte','ikielli','balta'],'Ağır vuruş, yüksek kesme; yavaş.'],['mizrak','🔱 Mızraklar',['mizrak','kargi'],'Erişim ve delme; süvariye karşı.'],['menzil','🏹 Menzilli',['yay','arbalet'],'Uzaktan delme; savaşta okçu gücü.']];
function silahListeHTML(sec,md,det){const c=S.sehir,kat=UI.silahKat||'tek';
 const seg=`<div class="seg wrap">${SILAH_KAT.map(([k,a])=>`<button class="${k===kat?'on':''}" data-a="silahKat" data-k="${k}">${a}</button>`).join('')}</div>`;
 const K=SILAH_KAT.find(x=>x[0]===kat);
 const rows=K[2].map(t=>{const T=SILAHLAR[t],R=tarif(t,md),hazir=Object.keys(R).every(x=>(S.stok[x]||0)>=R[x]),q=silahKalite(t,md),on=t===sec,st=silahStat({t,q,m:md});
  return `<button class="mal ${on?'on':''}" data-a="silahSec" data-k="${t}"><span class="mik silik">${silahSvg(t,q).replace("class='donen'","")}</span><span class="mad"><b>${T.ad}</b><small>${S.beceri.zanaat<T.zor?`<span class="tag" style="color:var(--red)">zanaat ${T.zor}</span>`:''}<span class="tag" style="color:${hazir?'var(--green)':'var(--muted)'}">${hazir?'✓ malzeme hazır':Object.keys(R).map(x=>ik(x)+R[x]).join(' ')}</span><span class="tag">${T.gun} gün</span></small><small class="note">kesme ${st[0]} · delme ${st[1]} · ezme ${st[2]} · hız ${st[3]}</small></span><span class="mfi"><span>kalite <b style="color:${statRenk(q)}">${q}</b></span><small>≈${silahFiyat(c,{t,q,m:md})} akçe</small></span></button>${on?det:''}`;}).join('');
 return `${seg}<p class="note">${K[3]}</p><div class="mlist">${rows}</div>`;}
