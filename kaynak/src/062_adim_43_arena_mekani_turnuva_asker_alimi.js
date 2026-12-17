/* ================= ADIM 43: ARENA MEKÂNI — turnuva, asker alımı (büyük kartlar), eğitim, dövüş ================= */
BINALAR.push({k:'arena',ad:'Arena',i:'🏟',sahne:'arena'});
SAHNE2.arena=()=>{let s=`<defs>${SH.gok('ar',['#86aed2','#c8d8e4','#f2dcb2'],250,26,34)}<linearGradient id="arz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2c89a"/><stop offset="1" stop-color="#c0a070"/></linearGradient><linearGradient id="art" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4a2a"/><stop offset=".5" stop-color="#9a7046"/><stop offset="1" stop-color="#5a3a1e"/></linearGradient></defs>`;
 s+=SH.gokCiz('ar',250,26,34)+SH.bulut(90,20,50,'#fff',.7);
 /* tribünler */
 s+=`<path d="M0 46 Q160 26 320 46 V78 Q160 60 0 78Z" fill="url(#art)"/>${Array.from({length:4},(_,i)=>`<path d="M0 ${52+i*7} Q160 ${33+i*7} 320 ${52+i*7}" stroke="#3a2410" stroke-width=".8" fill="none" opacity=".6"/>`).join('')}`;
 s+=Array.from({length:60},(_,i)=>{const x=4+i*5.3,row=i%4,y=50+row*7-Math.sin(x/320*Math.PI)*18+((i*7)%3);const c=['#8a1f1f','#2a4a7a','#e8d8b0','#3a6a3a','#6a3a6a'][i%5];return `<circle cx="${x.toFixed(1)}" cy="${(y-3).toFixed(1)}" r="1.5" fill="#d8a880"/><path d="M${(x-2).toFixed(1)} ${y.toFixed(1)} q2 -3 4 0 v2 h-4Z" fill="${c}"/>`;}).join('');
 /* sancaklar */
 [30,110,210,290].forEach((x,i)=>{s+=`<path d="M${x} 64 V20" stroke="#3a2414" stroke-width="1.2"/><path class="bayrak" d="M${x} 20 Q${x+9} 17 ${x+16} 22 Q${x+9} 25 ${x+15} 30 Q${x+8} 28 ${x} 30Z" fill="${['#b3261e','#2a5a8a','#e8c25a','#2f6a4a'][i]}"/>`;});
 /* kum alan ve çit */
 s+=`<path d="M0 78 Q160 60 320 78 V140 H0Z" fill="url(#arz)"/>${Array.from({length:30},(_,i)=>`<ellipse cx="${(i*41)%320}" cy="${88+(i*13)%48}" rx="${3+(i%3)}" ry="1" fill="#a88a5a" opacity=".35"/>`).join('')}<path d="M0 80 Q160 62 320 80" stroke="#5a3a1e" stroke-width="3" fill="none"/>${Array.from({length:22},(_,i)=>{const x=i*15+4,y=80-Math.sin(x/320*Math.PI)*18;return `<path d="M${x} ${y.toFixed(1)} v8" stroke="#4a2c14" stroke-width="2.2" stroke-linecap="round"/>`;}).join('')}`;
 /* iki pehlivan */
 const d=(x,r,yon)=>`<g transform="translate(${x} 120) scale(${yon} 1)"><ellipse cx="0" cy="0" rx="10" ry="2.4" fill="#000" opacity=".25"/><path d="M-3 0 l1 -12 M3 0 l-1 -12" stroke="#3a2414" stroke-width="2.4" stroke-linecap="round"/><path d="M-5 -12 Q-6 -26 0 -28 Q6 -26 5 -12Z" fill="${r}"/><circle cx="0" cy="-31" r="3.6" fill="#d8a880"/><ellipse cx="0" cy="-33.6" rx="4" ry="2.4" fill="#f2ece0"/><path d="M4 -22 L16 -34" stroke="#d8dde2" stroke-width="1.6" stroke-linecap="round"/><path d="M4 -22 L6 -20" stroke="#5a3a1e" stroke-width="2"/><ellipse cx="-5" cy="-19" rx="3.4" ry="5" fill="#8a6a3a" stroke="#4a2c14" stroke-width=".6"/></g>`;
 s+=`<path d="M154 92 l6 -4 l-2 6 l6 -2" stroke="#fff6c0" stroke-width="1.4" fill="none" opacity=".9"/>`;
 return s;};
/* ---------- turnuvalar ---------- */
function turnuvalar(d){d=d==null?Math.floor(S.gun/30):d;const L=Object.keys(CITIES).filter(c=>CITY_EK[c].b>=2).sort();const out=[];const h=hsh('trn'+d);
 for(let i=0;i<5&&out.length<4;i++){const c=L[(h>>>(i*5))%L.length];if(out.some(x=>x.c===c))continue;const bas=d*30+((h>>>(i*3))%10),bit=bas+12+((h>>>(i*4))%6);out.push({c,bas,bit,d,silah:['kılıç','gürz','mızrak','kılıç ve kalkan'][(h>>>(i*2))%4]});}
 return out;}
function turnuvaBurada(c){c=c||S.sehir;return turnuvalar().find(t=>t.c===c&&S.gun>=t.bas&&S.gun<=t.bit);}
function turnuvaHTML(){const c=S.sehir,t=turnuvaBurada(c),T=S.turnuva,mesgul=!!S.aktif,b=CITY_EK[c].b,gir=15*b;
 let h='';
 if(T&&T.c===c&&!T.bitti){const tur=['Çeyrek final','Yarı final','Final'][T.tur];h=`<div class="sec trnaktif"><h4>🏆 ${CITIES[c].ad} turnuvası · ${tur}</h4><p>Sıradaki rakibin: <b>${esc(T.rakip[T.tur])}</b>.</p><button class="go" data-a="turnuvaTur" ${mesgul?'disabled':''}>⚔ ${tur} dövüşüne çık</button><button class="chip exit" data-a="turnuvaBirak">Turnuvadan çekil</button></div>`;}
 else if(t){const kat=(S.turnuvaKatil||{})[c+'_'+t.d];h=`<div class="sec trnaktif"><h4>🏆 ${CITIES[c].ad} ${t.silah} turnuvası</h4><p>Meydan kalabalık; davullar çalıyor. Üç tur düello var: çeyrek final, yarı final ve final.</p><p class="note">Ödüller: çeyrek finali geçmek nam +15, yarı finali geçmek nam +40, şampiyonluk <b>nam +${90+40*b}</b> ve <b>${60*b} akçe</b>. Giriş ${gir} akçe.</p><button class="go" data-a="turnuvaGir" ${kat||mesgul||S.para<gir?'disabled':''}>${kat?'Bu turnuvaya zaten katıldın':'🏆 Turnuvaya yazıl · '+gir+' akçe'}</button></div>`;}
 else h=`<div class="tx"><p>Bu ay ${CITIES[c].ad} arenasında turnuva yok. Aşağıdaki takvimden en yakın turnuvayı seç; "📍 Yol" düğmesi haritada hedefler.</p></div>`;
 return h+turnuvaListeHTML();}
function turnuvaGir(){const c=S.sehir,t=turnuvaBurada(c);if(!t)return null;const b=CITY_EK[c].b,gir=15*b;if(S.para<gir)return 'Giriş ücretine paran yetmiyor.';
 S.turnuvaKatil=S.turnuvaKatil||{};S.turnuvaKatil[c+'_'+t.d]=true;S.para-=gir;const L=kulIsim(c).a.concat(kulIsim(c).s||[]);
 S.turnuva={c,d:t.d,tur:0,bitti:false,rakip:[rnd(L)||'Pehlivan',rnd(L)||'Yiğit',(rnd(kulIsim(c).a)||'Şampiyon')+' (şampiyon)']};UI.arenaSek='turnuva';
 return `${CITIES[c].ad} turnuvasına yazıldın. Davullar senin adını duyurdu!`;}
function turnuvaTur(){const T=S.turnuva;if(!T||T.bitti)return;const b=CITY_EK[T.c].b;const P=[{h:11,e:0,s:3.8},{h:16,e:1,s:3.3},{h:26+b*2,e:3,s:2.7}][T.tur];
 duelloBaslat({tip:'turnuva',ad:T.rakip[T.tur],hasar:P.h,sure:P.s,ek:P.e,kul:SEHIR_KULTUR(T.c)});}
let ITIBAR_SERBEST=false;
function turnuvaSonuc(z){const T=S.turnuva,b=CITY_EK[T.c].b;let m;ITIBAR_SERBEST=true;
 if(!z){T.bitti=true;m=`${T.rakip[T.tur]} seni turnuvadan eledi. ${T.tur>0?'Yine de seyirci adını öğrendi.':''}`;if(T.tur>0)itibarEkle(5);kazan('dovus',10);}
 else if(T.tur<2){const n=T.tur===0?15:40;itibarEkle(n);kazan('dovus',14);T.tur++;m=`${T.rakip[T.tur-1]} yere serildi! Nam +${n}. Sıradaki tur: ${['','yarı final','final'][T.tur]}.`;}
 else{T.bitti=true;const n=90+40*b,p=60*b;itibarEkle(n);S.para+=p;kazan('dovus',24);S.kupalar=(S.kupalar||[]);S.kupalar.push({c:T.c,gun:S.gun});m=`🏆 ŞAMPİYONSUN! ${CITIES[T.c].ad} meydanı adını haykırıyor. Nam +${n}, ödül ${p} akçe.`;gunlukYaz(`${CITIES[T.c].ad} turnuvasını kazandın.`);akisEkle(`${S.ad}, ${CITIES[T.c].ad} turnuvasında şampiyon oldu.`);}
 ITIBAR_SERBEST=false;return m;}
/* ---------- asker alımı: büyük kartlar ---------- */
function askerKartSVG(t){const A=ASKERLER[t],tier=A.tier||0,renk=tier>=3?'#8a1f1f':tier>=1?'#2a4a8a':'#7a5a3a';
 return `<svg viewBox="-10 -17 22 27" class="askersvg"><ellipse cx="1" cy="7" rx="10" ry="2" fill="#000" opacity=".25"/>${askerFig(0,0,renk,A.sinif)}</svg>`;}
function askerAlHTML(){const c=S.sehir,H=havuz(c),bos=cap()-orduSay(),mesgul=!!S.aktif;const kul=SEHIR_KULTUR(c);
 const turler=Object.keys(H).filter(t=>ASKERLER[t]);
 const kart=t=>{const A=ASKERLER[t],u=birimUcret(t),n=H[t]||0,sende=S.ordu[t]||0;const ok=k=>n>=1&&bos>=1&&S.para>=u&&!mesgul;
  return `<div class="akart"><div class="akresim">${askerKartSVG(t)}${sende?`<span class="aksende">sende ${sende}</span>`:''}</div><b>${A.ad}</b><small>${A.ik} ${SINIFAD[A.sinif]} · güç ${A.guc}</small><small>günlük ${A.ucret} akçe</small><div class="akhazir">${n} kişi hazır · tanesi <b>${u}</b></div><div class="akbtn">${[1,5,10].map(k=>`<button class="mini" data-a="topla" data-k="${t}" data-n="${k}" ${ok(k)?'':'disabled'}>+${k}</button>`).join('')}</div></div>`;};
 return `<div class="tx"><p>Arenanın talimhanesinde sancağa yazılmak isteyen gençler bekliyor. Ordu sınırında <b>${bos}</b> yer var (nam arttıkça büyür). Her hafta yeni gönüllüler gelir; lordla ilişkin arttıkça hem çoğalır hem ucuzlar.</p></div><div class="akartlar">${turler.map(kart).join('')||'<p class="note">Bu hafta gönüllü kalmadı.</p>'}</div><p class="note">Köylerde de birkaç gönüllü bulunur (haritada 🌾 köylere dokun). Başkent köylerinde seçkin askerler olur.</p>`;}
/* ---------- eğitim ---------- */
function talimUcret(){return Math.max(5,orduSay()*3);}
function egitimHTML(){const mesgul=!!S.aktif,dis=mesgul?'disabled':'';const terfi=Object.keys(S.ordu).filter(t=>S.ordu[t]>0&&(ASKERLER[t].ust||[]).some(u=>terfiSayi(t,u)>0));
 return `<div class="sec"><h4>🎖 Ordunun eğitimi</h4><div class="chips"><button class="chip" data-a="talim" ${orduSay()&&S.talimGun!==S.gun&&S.para>=talimUcret()&&!mesgul?'':'disabled'}>🥁 Bir gün talim yaptır · ${talimUcret()} akçe<small>${orduSay()?'Her askere tecrübe +4. Günde bir kez.':'Önce asker al.'}</small></button>${terfi.length?`<button class="chip" data-a="sekme" data-v="ordu">⬆ Terfi edebilecek askerlerin var<small>${terfi.map(t=>ASKERLER[t].ad).join(', ')} · Ordu sekmesinde</small></button>`:''}</div></div>
 <div class="sec"><h4>🗡 Kendi eğitimin</h4><div class="chips"><button class="chip" data-a="egitim" data-k="dovus" data-n="5" ${dis}>⚔ Arena hocasından dövüş dersi · 5 puan<small>${egitimUcret('dovus',5)} akçe</small></button><button class="chip" data-a="egitim" data-k="taktik" data-n="5" ${dis}>📚 Eski bir kumandandan taktik dersi · 5 puan<small>${egitimUcret('taktik',5)} akçe · savaşta düşmanın niyetini daha doğru görürsün</small></button><button class="chip" data-a="egitim" data-k="binicilik" data-n="5" ${dis}>🐎 Binicilik dersi · 5 puan<small>${egitimUcret('binicilik',5)} akçe</small></button></div></div>`;}
function arenaPanelHTML(){const c=S.sehir,t=turnuvaBurada(c),T=S.turnuva&&S.turnuva.c===c&&!S.turnuva.bitti;
 const sk=UI.arenaSek||(t||T?'turnuva':'asker');
 const seg=[['turnuva','🏆 Turnuva'+(t?' •':'')],['asker','🧑 Asker al'],['egitim','🎖 Eğitim'],['dovus','🥊 Dövüş']];
 const ic=sk==='turnuva'?turnuvaHTML():sk==='asker'?askerAlHTML():sk==='egitim'?egitimHTML():arenaHTML();
 return `<div class="seg wrap arenasek">${seg.map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="arenaSek" data-k="${k}">${a}</button>`).join('')}</div>${ic}`;}

/* şehir ekranı sade: büyük simge döşemeleri, ayrıntı katlanır */
/* KAYIT DEFTERİ: şehir ekranına buton ekleyen modüller buraya fonksiyon ekler: SEHIR_EK.push(c=>'<button class="tile"...>') */
const SEHIR_EK=[];function tileSuz(h){if(!window.__tileAcik)return h;return h.replace(/<button class="tile[^"]*"[^>]*>[\s\S]*?<\/button>/g,m=>{const b=m.match(/data-b="([^"]+)"/),k=b?b[1]:(/data-a="dunyayaCik"/.test(m)?'harita':null);return k&&!window.__tileAcik(k)?'':m;});}
function sehirEkTiles(){let h='';for(const f of SEHIR_EK){try{h+=f(S.sehir)||'';}catch(e){if(window.console)console.error('SEHIR_EK',e);}}return h;}
function sehirHTML(){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'';const trn=turnuvaBurada(c);
 const T=(k,i,ad,alt,ek)=>`<button class="tile${ek&&ek.vurgu?' vurgu':''}" ${ek&&ek.a?`data-a="${ek.a}"`:`data-b="${k}"`} ${ek&&ek.v?`data-k="${ek.v}"`:''} ${dis}><span class="ti">${i}</span><b>${ad}</b>${alt?`<small>${alt}</small>`:''}</button>`;
 let t=T('pazar','⚖','Pazar','al, sat')+T('arena','🏟','Arena',trn?'🏆 turnuva var!':'asker, turnuva',{vurgu:!!trn})+T('han','🏚','Han','dinlen, yoldaş');
 t+=T('lord',sahipOf(c)==='oyuncu'?'👑':'🏛',sahipOf(c)==='oyuncu'?'Sarayın':'Saray',sahipOf(c)==='oyuncu'?'şehrini yönet':CITY_EK[c].unvan);
 if(acik('tuccar'))t+=T('tuccar','🧳','Tüccar',acik('kervan')?'terzi, kervan':'terzi, sohbet');
 if(acik('demirci'))t+=T('demirci','⚒','Demirci','silah, zırh');
 t+=T('atolye','🏗','Atölye',S.atolyeler.some(a=>a.sehir===c)?'atölyen var':'iş, atölye');
 if(acik('mekan'))t+=mekanlar(c).map(m=>T(m.k,m.i,m.ad.length>14?m.genel:m.ad,'')).join('');
 if(acik('emlak'))t+=T('mulk','🏡','Mülk','çiftlik, maden');
 t+=T('kapi','🗺','Harita','şehirden çık',{a:'dunyayaCik'});
 const ekstra=kilitIpucuHTML('carsi')+kilitIpucuHTML('saray')+(acik('mekan')?'':kilitIpucuHTML('mekan'));

 return `<div class="win"><h3>❖ ${CITIES[c].ad}</h3>${sehirSVG(c)}${sonHTML()}<div class="tiles sehirtiles">${tileSuz(t+sehirEkTiles())}</div>${ekstra?`<div class="chips">${ekstra}</div>`:''}
 <details class="sehirbilgi"><summary>ℹ ${CITIES[c].ad} hakkında</summary>${kulOzHTML(c)}${sehirOzetHTML(c)}<div class="tx">${sehirMetni()}</div></details></div>`;}
