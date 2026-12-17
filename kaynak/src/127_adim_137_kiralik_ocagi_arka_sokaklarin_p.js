/* ================= ADIM 137: KİRALIK OCAĞI — arka sokakların patronu ================= */
(function(){
if(typeof window==='undefined'||window.__ocak137)return;window.__ocak137=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const hs=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const fm=n=>{try{return fmt(n);}catch(e){return String(n);}};
const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const Y=()=>{S.yeralti=S.yeralti||{};S.yeralti.heat=S.yeralti.heat||0;S.yeralti.saygi=S.yeralti.saygi||0;return S.yeralti;};
const O=()=>{S.ocak137=S.ocak137||{c:{}};S.ocak137.c=S.ocak137.c||{};return S.ocak137;};
const TUR={
 tahsilat:{ad:'Borç tahsilatı',ik:'📒',g:3,dur:3,od:[150,320],heat:4,risk:.05,un:1,not:'Borçlu esnafı sıkıştır.',minUn:0},
 koruma:{ad:'Kervan koruması',ik:'🐪',g:4,dur:5,od:[220,420],heat:1,risk:.1,un:1,sv:1,not:'Bir tüccarın kervanını şehir dışına kadar götür.',minUn:0},
 gozdagi:{ad:'Esnafa gözdağı',ik:'👊',g:4,dur:3,od:[260,480],heat:8,risk:.1,un:2,ko:3,sv:-2,not:'İnatçı bir esnafa gözünü korkut.',minUn:2},
 lord:{ad:'Lordun özel işi',ik:'🏛',g:5,dur:4,od:[300,600],heat:4,risk:.12,un:2,lord:10,not:'Lord, sarayın adını karıştırmak istemediği bir işi sana verdi.',minUn:4},
 kacirma:{ad:'Kaçırma ve fidye',ik:'🪢',g:6,dur:6,od:[800,1800],heat:18,risk:.28,un:4,ko:4,hus:6,not:'Zengin bir tüccar oğlunu kaçır, fidyeyi al.',minUn:9},
 suikast:{ad:'Suikast',ik:'🗡',g:6,dur:7,od:[900,2200],heat:25,risk:.35,un:6,ko:5,sv:-3,hus:8,lordz:-8,not:'Bir rakibin gözü sönecek; imzayı kimse bilmeyecek.',minUn:16}};
const UN=[[0,'Kiralık Ocağı'],[5,'Tanınmış Ocak'],[15,'Gölge Teşkilatı'],[30,'Yeraltı Hükümdarı']];
const unAd=u=>UN.filter(x=>u>=x[0]).pop()[1];
const cap=o=>Math.min(40,12+Math.floor(o.un/2));
const mesgul=()=>S.aktif||S.savas||S.duello||S.enc;
const meşgulBirlik=o=>(o.akt||[]).reduce((a,x)=>a+x.gon,0);
const own=c=>{try{return sahipOf(c)==='oyuncu';}catch(e){return false;}};
const hafta=()=>Math.floor(S.gun/7);
function teklifler(c,o){const un=o.un,izin=Object.keys(TUR).filter(k=>un>=TUR[k].minUn),h=hs('ocak'+c+'|'+hafta()),r=[];
 for(let i=0;i<4;i++){const k=izin[(h>>>(i*3))%izin.length],T=TUR[k],f=((h>>>(i*5+1))%100)/100,id=c+'|'+hafta()+'|'+i;
  if(o.bitti&&o.bitti[id])continue;
  const L=(typeof kulIsim==='function'?kulIsim(c).h:['Bilinmeyen']);
  r.push({id,k,od:Math.round((T.od[0]+(T.od[1]-T.od[0])*f)*(0.8+(CITY_EK[c].b||1)*0.1)),hedef:L[(h>>>(i*4))%L.length]});}
 return r;}
function icerik(){const c=S.sehir,o0=O(),o=o0.c[c],y=Y(),dis=mesgul()?'disabled':'';
 let h=`<div class="sec"><h4>🗡 Kiralık Ocağı · ${esc(CITIES[c].ad)}</h4>`;
 if(!o){const ok=(y.lider&&y.lider[c])||own(c),sg=(y.saygi||0)>=25;
  h+=`<p class="note">Arka sokakları yönetmenin zamanı geldi. Kiralık ocağı; para karşılığı iş görecek, kimsenin adını bilmediği bir kiralık birlik demektir: tahsilat, koruma, gözdağı, lord işleri… Şehri elinde tutuyorsan ya da buranın çetesinin başındaysan kurabilirsin.</p><p class="note">Şartlar: ${ok?'✅':'❌'} şehir senin ya da çete reisisin · ${sg?'✅':'❌'} saygı 25+ (şu an ${y.saygi||0}).</p><div class="chips"><button class="chip" data-a="krl" data-t="oc137" data-k="kur" ${ok&&sg&&S.para>=1500&&!dis?'':'disabled'}>🏚 Ocağı kur · 1500 akçe<small>Mahzende ilk altı kiralıkla başlarsın.</small></button></div></div>`;return h;}
 const bos=o.n-meşgulBirlik(o);
 h+=`<p class="note">Rütbe: <b>${unAd(o.un)}</b> · ün ${o.un} · ${o.n}/${cap(o)} kiralık (boşta ${bos}) · tecrübe ${Math.round(o.tec)} · tamamlanan iş ${o.say||0}.${own(c)?' Şehir senin: ocak haftalık himaye parası getirir.':''}</p>`;
 h+=`<div class="chips"><button class="chip" data-a="krl" data-t="oc137" data-k="al" ${o.n+3<=cap(o)&&S.para>=450&&!dis?'':'disabled'}>🧑‍🤝‍🧑 3 kiralık tut · 450 akçe<small>Sınır ${cap(o)}; ün arttıkça yükselir.</small></button><button class="chip" data-a="krl" data-t="oc137" data-k="egit" ${S.para>=300&&o.tec<60&&!dis?'':'disabled'}>🥋 Birliği eğit · 300 akçe<small>Tecrübe +10 (en çok 60).</small></button></div></div>`;
 if((o.akt||[]).length){h+='<div class="sec"><h4>⏳ Sürmekte olan işler</h4>';o.akt.forEach(a=>{const T=TUR[a.k];h+=`<p class="note">${T.ik} ${T.ad} · ${a.gon} kiralık · ${Math.max(0,a.bit-S.gun)} gün kaldı · ödül ${fm(a.od)}</p>`;});h+='</div>';}
 const L=teklifler(c,o);
 h+=`<div class="sec"><h4>📜 Bu haftanın işleri</h4><p class="note">Yeni teklifler haftada bir gelir. Ünün arttıkça ağır işler (kaçırma, suikast) açılır.</p><div class="chips">`;
 if(!L.length)h+='<p class="note">Bu hafta başka teklif yok.</p>';
 L.forEach(t=>{const T=TUR[t.k],p=Math.round(100*oran(o,T,y));h+=`<button class="chip" data-a="krl" data-t="oc137" data-k="is" data-id="${t.id}" data-tur="${t.k}" data-od="${t.od}" data-hd="${esc(t.hedef)}" ${bos>=T.g&&!dis&&(y.heat||0)<95?'':'disabled'}>${T.ik} ${T.ad} · ${fm(t.od)} akçe<small>${T.g} kiralık · ${T.dur} gün · başarı ≈ %${p} · aranma +${T.heat}${T.ko?' · korku +'+T.ko:''}</small></button>`;});
 return h+'</div></div>';}
function oran(o,T,y){return cl(.62-T.risk+o.tec/300+o.un/150-(y.heat||0)/300,.12,.92);}
/* sekmeyi arka sokaklara ekle */
const _pi=panelIcerik;
PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 let sk='dovus';try{sk=UI.arkaSek||'dovus';}catch(e){}const my=sk==='ocak';
 const btn=`<button class="${my?'on':''}" data-a="krl" data-t="y85" data-k="sek" data-v="ocak">🗡 Kiralık ocağı</button>`;
 const i=h.indexOf('<div class="seg wrap">');if(i<0)return h;const j=h.indexOf('</div>',i);
 let out=h.slice(0,j)+btn+h.slice(j);
 if(my){const a=out.indexOf('</div>',out.indexOf('<div class="seg wrap">'))+6;out=out.slice(0,a)+'<div>'+icerik()+'</div>';
  const s0=out.indexOf('<div class="seg wrap">'),s1=out.indexOf('</div>',s0);
  out=out.slice(0,s0)+out.slice(s0,s1).replace(/class="on" data-a="krl" data-t="y85" data-k="sek" data-v="(?!ocak)/g,'class="" data-a="krl" data-t="y85" data-k="sek" data-v="')+out.slice(s1);}
 return out;}});
/* eylemler */
const _kt=krlTik;
krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='oc137'))return _kt.apply(this,arguments);
 const c=S.sehir,O0=O(),o=O0.c[c],y=Y();let m=null,chg=[];
 try{
  if(mesgul())return true;
  if(d.k==='kur'){const ok=(y.lider&&y.lider[c])||own(c);if(o||!ok||(y.saygi||0)<25||S.para<1500)return true;S.para-=1500;O0.c[c]={kur:S.gun,n:6,tec:5,un:0,say:0,akt:[],bitti:{}};m=`🏚 ${CITIES[c].ad} arka sokaklarında eski bir mahzene yerleştin; altı kiralık seni bekliyor. Kiralık ocağı kuruldu.`;chg=[['Ocak kuruldu',true]];}
  else if(o&&d.k==='al'){if(o.n+3>cap(o)||S.para<450)return true;S.para-=450;o.n+=3;m='🧑‍🤝‍🧑 Üç yeni kiralık ocağa katıldı.';chg=[['Kiralık +3',true]];}
  else if(o&&d.k==='egit'){if(S.para<300||o.tec>=60)return true;S.para-=300;o.tec=Math.min(60,o.tec+10);m='🥋 Kiralıklar bir hafta boyunca talim yaptı; el çabukluğu arttı.';chg=[['Tecrübe +10',true]];}
  else if(o&&d.k==='is'){const T=TUR[d.tur];if(!T||o.n-meşgulBirlik(o)<T.g||(y.heat||0)>=95)return true;const id=d.id;if(o.bitti[id])return true;o.bitti[id]=1;
   o.akt.push({id,k:d.tur,gon:T.g,bit:S.gun+T.dur,od:+d.od,hd:d.hd});m=`${T.ik} ${T.ad} işini üstlendin: ${T.g} kiralık yola çıktı; ${T.dur} günde haber gelecek.`;chg=[['İş başladı',true]];}
 }catch(e){if(window.console)console.error('oc137',e);}
 if(m)S.son={metin:m,chg};kaydet();render();return true;};
/* sonuçlandırma ve haftalık gelir */
function bitir(c,o,a){const T=TUR[a.k],y=Y(),p=oran(o,T,y);const ok=Math.random()<p;let m='',chg=[];
 if(ok){S.para+=a.od;o.un+=T.un;o.say=(o.say||0)+1;o.tec=Math.min(60,o.tec+3);y.saygi+=T.un;y.heat=cl(y.heat+T.heat,0,100);
  if(T.ko)S.korku=cl((S.korku||0)+T.ko,0,100);if(T.sv)S.halkSev=cl((S.halkSev==null?50:S.halkSev)+T.sv,0,100);if(T.hus)S.husumet=cl((S.husumet||0)+T.hus,0,100);
  if(T.lord&&S.lordIliski)S.lordIliski[c]=cl((S.lordIliski[c]||0)+T.lord,0,100);
  if(T.lordz&&S.lordIliski&&Math.random()<.5)S.lordIliski[c]=cl((S.lordIliski[c]||0)+T.lordz,0,100);
  m=`${T.ik} ${T.ad} tamam: ${a.hd?a.hd+' ile iş bitti. ':''}+${fm(a.od)} akçe, ün +${T.un}.`;}
 else{const kay=Math.max(1,Math.floor(a.gon*(a.k==='suikast'||a.k==='kacirma'?.6:.35)));o.n=Math.max(2,o.n-kay);y.heat=cl(y.heat+T.heat*1.5,0,100);const ceza=Math.min(S.para,Math.round(a.od*.3));S.para-=ceza;
  if(T.ko)S.korku=cl((S.korku||0)+1,0,100);
  m=`${T.ik} ${T.ad} ters gitti! ${kay} kiralık geri dönmedi${ceza?`, ${fm(ceza)} akçe rüşvet ve ceza ödedin`:''}. Aranma +${Math.round(T.heat*1.5)}.`;}
 try{gunlukYaz(m);}catch(e){}try{S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}catch(e){}try{toast(m.slice(0,70));}catch(e){}
 if(ok&&(a.k==='suikast'||a.k==='kacirma')){S.hikayeKart={baslik:a.k==='suikast'?'Gölgede bir ölüm':'Fidye ödendi',satir:[a.k==='suikast'?`${esc(a.hd)} sabaha çıkamadı. Kimse seni bilmiyor; ama sokak biliyor.`:`${esc(a.hd)}’ın ailesi fidyeyi ödedi; kimse tek kelime etmedi.`,'Kiralıkların adı fısıltıyla anılır.'],odul:`+${fm(a.od)} akçe · ün +${T.un}`,dugme:'Tamam'};}}
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const O0=O();
 Object.keys(O0.c).forEach(c=>{const o=O0.c[c];if(!o)return;
  const kalan=[];(o.akt||[]).forEach(a=>{if(S.gun>=a.bit)bitir(c,o,a);else kalan.push(a);});o.akt=kalan;
  if(S.gun%7===4){const gel=(own(c)?o.n*6+(CITY_EK[c].b||1)*30:o.n*3),gid=o.n*3,net=gel-gid;S.para=Math.max(0,S.para+net);
   if(own(c)){const y=Y();y.heat=Math.max(0,y.heat-2);}
   const m=`🗡 ${CITIES[c].ad} ocağı: himaye ${fm(gel)} − masraf ${fm(gid)} = ${net>=0?'+':''}${fm(net)} akçe.`;S.raporlar=S.raporlar||[];S.raporlar.unshift({gun:S.gun,m});S.raporlar=S.raporlar.slice(0,14);}});
 }catch(e){if(window.console)console.error('oc137g',e);}return r;};}catch(e){}
})();
