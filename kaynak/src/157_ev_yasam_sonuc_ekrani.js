/* 161: evde yaşam (kendi odan, elçi kabulü, eşinle vakit/gece), eşle cilveli sohbet, sonuç ekranı (alttaki yazı kalktı), bahis sonucu */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const es=()=>S.es?S.kisiler.find(x=>x.id===S.es):null;
const EVL=()=>S.evl=S.evl||{cd:{}};
const bek=(n,c)=>Math.max(0,((EVL().cd[n]??-99)+c)-S.gun);
const esP=k=>({tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu'});
function esKonus(k,anlat,soz,d){const p=snap();k.gonul=clamp((k.gonul||0)+d,0,100);S.konusma={anlat,soz,chg:fark(p).concat([[`💗 Gönül ${d>=0?'+':''}${d} (${k.gonul}/100)`,d>=0]]),ad:k.ad,kim:'Eşin',p:esP(k)};S.son=null;}
/* ---- eşle sohbet: tarih anlatmaz; cilveli, sevgi dolu ---- */
const SOZ={yuk:['Yine mi yollara düşeceksin? Kalbimi de heybene koy bari, yanında taşı.','Bugün aynaya üç kere baktım; sen geleceksin diye. Fark ettin mi bari?','Gözlerin yorgun ama bana bakınca gülüyor. Bu bana yeter.','Sen yokken ev büyür, ben küçülürüm. Gelince her şey yerine oturuyor.','Kahveni pişirdim; şekerini ben koydum. Senin tadını benden iyi kim bilir?','Biri seni sorsa “benim” derim, başka bir şey demem.','Şu kaşını kaldırışın yok mu… Yine bir şey saklıyorsun benden, söyle bakalım.'],
 orta:['Bugün bahçedeki gül açtı. İlk sana göstermek istedim.','Yine mi işler? Biraz da bana anlat; bütün gün aklından ne geçti?','Saçlarımı başka türlü ördüm; görmeyecek misin yoksa?','Akşam erken gel, olur mu? Sana sürprizim var… ama şimdi sorma.','Pazarda biri sana benzeyen birini gördüm, kalbim yerinden oynadı. Sen olmadığını anlayınca kızdım kendime.'],
 dus:['Hatırladın demek beni. Geç kaldın ama… yine de iyi ki geldin.','Konuşmak mı istiyorsun? Önce gönlümü al, sonra konuşuruz.','Günlerdir yüzünü görmedim. Bu ev bir handan farksız oldu.']};
const ANL={yuk:['{ad} yanına sokuldu; gözlerinde muzip bir parıltı vardı.','{ad} omzuna yaslandı, parmaklarıyla kaftanının düğmesiyle oynadı.','{ad} gülümseyip başörtüsünün ucunu dudaklarına götürdü.'],orta:['{ad} işini bırakıp karşına oturdu.','{ad} seni görünce yüzü aydınlandı.'],dus:['{ad} kollarını kavuşturmuş, seni süzüyor.','{ad} biraz kırgın ama yine de yanına oturdu.']};
const sev=k=>k.gonul>=70?'yuk':k.gonul>=40?'orta':'dus';
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;
 if(a==='krl'&&d&&d.t==='zs158'&&d.k==='esg'){const k=es();if(!k||S.aktif||k.son===S.gun)return true;k.son=S.gun;const s=sev(k);kazan('hitabet',2);esKonus(k,rnd(ANL[s]).replace('{ad}',k.ad),rnd(SOZ[s]),s==='dus'?3:s==='orta'?4:5);kaydet();render();return true;}
 if(a==='krl'&&d&&d.t==='es161'){const k=es();if(!k||S.aktif||!(window.__evdeMi&&window.__evdeMi()))return true;
  if(d.k==='vakit'&&!bek('vakit',2)){isBaslat({tur:'esvakit',gun:1,sure:1.2});return true;}
  if(d.k==='gece'&&!bek('gece',3)){isBaslat({tur:'esgece',gun:1,sure:1.2});return true;}
  return true;}
 return _kt.apply(this,arguments);};
const VAKIT=[['Bütün günü {ad} ile geçirdin: bahçede yürüdünüz, şerbet içtiniz, akşam mangalın başında güldünüz.','Böyle bir gün daha olsun diye dua edeceğim. Söz ver, yine kalacaksın.'],['{ad} ile çarşıya indiniz; ona bir tülbent seçtin, o sana bir gül iliştirdi.','Herkes bize baktı, gördün mü? Kıskandılar. Hakları da var.'],['Kayığa binip kıyıda gezdiniz; {ad} suya elini daldırıp sana serpti.','Islandın mı? Oh olsun! Bu da beni bir ay yalnız bırakmanın cezası.']];
const GECE=[['Mumlar söndü; gece ikinizindi. Sabah {ad} başını omzuna yaslamış uyuyordu.','Gitme bu sabah… Biraz daha kal. Dünya bekleyebilir.'],['Pencereden ay vuruyordu; {ad} sana eski bir türkü mırıldandı, sonra sessizlik.','Senin kalbinin sesini dinleyerek uyudum. En güzel ninni buymuş.'],['Gece boyu fısıldaştınız; gün ağarırken {ad} gülerek yorganı başına çekti.','Bu gece kimseye anlatmayacağım. Sadece bizim olsun.']];
const _b=bitir;bitir=function(){const a=S.aktif;if(a&&(a.tur==='esvakit'||a.tur==='esgece')){S.aktif=null;const k=es();if(k){
  if(a.tur==='esvakit'){EVL().cd.vakit=S.gun;enerjiYenile(30);const v=rnd(VAKIT);esKonus(k,v[0].replace('{ad}',k.ad),v[1],8);}
  else{EVL().cd.gece=S.gun;S.evBirlik=S.gun;enerjiYenile(60);S.can=Math.min(100,(S.can??100)+15);const v=rnd(GECE);esKonus(k,v[0].replace('{ad}',k.ad),v[1],6);S.konusma.chg.push(['👶 Çocuk için bereketli bir gece',true]);}}
  kaydet();render();return;}
 return _b.apply(this,arguments);};
/* Aile ekranına iki yeni düğme */
const _ah=aileHTML;aileHTML=function(){let h=_ah.apply(this,arguments);const k=es();if(!k||!(window.__evdeMi&&window.__evdeMi())||UI.sekme!=='harem')return h;const dis=S.aktif?'disabled':'';
 const bv=bek('vakit',2),bg=bek('gece',3);
 const ek=`<button class="chip" data-a="krl" data-t="es161" data-k="vakit" ${dis||bv?'disabled':''}>🌹 Onunla vakit geçir<small>${bv?bv+' gün sonra':'1 gün · gönül +8'}</small></button><button class="chip" data-a="krl" data-t="es161" data-k="gece" ${dis||bg?'disabled':''}>🌙 Bir gece beraber uyu<small>${bg?bg+' gün sonra':'1 gün · çocuk için'}</small></button>`;
 const i=h.indexOf('data-k="esh"');if(i<0)return h;const j=h.lastIndexOf('<button',i);return h.slice(0,j)+ek+h.slice(j);};
/* ---- evin ana ekranı: Kendi odan · Elçi kabulü · Aile · Defter · Çalışma odası ---- */
const _py=PANEL_YAP.evim;PANEL_YAP.evim=function(){const e=S.ev2;if(!e||e.c!==S.sehir)return _py.apply(this,arguments);const sek=UI.evSek||null,dis=S.aktif?'disabled':'';
 const GL=window.__gl159,n=GL?GL.okunmamis():0,bekl=GL?GL.GL().filter(g=>g.cevapGerek&&!g.cevaplandi).length:0;
 const geri=(k,t)=>`<div class="lordalt"><button class="chip" data-a="krl" data-t="evs159" data-k="${k}">←</button><b>${t}</b></div>`;
 if(sek==='oda'){const K=(S.kitaplar||[]).filter(x=>!(S.okunan||[]).includes(x));
  return geri('','🛋 Kendi odan')+`<p class="note">Sedirin, kandilin, sandığın. Kapıyı kapatınca dünya dışarıda kalıyor.</p><div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evd159" data-n="1" ${dis}>🛏 Dinlen<small>1 gün · can, enerji</small></button><button class="chip" data-a="krl" data-t="evd159" data-n="3" ${dis}>🏠 Evde vakit geçir<small>3 gün${S.es?' · eşinle':''}</small></button>${K.slice(0,4).map(x=>`<button class="chip" data-a="kitapOku" data-k="${x}" ${dis}>📖 ${esc(KITAPLAR[x].ad)}<small>${KITAPLAR[x].gun} günde okunur</small></button>`).join('')}</div>${K.length?'':'<p class="note">📚 Okunacak kitabın yok; sahaftan alabilirsin.</p>'}`;}
 if(sek==='kabul'){const G=GL?GL.GL():[];return geri('','🕊 Elçi kabulü')+(G.length?GL.gelenHTML():'<p class="note">📭 Kapında bekleyen elçi yok.</p>')+`<div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evs159" data-k="yolla">🕊 Ulak gönder<small>lordlara ve tanıdıklara</small></button></div>`;}
 if(sek==='yolla')return geri('kabul','✉ Elçi yolla')+(window.__mk159?window.__mk159.mektupHTML():'');
 if(sek)return _py.apply(this,arguments);
 let h=window.__mk159.evHTML(S.sehir);let hr=0;try{hr=window.__as9.A9().hr.length;}catch(x){}const C=(S.cocuklar||[]).length;
 h+=`<div class="chips tilegrid"><button class="chip" data-a="krl" data-t="evs159" data-k="oda">🛋 Kendi odan<small>dinlen, vakit geçir, oku</small></button><button class="chip" data-a="krl" data-t="evs159" data-k="kabul">🕊 Elçi kabulü<small>${n?'📨 '+n+' yeni mektup':bekl?bekl+' cevap bekliyor':'mektuplar, elçiler'}</small></button>${S.es||C||hr?`<button class="chip" data-a="krl" data-t="evt160" data-k="harem">💍 Aile<small>${S.es?'eşin':''}${C?' · '+C+' çocuk':''}</small></button>`:''}<button class="chip" data-a="krl" data-t="evt160" data-k="defter">📜 Defter<small>hedefler, gelir-gider</small></button>${e.calisma?`<button class="chip" data-a="krl" data-t="evs159" data-k="calisma">🗄 Çalışma odası<small>para, tapular, kütüphane</small></button>`:''}</div>`;
 return h;};
/* çalışma odasında mektup/elçi düğmeleri yok (Elçi kabulü'nde) */
PANEL_EK.push({k:'evim',yer:'donustur',f:(k,h)=>{if(UI.evSek!=='calisma')return h;return h.replace(/<button class="chip" data-a="krl" data-t="evs159" data-k="(gelen|elci)">[\s\S]*?<\/button>/g,'').replace('Elçilerin buraya gelir.','Hesaplar, tapular ve kitaplar burada.');}});
/* sahne: kabul/yolla → çalışma sahnesi; oda → ev */
try{const B=BINALAR.find(b=>b.k==='evim');Object.defineProperty(B,'sahne',{get(){const s=UI&&UI.evSek;return ['calisma','para','tapu','elci','gelen','kabul','yolla'].includes(s)?'evcal':'ev';},configurable:true});}catch(e){}
/* ---- yasak dövüş bahsi: kazanç/kayıp açıkça ve sonuç ekranında ---- */
try{const _dk=duelloKapat;duelloKapat=function(){const d=S.duello;let st=0;try{const y=S.yeralti||{};if(d&&d.trn&&d.tip==='sokak'&&d.bitti&&y.trn113&&y.trn113.bahis)st=y.trn113.bahis;}catch(e){}
 const r=_dk.apply(this,arguments);
 try{if(st&&S.son){const fin=d.zafer&&d.rd>=2;S.son.chg=S.son.chg||[];
  if(fin){const m=(S.son.metin.match(/Bahisçi (\d+) akçe saydı/)||[])[1];if(m){S.son.metin=S.son.metin.replace(/ 🎲 Bahisçi \d+ akçe saydı\./,` 🎲 Bahsin tuttu! ${st} akçe yatırmıştın, bahisçi ${m} akçe saydı (net +${m-st}).`);S.son.chg.push([`🎲 Bahis +${m}`,true]);}}
  else if(!d.zafer){S.son.metin=S.son.metin.replace(/ 🎲 Yatırdığın \d+ akçe bahisçiye kaldı\./,` 🎲 Bahsi kaybettin: yatırdığın ${st} akçe bahisçide kaldı.`);S.son.chg.push([`🎲 Bahis −${st}`,false]);}
  else S.son.metin+=` 🎲 Bahsin (${st} akçe) finale kadar sürüyor.`;if(window.__sonkart&&S.panel!=='pazar')window.__sonkart.goster(S.son);}}catch(e){}return r;};}catch(e){}
/* ---- sonuç ekranı: alttaki yüzen yazı yerine ortada kart ---- */
const css=(document.createElement?document.createElement('style'):{});css.textContent=`#sonbar{display:none!important}
#sonkart{position:fixed;inset:0;z-index:80;display:flex;align-items:center;justify-content:center;background:rgba(6,4,2,.62);padding:18px;opacity:0;transition:opacity .2s}
#sonkart.on{opacity:1}
#sonkart .k{width:100%;max-width:380px;max-height:80vh;overflow:auto;background:linear-gradient(180deg,#3a2a18,#1c120a);border:1.5px solid #c9a24a;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.7);padding:14px 16px 12px;color:#f3e6c8;text-align:center}
#sonkart .bs{font-family:inherit;letter-spacing:.12em;font-size:12px;color:#e8c25a;text-transform:uppercase;margin-bottom:6px}
#sonkart .ik{font-size:34px;line-height:1;margin:2px 0 8px}
#sonkart .t{font-size:15.5px;line-height:1.45;text-align:left}
#sonkart .t p{margin:0 0 6px}
#sonkart .c{display:flex;flex-wrap:wrap;gap:5px;justify-content:center;margin:10px 0 4px}
#sonkart .c span{font-size:13px;padding:2px 10px;border-radius:12px;border:1px solid #6a5434;background:rgba(0,0,0,.25)}
#sonkart .c .up{color:#7fd18a;border-color:#3f7a4a}#sonkart .c .dn{color:#ff9d8e;border-color:#8a3a30}
#sonkart button{margin-top:10px;width:100%;padding:11px;border-radius:12px;border:0;background:#e8c25a;color:#2a1a08;font-weight:700;font-size:16px;font-family:inherit}`;if(document.head)document.head.appendChild(css);
let gos=null,ilk=true;const escH=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function kapat(){const b=document.getElementById('sonkart');if(b)b.remove();}
function goster(m){kapat();const txt=String(m.metin||'').trim();if(!txt)return;
 const ik=(txt.match(/^(\p{Extended_Pictographic}️?)/u)||[])[1]||'✦';const govde=txt.replace(/^(\p{Extended_Pictographic}️?)\s*/u,'');
 const par=govde.split(/\s+(?=\p{Extended_Pictographic})/u).map(p=>`<p>${escH(p)}</p>`).join('');
 const b=document.createElement('div');b.id='sonkart';b.innerHTML=`<div class="k"><div class="bs">❖ Sonuç</div><div class="ik">${ik}</div><div class="t">${par}</div>${(m.chg&&m.chg.length)?`<div class="c">${m.chg.map(([t,u])=>`<span class="${u?'up':'dn'}">${escH(t)}</span>`).join('')}</div>`:''}<button type="button">Tamam</button></div>`;
 b.querySelector('button').addEventListener('click',e=>{e.stopPropagation();kapat();});b.addEventListener('click',e=>{if(e.target===b)kapat();});
 document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));}
const _r=render;render=function(){const r=_r.apply(this,arguments);try{if(S&&S.konusma)kapat();if(ilk&&S&&S.ekran==='oyun'){ilk=false;gos=S.son;}if(S&&S.ekran==='oyun'&&!S.konusma&&S.son&&S.son!==gos){gos=S.son;
  const _t=String(S.son.metin||'').replace(/<[^>]+>/g,'').trim();
  const _onem=/evlen|düğün|öldü|ölüm|vefat|savaş|kuşatma|yenil|zafer|şampiyon|turnuvayı kazan|ihanet|yakalan|zindan|esir|yaralan|intikam|doğdu|bebek|terfi|vasal|fetih|ele geçir|ferman|sürgün|idam|kral|taht|miras|yemin|söylüyordu|anlattı|haber|duydun|dedikodu|fısıld|rivayet|konuşuyor|diyorlar|söylüyor|anlatıyor/i.test(_t);
  if(S.panel==='pazar'||(_t.length<=160&&!_onem)){toast(_t.length>130?_t.slice(0,128)+'…':_t);}else goster(S.son);}
 else if(!S||S.ekran!=='oyun')kapat();}catch(e){}return r;};
window.__sonkart={goster,kapat};
})();
/* 161c: ansiklopedi tek ekran — konu düğmeleri; uzun listeler kutucuk, dokununca ayrıntı */
(function(){
const IK=[[/Ekonomi/,'💰'],[/Şehir/,'🏙'],[/Mallar/,'📦'],[/Zırh/,'🛡'],[/Tarih \(/,'📜'],[/Tarihî/,'👑'],[/Dönemin/,'⭐'],[/Asker/,'⚔'],[/Lord/,'🏰'],[/Nam/,'🎖'],[/Medeniyet/,'🌍']];
const temiz=t=>t.replace(/^[\p{Extended_Pictographic}️\s]+/u,'').trim();
function bol(html){const d=document.createElement('div');d.innerHTML=html;const win=d.querySelector('.win');if(!win)return null;const h3=win.querySelector('h3');
 const kaynak=[...win.querySelectorAll('.sec')];const S_=[];let cur=null;
 kaynak.forEach(sec=>[...sec.children].forEach(el=>{if(el.tagName==='H4'){cur={bas:el.textContent.trim(),els:[]};S_.push(cur);}else if(cur)cur.els.push(el);}));
 return {h3:h3?h3.outerHTML:'<h3>❖ Ansiklopedi</h3>',S:S_};}
function ogeler(sec){const L=[];const pB=sec.els.filter(el=>el.tagName==='P'&&el.firstElementChild&&el.firstElementChild.tagName==='B');const pBok=pB.length>=6;sec.els.forEach(el=>{
 if(pBok&&pB.includes(el)){L.push({ad:el.firstElementChild.textContent.trim().slice(0,28),alt:'',det:el.outerHTML});return;}
 if(el.tagName==='DETAILS'){const s=el.querySelector('summary');const k=el.cloneNode(true);k.querySelector('summary').remove();L.push({ad:s?s.textContent.trim():'?',alt:'',det:k.innerHTML});}
 else if(el.tagName==='TABLE'&&el.style.display==='none'){}
 else if(el.tagName!=='TABLE'&&el.children.length>=8&&[...el.children].every(x=>x.tagName===el.children[0].tagName&&x.tagName!=='P')){[...el.children].forEach(x=>{const b=x.querySelector('b,strong');const ad=(b?b.textContent:x.textContent).trim().slice(0,28);L.push({ad,alt:'',det:x.outerHTML});});}
 else if(el.tagName==='TABLE'){const rows=[...el.querySelectorAll('tr')];const th=rows[0]&&rows[0].querySelector('th')?[...rows[0].children].map(x=>x.textContent.trim()):null;
  rows.slice(th?1:0).forEach(r=>{const c=[...r.children];if(!c.length)return;const ad=c[0].childNodes[0]?c[0].childNodes[0].textContent.trim():c[0].textContent.trim();
   L.push({ad,alt:c[1]?c[1].textContent.trim().slice(0,22):'',det:'<p class="note"><b>'+c[0].innerHTML+'</b></p>'+c.slice(1).map((x,i)=>`<p class="note">${th&&th[i+1]?'<b>'+th[i+1]+':</b> ':''}${x.innerHTML}</p>`).join('')});});}
 else L.push({duz:el.outerHTML});});return L;}
const _an=ansikHTML;ansikHTML=function(){const h=_an.apply(this,arguments);if(UI.sekme!=='ansik')return h;try{const B=bol(h);if(!B||!B.S.length)return h;
 const i=UI.ansSek;let o=`<div class="win ans161">${B.h3}`;
 if(i==null||!B.S[i]){o+=`<p class="note" style="margin:8px 10px">Ne öğrenmek istersin?</p><div class="chips tilegrid">${B.S.map((s,k)=>{const ik=(IK.find(([r])=>r.test(s.bas))||[0,'📖'])[1];return `<button class="chip" data-a="krl" data-t="an161" data-k="sek" data-n="${k}"><span class="ti">${ik}</span><b>${temiz(s.bas).replace(/\s*\(.*\)$/,'')}</b></button>`;}).join('')}</div>`;return o+'</div>';}
 const s=B.S[i],L=ogeler(s),duz=L.filter(x=>x.duz),og=L.filter(x=>!x.duz);
 o+=`<div class="lordalt"><button class="chip" data-a="krl" data-t="an161" data-k="sek" data-n="">←</button><b>${temiz(s.bas)}</b></div>`;
 if(og.length<=4){o+=`<div class="sec">${s.els.map(e=>e.outerHTML).join('')}</div>`;return o+'</div>';}
 const j=UI.ansDet;if(j!=null&&og[j]){o=o.replace(/<div class="lordalt">[\s\S]*<\/div>$/,'')+`<div class="lordalt"><button class="chip" data-a="krl" data-t="an161" data-k="det" data-n="${j}">←</button><b>${og[j].ad}</b></div><div class="sec ansdet">${og[j].det}</div>`;return o+'</div>';}
 if(duz.length)o+=`<div class="sec">${duz.map(x=>x.duz).join('')}</div>`;
 let idx=og.map((x,k)=>k);if(og.length>40){idx.sort((p,q)=>og[p].ad.localeCompare(og[q].ad,'tr'));const yar=Math.ceil(idx.length/2),G=[idx.slice(0,yar),idx.slice(yar)],g=UI.ansGrp?1:0;const har=L=>og[L[0]].ad[0]+'–'+og[L[L.length-1]].ad[0];
  o+=`<div class="chips tilegrid k2 ansgrp">${G.map((L,n)=>`<button class="chip ${n===g?'on':''}" data-a="krl" data-t="an161" data-k="grp" data-n="${n}">${har(L)}<small>${L.length} kayıt</small></button>`).join('')}</div>`;idx=G[g];}
 o+=`<div class="ansgrid ${idx.length>45?'g4':''}">${idx.map(k=>[og[k],k]).map(([x,k])=>`<button class="chip" data-a="krl" data-t="an161" data-k="det" data-n="${k}">${x.ad}${x.alt?`<small>${x.alt}</small>`:''}</button>`).join('')}</div>`;
 return o+'</div>';}catch(e){return h;}};
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='an161'){if(d.k==='grp'){UI.ansGrp=+d.n;render();return true;}if(d.k==='sek'){UI.ansGrp=0;UI.ansSek=d.n===''?null:+d.n;UI.ansDet=null;}else UI.ansDet=(UI.ansDet===+d.n)?null:+d.n;render();if(d.k==='sek')try{window.scrollTo(0,0);}catch(e){}return true;}return _kt.apply(this,arguments);};
{const _r=render;render=function(){if(UI&&UI.sekme!=='ansik'){UI.ansSek=null;UI.ansDet=null;}return _r.apply(this,arguments);};}
const c=(document.createElement?document.createElement('style'):{});c.textContent=`.ans161 .ansgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin:4px 8px}.ans161 .ansgrid .chip{margin:0;padding:5px 4px;font-size:12px;line-height:1.15;min-height:0;text-align:center;display:block}.ans161 .ansgrid .chip small{display:block;font-size:10.5px;opacity:.75}.ans161 .ansgrid.g4{grid-template-columns:repeat(4,1fr);gap:3px}.ans161 .ansgrid.g4 .chip{font-size:11px;padding:4px 2px}.ans161 .ansdet{margin:6px 8px}.ans161 .ansgrp{margin:2px 8px!important}.ans161 .ansgrp .chip{min-height:0!important;padding:5px!important}body.tekuzun #app .ans161 .sec[data-uzun],body.tekuzun #app .ans161 .sec [data-uzun]{display:revert!important}.ans161 .ansdet p{margin:2px 0}`;if(document.head)document.head.appendChild(c);
})();
/* 161d: geri/çıkış düğmeleri büyük ve parmakla rahat basılır */
(function(){const c=(document.createElement?document.createElement('style'):{});c.textContent=`body #app .win h3 .geri,body #app .geri,html body .geri{width:42px!important;height:42px!important;min-width:42px!important;font-size:24px!important;font-weight:700!important;border-width:1.5px!important;margin-right:6px!important}
body #app .win h3.sabit,body #app .win h3:has(.geri){display:flex!important;align-items:center!important;min-height:52px!important}
body #app .lordalt .chip{display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;line-height:1!important;min-height:42px!important;font-size:24px!important;font-weight:700!important;flex:0 0 56px!important;width:56px!important;max-width:56px!important}
body #app .chip.exit{min-height:44px!important;font-size:15px!important}`;if(document.head)document.head.appendChild(c);})();
/* 161e: kıskançlık — eşin başka kadınların mektuplarını görebilir, elçi/gece buluşması/harem yakalanması duyulur */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const es=()=>S.es?S.kisiler.find(x=>x.id===S.es):null;
const Q=()=>S.kis161=S.kis161||[];
const KIS={mektup:[['{ad} elinde açılmış bir mektupla seni karşıladı; yüzü bembeyaz.','Bu mektup kimden? “Seni özledim” diyor… Kimi özlüyor bu kadın, söyle bana!'],['{ad} sandığın üstüne bir mektup bırakmış, yanına da senin yüzüğünü.','Kâğıdın kokusu bile yabancı. Ben bu evde seni beklerken sen kimlere yazıyorsun?']],
 elci:[['{ad} kapıda bekliyordu; kollarını kavuşturmuş.','Elçin bu evden çıkıp başka kapılara gidiyormuş. Bütün mahalle biliyor da bir ben mi bilmiyorum?'],['{ad} sana bakmadan konuştu.','Mektup yazmayı ne çok seviyorsun… Bana tek satır yazmadığın yıllar oldu.']],
 gece:[['{ad} sabaha kadar uyumamış; mumun dibi erimiş.','Gece nerede olduğunu soran yok sanıyorsun, değil mi? Dedikodu benden önce eve geldi.'],['{ad} gözleri ağlamaktan şişmiş hâlde karşına dikildi.','Bir bekçi seni bir kadının bahçe kapısında görmüş. Yalan söyleme, yüzünden okunuyor!']],
 harem:[['{ad} sesini titreterek konuştu.','Sarayın kadınlarıyla mı? Başımızı keserler! Bu evi, beni, hiç mi düşünmedin?']]};
function kiskan(tur,d,ek){const k=es();if(!k)return;k.gonul=clamp((k.gonul||0)-d,0,100);const v=rnd(KIS[tur]);Q().push({anlat:v[0].replace('{ad}',k.ad)+(ek?' '+ek:''),soz:v[1],d,gun:S.gun});if(Q().length>3)S.kis161=Q().slice(-3);
 if(!(window.__evdeMi&&window.__evdeMi()&&S.ev2&&S.ev2.c===S.sehir))toast(`💔 ${k.ad} bir şeyler duymuş; eve gidince hesap soracak.`);}
window.__kis161=kiskan;
/* evde: bekleyen kıskançlık sahnesi */
const _r=render;render=function(){try{if(S&&S.ekran==='oyun'&&S.panel==='evim'&&!S.konusma&&!S.aktif&&Q().length&&S.ev2&&S.ev2.c===S.sehir){const k=es();const o=Q().shift();if(k&&o){S.konusma={anlat:o.anlat,soz:o.soz,chg:[[`💔 Gönül −${o.d} (${k.gonul}/100)`,false]],ad:k.ad,kim:'Eşin',p:{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'kizgin'}};S.son=null;}}}catch(e){}return _r.apply(this,arguments);};
/* 1) eve gelen mektuplar: eşin görebilir (sen evde değilken daha kolay) */
const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.ekran==='oyun'&&S.es&&S.ev2){const G=(window.__gl159?window.__gl159.GL():[]);const son=S.kisNo||0;
 G.forEach(g=>{if(g.no<=son||g.id===S.es||g.tip==='es')return;const evde=S.sehir===S.ev2.c;const sans=(evde?0.06:0.15)*(g.tur==='sitem'?1.5:1);/* 163: yumuşatıldı; 10 günde en çok bir kez */if(S.gun-(S.kisMek||-99)>=10&&Math.random()<sans){S.kisMek=S.gun;g.esGordu=true;kiskan('mektup',g.tur==='sitem'?7:4,`Mektup ${g.ad} imzalıydı.`);}});
 S.kisNo=G.reduce((m,g)=>Math.max(m,g.no||0),son);}}catch(e){}return r;};
/* 2) başka kadına elçi yollamak duyulabilir */
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(a==='krl'&&d&&d.t==='mk159'&&S.es){const n0=(S.mek159||[]).length;const r=_kt.apply(this,arguments);try{const L=S.mek159||[];if(L.length>n0){const m=L[L.length-1];if(m.id!==S.es&&Math.random()<0.1)kiskan('elci',4);}}catch(e){}return r;}return _kt.apply(this,arguments);};
/* 3) gece buluşması: yakalanırsan kesin, yakalanmasan da dedikodu çıkabilir */
const _ss=sohbetSec;sohbetSec=function(sec){const sh=S.sohbet;const k=sec==='gece'&&sh&&S.kisiler.find(x=>x.id===sh.id);const g0=k?k.gece:null;const r=_ss.apply(this,arguments);
 try{if(k&&S.es&&k.id!==S.es&&k.gece!==g0){const yak=S.konusma&&S.konusma.p&&S.konusma.p.ruh==='kizgin';if(yak)kiskan('gece',15);else if(Math.random()<0.15)kiskan('gece',10);}}catch(e){}return r;};
/* 4) saray hareminde yakalanmak eşinin kulağına gider */
{const _r2=render;render=function(){try{if(S&&S.es&&S.aw&&S.aw.sahne==='yakala'&&!S.aw.kis161){S.aw.kis161=1;kiskan('harem',12);}}catch(e){}return _r2.apply(this,arguments);};}
})();
/* 161f: huzurda yeni konular — seferler, hatıra, methiye, fıkra, görüş */
(function(){
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const T=()=>window.__t152;const Hz=()=>S.huz161=S.huz161||{};
const kal=(R,k,b)=>{const g=Hz()[R.id+':'+k];return g==null?0:Math.max(0,b-(S.gun-g));};
const CD={sefer:5,hatira:5,methiye:10,fikra:7,gorus:7};
const SEFER=['Sınır boylarından haber var: düşman kalelerini tahkim ediyor. Bahar gelince atlar çayıra, ordular yola çıkar.','Bir sefer, ambarı dolu olanın seferidir. Sen bana kılıç anlatma; un, arpa ve barut anlat.','Akıncılar karşı yakadan dil getirdi; düşman beyleri birbirine düşmüş. Fırsat kollayan kazanır.','Kale kuşatmak sabır ister. Ben hiçbir surun kendiliğinden yıkıldığını görmedim.','Bu yaz donanma denize çıkacak. Rüzgâr kimden yanaysa deniz de ondan yanadır.'];
const HATIRA=['Gençliğimde babam beni bir sancağa yollamıştı; ilk gece hiç uyumadım. Bir şehri yönetmek, bir orduyu yönetmekten zordur.','İlk savaşımda atım altımda vuruldu. O gün öğrendim: korkmayan yiğit yoktur, korkusunu saklayan vardır.','Hocam bana “Hükümdar en son yiyen, en son uyuyandır” derdi. Hâlâ kulağımda.','Bir zamanlar senin gibi yollarda dolaşmak isterdim. Taht bir kafes, evlat; altından da olsa kafes.'];
const METH_OK=['Sözlerin bal gibi; ama ölçülü. Dalkavuk değil, ehil birine benziyorsun.','Divan şairlerim bile böyle söyleyemezdi. Yazıcıya söyleyin, bu sözler kaydolsun.','Övgüyü severim, ama hak edildiğinde. Bugün hak ettiğimi düşünüyorum.'];
const METH_NO=['Bu kadar övgü… Benden ne istiyorsun? Dalkavukları sevmem.','Her gün yüz kişi bana bunu söylüyor. Yeni bir şey söyle ya da sus.'];
const FIK=[['Nasreddin Hoca’ya sormuşlar: “Dünyanın ortası neresi?” Eşeğinin ayağını göstermiş: “Tam burası; inanmazsan ölç.”','(Hükümdar kahkahayı bastı.) Divanda bunu anlatacağım; vezirlerim de ölçsün bakalım!'],['Bir köylü kadıya gitmiş: “Komşumun öküzü benim öküzümü süstü.” Kadı “Öküze ceza mı keselim?” demiş.','(Gülümsedi.) Benim kadılarım da bazen böyle hükümler veriyor, inan.'],['Bir yeniçeri çorba kazanını devirmiş; ağa sormuş “Ne oldu?” Yeniçeri: “Kazan değil ağam, kader devrildi.”','(Hükümdar güldü.) Kader devrilir, kazan yeniden kurulur. İyi anlattın.']];
const FIK_NO=['(Hükümdarın kaşları çatıldı.) Bu fıkrayı huzurumda bir daha anlatma.','(Kimse gülmedi.) Saray soytarısı mı oldun şimdi?'];
const GORUS=[['Bir sancakbeyi vergiyi zamanında yollamıyor ama sınırı iyi koruyor. Azledeyim mi?','Azletmeyin; vergiyi bir kâhyaya toplatın. Sınır bekçisi kolay bulunmaz.'],['Tüccarlar gümrüğün indirilmesini istiyor. Hazine ne der?','Gümrüğü biraz indirin; kervan çoğalır, hazine yine dolar.'],['Komşu hükümdar barış teklif ediyor ama sözüne güvenmiyorum.','Barışı kabul edin ama kaleleri tahkim edin. Söz kâğıtta, kale taştadır.'],['Kıtlık var; ambarları açayım mı, ordu için mi saklayayım?','Yarısını açın. Aç halk ordudan daha tehlikelidir.']];
const GOR_OK=['Doğru söyledin. Vezirlerim üç gündür bunu söyleyemedi.','Akıllıca. Seni bir gün divana çağırırım.'];const GOR_NO=['Hayır… Bu iş öyle olmaz. Ama fikrini söylemekten çekinmedin, bu iyi.','Bunu düşündüm, olmaz. Sen işini bil, ben işimi.'];
/* 163: hükümdarın sözleri kültürüne göre (Avrupa kralı “sancak” demesin) */
const KG=c=>{const k=SEHIR_KULTUR(c);return k==='osm'||k==='kir'?(k==='kir'?'kir':'osm'):k==='mos'?'mos':k==='saf'?'saf':'avr';};
const SEFER_K={avr:['Sınırdaki kontlar asker topluyor; bahar gelince paralı askerlerin ücretini kim öderse savaş onun olur.','Bir savaş, hazinesi dolu olanın savaşıdır. Bana kılıç anlatma; banker, barut ve ekmek anlat.','Casuslarım karşı tarafın soyluları arasında kavga olduğunu yazıyor. Fırsatı kollayan kazanır.','Kale kuşatmak sabır ister. Hiçbir surun kendiliğinden yıkıldığını görmedim.','Bu yaz kadırgalar denize çıkacak. Rüzgâr kimden yanaysa deniz de ondan yanadır.'],
 mos:['Bozkırdan Tatar akını haberi geldi; boyarlar sınır hatlarına adam yolluyor.','Kış uzun sürerse savaş da uzar. Ambarlar dolu olmadan sefere çıkılmaz.','Streltsi alayları talimde; tüfekleri iyi ama ücretleri geç kalıyor.','Batıdaki krallar topraklarımıza göz dikti. Kalelerin duvarı sağlam olmalı.'],
 saf:['Batı sınırında Osmanlı akıncıları görüldü; Kızılbaş süvarisi hazır bekliyor.','Bir sefer, ambarı dolu olanın seferidir. Atlarımızın arpası bol olsun.','Kuzeyden Özbek haberleri var; iki cephede birden savaşılmaz.','Tüfekli kullarımızı çoğaltıyoruz; süvari tek başına yetmiyor artık.'],
 kir:['Akına çıkmanın vakti yaklaşıyor; atlar besili, okçular hazır.','Moskof sınırında yeni palangalar yapılmış. Hızlı vurup geri çekilen kazanır.','Bozkırda savaş ambarla değil atla kazanılır; ama atın da yemi olmalı.','Padişah sefer emri gönderirse, kırk bin atlı ile yola çıkarız.'],
 osm:null};
const HATIRA_K={avr:['Gençliğimde babam beni bir kontluğa yollamıştı; ilk gece hiç uyumadım. Bir şehri yönetmek, bir orduyu yönetmekten zordur.','İlk turnuvamda mızrağım kırıldı, atım altımdan kaydı. O gün öğrendim: korkmayan şövalye yoktur, korkusunu saklayan vardır.','Hocam bana “Kral en son yiyen, en son uyuyandır” derdi. Hâlâ kulağımda.','Bir zamanlar senin gibi yollarda dolaşmak isterdim. Taç ağırdır, evlat; altından da olsa ağırdır.'],
 mos:['Gençliğimde babam beni sınır kalesine yolladı; kış öyle sertti ki nöbetçilerin sakalı donardı.','İlk savaşımda atım buzda kaydı. O gün öğrendim: bozkırda acele eden düşer.','Rahibim bana “Hükümdar en son yiyen, en son uyuyandır” derdi. Hâlâ kulağımda.','Taht bir kafes, evlat; altından da olsa kafes.'],
 saf:['Gençliğimde babam beni Herat’a vali yolladı; ilk gece hiç uyumadım. Bir şehri yönetmek, bir orduyu yönetmekten zordur.','İlk savaşımda atım altımda vuruldu. O gün öğrendim: korkmayan yiğit yoktur, korkusunu saklayan vardır.','Hocam bana Sadi’den beyitler okuturdu: “Âdem’in oğulları birbirinin uzvudur.” Hâlâ kulağımda.','Taht bir kafes, evlat; altından da olsa kafes.'],
 kir:['Gençliğimde ilk akınıma on beş yaşında çıktım; dönüşte atımı kaybettim, yayan geldim.','Babam derdi ki: “Han çadırdan çıkınca halkı gibi yaşar.” Hâlâ öyle yaşamaya çalışırım.','Bir zamanlar senin gibi bozkırda başıboş gezmek isterdim. Hanlık ağır bir yük, evlat.'],
 osm:null};
const FIK_K={avr:[['Till Eulenspiegel’e sormuşlar: “Şehre varmak ne kadar sürer?” “Yürü” demiş. Biraz yürüyünce bağırmış: “İki saat!” “Neden önce söylemedin?” “Ne hızla yürüdüğünü görmeden nasıl bilirim?”','(Kral güldü.) Bunu sarayımdaki teşrifatçılara anlatmalı; her şeyi önceden bildiklerini sanırlar!']],
 mos:[['Aptal İvan’a sormuşlar: “Neden sobanın üstünden hiç inmiyorsun?” “İnersem kim ısınacak?” demiş.','(Çar güldü.) Boyarlarımın yarısı da öyle; sobadan inmezler!']],saf:null,kir:null,osm:null};
const GSIZ={avr:'Bir kont',mos:'Bir voyvoda',saf:'Bir beylerbeyi',kir:'Bir mirza',osm:'Bir sancakbeyi'};
const kulSec=(K,c,def)=>{const L=K[KG(c)];return (L&&L.length)?L:def;};
function sahne(R,c,anlat,soz,chg,ruh){S.konusma={anlat,soz,chg,ad:R.ad,kim:R.unvan,p:{tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh}};S.son=null;}
PANEL_EK.push({k:'lord',yer:'son',f:()=>{try{const c=S.sehir,R=T()&&T().rulerOf(c);if(!R||(UI.sarSek||'huzur')!=='huzur'||nam()<R.nam)return '';const gir=nam()>=1||(S.kabulIzin&&S.kabulIzin[c]===S.gun);if(!gir)return '';const m=!!S.aktif;
 const B=[['sefer','⚔','Seferleri sor','bilgi + ilişki'],['hatira','📖','Gençliğini sor','hatıra dinle'],['methiye','🌹','Methiye söyle','hitabet; ya beğenir ya kızar'],['fikra','😄','Fıkra anlat','güldürürsen ilişki artar'],['gorus','🗣','Görüşünü söyle','siyaset; divan meselesi']];
 return `<div class="chips tilegrid huzek">${B.map(([k,i,a,s])=>{const w=kal(R,k,CD[k]);return `<button class="chip" data-a="krl" data-t="hz161" data-k="${k}" ${m||w?'disabled':''}>${i} ${a}<small>${w?w+' gün sonra':s}</small></button>`;}).join('')}</div>`;}catch(e){return '';}}});
const _kt=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='hz161'))return _kt.apply(this,arguments);
 const c=S.sehir,R=T()&&T().rulerOf(c),k=d.k;if(!R||S.aktif||nam()<R.nam||kal(R,k,CD[k]))return true;const L=S.lordIliski=S.lordIliski||{};const p=snap();Hz()[R.id+':'+k]=S.gun;
 const il=n=>{L[c]=clamp((L[c]||0)+n,0,100);return [`🤝 İlişki ${n>=0?'+':''}${n} (${L[c]})`,n>=0];};
 const hit=(S.beceri.hitabet||0),sy=(S.beceri.siyaset||0);
 if(k==='sefer'){kazan('bilgi',3);const x=il(2);sahne(R,c,`${R.ad} haritanın başına geçip seferlerden söz açtı.`,rnd(kulSec(SEFER_K,c,SEFER)),fark(p).concat([x]),'notr');}
 else if(k==='hatira'){const x=il(3);sahne(R,c,`${R.ad} bir an sustu, sonra eski günlere daldı.`,rnd(kulSec(HATIRA_K,c,HATIRA)),fark(p).concat([x]),'mutlu');}
 else if(k==='methiye'){const ok=Math.random()<Math.min(.9,.4+hit/400);kazan('hitabet',ok?4:2);if(ok)itibarEkle(10);const x=il(ok?6:-3);sahne(R,c,ok?'Sözlerini ölçüp biçerek hükümdarı övdün; divanda bir fısıltı dolaştı.':'Övgülerin biraz fazla kaçtı; vezirler birbirine baktı.',rnd(ok?METH_OK:METH_NO),fark(p).concat([x]),ok?'mutlu':'kizgin');}
 else if(k==='fikra'){const ok=Math.random()<Math.min(.85,.35+hit/500);const f=rnd(kulSec(FIK_K,c,FIK));kazan('hitabet',ok?3:1);const x=il(ok?5:-2);sahne(R,c,'Bir fıkra anlattın: '+f[0],ok?f[1]:rnd(FIK_NO),fark(p).concat([x]),ok?'mutlu':'kizgin');}
 else if(k==='gorus'){const g=rnd(GORUS).slice();g[0]=g[0].replace('Bir sancakbeyi',GSIZ[KG(c)]);const ok=Math.random()<Math.min(.9,.3+sy/300);kazan('siyaset',ok?5:2);const x=il(ok?7:-2);sahne(R,c,`${R.ad} sordu: “${g[0]}” Sen dedin ki: “${g[1]}”`,rnd(ok?GOR_OK:GOR_NO).replace('Vezirlerim',{avr:'Danışmanlarım',mos:'Boyarlarım',saf:'Vezirlerim',kir:'Beylerim',osm:'Vezirlerim'}[KG(c)]).replace('divana',{avr:'meclisime',mos:'dumaya',saf:'divana',kir:'kurultaya',osm:'divana'}[KG(c)]),fark(p).concat([x]),ok?'mutlu':'notr');}
 kaydet();render();return true;};
})();
/* 161g: büyümüş vâris yoksa küçük çocuk tahta geçer; 16 yaşına kadar naib (vekil) yönetir — soy sırf çocuklar küçük diye tükenmesin */
(function(){
const _v=varisler;varisler=function(){const r=_v.apply(this,arguments);if(r.length||!S||!S.olum)return r;
 return (S.cocuklar||[]).filter(c=>c&&c.dogum!=null).slice().sort((a,b)=>a.dogum-b.dogum).map(c=>Object.assign({},c,{kucuk:true}));};
const _vs=varisSec;varisSec=function(i){const V=varisler(),c=V[i];const kucuk=c&&c.kucuk;const y=c?Math.floor((S.gun-c.dogum)/365):0;
 const r=_vs.apply(this,arguments);
 if(r&&kucuk&&y<16){const n=Math.max(1,(16-y)*365-((S.gun-c.dogum)%365));S.naib161={bas:S.gun,y};gunlukYaz(`${S.ad} ${y} yaşında tahta geçti; ${16-y} yıl boyunca naib yönetecek.`);
  setTimeout(()=>{try{if(!S.aktif)isBaslat({tur:'naib',gun:n,sure:Math.min(8,2+n/1500)});}catch(e){}},0);
  return r+` Henüz ${y} yaşında; 16 yaşına gelene dek sadık bir naib işleri yürütecek.`;}
 return r;};
const _b=bitir;bitir=function(){const a=S.aktif;if(a&&a.tur==='naib'){S.aktif=null;const N=S.naib161||{};S.naib161=null;
  S.son={metin:`👶 Naiplik yılları bitti. ${S.ad} artık 16 yaşında; sancağı kendi eline aldı. Naib, ${Math.round((S.gun-(N.bas||S.gun))/365)} yıl boyunca işleri yürüttü.`,chg:fark(a.prev)};kaydet();render();return;}
 return _b.apply(this,arguments);};
/* ölüm ekranında küçük vârisler için not */
try{const _oh=olumHTML;olumHTML=function(){let h=_oh.apply(this,arguments);try{if(!_v().length&&(S.cocuklar||[]).length)h=h.replace(/(mirası devralsın<small>)(\d+) yaşında\./g,'$1$2 yaşında · 16 yaşına dek naib yönetir.');}catch(e){}return h;};}catch(e){}
})();
/* 162b: hikâye zinciri — sıradaki kişi nerede bekliyorsa hedef şeridi orayı söyler; her şey handa tetiklenmesin */
(function(){const Z0=window.__z149;if(!Z0)return;const ZN=Z0.ZINCIR,ZY=()=>S&&S.zincir;const pn=()=>S.panel||'';
 const bul=id=>ZN.find(s=>s.id===id)||{};
 const dinlenYeri=()=>{try{const L=mekanlar(S.sehir);return L.find(m=>m.tur!=='ibadet')||L[0];}catch(e){return {ad:'Mekân',tur:'hamam'};}};
 const trnKatildi=()=>Object.keys(S.turnuvaKatil||{}).length>0||!!(S.turnuva&&S.turnuva.c);
 /* yerler */
 bul('han0').yer=()=> 'Han';bul('pazar').yer=()=>'Han';bul('arena').yer=()=>'Pazar';
 const T=bul('tuccar');T.baslik='Meydanda · Tuzlu bir tanıdık';T.loc=()=>pn()==='pazar'||pn()==='arena';T.yer=()=>'Pazar';
 bul('demirci').yer=()=>'Tüccar';bul('arka').yer=()=>'Demirci';bul('hamam').yer=()=>'Arka sokaklar';bul('hoca').yer=()=>dinlenYeri().ad;bul('lonca').yer=()=>'Tüccar';
 const H=bul('harita');H.baslik='Pazarda · Şehrin dışı';H.loc=()=>pn()==='pazar'||pn()==='han';H.yer=()=>'Pazar';
 const Sr=bul('saray');Sr.baslik='Pazarda · Saraydan davet';Sr.loc=()=>pn()==='pazar'||pn()==='arena';Sr.yer=()=>'Pazar';
 /* bu adımın işi bitti mi? bittiyse ne beklenir */
 bul('han0').tamam=()=>(S.gorevler||[]).length>0;
 bul('pazar').tamam=()=>((S.say||{}).sat||0)>0||((S.say||{}).al||0)>0;
 const A=bul('arena');A.tamam=trnKatildi;A.bekle='Turnuvaya adını yazdırdın; turnuvayı sonuna kadar götür.';
 bul('arka').tamam=()=>(ZY().duel||0)>=1;
 bul('lonca').tamam=()=>(S.kervanlar||[]).length>0||(S.atolyeler||[]).length>0;
 bul('harita').tamam=()=>!!ZY().dunya;
 const Hc=bul('hoca');Hc.tamam=()=>!!ZY().sahaf;Hc.bekle='Sahafa göz attın; kitapların cebinde.';
 bul('lonca').bekle='Atölyen ya da kervanın işliyor.';bul('harita').bekle=()=>nam()>=1?'Dünyayı gördün. Birkaç gün içinde saraydan haber gelecek.':'Dünyayı gördün. Şimdi adını duyur: Nam “Tanınan” ol.';bul('arka').bekle='Arka sokakta kan döktün; biraz soluklan.';
 const _r=render;render=function(){try{const Z=ZY();if(Z&&S.mod==='dunya')Z.dunya=1;if(Z&&S.panel==='tuccar'&&UI.tucSek==='sahaf')Z.sahaf=1;}catch(e){}return _r.apply(this,arguments);};
 const _ah=aktifHedef;aktifHedef=function(){const Z=ZY();if(!Z||Z.adim<1||Z.adim>ZN.length)return _ah.apply(this,arguments);
  const s=ZN[Z.adim-1],N=ZN[Z.adim];
  try{if(N){let nc=false;try{nc=N.cond();}catch(e){}if(nc&&!N.loc()){const k=N.kisi();return {i:'📍',m:`Uğra: ${N.yer?N.yer():'Han'}`,ip:`${k.ad} (${k.rol}) seni orada bekliyor.`};}}
   if(s&&s.tamam&&s.tamam()){const k=N?N.kisi():null;return {i:'⏳',m:(typeof s.bekle==='function'?s.bekle():s.bekle)||'Bu iş tamam.',ip:N?`Sonra ${N.yer?N.yer():'handa'} tarafında ${k.rol.toLowerCase()} biri seni arayacak.`:''};}}catch(e){}
  return _ah.apply(this,arguments);};
})();
/* 163: aile işleri yalnız evde — karakter ekranında aile yalnız bilgi olarak görünür */
(function(){const _a=aileHTML;aileHTML=function(){let h=_a.apply(this,arguments);if(UI.sekme==='harem')return h;
 const once=h;h=h.replace(/<button class="chip" data-a="krl" data-t="(zs158|es161)"[^>]*>[\s\S]*?<\/button>/g,'');
 if(h!==once){h=h.replace(/<div class="chips[^"]*">\s*<\/div>/g,'');h+=`<p class="note">🏠 Eşinle ve çocuklarınla ilgili işler evinde: Şehir › 🏠 Evin › 💍 Aile.</p>`;}
 return h;};})();
