/* ================= ADIM 152b: SARAY HANIMLARI — GİZLİ İKNA (şans, beceri, kritik başarı) ================= */
(function(){
if(window.__y152)return;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const H=s=>{s=String(s);let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return h>>>0;};
const KUL=c=>{try{return SEHIR_KULTUR(c);}catch(e){return 'osm';}};
const ROL={osm:['Haseki','Kadın efendi','İkbal','Gözde','Cariye'],saf:['Başhanım','Hanım','Gözde','Cariye','Nedime'],kir:['Baş hatun','Hatun','Hatun','Cariye','Cariye'],
 ven:['Doj’un eşi','Soylu hanım','Hanım','Nedime','Nedime'],alm:['Kontes','Soylu hanım','Hanım','Nedime','Nedime'],fra:['Kraliçe','Saray hanımı','Saray hanımı','Nedime','Nedime'],
 mos:['Çariçe','Boyar hanımı','Hanım','Nedime','Nedime'],leh:['Kraliçe','Saray hanımı','Hanım','Nedime','Nedime'],ita:['Düşes','Soylu hanım','Hanım','Nedime','Nedime']};
const cok=k=>k==='osm'||k==='saf'||k==='kir';
function sahibi(c){try{const E=CITY_EK[c];if(!E)return null;if(/Papa|Kardinal|Belediye reisi/.test(E.unvan||''))return null;return E.lord;}catch(e){return null;}}
/* Lordun hanımları: şehir + hükümdar (veya lord) adına göre sabit */
const ONB={};
const HUR={id:'hurrem',ad:'Hürrem Sultan',rol:'Haseki Sultan',sad:101,ozel:'hurrem'};
function esler(c){const L=esler0(c);try{if(c==='istanbul'&&L.length&&/Kanuni/.test(sahibi(c)||'')&&yilNow()<1558.3){const o=L.slice();o[0]=HUR;return o;}}catch(e){}return L;}
function esler0(c){const lord=sahibi(c);if(!lord)return [];const key=c+'|'+lord;if(ONB[key])return ONB[key];
 const kul=KUL(c),mix=ROL[kul]||ROL.ita,n=cok(kul)?3+H(key+'n')%3:2+H(key+'n')%2;const L=(ADLAR&&ADLAR.k&&(ADLAR.k[kul]||ADLAR.k.osm))||['Ayşe','Fatma','Zeynep','Hatice','Safiye'];const out=[];
 for(let i=0;i<n;i++){const ad=L[H(key+'a'+i)%L.length];const sad=i===0?80+H(key+'s0')%21:10+H(key+'s'+i)%81;out.push({id:key+'#'+i,i,ad,rol:mix[Math.min(i,mix.length-1)],sad});}
 // aynı isim tekrarlanmasın
 const g={};out.forEach((e,i)=>{if(g[e.ad]){e.ad=L[(H(key+'b'+i)+i+1)%L.length];}g[e.ad]=1;});
 return ONB[key]=out;}
const YS=()=>{S.yasak152=S.yasak152||{son:{},yasak:{},dost:{},deneme:0};return S.yasak152;};
const KISA={sir:{ad:'Şiir ve iltifat',i:'🌹',mod:0,risk:0,krit:0,not:'Söz ustalığına dayanır.'},hediye:{ad:'Gizli armağan (hediye)',i:'🎁',mod:9,risk:2,krit:2,not:'Elinde bir hediye olmalı; harcanır.'},gece:{ad:'Gece buluşma ayarla',i:'🌙',mod:15,risk:12,krit:4,not:'Çok daha tehlikeli.'}};
const sirBonus=p=>{const x=(window.__eser133||[]).find(z=>z.id===p);if(!x)return -6;return (x.tur==='ask'?8:4)+(x.q||1)*3;};
function sansHesap(e,kt,p){if(e.ozel)return {bas:0,kri:0,fel:0};const hit=(S.beceri&&S.beceri.hitabet)||0,iz=(S.beceri&&S.beceri.izsurme)||0;const T=KISA[kt];const ys=YS();const dost=ys.dost[e.id]?1:0;
 const bec=Math.min(35,hit/6+iz/20);
 const baz=40-0.34*e.sad;
 const bas=cl(Math.round(baz+bec+T.mod+dost*12+(kt==='sir'?sirBonus(p):0)),3,88);
 const kri=cl(Math.round(1.5+hit/22-e.sad/30+T.krit+dost*4+(kt==='sir'&&p&&sirBonus(p)>0?3:0)),1,32);
 const fel=cl(Math.round(3+e.sad/9+T.risk-hit/70-dost*6),1,35);
 return {bas,kri:Math.min(kri,bas),fel};}
const baglilik=s=>s>100?'Sarayın kalbi · ulaşılmaz':s>=85?'Lorda çok sadık':s>=60?'Sadık':s>=35?'Mesafeli':'Küskün';
const hediyeVar=()=>Object.keys(MALLAR).some(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);
function kalan(e){const g=YS().son[e.id];return g==null?0:Math.max(0,3-(S.gun-g));}
function girisHTML(c){if(S.cins==='kadin'||!sahibi(c))return '';const L=esler(c);if(!L.length)return '';const ys=YS();const kap=ys.yasak[c]&&ys.yasak[c]>S.gun;
 return `<div class="sec"><h4>🌙 Saray hanımları (gizli)</h4></div><p class="note">${esc(sahibi(c))}’ın sarayında ${L.length} hanım var. Her birinin lorda bağlılığı farklı; sadık olanı ikna etmek çok zor, küskün olanı daha kolay. Yakalanırsan bedeli ağırdır.</p><div class="chips"><button class="chip" data-a="krl" data-t="y152" data-k="ac" ${S.aktif||kap?'disabled':''}>🌙 Gizli görüşme ayarla<small>${kap?'Saraya girişin '+(ys.yasak[c]-S.gun)+' gün yasak':'Şans ve becerine bağlı; kritik başarı mümkün'}</small></button></div>`;}
function yasakHTML(){const U=UI.yasak,c=U.c,L=esler(c),ys=YS();const kul=KUL(c);if(U.i!=null&&!L[U.i]){U.i=null;U.sonuc=null;}/* 161: liste değiştiyse eski seçim boşa düşmesin */
 let h=`<div class="win"><h3>🌙 Saray hanımları · ${esc(CITIES[c].ad)}</h3><div class="tx"><p class="muted">${esc(sahibi(c))}’ın sarayında hanımlara gizlice yaklaşmak büyük risktir. Şansın; hitabetin ve izsürme becerinle artar, hanımın lorda bağlılığıyla azalır.</p></div>`;
 if(U.sonuc){const r=U.sonuc,e=L[U.i];h+=diyalogHTML(portre({tip:e.ozel?'dul':'kiz',kul,seed:e.ozel?'hurrem-sultan':e.id,ruh:r.t==='kritik'||r.t==='basari'?'mutlu':r.t==='fel'?'kizgin':'notr',konusuyor:true}),e.ad,e.rol,r.m,'o');
  h+=`${sonHTML?sonHTML():''}<div class="chips"><button class="chip" data-a="krl" data-t="y152" data-k="geri">↩ Hanımlara dön</button><button class="chip exit" data-a="krl" data-t="y152" data-k="kapat">🚪 Salona dön</button></div></div>`;return h;}
 if(U.i==null){h+='<div class="chips">'+L.map((e,i)=>{const kl=kalan(e);return `<button class="chip" data-a="krl" data-t="y152" data-k="sec" data-n="${i}" ${kl?'disabled':''}>${i===0?'👑':'🌙'} ${esc(e.ad)} · ${esc(e.rol)}<small>${baglilik(e.sad)}${ys.dost[e.id]?' · gizli dostun':''}${kl?' · '+kl+' gün sonra':''}</small></button>`;}).join('')+`<button class="chip exit" data-a="krl" data-t="y152" data-k="kapat">🚪 Vazgeç</button></div></div>`;return h;}
 const e=L[U.i];h+=diyalogHTML(portre({tip:e.ozel?'dul':'kiz',kul,seed:e.ozel?'hurrem-sultan':e.id,ruh:'notr'}),e.ad,e.rol,(e.ozel?'Haseki Sultan başını dik tutmuş, soğuk bir bakışla seni süzüyor. Ona yaklaşmak ne kadar akıllıca?':`${baglilik(e.sad)} biri gibi duruyor. Ona nasıl yaklaşacaksın?`),'o');
 const ESR=window.__eser133||[],bil=Object.keys(((S.oz133||{}).bil)||{}).filter(id=>ESR.some(x=>x.id===id));
 const dugme=(k,T,p,ad)=>{const s=sansHesap(e,k,p);return `<button class="chip" data-a="krl" data-t="y152" data-k="dene" data-n="${k}" data-p="${p||''}">${ad}<small>%${s.bas} başarı · %${s.kri} kritik · %${s.fel} yakalanma riski${T.not?' · '+T.not:''}</small></button>`;};
 h+='<div class="chips">';
 bil.forEach(id=>{const x=ESR.find(z=>z.id===id);h+=dugme('sir',{not:x.sair+(x.tur==='ask'?' · aşk şiiri, çok etkili':'')},id,'📜 '+esc(x.ad)+' oku');});
 h+=dugme('sir',{not:bil.length?'Şiirsiz iltifat daha zayıf.':'Şiir öğrenmedin (handaki ozanlardan öğren).'},'','🌹 İltifat et (şiirsiz)');
 if(hediyeVar())h+=dugme('hediye',KISA.hediye,'',KISA.hediye.i+' '+KISA.hediye.ad);
 h+=dugme('gece',KISA.gece,'',KISA.gece.i+' '+KISA.gece.ad);
 h+=`<button class="chip" data-a="krl" data-t="y152" data-k="geri">↩ Geri</button></div></div>`;
 return h;}
const HUR_SOZ=['Hürrem Sultan sözünü bitirmene izin vermedi. Soğuk bir bakışla seni süzdü: "Padişahımın sarayında böyle laflar edilmez. Çık dışarı." Muhafızlar kapıyı gösterdi.','Hürrem Sultan elini kaldırıp seni susturdu. "Ben Haseki Sultan\'ım. Padişahımın adını ağzına alırken bile dikkat et." Arkasını dönüp gitti.','Hürrem Sultan tek kelime etmeden nedimelerine işaret etti; seni sessizce kapıya kadar geçirdiler. Hiçbir söz, hiçbir armağan bu kapıyı açmaz.'];
function dene(kt,pid){const U=UI.yasak;if(!U||U.i==null)return;const c=U.c,L=esler(c),e=L[U.i];if(!e||!KISA[kt]||kalan(e))return;
 if(e.ozel==='hurrem'){const ys=YS(),p=snap();ys.son[e.id]=S.gun;kazan('hitabet',1);const m=HUR_SOZ[Math.floor(Math.random()*HUR_SOZ.length)];S.son={metin:m,chg:fark(p)};U.sonuc={t:'ret',m,roll:0};kaydet();render();return;}
 if(kt==='hediye'){const g=Object.keys(MALLAR).find(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);if(!g)return;S.stok[g]--;}
 const s=sansHesap(e,kt,pid),r=Math.floor(Math.random()*100),ys=YS(),p=snap();const lord=sahibi(c);const L2=S.lordIliski=S.lordIliski||{};let t,m;
 ys.son[e.id]=S.gun;ys.deneme++;kazan('hitabet',3);
 if(r<s.kri){t='kritik';const odul=150+e.sad*3;S.para+=odul;kazan('bilgi',8);ys.dost[e.id]=S.gun;
  m=`Kritik başarı! ${e.ad} bütün çekincelerini bıraktı; seni gizli bir dost olarak kabul etti. Kıymetli bir yüzük hediye etti (${odul} akçe değerinde) ve saraydaki sırları fısıldadı. Artık sana yardım edecek.`;}
 else if(r<s.bas){t='basari';const odul=50+e.sad;S.para+=odul;kazan('bilgi',3);
  m=`İkna ettin. ${e.ad} gizlice seni dinledi; vedalaşırken küçük bir armağan (${odul} akçe) bıraktı. Bu işin sonu iyi bitebilir; ama kimse bilmemeli.`;}
 else if(r>=100-s.fel){t='fel';const ceza=Math.min(S.para,100+e.sad*4),kayip=15+Math.round(e.sad/4);S.para-=ceza;L2[c]=cl((L2[c]||0)-kayip,0,100);S.itibar=Math.max(0,S.itibar-(30+e.sad));ys.yasak[c]=S.gun+30;
  m=`Yakalandın! ${e.ad} seni lorda ihbar etti; ${lord} öfkeyle seni saraydan kovdu. ${ceza} akçe ceza ödedin, lordla ilişkin −${kayip}, nam kaybettin. Otuz gün saraya giremezsin.`;gunlukYaz(`${CITIES[c].ad} sarayında yakalandın; ceza ödedin.`);}
 else{t='ret';m=`${e.ad} nazikçe ama kesin biçimde reddetti. Bu sefer kimse bir şey öğrenmedi; ama tekrar denemek için birkaç gün beklemelisin.`;}
 const chg=fark(p);if(t==='fel'){}S.son={metin:m,chg};U.sonuc={t,m,roll:r};kaydet();render();}
const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{try{if(k==='lord'&&UI.yasak&&UI.yasak.c===S.sehir)return yasakHTML();}catch(e){if(window.console)console.error('y152',e);UI.yasak=null;}
 try{if(k==='lord'&&!UI.yasak){const sk=UI.sarSek||'huzur';const gir=nam()>=1||(S.kabulIzin&&S.kabulIzin[S.sehir]===S.gun);if(sk==='huzur'&&gir)h+=girisHTML(S.sehir);}}catch(e){if(window.console)console.error('y152g',e);}return h;}});
const _k=krlTik;krlTik=function(a,b){if(a==='krl'&&b&&b.dataset&&b.dataset.t==='y152'){const d=b.dataset;
  if(d.k==='ac'){if(!S.aktif&&sahibi(S.sehir))UI.yasak={c:S.sehir,i:null,sonuc:null};render();return true;}
  if(d.k==='sec'){if(UI.yasak){UI.yasak.i=+d.n;UI.yasak.sonuc=null;}render();return true;}
  if(d.k==='dene'){dene(d.n,d.p);return true;}
  if(d.k==='geri'){if(UI.yasak){UI.yasak.i=null;UI.yasak.sonuc=null;}render();return true;}
  if(d.k==='kapat'){UI.yasak=null;render();return true;}
  return true;}
 return _k.apply(this,arguments);};
window.__y152={esler,sansHesap,KISA,dene,yasakHTML};
})();
