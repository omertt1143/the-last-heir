/* SEFER ÇAĞRISI: hizmetindeki lord mektup yazar ve seni savaşa çağırır (window.__sf78; durum S.sf78)
   Emir kaydı ve puanı eskisi gibi oyun_23'tedir (S.vs227.emir, t:'sefer' {c şehir, k düşman, guc, son gün, para}); burası çağrıyı üretir, mektubu, savaşı ve teşekkürü gösterir.
   • Paralı askere 30–38 günde bir çağrı gelir (ilki 4 gün sonra), tımarlıya öteki emirlerin arasında. Arada bir lordun kısa mektubu gelir (MEK). Görülen mektup bir daha çıkmaz.
   • Düşman sayısı çağrı anındaki ordunun büyüklüğüne göredir ve mektupta yazan sayıda gelir. Savaş canlı savaş ekranında oynanır (S.savas.sf78).
   • Mektup yalnız oyuncu şehirde ya da haritada boştayken açılır; mekân içinde, yolda, başka pencere varken bekler.
   Karakter › Hizmet bölümünü de burası çizer. */
(function(){
'use strict';
if(typeof window==='undefined'||typeof document==='undefined'||!document.body||!document.head||window.__sf78||!window.__vs227f||typeof process!=='undefined'&&process.versions&&process.versions.node)return;
const VS=window.__vs227f,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),R0=Math.round,E=(x,e)=>{try{return ekle(x,e);}catch(z){return x;}};
const kac=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const CA=c=>(CITIES[c]||{}).ad||c,KA=k=>{try{return KUL_AD[k]||k;}catch(e){return k;}},LA=c=>{try{return CITY_EK[c].lord;}catch(e){return 'Bey';}},UN=c=>{try{return CITY_EK[c].unvan;}catch(e){return '';}};
const ST=()=>{const s=S.sf78=S.sf78||{};s.gor=s.gor||[];s.kz=s.kz||0;s.n=s.n||0;return s;};
const lord=()=>S.hizmet&&S.hizmet.lord,parali=()=>!!(S.hizmet&&S.hizmet.tur==='parali'),emir=()=>{const e=S.vs227&&S.vs227.emir;return e&&e.t==='sefer'?e:null;};
const uzak=c=>{if(c===S.sehir)return 0;try{return gunNokta(S.poz218||CITIES[S.sehir],CITIES[c]);}catch(e){return 6;}};
const yuz=(c,ruh)=>{try{return portre({tip:'lord',kul:SEHIR_KULTUR(c),seed:c+'lord',ruh:ruh||'notr',uid:'sf78'});}catch(e){return '';}};
const ogr=()=>!!(S.rp229z&&!S.rp229serbest);

/* ================= METİNLER ================= */
const CAGRI=[
 'Paranı kışlada otur diye vermiyorum. {k} askeri sınıra dayandı. Adamlarını topla, {cy} gel.',
 'Gözcülerim dün gece {c} yakınında ateş saymış. Ateşin başındakiler bizden değil. Orada buluşalım.',
 'Komşu köyler yanıyor. Ben sağ kolu tutarım, sol kolda güvendiğim biri lazım. O kişi sensin.',
 'Bu mektubu eyerin üstünde yazıyorum, yazım ondan bozuk. {k} ordusu {c} yolunda. Çabuk ol.',
 'Beylerim kararsız, sen değilsin. Bu yüzden önce sana yazdım. {c} önünde sancağımı göreceksin.',
 'Geçen sefer iyi dövüştün diyorlar. Bir de gözümle göreyim. {k} askeri {c} önünde bizi bekliyor.',
 'Kış gelmeden bu işi bitirmek istiyorum. {k} beyleri anlaşmaya gelmedi, kılıçla konuşacağız. Yerin {c}.',
 'Ulağım yolda iki kez saldırıya uğradı, bu mektup üçüncüsü. Demek ki korkuyorlar. {cy} gel, haklı çıkaralım.',
 'Karşımızdaki komutan genç ve öfkeli. İkisi bir araya gelince hata yapar. O hatayı yapınca orada ol.',
 'Askerlerime senin geleceğini söyledim, sesleri değişti. Beni yalancı çıkarma. {c}, vakit kaybetmeden.',
 'Barış konuşması bitti, masayı ben devirdim. Şimdi bedelini birlikte ödeyelim. {k} ordusu {c} önünde.',
 'Sana kolay bir iş demeyeceğim. Ama kazanırsak adını benimkinin yanına yazdırırım. {c}.'];
/* lordun kısa mektupları: [metin, [[cevap, ilişki, hizmet, akçe, karşılık]…]] */
const MEK=[
 ['Hesap defterine baktım, ücretin üç gün geç gitmiş. Kâtibi azarladım, farkını da yolladım. Bende hak kalmaz.',[['Teşekkür et',2,2,40,'“Parayı değil, sözünü tutmanı sevdim” diye yazdın.'],['Parayı geri yolla',5,3,0,'Kâtip keseyi geri görünce lorda koşmuş. Lord uzun süre gülmüş.']]],
 ['Oğlum senin gibi savaşçı olmak istiyormuş. Ona ne söyleyeyim? Doğrusunu yaz, süsleme.',[['“Önce okusun”',4,2,0,'Lord bu cevabı oğluna üç kez okutmuş.'],['“Gelsin, öğretirim”',3,5,0,'Oğlan o gece kılıcıyla uyumuş.']]],
 ['Sofrada adın geçti. Biri paralı askere güvenilmez dedi. Ben sustum, cevabı sen ver diye.',[['“Paramı alırım, sırtımı dönmem”',3,5,0,'Mektubun sofrada yüksek sesle okunmuş. O bey ertesi gün yemeğe gelmemiş.'],['“Haklı olabilir”',-1,1,0,'Lord kâğıdı katlamış, kimseye göstermemiş.']]],
 ['Sınır köylerinden birinde kuyu kurumuş. Askerimi yollarsam korkarlar. Sen olsan ne yapardın?',[['“Su arabası yolla, asker değil”',5,4,0,'Üç araba su gitmiş. Köylüler arabacıya senin adını sormuş.'],['“Köyü taşı”',1,2,0,'Köy taşınmış. Yaşlı bir adam yerinden kalkmamış.']]],
 ['Uyuyamıyorum. İnsan bey olunca herkes yanında, kimse karşısında oturmuyor. Buralara uğrarsan otur.',[['“Uğrarım”',4,2,0,'Lord hana haber salmış, gelirsen odan hazırmış.'],['“Ben de uyuyamıyorum”',6,2,0,'Cevap yazmamış. Ama mektubunu saklamış.']]],
 ['Bir tüccar senden şikâyetçi, adamların tavuklarını yemiş diyor. Tavuk on akçe eder, adın daha çok.',[['On akçeyi öde',4,3,-10,'Tüccar parayı almış, yanına bir de horoz istemiş. Vermemişler.'],['“Bizimkiler tavuk yemez”',-2,0,0,'Tüccar tüyleri getirmiş. Lord gülmemiş.']]],
 ['Rakibim sana benden çok para teklif edecek. Bunu biliyorum çünkü ben de onun adamına ettim. Haberin olsun.',[['“Sancağımı değiştirmem”',6,6,0,'Üç gün sonra o teklif geldi. Ulağı atına bindirip geri yolladın.'],['“Ne kadar teklif edecek?”',-3,0,60,'Lord altmış akçe yollamış. Yanında not yokmuş.']]],
 ['Son savaştan kalan bir sancak buldum, yarısı yanık. Atmaya elim varmadı. Sende dursun mu?',[['“Bende dursun”',5,4,0,'Yanık sancak çadırına asıldı. Askerler önünden geçerken susuyor.'],['“Ölenlerin köyüne ver”',7,3,0,'Köy meydanına dikmişler. Rüzgârda hâlâ dumanı kokuyormuş.']]]];
const SAG=['Sol kol dağılmadı, çünkü sen oradaydın. Paran burada. Hak ettin.','Savaştan önce adını soran olmamıştı. Şimdi herkes soruyor.','Karşı tarafın komutanı kaçarken seni göstermiş. Bunu övgü say.','Defterime iki şey yazdım: zaferi ve seni. Al, bu da ücretin.'];
const YEN=['Kaybettik. Ama kaçmadın, onu da gördüm. Yaranı sar, yine çağıracağım.','Toprak bizim değil bugün. Sen de hâlâ ayaktasın. İkisi de değişir.','Ağır oldu. Ücretinin yarısını yolluyorum, ölenlerin evine gitsin.'];
/* görülmeyen metinlerden sıradaki; hepsi görüldüyse baştan */
function sec(L,ad){const s=ST();let U=L.map((x,i)=>i).filter(i=>!s.gor.includes(ad+i));if(!U.length){s.gor=s.gor.filter(x=>x.slice(0,ad.length)!==ad);U=L.map((x,i)=>i);}const i=U[hsh(ad+S.gun+s.n+(S.ad||''))%U.length];s.gor.push(ad+i);return i;}

/* ================= ÇAĞRI ================= */
function uret(){const l=lord(),k=VS.devlet();if(!l||!k||k==='oyuncu')return null;const s=ST(),B=Object.keys(CITIES).filter(c=>CITY_EK[c]&&sahipOf(c)===k);const D=VS.dusmanlar(k).flatMap(x=>Object.keys(CITIES).filter(c=>sahipOf(c)===x).map(c=>[c,x]));if(!B.length||!D.length)return null;
 /* çok uzağa çağırmaz: kendi devletinin yakın şehirlerinden sınıra en yakın olanı */
 let Y=B.map(c=>[c,uzak(c)]).sort((a,b)=>a[1]-b[1]);const yk=Y.filter(x=>x[1]<=8);Y=(yk.length?yk:Y.slice(0,3)).map(x=>{const d=D.map(q=>[Math.hypot(CITIES[x[0]].x-CITIES[q[0]].x,CITIES[x[0]].y-CITIES[q[0]].y),q[1]]).sort((a,b)=>a[0]-b[0])[0];return [x[0],x[1],d[0],d[1]];}).sort((a,b)=>a[2]-b[2]).slice(0,3);
 const y=Y[hsh('sf'+S.gun+l)%Y.length],guc=cl(R0(Math.max(10,orduSay())*[.8,1,1.15,.9,1.25][s.n%5]),12,450);
 return {t:'sefer',c:y[0],k:y[3],guc,para:60+guc*5,son:S.gun+R0(y[1]*1.4)+9,yol:y[1]};}
const dolu=()=>!S||S.ekran!=='oyun'||ogr()||S.aktif||S.av97||S.panel||S.savas||S.duello||S.konusma||S.sohbet||S.olay161||S.dv67||S.hikayeKart||S.huzur||S.tanis||S.hanciKonus||S.dugun||S.ruya||S.parsomen||S.ogretici||S.olum||S.yerOlay||S.mola||S.enc||S.son||S.aw||S.kusatma||S.esirSecim||S.esir207||S.kov218||S.kr226||S.kv227||S.cephe||VS.kart()||(UI.sekme&&UI.sekme!=='harita')||(window.__sv50&&window.__sv50.acik)||(window.__fl54&&window.__fl54.acik&&window.__fl54.acik())||['bl208','sy220','nr225','sr210','vs227','sonkart','sinema','tk191','gz52','s134','nf193','yr67','mk61','sl79','al99','om99','kd99','sb63','hd96','rk95','rk95m','vs98','kt99','pr99'].some(i=>{const e=document.getElementById(i);return e&&e.offsetHeight>0;});
const mesgul=()=>!S||!S.hizmet||dolu();/* dolu: ekran meşgul, araya girilmez (hizmete bakmaz) */
/* sıradakini bul: savaş sonu teşekkürü → meydana varış → yeni çağrı → kısa mektup */
function sira(){if(mesgul())return null;const s=ST(),h=S.hizmet,a=h.lord+h.bas;
 if(s.id!==a){s.id=a;s.sn=S.gun+(S.gun-h.bas>4?1:4);s.mk=S.gun+12;s.bit=null;}
 if(s.bit)return {t:'bit'};const e=emir();
 if(e){if(e.c===S.sehir&&S.mod==='sehir'&&!e.gor78)return {t:'var'};return null;}
 if(S.vs227&&S.vs227.emir)return null;
 if(window.__yt78&&!window.__yt78.izin(8))return null;/* yeni çağrı ve mektup, son olaydan sonra nefes aldırır */
 if(parali()&&S.gun>=s.sn){if(!s.yeni){s.yeni=uret();if(s.yeni){s.n++;s.yeni.m=sec(CAGRI,'c');}else s.sn=S.gun+10;}if(s.yeni)return {t:'cagri'};}
 if(S.gun>=s.mk&&s.sn-S.gun>3){if(s.mi==null)s.mi=sec(MEK,'m');return {t:'mek'};}return null;}
const ertele=()=>{const s=ST();s.sn=S.gun+30+hsh('ar'+S.gun+s.n)%9;s.mk=S.gun+18;s.yeni=null;};

let ACK=null,CV=null;
function html(q){const s=ST(),l=lord(),dg=(k,t,a,c)=>`<button data-sf78="${k}" class="${c||''}">${t}${a?`<small>${a}</small>`:''}</button>`;
 const kagit=(m,ek,alt,ruh)=>`<div class="kt"><div class="bs"><i>${yuz(l,ruh)}</i><div><b>${kac(LA(l))}</b><small>${kac(UN(l))}, ${kac(CA(l))}</small></div></div><p>${m}</p>${ek||''}</div><div class="dg">${alt}</div>`;
 if(q.t==='cagri'){const e=s.yeni,m=CAGRI[e.m].replace('{cy}',E(CA(e.c),'ye')).replace('{c}',CA(e.c)).replace('{k}',KA(e.k)),y=uzak(e.c),az=orduSay()<e.guc*.6;
  return kagit(kac(m),`<div class="bl"><span>Yer<b>${CA(e.c)}</b><em>${y?y+' gün yol':'buradasın'}</em></span><span>Düşman<b>${e.guc} kişi</b><em>sende ${orduSay()}</em></span><span>Ödül<b>${fmt(e.para)}</b><em>akçe</em></span><span>Süre<b>${e.son-S.gun} gün</b><em>sonra geç</em></span></div>${az?'<small class="uy">Askerin az. Yola çıkmadan adam topla.</small>':''}`,(y?dg('git','Yola çık','','an')+dg('kabul','Geleceğim','önce hazırlan'):dg('kabul','Emrindeyim','','an'))+dg('ret','Gelemem','ilişki −6'));}
 if(q.t==='mek'){if(CV!=null){const c=MEK[s.mi][1][CV],x=[c[1]?`İlişki ${c[1]>0?'+':'−'}${Math.abs(c[1])}`:'',c[3]?`${c[3]>0?'+':'−'}${Math.abs(c[3])} akçe`:''].filter(Boolean).join(' · ');return kagit(kac(c[4]),`<small class="uy">${x}</small>`,dg('mekbit','Tamam','','an'),c[1]>0?'mutlu':'notr');}
  return kagit(kac(MEK[s.mi][0]),'',MEK[s.mi][1].map((c,i)=>dg('cv'+i,kac(c[0]),c[3]<0?-c[3]+' akçe':'')).join(''));}
 if(q.t==='bit'){const b=s.bit;return kagit(kac((b.ok?SAG:YEN)[b.m]),`<small class="uy">${[b.para?`+${fmt(b.para)} akçe`:'',b.il?`İlişki +${b.il}`:'',b.ok?`${s.kz}. zaferin`:''].filter(Boolean).join(' · ')}</small>`,dg('bitti','Tamam','','an'),b.ok?'mutlu':'notr');}
 const e=emir();return `<div class="kt"><h3>${CA(e.c)} önündeki ordugâh</h3><p>${kac(E(LA(l),'in'))} sancağı rüzgârda. Karşı tepede ${KA(e.k)} ateşleri görünüyor. Askerler sana yer açtı.</p><div class="bl iki"><span>Senin ordun<b>${orduSay()}</b></span><span>Düşman<b>${e.guc}</b></span></div></div><div class="dg">${dg('savas','Savaşa gir',orduSay()?'':'askerin yok',orduSay()?'an':'an kp')}${dg('sonra','Önce hazırlanayım',`${Math.max(0,e.son-S.gun)} gün vaktin var`)}</div>`;}
let el=null;
function kapat(){ACK=null;CV=null;if(el){el.remove();el=null;}}
function ciz(q){if(!el){el=document.createElement('div');el.id='sf78';document.body.appendChild(el);}ACK=q;q.s=S.sf78;el.style.setProperty('--ar',`url(${q.t==='var'?'kart/mekan/ordugah.jpg':'kart/arka/s_kamp_gece.jpg'})`);el.innerHTML='<div class="ic">'+html(q)+'</div>';}
function savasAc(){const e=emir();if(!e||e.c!==S.sehir||S.aktif||S.savas||!orduSay())return false;kapat();S.panel=null;UI.sekme='harita';savasBaslat({ad:KA(e.k)+' askerleri',sayi:e.guc});if(S.savas){S.savas.sf78=1;S.savas.kayit.push(E(LA(lord()),'in')+' sancağı altında dövüşüyorsun.');}kaydet();render();return true;}
{const f=savasBitir;savasBitir=function(s){const sv=S.savas,bz=sv&&sv.sf78&&!sv.bitti,r=f.apply(this,arguments);try{if(bz&&sv.bitti!==false&&S.hizmet&&emir()){const e=emir(),t=ST(),ok=s==='zafer';S.vs227.emir=null;S.vs227.sonEmir=S.gun;ertele();const l=lord();
  if(ok){t.kz++;VS.pEkle(40);t.bit={ok:1,para:e.para,il:5,m:sec(SAG,'s')};}else if(s==='cekildi')t.bit={ok:0,para:0,il:0,m:1};else{VS.pEkle(8);t.bit={ok:0,para:R0(e.para/2),il:2,m:2};}
  S.para+=t.bit.para;S.lordIliski[l]=cl((S.lordIliski[l]||0)+t.bit.il,-100,100);}}catch(x){if(window.console)console.error('sf78 savas',x);}return r;};}
document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-sf78]');if(!b||!S)return;ev.preventDefault();ev.stopImmediatePropagation();const k=b.dataset.sf78,s=ST(),e=s.yeni;
 if(k==='git'||k==='kabul'){if(!e)return kapat();VS.emirKabul(e);ertele();s.sn=Math.max(s.sn,e.son+7);kapat();kaydet();if(k==='git')window.__git25(e.c);else{toast('Çağrı Hizmet ekranında ve görevlerinde.');render();}return;}
 if(k==='ret'){VS.emirRet(e);ertele();kapat();kaydet();render();return;}
 if(k==='yol'){const x=emir();if(x)window.__git25(x.c);return;}
 if(k==='birak'){if(!UI.hz78b){UI.hz78b=1;setTimeout(()=>{UI.hz78b=0;},6000);render();return;}UI.hz78b=0;const m=hizmetBirak();if(S.vs227)S.vs227.emir=null;S.sf78=Object.assign(ST(),{yeni:null,mi:null,bit:null});S.son={metin:m,chg:[]};kaydet();render();return;}
 if(k==='yer'||k==='kadin'||k==='sofra'){const o=document.getElementById('sd203');if(o)o.remove();const c=b.dataset.c;if(k==='sofra')return window.__lh175.ziyafet(c);if(k==='kadin'&&S.sehir===c&&S.mod==='sehir'&&!S.aktif){const w=window.__fl54.kim(b.dataset.w);if(w)return window.__fl54.kisiAc(w,'y');}window.__git25(c);return;}
 if(k==='lord'){window.__git25(lord());return;}
 if(k==='savas'){{const o=document.getElementById('sd203');if(o)o.remove();}if(!savasAc()&&!orduSay())toast('Askerin yok. Arenadan ya da köylerden adam topla.');return;}
 if(k==='sonra'){const x=emir();if(x)x.gor78=1;kapat();kaydet();render();return;}
 if(/^cv/.test(k)){CV=+k.slice(2);const c=MEK[s.mi][1][CV],l=lord();if(c[3]<0&&S.para<-c[3]){CV=null;toast('Akçen yetmiyor.');return;}S.para+=c[3];VS.pEkle(c[2]);S.lordIliski[l]=cl((S.lordIliski[l]||0)+c[1],-100,100);s.mb=S.gun;ciz(ACK);s.mi=null;s.mk=S.gun+24;kaydet();return;}
 if(k==='mekbit'){s.mi=null;s.mk=S.gun+24;kapat();kaydet();render();return;}
 if(k==='bitti'){s.bit=null;kapat();kaydet();render();}},true);

/* ================= HİZMET EKRANI ================= */
function hizmetEk(){const h=S.hizmet;if(!h)return `<div class="hz78"><p>Kimsenin hizmetinde değilsin. Bir şehirde lordun salonuna gir, paralı asker olarak sancağına katıl. Her gün ücret alırsın, savaşa çağrılırsın, güven kazandıkça tımar yolu açılır.</p></div>`;
 const l=h.lord,s=ST(),il=S.lordIliski[l]||0,e=S.vs227&&S.vs227.emir,sf=emir(),N=parali()?HIZMET.timar:null,uc=parali()?R0((window.__er99?window.__er99.taban():6)+.8*orduSay()):0,gn=Math.max(0,S.gun-h.bas),nm=nam();
 const kutu=(a,b)=>`<span>${a}<b>${b}</b></span>`,sart=(ok,t)=>`<li class="${ok?'v':''}">${t}</li>`;
 return `<div class="hz78"><div class="bs"><i>${yuz(l,il>=30?'mutlu':'notr')}</i><div><b>${kac(LA(l))}</b><small>${kac(UN(l))}, ${kac(CA(l))}</small><em>${HIZMET[h.tur].ad}${h.koy?', tımar: '+kac(h.koy):''}</em></div></div>
 <div class="bl">${kutu('Hizmet',gn+' gün')}${uc?kutu('Günlük',uc+' akçe'):kutu('Haftalık',(HIZMET[h.tur].gelir||0)+' akçe')}${kutu('İlişki',il)}${kutu('Zafer',s.kz)}</div>
 ${sf?`<div class="em"><b>Savaşa çağrıldın: ${CA(sf.c)}</b><small>${KA(sf.k)} ordusu, ${sf.guc} kişi · ödül ${fmt(sf.para)} akçe · ${Math.max(0,sf.son-S.gun)} gün kaldı</small>${S.aktif?'':sf.c===S.sehir?'<button data-sf78="savas">Savaşa gir</button>':`<button data-sf78="yol">Yola çık (${uzak(sf.c)} gün)</button>`}</div>`:e?`<div class="em"><b>Efendinin emri</b><small>${kac(VS.emirMetin(e))}${e.son?` · ${Math.max(0,e.son-S.gun)} gün kaldı`:''}</small></div>`:`<div class="em so"><b>Şimdilik emir yok</b><small>Lordun seni gerektiğinde mektupla çağıracak. Bu arada ordunu büyüt.</small></div>`}
 ${N&&!sf?`<div class="tm"><b>Tımar almak için</b><ul>${sart(nm>=N.nam,`Nam: ${NAM[N.nam].ad}`)}${sart(il>=N.iliski,`İlişki ${il}/${N.iliski}`)}</ul></div>`:''}
 <div class="ik">${S.aktif||l===S.sehir?'':`<button class="lg" data-sf78="lord">Lorda git (${uzak(l)} gün)</button>`}${S.aktif?'':`<button class="lg" data-sf78="birak">${UI.hz78b?`Emin misin? İlişki −${parali()?5:25}`:'Hizmetten ayrıl'}</button>`}</div></div>`;}
{const f=karakterHTML;karakterHTML=function(){let h=f.apply(this,arguments);try{h=h.replace(/(<h4>⚜ Hizmet<\/h4>)\s*<p class="note">[\s\S]*?<\/p>/,(m,a)=>a+hizmetEk());}catch(e){if(window.console)console.error('sf78 hizmet',e);}return h;};}
/* çağrıldığın şehirdeyken, savaşı erteleyince resmin altında düğme */
function serit(){const e=emir(),a=document.getElementById('app');if(!e||!e.gor78||!a||S.sehir!==e.c||S.mod!=='sehir'||S.panel||S.aktif||S.savas||(UI.sekme&&UI.sekme!=='harita')||a.querySelector('.sf78s'))return;const w=a.querySelector('.win');if(!w)return;const rs=[...w.children].find(x=>x.tagName==='svg'||x.tagName==='IMG');
 (rs||w).insertAdjacentHTML(rs?'afterend':'afterbegin',`<div class="vs2y sf78s"><button data-sf78="savas">Ordugâh hazır: ${KA(e.k)} ordusu, ${e.guc} kişi<b>Savaşa gir</b></button></div>`);}
/* ================= GÖREVLER: savaş çağrısı, ziyafet daveti, yanına çağıran kadın ================= */
{const f=window.__vs227g,dgm=(k,c,t,w)=>S.aktif?'':`<button class="chip" data-sf78="${k}" data-c="${c}"${w?` data-w="${kac(w)}"`:''}>${t}</button>`,ora=c=>S.sehir===c&&S.mod==='sehir'&&!S.aktif;
 window.__vs227g=function(){const L=f.apply(this,arguments);try{const e=emir(),x=e&&L.find(q=>/^Efendinin emri/.test(q.b));if(x){x.ik='⚔';x.b=`Savaş çağrısı · ${Math.max(0,e.son-S.gun)} gün`;x.ip=ora(e.c)?'Buradasın, ordugâh seni bekliyor.':`${LA(lord())} çağırdı · ${uzak(e.c)} gün yol`;x.btn=ora(e.c)?'<button class="chip" data-sf78="savas">Savaşa gir</button>':dgm('yer',e.c,'Yola çık');}
  const Z=window.__lh175&&window.__lh175.Q().dvt||{};Object.keys(Z).forEach(c=>{if(CITIES[c]&&Z[c]>=S.gun)L.push({ik:'🍷',b:`Ziyafet daveti · ${Z[c]-S.gun} gün`,m:`${LA(c)} seni sofrasına bekliyor: ${CA(c)}`,ip:ora(c)?'Buradasın, sofra kuruldu.':uzak(c)+' gün yol. Şehre varınca sofra kurulur.',btn:ora(c)?dgm('sofra',c,'Sofraya otur'):dgm('yer',c,'Yola çık')});});
  const F=window.__fl54,D=S.yz54&&S.yz54.dav,w=D&&F&&F.kim(D.key);if(w&&CITIES[w.c])L.push({ik:'♥',b:`Davet · ${Math.max(0,D.son-S.gun)} gün`,m:`${w.ad} seni yanına çağırdı: ${CA(w.c)}`,ip:ora(w.c)?'Aynı şehirdesiniz.':uzak(w.c)+' gün yol',btn:dgm('kadin',w.c,ora(w.c)?'Yanına git':'Yola çık',D.key)});}catch(e){if(window.console)console.error('sf78 gorev',e);}return L;};}
{const f=render;render=function(){const r=f.apply(this,arguments);try{if(ACK&&ACK.s!==(S&&S.sf78))kapat();/* başka kayıt açıldı */if(S&&S.ekran==='oyun'&&S.hizmet){const q=ACK&&!mesgul()?ACK:ACK?null:sira();if(!q){if(ACK)kapat();}else if(!el||ACK!==q)ciz(q);serit();}else if(el)kapat();}catch(e){if(window.console)console.error('sf78',e);}return r;};}

const st=document.createElement('style');st.textContent=`
#sf78{position:fixed;inset:0;z-index:9740;display:flex;align-items:center;justify-content:center;padding:14px;background:linear-gradient(rgba(5,7,14,.45),rgba(5,7,14,.8)),var(--ar) center/cover;color:var(--k-y,#f4efe2);font-family:var(--k-f,Lora,Georgia,serif)}
#sf78 .ic{width:100%;max-width:400px}#sf78 .kt{background:linear-gradient(#f3e4c0,#dfc793);color:#3a2410;border:1px solid #8a6a34;border-radius:8px;padding:16px 16px 14px;box-shadow:0 12px 34px #000b}#sf78 .bs{display:flex;gap:12px;align-items:center}#sf78 .bs b{display:block;font-size:20px;line-height:1.15;color:#6b1f16}#sf78 .bs small{font-size:14px;color:#6a4d28}
#sf78 .bs i,.hz78 .bs i{flex:none;width:76px;height:89px;border-radius:9px;overflow:hidden;border:2px solid #b08a3e;background:#2a1c10}#sf78 .bs i svg,.hz78 .bs i svg{display:block;width:100%;height:100%}
#sf78 h3{margin:0;font-size:21px;color:#6b1f16;text-align:center}#sf78 p{margin:12px 0;font-size:17.5px;line-height:1.42}#sf78 .uy{display:block;text-align:center;font-size:15px;font-weight:700;color:#7a2a18;margin-top:8px}
#sf78 .bl{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;border-top:1px solid #a98a50;padding-top:9px;text-align:center}#sf78 .bl.iki{grid-template-columns:1fr 1fr}#sf78 .bl span{font-size:13px;color:#6a4d28;min-width:0}#sf78 .bl b{display:block;font-size:16px;line-height:1.2;color:#3a2410;overflow-wrap:anywhere}#sf78 .bl.iki b{font-size:26px}#sf78 .bl em{font-style:normal;font-size:13px}
#sf78 .dg{display:grid;gap:8px;margin-top:12px}#sf78 button{min-height:52px;border-radius:12px;border:1px solid var(--k-m,#d9a441);background:rgba(10,16,34,.9);color:inherit;font:inherit;font-size:17px;font-weight:700}#sf78 button small{display:block;font-size:13.5px;font-weight:400;opacity:.85}#sf78 .an{background:linear-gradient(#e6bd62,#a8792a);color:#241503}#sf78 .kp{filter:grayscale(.7)}
.hz78{display:flex;flex-direction:column;gap:8px;padding:0 10px 6px}.hz78 p{margin:0;font-size:15.5px;line-height:1.45}.hz78 .bs{display:flex;gap:12px;align-items:center}.hz78 .bs b{display:block;font-size:19px;color:var(--accent)}.hz78 .bs small{display:block;font-size:14.5px;color:var(--muted)}.hz78 .bs em{font-style:normal;font-size:15px}
.hz78 .bl{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}.hz78 .bl span{border:1px solid var(--line);border-radius:10px;padding:5px 2px;text-align:center;font-size:13.5px;color:var(--muted);background:rgba(0,0,0,.18)}.hz78 .bl b{display:block;white-space:nowrap;font-size:15px;color:var(--fg)}
.hz78 .em{border:1.5px solid var(--accent);border-radius:12px;padding:10px 12px;background:rgba(212,168,75,.12)}.hz78 .em.so{border:1px solid var(--line);background:rgba(0,0,0,.18)}.hz78 .em b,.hz78 .tm b{display:block;font-size:16.5px}.hz78 .em small{display:block;font-size:14px;line-height:1.35;color:var(--muted);margin-top:2px}
.hz78 button{width:100%;min-height:44px;margin:7px 0 0;border-radius:11px;border:1px solid var(--accent);font:inherit;font-size:16.5px;font-weight:700;color:#241503;background:linear-gradient(#e6bd62,#a8792a)}.hz78 .ik{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:7px}.hz78 .lg{margin:0;font-size:15px;color:var(--fg);background:var(--card)}.hz78 ul{display:flex;gap:18px;margin:3px 0 0;padding:0;list-style:none;font-size:15px}.hz78 li:before{content:'✕ ';color:#ff9d8a}.hz78 li.v:before{content:'✓ ';color:#8fe08a}
.sf78s button{position:absolute;left:10px;right:10px;bottom:12px;min-height:46px;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 12px;border-radius:11px;border:1.5px solid var(--accent);background:rgba(8,12,26,.93);color:var(--fg);font:inherit;font-size:14px;text-align:left}.sf78s b{flex:none;color:var(--accent);font-size:15.5px}
@media(max-height:770px){.hz78 .bs i{width:60px;height:70px}.hz78 .em{padding:7px 10px}}@media(max-height:690px){#sf78 p{font-size:16px;margin:9px 0}#sf78 button{min-height:46px}#sf78 .bs i{width:60px;height:70px}}`;document.head.appendChild(st);
window.__sf78={uret,sira,ST,savasAc,emir,mesgul,dolu,CAGRI,MEK,acik:()=>!!el};
})();
