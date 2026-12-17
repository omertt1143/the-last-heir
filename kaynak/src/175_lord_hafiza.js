/* ================= ADIM 175: LORD İLİŞKİLERİ — lordlar hatırlar, huyları vardır, sana ulak yollar =================
   • Her lordun iki huyu var (Cömert, Onurlu, Hilekâr, Gaddar, Merhametli, Şakacı, Kibirli, Dindar). Huyu tepkisini ve sözünü değiştirir.
   • Lord, ilişkini değiştiren her şeyi hatırlar ("Hatırladıkları"); huzurda görünür.
   • Lordlar kendiliğinden ulak yollar: eşkıya temizliği, borç isteği, ziyafet daveti, ticaret izni, gözdağı.
     Kabul ya da ret: her seçimin sonucu var. Hiçbiri seni bir yere götürmez; gitmek senin elinde. */
(function(){
if(typeof window==='undefined'||window.__lh175||typeof gorevBitir!=='function')return;window.__lh175=1;
const gfn=ad=>{try{return (0,eval)('typeof '+ad+'==="function"?'+ad+':null');}catch(e){return null;}};
function bagla(ad,fab){const f=gfn(ad);if(!f)return;window.__lhTmp=fab(f);try{(0,eval)(ad+'=window.__lhTmp');}catch(e){}}
let _sd=31337;const R=()=>{_sd=(_sd+0x6D2B79F5)>>>0;let t=_sd;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};
const pick=a=>a[Math.floor(R()*a.length)];
const Q=()=>{S.lh175=S.lh175||{m:{},q:[],son:0,ls:{},borc:[],dvt:{},izin:{}};const D=S.lh175;['m','ls','dvt','izin'].forEach(k=>D[k]=D[k]||{});D.q=D.q||[];D.borc=D.borc||[];return D;};
const LI=()=>S.lordIliski=S.lordIliski||{};
const ilEkle=(c,n)=>{const L=LI();L[c]=clamp((L[c]||0)+n,-100,100);};
/* ---- huylar ---- */
const HUY={comert:{ad:'Cömert',ik:'💰'},onurlu:{ad:'Onurlu',ik:'⚖'},hilekar:{ad:'Hilekâr',ik:'🦊'},gaddar:{ad:'Gaddar',ik:'🗡'},merhamet:{ad:'Merhametli',ik:'🕊'},sakaci:{ad:'Şakacı',ik:'😄'},kibirli:{ad:'Kibirli',ik:'👑'},dindar:{ad:'Dindar',ik:'📿'}};
const ZIT={comert:'hilekar',hilekar:'onurlu',onurlu:'hilekar',gaddar:'merhamet',merhamet:'gaddar',sakaci:'kibirli',kibirli:'sakaci',dindar:''};
function hs(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function lad(c){try{const r=window.__t152&&window.__t152.rulerOf(c);if(r)return r.ad;}catch(e){}return (S.lordAd&&S.lordAd[c])||(CITY_EK[c]||{}).lord||'Bey';}
function lunvan(c){try{const r=window.__t152&&window.__t152.rulerOf(c);if(r)return r.unvan;}catch(e){}return (S.unvanAd&&S.unvanAd[c])||(CITY_EK[c]||{}).unvan||'Bey';}
function huylar(c){const K=Object.keys(HUY),h=hs(lad(c)+'|'+c),a=K[h%K.length];let b=K[(h>>>8)%K.length];if(b===a||ZIT[a]===b)b=K[(K.indexOf(a)+3)%K.length];if(ZIT[a]===b)b='dindar';return [a,b];}
const huyVar=(c,k)=>huylar(c).includes(k);
/* ---- hafıza ---- */
function hat(c,t,d){const D=Q();const L=D.m[c]=D.m[c]||[];L.unshift({g:S.gun,t,d:d||0});D.m[c]=L.slice(0,8);}
let sonTik={t:0,m:''};
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('button');if(!b||b.closest('#lh175ov'))return;let m=(b.childNodes[0]&&b.childNodes[0].textContent||b.textContent||'').trim();if(m.length>42)m=m.slice(0,40)+'…';if(m.length>2)sonTik={t:Date.now(),m};}catch(e){}},true);
function izle(){try{const D=Q(),L=LI();Object.keys(L).forEach(c=>{if(D.ls[c]===undefined){D.ls[c]=L[c]||0;return;}const o=D.ls[c]||0,n=L[c]||0,d=n-o;if(d&&Math.abs(d)>=2&&CITIES[c]){const ne=Date.now()-sonTik.t<4000&&sonTik.m?sonTik.m:(d>0?'Hakkında iyi şeyler duydu':'Hakkında kötü şeyler duydu');const son=(D.m[c]||[])[0];if(!(son&&son.g===S.gun&&son.oto&&son.t.indexOf(ne)===0))hat(c,`${ne} (${d>0?'+':''}${d})`,d),(D.m[c][0].oto=1);}D.ls[c]=n;});}catch(e){}}
/* gaddar idamı sever, merhametli nefret eder (esir idamı ilişkiyi −5 yapar; huya göre düzelt) */
/* ---- ulak teklifleri ---- */
const SOZ={
 sel:{comert:'Sofram da kesem de dostlarıma açıktır.',onurlu:'Sözünü tutan adamı unutmam.',hilekar:'Senin gibi becerikli birine her zaman işim düşer…',gaddar:'Bana iyi hizmet edenler kazanır; diğerlerini kargalar.',merhamet:'Halkımın derdi benim derdimdir.',sakaci:'Hâlâ kafan omuzlarında mı? Güzel, bir işim var!',kibirli:'Huzuruma yazılmana izin veriyorum.',dindar:'Allah’ın selamı üzerine olsun.'}};
const sel=c=>{const h=huylar(c)[0];return SOZ.sel[h]||'';};
function komsuKara(c){try{return komsular(c).filter(k=>!(typeof DENIZ_YOL!=='undefined'&&DENIZ_YOL.includes(yolAnahtar(c,k))));}catch(e){return [];}}
function teklifUret(){const D=Q(),L=LI(),T=Object.keys(L).filter(c=>CITIES[c]&&(!S.mulk||!S.mulk[c])&&(typeof sahipOf!=='function'||sahipOf(c)!=='oyuncu')&&!(D.son175&&D.son175[c]>S.gun-30));
 if(!T.length)return null;const c=pick(T),il=L[c]||0,b=(CITY_EK[c]||{}).b||2;const H=huylar(c);const sec=[];
 const neg=(D.m[c]||[]).filter(x=>x.d<0).length;
 if(il<=3&&neg>=2)sec.push('tehdit');
 if(il>=5&&S.gorevler.length<MAX_GOREV&&komsuKara(c).length)sec.push('eskiya','eskiya');
 if(il>=10)sec.push('borc');
 if(il>=15)sec.push('ziyafet');
 if(il>=40&&!(D.izin[c]>S.gun))sec.push('izin');
 if(!sec.length)return null;const tur=pick(sec);
 const x={c,tur,ad:lad(c),unvan:lunvan(c),huy:H};
 if(tur==='eskiya'){const k=pick(komsuKara(c));x.k=k;x.sayi=Math.max(12,Math.round((typeof orduSay==='function'?orduSay():10)*(0.6+R()*0.5))+Math.round(b*3));x.odul=Math.round((120+b*60)*(huyVar(c,'comert')?1.4:1)/10)*10;
  x.metin=`${CITIES[k].ad} yolunda eşkıya peydahlandı; ${x.sayi} kişi kadarlarmış. Kervanlarım geçemiyor. O yolu temizlersen ${x.odul} akçe ve dostluğum senin.`;}
 if(tur==='borc'){x.amt=Math.round(Math.min(1500,250+b*150)/50)*50;x.geri=Math.round(x.amt*1.2);
  x.metin=`Hazinem bu ay sıkışık; askerin ulufesi gecikti. Bana ${fmt(x.amt)} akçe ödünç verirsen otuz gün sonra ${fmt(x.geri)} olarak geri öderim.${huyVar(c,'hilekar')?' Sözüm söz… elbette.':''}`;}
 if(tur==='ziyafet'){x.metin=`${CITIES[c].ad} sarayında ziyafet veriyorum. On iki gün içinde yolun düşerse soframa buyur; seni ileri gelenlerle tanıştırırım.`;}
 if(tur==='izin'){x.metin=`Bana çok iyilik ettin. ${CITIES[c].ad} çarşısında altmış gün boyunca senden bac alınmayacak; tüccarlarıma da söyledim.`;}
 if(tur==='tehdit'){x.metin=`Yaptıklarını duydum. ${CITIES[c].ad} topraklarında bir daha adını duymayayım. Ya gönlümü alırsın ya da yolların kapanır.`;}
 return x;}
function gunluk(){const D=Q();if(!S||S.ekran!=='oyun')return;
 /* borç ödemeleri */
 D.borc=D.borc.filter(x=>{if(S.gun<x.vade)return true;if(x.kac){hat(x.c,`Borcunu ödemedi (${fmt(x.amt)} akçe)`,-1);try{toast(`🦊 ${lad(x.c)} borcunu ödemedi. "Hazine boş, sonra" diyor.`);gunlukYaz(`${lad(x.c)} ${fmt(x.amt)} akçelik borcunu ödemedi.`);}catch(e){}D.alacak=D.alacak||{};D.alacak[x.c]=(D.alacak[x.c]||0)+x.amt;}
  else{S.para+=x.geri;ilEkle(x.c,4);hat(x.c,`Borcunu faiziyle ödedi; sana güveni arttı (+4)`,4);try{toast(`💰 ${lad(x.c)} borcunu ödedi: +${fmt(x.geri)} akçe.`);}catch(e){}}return false;});
 Object.keys(D.dvt).forEach(c=>{if(D.dvt[c]<S.gun){delete D.dvt[c];if(!huyVar(c,'sakaci')){ilEkle(c,-3);hat(c,'Ziyafetine gelmedin (−3)',-3);}}});
 if(D.q.length||S.gun-(D.son||0)<9||R()>1/7)return;const x=teklifUret();if(!x)return;D.son=S.gun;D.son175=D.son175||{};D.son175[x.c]=S.gun;D.q.push(x);}
bagla('gunIsle',f=>function(){const r=f.apply(this,arguments);try{gunluk();}catch(e){if(window.console)console.error('lh175',e);}return r;});
/* ---- kart ---- */
function bosMu(){return S&&S.ekran==='oyun'&&!S.aktif&&!S.savas&&!S.duello&&!S.enc&&!S.konusma&&!S.huzur&&!S.sohbet&&!S.tanis&&!S.dugun&&!S.ikna&&!S.son&&!S.hikayeKart&&!document.getElementById('o173ov')&&!document.getElementById('np169k');}
function por(c){try{if(typeof portre==='function')return portre({tip:'lord',kul:(typeof SEHIR_KULTUR==='function'?SEHIR_KULTUR(c):'osm'),seed:c+'lord',ruh:'notr'});}catch(e){}return '<div style="font-size:42px">👑</div>';}
function kartHTML(x){const H=x.huy.map(k=>`<span class="lhh">${HUY[k].ik} ${HUY[k].ad}</span>`).join('');let dg='';
 const btn=(k,t,s,dis)=>`<button class="lhb${k==='kabul'?' ana':''}" data-lh175="${k}" ${dis?'disabled':''}>${t}<small>${s}</small></button>`;
 if(x.tur==='eskiya')dg=btn('kabul','⚔ Kabul et',`Görev olur · çete haritada ❗`)+btn('ret','Reddet','ilişki −2');
 if(x.tur==='borc')dg=btn('kabul',`💰 ${fmt(x.amt)} akçe ver`,S.para<x.amt?'paran yetmez':`30 gün sonra ${fmt(x.geri)}`,S.para<x.amt)+btn('ret','Kibarca reddet','ilişki −4');
 if(x.tur==='ziyafet')dg=btn('kabul','🍷 Gelirim',`12 gün içinde ${CITIES[x.c].ad}`)+btn('ret','Mazeret bildir','ilişki −1');
 if(x.tur==='izin')dg=btn('kabul','🤝 Teşekkür et','çarşıda bac yok · 60 gün');
 if(x.tur==='tehdit')dg=btn('kabul','🙇 Gönlünü al',S.para<150?'paran yetmez':'150 akçe armağan · ilişki +6',S.para<150)+btn('ret','Umursama','korku +2 · ilişki −3');
 const m=(Q().m[x.c]||[]).slice(0,2);
 return `<div class="k"><div class="lhust">🕊 Ulak geldi</div><div class="lhbas"><div class="lhp">${por(x.c)}</div><div><b>${esc(x.ad)}</b><small>${esc(x.unvan)} · ${esc(CITIES[x.c].ad)} · 🤝 ${(LI()[x.c]||0)}</small><div>${H}</div></div></div>
 <p class="lhm">“${esc(sel(x.c))} ${esc(x.metin)}”</p>${m.length?`<p class="lhn">🧠 Hatırladıkları: ${m.map(z=>esc(z.t)).join(' · ')}</p>`:''}<div class="lhbt">${dg}</div></div>`;}
function goster(){if(document.getElementById('lh175ov'))return;const D=Q();if(!D.q.length||!bosMu())return;const x=D.q[0];const o=document.createElement('div');o.id='lh175ov';o.innerHTML=kartHTML(x);document.body.appendChild(o);}
function kapat(){const o=document.getElementById('lh175ov');if(o)o.remove();}
function sec(k){const D=Q(),x=D.q.shift();kapat();if(!x)return;const c=x.c,ad=x.ad;let m='',chg=[];
 const kib=huyVar(c,'kibirli')?1.5:1;
 if(x.tur==='eskiya'){if(k==='kabul'){const g={id:'g'+S.gun+'_lh'+Math.floor(R()*1e6),tur:'haydut',veren:ad,sehir:c,yol:[c,x.k],sayi:x.sayi,odul:x.odul,itibar:30,sure:30,son:S.gun+30,bas:S.gun,metin:`${ad} için ${CITIES[x.k].ad} yolundaki eşkıyayı temizle. Yolda karşına çıkacaklar.`,lh175:c};S.gorevler.push(g);try{window.__dg172&&window.__dg172.ceteKur(g);}catch(e){}hat(c,'Eşkıya işini üstlendi',0);m=`Ulağa mühürlü cevabını verdin. ${ad}: "Bekliyorum."`;chg=[['📜 Yeni görev: '+CITIES[x.k].ad+' yolu',true]];}
  else{const d=-Math.round(2*kib);ilEkle(c,d);hat(c,`Eşkıya işini reddetti (${d})`,d);m='Ulak cevabını alıp döndü.';chg=[[`🤝 ${ad} ${d}`,false]];}}
 if(x.tur==='borc'){if(k==='kabul'&&S.para>=x.amt){S.para-=x.amt;const kac=huyVar(c,'hilekar')&&R()<0.45;D.borc.push({c,amt:x.amt,geri:x.geri,vade:S.gun+30,kac});ilEkle(c,6);hat(c,`Darda kaldığında ${fmt(x.amt)} akçe ödünç verdin (+6)`,6);m=`Keseyi ulağa teslim ettin. ${ad} otuz gün sonra ödeyecek.`;chg=[[`💰 −${fmt(x.amt)} akçe`,false],[`🤝 ${ad} +6`,true]];}
  else{const d=-Math.round(4*kib);ilEkle(c,d);hat(c,`Borç istedi, vermedin (${d})`,d);m='Kesen kapalı kaldı.';chg=[[`🤝 ${ad} ${d}`,false]];}}
 if(x.tur==='ziyafet'){if(k==='kabul'){D.dvt[c]=S.gun+12;hat(c,'Ziyafet davetini kabul etti',0);if(S.sehir===c){setTimeout(()=>ziyafet(c),400);return;}m=`Davet mektubunu sakladın. ${CITIES[c].ad} yolun düşerse sofrada yerin hazır.`;chg=[['🍷 Davet: 12 gün',true]];}
  else{ilEkle(c,-1);hat(c,'Davetine mazeret bildirdi (−1)',-1);m='Mazeretini yazdın.';chg=[[`🤝 ${ad} −1`,false]];}}
 if(x.tur==='izin'){D.izin[c]=S.gun+60;ilEkle(c,2);hat(c,'Ticaret izni verdi',2);m=`${CITIES[c].ad} çarşısında 60 gün bac ödemeyeceksin.`;chg=[['⚖ Alım-satım farkı daha az',true]];}
 if(x.tur==='tehdit'){if(k==='kabul'&&S.para>=150){S.para-=150;ilEkle(c,6);hat(c,'Armağan yollayıp gönlünü aldı (+6)',6);m=`Armağanını yolladın. ${ad}: "Bu seferlik…"`;chg=[['💰 −150 akçe',false],[`🤝 ${ad} +6`,true]];}
  else{ilEkle(c,-3);try{korkuEkle(2);}catch(e){}hat(c,'Gözdağını umursamadı (−3)',-3);m='Ulağı eli boş gönderdin.';chg=[[`🤝 ${ad} −3`,false],['😨 Korku +2',true]];}}
 D.ls[c]=LI()[c]||0;S.son={metin:m,chg,_ks:true};try{kaydet();}catch(e){}render();}
function ziyafet(c){const D=Q();delete D.dvt[c];const ad=lad(c);const com=huyVar(c,'comert'),sak=huyVar(c,'sakaci');
 ilEkle(c,8);try{kazan('hitabet',4);}catch(e){}let chg=[[`🤝 ${ad} +8`,true],['🗣 Hitabet +4',true]];if(com){S.para+=150;chg.push(['💰 +150 akçe armağan',true]);}else{try{itibarEkle(10);}catch(e){}chg.push(['⭐ İtibar +10',true]);}
 hat(c,'Ziyafetine geldi, sofrasında oturdu (+8)',8);D.ls[c]=LI()[c]||0;
 S.son={metin:`${ad} seni sofranın başına oturttu. ${sak?'Gece boyu kahkahalar eksik olmadı; '+ad+' senin hikâyelerine katıla katıla güldü.':'Kuzu çevirme, pilav ve şerbet geldi; ileri gelenler seni merakla dinledi.'} ${com?'Kalkarken eline bir kese tutuşturdu.':'Adın sarayda konuşulur oldu.'}`,chg,_ks:true};try{kaydet();}catch(e){}render();}
/* ziyafet: davetli şehre varınca */
bagla('bitir',f=>function(){const r=f.apply(this,arguments);try{const D=Q();if(D.dvt[S.sehir]&&!S.aktif)setTimeout(()=>{try{if(D.dvt[S.sehir]&&!S.aktif&&!S.enc&&!S.savas)ziyafet(S.sehir);}catch(e){}},900);}catch(e){}return r;});
/* eşkıya görevi bitince ek dostluk */
bagla('gorevBitir',f=>function(g){const r=f.apply(this,arguments);try{if(g&&g.lh175){const c=g.lh175,n=huyVar(c,'onurlu')?12:8;ilEkle(c,n);hat(c,`Yolunu eşkıyadan temizledin (+${n+8})`,n+8);Q().ls[c]=LI()[c]||0;}}catch(e){}return r;});
/* ticaret izni: alım-satım farkı */
bagla('marj',f=>function(){const v=f.apply(this,arguments);try{const D=Q();if(D.izin[S.sehir]>S.gun)return Math.max(0.01,v-0.012);}catch(e){}return v;});
/* esir idamı: gaddar sever, merhametli kızar */
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{try{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-a="esir"][data-k="idam"]');if(!b)return;const c=S.sehir;setTimeout(()=>{try{if(huyVar(c,'gaddar')){ilEkle(c,8);hat(c,'Esirleri idam ettirdi; bunu beğendi (+3)',3);}else if(huyVar(c,'merhamet')){ilEkle(c,-5);hat(c,'Esirleri idam ettirdi; affetmedi (−10)',-10);}Q().ls[c]=LI()[c]||0;}catch(e){}},50);}catch(e){}},true);
/* render: hafızayı izle, ulak kartını göster */
bagla('render',f=>function(){const r=f.apply(this,arguments);try{if(S&&S.ekran==='oyun'){izle();huzurYerles();setTimeout(goster,250);}}catch(e){}return r;});
if(typeof document!=='undefined'&&document.body&&document.addEventListener)document.addEventListener('click',ev=>{const b=ev.target&&ev.target.closest&&ev.target.closest('[data-lh175]');if(!b)return;ev.stopPropagation();ev.preventDefault();if(b.disabled)return;try{sec(b.dataset.lh175);}catch(e){if(window.console)console.error(e);}},true);
/* ---- huzurda: huyları ve hatırladıkları ---- */
function huzurBlok(){const c=S.sehir;if(!CITIES[c])return '';const H=huylar(c),M=(Q().m[c]||[]).slice(0,3);const D=Q();
 const ek=[];if(D.izin[c]>S.gun)ek.push(`⚖ Ticaret izni: ${D.izin[c]-S.gun} gün`);if(D.dvt[c])ek.push('🍷 Ziyafet davetlisisin');const al=(D.alacak||{})[c];if(al)ek.push(`🦊 Sana ${fmt(al)} akçe borcu var`);const bk=D.borc.find(x=>x.c===c);if(bk)ek.push(`💰 Borcunu ${Math.max(0,bk.vade-S.gun)} gün sonra ödeyecek`);
 return `<div class="lhz"><div>${H.map(k=>`<span class="lhh">${HUY[k].ik} ${HUY[k].ad}</span>`).join('')}${ek.map(x=>`<span class="lhh e">${x}</span>`).join('')}</div>${M.length?`<p>🧠 ${M.map(z=>esc(z.t)).join(' · ')}</p>`:'<p>🧠 Seni henüz pek tanımıyor.</p>'}</div>`;}
function huzurYerles(){try{if(S.panel!=='lord'||(typeof sahipOf==='function'&&sahipOf(S.sehir)==='oyuncu'))return;const w=document.querySelector('#app .win');if(!w||w.querySelector('.lhz'))return;const a=[...w.querySelectorAll('.lordalt')].find(e=>/Huzur/.test(e.textContent));if(!a)return;a.insertAdjacentHTML('afterend',huzurBlok());}catch(e){}}
if(typeof document!=='undefined'&&document.head&&document.body){const st=document.createElement('style');st.id='lh175css';st.textContent=`
#lh175ov{position:fixed;inset:0;z-index:9550;background:rgba(0,0,0,.62);display:flex;align-items:center;justify-content:center;padding:14px}
#lh175ov .k{width:100%;max-width:400px;background:linear-gradient(180deg,#3a2418,#1c110a);border:1.5px solid #c99a3c;border-radius:16px;padding:12px 14px 14px;color:#f3e6c6;box-shadow:0 8px 30px rgba(0,0,0,.7)}
.lhust{text-align:center;color:#f2c75c;font-size:13px;letter-spacing:1px;margin-bottom:8px}
.lhbas{display:flex;gap:10px;align-items:center}.lhp{width:74px;height:74px;border-radius:50%;overflow:hidden;border:2px solid #c99a3c;flex:none;display:flex;align-items:center;justify-content:center;background:#2a1a10}.lhp svg,.lhp img{width:100%;height:100%}
.lhbas b{font-size:17px;color:#f2c75c;display:block}.lhbas small{font-size:12px;color:#c9b48a;display:block;margin-bottom:3px}
.lhh{display:inline-block;font-size:11.5px;padding:2px 7px;margin:2px 4px 0 0;border-radius:9px;border:1px solid rgba(201,154,60,.5);background:rgba(0,0,0,.25);color:#e8d6aa}.lhh.e{border-color:#6a8a5a}
.lhm{font-style:italic;font-size:14.5px;line-height:1.4;margin:10px 0 6px}.lhn{font-size:12px;color:#c9b48a;margin:0 0 8px}
.lhbt{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lhbt .lhb:only-child{grid-column:1/3}
.lhb{border-radius:11px;padding:9px 6px;border:1px solid rgba(201,154,60,.55);background:rgba(0,0,0,.3);color:#f3e6c6;font-family:inherit;font-size:14.5px;line-height:1.2}
.lhb small{display:block;font-size:11px;color:#c9b48a;margin-top:2px}.lhb.ana{background:linear-gradient(180deg,#a3242a,#6e1418);border-color:#f2c75c;color:#ffe9a8}.lhb[disabled]{opacity:.5}
.lhz{margin:6px 0;padding:7px 9px;border-radius:10px;background:rgba(0,0,0,.2);border:1px solid rgba(201,154,60,.35)}.lhz p{font-size:12px;color:#d8c8a4;margin:5px 0 0;line-height:1.3}`;document.head.appendChild(st);}
window.__lh175={Q,huylar,teklifUret,goster,sec,ziyafet,hat};
})();
