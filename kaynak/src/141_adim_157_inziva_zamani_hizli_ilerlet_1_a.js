/* ===== ADIM 157: İnziva — zamanı hızlı ilerlet (1 ay / 1 yıl / 5 yıl / 10 yıl), olayda dur, dünya raporu ver ===== */
(function(){
const SEC=[[30,'1 ay'],[365,'1 yıl'],[1825,'5 yıl'],[3650,'10 yıl']];
const DK=['osm','ven','alm','mos','kir','saf','ita','fra','leh'];
const AD={osm:'Osmanlı',ven:'Venedik',alm:'Alman',mos:'Moskova',kir:'Kırım',saf:'Safevi',ita:'İtalyan devletleri',fra:'Fransa',leh:'Lehistan',oyuncu:'Sen'};
const say=()=>{const o={};Object.keys(CITIES).forEach(c=>{const k=sahipOf(c);o[k]=(o[k]||0)+1;});return o;};
let TI=null,T0=null;
function engel(){
 if(!S||S.ekran!=='oyun')return 'ekran';
 if(S.olum)return 'Hayata gözlerini yumdun.';
 if(S.hikayeKart||S.ruya||S.dugun)return 'Bir rüya ya da önemli bir an seni çağırıyor.';
 if(S.enc||S.savas||S.esirSecim||S.duello||S.mola||S.yerOlay||S.kusatma||S.parsomen||S.aktif)return 'Bir olay seni inzivandan çıkardı.';
 const ks=Object.keys(S.mulk||{}).filter(c=>S.mulk[c]&&S.mulk[c].kusat);if(ks.length)return CITIES[ks[0]].ad+' kuşatıldı! İnzivayı bıraktın.';
 if((S.acGun||0)>0||S.para<10)return 'Akçen tükendi; inziva sona erdi.';
 return null;}
function baslat(n){
 if(!S||TI||S.aktif||S.olum||S.mod!=='sehir')return 'Şimdi inzivaya çekilemezsin.';
 T0={n,bas:S.gun,para:S.para,sayi:say(),yas:yas(),mulk:Object.keys(S.mulk||{}).length,log:(S.dunyaLog156||[]).length,sebep:null,itibar:S.itibar,gorev:(S.gorevler||[]).length,kv:(S.kervanlar||[]).map(k=>k.id),kt:(S.kervanlar||[]).reduce((a,k)=>a+(k.top||0),0),ev:[],kvNet:0,kvKayip:0,at:(S.atolyeler||[]).map(a=>[a.sehir,a.top||0]),nam:nam(),sav:Object.keys(S.mulk||{}).length};
 TI={n,kalan:n};return null;}
function ilerle(adet){ /* adet gün ilerlet; neden döner veya null */
 const _t=toast,_g=gunlukYaz;toast=function(){};
 gunlukYaz=function(m){try{if(T0&&T0.ev.length<400)T0.ev.push({gun:S.gun,m});}catch(e){}return _g.apply(this,arguments);};
 try{for(let i=0;i<adet&&TI.kalan>0;i++){const e0=engel();if(e0)return e0;
  const kb={};(S.kervanlar||[]).forEach(k=>{kb[k.id]=k.top||0;});
  gunIsle();TI.kalan--;
  const ids={};(S.kervanlar||[]).forEach(k=>{ids[k.id]=k;});
  Object.keys(kb).forEach(id=>{if(ids[id])T0.kvNet+=(ids[id].top||0)-kb[id];else T0.kvKayip++;});
  const e=engel();if(e)return e;}}
 finally{toast=_t;gunlukYaz=_g;}
 return null;}
function rapor(sebep){
 const n=S.gun-T0.bas,y=Math.floor(n/365),ay=Math.round((n-y*365)/30);
 const s1=say(),dp=Math.round(S.para-T0.para),kalem=[];
 const gec=-n*GECIM;kalem.push(['🍞 Geçim ('+n+' gün)',gec]);
 const kn=Math.round(T0.kvNet);if(T0.kv.length||kn||T0.kvKayip)kalem.push(['🐪 Kervan seferleri (net)',kn]);
 let atN=0;(S.atolyeler||[]).forEach(a=>{const e=T0.at.find(x=>x[0]===a.sehir);if(e)atN+=(a.top||0)-e[1];});atN=Math.round(atN);if(T0.at.length)kalem.push(['🏗 Atölye/dükkân (net)',atN]);
 const dig=dp-gec-kn-atN;kalem.push(['📦 Diğer (ordu ve yoldaş maaşı, mülk, tımar, faiz…)',dig]);
 const kl=S.kervanlar||[];
 const sat=[];
 if(T0.kv.length||kl.length)sat.push(`${kl.length} kervan çalışıyor${T0.kvKayip?`, ${T0.kvKayip} kervan yağmalandı ya da dağıldı (yenisini kurman gerekir)`:''}.`);
 (S.atolyeler||[]).forEach(a=>{if(a.hafta)sat.push(`${ATOLYE_TUR[a.tur].ad} (${CITIES[a.sehir].ad}): toplam net ${a.top>=0?'+':''}${a.top} akçe, ${a.hafta} hafta.`);});
 const dunya=DK.map(k=>[AD[k],(T0.sayi[k]||0),(s1[k]||0)]).filter(x=>x[1]!==x[2]);
 const log=(S.dunyaLog156||[]).filter(e=>e.gun>=T0.bas);
 const son=log.slice(0,6).map(e=>`${Math.floor(S.yil0+e.gun/365)}: ${CITIES[e.c].ad}, ${AD[e.B]||e.B} → ${AD[e.A]||e.A}`);
 const gor=T0.ev.filter(e=>!/^🧘/.test(e.m)).map(e=>e.m);const uniq=[];gor.forEach(m=>{if(!uniq.includes(m))uniq.push(m);});
 S.inzRapor={n,y,ay,sebep:sebep||null,yas0:T0.yas,yas1:yas(),para0:T0.para,para1:Math.round(S.para),dp,kalem,sat,dunya,el:log.length,son,olay:uniq.slice(0,8),itibar:S.itibar-T0.itibar,mulk0:T0.mulk,mulk1:Object.keys(S.mulk||{}).length,gun:S.gun};
 S.son=null;
 try{akisEkle(`🧘 ${S.ad} ${y?y+' yıl ':''}${ay?ay+' ay ':''}inzivadan döndü.`,'oyuncu');}catch(e){}
 try{kaydet();}catch(e){}}
function rapHTML(){const R=S.inzRapor,f=n=>(n>=0?'+':'')+Math.round(n).toLocaleString('tr-TR'),renk=n=>n>=0?'#7ccf8a':'#e8806a';
 const sure=`${R.y?R.y+' yıl ':''}${R.ay?R.ay+' ay ':''}${R.n<30?R.n+' gün':''}`.trim();
 return `<div class="win"><h3>🧘 İnziva sona erdi</h3><div class="loc">${sure} · yaş ${R.yas0} → ${R.yas1}</div><div class="tx">${R.sebep?`<p><b>⚠ ${esc(R.sebep)}</b></p>`:'<p>İnzivanı tamamladın.</p>'}<p class="muted">Akçen ${R.para0.toLocaleString('tr-TR')} → <b>${R.para1.toLocaleString('tr-TR')}</b> (<span style="color:${renk(R.dp)}">${f(R.dp)}</span>)</p></div>
 <div class="sec"><h4>💰 Ne kazandın, ne gitti</h4>${R.kalem.map(([a,b])=>`<p class="note" style="display:flex;justify-content:space-between;gap:8px"><span>${esc(a)}</span><b style="color:${renk(b)}">${f(b)}</b></p>`).join('')}${R.sat.map(m=>`<p class="note">${esc(m)}</p>`).join('')}${R.itibar?`<p class="note">İtibar ${R.itibar>0?'+':''}${R.itibar}</p>`:''}${R.mulk0!==R.mulk1?`<p class="note">Şehirlerin: ${R.mulk0} → ${R.mulk1}</p>`:''}</div>
 <div class="sec"><h4>🌍 Dünyada olanlar</h4><p class="note">${R.el} şehir el değiştirdi.</p>${R.dunya.length?`<div class="chg">${R.dunya.map(([a,x,z])=>`<span class="${z>=x?'up':'dn'}">${esc(a)} ${x}→${z}</span>`).join('')}</div>`:''}${R.son.map(m=>`<p class="note">${esc(m)}</p>`).join('')}</div>
 ${R.olay.length?`<div class="sec"><h4>📜 Defterine düşenler</h4>${R.olay.map(m=>`<p class="note">${esc(m)}</p>`).join('')}</div>`:''}
 <div class="chips"><button class="chip" data-a="krl" data-t="inz157" data-k="tamam">Tamam, devam et</button></div></div>`;}
const _ana=anaGorunum;anaGorunum=function(){try{if(S&&S.inzRapor)return rapHTML();}catch(e){}return _ana.apply(this,arguments);};
function bitir(sebep){clearInterval(window.__inzT);TI=null;try{rapor(sebep);}catch(e){if(window.console)console.error('inziva157',e);}T0=null;
 try{const o=document.getElementById&&document.getElementById('inz157');if(o&&o.remove)o.remove();}catch(e){}render();}
function ovHTML(){const f=T0.n-TI.kalan,p=Math.round(f/T0.n*100),yl=((f)/365).toFixed(1);
 return `<div class="card" style="max-width:340px;margin:30vh auto;padding:20px;text-align:center"><div style="font-size:42px">🧘</div><h3>İnziva</h3><p class="note">${yl} yıl geçti · yaş ${yas()} · akçe ${Math.round(S.para)}</p><div style="height:8px;background:#0006;border-radius:4px;overflow:hidden"><div id="inz157b" style="height:100%;width:${p}%;background:#c9a24a"></div></div><p class="note">Dünya sen yokken dönüyor…</p><button class="chip" data-a="krl" data-t="inz157" data-k="dur">Çık</button></div>`;}
function ekranaCiz(){try{let o=document.getElementById('inz157');if(!o&&document.body){o=document.createElement('div');o.id='inz157';o.style.cssText='position:fixed;inset:0;background:#000d;z-index:9999';document.body.appendChild(o);}
 if(o)o.innerHTML=ovHTML();}catch(e){}}
function dongu(){ if(!TI)return;const e=ilerle(18);if(e){bitir(e==='ekran'?null:e);return;}if(TI.kalan<=0){bitir(null);return;}
 try{const f=T0.n-TI.kalan,b=document.getElementById('inz157b');if(b)b.style.width=Math.round(f/T0.n*100)+'%';}catch(e){}}
function basla(n){const e=baslat(n);if(e){S.son={metin:e,chg:[]};render();return;}
 ekranaCiz();window.__inzT=setInterval(dongu,30);}
function inzHTML(){const y=yas(),c=GECIM;
 return `<div class="sec"><h4>🧘 İnziva · zamanı ilerlet</h4><p class="note">Kapanıp beklersin; gün geçtikçe dünya kendi yoluna gider (savaşlar, çöküşler, yükselişler), kervan ve atölyelerin çalışır. Geçimin günde ${c} akçe, ordu maaşları da işler. Kuşatma, ölüm, para bitmesi ya da hikâye anı seni inzivadan çıkarır. Görev süreleri dolar. Yaşın ${y}; 58'den sonra her yıl ölüm riski artar.</p><div class="chips">${SEC.map(([d,a])=>`<button class="chip" data-a="krl" data-t="inz157" data-k="${d}" ${S.aktif||S.olum||S.para<d*c?'disabled':''}>🧘 ${a}<small>≈ ${d*c} akçe geçim</small></button>`).join('')}</div></div>`;}
const _han=hanHTML;hanHTML=function(){let h=_han.apply(this,arguments);try{h+=inzHTML();}catch(e){}return h;};
const _kt=krlTik;krlTik=function(a,b){
 if(a==='krl'&&b&&b.dataset&&b.dataset.t==='inz157'){const k=b.dataset.k;if(k==='tamam'){S.inzRapor=null;try{kaydet();}catch(e){}render();return true;}if(k==='dur'){if(TI)bitir('Kendi isteğinle çıktın.');return true;}basla(+k);return true;}
 return _kt.apply(this,arguments);};
window.__inz157={baslat,ilerle,rapor,bitir:()=>{TI=null;},get TI(){return TI;},get T0(){return T0;},engel,inzHTML,basla,dongu,bitirGercek:bitir};
})();
