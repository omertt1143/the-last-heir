/* ================= ADIM 227: VASALLIK DERİNLEŞTİ + DOST ŞEHRİ SAVUNMA =================
   Oyunun ilk büyük dönemi vasallık: bir beyin sancağı altında güçlenir, lordlarla aranı düzeltirsin.
   1) 📜 Hizmet defteri (efendinin huzurunda): hizmet puanı ve rütbe.
      Sipahi → Alaybeyi (100 puan, efendiyle ilişki 40) → Sancakbeyi (250, 60) → Beylerbeyi (500, 80).
      Her rütbe: ordu sınırı +, haftalık tımar geliri +, haftalık nüfuz. İlişki düşerse rütbe de düşer.
   2) Efendinin emirleri (~3 haftada bir ferman): sınır kalesinde nöbet tut · divana gel · asker gönder ·
      hazineye akçe. Kabul edip yaparsan puan, ilişki, nüfuz; reddedersen ya da süreyi kaçırırsan bedeli var.
   3) Dost şehri kuşatması: efendinin devletinin düşmanı onun bir şehrini kuşatabilir. Ulak gelir:
      🐎 Yola çık · 📦 Asker gönder · ✋ Gidemem. Şehre varınca: ⚔ Kuşatmayı kır (meydan savaşı) ·
      🏃 Hattı yarıp içeri gir (biraz kayıp; içerdeysen son hücumda surlarda sen savaşırsın) · uzakta bekle.
      Gün dolunca savunma (garnizon + gönderdiğin askerler + sen) kuşatanla tartılır; düşerse şehir el değiştirir.
      Kurtardığın şehrin lordu da sana minnet duyar (ilişki +20).
   4) Haftalık sadakat: hizmette geçen her hafta puan; paralı askerler de puan toplar (daha az). */
(function(){
if(typeof window==='undefined'||window.__vs227)return;window.__vs227=1;
const R=Math.random,cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const CA=c=>{try{return CITIES[c].ad;}catch(e){return c;}};const KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}};
const LA=c=>{try{return lordAd(c);}catch(e){try{return CITY_EK[c].lord;}catch(x){return 'Bey';}}};
const E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const node=()=>typeof process!=='undefined'&&process.versions&&process.versions.node;
const nf=(x,m)=>{try{window.__nf193&&window.__nf193.nEkle(x,m);}catch(e){}};
const il=c=>{try{return (S.lordIliski&&S.lordIliski[c])||0;}catch(e){return 0;}};
const ilEkle=(c,n)=>{try{S.lordIliski[c]=cl(il(c)+n,0,100);}catch(e){}};
const RUT=[{ad:'Sipahi',ik:'🐎',p:0,il:0,cap:0,gel:0,nf:0},{ad:'Alaybeyi',ik:'🚩',p:100,il:40,cap:10,gel:40,nf:1},{ad:'Sancakbeyi',ik:'🏳',p:250,il:60,cap:25,gel:120,nf:2},{ad:'Beylerbeyi',ik:'👑',p:500,il:80,cap:50,gel:300,nf:3}];
const V=()=>{const v=S.vs227=S.vs227||{p:{},r:0,emir:null,sonEmir:0,ks:null};v.p=v.p||{};return v;};
const vasal=()=>!!(S&&S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord);
const efendi=()=>S.hizmet&&S.hizmet.lord;
const devlet=()=>{try{return sahipOf(efendi());}catch(e){return null;}};
const puan=()=>{const l=efendi();return l?(V().p[l]||0):0;};
function pEkle(n,neden){const l=efendi();if(!l)return;const v=V();v.p[l]=Math.max(0,(v.p[l]||0)+n);if(n>=10&&neden){try{toast(`📜 Hizmet +${n} · ${neden}`);}catch(e){}}rutbeKontrol();}
function rutbe(){if(!vasal())return 0;const p=puan(),i=il(efendi());let r=0;RUT.forEach((x,k)=>{if(p>=x.p&&i>=x.il)r=k;});return r;}
function rutbeKontrol(){const v=V(),r=rutbe();if(!vasal()){v.r=0;return;}if(r>v.r){try{gunlukYaz(`${RUT[r].ik} ${E(LA(efendi()),'in')} divanında ${RUT[r].ad} oldun!`);}catch(e){}try{itibarEkle(30*r);}catch(e){}v.terfi=r;}
 else if(r<v.r){try{gunlukYaz(`${E(LA(efendi()),'in')} gözünden düştün; rütben ${RUT[r].ad} oldu.`);toast('Rütben düştü: '+RUT[r].ad);}catch(e){}}v.r=r;}
/* rütbe getirileri: HIZMET'e canlı ek */
try{['timar','zeamet'].forEach(t=>{const H=HIZMET[t];const c0=H.capEk,g0=H.gelir;
 Object.defineProperty(H,'capEk',{get(){try{return c0+(S&&S.hizmet&&S.hizmet.tur===t?RUT[rutbe()].cap:0);}catch(e){return c0;}},configurable:true});
 Object.defineProperty(H,'gelir',{get(){try{return g0+(S&&S.hizmet&&S.hizmet.tur===t?RUT[rutbe()].gel:0);}catch(e){return g0;}},configurable:true});});}catch(e){}
/* ---------- emirler ---------- */
function sehirlerOf(k){try{return Object.keys(CITIES).filter(c=>sahipOf(c)===k);}catch(e){return [];}}
function dusmanlar(k){let L=[];try{L=DUSMANLAR.filter(x=>x.includes(k)).map(x=>x[0]===k?x[1]:x[0]);}catch(e){}try{Object.keys(S.diplo||{}).forEach(x=>{if(S.diplo[x].d==='savas'&&x!==k&&k==='oyuncu')L.push(x);});}catch(e){}
 L=[...new Set(L)].filter(x=>x!==k&&x!=='oyuncu'&&sehirlerOf(x).length);
 if(!L.length){try{L=[...new Set(Object.keys(CITIES).map(c=>sahipOf(c)))].filter(x=>x&&x!==k&&x!=='oyuncu');}catch(e){}}return L;}
function sinirSehri(k){const B=sehirlerOf(k),D=dusmanlar(k).flatMap(sehirlerOf);if(!B.length)return null;if(!D.length)return B[Math.floor(R()*B.length)];
 return B.map(c=>[c,Math.min(...D.map(d=>Math.hypot(CITIES[c].x-CITIES[d].x,CITIES[c].y-CITIES[d].y)))]).sort((a,b)=>a[1]-b[1])[0][0];}
function emirUret(){const l=efendi(),k=devlet();if(!l||!k)return null;const r=R();
 if(r<.3){const c=sinirSehri(k)||l;return {t:'nobet',c,gun:4,say:0,son:S.gun+25};}
 if(r<.5)return {t:'divan',c:l,son:S.gun+15};
 if(r<.75&&orduSay()>=10)return {t:'asker',n:Math.max(5,Math.round(orduSay()*.12))};
 return {t:'akce',n:Math.round(150+(HIZMET[S.hizmet.tur].gelir||60)*1.5)};}
function emirMetin(e){if(!e)return '';if(e.t==='nobet')return `${CA(e.c)} kalesinde ${e.gun} gün nöbet tut (${e.say||0}/${e.gun})`;if(e.t==='divan')return `${E(CA(e.c),'ye')} gel, divanda bulun`;
 if(e.t==='asker')return `Efendine ${e.n} asker gönder`;if(e.t==='akce')return `Hazineye ${e.n} akçe yardım et`;if(e.t==='savun')return `${CA(e.c)} kuşatmasını kır`;return '';}
function emirBitti(e,ok){const v=V(),l=efendi();v.emir=null;v.sonEmir=S.gun;
 if(ok){const p=e.t==='nobet'?30:e.t==='divan'?20:e.t==='asker'?25:20;pEkle(p,'emir yerine geldi');if(l)ilEkle(l,6);nf(3,'efendinin emri');return `📜 Emir yerine geldi: ${emirMetin(e)}. ${LA(l)} memnun (hizmet +${p}, ilişki +6).`;}
 pEkle(-15);if(l)ilEkle(l,-10);try{gunlukYaz(`📜 Efendinin emrini yerine getirmedin: ${emirMetin(e)} (ilişki −10).`);toast('📜 Emir kaçtı: ilişki −10');}catch(x){}return '';}
function emirKabul(e){const v=V();if(e.t==='asker'){const n=Math.min(e.n,orduSay());try{askerKayip(n);}catch(x){}return emirBitti(e,true);}
 if(e.t==='akce'){if(S.para<e.n)return 'Kesende o kadar akçe yok.';S.para-=e.n;return emirBitti(e,true);}
 v.emir=e;return `📜 Emri kabul ettin: ${emirMetin(e)}. Son gün: ${e.son}. (📋 Görevler'de)`;}
function emirRet(e){const v=V(),l=efendi();v.sonEmir=S.gun;pEkle(-10);if(l)ilEkle(l,-6);return `Ulağa "Şimdi olmaz" dedin. ${LA(l)} bunu not etti (ilişki −6).`;}
/* ---------- dost şehri kuşatması ---------- */
function ksBaslat(){const k=devlet();if(!k||V().ks)return;const D=dusmanlar(k);if(!D.length)return;const c=sinirSehri(k);if(!c||c===S.sehir&&S.aktif)return;
 let a=D[0];try{a=D.map(x=>[x,Math.min(...sehirlerOf(x).map(d=>Math.hypot(CITIES[c].x-CITIES[d].x,CITIES[c].y-CITIES[d].y)))]).sort((p,q)=>p[1]-q[1])[0][0];}catch(e){}
 const b=(CITY_EK[c]||{}).b||2;V().ks={c,k:a,guc:Math.round(180+b*70+R()*120),bas:S.gun,bit:S.gun+10+Math.floor(R()*5),yardim:0,ic:false,ulak:1};
 try{akisEkle(`🏰 ${KA(a)} ordusu ${E(CA(c),'yi')} kuşattı!`,'dunya');}catch(e){}}
function savunma(q){const b=(CITY_EK[q.c]||{}).b||2;return 90+b*80+q.yardim*1.6+(q.ic&&S.sehir===q.c?(()=>{try{return orduGucHam()*1.1;}catch(e){return 0;}})():0);}
function ksBitir(kazandi,neden){const q=V().ks;if(!q)return '';V().ks=null;const k0=sahipOf(q.c);
 if(kazandi){const l=efendi();pEkle(q.ic||neden==='kir'?40:15,'şehir kurtuldu');if(l)ilEkle(l,10);ilEkle(q.c,20);nf(8,'kuşatma kırıldı');try{itibarEkle(q.ic||neden==='kir'?60:10);}catch(e){}
  if(V().emir&&V().emir.t==='savun')V().emir=null;try{akisEkle(`🛡 ${CA(q.c)} kuşatması kırıldı; ${KA(q.k)} ordusu çekildi.`,q.ic||neden==='kir'?'oyuncu':'dunya');}catch(e){}
  return `🛡 ${CA(q.c)} kurtuldu! ${LA(q.c)} ellerine sarıldı (ilişki +20); efendin de memnun.`;}
 S.sahip=S.sahip||{};S.sahip[q.c]=q.k;try{akisEkle(`⚔ ${CA(q.c)} düştü: ${KA(q.k)} şehri ${E(KA(k0),'den')} aldı.`,'dunya');}catch(e){}
 if(S.hizmet&&S.hizmet.lord===q.c){try{gunlukYaz('Hizmetindeki lordun şehri düştü; hizmetin sona erdi.');}catch(e){}S.hizmet=null;}
 if(V().emir&&V().emir.t==='savun'){const e=V().emir;V().emir=null;if(!q.ic)emirBitti(e,false);}
 try{lordUygula();}catch(e){}return `⚔ ${CA(q.c)} düştü. Kuşatanlar sancaklarını burçlara dikti.`;}
function ksGun(){const q=V().ks;if(!q)return;if(sahipOf(q.c)!==devlet()&&devlet()){V().ks=null;return;}
 if(S.gun<q.bit)return;
 if(q.ic&&S.sehir===q.c&&!S.aktif&&!node()&&!S.savas){sonHucum(q);return;}
 const s=savunma(q),ok=R()<cl(s/(s+q.guc),.08,.92);const m=ksBitir(ok);if(m&&(q.ic||q.yardim))S.son={metin:m,chg:[]};}
function sonHucum(q){try{savasBaslat({ad:`${KA(q.k)} hücum kolları`,sayi:Math.max(30,Math.round(q.guc*.55-q.yardim*.6))});if(S.savas){S.savas.ks227={c:q.c,t:'son'};S.savas.arazi='gecit';S.savas.kayit&&S.savas.kayit.push('🧱 Surlardasın: dar burçlar savunana yarar.');}}catch(e){const m=ksBitir(R()<.5);S.son={metin:m,chg:[]};}}
function kir(){const q=V().ks;if(!q||S.sehir!==q.c)return null;try{savasBaslat({ad:`${KA(q.k)} kuşatma ordusu`,sayi:Math.max(30,q.guc)});if(S.savas)S.savas.ks227={c:q.c,t:'kir'};}catch(e){return null;}render();return true;}
function gir(){const q=V().ks;if(!q||S.sehir!==q.c||q.ic)return null;const n=orduSay();const k=n?(()=>{try{return askerKayip(Math.max(1,Math.round(n*(.05+R()*.06))));}catch(e){return 0;}})():0;q.ic=true;pEkle(10);
 return `Gece karanlığında kuşatma hattını yardın${k?`; ${k} asker düştü`:''}. Kapılar ardından kapandı: artık ${CA(q.c)} savunucularındansın. Son hücum ${Math.max(0,q.bit-S.gun)} gün sonra.`;}
function yolla(n){const q=V().ks;if(!q)return '';n=Math.min(n,orduSay());if(n<1)return 'Gönderecek askerin yok.';try{askerKayip(n);}catch(e){}q.yardim+=n;pEkle(Math.min(25,5+Math.round(n/3)),'yardım gönderdin');ilEkle(q.c,5);
 return `${n} asker ${E(CA(q.c),'ye')} yola çıktı; garnizon güçlenecek.`;}
try{const _sb=savasBitir;savasBitir=function(s){const sv=S.savas,K=sv&&sv.ks227;const r=_sb.apply(this,arguments);try{if(K){const q=V().ks;if(q&&q.c===K.c){
 if(s==='zafer'){S.kv227=ksBitir(true,K.t==='kir'?'kir':'ic');}
 else if(K.t==='son'){S.kv227=ksBitir(false);}else{const dus=Math.max(0,(sv.ilk||q.guc)-((sv.dusman&&sv.dusman.sayi)||0));q.guc=Math.max(40,q.guc-dus);S.kv227=`Kuşatma ordusunu kıramadın ama ${dus} adamını yere serdin; kuşatanlar zayıfladı.`;}}}}catch(e){}return r;};}catch(e){}
/* ---------- günlük / haftalık ---------- */
let KART=null;
function gunluk(){if(!S.hizmet){return;}const v=V(),e=v.emir;
 if(e){if(e.t==='nobet'&&S.sehir===e.c&&!S.aktif&&S.mod==='sehir'){e.say=(e.say||0)+1;if(e.say>=e.gun){const m=emirBitti(e,true);if(m&&!node())S.son={metin:m,chg:[]};}}
  else if(e.t==='divan'&&S.sehir===e.c&&!S.aktif){const m=emirBitti(e,true);if(m&&!node())S.son={metin:m,chg:[]};}
  else if(e.son&&S.gun>e.son)emirBitti(e,false);}
 ksGun();const q=v.ks;if(q&&q.ulak&&vasal()){q.ulak=0;if(!node()&&S.sehir!==q.c&&!KART)KART={t:'ks'};else if(node()&&orduSay()>20)yolla(Math.round(orduSay()*.1));}}
function haftalik(){if(!S.hizmet)return;const v=V();pEkle(vasal()?2:1);
 if(vasal()){const r=rutbe();if(RUT[r].nf)nf(RUT[r].nf);
  if(!v.emir&&S.gun-(v.sonEmir||0)>=18&&!node()&&!KART&&R()<.6){const e=emirUret();if(e)KART={t:'emir',e};}
  if(!v.ks&&R()<.22)ksBaslat();}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{gunluk();if(S.gun%7===4)haftalik();}catch(e){}return r;};}catch(e){}
function ekOy(){const r=rutbe();return r>=3?2:r>=2?1:0;}
function ayril(yol){const l=efendi(),k=devlet();if(!l||!k)return '';const n=(()=>{try{return S.nf193&&S.nf193.timar||{};}catch(e){return {};}})();
 if(yol==='baris'){if(il(l)<80)return `${LA(l)} seni bırakmak istemiyor (ilişki 80 gerekir).`;
  let c=Object.keys(n).find(x=>sahipOf(x)===k&&x!==l)||sehirlerOf(k).filter(x=>x!==l&&!/Padişah|Sultan|Kral|Çar|Şah|Doj/.test(LA(x))).sort((a,b)=>((CITY_EK[a]||{}).b||2)-((CITY_EK[b]||{}).b||2))[0];
  if(!c)return 'Sana verilecek bir sancak kalmamış.';S.sahip=S.sahip||{};S.sahip[c]='oyuncu';S.mulk=S.mulk||{};S.mulk[c]={garnizon:90+((CITY_EK[c]||{}).b||2)*30,vergi:'orta',huzur:70,vali:null,alinan:S.gun};S.lordIliski[c]=100;
  S.hizmet=null;try{const D=diplo(k);D.d='baris';D.il=Math.min(100,(D.il||0)+15);D.ittifak=true;}catch(e){}try{itibarEkle(200);lordUygula();}catch(e){}
  try{akisEkle(`👑 ${E(LA(l),'in')} rızasıyla ${CA(c)} artık bağımsız bir beyliğin merkezi.`,'oyuncu');}catch(e){}
  return `${LA(l)} seni kucakladı: "Sancağını kendin taşı artık." ${CA(c)} senin; efendinle dost ve müttefik kaldın. 3 şehre ulaşınca kendi devletini kurabilirsin.`;}
 /* isyan */
 S.hizmet=null;let gelen=[];try{const D=diplo(k);D.d='savas';D.bas=S.gun;D.skor=0;D.il=-60;}catch(e){}ilEkle(l,-60);
 for(const c of sehirlerOf(k)){if(c===l||/Padişah|Sultan|Kral|Çar|Şah|Doj/.test(LA(c)))continue;if(il(c)>=50&&R()<.5){try{if(window.__sy220f)window.__sy220f.devredil(c,'isyana katıldı');else{S.sahip[c]='oyuncu';}gelen.push(CA(c));}catch(e){}}}
 try{akisEkle(`⚔ ${S.ad} ${E(KA(k),'e')} karşı isyan bayrağı açtı!`,'oyuncu');}catch(e){}
 return `İsyan bayrağını açtın! ${KA(k)} artık düşmanın.${gelen.length?` Sana katılan beyler: ${gelen.join(', ')}.`:' Hiçbir bey henüz sana katılmadı.'}`;}
window.__vs227f={ekOy,ayril,kart:()=>KART,dusmanlar,sinirSehri,devlet,RUT,rutbe,puan,pEkle,emirUret,emirKabul,emirRet,ksBaslat,ksBitir,savunma,kir,gir,yolla,V};
window.__vs227g=function(){const L=[];try{const v=S.vs227;if(!v)return L;if(v.emir){const e=v.emir;L.push({ik:'📜',b:`Efendinin emri${e.son?' · '+Math.max(0,e.son-S.gun)+' gün':''}`,m:emirMetin(e),ip:LA(efendi())+' bekliyor.'});}
 if(v.ks&&vasal()){const q=v.ks;L.push({ik:'🏰',b:`Kuşatma · hücuma ${Math.max(0,q.bit-S.gun)} gün`,m:`${CA(q.c)} kuşatma altında (${KA(q.k)})`,ip:q.ic?'İçerdesin: son hücumda surlarda olacaksın.':'Git: kuşatmayı kır ya da hattı yarıp içeri gir.'});}}catch(e){}return L;};
if(typeof document==='undefined'||!document.body)return;
/* ---------- arayüz ---------- */
const css=document.createElement('style');css.textContent=`
.vs2d{margin:6px 0;padding:8px 10px;border-radius:11px;background:rgba(201,162,39,.1);border:1px solid rgba(201,162,39,.45);font-size:13px}
.vs2d b{font-size:14.5px}.vs2d .bar{display:block;height:7px;border-radius:4px;background:rgba(255,255,255,.12);overflow:hidden;margin:5px 0}.vs2d .bar u{display:block;height:100%;background:linear-gradient(90deg,#c9a227,#ffe08a)}
.vs2d small{display:block;opacity:.8}.vs2d button{margin-top:6px;min-height:38px;width:100%;border-radius:9px;border:1px solid #e8c25a;background:#4a3210;color:#ffe6a8;font:inherit;font-weight:800}
.vs2k{display:block;margin:0 0 6px;padding:8px;border-radius:11px;border:1.5px solid #e0604a;background:linear-gradient(160deg,#5a160e,#2a0a06);color:#fff;font-size:13.5px;text-align:center}
.vs2k .r{display:flex;gap:6px;margin-top:6px}.vs2k button{flex:1;min-height:42px;border-radius:9px;border:1px solid rgba(255,180,150,.6);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-weight:800;font-size:13.5px}
#vs227{position:fixed;inset:0;z-index:9743;background:rgba(8,5,2,.8);display:flex;align-items:center;justify-content:center;padding:14px}
#vs227 .k{width:100%;max-width:420px;background:#241a10;border:1px solid #c9a227;border-radius:14px;padding:14px;color:#f3e2b8;text-align:center}#vs227 h3{margin:0 0 6px;font-size:19px}#vs227 p{font-size:14.5px;line-height:1.45;margin:6px 0 12px}
#vs227 .b{display:flex;flex-direction:column;gap:7px}#vs227 .b button{min-height:48px;border-radius:11px;border:1px solid rgba(201,162,39,.5);background:rgba(255,255,255,.05);color:inherit;font:inherit;font-weight:800;font-size:15px}#vs227 .b button small{display:block;font-weight:600;font-size:11.5px;opacity:.75}#vs227 .b button:disabled{opacity:.4}`;document.head.appendChild(css);
const mesgul=()=>!!(S.savas||S.duello||S.olum||S.konusma||S.hikayeKart||S.esirSecim||S.kusatma||S.kov218||S.son||S.yk224||S.svn219||S.kr226||document.getElementById('bl208')||document.getElementById('sy220')||document.getElementById('nr225'));
function ov(h){let o=document.getElementById('vs227');if(!h){if(o)o.remove();return;}if(!o){o=document.createElement('div');o.id='vs227';document.body.appendChild(o);}if(o.innerHTML!==h)o.innerHTML=h;}
function kartHTML(K){const l=efendi();
 if(K.t==='emir'){const e=K.e;const imm=e.t==='asker'||e.t==='akce';return `<div class="k"><h3>📜 ${E(LA(l),'in')} fermanı</h3><p>Ulak mühürlü kâğıdı uzattı: "${emirMetin(e)}." ${e.son?`Süre: ${e.son-S.gun} gün.`:''}</p><div class="b">
 <button data-vs="kabul" ${e.t==='akce'&&S.para<e.n?'disabled':''}>✅ ${imm?'Hemen yerine getir':'Emri kabul et'}<small>hizmet puanı, ilişki ve nüfuz</small></button><button data-vs="ret">✋ Şimdi olmaz<small>ilişki −6 · hizmet −10</small></button></div></div>`;}
 const q=V().ks;if(!q)return '';const n=Math.max(5,Math.round(orduSay()*.3));
 return `<div class="k"><h3>📯 ${CA(q.c)} kuşatıldı!</h3><p>${E(LA(l),'in')} ulağı nefes nefese: "${KA(q.k)} ordusu (${q.guc} kişi) ${E(CA(q.c),'yi')} sardı. Son hücuma ${q.bit-S.gun} gün var. Efendimiz yardım bekliyor!"</p><div class="b">
 <button data-vs="git">🐎 Yola çık<small>şehre varınca kuşatmayı kır ya da içeri gir</small></button><button data-vs="yolla" ${orduSay()<5?'disabled':''}>📦 ${n} asker gönder<small>garnizon güçlenir · sen yerinde kalırsın</small></button><button data-vs="gidemem">✋ Gidemem<small>ilişki −6</small></button></div></div>`;}
const _r=render;render=function(){const x=_r.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return x;
 let tek=false;if(S.kv227&&!S.savas){S.son={metin:S.kv227,chg:[]};S.kv227=null;tek=true;}
 const v=S.vs227;if(v&&v.terfi!=null&&!S.son&&!S.savas){const r=v.terfi;v.terfi=null;S.son={metin:`${RUT[r].ik} ${E(LA(efendi()),'in')} divanında kaftan giydirildi: artık ${RUT[r].ad}sın! Ordu sınırı +${RUT[r].cap}, tımar geliri +${RUT[r].gel}/hafta, haftada ${RUT[r].nf} nüfuz.`,chg:[]};tek=true;}
 if(tek){setTimeout(()=>{try{render();}catch(e){}},0);return x;}
 if(KART&&!mesgul())ov(kartHTML(KART));else if(!KART)ov(null);
 const app=document.getElementById('app');
 /* hizmet defteri */
 if(app&&S.panel==='lord'&&S.hizmet&&S.hizmet.lord===S.sehir&&!app.querySelector('.vs2d')){const w=app.querySelector('.win');const h=w&&w.querySelector('h3');if(h){const r=rutbe(),p=puan(),N=RUT[r+1];
  const e=V().emir;const bar=N?Math.min(100,p/N.p*100):100;
  h.insertAdjacentHTML('afterend',`<div class="vs2d"><b>${RUT[r].ik} ${vasal()?RUT[r].ad:'Paralı asker'}</b> · hizmet ${p}${N&&vasal()?` / ${N.p}`:''}<span class="bar"><u style="width:${bar}%"></u></span>${vasal()?(N?`<small>Sıradaki: ${N.ik} ${N.ad} — ${N.p} puan ve ilişki ${N.il} (sende ${il(S.sehir)})</small>`:'<small>En yüksek rütbedesin.</small>'):'<small>Sadakat yemini edince (tımar) rütbe yolu açılır.</small>'}
  ${vasal()&&ekOy()?`<small>🗳 Divanda oyun ${1+ekOy()} sayılır.</small>`:''}${vasal()&&r>=3?`<button data-vs="ayr_baris">🤝 Barışla ayrıl: kendi sancağını iste (ilişki 80)</button><button data-vs="ayr_isyan" style="background:#5a160e;border-color:#e0604a">⚔ İsyan bayrağı aç</button>`:''}${e?`<small>📜 Emir: ${emirMetin(e)}${e.son?' · '+Math.max(0,e.son-S.gun)+' gün':''}</small>`:vasal()&&S.gun-(V().sonEmir||0)>=7?'<button data-vs="iste">📜 Efendiden emir iste</button>':''}</div>`);}}
 /* kuşatılmış dost şehirde */
 const q=v&&v.ks;if(app&&q&&S.sehir===q.c&&S.mod==='sehir'&&!S.panel&&!S.aktif&&!S.savas&&!app.querySelector('.vs2k')){const w=app.querySelector('.win');if(w){
  w.insertAdjacentHTML('afterbegin',`<div class="vs2k">🏰 <b>${CA(q.c)}</b> kuşatma altında · ${KA(q.k)} ~${q.guc} kişi · hücuma ${Math.max(0,q.bit-S.gun)} gün${q.ic?' · 🛡 içerdesin':''}<div class="r"><button data-vs="kir">⚔ Kuşatmayı kır</button>${q.ic?'':'<button data-vs="gir">🏃 Hattı yarıp gir</button>'}</div></div>`);}}
 /* haritada kuşatma işareti */
 const sv=document.querySelector('.harkap svg');if(sv){let g=sv.querySelector('g.vs2m');if(q&&CITIES[q.c]){const C=CITIES[q.c];const hh=`<circle cx="${C.x}" cy="${C.y}" r="4.2" fill="none" stroke="#ff4a2a" stroke-width=".9" stroke-dasharray="1.6 1"/><text x="${C.x+4}" y="${C.y-3}" font-size="4">🏰</text>`;
  if(!g){g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','vs2m');g.setAttribute('pointer-events','none');}if(g.dataset.h!==hh){g.innerHTML=hh;g.dataset.h=hh;}if(sv.lastChild!==g)sv.appendChild(g);}else if(g)g.remove();}
}catch(e){if(window.console)console.error('vs227',e);}return x;};
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-vs]');if(!b)return;ev.preventDefault();ev.stopPropagation();const a=b.dataset.vs;let m=null;
 if(a==='iste'){const e=emirUret();if(e){KART={t:'emir',e};}render();return;}
 if(a==='kir'){kir();return;}
 if(a==='ayr_baris'||a==='ayr_isyan'){m=ayril(a==='ayr_baris'?'baris':'isyan');S.panel=null;if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();return;}
 if(a==='gir'){m=gir();}
 else{const K=KART;KART=null;ov(null);if(!K){render();return;}
  if(a==='kabul')m=emirKabul(K.e);else if(a==='ret')m=emirRet(K.e);
  else if(a==='yolla')m=yolla(Math.max(5,Math.round(orduSay()*.3)));
  else if(a==='gidemem'){const l=efendi();if(l)ilEkle(l,-6);pEkle(-5);m=`Ulağı eli boş gönderdin. ${LA(l)} bunu unutmayacak (ilişki −6).`;}
  else if(a==='git'){const q=V().ks;if(q&&!S.aktif&&!S.savas){S.hedef=q.c;S.hedefYer=null;try{if(S.mod==='sehir')S.mod='dunya';yolaBasla(true);}catch(e){}if(!S.aktif)m=`Yol hazır değil; haritadan ${CA(q.c)} şehrine git.`;}}}
 if(m)S.son={metin:m,chg:[]};try{kaydet();}catch(e){}render();},true);
})();
