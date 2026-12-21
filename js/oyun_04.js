/* ================= ADIM 24: CANLI HARİTA, YOL DURAKLARI, ÖZEL YERLER, AÇLIK ================= */
const HZOOM=[1,2,3.4];
const hsh=s=>{let h=2166136261;for(const ch of String(s)){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;};
const DENIZ_YOL=['izmir|kandiye','kandiye|venedik','kahire|kandiye','istanbul|kefe','kefe|trabzon','kandiye|napoli'];
const yolAnahtar=(p,q)=>[p,q].sort().join('|');
const YER_AD={
 harabe:{osm:'Eski Bizans harabesi',ven:'Terk edilmiş manastır',ita:'Terk edilmiş manastır',alm:'Yıkık şato',fra:'Yıkık şato',leh:'Yıkık şato',mos:'Yanmış ahşap kilise',kir:'Altın Orda türbesi',saf:'Eski ateşgede harabesi'},
 oba:{osm:'Yörük obası',kir:'Nogay obası',saf:'Şahseven obası',mos:'Kazak köyü',leh:'Kazak köyü',alm:'Çoban ağılı',fra:'Çoban ağılı',ita:'Çoban ağılı',ven:'Çoban ağılı'},
 kacak:{osm:'Firariler korusu',mos:'Kaçak köylüler ormanı',leh:'Kaçak köylüler ormanı',alm:'Kaçaklar sığınağı',fra:'Kaçaklar sığınağı',ita:'Kaçaklar sığınağı',ven:'Kaçaklar sığınağı',kir:'Kaçak esirler vadisi',saf:'Firariler vadisi'},
 maden:{osm:'Maden ocağı',alm:'Gümüş madeni',mos:'Demir ocağı',leh:'Tuz ve demir ocağı',saf:'Bakır madeni',kir:'Tuz ocağı',fra:'Demir ocağı',ita:'Mermer ocağı',ven:'Demir ocağı'}};
const YER_IK={kamp:'⛺',kacak:'🔥',harabe:'🏚',oba:'🐑',maden:'⛏'};
const YER_TUR_AD={kamp:'Haydut kampı',kacak:'Kaçaklar',harabe:'Harabe',oba:'Oba',maden:'Maden'};
const YER={};const rnd2=(L,h)=>L[h%L.length];
(function yerleriKur(){const TUR=['kamp','kacak','harabe','oba','maden','kamp','harabe','kamp','kacak'],kul2={};
 Object.keys(CITIES).forEach(c=>{const h=hsh('yer'+c);const R=ROADS.filter(r=>r.includes(c)&&!DENIZ_YOL.includes(yolAnahtar(r[0],r[1])));if(!R.length)return;
  const r=R[h%R.length],o=r[0]===c?r[1]:r[0],A=CITIES[c],B=CITIES[o],t=0.28+((h>>>5)%14)/100,dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,yan=((h>>>9)%2?1:-1)*(2.4+((h>>>11)%3)*0.7);
  const x=clamp(A.x+dx*t-dy/L*yan,6,314),y=clamp(A.y+dy*t+dx/L*yan,22,184),tur=TUR[(h>>>13)%TUR.length],kul=SEHIR_KULTUR(c);
  const HL=kulIsim(c).h;let hi=(h>>>3)%HL.length;for(let j=0;j<HL.length&&kul2[HL[hi]];j++)hi=(hi+1)%HL.length;const zaten=!!kul2[HL[hi]];if(tur==='kamp')kul2[HL[hi]]=1;const kyad=rnd2(KOYLER[c],h)[1];const ad=tur==='kamp'?ekle(HL[hi],'in')+' kampı'+(zaten?' · '+kyad:''):(YER_AD[tur][kul]||YER_TUR_AD[tur])+' · '+kyad;
  YER['y_'+c]={id:'y_'+c,c,x,y,tur,ad,sayi:15+((h>>>15)%5)*8*CITY_EK[c].b};});})();
const konumXY=k=>CITIES[k]||YER[k];
function gunSayisi(a,b){return gunNokta(konumXY(a),konumXY(b));}
function yolHaydutlu(p,q){return !DENIZ_YOL.includes(yolAnahtar(p,q))&&hsh(yolAnahtar(p,q)+Math.floor((S?S.gun:0)/7))%4===0;}
function hedefXY(a){return a.yer?YER[a.yer]:CITIES[a.to];}
function yolXY(a){const A=CITIES[a.from],B=hedefXY(a);return {x:A.x+(B.x-A.x)*a.p,y:A.y+(B.y-A.y)*a.p,sol:B.x<A.x};}
/* yürüyen birlik: at üstünde sancaklı bir süvari, ardında toz */
function birlikGuncelle(a){const P=yolXY(a),m=$('#birlik');if(m){if(a.deniz)m.setAttribute('class',denizde(P.x,P.y)?'gemide':'karada');m.setAttribute('transform',`translate(${P.x.toFixed(2)} ${P.y.toFixed(2)})`);const g=$('#yolGecen');if(g){g.setAttribute('x2',P.x);g.setAttribute('y2',P.y);}const k2=$('#yolKalan');if(k2){k2.setAttribute('x1',P.x);k2.setAttribute('y1',P.y);}}
 kameraTakip(P,false);}
function kameraTakip(P,ani){const k=document.querySelector&&document.querySelector('.harkap');if(!k||!k.scrollWidth||(UI.harZoom||1)<=1)return;
 const tx=P.x/320*k.scrollWidth-k.clientWidth/2,ty=P.y/190*k.scrollHeight-k.clientHeight/2;
 if(ani){k.scrollLeft=tx;k.scrollTop=ty;}else{k.scrollLeft+=(tx-k.scrollLeft)*0.3;k.scrollTop+=(ty-k.scrollTop)*0.3;}}
function harKaydir(){if(!S||!S.sehir||S.mod!=='dunya')return;const a=S.aktif&&S.aktif.tur==='yol'?S.aktif:null;kameraTakip(a?yolXY(a):CITIES[S.sehir],true);}
function adim(){const a=S&&S.aktif;if(!a||a.durdu){clearInterval(TICK);return;}
 a.p=Math.min(1,a.p+0.1/a.sure*UI.hiz);
 let gunGecti=false;
 while(Math.floor(a.p*a.gun+1e-9)>a.gecen&&a.gecen<a.gun){a.gecen++;gunIsle();gunGecti=true;}
 const dur=()=>{a.durdu=true;clearInterval(TICK);UI.sekme='harita';kaydet();render();window.scrollTo(0,0);};
 if(a.tur==='yol'&&!a.encBakildi&&a.p>=a.encAt){a.encBakildi=true;if(karsilasma()){dur();return;}}
 if(a.tur==='yol'&&a.duraklar&&(a.durakI||0)<a.duraklar.length&&a.p>=a.duraklar[a.durakI||0]){a.durakI=(a.durakI||0)+1;S.mola=molaKur(a);dur();return;}
 if(a.tur==='yol'&&a.yer&&a.p>=1&&!a.yerVardi){a.yerVardi=true;S.yerOlay={id:a.yer,cevap:null};dur();return;}
 if(a.p>=1){clearInterval(TICK);bitir();return;}
 const b=$('#sbar');if(b)b.style.width=Math.round(a.p*100)+'%';
 if(a.tur==='yol')birlikGuncelle(a);
 if(gunGecti){const df=$('#dovmeFaz');if(df&&a.tur==='kilic')df.textContent=dovmeFaz(a);const l=$('#slab b');if(l)l.textContent=a.gecen+'/'+a.gun+' gün';const tbi=$('#tbinfo');if(tbi)tbi.textContent=`${S.ad} · ${yas()} yaşında · ${tarih()} · ${S.gun}. gün`;const h=$('#hud');if(h)h.innerHTML=hudHTML();const t=$('#tbinfo');if(t)t.textContent=`${S.ad} · ${yas()} yaşında · ${tarih()}`;}
}
/* yola çıkış: erzak uyarısı, süre, duraklar, kamera */
function yolPaneleKaydir(){const e=document.getElementById&&document.getElementById('yolPanel');if(e&&e.scrollIntoView)e.scrollIntoView({behavior:'smooth',block:'center'});}
/* kervansaray ve han durakları */
function yakinSehir(x,y){return Object.keys(CITIES).sort((p,q)=>Math.hypot(CITIES[p].x-x,CITIES[p].y-y)-Math.hypot(CITIES[q].x-x,CITIES[q].y-y))[0];}
function molaKur(a){const P=yolXY(a),c=yakinSehir(P.x,P.y),k=SEHIR_KULTUR(c);
 const tip={osm:'Kervansaray',saf:'Kervansaray',kir:'Yol hanı',mos:'Yam menzili',leh:'Karczma',alm:'Gasthof',fra:'Auberge',ita:'Locanda',ven:'Locanda'}[k];
 const ad={osm:`${rnd(['Sultan','Hacı Bayram','Ağa','Kesik Köprü','Çifte'])} kervansarayı`,saf:`${rnd(['Şah','Mirza','Kızılbaş','Gülistan'])} kervansarayı`,kir:'Bozkır yol hanı',mos:`${rnd(['Tver','Vyazma','Dorogobuzh'])} yam menzili`,leh:`Karczma "${rnd(['pod Orłem','pod Dzikiem','u Mykoły'])}"`,alm:`Gasthof "${rnd(['zum Hirschen','zum Adler','zur Krone'])}"`,fra:`Auberge "${rnd(['du Cheval Blanc','de la Croix','du Lion d\'Or'])}"`,ita:`Locanda "${rnd(['del Pellegrino','della Posta','del Gallo'])}"`,ven:`Locanda "${rnd(['della Posta','del Leone'])}"`}[k];
 return {ad,tip,c,konus:false,kaldi:false};}
function molaHTML(){const M=S.mola,a=S.aktif;if(!a){S.mola=null;return anaGorunum();}const kalan=a.gun-a.gecen,e=erzakGun(),p=partiSayi();
 const fiy=Math.ceil(alis1(M.c,'bugday')*1.5),gerek=p?Math.max(0,Math.ceil(p*(kalan+2)/ADAM_GUN_CUVAL)-yemekToplam()):0;
 return `<div class="win"><h3>❖ ${M.ad}</h3><div class="loc">📍 ${CITIES[a.from].ad} → ${a.yer?YER[a.yer].ad:CITIES[a.to].ad} yolu · ${CITIES[M.c].ad} yakınları</div>${scene('meyhane')}
 <div class="tx"><p>Uzun yolun ortasında bir ${M.tip.toLowerCase()} çıktı karşına. Avluda develer, katırlar, yorgun yolcular; ocakta kazan kaynıyor. Yolun ${a.gecen} gününü geride bıraktın, <b>${kalan} gün</b> daha var.${p?` Erzakın <b>${e} gün</b>.`:''}</p></div>${sonHTML()}
 <div class="chips">
 ${p?`<button class="chip" data-a="molaSec" data-k="erzak" ${gerek&&S.para>=fiy?'':'disabled'}>🍞 Yolun kalanına yetecek erzak al<small>${gerek?`${gerek} çuval buğday, çuvalı ${fiy} akçe (yol fiyatı, şehirden pahalı) · toplam ≈${gerek*fiy} akçe`:'Erzakın yolun sonuna yetiyor.'}</small></button>`:''}
 <button class="chip" data-a="molaSec" data-k="kal" ${M.kaldi||S.para<3+Math.ceil(p/5)?'disabled':''}>🛏 Bir gece kal · ${3+Math.ceil(p/5)} akçe<small>Can +30, ordu morali +6. Yol bir gün uzar.${M.kaldi?' Zaten bir gece kaldın.':''}</small></button>
 <button class="chip" data-a="molaSec" data-k="konus" ${M.konus?'disabled':''}>🗣 Kervancılarla konuş<small>Gideceğin yerin fiyatlarını ve dünyadan haberleri öğrenirsin.</small></button>
 <button class="chip exit" data-a="molaSec" data-k="devam">🧭 Yola devam</button></div></div>`;}
function molaSec(k){const M=S.mola,a=S.aktif;if(!M||!a)return null;const p=partiSayi();
 if(k==='devam'){S.mola=null;a.durdu=false;return 'Yeniden yola koyuldun.';}
 if(k==='erzak'){const kalan=a.gun-a.gecen,fiy=Math.ceil(alis1(M.c,'bugday')*1.5);let n=Math.max(0,Math.ceil(p*(kalan+2)/ADAM_GUN_CUVAL)-yemekToplam());n=Math.min(n,Math.floor(S.para/fiy));if(!n)return null;S.para-=n*fiy;S.stok.bugday=(S.stok.bugday||0)+n;maliyetEkle('bugday',n,n*fiy);return `${n} çuval buğday aldın (${n*fiy} akçe). Erzakın artık ${erzakGun()} gün.`;}
 if(k==='kal'){if(M.kaldi)return null;const u=3+Math.ceil(p/5);if(S.para<u)return null;S.para-=u;M.kaldi=true;gunIsle();a.gun++;a.gecen++;a.p=a.gecen/a.gun;S.can=Math.min(100,(S.can??100)+30);if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral+6,0,100);return `${M.tip} odasında deliksiz uyudun. Can ${S.can}.`;}
 if(k==='konus'){if(M.konus)return null;M.konus=true;kazan('hitabet',3);let m='Kervancılar ocak başında anlattı. ';if(!a.yer){pazarGor(a.to);m+=`${ekle(CITIES[a.to].ad,'in')} fiyatlarını öğrendin; Pazar'da karşılaştırabilirsin. `;}akisUret();m+='Dünyadan da haber var: '+(S.akis[0]?S.akis[0].m:'');return m;}
 return null;}
/* özel yerler: haydut kampı, kaçaklar, harabe, oba, maden */
function yerHTML(){const O=S.yerOlay,Y=YER[O.id],a=S.aktif;if(Y.tur==='koy')return koyHTML();const son=S.yerGun&&S.yerGun[Y.id]!=null&&S.gun-S.yerGun[Y.id]<60;const c=Y.c;
 const ops=[];const B=(k,m,n,dis)=>ops.push(`<button class="chip" data-a="yerSec" data-k="${k}" ${dis?'disabled':''}>${m}<small>${n}</small></button>`);
 let tx='';
 if(O.cevap)tx=O.cevap;
 else if(son)tx='Buraya yakın zamanda gelmiştin; görecek bir şey kalmamış. Etraf sessiz.';
 else if(Y.tur==='cete'){const n=Y.sayi;tx=`Tepenin ardında ${Y.ad}: ${n<=12?'birkaç kişilik':n<=30?'kalabalık bir':'büyük bir'} haydut çetesi, aşağı yukarı <b>${ceteGoster(Y)}</b> kişi. Atlarını otlatıyor, yağmayı paylaşıyorlar.`;
  B('saldir','⚔ Saldır',S.asker.sayi?`Ordun ${Math.floor(S.asker.sayi)} kişi. Düşmanın niyetini okuyup karşı taktikle vurursan kalabalığı da yenebilirsin.`:'Ordun yok; reisi teke tek dövüşe çağırırsın.');B('konus','🗣 Konuşarak çöz','Söz oyunu: ikna et, belki sana katılırlar.');B('gozetle','👁 Gözetle, uzaklaş','İz sürme becerin artar.');}
 else if(Y.tur==='kamp'){tx=`Ağaçların arasında dumanlar, çadırlar, bağlı atlar. ${Y.ad}: aşağı yukarı <b>${Y.sayi}</b> haydut. Yolcuları soyup buraya getiriyorlar; çadırlarda yağma malı yığılı.`;
  B('saldir','⚔ Kampa saldır',S.asker.sayi?`Ordun ${Math.floor(S.asker.sayi)} kişi. Kazanırsan kamptaki yağma senin olur.`:'Ordun yok: reisi teke tek dövüşe çağırabilir ya da tek başına girebilirsin.');B('gozetle','👁 Uzaktan gözetle, uzaklaş','İz sürme becerin artar.');}
 else if(Y.tur==='kacak'){const n=6+(hsh(Y.id+Math.floor(S.gun/30))%8);O.n=n;tx=`Ormanın derinliğinde bir ateş. Etrafında ${n} kişi: kimi efendisinden kaçmış köylü, kimi sancağını bırakmış asker. Seni görünce kılıçlarına davrandılar, sonra yorgunlukla indirdiler.`;
  B('al',`🤝 Yanına al (${n} acemi)`,S.asker.sayi+n<=cap()?'Ücretsiz acemi asker; ordu sınırına sığarlar.':`Ordu sınırın ${cap()}; sığmazlar.`,S.asker.sayi+n>cap());
  B('teslim',`⛓ ${ekle(CITY_EK[c].lord,'ye')} teslim et`,`Ödül ${n*5} akçe ve lord ilişkisi +6; itibarın biraz düşebilir.`);
  B('besle','🍞 Erzak ver, yollarına gönder',`${Math.ceil(n/4)} çuval yemek gider; itibar ve hitabet kazanırsın.`,yemekToplam()<Math.ceil(n/4));}
 else if(Y.tur==='harabe'){tx=`${Y.ad}. Yıkık duvarlar, sarmaşıklar, çökmüş bir kubbe. Köylüler buraya cin çarptığını söyler; ama yıkıntıların altında bir şeyler olabilir.`;
  B('ara','🔦 Kalıntıları ara',`Ne bulacağın iz sürme (${S.beceri.izsurme}) ve bilgi (${S.beceri.bilgi}) becerine bağlı.`);B('gec','🙏 Saygıyla geç','Ordunun morali biraz artar.');}
 else if(Y.tur==='oba'){const f1=Math.ceil(alis1(c,'yun')*0.6),f2=Math.ceil(alis1(c,'binek')*0.6);O.f1=f1;O.f2=f2;tx=`${Y.ad}. Keçe çadırlar, sürüler, köpekler. Çobanlar seni süt ve peynirle karşıladı; pazarlık yapmaya hazırlar.`;
  B('yun',`🐑 5 yün al · ${f1*5} akçe`,'Şehirden %40 ucuz.',S.para<f1*5);B('at',`🐎 Bir binek atı al · ${f2} akçe`,'Şehirden %40 ucuz; yolculuğu %15 kısaltır.',S.para<f2);B('misafir','🫖 Misafir ol','Bir gün kalırsın: can +20, moral +5.');}
 else{const f1=Math.ceil(alis1(c,'demir')*0.6);O.f1=f1;tx=`${Y.ad}. Dağın yamacında kararmış girişler, el arabaları, is içinde madenciler. Kâhya ocaktan çıkan malı satmaya hazır.`;
  B('demir',`⛏ 10 demir al · ${f1*10} akçe`,'Şehirden %40 ucuz.',S.para<f1*10);B('calis','🔨 Bir gün ocakta çalış','Zanaat +6, 10 akçe; bir gün geçer.');}
 const geri=gunNokta(Y,CITIES[c]);
 return `<div class="win"><h3>${YER_IK[Y.tur]} ${Y.ad}</h3><div class="loc">📍 ${CITIES[c].ad} yakınları · ${YER_TUR_AD[Y.tur]}</div>${scene(Y.tur==='maden'?'demirhane':Y.tur==='kamp'?'savas':({harabe:'yer_harabe',oba:'yer_oba',kacak:'yer_kacak',cete:'yer_cete'})[Y.tur]||'koy')}<div class="tx"><p>${tx}</p></div>${sonHTML()}<div class="chips">${O.cevap||son?'':ops.join('')}<button class="chip exit" data-a="yerSec" data-k="devam">🧭 ${ekle(CITIES[c].ad,'ye')} dön · ${geri} gün</button></div></div>`;}
function yerSec(k){const O=S.yerOlay,Y=YER[O.id],a=S.aktif;if(!O||!a)return null;if(Y.tur==='koy')return koySec(k);const c=Y.c;S.yerGun=S.yerGun||{};
 const bitti=m=>{S.yerGun[Y.id]=S.gun;O.cevap=m;return m;};
 if(k==='devam'){S.yerOlay=null;a.durdu=false;return null;}
 if(k==='saldir'){S.yerOlay=null;a.kampSaldiri=Y.id;S.enc={tip:'haydut',ad:Y.ad.replace(/ kampı$/,''),sayi:Y.sayi,kamp:Y.id,metin:`${Y.ad} önündesin. Nöbetçiler seni gördü; borular çalıyor, haydutlar silahlarına koşuyor.`};return undefined;}
 if(k==='konus'&&Y.tur==='cete'){S.yerOlay=null;iknaBaslat({ad:Y.ad.replace(/ çetesi$/,''),sayi:Y.sayi,cete:Y.id});return undefined;}
 if(k==='gozetle'){kazan('izsurme',8);return bitti('Saatlerce çalıların arasından kampı izledin; kaç kişi olduklarını, nöbet sıralarını öğrendin. Sonra sessizce uzaklaştın.');}
 if(k==='al'){const n=O.n;if(S.asker.sayi+n>cap())return null;askerEkle('acemi',n);return bitti(`${n} kaçak sana katıldı. "Ekmek ve ad ver, kılıcımız senin" dediler.`);}
 if(k==='teslim'){const n=O.n;S.para+=n*5;S.lordIliski[c]=clamp((S.lordIliski[c]||0)+6,0,100);itibarEkle(-Math.round(5/namBolen()));return bitti(`Kaçakları bağlayıp ${ekle(CITY_EK[c].lord,'in')} adamlarına teslim ettin. ${n*5} akçe ödül aldın; lord seni andı, ama köylüler arkandan bakakaldı.`);}
 if(k==='besle'){let n=Math.ceil(O.n/4);for(;n>0;n--){const g=YEMEKLER.filter(x=>(S.stok[x]||0)>0)[0];if(!g)break;S.stok[g]--;}itibarEkle(Math.max(2,Math.round(20/namBolen())));kazan('hitabet',6);return bitti('Erzağını paylaştın. Kaçaklar dualar ederek dağıldı; adın köylerde iyilikle anılacak.');}
 if(k==='ara'){const iz=S.beceri.izsurme,bi=S.beceri.bilgi,para=Math.round(25+iz*0.5+bi*0.35);S.para+=para;kazan('izsurme',6);kazan('bilgi',4);let m=`Taşların altını, mahzenleri aradın. ${para} akçelik eski sikke buldun.`;if(bi>=120){S.stok.mucevher=(S.stok.mucevher||0)+1;m+=' Bilgin sayesinde bir duvar kabartmasının ardındaki gizli oyuğu fark ettin: içinde bir mücevher!';}else m+=' Duvarlarda okuyamadığın yazılar vardı; bilgin artarsa belki fazlasını bulursun.';return bitti(m);}
 if(k==='gec'){if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral+4,0,100);return bitti('Atından inip yıkıntılara saygıyla baktın. Askerlerin sessizce dua etti.');}
 if(k==='yun'){const t=O.f1*5;if(S.para<t)return null;S.para-=t;S.stok.yun=(S.stok.yun||0)+5;maliyetEkle('yun',5,t);return bitti(`Çobanlardan 5 yün aldın (${t} akçe).`);}
 if(k==='at'){if(S.para<O.f2)return null;S.para-=O.f2;S.stok.binek=(S.stok.binek||0)+1;return bitti(`Obanın en iyi atlarından birini ${O.f2} akçeye aldın; sırtında koşmaya can atıyor.`);}
 if(k==='misafir'){gunIsle();S.can=Math.min(100,(S.can??100)+20);if(S.asker.sayi)S.asker.moral=clamp(S.asker.moral+5,0,100);return bitti('Obada bir gün misafir kaldın; ayran, kımız, kuzu. Dinlendin.');}
 if(k==='demir'){const t=O.f1*10;if(S.para<t)return null;S.para-=t;S.stok.demir=(S.stok.demir||0)+10;maliyetEkle('demir',10,t);return bitti(`Ocaktan 10 demir aldın (${t} akçe).`);}
 if(k==='calis'){gunIsle();S.para+=10;kazan('zanaat',6);return bitti('Bütün gün kazma salladın, cevher taşıdın. Akşam 10 akçe ve nasırlı ellerle döndün.');}
 return null;}
function kampGanimet(){const a=S.aktif;if(!a||!a.kampSaldiri)return '';const Y=YER[a.kampSaldiri];a.kampSaldiri=null;if(!Y)return '';if(Y.tur==='cete'){const para=Y.sayi*4;S.para+=para;ceteSil(Y.id);return ` Çete dağıldı; geride bıraktıkları ${para} akçelik yağma senin oldu.`;}S.yerGun=S.yerGun||{};S.yerGun[Y.id]=S.gun;
 const para=Y.sayi*6,g=rnd(['kumas','ipek','kolye','sarap','deri']);S.para+=para;S.stok[g]=(S.stok[g]||0)+2;itibarEkle(Math.max(3,Math.round(Y.sayi*0.8/namBolen())));
 S.lordIliski[Y.c]=clamp((S.lordIliski[Y.c]||0)+5,0,100);return ` Kampı yaktın! Çadırlardan ${para} akçe ve 2 ${MALLAR[g].ad.toLowerCase()} çıktı; ${ekle(CITY_EK[Y.c].lord,'in')} gözünde değerin arttı.`;}
/* açlık ve can */
function aclikGun(){S.can=Math.max(0,(S.can??100)-8);let m='Erzak bitti; açlık çekiyorsunuz.';
 if(S.asker.sayi){const n=Math.max(1,Math.ceil(S.asker.sayi*0.05));askerKayip(n);m+=` ${n} asker açlıktan düştü ya da kaçtı; adamlarını aç bıraktığın duyuldu.`;}
 if(S.can<=0){S.can=15;const kp=Math.round(S.para*0.1);S.para-=kp;if(S.asker.sayi)askerKayip(Math.ceil(S.asker.sayi*0.15));m='Açlıktan yığılıp kaldın! Kendine geldiğinde adamlarının bir kısmı ve kesenden '+kp+' akçe gitmişti.';toast('Açlıktan bayıldın');}
 else toast('Açlık: can '+S.can);
 gunlukYaz(m);}
/* ---- 3 aşamalı dünya haritası ---- */
function dunyaHTML(){const a=S.aktif&&S.aktif.tur==='yol'?S.aktif:null;const z=UI.harZoom||1,lv=z>=5.5?4:z>=3?3:z>=2?2:1,fs=(5.6/Math.pow(z,0.8)).toFixed(2);
 const kenar=ROADS.map(([p,q])=>`<line class="road${DENIZ_YOL.includes(yolAnahtar(p,q))?' deniz':''}" x1="${CITIES[p].x}" y1="${CITIES[p].y}" x2="${CITIES[q].x}" y2="${CITIES[q].y}"/>`).join('');
 const sh=Object.keys(CITIES).map(k=>{const c=CITIES[k],ben=k===S.sehir&&!a,E=CITY_EK[k];const L=LBLPOS[k]||[5,2.5,'start'],sc=lv>1?0.75:1;
  const isaret=lv===1?sehirNokta(k,ben):kusBakisi(k,lv);
  return isaret+`${S.atolyeler.some(x=>x.sehir===k)?`<circle cx="${c.x+3.5}" cy="${c.y-3.5}" r="1.4" fill="#6fd18a"/>`:''}<text class="lbl" data-c="${k}" style="font-size:${(lv===1?Math.max(+fs,7.4):+fs)}px;${lv===1&&E.b<2&&k!==S.sehir&&k!==S.hedef?'display:none':''}" x="${c.x+L[0]*sc}" y="${c.y+L[1]*sc}" text-anchor="${L[2]}">${c.ad}</text>`;}).join('');
 ceteSenkron();let ek='';if(lv>=3)ek+=koylerSVG()+ordularSVG()+haydutlarSVG();if(lv>=2)ek+=yerlerSVG(lv)+kervanlarSVG();
 let isaretler='';
 if(!a)isaretler+=oyuncuIsaret(S.sehir)+`<circle class="here" cx="${CITIES[S.sehir].x}" cy="${CITIES[S.sehir].y}" r="${lv>1?6:9}"/>`;
 const H=S.hedefYer&&YER[S.hedefYer]?YER[S.hedefYer]:S.hedef?CITIES[S.hedef]:null;
 if(H&&!a)isaretler+=`<line x1="${CITIES[S.sehir].x}" y1="${CITIES[S.sehir].y}" x2="${H.x}" y2="${H.y}" stroke="#f2c75c" stroke-width=".7" stroke-dasharray="2 1.5" opacity=".8"/><circle class="dest" cx="${H.x}" cy="${H.y}" r="${lv>1?5:8}"/>`;
 if(a){const A=CITIES[a.from],B=hedefXY(a),P=yolXY(a);isaretler+=`<line id="yolGecen" x1="${A.x}" y1="${A.y}" x2="${P.x}" y2="${P.y}" stroke="#f2c75c" stroke-width="1.1"/><line id="yolKalan" x1="${P.x}" y1="${P.y}" x2="${B.x}" y2="${B.y}" stroke="#fff" stroke-width=".8" stroke-dasharray="1.6 1.4" opacity=".75"/><circle cx="${B.x}" cy="${B.y}" r="${lv>1?4.5:6}" fill="none" stroke="#f2c75c" stroke-width=".7" class="hedefnabiz"/>${(a.duraklar||[]).map((d,i)=>{const x=A.x+(B.x-A.x)*d,y=A.y+(B.y-A.y)*d;return `<g><rect x="${x-1.2}" y="${y-1.2}" width="2.4" height="2.4" fill="${i<(a.durakI||0)?'#6a5a3a':'#efe2b4'}" stroke="#3a2610" stroke-width=".3"/><text x="${x}" y="${y-2}" class="klbl">🏨</text></g>`;}).join('')}${birlikSVG(a)}`;}
 const zb=HZOOM.map((v,i)=>`<button class="${Math.abs(z-v)<0.01?'on':''}" data-a="harZoomSet" data-z="${v}">${['🔭 Uzak','🗺 Yakın','🏘 Ayrıntı','🔍 Köyler'][i]}</button>`).join('');
 const svg=`<div class="harkap lv${lv}"><svg viewBox="0 0 320 190" style="width:${z*100}%"><g id="harS">${dunyaZemin()}${kenar}${ek}${ambiyansSVG(lv)}${sh}</g><!--S1-->${isaretler}</svg></div><div class="seg harzoom">${zb}</div><div class="lejant">${Object.keys(KUL_RENK).map(k=>`<span><i style="background:${KUL_RENK[k]}"></i>${KUL_AD[k]}</span>`).join("")}</div>${lv>=2?`<p class="note harnot">${lv===2?'Kuş bakışı şehirler; ⛺🔥🏚🐑⛏ simgeleri gidilebilecek özel yerler. Bir kat daha yaklaş: köyler, lord orduları ve yoldaki haydutlar görünür.':'Köyler, tarlalar, lordların orduları (⚑ ad · asker) ve haydutların tuttuğu yollar (✖). Bir köye dokun: gidip asker toplayabilirsin. Altın noktalı köylerde başkentin özel asker ocağı var.'}</p>`:''}`;
 let tx,ch='';
 if(a){tx=`<p>${ekle(CITIES[a.from].ad,'den')} ${a.yer?ekle(YER[a.yer].ad,'ye'):ekle(CITIES[a.to].ad,'ye')} yoldasın. Yol ${a.gun} gün sürüyor${(a.duraklar||[]).length?`; yolda ${a.duraklar.length} konak yeri var`:''}. Her gün geçimin ve ordunun gideri düşülür${partiSayi()?`, erzak yer`:''}.</p>`;}
 else{tx=`<p>Bir şehre ya da özel bir yere dokun; yol süresi ve gideri görünsün. Günlük giderin şu an <b>${fmt(gunlukGider())} akçe</b>${partiSayi()?` ve ${(partiSayi()/ADAM_GUN_CUVAL).toFixed(1)} çuval buğday · erzakın ${erzakGun()} gün`:''}.</p>`;
  ch+=kusatmaSartHTML(S.sehir);ch+='<span id="yolPanel"></span>';const U=UI.erzakUyari;
  if(U)ch+=`<div class="uyari">⚠ <b>Erzakın yetmiyor!</b> Yol ${U.g} gün, erzakın ${U.e} gün. Erzak bitince her gün askerlerin %5'i açlıktan düşer ya da kaçar, canın 8 azalır, moral çöker. Can sıfırlanırsa yığılıp kalırsın.</div><button class="go" data-a="erzakYol">🍞 Kapıdaki pazardan ${U.g+2} günlük erzak al</button><button class="alt" data-a="yolaCikZorla">⚠ Yine de yola çık</button>`;
  else if(H){const yer=S.hedefYer&&YER[S.hedefYer];const YB=yolBilgi(S.hedefYer||S.hedef),g=YB.g,m=YB.gider,yet=S.para>=m;
   ch+=`<button class="go" data-a="yolaCik" ${yet?'':'disabled'}>🧭 ${yer?ekle(yer.ad,'ye'):ekle(CITIES[S.hedef].ad,'ye')} yola çık · ${g} gün · ≈${m} akçe${YB.deniz?` · ⛵ gemiyle (navlun ${YB.navlun})`:''}${!YB.deniz&&g>=14?` · ${Math.floor((g-3)/11)} konak`:''}</button>${yer?`<p class="note">${YER_IK[yer.tur]} ${YER_TUR_AD[yer.tur]} · sonra ${ekle(CITIES[yer.c].ad,'ye')} dönersin (${gunNokta(yer,CITIES[yer.c])} gün).</p>`:''}${yet?'':`<p class="err">Yol giderine paran yetmiyor.</p>`}`;}
  ch+=harListeHTML();
  const yak=Object.values(YER).filter(Y=>Y.tur!=='koy').map(Y=>[Y,gunNokta(CITIES[S.sehir],Y)]).filter(([,g])=>g<=3).sort((p,q)=>p[1]-q[1]).slice(0,4);
  if(yak.length)ch+=`<div class="hargrup"><h5>🧭 Yakındaki özel yerler</h5>${yak.map(([Y,g])=>{const son=S.yerGun&&S.yerGun[Y.id]!=null&&S.gun-S.yerGun[Y.id]<60;return `<button class="chip ${S.hedefYer===Y.id?'on':''}" data-y="${Y.id}">${YER_IK[Y.tur]} ${Y.ad} · ${g} gün<small>${YER_TUR_AD[Y.tur]}${Y.tur==='kamp'?` · ≈${Y.sayi} haydut`:''}${son?' · yakın zamanda gittin':''} · ${CITIES[Y.c].ad} yakınları</small></button>`;}).join('')}</div>`;
  ch+=`<button class="chip exit" data-a="sehreDon">📍 ${CITIES[S.sehir].ad} şehrine geri gir</button>`;}
 return `<div class="win"><h3>❖ Yolculuk · Dünya haritası</h3><div class="loc">📍 ${a?'Yolda':CITIES[S.sehir].ad+' kapısı dışında'} · ${AY_AD[ayNo()]}, ${MEVSIM_AD[mevsim()].toLowerCase()}</div>${svg}<div class="tx">${tx}</div>${sonHTML()}<div class="chips">${ch}</div></div>`;}

/* ================= ADIM 25: LİSTE DÜKKÂNLAR, KERVANLAR, KÜLTÜR MEKÂNLARI, GÖSTERİŞLİ DONANIM ================= */
/* ---- dükkân listesi (pazar gibi): terzi ve zırhçı ---- */
function farkEt(v){return v>0?`<span style="color:var(--green)">▲${v}</span>`:v<0?`<span style="color:var(--red)">▼${-v}</span>`:'';}
function dukkanHTML(tur){const c=S.sehir,mesgul=!!S.aktif,sec=UI.dukSec,buyuk=CITY_EK[c].b>=2;let gr='';
 if(tur==='kiy'){const sahip=S.kiyafetler||[];
  gr=GIYSI_SLOT.map(s=>{const l=Object.keys(KIYAFET).filter(k=>KIYAFET[k].slot===s&&KIYAFET[k].b>0&&kulVar(KIYAFET[k],c)).sort((a,b)=>(KIYAFET[b].kul?1:0)-(KIYAFET[a].kul?1:0)||KIYAFET[a].b-KIYAFET[b].b);if(!l.length)return '';
   return `<h5 class="tgrup">${SLOTAD[s]}</h5>`+l.map(k=>{const K=KIYAFET[k],f=kiyFiyat(c,k),var_=sahip.includes(k),giy=S.donanim[s]===k,on=sec==='k_'+k;const su=S.donanim[s]&&KIYAFET[S.donanim[s]];
    const row=`<button class="mal ${on?'on':''} ${K.kul?'ozelmal':''}" data-a="dukSec" data-k="k_${k}"><span class="mik">${giysiIkon(K)}</span><span class="mad"><b>${kiyAd(k)}</b><small>${K.kul?`<span class="tag ozeltag">✦ ${kulEtiket(K)}</span>`:''}${K.kurk?'<span class="tag">kürklü</span>':''}${K.dugun?'<span class="tag">düğün</span>':''}${giy?'<span class="tag" style="color:var(--green)">üzerinde</span>':var_?'<span class="tag">sende</span>':''}</small></span><span class="mfi"><span><b>${f}</b> akçe</span><small>görünüş +${K.hit} ${farkEt(K.hit-(su?su.hit:0))}</small></span></button>`;
    const det=on?`<div class="detay">${statSatir('Görünüş',K.hit,14,'#c9a24a')}<p class="note">${su?`Şu an giydiğin: ${kiyAd(S.donanim[s])} (görünüş ${su.hit}).`:'Bu yuva şu an boş.'} Görünüş sohbette gönlü, lordun huzurunda ilişkiyi artırır.${K.kul?` Yalnız ${kulEtiket(K)} terzilerinde dikilir.`:''}</p>${var_?'<p class="note">Bu parça zaten sende; Envanter\'den giyebilirsin.</p>':`<button class="go" data-a="kiyAl" data-k="${k}" ${S.para>=f&&!mesgul?'':'disabled'}>🧵 Diktir ve giy · ${f} akçe</button>`}</div>`:'';
    return row+det;}).join('');}).join('');}
 else{gr=['bas','govde','kol','bacak','sol'].map(s=>{const l=Object.keys(ZIRHLAR).filter(k=>ZIRHLAR[k].slot===s&&(buyuk||!ZIRHLAR[k].buyuk)&&kulVar(ZIRHLAR[k],c)).sort((a,b)=>(ZIRHLAR[b].kul?1:0)-(ZIRHLAR[a].kul?1:0)||ZIRHLAR[a].b-ZIRHLAR[b].b);if(!l.length)return '';
  return `<h5 class="tgrup">${SLOTAD[s]}</h5>`+l.map(k=>{const Z=ZIRHLAR[k],f=zirhFiyat(c,k),giy=S.donanim[s]===k,on=sec==='z_'+k,su=S.donanim[s]&&ZIRHLAR[S.donanim[s]];
   const row=`<button class="mal ${on?'on':''} ${Z.kul?'ozelmal':''}" data-a="dukSec" data-k="z_${k}"><span class="mik">${zirhIkon(Z)}</span><span class="mad"><b>${Z.ad}</b><small>${Z.kul?`<span class="tag ozeltag">✦ ${kulEtiket(Z)}</span>`:''}<span class="tag">ağırlık ${Z.ag}</span>${giy?'<span class="tag" style="color:var(--green)">üzerinde</span>':''}</small></span><span class="mfi"><span><b>${f}</b> akçe</span><small>${s==='sol'?'blok':'koruma'} ${Z.z} ${farkEt(Z.z-(su?su.z:0))}</small></span></button>`;
   const det=on?`<div class="detay">${s==='sol'?statSatir('Blok gücü',Z.z,40)+statSatir('Oka karşı',Z.del,20)+'<p class="note">Kalkan düelloda bloğu sağlamlaştırır: boş kolla blok sık kırılır, darbe geçer. İki elle tutulan silahla (teber, çift elli kılıç) kalkan kullanılamaz.</p>':statSatir('Koruma',Z.z,36)+statSatir('Kesmeye karşı',Z.kes,36)+statSatir('Oka, delmeye karşı',Z.del,36)}${statSatir('Ağırlık',Z.ag,10,'#b3261e')}<p class="note">${su?`Şu an giydiğin: ${su.ad} (koruma ${su.z}, kesme ${su.kes}, ok ${su.del}). Alırsan eskisi çantana girer.`:'Bu yuva şu an boş.'}</p><button class="go" data-a="zirhAl" data-k="${k}" ${S.para>=f&&!giy&&!mesgul?'':'disabled'}>🛡 Satın al ve giy · ${f} akçe</button></div>`:'';
   return row+det;}).join('');}).join('');}
 return `<div class="mlist">${gr}</div>`;}
function zirhciHTML(){const c=S.sehir,buyuk=CITY_EK[c].b>=2;return `<div class="sec"><h4>🛡 Zırhçı</h4>${kulOzHTML(c)}<p class="note">Bir zırha dokun: statları ve üzerindekiyle farkı görünsün. Fiyat buradaki demire göre değişir.${buyuk?'':' Küçük şehir: en iyi zırhlar büyük şehirlerde.'} Zırhları Envanter'de giyip çıkarır, Pazar'da satarsın.</p>${dukkanHTML('zirh')}</div>`;}
function terziHTML(){const c=S.sehir;return `<div class="sec"><h4>🧵 Terzi</h4>${kulOzHTML(c)}<p class="note">Kıyafet parça parça: başlık, üstlük, şalvar, ayakkabı. Bir parçaya dokun; görünüşü ve üzerindekiyle farkı görünsün.</p>${dukkanHTML('kiy')}</div>`;}
function tuccarSekHTML(){const sk=UI.tucSek||'terzi';return `<div class="seg wrap tucsek">${[['terzi','🧵 Terzi'],['kervan','🐪 Kervanlar'],['haber','🗣 Sohbet ve haber']].filter(([k])=>k!=='kervan'||acik('kervan')).map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="tucSek" data-k="${k}">${a}</button>`).join('')}</div>`;}

/* ---- oyuncu kervanları ---- */
const KERVAN_BEDEL=10000, KERVAN_OLCEK=1;
function ticSans(){const r=Math.random();let m;if(r<.12)m=-.3-Math.random()*.4;else if(r<.42)m=.2+Math.random()*.6;else if(r<.82)m=.8+Math.random()*.8;else m=2+Math.random()*2;return m/1.1;}
const kervanMax=()=>Math.min(6,1+nam());
const hamGun=(a,b)=>Math.max(1,Math.round(Math.hypot(CITIES[a].x-CITIES[b].x,CITIES[a].y-CITIES[b].y)/5.8));
function kervanHedef(kv){const from=kv.from,adet=40+kv.muh*2;let en=null;
 Object.keys(CITIES).forEach(c2=>{if(c2===from)return;if(kv.gemi&&!LIMANLI(c2))return;const d=kv.gemi?Math.max(1,Math.round(hamGun(from,c2)*0.75)):hamGun(from,c2);if(d>12)return;
  Object.keys(MALLAR).forEach(g=>{const M=MALLAR[g];if(M.ozel||M.kat==='hayvan'||!S.pazar[from]||S.pazar[from][g]<adet/2)return;const fark=fiyat(c2,g)*0.95-fiyat(from,g)*1.05;if(fark<=0)return;const kar=fark*adet,gun=kar/(d+1);if(!en||gun>en.gun)en={c2,g,kar,d,gun};});});
 if(!en&&kv.gemi){const c2=rnd(Object.keys(CITIES).filter(x=>x!==from&&LIMANLI(x)));en={c2,g:rnd(KOYLER[from])[0],kar:30,d:Math.max(1,Math.round(hamGun(from,c2)*0.75))};}
 if(!en){const c2=rnd(komsular(from).filter(x=>!DENIZ_YOL.includes(yolAnahtar(from,x))))||rnd(Object.keys(CITIES).filter(x=>x!==from));en={c2,g:rnd(KOYLER[from])[0],kar:20,d:hamGun(from,c2)};}
 kv.to=en.c2;kv.g=en.g;kv.toplamGun=en.d;kv.kalan=en.d;kv.kar=Math.round(Math.min(en.kar*(kv.gemi?1.6:1),(40+en.d*34)*(kv.gemi?1.6:1))*(1+S.beceri.ticaret/800)*KERVAN_OLCEK);
 const n=Math.min(adet/2,Math.max(0,S.pazar[from][kv.g]-1));S.pazar[from][kv.g]-=n;kv.yuk=n;}
function kervanKur(){const c=S.sehir;S.kervanlar=S.kervanlar||[];if(nam()<1||S.kervanlar.length>=kervanMax()||S.para<KERVAN_BEDEL)return null;
 S.para-=KERVAN_BEDEL;const ad=rnd(kulIsim(c).t);const kv={id:'kv'+S.gun+'_'+Math.floor(Math.random()*1e5),ad,ev:c,muh:10,from:c,top:0,sefer:0,bas:S.gun};kervanHedef(kv);S.kervanlar.push(kv);
 gunlukYaz(`${ad} başkanlığında bir kervan kurdun; ilk durağı ${CITIES[kv.to].ad}.`);
 return `${ad} kervanı ${KERVAN_BEDEL} akçeyle yola çıktı: 10 muhafız, develer, katırlar. İlk iş: ${MALLAR[kv.g].ad.toLowerCase()} yükleyip ${ekle(CITIES[kv.to].ad,'ye')} gitmek (${kv.toplamGun} gün).`;}
function kervanGun(){const L=S.kervanlar||[];if(!L.length)return;
 for(let i=L.length-1;i>=0;i--){const kv=L[i];kv.kalan--;if(kv.kalan>0)continue;
  const risk=Math.max(0.0008,(0.0006*kv.toplamGun+(yolHaydutlu(kv.from,kv.to)?0.008:0))*(1-kv.muh/50))*(kv.yoldas?0.6:1)*Z().risk*Math.min(1,kv.toplamGun/8)+(kv.gemi?0.01:0);
  if(Math.random()<risk){if(kv.muh>=20&&Math.random()<0.6){kv.muh-=6;const m=`🐪 ${ekle(kv.ad,'in')} kervanı ${CITIES[kv.from].ad}–${CITIES[kv.to].ad} yolunda pusuya düştü; muhafızlar haydutları püskürttü ama 6 kişi öldü.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast('Kervan pusuya düştü');}
   else{L.splice(i,1);const m=`🔥 ${ekle(kv.ad,'in')} kervanı ${CITIES[kv.from].ad}–${CITIES[kv.to].ad} yolunda yağmalandı! Kervan dağıldı.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast('Kervanın yağmalandı!');akisEkle(m);continue;}}
  const masraf=Math.round(kv.toplamGun*kv.muh*0.5),sans=ticSans(),net=Math.round(kv.kar*sans*(sans>0?(Z().gel||1):1)*(kv.yoldas?1.1+ylvl(kv.yoldas)*0.02:1))-masraf;S.para+=net;kv.top+=net;kv.sefer++;S.pazar[kv.to][kv.g]=(S.pazar[kv.to][kv.g]||0)+(kv.yuk||0);kazan('ticaret',2);
  S.raporlar.unshift({gun:S.gun,m:`🐪 ${ekle(kv.ad,'in')} kervanı ${ekle(CITIES[kv.to].ad,'ye')} vardı: ${MALLAR[kv.g].ad.toLowerCase()} satıldı, ${sans<0?'ZARAR: fiyatlar düştü, yük ucuza gitti':sans>1.8?'ÇOK KÂRLI sefer':'kâr'} ${isaret(net)} akçe (muhafız gideri ${masraf}).`});S.raporlar=S.raporlar.slice(0,14);
  kv.from=kv.to;kervanHedef(kv);}}
function kervanHTML(){const L=S.kervanlar||[],mesgul=!!S.aktif,mx=kervanMax();
 let h=`<div class="sec"><h4>🐪 Kervanlar</h4><p class="note">Kervan kendi başına şehirden şehre gider: bir şehirde ucuz olan malı alır, pahalı olduğu yerde satar. Her varışta kâr kesene girer; muhafız ücreti (kişi başı günde yarım akçe) düşülür. Ticaret becerin kârı artırır. Haydutlu yollarda yağmalanabilir; muhafız çoksa pusuyu püskürtür. Kervan kurmak için nam ${NAM[1].ad} gerek; her nam kademesiyle bir kervan daha (en çok 6).</p>`;
 h+=L.length?`<div class="mlist">${L.map(kv=>`<div class="mal kervan"><span class="mik">${kv.gemi?'⛵':'🐪'}</span><span class="mad"><b>${ekle(kv.ad,'in')} ${kv.gemi?'gemisi':'kervanı'}</b><small>${CITIES[kv.from].ad} → ${CITIES[kv.to].ad} · ${MALLAR[kv.g].ad.toLowerCase()} · ${kv.kalan} gün kaldı · muhafız ${kv.muh}</small><small>${kv.sefer} sefer · toplam kâr ${isaret(kv.top)} akçe · bu seferden beklenen ≈${kv.kar-Math.round(kv.toplamGun*kv.muh*0.5)}</small></span><span class="mfi"><button class="mini" data-a="kervanMuh" data-id="${kv.id}" ${kv.muh>=40||S.para<100||mesgul?'disabled':''}>+5 muhafız · 100</button><button class="mini" data-a="kervanDagit" data-id="${kv.id}" ${mesgul?'disabled':''}>Dağıt · +400</button>${kv.yoldas?`<button class="mini" data-a="kvCagir" data-id="${kv.id}" ${S.yoldas.length>=3?'disabled':''}>${ekTR(esc(kv.yoldas.ad),'yi')} çağır</button>`:S.yoldas.map(y=>`<button class="mini" data-a="kvAta" data-id="${kv.id}" data-ad="${esc(y.ad)}">${esc(y.ad)} başına geçsin</button>`).join('')}</span></div>`).join('')}</div>`:'<p class="note">Henüz kervanın yok.</p>';
 h+=`<div class="chips"><button class="chip" data-a="kervanKur" ${nam()>=1&&L.length<mx&&S.para>=KERVAN_BEDEL&&!mesgul?'':'disabled'}>🐪 Bu şehirden kervan kur · ${KERVAN_BEDEL} akçe<small>${nam()<1?`Nam ${NAM[1].ad} gerek.`:L.length>=mx?`Namınla en çok ${mx} kervan.`:'10 muhafız, deve ve katırlar dahil. Kervanbaşı bu diyarın bir tüccarı olur.'}</small></button></div></div>`;
 return h;}
/* ---- kültüre özgü mekânlar ---- */
const KUL_MEKAN={osm:[['ibadet','Cami','🕌','cami'],['hamam','Hamam','♨','hamam']],saf:[['ibadet','Mescid-i Cuma','🕌','cami'],['zurhane','Zurhane','🤼','divan']],kir:[['ibadet','Han camii','🕌','cami'],['kimiz','Kımız çadırı ve at yarışı','🐎','cadir']],
 mos:[['ibadet','Kubbeli kilise','⛪','kilise'],['hamam','Banya','♨','hamam']],ven:[['ibadet','Bazilika','⛪','kilise'],['eglence','Karnaval tiyatrosu','🎭','eglence']],ita:[['ibadet','Katedral','⛪','kilise'],['eglence','Tiyatro ve taverna','🎭','eglence']],
 alm:[['ibadet','Katedral','⛪','kilise'],['eglence','Bira bahçesi','🍺','eglence']],fra:[['ibadet','Katedral','⛪','kilise'],['eglence','Balo salonu','💃','eglence']],leh:[['ibadet','Kilise','⛪','kilise'],['eglence','Mazurka meyhanesi','🎻','eglence']]};
const MEKAN_OZEL={istanbul:{ibadet:'Ayasofya',hamam:'Çemberlitaş Hamamı'},edirne:{ibadet:'Üç Şerefeli Cami'},bursa:{ibadet:'Ulu Cami',hamam:'Eski Kaplıca'},konya:{ibadet:'Alaeddin Camii'},halep:{ibadet:'Emevi Camii'},sam:{ibadet:'Emevi Camii'},kahire:{ibadet:'Ezher Camii'},kudus:{ibadet:'Kubbetü\'s-Sahra'},bagdat:{ibadet:'İmam-ı Azam Camii'},amasya:{ibadet:'Sultan Bayezid Camii'},
 venedik:{ibadet:'San Marco Bazilikası'},roma:{ibadet:'Aziz Petrus Bazilikası'},floransa:{ibadet:'Santa Maria del Fiore'},paris:{ibadet:'Notre-Dame'},viyana:{ibadet:'Aziz Stephan Katedrali'},prag:{ibadet:'Aziz Vitus Katedrali'},krakow:{ibadet:'Wawel Katedrali'},moskova:{ibadet:'Aziz Basil Katedrali'},novgorod:{ibadet:'Ayasofya Katedrali'},isfahan:{ibadet:'Mescid-i Cuma'},tebriz:{ibadet:'Gök Mescid'}};
function mekanlar(c){return (KUL_MEKAN[SEHIR_KULTUR(c)]||KUL_MEKAN.osm).map(([k,ad,i,sahne])=>({k:'m_'+k,tur:k,ad:(MEKAN_OZEL[c]&&MEKAN_OZEL[c][k])||ad,genel:ad,i,sahne}));}
function mekanBina(k){return mekanlar(S.sehir).find(m=>m.k===k);}
function mekanChipHTML(c,mesgul){return mekanlar(c).map(m=>`<button class="chip mekanchip" data-b="${m.k}" ${mesgul?'disabled':''}>${m.i} ${m.ad}${m.ad!==m.genel?`<small>${m.genel}</small>`:''}</button>`).join('');}
const mekanHafta=k=>{S.mekanGun=S.mekanGun||{};const v=S.mekanGun[S.sehir+k];return v!=null&&S.gun-v<7;};
const mekanIsle=k=>{S.mekanGun=S.mekanGun||{};S.mekanGun[S.sehir+k]=S.gun;};
function mekanHTML(tur){const c=S.sehir,mesgul=!!S.aktif,dis=mesgul?'disabled':'',a=S.asker.sayi,m=mekanBina('m_'+tur),kul=SEHIR_KULTUR(c);const B=[];
 const ch=(k,ust,alt,ok)=>B.push(`<button class="chip" data-a="mekanSec" data-k="${k}" ${ok&&!mesgul?'':'disabled'}>${ust}<small>${alt}</small></button>`);
 let tx='';
 if(tur==='ibadet'){const cami=['osm','saf','kir'].includes(kul);tx=cami?`${m.ad}. Kubbenin altında yüzlerce kandil; minberden bir hatip sesleniyor. Cemaat saf tutmuş, avluda şadırvanın suyu şırıldıyor.`:`${m.ad}. Taş kemerlerin arasından renkli camlardan ışık süzülüyor; tütsü kokusu, org sesi, mumların titrek alevi.`;
  const h=mekanHafta('dua');ch('dua',cami?'🙏 Namaza dur, dua et':'🕯 Ayine katıl, mum yak',h?'Bu hafta zaten geldin.':`Can +15${a?', ordu morali +6':''}, biraz itibar. Haftada bir.`,!h);
  ch('bagis','💰 Bağış yap · 50 akçe',`İtibar +${Math.max(1,Math.round(25/namBolen()))}. ${cami?'Vakfın defterine adın yazılır.':'Rahipler adını dualarına katar.'}`,S.para>=50);
  ch('vaaz',cami?'📿 Vaaz dinle':'📜 Vaaz dinle','Hitabet +4, bilgi +2. Günde bir.',S.mekanGun?.[c+'vaaz']!==S.gun);}
 else if(tur==='hamam'){tx=kul==='mos'?`${m.ad}. Sıcak taşlara su dökülüyor, buhar yükseliyor; ardından huş dallarıyla dövülüp karlı avluya koşuyorsun.`:`${m.ad}. Mermer göbek taşı, kubbedeki fil gözlerinden süzülen ışık, kurnalardan akan sıcak su. Tellak keseyi hazırlamış.`;
  ch('yikan',kul==='mos'?'♨ Banyaya gir · 6 akçe':'♨ Yıkan, keselen · 6 akçe',`Can +40. Üç gün tertemiz: görünüş +4 (sohbet ve lord huzurunda).`,S.para>=6);
  const h=mekanHafta('askeryikan');if(a)ch('askeryikan',`🧖 Askerleri yıkat · ${Math.ceil(a*0.5)} akçe`,h?'Bu hafta zaten yıkandılar.':'Moral +12, haftada bir.',!h&&S.para>=Math.ceil(a*0.5));}
 else if(tur==='eglence'){tx={ven:`${m.ad}. Maskeliler, soytarılar, commedia dell'arte oyuncuları; Arlecchino sahnede takla atıyor.`,ita:`${m.ad}. Bir köşede sahne, öbür köşede şarap fıçıları; kalabalık bir komediye gülüyor.`,alm:`${m.ad}. Uzun masalar, köpüklü maşrapalar, bandocular; Landsknecht'ler şarkı söylüyor.`,fra:`${m.ad}. Lavta ve viyollerle bir pavane çalınıyor; ipekliler dans ediyor.`,leh:`${m.ad}. Kemanlar bir mazurka çalıyor; kontuşlu soylular dans ederken bıyık buruyor.`}[kul]||m.ad;
  const h=mekanHafta('askereglence');if(a)ch('askereglence',`🎉 Askerlere eğlence ısmarla · ${a} akçe`,h?'Bu hafta zaten eğlendiler.':'Moral +18, haftada bir.',!h&&S.para>=a);
  ch('kendin','🍷 Sen de eğlen · 12 akçe','Can +10, hitabet +4; dünyadan bir haber duyarsın. Günde bir.',S.para>=12&&S.mekanGun?.[c+'kendin']!==S.gun);}
 else if(tur==='zurhane'){tx=`${m.ad}. Kubbenin altında çukur bir meydan; mürşid zarbı çalıyor, pehlivanlar ağır mil sopalarını çeviriyor.`;
  ch('calis','🤼 Pehlivanlarla çalış · 1 gün','Dövüş +10, can −5.',(S.can??100)>20);
  const h=mekanHafta('gosteri');if(a)ch('gosteri',`🥁 Askerlere pehlivan gösterisi · ${Math.ceil(a*0.5)} akçe`,h?'Bu hafta izlediler.':'Moral +15, haftada bir.',!h&&S.para>=Math.ceil(a*0.5));}
 else if(tur==='kimiz'){tx=`${m.ad}. Keçe çadırda kımız tulumları; dışarıda bozkırın en hızlı atları yarışa hazırlanıyor.`;
  const h=mekanHafta('yaris');ch('yaris','🐎 At yarışına katıl · 10 akçe',h?'Bu hafta yarıştın.':`Kazanmak binicilik becerine bağlı (sende ${S.beceri.binicilik}): 150 ile ikincilik, 300 ile birincilik.`,!h&&S.para>=10);
  const h2=mekanHafta('kimizask');if(a)ch('kimizask',`🥛 Askerlere kımız ısmarla · ${Math.ceil(a*0.5)} akçe`,h2?'Bu hafta içtiler.':'Moral +15, haftada bir.',!h2&&S.para>=Math.ceil(a*0.5));}
 return `<div class="tx"><p>${tx}</p></div><div class="chips">${B.join('')}</div>`;}
function mekanSec(k){const c=S.sehir,a=S.asker.sayi;
 if(k==='dua'){if(mekanHafta('dua'))return null;mekanIsle('dua');S.can=Math.min(100,(S.can??100)+15);if(a)S.asker.moral=clamp(S.asker.moral+6,0,100);itibarEkle(Math.max(1,Math.round(6/namBolen())));return 'Gönlün ferahladı. Can +15'+(a?', askerlerin de seninle dua etti (moral +6).':'.');}
 if(k==='bagis'){if(S.para<50)return null;S.para-=50;itibarEkle(Math.max(1,Math.round(25/namBolen())));return '50 akçe bağışladın; adın hayırla anılacak.';}
 if(k==='vaaz'){S.mekanGun=S.mekanGun||{};if(S.mekanGun[c+'vaaz']===S.gun)return null;S.mekanGun[c+'vaaz']=S.gun;kazan('hitabet',4);kazan('bilgi',2);return 'Vaizin sözlerini dikkatle dinledin; nasıl konuşulduğunu da.';}
 if(k==='yikan'){if(S.para<6)return null;S.para-=6;S.can=Math.min(100,(S.can??100)+40);S.temizGun=S.gun;return `Tertemiz çıktın; canın ${S.can}. Üç gün boyunca görünüşün +4.`;}
 if(k==='askeryikan'){const u=Math.ceil(a*0.5);if(!a||mekanHafta('askeryikan')||S.para<u)return null;S.para-=u;mekanIsle('askeryikan');S.asker.moral=clamp(S.asker.moral+12,0,100);return `Askerlerin yıkanıp temizlendi; moral +12 (${u} akçe).`;}
 if(k==='askereglence'){if(!a||mekanHafta('askereglence')||S.para<a)return null;S.para-=a;mekanIsle('askereglence');S.asker.moral=clamp(S.asker.moral+18,0,100);return `Askerlerin gece boyunca eğlendi; moral +18 (${a} akçe).`;}
 if(k==='kendin'){S.mekanGun=S.mekanGun||{};if(S.para<12||S.mekanGun[c+'kendin']===S.gun)return null;S.para-=12;S.mekanGun[c+'kendin']=S.gun;S.can=Math.min(100,(S.can??100)+10);kazan('hitabet',4);akisUret();return 'Güzel bir geceydi. Masada biri anlattı: '+(S.akis[0]?S.akis[0].m:'');}
 if(k==='calis'){gunIsle();kazan('dovus',10);S.can=Math.max(1,(S.can??100)-5);return 'Bütün gün mil çevirdin, pehlivanlarla güreştin. Kolların kurşun gibi, ama dövüşün gelişti.';}
 if(k==='gosteri'){const u=Math.ceil(a*0.5);if(!a||mekanHafta('gosteri')||S.para<u)return null;S.para-=u;mekanIsle('gosteri');S.asker.moral=clamp(S.asker.moral+15,0,100);return 'Pehlivanların gösterisi askerlerini coşturdu; moral +15.';}
 if(k==='kimizask'){const u=Math.ceil(a*0.5);if(!a||mekanHafta('kimizask')||S.para<u)return null;S.para-=u;mekanIsle('kimizask');S.asker.moral=clamp(S.asker.moral+15,0,100);return 'Kımız tulumları boşaldı; askerlerin türkü söylüyor. Moral +15.';}
 if(k==='yaris'){if(mekanHafta('yaris')||S.para<10)return null;S.para-=10;mekanIsle('yaris');kazan('binicilik',6);const b=S.beceri.binicilik;
  if(b>=300){S.para+=120;itibarEkle(Math.max(2,Math.round(30/namBolen())));return 'Atın rüzgâr gibi uçtu; yarışı birinci bitirdin! 120 akçe ödül ve bozkırda şan.';}
  if(b>=150){S.para+=40;return 'Kıl payı ikinci geldin; 40 akçe ödül aldın.';}
  return 'Bozkır çocukları seni toza boğdu; sonlarda kaldın. Binicilik gelişirse yine gel.';}
 return null;}

/* ---- gösterişli manken: zırh ve kıyafet ayrıntıları ---- */
function mankenSVG(){const D=S.donanim,K=k=>KIYAFET[k]||null,U=K(D.kiyafet)||KIYAFET.entari,A=K(D.alt),Y=K(D.ayak),B=K(D.kafa);
 const uzunE=['entari','kaftan','sipahi','ipek','samur','patrisyen','toga','boyar','safkaba','cekmen','kontus'].includes(D.kiyafet),et=uzunE?178:132;
 const rk=(h,c,t)=>{const x=parseInt(h.slice(1),16),y=parseInt(c.slice(1),16);const m=(p,q)=>Math.round(p+(q-p)*t);return '#'+[16,8,0].map(sh=>m((x>>sh)&255,(y>>sh)&255).toString(16).padStart(2,'0')).join('');};const koyu=(r,f)=>rk(r,'#000000',f||.35),acik=(r,f)=>rk(r,'#ffffff',f||.3);
 let h=`<defs><radialGradient id="mbg" cx=".5" cy=".4" r=".7"><stop offset="0" stop-color="#3a2c1e"/><stop offset="1" stop-color="#120d08"/></radialGradient><linearGradient id="mgv" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".38"/><stop offset=".42" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#000" stop-opacity=".42"/></linearGradient><linearGradient id="mahs" x1="0" x2="1"><stop offset="0" stop-color="#8a6a48"/><stop offset=".5" stop-color="#c9a87a"/><stop offset="1" stop-color="#7a5a3a"/></linearGradient>
 <linearGradient id="mcel" x1="0" x2="1"><stop offset="0" stop-color="#6a7078"/><stop offset=".35" stop-color="#e8ecf0"/><stop offset=".5" stop-color="#b8bec6"/><stop offset="1" stop-color="#5a6068"/></linearGradient><linearGradient id="malt" x1="0" x2="1"><stop offset="0" stop-color="#8a6a1a"/><stop offset=".45" stop-color="#ffe9a0"/><stop offset="1" stop-color="#7a5a12"/></linearGradient>
 <pattern id="mz" width="3" height="3" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.05" fill="none" stroke="#3a3e46" stroke-width=".5"/></pattern><pattern id="mp" width="5" height="4" patternUnits="userSpaceOnUse"><path d="M0 0 Q2.5 4.6 5 0" fill="none" stroke="#3a3e46" stroke-width=".6"/><path d="M-2.5 2 Q0 6.6 2.5 2 M2.5 2 Q5 6.6 7.5 2" fill="none" stroke="#3a3e46" stroke-width=".5"/></pattern>
 <pattern id="mk" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 3.5 H7 M3.5 0 V7" stroke="#3a2e1a" stroke-width=".7"/></pattern><pattern id="mnak" width="9" height="9" patternUnits="userSpaceOnUse"><g fill="#f2d27a" opacity=".55"><circle cx="4.5" cy="4.5" r="1.1"/><circle cx="4.5" cy="2.6" r=".6"/><circle cx="4.5" cy="6.4" r=".6"/><circle cx="2.6" cy="4.5" r=".6"/><circle cx="6.4" cy="4.5" r=".6"/></g></pattern>
 <pattern id="mperc" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".55" fill="#f2d27a"/></pattern><pattern id="mtuy" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4 L2 0 L4 4" fill="none" stroke="#000" stroke-opacity=".25" stroke-width=".5"/></pattern></defs>
 <rect x="-10" y="-30" width="180" height="270" fill="url(#mbg)"/><ellipse cx="80" cy="226" rx="46" ry="6" fill="#000" opacity=".55"/><path d="M58 224 L80 214 L102 224 Z" fill="#4a3424"/><rect x="77" y="196" width="6" height="22" fill="#5a4030"/>`;
 /* hüsar kanatları gövdenin arkasında */
 if(D.govde==='karacena')h+=[[-1,46],[1,114]].map(([s,x])=>`<path d="M${x} 54 Q${x+s*20} 20 ${x+s*6} -22" stroke="#7a5a2a" stroke-width="2.2" fill="none"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,yy=54-t*74,xx=x+s*(Math.sin(t*3.1)*16+t*6);return `<path d="M${xx.toFixed(1)} ${yy.toFixed(1)} q${s*7} -2 ${s*9} -7" stroke="#f4f1ea" stroke-width="3" stroke-linecap="round" fill="none"/>`;}).join('')}`).join('');
 /* ahşap manken */
 h+=`<path d="M73 30 Q80 26 87 30 L86 42 L74 42Z" fill="url(#mahs)"/><ellipse cx="80" cy="29" rx="7" ry="3" fill="#a8885e"/><path d="M50 48 Q80 38 110 48 Q114 70 108 96 Q104 112 106 118 L54 118 Q56 112 52 96 Q46 70 50 48Z" fill="url(#mahs)"/><path d="M50 50 Q42 70 40 104 L47 106 Q50 78 58 60Z M110 50 Q118 70 120 104 L113 106 Q110 78 102 60Z" fill="url(#mahs)"/><path d="M56 116 Q60 160 61 194 L73 194 L78 124 L82 124 L87 194 L99 194 Q100 160 104 116Z" fill="url(#mahs)"/>`;
 /* şalvar / pantolon */
 if(A){if(A.desen==='kabarik')h+=`<path d="M54 114 Q44 140 52 160 L76 162 L80 128 L84 162 L108 160 Q116 140 106 114Z" fill="${A.renk}"/>${[58,64,70,90,96,102].map(x=>`<path d="M${x} 118 Q${x-2} 140 ${x} 158" stroke="#f2d27a" stroke-width="2" fill="none"/>`).join('')}<path d="M54 114 Q44 140 52 160 L76 162 L80 128 L84 162 L108 160 Q116 140 106 114Z" fill="url(#mgv)"/><path d="M57 160 L60 194 L73 194 L76 162 M84 162 L87 194 L100 194 L104 160" fill="#e8dcc0"/>`;
  else if(D.alt==='ipekcorap')h+=`<path d="M55 114 Q54 140 56 150 L76 152 L80 126 L84 152 L104 150 Q106 140 105 114Z" fill="${koyu(A.renk,.2)}"/><path d="M57 150 L60 194 L73 194 L76 152 M84 152 L87 194 L100 194 L103 150" fill="${A.renk}"/><path d="M57 154 h19 M84 154 h19" stroke="#b3261e" stroke-width="2.4"/><circle cx="74" cy="154" r="1.8" fill="#b3261e"/><circle cx="86" cy="154" r="1.8" fill="#b3261e"/>`;
  else h+=`<path d="M55 114 Q52 150 57 186 Q60 192 66 192 L74 190 L79 126 L81 126 L86 190 L94 192 Q100 192 103 186 Q108 150 105 114Z" fill="${A.renk}"/>${[0,1,2].map(i=>`<path d="M${60+i*4} 124 Q${58+i*4} 156 ${62+i*3} 186 M${100-i*4} 124 Q${102-i*4} 156 ${98-i*3} 186" stroke="${koyu(A.renk,.4)}" stroke-width=".6" fill="none"/>`).join('')}<path d="M55 114 Q52 150 57 186 Q60 192 66 192 L74 190 L79 126 L81 126 L86 190 L94 192 Q100 192 103 186 Q108 150 105 114Z" fill="url(#mgv)"/>`;}
 /* ayakkabı */
 if(Y){const k=D.ayak;if(k==='carik')h+=`<path d="M57 196 L74 196 L74 202 Q66 206 54 204 Z M86 196 L103 196 L106 204 Q94 206 86 202Z" fill="${Y.renk}"/><path d="M58 190 L72 198 M72 190 L58 198 M88 190 L102 198 M102 190 L88 198" stroke="${Y.renk}" stroke-width="1.2"/>`;
  else{const ust=k==='mest'?180:164;h+=`<path d="M58 ${ust} L74 ${ust} L74 198 Q74 204 66 204 L${k==='mest'?48:54} 204 Q${k==='mest'?46:52} 199 58 196Z M86 ${ust} L102 ${ust} L106 196 Q${k==='mest'?114:108} 199 ${k==='mest'?112:106} 204 L94 204 Q86 204 86 198Z" fill="${Y.renk}" stroke="#1a1208" stroke-width=".6"/><path d="M58 ${ust} L74 ${ust} L74 198 Q74 204 66 204 L54 204 Q52 199 58 196Z M86 ${ust} L102 ${ust} L106 196 Q108 199 106 204 L94 204 Q86 204 86 198Z" fill="url(#mgv)"/>${k!=='mest'?`<path d="M57 ${ust} h18 v5 h-18Z M85 ${ust} h18 v5 h-18Z" fill="${k==='sahtiyan'?'#e8c25a':koyu(Y.renk,.3)}"/>`:''}<path d="M56 203 h12 M92 203 h12" stroke="#000" stroke-width="1.4" opacity=".5"/>`;}}
 /* üstlük: uzun yenler, kuşak, nakış, kordon, yaka */
 const ipekYen=['samur','ipek','kaftan','sipahi','safkaba','boyar','patrisyen'].includes(D.kiyafet);
 if(ipekYen)h+=`<path d="M50 56 Q34 100 38 150 L46 150 Q46 104 56 66Z M110 56 Q126 100 122 150 L114 150 Q114 104 104 66Z" fill="${koyu(U.renk,.25)}"/>`;
 const govdeY=`M48 46 Q80 35 112 46 L116 112 L${uzunE?120:112} ${et} Q80 ${et+8} ${uzunE?40:48} ${et} L44 112Z`;
 h+=`<path d="${govdeY}" fill="${U.renk}"/>`;
 if(U.hit>=8)h+=`<path d="${govdeY}" fill="url(#mnak)"/>`;
 if(U.desen==='yirtmac')h+=[56,62,68,92,98,104].map(x=>`<path d="M${x} 60 Q${x+1} 82 ${x} 104" stroke="#f2d27a" stroke-width="2.6" stroke-linecap="round"/><path d="M${x} 62 Q${x+1} 82 ${x} 102" stroke="${acik(U.renk,.5)}" stroke-width="1"/>`).join('');
 const kolS=D.kiyafet==='dublet'||D.kiyafet==='pourpoint'?`<path d="M48 48 Q34 60 36 80 Q40 86 48 84 Q54 66 58 60Z M112 48 Q126 60 124 80 Q120 86 112 84 Q106 66 102 60Z" fill="${U.renk}"/>${[40,44,48].map(x=>`<path d="M${x} 62 Q${x+1} 72 ${x} 82 M${160-x} 62 Q${159-x} 72 ${160-x} 82" stroke="#f2d27a" stroke-width="1.6"/>`).join('')}<path d="M38 82 L36 106 L48 108 L50 84Z M122 82 L124 106 L112 108 L110 84Z" fill="${koyu(U.renk,.15)}"/>`:`<path d="M48 48 L36 106 L48 109 L57 62Z M112 48 L124 106 L112 109 L103 62Z" fill="${U.renk}"/>`;
 h+=kolS+`<path d="${govdeY}" fill="url(#mgv)"/>`;
 if(U.hit>=6)h+=`<path d="M36 102 L48 105 L48 109 L36 106Z M124 102 L112 105 L112 109 L124 106Z" fill="url(#malt)"/>`;
 if(['kontus','sipahi','cekmen','safkaba'].includes(D.kiyafet))h+=[0,1,2,3,4,5].map(i=>`<path d="M70 ${56+i*8} H90" stroke="#f2d27a" stroke-width="1.6" stroke-linecap="round"/><circle cx="70" cy="${56+i*8}" r="1.4" fill="#f2d27a"/><circle cx="90" cy="${56+i*8}" r="1.4" fill="#f2d27a"/>`).join('');
 else if(U.hit>=3)h+=`<path d="M80 42 V${et+6}" stroke="#e8c25a" stroke-width="1.4"/>${[0,1,2,3,4,5].map(i=>`<circle cx="80" cy="${54+i*9}" r="1.7" fill="url(#malt)"/>`).join('')}`;
 if(uzunE&&U.hit>=6)h+=`<path d="M80 112 L${uzunE?120:112} ${et} M80 112 L40 ${et}" stroke="#e8c25a" stroke-width="1" opacity=".7"/><path d="M42 ${et-3} Q80 ${et+5} 118 ${et-3}" stroke="#e8c25a" stroke-width="2.2" fill="none"/>`;
 /* kuşak */
 const kusak={kontus:'url(#malt)',sipahi:'#d4a84b',kaftan:'#b3261e',samur:'#e8c25a',ipek:'#efe6d2',safkaba:'#b3261e',cekmen:'#3a6a8a',boyar:'#c9a24a',entari:'#6a4a2a',dublet:'#3a2414',pourpoint:'#e8c25a',toga:'#e8c25a',kadife:'#e8c25a',patrisyen:'#3a2414'}[D.kiyafet]||'#6a4a2a';
 h+=`<path d="M45 104 Q80 110 115 104 L116 114 Q80 120 44 114Z" fill="${kusak}"/>${D.kiyafet==='kontus'?[0,1,2].map(i=>`<path d="M45 ${106+i*3} Q80 ${112+i*3} 115 ${106+i*3}" stroke="#8a1f1f" stroke-width=".8" fill="none"/>`).join(''):''}${['kaftan','sipahi','samur','safkaba','kontus','ipek'].includes(D.kiyafet)?`<path d="M88 114 L86 132 L91 132 L92 114Z M93 114 L95 128 L99 127 L96 114Z" fill="${kusak}"/>`:''}${['dublet','patrisyen','pourpoint'].includes(D.kiyafet)?'<rect x="76" y="105" width="8" height="8" rx="1" fill="url(#malt)"/>':''}`;
 /* yaka ve kürk */
 if(U.kurk)h+=`<path d="M54 42 Q42 72 48 ${uzunE?176:116} L60 ${uzunE?176:116} Q56 74 66 46Z M106 42 Q118 72 112 ${uzunE?176:116} L100 ${uzunE?176:116} Q104 74 94 46Z" fill="#efe6d6"/><path d="M54 42 Q42 72 48 ${uzunE?176:116} L60 ${uzunE?176:116} Q56 74 66 46Z M106 42 Q118 72 112 ${uzunE?176:116} L100 ${uzunE?176:116} Q104 74 94 46Z" fill="url(#mtuy)"/><path d="M50 44 Q80 32 110 44 Q80 54 50 44Z" fill="#e8dcc8"/>`;
 else if(U.hit>=6)h+=`<path d="M64 40 Q80 34 96 40 L94 46 Q80 42 66 46Z" fill="url(#malt)"/>`;
 else h+=`<path d="M66 42 Q80 38 94 42 L92 46 Q80 43 68 46Z" fill="${koyu(U.renk,.3)}"/>`;
 /* gövde zırhı */
 const gk=D.govde,gz=ZIRHLAR[gk];
 if(gz){const yuz='M52 50 Q80 41 108 50 L110 112 Q80 121 50 112Z';const altin=gz.kul==='saf'||gk==='krug'||gk==='jandarm'||gz.b>=600;
  if(gk==='kece')h+=`<path d="${yuz}" fill="#7a6a4a"/><path d="${yuz}" fill="url(#mk)"/><path d="${yuz}" fill="none" stroke="#4a3a24" stroke-width="2"/>`;
  else if(gk==='zincir')h+=`<path d="M52 50 Q80 41 108 50 L112 128 Q80 136 48 128Z" fill="#9aa0a8"/><path d="M52 50 Q80 41 108 50 L112 128 Q80 136 48 128Z" fill="url(#mz)"/><path d="M50 104 Q80 110 110 104 L110 110 Q80 116 50 110Z" fill="#5a3a22"/><rect x="76" y="104" width="8" height="7" fill="#c9a24a"/>`;
  else if(gk==='bekhter')h+=`<path d="M52 50 Q80 41 108 50 L110 116 Q80 124 50 116Z" fill="#9aa0a8"/><path d="M52 50 Q80 41 108 50 L110 116 Q80 124 50 116Z" fill="url(#mz)"/>${[56,64,72,80,88,96,104].map(x=>[0,1,2,3,4,5,6,7,8,9,10].map(j=>`<rect x="${x-2.6}" y="${54+j*5.6}" width="5.2" height="4.4" rx=".8" fill="url(#mcel)" stroke="#3a3e46" stroke-width=".3"/>`).join('')).join('')}`;
  else if(gk==='brigandin')h+=`<path d="${yuz}" fill="#6a1a2a"/><path d="${yuz}" fill="url(#mperc)"/><path d="${yuz}" fill="url(#mgv)"/><path d="M80 46 V118" stroke="#e8c25a" stroke-width="1.2"/>`;
  else if(gk==='cahar')h+=`<path d="M52 50 Q80 41 108 50 L112 124 Q80 132 48 124Z" fill="#9aa0a8"/><path d="M52 50 Q80 41 108 50 L112 124 Q80 132 48 124Z" fill="url(#mz)"/><rect x="66" y="58" width="28" height="32" rx="4" fill="url(#mcel)" stroke="url(#malt)" stroke-width="2.2"/><circle cx="80" cy="74" r="7" fill="none" stroke="#e8c25a" stroke-width="1"/><path d="M80 68 L82 74 L80 80 L78 74Z" fill="#e8c25a"/><rect x="53" y="64" width="11" height="26" rx="3" fill="url(#mcel)" stroke="url(#malt)" stroke-width="1.6"/><rect x="96" y="64" width="11" height="26" rx="3" fill="url(#mcel)" stroke="url(#malt)" stroke-width="1.6"/><rect x="68" y="94" width="24" height="12" rx="3" fill="url(#mcel)" stroke="url(#malt)" stroke-width="1.6"/>`;
  else if(gk==='pullu'||gk==='korazin'||gk==='karacena'){h+=`<path d="${yuz}" fill="${gk==='karacena'?'#c4c9d0':'#a8aeb6'}"/><path d="${yuz}" fill="url(#mp)"/><path d="${yuz}" fill="url(#mgv)"/><path d="${yuz}" fill="none" stroke="${altin||gk==='karacena'?'#e8c25a':'#5a5e66'}" stroke-width="2"/>`;if(gk==='korazin')h+=`<rect x="70" y="60" width="20" height="24" rx="3" fill="url(#mcel)" stroke="#3a3e46" stroke-width=".6"/>`;if(gk==='karacena')h+=`<circle cx="80" cy="70" r="6" fill="url(#malt)" stroke="#7a5a1a"/><path d="M76 70 h8 M80 66 v8" stroke="#7a1f1f" stroke-width="1.2"/>`;}
  else{h+=`<path d="${yuz}" fill="url(#mcel)"/>${[0,1,2,3,4].map(i=>`<path d="M52 ${60+i*11} Q80 ${66+i*11} 108 ${60+i*11}" fill="none" stroke="${altin?'#e8c25a':'#5a5e66'}" stroke-width="1.4"/>${[0,1,2,3,4].map(j=>`<circle cx="${58+j*11}" cy="${61+i*11+Math.sin(j/4*Math.PI)*5}" r=".8" fill="${altin?'#ffe9a0':'#3a3e46'}"/>`).join('')}`).join('')}<path d="M80 46 L80 116" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>`;
   if(gk==='jandarm'||gk==='krug')h+=`<path d="M48 112 Q80 120 112 112 L114 120 Q80 128 46 120Z M47 120 Q80 128 113 120 L115 128 Q80 136 45 128Z" fill="url(#mcel)" stroke="#e8c25a" stroke-width=".8"/><path d="${yuz}" fill="none" stroke="url(#malt)" stroke-width="2.4"/><circle cx="80" cy="78" r="6.5" fill="url(#malt)" stroke="#7a5a1a"/><path d="M80 73 l1.6 3.4 3.6.4 -2.7 2.4 .8 3.6 -3.3-1.9 -3.3 1.9 .8-3.6 -2.7-2.4 3.6-.4Z" fill="#8a1f1f"/>`;}
  if(gz.z>=18){const ok=altin?'url(#malt)':'#5a5e66';h+=[[46,-1],[114,1]].map(([x,s])=>`<path d="M${x} 42 Q${x+s*16} 46 ${x+s*14} 66 L${x+s*2} 64 Z" fill="url(#mcel)" stroke="${ok}" stroke-width="1.2"/><path d="M${x+s*1} 50 Q${x+s*14} 52 ${x+s*13} 60" stroke="${ok}" stroke-width="1" fill="none"/><circle cx="${x+s*6}" cy="48" r="1" fill="${altin?'#ffe9a0':'#3a3e46'}"/>`).join('');}
  if(gz.z>=20)h+=`<path d="M66 40 Q80 34 94 40 L96 48 Q80 42 64 48Z" fill="url(#mcel)" stroke="${altin?'#e8c25a':'#3a3e46'}" stroke-width=".8"/>`;}
 if(D.kol&&ZIRHLAR[D.kol]){const Z=ZIRHLAR[D.kol],al=Z.kul==='saf';const r=Z.kes>=5?'url(#mcel)':'#7a5a3a';h+=`<path d="M40 80 L36 106 L48 108 L51 82Z M120 80 L124 106 L112 108 L109 82Z" fill="${r}" stroke="#2a2a2a" stroke-width=".6"/>${[86,92,98].map(y=>`<path d="M38 ${y} h12 M110 ${y} h12" stroke="${al?'#e8c25a':'#2a2a2a'}" stroke-width="${al?1.1:.5}"/>`).join('')}${al?'<path d="M41 104 L44 112 L47 104 M113 104 L116 112 L119 104" fill="url(#malt)"/>':''}`;}
 if(D.bacak&&ZIRHLAR[D.bacak]){const Z=ZIRHLAR[D.bacak];h+=`<path d="M59 140 L58 178 L73 178 L74 140Z M86 140 L87 178 L102 178 L101 140Z" fill="url(#mcel)" stroke="#2a2a2a" stroke-width=".6"/><circle cx="66" cy="150" r="6" fill="url(#mcel)" stroke="${Z.kul?'#e8c25a':'#5a5e66'}" stroke-width="1"/><circle cx="94" cy="150" r="6" fill="url(#mcel)" stroke="${Z.kul?'#e8c25a':'#5a5e66'}" stroke-width="1"/><path d="M60 162 h13 M60 170 h13 M87 162 h13 M87 170 h13" stroke="#3a3e46" stroke-width=".6"/>`;}
 /* miğfer ya da başlık */
 if(D.bas&&ZIRHLAR[D.bas]){const k=D.bas,Z=ZIRHLAR[k],al=Z.kul==='saf'||k==='tolga'||k==='cicak'||Z.b>=400;const ring=al?'url(#malt)':'#4a4e56';
  const avent=`<path d="M62 22 Q60 40 66 44 L94 44 Q100 40 98 22Z" fill="#9aa0a8"/><path d="M62 22 Q60 40 66 44 L94 44 Q100 40 98 22Z" fill="url(#mz)"/>`;
  const H={deribas:`<path d="M63 28 Q63 6 80 4 Q97 6 97 28Z" fill="#7a5a3a"/><path d="M80 4 V28 M70 7 Q68 18 68 28 M90 7 Q92 18 92 28" stroke="#4a3424" stroke-dasharray="1.5 1.5"/><path d="M62 28 h36" stroke="#4a3424" stroke-width="2.4"/>`,
   migfer:`<path d="M62 28 Q62 6 80 -8 Q98 6 98 28Z" fill="url(#mcel)"/><path d="M60 28 h40" stroke="#4a4e56" stroke-width="2.6"/><path d="M78 28 v14 h4 v-14Z" fill="url(#mcel)" stroke="#4a4e56" stroke-width=".5"/><circle cx="80" cy="-8" r="1.6" fill="#4a4e56"/>`,
   tolga:`${avent}<path d="M61 28 Q61 0 80 -4 Q99 0 99 28Z" fill="url(#mcel)"/><path d="M60 28 h40 M62 18 Q80 14 98 18" stroke="url(#malt)" stroke-width="2.6" fill="none"/><path d="M78 28 v14 h4 v-14Z" fill="url(#malt)"/><path d="M80 -4 v-6" stroke="url(#malt)" stroke-width="2"/><path d="M80 -10 Q92 -24 84 -34 Q90 -22 80 -10 Q70 -22 76 -34 Q68 -24 80 -10" fill="#b3261e"/>`,
   cicak:`${avent}<path d="M60 30 Q60 4 80 -18 Q100 4 100 30Z" fill="url(#mcel)"/>${[-12,-6,0,6,12].map(o=>`<path d="M80 -16 Q${80+o*1.2} 6 ${80+o*1.6} 28" stroke="#5a5e66" stroke-width=".7" fill="none"/>`).join('')}<path d="M60 30 h40" stroke="url(#malt)" stroke-width="3"/><path d="M62 22 Q80 16 98 22" stroke="url(#malt)" stroke-width="1.6" fill="none"/><path d="M78 30 v14 h4 v-14Z" fill="url(#malt)"/><path d="M60 30 l-4 14 l8 0Z M100 30 l4 14 l-8 0Z" fill="url(#mcel)" stroke="#4a4e56" stroke-width=".5"/><path d="M80 -18 v-8" stroke="url(#malt)" stroke-width="2.4"/><circle cx="80" cy="-27" r="2" fill="url(#malt)"/>`,
   kulahhud:`${avent}<path d="M61 28 Q61 2 80 0 Q99 2 99 28Z" fill="url(#mcel)"/><path d="M64 20 Q80 10 96 20 M62 26 Q80 20 98 26" stroke="url(#malt)" stroke-width="1.6" fill="none"/>${[68,74,86,92].map(x=>`<circle cx="${x}" cy="14" r="1.4" fill="none" stroke="#e8c25a" stroke-width=".6"/>`).join('')}<path d="M78 2 L80 -18 L82 2Z" fill="url(#malt)"/><path d="M78.5 24 v20 h3 v-20Z" fill="url(#malt)"/><path d="M70 4 Q66 -10 72 -20 M90 4 Q94 -10 88 -20" stroke="#f4f1ea" stroke-width="2.6" stroke-linecap="round" fill="none"/>`,
   armet:`<path d="M60 34 Q58 2 80 -4 Q102 2 100 34 Q80 40 60 34Z" fill="url(#mcel)"/><path d="M62 16 H98 M62 20 H98" stroke="#2a2e36" stroke-width="1.6"/><path d="M80 -4 Q82 -12 80 -18 Q78 -12 80 -4" stroke="#5a5e66" stroke-width="3" fill="none"/><path d="M80 -14 Q98 -30 104 -8 Q92 -22 82 -10" fill="#f4f1ea"/><path d="M80 -12 Q96 -24 100 -6" stroke="#2a4a8a" stroke-width="1.4" fill="none"/>${[64,70,76,84,90,96].map(x=>`<circle cx="${x}" cy="28" r=".7" fill="#2a2e36"/>`).join('')}<path d="M60 34 Q80 40 100 34" stroke="url(#malt)" stroke-width="1.6" fill="none"/>`,
   sisak:`<path d="M62 22 L60 40 L66 44 L94 44 L100 40 L98 22Z" fill="url(#mcel)" stroke="#4a4e56" stroke-width=".5"/>${[30,35,40].map(y=>`<path d="M61 ${y} H99" stroke="#4a4e56" stroke-width=".6"/>`).join('')}<path d="M62 26 Q62 2 80 0 Q98 2 98 26Z" fill="url(#mcel)"/><path d="M56 26 Q80 30 104 26 L100 22 Q80 26 60 22Z" fill="url(#mcel)" stroke="#4a4e56" stroke-width=".6"/><path d="M79 6 V36 h2 V6Z" fill="#4a4e56"/><path d="M80 0 v-6" stroke="#4a4e56" stroke-width="2"/>`,
   morion:`<path d="M66 26 Q66 4 80 2 Q94 4 94 26Z" fill="url(#mcel)"/><path d="M68 22 Q80 -14 92 22" fill="url(#mcel)" stroke="#4a4e56" stroke-width=".6"/><path d="M54 22 Q60 30 80 28 Q100 30 106 22 Q104 28 96 30 Q80 34 64 30 Q56 28 54 22Z" fill="url(#mcel)" stroke="#4a4e56" stroke-width=".6"/>${[70,76,84,90].map(x=>`<circle cx="${x}" cy="27" r=".7" fill="#e8c25a"/>`).join('')}`,
   celata:`<path d="M62 30 Q60 2 80 0 Q100 2 98 20 Q104 30 112 34 L98 32 Q80 34 62 30Z" fill="url(#mcel)"/><path d="M64 18 H94" stroke="#2a2e36" stroke-width="1.6"/><path d="M62 30 Q80 34 98 32" stroke="url(#malt)" stroke-width="1.4" fill="none"/>`};
  h+=H[k]||H.migfer;}
 else if(B){const r=B.renk,sk=B.sekil,kk=D.kafa;
  h+=sk==='sarik'||sk==='kavuk'?`<ellipse cx="80" cy="${sk==='kavuk'?8:16}" rx="${sk==='kavuk'?21:17}" ry="${sk==='kavuk'?22:13}" fill="${r}" stroke="#a89a7a" stroke-width=".8"/>${[0,1,2,3,4].map(i=>`<path d="M${61+i} ${(sk==='kavuk'?0:8)+i*6} Q80 ${(sk==='kavuk'?-6:2)+i*6} ${99-i} ${(sk==='kavuk'?0:8)+i*6}" stroke="#b8a888" fill="none"/>`).join('')}${sk==='kavuk'?'<path d="M76 -12 Q80 -16 84 -12 L82 -2 L78 -2Z" fill="#b3261e"/><circle cx="80" cy="2" r="3.4" fill="#2f7a4a" stroke="url(#malt)" stroke-width="1.4"/><path d="M80 -1 Q86 -18 80 -30" stroke="#f4f1ea" stroke-width="2.4" fill="none"/>':'<ellipse cx="80" cy="4" rx="5" ry="4" fill="#b3261e"/>'}`
  :sk==='tac'?`<path d="M66 28 L70 0 Q80 -14 90 0 L94 28Z" fill="${r}"/>${[0,1,2,3,4,5].map(i=>`<path d="M${70+i*1.2} ${2+i*4} H${90-i*1.2}" stroke="${koyu(r,.3)}" stroke-width=".6"/>`).join('')}<path d="M80 -12 v-10" stroke="${r}" stroke-width="3.4"/><path d="M60 24 Q80 14 100 24 L100 32 Q80 24 60 32Z" fill="#efe6d2"/>${[0,1,2,3].map(i=>`<path d="M${62+i*10} ${26-i%2*2} q5 -3 10 0" stroke="#c8bca0" fill="none"/>`).join('')}`
  :sk==='kalpak'?`<path d="M62 30 Q60 2 80 0 Q100 2 98 30Z" fill="${r}"/><path d="M62 30 Q60 2 80 0 Q100 2 98 30Z" fill="url(#mtuy)"/>${kk==='kalpak'?'<path d="M66 6 Q80 -2 94 6 Q90 0 80 -2 Q70 0 66 6Z" fill="#8a1f2a"/><circle cx="80" cy="-1" r="2.2" fill="url(#malt)"/>':''}<path d="M62 30 Q80 24 98 30" stroke="#000" opacity=".3" fill="none" stroke-width="2"/>`
  :sk==='tuylu'?`<ellipse cx="80" cy="24" rx="27" ry="7" fill="${r}"/><path d="M60 24 Q80 0 100 24Z" fill="${r}"/>${[58,64,70,76].map((x,i)=>`<path d="M${x} 20 Q${x-14-i*3} 0 ${x-4-i*5} ${-16+i*2}" stroke="${['#f4f1ea','#e8c25a','#f4f1ea','#b3261e'][i]}" stroke-width="3" stroke-linecap="round" fill="none"/>`).join('')}<path d="M62 18 Q80 12 98 18" stroke="#f2d27a" stroke-width="1.6" fill="none"/>`
  :sk==='kolpak'?`<path d="M62 30 Q60 6 80 4 Q100 6 98 30Z" fill="${r}"/><path d="M60 32 Q80 24 100 32 L100 24 Q80 16 60 24Z" fill="#5a3a22"/><path d="M60 32 Q80 24 100 32 L100 24 Q80 16 60 24Z" fill="url(#mtuy)"/><path d="M86 20 Q98 -4 90 -24" stroke="#f4f1ea" stroke-width="2.6" fill="none"/><circle cx="86" cy="21" r="3" fill="#c0392b" stroke="url(#malt)" stroke-width="1.2"/>`
  :sk==='bere'?`<ellipse cx="80" cy="22" rx="25" ry="8" fill="${r}"/><path d="M57 24 Q80 15 103 24" stroke="#f2d27a" fill="none" stroke-width="1.4"/><circle cx="68" cy="20" r="2.4" fill="url(#malt)"/>${kk==='toque'?'<path d="M98 18 Q110 6 106 -6" stroke="#f4f1ea" stroke-width="2.4" fill="none"/>':''}`
  :`<path d="M66 28 Q66 8 80 8 Q94 8 94 28Z" fill="${r}"/><path d="M66 28 Q80 24 94 28" stroke="${koyu(r,.3)}" stroke-width="2" fill="none"/>`;}
 if(D.silah){h+=`<g transform="translate(112 40) rotate(12) scale(1.35)">${silahSvg(D.silah.t,D.silah.q).replace("class='donen'","").replace("viewBox='0 0 100 100'","viewBox='0 0 100 100' width='40' height='120'")}</g>`;}
 return `<svg viewBox="0 -36 160 246" class="manken">${h}</svg>`;}

/* ================= ADIM 26: KÖYLER, ELİT ASKERLER, DAHA YAKIN HARİTA ================= */
HZOOM.push(6);
/* başkentlerin özel asker ocakları: günde 2 aday, pahalı, terfi edilebilir */
const ELIT={
 istanbul:[['e_ist1','Kapıkulu adayı (Enderun)','⚔','piyade',2.2,95,2],['e_ist2','Solak (padişah muhafızı)','🏹','okcu',3.6,90,3],['e_ist3','Yeniçeri serdengeçtisi','⚔','piyade',5.0,160,4]],
 venedik:[['e_ven1','Kandiyeli stradiot','🐎','suvari',2.4,100,2.2],['e_ven2','Stradiot kaptanı','🏇','suvari',3.9,120,3.2]],
 viyana:[['e_via1','Landsknecht','🗡','piyade',2.2,85,2],['e_via2','Doppelsöldner','⚔','piyade',3.6,90,3],['e_via3','Feldwebel','⚔','piyade',4.8,150,4]],
 moskova:[['e_mos1','Strelets','🔫','okcu',2.3,85,2],['e_mos2','Çarın muhafız streletsi','🎯','okcu',3.7,100,3]],
 isfahan:[['e_saf1','Kızılbaş korçu','🏇','suvari',2.6,110,2.4],['e_saf2','Korçubaşı','🏇','suvari',4.0,120,3.4]],
 bahcesaray:[['e_kir1','Kırım bahadırı','🐎','suvari',2.4,90,2],['e_kir2','Şirin beyi bahadırı','🏇','suvari',3.8,100,3]],
 paris:[['e_fra1','İskoç muhafızı','🛡','piyade',2.4,100,2.2],['e_fra2','Kral muhafızı (Garde écossaise)','⚔','piyade',3.9,110,3.2]],
 krakow:[['e_leh1','Hüsar yoldaşı (towarzysz)','🏇','suvari',2.8,120,2.6],['e_leh2','Kanatlı hüsar','🏇','suvari',4.4,140,3.8]],
 roma:[['e_ita1','İsviçre muhafızı','🛡','piyade',2.4,100,2.2],['e_ita2','Papalık muhafız kaptanı','⚔','piyade',3.9,110,3.2]]};
Object.keys(ELIT).forEach(c=>{const L=ELIT[c];L.forEach(([k,ad,ik,sinif,guc,bedel,ucret],i)=>{ASKERLER[k]={ad,ik,sinif,tier:2+i,guc,ucret,elit:c,kul:SEHIR_KULTUR(c)};if(i===0)ASKERLER[k].pesin=bedel;else ASKERLER[k].egitim=bedel;if(i<L.length-1)ASKERLER[k].ust=[L[i+1][0]];});});
/* köyler: her şehrin üç köyü haritada gidilebilir yer */
function koyXY(k,i){const c=CITIES[k],h=hsh('koy'+k),r0=3.6+CITY_EK[k].b*0.9,a=((h>>>(i*5))%360)/57.3+i*2.1,d=r0+2+((h>>>(i*3))%3);return {x:clamp(c.x+Math.cos(a)*d,5,315),y:clamp(c.y+Math.sin(a)*d*0.8,22,186)};}
Object.keys(CITIES).forEach(k=>KOYLER[k].forEach(([g,ad],i)=>{const P=koyXY(k,i);YER['k_'+k+'_'+i]={id:'k_'+k+'_'+i,c:k,i,x:P.x,y:P.y,tur:'koy',ad,g,elit:i===0&&ELIT[k]?k:null};}));
YER_IK.koy='🌾';YER_TUR_AD.koy='Köy';
function koyHavuz(Y){S.koyHavuz=S.koyHavuz||{};const il=(S.lordIliski[Y.c]||0),mx=8+Math.floor(il/15)+(CITY_EK[Y.c].b-1);let H=S.koyHavuz[Y.id];
 if(!H)H=S.koyHavuz[Y.id]={gun:S.gun,n:mx,e:2};
 const g=S.gun-H.gun;if(g>0){H.n=Math.min(mx,H.n+Math.floor(g/3));H.e=Math.min(6,(H.e||0)+g*2);H.gun=S.gun-(g%3);}return H;}
function koyBirim(Y){return Math.max(3,Math.round(birimUcret(tk('acemi',SEHIR_KULTUR(Y.c)))*0.85));}
function koyHTML(){const O=S.yerOlay,Y=YER[O.id],c=Y.c,kul=SEHIR_KULTUR(c),H=koyHavuz(Y),bos=cap()-orduSay(),t=tk('acemi',kul),A=ASKERLER[t],u=koyBirim(Y),M=MALLAR[Y.g];
 const f=Math.ceil(alis1(c,Y.g)*0.7),geri=gunNokta(Y,CITIES[c]);let el='';
 if(Y.elit){const E=ASKERLER[ELIT[Y.elit][0][0]],eu=E.pesin,en=H.e;el=`<div class="sec elitsec"><h4>🌟 Özel asker ocağı</h4><p class="note">Bu köy ${ekle(CITIES[c].ad,'in')} seçkin askerlerini yetiştirir. Her gün yalnız 2 aday çıkar (en çok 6 birikir). Pahalıdırlar ama savaşta iki üç acemiye bedeldirler ve tecrübe kazandıkça daha da yükselirler: ${ELIT[Y.elit].map(x=>x[1]).join(' → ')}.</p>
  <table><tr><td>${E.ik} <b>${E.ad}</b><br><span class="note">${SINIFAD[E.sinif]} · güç ${E.guc} · günde ${E.ucret} akçe</span></td><td class="r note">${en} aday<br>${eu} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="elit1" ${en>0&&bos>0&&S.para>=eu?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="elit2" ${en>1&&bos>1&&S.para>=eu*2?'':'disabled'}>2</button></td></tr></table></div>`;}
 return `<div class="win"><h3>🌾 ${Y.ad} köyü</h3><div class="loc">📍 ${CITIES[c].ad} köyleri · ${M.ad.toLowerCase()} üretir</div>${scene('koy')}
 <div class="tx"><p>${{osm:'Kerpiç evler, bir çeşme, çınar altında kahvehane. Muhtar seni köy meydanında karşıladı.',saf:'Toprak damlı evler, kanatlı değirmenler. Kethüda seni çay ve hurmayla karşıladı.',kir:'Keçe çadırlar ve ağıllar. Köyün aksakalı seni kımızla karşıladı.',mos:'Kütük izbalar, ahşap bir kilise. Starosta seni ekmek ve tuzla karşıladı.',leh:'Saz damlı kulübeler, bir karczma. Wójt şapkasını çıkarıp seni selamladı.'}[kul]||'Taş evler, bir kilise çanı, tarlalarda çalışan köylüler. Köy kâhyası seni karşıladı.'}</p></div>${sonHTML()}
 <div class="sec"><h4>🛡 Köyden asker topla</h4><p class="note">Köyde sancağa katılmaya hazır ${H.n} delikanlı var; şehirden az ama ucuz. Her üç günde bir yenisi çıkar; lordla ilişkin arttıkça köy daha çok asker verir. Ordunda ${bos} yer var.</p>
 <table><tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret} akçe</span></td><td class="r note">${H.n} kişi<br>${u} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="topla1" ${H.n>0&&bos>0&&S.para>=u?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="topla5" ${H.n>0&&bos>0&&S.para>=u?'':'disabled'}>5</button><button class="mini" data-a="yerSec" data-k="toplaHepsi" ${H.n>0&&bos>0&&S.para>=u?'':'disabled'}>Hepsi</button></td></tr></table></div>${el}
 <div class="chips"><button class="chip" data-a="yerSec" data-k="mal" ${S.para>=f*5?'':'disabled'}>${ik(Y.g)} 5 ${M.ad.toLowerCase()} al · ${f*5} akçe<small>Köyden doğrudan, şehirden %30 ucuz.</small></button>
 <button class="chip" data-a="yerSec" data-k="yardim" ${(S.koyYardim||{})[Y.id]!=null&&S.gun-(S.koyYardim||{})[Y.id]<14?'disabled':''}>🤝 Köylülere yardım et · 1 gün<small>Hasat, ark, ahır… Lord ilişkisi +3, itibar; köyde 3 delikanlı daha sancağına yazılmak ister. İki haftada bir.</small></button>
 <button class="chip exit" data-a="yerSec" data-k="devam">🧭 ${ekle(CITIES[c].ad,'ye')} dön · ${geri} gün</button></div></div>`;}
function koySec(k){const O=S.yerOlay,Y=YER[O.id],c=Y.c,H=koyHavuz(Y),a=S.aktif;
 if(k==='devam'){S.yerOlay=null;if(a)a.durdu=false;return null;}
 if(k.startsWith('topla')){const t=tk('acemi',SEHIR_KULTUR(c)),u=koyBirim(Y);let n=k==='topla1'?1:k==='topla5'?5:H.n;n=Math.min(n,H.n,cap()-orduSay(),Math.floor(S.para/u));if(n<=0)return null;S.para-=n*u;H.n-=n;askerEkle(t,n);return `${Y.ad} köyünden ${n} ${ASKERLER[t].ad.toLocaleLowerCase('tr')} sancağına katıldı (${n*u} akçe). Anaları ağlayarak uğurladı.`;}
 if(k.startsWith('elit')){const E=ELIT[Y.elit][0][0],A=ASKERLER[E];let n=k==='elit2'?2:1;n=Math.min(n,H.e,cap()-orduSay(),Math.floor(S.para/A.pesin));if(n<=0)return null;S.para-=n*A.pesin;H.e-=n;askerEkle(E,n);return `${n} ${A.ad} sancağına katıldı (${n*A.pesin} akçe). Ocak ustası: "Onlara iyi bak; böylesi her gün yetişmez."`;}
 if(k==='mal'){const f=Math.ceil(alis1(c,Y.g)*0.7)*5;if(S.para<f)return null;S.para-=f;S.stok[Y.g]=(S.stok[Y.g]||0)+5;maliyetEkle(Y.g,5,f);return `Köylülerden 5 ${MALLAR[Y.g].ad.toLowerCase()} aldın (${f} akçe).`;}
 if(k==='yardim'){S.koyYardim=S.koyYardim||{};if(S.koyYardim[Y.id]!=null&&S.gun-S.koyYardim[Y.id]<14)return null;S.koyYardim[Y.id]=S.gun;gunIsle();S.lordIliski[c]=clamp((S.lordIliski[c]||0)+3,0,100);itibarEkle(Math.max(1,Math.round(10/namBolen())));H.n+=3;return 'Bütün gün köylülerle çalıştın. Akşam sofrasında yer verdiler; üç delikanlı "seninle gelelim" dedi.';}
 return null;}

/* ================= ADIM 27: SAĞLAM GÜNCELLEME ================= */
/* ---------- 1. kayıt dışa / içe aktarma, otomatik yedek ---------- */
const YEDEK='tg_yeni_yedek';
function kayitKodu(){return 'TG1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));}
function kayitCoz(t){t=(t||'').trim();if(t.startsWith('TG1:'))t=t.slice(4);try{const k=JSON.parse(decodeURIComponent(escape(atob(t))));return k&&k.ekran==='oyun'?k:null;}catch(e){return null;}}
function kayitYukleObj(k){try{localStorage.setItem(KAYIT,JSON.stringify(k));}catch(e){return false;}const y=yukle();if(!y)return false;S=y;S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';$('#ov').hidden=true;kaydet();render();zamanla();toast('Kayıt yüklendi ✓');return true;}
function yedekBilgi(){try{const j=localStorage.getItem(YEDEK);if(!j)return null;const k=JSON.parse(j);return k&&k.ekran==='oyun'?k:null;}catch(e){return null;}}
function kayitPanelHTML(){const y=yedekBilgi();return `<label>Kayıt</label><button class="alt" data-a="kayitDisa">📤 Kaydı dışa aktar (kod)</button><button class="alt" data-a="kayitIce">📥 Kayıt kodu yükle</button>${y?`<button class="alt" data-a="yedekYukle">♻ Otomatik yedeğe dön (${y.gun}. gün, ${esc(y.ad||'')})</button>`:''}<p class="note">Oyun her 10 günde bir kendiliğinden yedek alır. Kodu bir yere kopyalarsan başka cihazda da devam edersin.</p>`;}

/* ---------- 2. harita: kara/deniz denetimi, önbellek, deniz yolculuğu ---------- */
function icinde(p,lo,la){let b=p._bb;if(!b){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i++){const q=p[i];if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1];}b=[x0,x1,y0,y1];try{Object.defineProperty(p,'_bb',{value:b,enumerable:false});}catch(e){}}
 if(lo<b[0]||lo>b[1]||la<b[2]||la>b[3])return false;/* 161: sınır kutusu ön denetimi (aynı sonuç, çok daha hızlı) */
 let ic=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const pi=p[i],pj=p[j],xi=pi[0],yi=pi[1],xj=pj[0],yj=pj[1];if((yi>la)!==(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)ic=!ic;}return ic;}
function denizdeLL(lo,la){if(DUNYA_ADA.some(p=>icinde(p,lo,la)))return false;return DUNYA_DENIZ.some(d=>icinde(d.pts,lo,la))||DUNYA_GOL.some(p=>icinde(p,lo,la));}
function XY2LL(x,y){return [(x-4)/5.8+2,HARITA_Y-(y-1)/5.8];}
function denizde(x,y){const [lo,la]=XY2LL(x,y);return denizdeLL(lo,la);}
function koyXY(k,i){const c=CITIES[k],h=hsh('koy'+k),r0=3.6+CITY_EK[k].b*0.9;
 for(let j=0;j<40;j++){const a=((h>>>(i*5))%360)/57.3+i*2.1+j*0.55*(j%2?1:-1),d=Math.max(1.3,r0+2+((h>>>(i*3))%3)-j*0.22);const x=clamp(c.x+Math.cos(a)*d,5,315),y=clamp(c.y+Math.sin(a)*d*0.8,22,186);if(!denizde(x,y))return {x,y};}
 return {x:c.x+(i-1)*3,y:c.y+4};}
Object.values(YER).forEach(Y=>{if(Y.tur==='koy'||!denizde(Y.x,Y.y))return;const c=CITIES[Y.c],h=hsh(Y.id);for(let j=0;j<24;j++){const a=(h%360)/57.3+j*0.5,d=4+(j%4)*1.5,x=clamp(c.x+Math.cos(a)*d,6,314),y=clamp(c.y+Math.sin(a)*d*0.8,22,184);if(!denizde(x,y)){Y.x=x;Y.y=y;break;}}});
/* ================= ADIM 52: KALELER, İAŞE, NAM ================= */
SKILLS.push({k:'iase',ad:'İaşe'});
const KALE_TUR={
 hisar:{ad:'Hisar',ek:'Kalesi',ik:'🏰',baslik:'Hisar garnizonu',not:'Sınır hisarları ağır piyadenin ocağıdır: köylerin gençleri burada nöbet tutup silah çalışır. Her gün kapıdan yeni delikanlılar gelir.',
  birim:[['acemi',12,5],['azap',3,2]],gorev:{ad:'🛡 Kale nöbeti tut',not:'Surlarda bir gün; dövüş +, lord ilişkisi +3, nam; hisara yeni gençler yazılır.',beceri:'dovus'},
  hik:'Surlarda nöbetçiler, avluda kılıç talimi yapan gençler. Muhafız ağası seni kapıda karşıladı.'},
 derbent:{ad:'Derbent',ek:'Derbendi',ik:'🗼',baslik:'Derbent askerleri',not:'Yol boylarındaki derbent kaleleri kervanları korur; burada okçu yetişir. Kervan malı da doğrudan, ucuza alınır.',
  birim:[['okcu',6,3],['acemi',6,2]],gorev:{ad:'🧭 Yol devriyesi çık',not:'Bir gün yol boyu devriye; iz sürme +, lord ilişkisi +3, nam; derbende yeni okçu adayları yazılır.',beceri:'izsurme'},mal:true,
  hik:'Yol üstünde kuleli bir geçit. Derbend ağası, geçen kervanların harç defterini bir kenara bırakıp seni selamladı.'},
 konak:{ad:'Atlı konak',ek:'Konağı',ik:'🐎',baslik:'Atlı bölüğü',not:'Atlı konaklar hafif süvarinin yurdudur: atlar burada beslenir, akıncılar burada yetişir. Süvari pahalıdır ama kanat taktiği için şarttır.',
  birim:[['akinci',4,2],['acemi',4,2]],gorev:{ad:'🐎 Atlı talimine katıl',not:'Bir gün at üstü talim; binicilik +, lord ilişkisi +3, nam; konağa yeni binicilik adayları yazılır.',beceri:'binicilik'},
  hik:'Geniş bir ahır avlusu, kişneyen atlar. Atbaşı seni kamçısını çalıp selamladı.'}};
(function(){const L=['hisar','derbent','konak'];Object.values(YER).forEach(Y=>{if(Y.tur!=='koy')return;Y.kale=L[Y.i%3];Y.koyAd=Y.koyAd||Y.ad;Y.ad=Y.koyAd+' '+KALE_TUR[Y.kale].ek;});})();
YER_IK.koy='🏰';YER_TUR_AD.koy='Kale';
function kaleMx(Y,t,bz,pb){const b=CITY_EK[Y.c].b,il=(S.lordIliski[Y.c]||0);return Math.max(2,Math.round(bz+b*pb-(S.korku||0)/8+(t==='acemi'||t==='okcu'||t==='akinci'?il/10:il/25)));}
function kaleHavuz(Y){S.kaleHavuz=S.kaleHavuz||{};const T=KALE_TUR[Y.kale],kul=SEHIR_KULTUR(Y.c);let H=S.kaleHavuz[Y.id];
 if(!H){H=S.kaleHavuz[Y.id]={gun:S.gun,p:{},e:2};T.birim.forEach(([t,bz,pb])=>{H.p[tk(t,kul)]=kaleMx(Y,t,bz,pb);});}
 const g=S.gun-H.gun;if(g>0){T.birim.forEach(([t,bz,pb])=>{const k=tk(t,kul),mx=kaleMx(Y,t,bz,pb);H.p[k]=Math.min(mx,(H.p[k]||0)+mx/8*g);});H.e=Math.min(6,(H.e||0)+g*2);H.gun=S.gun;}return H;}
function kaleBirim(Y,t){return Math.max(3,Math.round(birimUcret(t)*0.85));}
koyHavuz=kaleHavuz;
koyHTML=function(){const O=S.yerOlay,Y=YER[O.id],c=Y.c,kul=SEHIR_KULTUR(c),T=KALE_TUR[Y.kale],H=kaleHavuz(Y),bos=cap()-orduSay(),M=MALLAR[Y.g];
 const f=Math.ceil(alis1(c,Y.g)*0.6),geri=gunNokta(Y,CITIES[c]);let el='';
 if(Y.elit&&Y.kale==='hisar'){const E=ASKERLER[ELIT[Y.elit][0][0]],eu=E.pesin,en=H.e;el=`<div class="sec elitsec"><h4>🌟 Seçkin ocak</h4><p class="note">Bu hisar ${ekle(CITIES[c].ad,'in')} seçkin askerlerini yetiştirir. Günde 2 aday çıkar (en çok 6 birikir). Pahalıdırlar ama iki üç acemiye bedeldirler: ${ELIT[Y.elit].map(x=>x[1]).join(' → ')}.</p>
  <table><tr><td>${E.ik} <b>${E.ad}</b><br><span class="note">${SINIFAD[E.sinif]} · güç ${E.guc} · günde ${E.ucret} akçe</span></td><td class="r note">${en} aday<br>${eu} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="elit1" ${en>0&&bos>0&&S.para>=eu?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="elit2" ${en>1&&bos>1&&S.para>=eu*2?'':'disabled'}>2</button></td></tr></table></div>`;}
 const satir=Object.keys(H.p).map(t=>{const A=ASKERLER[t],n=Math.floor(H.p[t]),u=kaleBirim(Y,t),ok=n>0&&bos>0&&S.para>=u;return `<tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret} akçe</span></td><td class="r note">${n} kişi<br>${u} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="tp|${t}|1" ${ok?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="tp|${t}|5" ${ok?'':'disabled'}>5</button><button class="mini" data-a="yerSec" data-k="tp|${t}|99" ${ok?'':'disabled'}>Hepsi</button></td></tr>`;}).join('');
 const gk=(S.koyYardim||{})[Y.id]!=null&&S.gun-(S.koyYardim||{})[Y.id]<14;
 return `<div class="win"><h3>${T.ik} ${Y.ad}</h3><div class="loc">📍 ${CITIES[c].ad} çevresi · ${T.ad}${T.mal?' · '+M.ad.toLowerCase()+' geçer':''}</div>${scene('kapi')}
 <div class="tx"><p>${T.hik}</p></div>${sonHTML()}
 <div class="sec"><h4>🛡 ${T.baslik}</h4><p class="note">${T.not} Hazır ${Object.keys(H.p).reduce((a,t)=>a+Math.floor(H.p[t]),0)} kişi var; havuz birkaç günde dolar, lordla ilişkin arttıkça kale daha çok asker verir. Ordunda ${bos} yer var.</p><table>${satir}</table></div>${el}
 <div class="chips">${T.mal?`<button class="chip" data-a="yerSec" data-k="mal" ${S.para>=f*5?'':'disabled'}>${ik(Y.g)} 5 ${M.ad.toLowerCase()} al · ${f*5} akçe<small>Kervan harcından, şehirden %40 ucuz.</small></button>`:''}
 <button class="chip" data-a="yerSec" data-k="yardim" ${gk?'disabled':''}>${T.gorev.ad} · 1 gün<small>${T.gorev.not} İki haftada bir.</small></button>
 <button class="chip exit" data-a="yerSec" data-k="devam">🧭 Yola devam · ${ekle(CITIES[c].ad,'ye')} ${geri} gün</button></div></div>`;};
koySec=function(k){const O=S.yerOlay,Y=YER[O.id],c=Y.c,H=kaleHavuz(Y),a=S.aktif,T=KALE_TUR[Y.kale];
 if(k==='devam'){S.yerOlay=null;if(a)a.durdu=false;return null;}
 if(k.startsWith('tp|')){const [,t,ns]=k.split('|');if(H.p[t]==null)return null;const u=kaleBirim(Y,t);let n=Math.min(+ns,Math.floor(H.p[t]),cap()-orduSay(),Math.floor(S.para/u));if(n<=0)return null;S.para-=n*u;H.p[t]-=n;askerEkle(t,n);return `${ekle(Y.ad,'den')} ${n} ${ASKERLER[t].ad.toLocaleLowerCase('tr')} sancağına katıldı (${n*u} akçe).`;}
 if(k.startsWith('elit')){const E=ELIT[Y.elit][0][0],A=ASKERLER[E];let n=k==='elit2'?2:1;n=Math.min(n,H.e,cap()-orduSay(),Math.floor(S.para/A.pesin));if(n<=0)return null;S.para-=n*A.pesin;H.e-=n;askerEkle(E,n);return `${n} ${A.ad} sancağına katıldı (${n*A.pesin} akçe).`;}
 if(k==='mal'&&T.mal){const f=Math.ceil(alis1(c,Y.g)*0.6)*5;if(S.para<f)return null;S.para-=f;S.stok[Y.g]=(S.stok[Y.g]||0)+5;maliyetEkle(Y.g,5,f);return `Kervan harcından 5 ${MALLAR[Y.g].ad.toLowerCase()} aldın (${f} akçe).`;}
 if(k==='yardim'){S.koyYardim=S.koyYardim||{};if(S.koyYardim[Y.id]!=null&&S.gun-S.koyYardim[Y.id]<14)return null;S.koyYardim[Y.id]=S.gun;gunIsle();S.lordIliski[c]=clamp((S.lordIliski[c]||0)+3,0,100);itibarEkle(Math.max(4,Math.round(14/namBolen())));kazan(T.gorev.beceri,10);Object.keys(H.p).forEach(t=>{H.p[t]+=2;});return `Gün boyu kale halkıyla çalıştın. ${ekle(CITY_EK[c].lord,'in')} adamları seni andı; birkaç genç daha sancağa yazılmak istiyor.`;}
 return null;};
koylerSVG=function(){let s='';Object.values(YER).filter(Y=>Y.tur==='koy').forEach(Y=>{const x=Y.x,y=Y.y,sec=S.hedefYer===Y.id,kul=SEHIR_KULTUR(Y.c),rk=KUL_RENK[kul]||'#8a6a3a';
 const kule=(dx,w,hh)=>`<rect x="${F2(x+dx)}" y="${F2(y-hh)}" width="${w}" height="${hh}" fill="#b9a98a" stroke="#4a3a24" stroke-width=".12"/><path d="M${F2(x+dx-.08)} ${F2(y-hh)}h${F2(w+.16)}l-.1 -.3h-.25v.2h-.3v-.2h-.3v.2h-.3v-.2h-.25z" fill="#8f7f62"/>`;
 s+=`<g class="koy" data-y="${Y.id}"><ellipse cx="${F2(x+.1)}" cy="${F2(y+.15)}" rx="1.5" ry=".45" fill="#1a0e04" opacity=".3"/>${kule(-1.1,.7,1.4)}${kule(.4,.7,1.4)}<rect x="${F2(x-.55)}" y="${F2(y-1)}" width="1" height="1" fill="#cbbb9a" stroke="#4a3a24" stroke-width=".12"/><path d="M${F2(x-.2)} ${F2(y)}v-.5a.2 .2 0 0 1 .4 0v.5z" fill="#2a1a0c"/><path d="M${F2(x)} ${F2(y-1.4)}v-.9l.8 .25l-.8 .25" fill="${rk}"/>
 ${Y.elit&&Y.kale==='hisar'?`<circle cx="${F2(x)}" cy="${F2(y-.4)}" r="2.3" fill="none" stroke="#e8c25a" stroke-width=".2" stroke-dasharray=".5 .35"/>`:''}${sec?`<circle cx="${F2(x)}" cy="${F2(y-.4)}" r="2.9" fill="none" stroke="#f2c75c" stroke-width=".35"/>`:''}<text x="${F2(x)}" y="${F2(y+1.8)}" class="klbl">${Y.ad}</text></g>`;});return s;};
function korkuEkle(n){S.korku=clamp((S.korku||0)+n,0,100);if(typeof toast==='function')try{toast('Korku +'+n)}catch(e){}}
/* İaşe: ordu besleyip yönetmekle gelişir */
(function(){const _er=erzakAl;erzakAl=function(){const r=_er.apply(this,arguments);if(r&&S.beceri)kazan('iase',4);return r;};
 const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(S&&S.korku>0&&S.gun%5===0)S.korku=Math.max(0,S.korku-1);if(S&&S.beceri&&S.asker&&S.asker.sayi>=15&&S.gun%4===0&&(S.asker.moral||0)>=40)kazan('iase',2);}catch(e){}return r;};
 const _r=render;render=function(){if(S&&S.beceri&&S.beceri.iase==null)S.beceri.iase=0;if(S&&S.beceri){if(S.beceri.muhendis==null)S.beceri.muhendis=0;if(S.beceri.hekimlik==null)S.beceri.hekimlik=0;}const r=_r.apply(this,arguments);try{const tb=document.getElementById('topbar');if(tb&&tb.offsetHeight)document.documentElement.style.setProperty('--tbh',(tb.offsetHeight-1)+'px');}catch(e){}try{window.tileDonustur&&window.tileDonustur();}catch(e){}return r;};})();

SILAHLAR.sopa={ad:'Tahta kılıç',girdi:{kereste:1},zor:0,gun:1,b:6,s:[10,4,28,40,45]};
(function(){const _k=karakterHTML;karakterHTML=function(){const h=_k.apply(this,arguments),ko=Math.round(S.korku||0),hu=Math.round(S.husumet||0);
 const bl=`<h4>🩸 Ün ve korku</h4><div class="sk"><span>Korku</span><span class="bar"><i style="width:${ko}%;background:var(--red)"></i></span><b>${ko}</b></div><div class="sk"><span>Husumet</span><span class="bar"><i style="width:${hu}%;background:#a8601c"></i></span><b>${hu}</b></div><p class="note">Korku: askerlerin firarını azaltır, ama kaleler ve halk senden çekinir; idamla artar. Husumet: öldürdüğün adamların dostları intikam peşindedir; yüksekse yollarda pusuya düşersin. İntikamcıları yenersen azalır, zamanla da söner.</p>`;
 return h.replace('<h4>Beceriler (0-1000)</h4>',bl+'<h4>Beceriler (0-1000)</h4>');};
 const _g2=gunIsle;gunIsle=function(){const r=_g2.apply(this,arguments);try{if(S&&S.husumet>0&&S.gun%6===0)S.husumet=Math.max(0,S.husumet-1);}catch(e){}return r;};})();
/* paneller: uzun yazılı seçenekler küçük simgeli karolara döner */
(function(){
 const st=document.createElement&&document.head?document.createElement('style'):null;
 const css=`.chips.tilegrid{padding-left:0;padding-right:0;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.chips.tilegrid.k2{grid-template-columns:repeat(2,1fr)}
 .tilegrid .chip{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:3px;padding:10px 4px 8px;min-height:84px;font-size:13px;line-height:1.15;border-radius:14px;background:linear-gradient(180deg,rgba(212,168,75,.12),rgba(0,0,0,.15))}
 .tilegrid .chip .ti{font-size:28px;line-height:1.1;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}.tilegrid>*:not(.chip){grid-column:1/-1}.tilegrid .chip b{font-weight:600}.tilegrid .chip em.fy{font-style:normal;font-size:11px;color:var(--accent)}
 .tilegrid .chip small{display:none;font-size:11px;color:var(--muted);line-height:1.2}body.detay .tilegrid .chip small{display:block}
 .tilegrid .chip.exit{grid-column:1/-1;flex-direction:row;min-height:0;padding:10px;gap:8px}.tilegrid .chip.exit .ti{font-size:19px}
 .seg.segtile{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:6px}.seg.segtile button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:8px 2px;min-height:62px;font-size:13px;line-height:1.15;text-align:center}.seg.segtile .ti{font-size:22px;line-height:1.1}.seg.segtile b{font-weight:600}
 .detaybtn{grid-column:1/-1;background:none;border:0;color:var(--muted);font-size:13px;padding:2px;text-align:center}`;
 if(st){st.textContent=css;document.head.appendChild(st);}
 window.tileDonustur=function(){try{const app=document.getElementById('app');if(!app||!app.querySelectorAll)return;
  if(!S||S.ekran!=='oyun')return;const EM=/^\s*(\p{Extended_Pictographic}\uFE0F?(?:\u200D\p{Extended_Pictographic}\uFE0F?)*)\s*/u;
  app.querySelectorAll('.win .seg').forEach(g=>{if(g.classList.contains('segtile'))return;g.classList.add('segtile');[...g.children].forEach(c=>{if(!c.matches||!c.matches('button'))return;const n=c.firstChild;let em='•';if(n&&n.nodeType===3){const m=n.nodeValue.match(EM);if(m){em=m[1];n.nodeValue=n.nodeValue.slice(m[0].length);}}const b=document.createElement('b');while(c.firstChild)b.appendChild(c.firstChild);const ti=document.createElement('span');ti.className='ti';ti.textContent=em;c.appendChild(ti);c.appendChild(b);});});
  app.querySelectorAll('.win').forEach(w=>{
   const panel=!!w.querySelector('h3.sabit');
   w.querySelectorAll('.chips').forEach(G=>{if(G.classList.contains('tilegrid'))return;const L=[...G.children].filter(c=>c.classList&&c.classList.contains('chip'));if(L.length<2)return;
    const N=L.filter(c=>!c.classList.contains('exit'));if(!panel&&N.some(c=>!EM.test(c.textContent)))return;
    const hz=c=>{const sm=c.querySelector('small');let t=c.textContent;if(sm)t=t.replace(sm.textContent,'');return t.replace(EM,'').trim();};
    let mx=0;L.forEach(c=>{const p=hz(c).split(/ · |: /)[0];if(!c.classList.contains('exit'))mx=Math.max(mx,p.length);});
    if(mx>40)return;
    G.classList.add('tilegrid');if(mx>18)G.classList.add('k2');let det=false;
    L.forEach(c=>{const sm=c.querySelector('small');if(sm)det=true;const n=c.firstChild;let em=null;
     if(n&&n.nodeType===3){const m=n.nodeValue.match(EM);if(m){em=m[1];n.nodeValue=n.nodeValue.slice(m[0].length);}}
     let full=''; [...c.childNodes].forEach(x=>{if(x!==sm)full+=x.textContent;}); full=full.trim();
     const parts=full.split(/ · |: /),main=parts[0],ex=parts.slice(1).join(' · ');
     if(!em){const K=[[/sohbet|konuş|dinle|söyle/i,'🗣'],[/kal|dinlen|uyu/i,'🛏'],[/talim|eğit/i,'🥁'],[/yap|kur|inşa|onar/i,'🔨'],[/al\b|satın/i,'🛒'],[/sat\b|sat$/i,'💰'],[/yol|git|çık/i,'🧭'],[/hayır|bağış|sadaka/i,'🤲'],[/iş|görev/i,'📜'],[/yazıl|katıl/i,'🏆'],[/kuşat|saldır/i,'⚔'],[/ders|öğren|oku/i,'📖'],[/hediye|armağan/i,'🎁']];const k=K.find(x=>x[0].test(main));em=k?k[1]:'▫';}
     while(c.firstChild&&c.firstChild!==sm)c.removeChild(c.firstChild);
     const b=document.createElement('b');b.textContent=main;const ti=document.createElement('span');ti.className='ti';ti.textContent=em;c.insertBefore(b,sm||null);c.insertBefore(ti,b);
     if(ex){const xp=ex.split(' · '),sn=xp[xp.length-1];if(xp.length>1&&/akçe|gün/.test(sn)&&sn.length<=22){const e=document.createElement('em');e.className='fy';e.textContent=sn;c.insertBefore(e,sm||null);const rest=xp.slice(0,-1).join(' · ');if(sm)sm.textContent=rest+' · '+sm.textContent;else{const s2=document.createElement('small');s2.textContent=rest;c.appendChild(s2);det=true;}}else if(ex.length<=22){const e=document.createElement('em');e.className='fy';e.textContent=ex;c.insertBefore(e,sm||null);}else if(sm){sm.textContent=ex+' · '+sm.textContent;}else{const s2=document.createElement('small');s2.textContent=ex;c.appendChild(s2);det=true;}}});
    if(det){const d=document.createElement('button');d.className='detaybtn';d.textContent='ⓘ ayrıntıları göster / gizle';G.appendChild(d);}
   });});}catch(e){}};
 if(document.body)document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('.detaybtn');if(b){document.body.classList.toggle('detay');e.stopPropagation();}},true);
})();
/* ===== ADIM 58: KRALLIĞIM (divan, savaş, diplomasi, vasallık, hanedan) ===== */
const KRL_FAK={ord:{ad:'Ordu ağaları',i:'⚔'},tuc:{ad:'Esnaf ve tüccar',i:'⚖'},ulm:{ad:'Ulema',i:'🕌'}};
const KRL_FERMAN={
 serbest:{ad:'Serbest pazar',i:'🛒',not:'Gelir +%12. Tüccar sevinir, ulema söylenir.',f:{tuc:2,ulm:-1},mal:0},
 sefer:{ad:'Seferberlik',i:'🥁',not:'Savunma +%15, garnizon gideri −%30. Ordu sevinir; huzur haftada −1.',f:{ord:2,tuc:-1},mal:0},
 vakif:{ad:'Vakıf ve medrese',i:'🕌',not:'Haftada 40 akçe. Huzur +1. Ulema sevinir.',f:{ulm:3},mal:40},
 adalet:{ad:'Adalet fermanı',i:'📜',not:'Huzur haftada +2, gelir −%8. Ordu ağaları homurdanır.',f:{ord:-1,ulm:1},mal:0},
 agir:{ad:'Ağır haraç',i:'💰',not:'Gelir +%15, huzur haftada −2. Herkes biraz küser.',f:{ord:-1,tuc:-1,ulm:-1},mal:0}};
function krl(){if(!S.krl)S.krl={fak:{ord:50,tuc:50,ulm:50},ferman:{},tac:false,varis:null,edu:0,talep:null,gunTalep:S.gun};return S.krl;}
function diplo(k){S.diplo=S.diplo||{};return S.diplo[k]=S.diplo[k]||{d:'baris',il:0,skor:0,bas:0,haraci:0,haraciBit:0,vasal:false,akraba:false,ittifak:false,ateskeBit:0,hediye:-99};}
const krlSehirSay=k=>Object.keys(CITIES).filter(c=>sahipOf(c)===k).length;
const krlKrallar=()=>Object.keys(KUL_AD).filter(k=>k!=='oyuncu'&&(krlSehirSay(k)>0||(S.diplo&&S.diplo[k]&&S.diplo[k].vasal)));
function krlMesafe(k){let m=99;mulkler().forEach(c=>Object.keys(CITIES).forEach(x=>{if(sahipOf(x)===k)m=Math.min(m,hamGun(c,x));}));return m;}
function mesruiyet(){const K=krl(),L=mulkler();if(!L.length)return 0;const hz=L.reduce((a,c)=>a+S.mulk[c].huzur,0)/L.length,fo=(K.fak.ord+K.fak.tuc+K.fak.ulm)/3;
 const sv=Object.keys(S.diplo||{}).filter(k=>S.diplo[k].d==='savas'&&S.gun-S.diplo[k].bas>40).length*6;
 return Math.round(clamp(15+Math.min(L.length,10)*3+(K.tac?15:0)+(K.varis?8:0)+hz*0.2+(fo-50)*0.3-sv,0,100));}
const krlFe=f=>!!krl().ferman[f];
function krlGelirCarp(){const K=krl();return 1+(krlFe('serbest')?.12:0)-(krlFe('adalet')?.08:0)+(krlFe('agir')?.15:0)+(K.fak.tuc>75?.08:K.fak.tuc<25?-.15:0)+(mesruiyet()>70?.05:0);}
function krlSavCarp(){const K=krl(),D=S.diplo||{};let ek=0;Object.keys(D).forEach(k=>{if(D[k].ittifak)ek+=.12;if(D[k].vasal)ek+=.06;});
 return 1+(krlFe('sefer')?.15:0)+(K.fak.ord>75?.1:K.fak.ord<25?-.2:0)+Math.min(.3,ek);}
(function(){const g=mulkGelir,s=mulkSavunma;mulkGelir=function(c){return Math.round(g(c)*krlGelirCarp());};mulkSavunma=function(c){return Math.round(s(c)*krlSavCarp());};})();
function krlHaber(m,t){akisEkle(m,t||'oyuncu');gunlukYaz(m);}
function krlHaftalik(L){const K=krl();let net=0;
 Object.keys(K.ferman).filter(f=>K.ferman[f]).forEach(f=>{const F=KRL_FERMAN[f];net-=F.mal;Object.keys(F.f).forEach(x=>K.fak[x]=clamp(K.fak[x]+F.f[x],0,100));
  L.forEach(c=>{const M=S.mulk[c],d={vakif:1,adalet:2,sefer:-1,agir:-2}[f]||0;if(d)M.huzur=clamp(M.huzur+d,0,100);if(f==='sefer')net+=Math.round(M.garnizon*0.7*0.3);});});
 ['ord','tuc','ulm'].forEach(x=>{K.fak[x]=clamp(K.fak[x]+(K.fak[x]>50?-.5:.5),0,100);});
 if(K.fak.ulm<25)L.forEach(c=>S.mulk[c].huzur=clamp(S.mulk[c].huzur-2,0,100));
 if(K.fak.ord<25&&Math.random()<.3){const c=rnd(L);S.mulk[c].garnizon=Math.max(10,Math.round(S.mulk[c].garnizon*.9));krlHaber(`⚔ Ordu ağalarının küskünlüğü yüzünden ${CITIES[c].ad} garnizonundan askerler firar etti.`);}
 if(mesruiyet()<25)L.forEach(c=>S.mulk[c].huzur=clamp(S.mulk[c].huzur-1,0,100));
 const D=S.diplo||{};
 Object.keys(D).forEach(k=>{const X=D[k];if(X.haraci){net+=X.haraci;}});
 L.forEach(c=>{const M=S.mulk[c];if(M.huzur>=50&&M.garnizon<120)M.garnizon++;});
 if(net)S.para=Math.max(0,S.para+net);
 // diplomasi
 krlKrallar().forEach(k=>{const X=diplo(k),yak=krlMesafe(k)<=8;
  if(X.akraba||X.ittifak)X.il=clamp(X.il+1,-100,100);else if(yak&&!X.vasal&&X.d!=='ateskes')X.il=clamp(X.il-1,-100,100);
  if(X.akraba)X.il=Math.max(X.il,20);
  if(X.d==='baris'&&!X.vasal&&!X.ittifak&&!X.akraba&&yak&&X.il<=-30&&Math.random()<.12){X.d='savas';X.bas=S.gun;X.skor=0;krlHaber(`⚔ ${KUL_AD[k]} sana savaş ilan etti! Sınır şehirlerini koru.`);toast('⚔ '+KUL_AD[k]+' savaş ilan etti');}
  if(X.vasal&&mesruiyet()<35&&Math.random()<.12){X.vasal=false;X.haraci=0;X.d='savas';X.bas=S.gun;X.skor=0;krlHaber(`🔥 Vasalın ${KUL_AD[k]} bağımsızlığını ilan etti ve sana savaş açtı!`);}
  if(X.d==='savas'){const hd=L.filter(c=>{let m=99;Object.keys(CITIES).forEach(x=>{if(sahipOf(x)===k)m=Math.min(m,hamGun(c,x));});return m<=10;});
   if(hd.length&&S.gun>=(X.dinlen||0)&&Math.random()<.28){const c=rnd(hd);if(S.mulk[c]&&!S.mulk[c].kusat)krlKusatBasla(k,c);}}});
 // fraksiyon talebi
 if(K.talep&&S.gun-K.talep.gun>15){K.fak[K.talep.f]=clamp(K.fak[K.talep.f]-8,0,100);krlHaber(`${KRL_FAK[K.talep.f].i} ${KRL_FAK[K.talep.f].ad} talebinin yanıtsız kalmasına bozuldu.`);K.talep=null;}
 if(!K.talep&&S.gun-K.gunTalep>=35&&Math.random()<.5){K.gunTalep=S.gun;K.talep={f:rnd(Object.keys(KRL_FAK)),para:Math.min(300,60+L.length*30),gun:S.gun};toast('🏛 Divanda bir talep var');}
}
function krlGun(){if(!S||!mulkler().length)return;krl();Object.keys(S.diplo||{}).forEach(k=>{const D=S.diplo[k];if(D.d==='ateskes'&&S.gun>=D.ateskeBit)D.d='baris';if(D.haraci>0&&D.haraciBit&&S.gun>D.haraciBit&&!D.vasal){D.haraci=0;D.haraciBit=0;}if(D.haraci<0&&D.haraciBit&&S.gun>D.haraciBit){D.haraci=0;D.haraciBit=0;}});
 if(S.gun%7===0)krlHaftalik(mulkler());}
(function(){const m=mulkGun;mulkGun=function(){m.apply(this,arguments);krlGun();};})();
(function(){const f=fethet;fethet=function(c){const k=sahipOf(c),r=f.apply(this,arguments);if(k&&k!=='oyuncu'){const D=diplo(k);if(D.d!=='savas'){D.d='savas';D.bas=S.gun;}D.skor=Math.min(100,D.skor+25);D.il=Math.max(-100,D.il-20);D.ittifak=false;D.vasal=false;D.haraci=0;}return r;};
 const sb=sehirKusatBas;sehirKusatBas=function(){const k=sahipOf(S.sehir),r=sb.apply(this,arguments);if(r&&k&&k!=='oyuncu'){const D=diplo(k);if(D.d==='ateskes'||D.ittifak||D.vasal){const K=krl();Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]-10,0,100));}if(D.d!=='savas'){D.d='savas';D.bas=S.gun;D.skor=0;}D.il=Math.max(-100,D.il-40);D.ittifak=false;D.vasal=false;D.haraci=0;}return r;};
 const v=varisSec;varisSec=function(i){const K=krl(),V=varisler(),c=V[i],mir=!!(c&&K.varis&&c.ad===K.varis),edu=K.edu,be={},it=S.itibar;Object.keys(S.beceri).forEach(x=>be[x]=S.beceri[x]);
  const r=v.apply(this,arguments);if(!r)return r;
  if(mir){Object.keys(be).forEach(x=>S.beceri[x]=Math.round(be[x]*(0.7+0.05*edu)));S.itibar=Math.round(it*0.85);Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]+10,0,100));K.varis=null;K.edu=0;return r+' Veliaht olarak yetiştirildiğin için divan seni sevinçle kabul etti.';}
  if(mulkler().length){Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]-10,0,100));K.varis=null;K.edu=0;return r+' Veliaht belirlenmediği için divan çekişti; loncalar küstü.';}
  return r;};})();
/* arayüz */
function krlAd(k){return `<b style="color:${KUL_RENK[k]||'#ddd'}">${KUL_AD[k]}</b>`;}
function krlNet(){const L=mulkler();let n=0;L.forEach(c=>n+=mulkGelir(c)-Math.round(S.mulk[c].garnizon*0.7));Object.keys(krl().ferman).filter(f=>krl().ferman[f]).forEach(f=>n-=KRL_FERMAN[f].mal);Object.values(S.diplo||{}).forEach(X=>{if(X.haraci)n+=X.haraci;});return n;}
function krlOzet(){const K=krl(),L=mulkler(),mes=mesruiyet();
 return `<div class="sec"><h4>👑 ${S.devlet?esc(S.devlet.ad):'Topraklarım'} · ${unvanOyuncu()}${K.tac?' · taç giydi':''}</h4>
 ${statSatir('Meşruiyet',mes,100,mes<30?'#b3261e':'#6fd18a')}${Object.keys(KRL_FAK).map(x=>statSatir(KRL_FAK[x].i+' '+KRL_FAK[x].ad,Math.round(K.fak[x]),100,K.fak[x]<25?'#b3261e':'#d4a84b')).join('')}
 <p class="note">${L.length} şehir · haftalık net ≈ <b>${isaret(krlNet())}</b> akçe. Meşruiyet 70'in üstünde gelir artar; 25'in altında şehirlerde huzur düşer, vasallar ayaklanır.</p></div>
 <div class="sec"><h4>🏰 Şehirlerim</h4>${L.map(c=>{const M=S.mulk[c];return `<p class="note"><b>${CITIES[c].ad}</b> · huzur ${M.huzur} · garnizon ${M.garnizon} · savunma ${mulkSavunma(c)} · vergi ${mulkGelir(c)}/hf</p>`;}).join('')}
 <p class="note">Vergiyi, garnizonu ve valiyi şehrin sarayından ayarlarsın.</p></div>
 <div class="sec">${devletHTML()}${S.devlet&&!K.tac&&L.length>=3?`<div class="chips"><button class="chip" data-a="krl" data-t="tac" ${S.para>=1200?'':'disabled'}>👑 Taç giy<small>1200 akçe. Meşruiyet +15, her lonca +10, nam kazanırsın.</small></button></div>`:''}</div>`;}
function krlDivan(){const K=krl(),act=Object.keys(K.ferman).filter(f=>K.ferman[f]).length;let tl='';
 if(K.talep){const T=K.talep,F=KRL_FAK[T.f],tx={ord:'Ordu ağaları maaş ve ganimet payı istiyor.',tuc:'Esnaf, çarşıya yeni bir bedesten için avans bekliyor.',ulm:'Ulema, şehrin camisinin onarımı için bağış istiyor.'}[T.f];
  tl=`<div class="sec"><h4>🏛 Divanda talep</h4><p class="note">${F.i} <b>${F.ad}:</b> ${tx} (${Math.max(0,15-(S.gun-T.gun))} gün içinde yanıt ver)</p><div class="chips"><button class="chip" data-a="krl" data-t="talepOk" ${S.para>=T.para?'':'disabled'}>✔ Karşıla (${T.para} akçe)<small>Sadakat +15.</small></button><button class="chip" data-a="krl" data-t="talepRed">✖ Reddet<small>Sadakat −10.</small></button></div></div>`;}
 return tl+`<div class="sec"><h4>📜 Fermanlar (${act}/3)</h4><p class="note">Aynı anda en çok üç ferman yürürlükte olabilir; etkileri her hafta işler.</p><div class="chips">${Object.keys(KRL_FERMAN).map(f=>{const F=KRL_FERMAN[f],on=K.ferman[f];return `<button class="chip${on?' on':''}" data-a="krl" data-t="ferman" data-k="${f}" ${!on&&act>=3?'disabled':''}>${F.i} ${F.ad} · ${on?'açık':'kapalı'}<small>${F.not}</small></button>`;}).join('')}</div></div>`;}
function krlDis(){const K=krl(),cocuk=(S.cocuklar||[]).filter(c=>Math.floor((S.gun-c.dogum)/365)>=16&&c.ad!==K.varis);
 if(!mulkler().length)return `<div class="sec"><h4>🌍 Diplomasi</h4><p class="note">Diplomasi için önce en az bir şehir fethetmelisin.</p></div>`;
 const ks=krlKrallar().sort((a,b)=>krlMesafe(a)-krlMesafe(b));
 return ks.map(k=>{const X=diplo(k),n=krlSehirSay(k),yak=krlMesafe(k),gun=S.gun-X.bas;
  const durum=X.vasal?'🏳 Vasalın':X.ittifak?'🤝 Müttefik':X.d==='savas'?`⚔ Savaşta (skor ${X.skor>0?'+':''}${X.skor}, ${gun}. gün)`:X.d==='ateskes'?`🕊 Ateşkes (${Math.max(0,X.ateskeBit-S.gun)} gün)`:'☮ Barış';
  const ch=[];
  if(X.d==='savas'){const hz=gun>=7;
   ch.push(`<button class="chip" data-a="krl" data-t="bar1" data-k="${k}" ${hz&&X.skor>=-20?'':'disabled'}>🕊 Ateşkes iste<small>${hz?'Skor −20 ve üstü olmalı. 60 gün.':'Savaşın ilk haftasında barış istenmez.'}</small></button>`);
   ch.push(`<button class="chip" data-a="krl" data-t="bar2" data-k="${k}" ${hz&&X.skor>=25?'':'disabled'}>💰 Haraç şart koş<small>Skor +25 gerekir. Haftada ${60+n*12} akçe, 100 gün.</small></button>`);
   ch.push(`<button class="chip" data-a="krl" data-t="bar3" data-k="${k}" ${hz&&X.skor>=45?'':'disabled'}>🏳 Vasal yap<small>Skor +45 gerekir. Haftada ${100+n*15} akçe haraç öder; savunmana katkı verir. Meşruiyet 35'in altına inerse ayaklanır.</small></button>`);
   ch.push(`<button class="chip" data-a="krl" data-t="bar4" data-k="${k}" ${hz&&X.skor<=-25&&S.para>=250?'':'disabled'}>🙇 Haraç öde (250 akçe)<small>Skor −25 ve altında. 90 gün ateşkes.</small></button>`);}
  else{
   ch.push(`<button class="chip" data-a="krl" data-t="hediye" data-k="${k}" ${S.para>=100&&S.gun-X.hediye>=10?'':'disabled'}>🎁 Elçi gönder (100 akçe)<small>İlişki +${12+Math.floor((S.beceri.siyaset||0)/80)}. 10 günde bir.</small></button>`);
   if(X.ittifak)ch.push(`<button class="chip" data-a="krl" data-t="ittifakBoz" data-k="${k}">✂ İttifakı boz<small>İlişki −20.</small></button>`);
   else if(!X.vasal)ch.push(`<button class="chip" data-a="krl" data-t="ittifak" data-k="${k}" ${X.il>=40&&X.d==='baris'?'':'disabled'}>🤝 İttifak öner<small>${X.il>=40?'Müttefikler saldırmaz ve savunmana yardım eder.':'İlişki en az 40 olmalı.'}</small></button>`);
   if(X.vasal)ch.push(`<button class="chip" data-a="krl" data-t="vasalBirak" data-k="${k}">🕊 Vasallıktan çöz<small>Haraç biter.</small></button>`);
   if(!X.vasal&&!X.ittifak)ch.push(`<button class="chip savasac" data-a="krl" data-t="savas" data-k="${k}" ${orduSay()>=30&&!S.aktif&&n>0?'':'disabled'}>⚔ Savaş ilan et<small>${X.d==='ateskes'?'Ateşkesi bozarsan loncalar sana güvenmez (−8).':'Sınırdaki şehirlerin saldırıya uğrar; sen de şehirlerini kuşatabilirsin.'}</small></button>`);
   if(!X.vasal&&cocuk.length)cocuk.slice(0,2).forEach(c=>ch.push(`<button class="chip" data-a="krl" data-t="evlen" data-k="${k}" data-i="${esc(c.ad)}" ${S.para>=600&&Math.floor((S.gun-c.dogum)/365)>=14?'':'disabled'}>💍 ${esc(c.ad)}'${c.cins==='k'?'yı gelin':'ı damat'} ver (600 akçe)<small>İlişki +35, akrabalık ve ittifak. Evlat hanenden ayrılır; en az 14 yaşında olmalı.</small></button>`));}
  return `<div class="sec"><h4>${krlAd(k)} · ${durum}</h4><div class="sk"><span>İlişki</span><span class="bar"><i style="width:${Math.round((X.il+100)/2)}%;background:${X.il<-20?'#b3261e':X.il>30?'#6fd18a':'#d4a84b'}"></i></span><b>${X.il>0?'+':''}${Math.round(X.il)}</b></div><p class="note">${n} şehir · sana ${yak>=99?'—':yak+' gün'} uzaklıkta${X.akraba?' · akraba hanedan':''}${X.haraci>0?` · sana haftada ${X.haraci} akçe haraç öder`:X.haraci<0?` · haftada ${-X.haraci} akçe haraç ödüyorsun`:''}</p><div class="chips">${ch.join('')}</div></div>`;}).join('');}
function krlHanedan(){const K=krl(),es=S.es?S.kisiler.find(x=>x.id===S.es):null,C=S.cocuklar||[];
 return `<div class="sec"><h4>👨‍👩‍👧 Hanedan</h4><p class="note">${es?`Eşin <b>${esc(es.ad)}</b>. `:'Evli değilsin. '}Ölümünde mirası devralacak çocuğunu şimdiden seç; seçilmiş ve eğitilmiş varis, beceri ve namını daha az kaybeder, divan da sevinir. Seçilmeyen biri tahta çıkarsa loncalar küser.</p>
 <p class="note">Veliaht: <b>${K.varis?esc(K.varis):'belirlenmedi'}</b>${K.varis?` · eğitim ${K.edu}/5`:''}</p>
 <div class="chips">${C.map(c=>{const y=Math.floor((S.gun-c.dogum)/365),on=K.varis===c.ad;return `<button class="chip${on?' on':''}" data-a="krl" data-t="veliaht" data-i="${esc(c.ad)}">${c.cins==='k'?'👧':'👦'} ${esc(c.ad)} · ${y} yaş${on?' ✔':''}<small>${on?'Veliaht.':y>=16?'Veliaht ilan et.':'Henüz küçük; yine de veliaht ilan edebilirsin.'}</small></button>`;}).join('')||'<p class="note">Henüz çocuğun yok. Han ve saray sohbetlerinde evlenebilirsin.</p>'}
 ${K.varis?`<button class="chip" data-a="krl" data-t="edu" ${K.edu<5&&S.para>=150?'':'disabled'}>🎓 Veliahda hoca tut (150 akçe)<small>Tahta çıktığında beceri kaybı azalır (${K.edu}/5).</small></button>`:''}</div></div>`;}
function krallikHTML(){const sek=UI.krlSek||'ozet',T=[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['hanedan','👪','Hanedan']];krl();
 const ic=sek==='divan'?krlDivan():sek==='dis'?krlDis():sek==='hanedan'?krlHanedan():krlOzet();
 return `<div class="win"><h3>❖ Krallığım</h3><div class="seg">${T.map(([k,i,a])=>`<button class="${sek===k?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>${ic}</div>`;}
function krlTik(a,b){
 if(a==='krlSek'){UI.krlSek=b.dataset.k;UI.krlSehir=null;UI.krlKral=null;render();window.scrollTo(0,0);return true;}
 if(a!=='krl')return false;const t=b.dataset.t,k=b.dataset.k,K=krl(),X=k?diplo(k):null;let m=null;
 if(t==='ferman'){K.ferman[k]=!K.ferman[k];}
 else if(t==='talepOk'&&K.talep&&S.para>=K.talep.para){S.para-=K.talep.para;K.fak[K.talep.f]=clamp(K.fak[K.talep.f]+15,0,100);m=`${KRL_FAK[K.talep.f].ad} talebi karşılandı.`;K.talep=null;}
 else if(t==='talepRed'&&K.talep){K.fak[K.talep.f]=clamp(K.fak[K.talep.f]-10,0,100);m=`${KRL_FAK[K.talep.f].ad} talebini reddettin.`;K.talep=null;}
 else if(t==='tac'&&S.para>=1200&&S.devlet&&!K.tac){S.para-=1200;K.tac=true;Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]+10,0,100));itibarEkle(200);m='👑 Taç giydin! Başkentte davullar çalındı; meşruiyetin arttı.';krlHaber(m);}
 else if(t==='hediye'&&S.para>=100&&S.gun-X.hediye>=10){S.para-=100;X.hediye=S.gun;X.il=clamp(X.il+12+Math.floor((S.beceri.siyaset||0)/80),-100,100);m=`${KUL_AD[k]} sarayına elçi ve hediye gönderdin.`;}
 else if(t==='ittifak'&&X.il>=40&&X.d==='baris'){X.ittifak=true;X.il=clamp(X.il+10,-100,100);m=`🤝 ${KUL_AD[k]} ile ittifak kurdun.`;krlHaber(m);}
 else if(t==='ittifakBoz'){X.ittifak=false;X.il=clamp(X.il-20,-100,100);m=`${KUL_AD[k]} ile ittifak bozuldu.`;}
 else if(t==='vasalBirak'){X.vasal=false;X.haraci=0;m=`${KUL_AD[k]} vasallıktan çözüldü.`;}
 else if(t==='savas'&&orduSay()>=30&&!X.vasal&&!X.ittifak){if(X.d==='ateskes')Object.keys(K.fak).forEach(x=>K.fak[x]=clamp(K.fak[x]-8,0,100));X.d='savas';X.bas=S.gun;X.skor=0;X.il=clamp(X.il-30,-100,100);X.haraci=0;m=`⚔ ${KUL_AD[k]}a savaş ilan ettin.`;krlHaber(m);}
 else if(t==='bar1'&&X.d==='savas'&&X.skor>=-20){X.d='ateskes';X.ateskeBit=S.gun+60;m=`🕊 ${KUL_AD[k]} ile 60 günlük ateşkes imzalandı.`;krlHaber(m);}
 else if(t==='bar2'&&X.d==='savas'&&X.skor>=25){X.d='ateskes';X.ateskeBit=S.gun+100;X.haraci=60+krlSehirSay(k)*12;X.haraciBit=S.gun+100;m=`💰 ${KUL_AD[k]} haftada ${X.haraci} akçe haraç ödemeyi kabul etti.`;krlHaber(m);}
 else if(t==='bar3'&&X.d==='savas'&&X.skor>=45){X.d='baris';X.vasal=true;X.haraci=100+krlSehirSay(k)*15;X.haraciBit=0;X.il=30;m=`🏳 ${KUL_AD[k]} sana bağlılık yemini etti; vasalın oldu.`;krlHaber(m);itibarEkle(120);}
 else if(t==='bar4'&&X.d==='savas'&&S.para>=250){S.para-=250;X.d='ateskes';X.ateskeBit=S.gun+90;m=`🙇 ${KUL_AD[k]}a 250 akçe ödeyip ateşkes aldın.`;krlHaber(m);}
 else if(t==='evlen'&&S.para>=600){const ad=b.dataset.i,i=(S.cocuklar||[]).findIndex(c=>c.ad===ad);if(i>=0&&Math.floor((S.gun-S.cocuklar[i].dogum)/365)>=14){S.para-=600;if(K.varis===ad){K.varis=null;K.edu=0;}S.cocuklar.splice(i,1);S.yoldas=S.yoldas.filter(y=>y.ad!==ad);X.akraba=true;X.ittifak=true;X.il=clamp(X.il+35,-100,100);if(X.d==='savas')X.d='baris';m=`💍 ${ad}, ${KUL_AD[k]} hanedanıyla evlendi. İki saray akraba oldu.`;krlHaber(m);}}
 else if(t==='veliaht'){const ad=b.dataset.i;if(K.varis!==ad){K.varis=ad;K.edu=0;}m=`${ad} veliaht ilan edildi.`;}
 else if(t==='edu'&&K.varis&&K.edu<5&&S.para>=150){S.para-=150;K.edu++;m=`Veliahta hoca tutuldu (${K.edu}/5).`;}
 kaydet();if(m)toast(m);render();return true;}

/* ===== ADIM 59b: şehir yapıları, olaylar, kutucuk arayüz ===== */
const KRL_YAPI={
 sur:{ad:'Sur',i:'🧱',c:[600,1200,2400],g:[10,16,24],not:'Savunma her seviyede +%18.'},
 pazar:{ad:'Pazar yeri',i:'🏪',c:[500,1000,2000],g:[8,12,18],not:'Şehir vergisi her seviyede +%10.'},
 kisla:{ad:'Kışla',i:'🏯',c:[450,900,1700],g:[8,14,20],not:'Garnizon sınırı +40, haftalık yeni asker +1.'},
 imaret:{ad:'İmaret',i:'🍲',c:[400,800,1500],g:[6,10,16],not:'Huzur her hafta +1.'}};
const krlYp=(c,k)=>((S.mulk[c]||{}).yapi||{})[k]||0;
(function(){const g=mulkGelir,s=mulkSavunma;
 mulkGelir=function(c){return Math.round(g(c)*(1+.1*krlYp(c,'pazar')));};
 mulkSavunma=function(c){const M=S.mulk[c];return Math.round(s(c)*(1+.18*krlYp(c,'sur'))*(M&&M.zayif&&S.gun<M.zayif?.9:1));};})();
const KRL_OLAY=[
 {k:'yangin',w:3,f:(c,M)=>{const d=krlYp(c,'imaret')?4:8;M.huzur=clamp(M.huzur-d,0,100);return `🔥 ${ekTR(CITIES[c].ad,'de')} çarşıda yangın çıktı; huzur −${d}.`;}},
 {k:'bereket',w:3,f:(c,M)=>{S.para+=80;return `🌾 ${ekTR(CITIES[c].ad,'de')} bereketli bir hasat oldu; hazineye 80 akçe girdi.`;}},
 {k:'kervan',w:2,f:(c,M)=>{const p=60+krlYp(c,'pazar')*40;S.para+=p;return `🐪 ${ekTR(CITIES[c].ad,'ye')} zengin bir kervan uğradı; gümrükten ${p} akçe aldın.`;}},
 {k:'veba',w:1,f:(c,M)=>{M.garnizon=Math.max(10,Math.round(M.garnizon*.9));M.huzur=clamp(M.huzur-3,0,100);return `☠ ${ekTR(CITIES[c].ad,'de')} hastalık yayıldı; garnizondan erler öldü, huzur −3.`;}},
 {k:'sur',w:3,f:(c,M)=>{if(krlYp(c,'sur')>=2)return null;M.zayif=S.gun+30;M.olay={t:'sur',gun:S.gun};return `🧱 ${CITIES[c].ad} surunda bir burç çatladı! Onarmazsan 30 gün savunma −%10.`;}}];
function krlOlay(L){L.forEach(c=>{const M=S.mulk[c];if(Math.random()>.07)return;const H=[];KRL_OLAY.forEach(o=>{for(let i=0;i<o.w;i++)H.push(o);});const o=rnd(H),m=o.f(c,M);if(m){krlHaber(m);toast(m.slice(0,60));}});}
(function(){const g=krlGun;krlGun=function(){g.apply(this,arguments);if(!S||!mulkler().length)return;mulkler().forEach(c=>{const M=S.mulk[c];if(M.insaat&&S.gun>=M.insaat.bit){M.yapi=M.yapi||{};const k=M.insaat.k;M.yapi[k]=(M.yapi[k]||0)+1;M.insaat=null;const m=`🏗 ${CITIES[c].ad}: ${KRL_YAPI[k].ad} ${M.yapi[k]}. seviyeye çıktı.`;krlHaber(m);toast(m);}
  if(S.gun%7===0){const kl=krlYp(c,'kisla'),im=krlYp(c,'imaret');if(im)M.huzur=clamp(M.huzur+im,0,100);if(kl&&M.huzur>=40&&M.garnizon<120+40*kl)M.garnizon+=1;}});
 if(S.gun%7===0)krlOlay(mulkler());};})();
function krlSehirHTML(c){const M=S.mulk[c];if(!M)return '';const ins=M.insaat;
 const ch=Object.keys(KRL_YAPI).map(k=>{const Y=KRL_YAPI[k],lv=krlYp(c,k),mx=Y.c.length;const ok=lv<mx&&!ins&&S.para>=Y.c[lv];
  return `<button class="chip" data-a="krl" data-t="yapi" data-k="${k}" data-i="${c}" ${ok?'':'disabled'}>${Y.i} ${Y.ad} · ${lv}/${mx}<small>${lv>=mx?'En üst seviye.':ins?'İnşaat sürüyor.':Y.c[lv]+' akçe, '+Y.g[lv]+' gün. '+Y.not}</small></button>`;});
 let ol='';if(M.olay&&M.olay.t==='sur')ol=`<button class="chip" data-a="krl" data-t="onar" data-i="${c}" ${S.para>=120?'':'disabled'}>🔨 Surdaki çatlağı onar<small>120 akçe. Savunma cezası kalkar.</small></button>`;
 return `<div class="sec"><h4>🏰 ${CITIES[c].ad}</h4><div class="chips"><button class="chip" data-a="krl" data-t="geri">⬅ Şehirlere dön<small>Krallık özeti.</small></button><button class="chip" data-a="krl" data-t="bilgi" data-k="${c}">🛡 Savunma · ${mulkSavunma(c)}<small>Huzur ${M.huzur}, garnizon ${M.garnizon}, vergi ${mulkGelir(c)}/hf</small></button>${ol}</div>
 <h4>🏗 Yapılar</h4>${ins?`<p class="note">🏗 İnşaat: ${KRL_YAPI[ins.k].ad} · ${Math.max(0,ins.bit-S.gun)} gün kaldı.</p>`:''}<div class="chips">${ch.join('')}</div></div>`;}
krlOzet=function(){const K=krl(),L=mulkler(),mes=mesruiyet(),sev=v=>v<25?'kötü':v<50?'zayıf':v<75?'iyi':'çok iyi';
 const T=[['⚖ Meşruiyet',mes,'Meşruiyet 70 üstünde gelir artar, 25 altında huzur düşer ve vasallar ayaklanır.']].concat(Object.keys(KRL_FAK).map(x=>[KRL_FAK[x].i+' '+KRL_FAK[x].ad,Math.round(K.fak[x]),'Sadakat 25 altına inerse ceza, 75 üstünde bonus var.']));
 return `<div class="sec"><h4>👑 ${S.devlet?esc(S.devlet.ad):'Topraklarım'} · ${unvanOyuncu()}${K.tac?' · taçlı':''}</h4><div class="chips">${T.map(t=>`<button class="chip" data-a="krl" data-t="bilgi" data-k="${esc(t[2])}">${t[0]} · ${sev(t[1])} ${t[1]}</button>`).join('')}<button class="chip" data-a="krl" data-t="bilgi" data-k="Şehir vergisi, haraç ve fermanlar dahil haftalık net gelir.">💰 Haftalık net · ${isaret(krlNet())} akçe</button></div></div>
 <div class="sec"><h4>🏰 Şehirlerim</h4><div class="chips">${L.map(c=>`<button class="chip" data-a="krl" data-t="sehir" data-k="${c}">🏰 ${CITIES[c].ad}${S.mulk[c].insaat?' 🏗':''} · savunma ${mulkSavunma(c)}<small>huzur ${S.mulk[c].huzur} · garnizon ${S.mulk[c].garnizon}</small></button>`).join('')}</div></div>
 <div class="sec">${devletHTML()}${S.devlet&&!K.tac&&L.length>=3?`<div class="chips"><button class="chip" data-a="krl" data-t="tac" ${S.para>=1200?'':'disabled'}>👑 Taç giy<small>1200 akçe. Meşruiyet +15.</small></button></div>`:''}</div>`;};
(function(){const d=krlDis,ozet=krlOzet;
 krlDis=function(){const K=krl();if(!S.devlet)return d();
  if(!UI.krlKral){const ks=krlKrallar().sort((a,b)=>krlMesafe(a)-krlMesafe(b));return `<div class="sec"><h4>🌍 Krallıklar</h4><div class="chips">${ks.map(k=>{const X=diplo(k),du=X.vasal?'vasalın':X.ittifak?'müttefik':X.d==='savas'?'savaşta':X.d==='ateskes'?'ateşkes':'barış';return `<button class="chip" data-a="krl" data-t="kral" data-k="${k}">${X.d==='savas'?'⚔':X.vasal?'🏳':X.ittifak?'🤝':'🏴'} ${KUL_AD[k]} · ${du}<small>ilişki ${X.il>0?'+':''}${Math.round(X.il)} · ${krlSehirSay(k)} şehir</small></button>`;}).join('')}</div></div>`;}
  const k=UI.krlKral;return `<div class="chips"><button class="chip" data-a="krl" data-t="geri">⬅ Krallıklara dön<small>Liste.</small></button></div>`+d().split('<div class="sec"><h4>').filter(p=>p.includes(`>${KUL_AD[k]}</b>`)).map(p=>'<div class="sec"><h4>'+p).join('');};})();
(function(){const t=krlTik;krlTik=function(a,b){
 if(a==='krl'){const x=b.dataset.t,k=b.dataset.k,i=b.dataset.i;
  if(x==='bilgi'){toast(k.length<4||CITIES[k]?'Savunma: garnizon, huzur, sur ve vali toplamı.':k);return true;}
  if(x==='sehir'){UI.krlSehir=k;render();window.scrollTo(0,0);return true;}
  if(x==='kral'){UI.krlKral=k;render();window.scrollTo(0,0);return true;}
  if(x==='geri'){UI.krlSehir=null;UI.krlKral=null;render();window.scrollTo(0,0);return true;}
  if(x==='yapi'){const M=S.mulk[i],Y=KRL_YAPI[k];if(M&&!M.insaat){const lv=krlYp(i,k);if(lv<Y.c.length&&S.para>=Y.c[lv]){S.para-=Y.c[lv];M.insaat={k,bit:S.gun+Y.g[lv],bas:S.gun};kaydet();toast(`🏗 ${ekTR(CITIES[i].ad,'de')} ${Y.ad} inşaatı başladı.`);}}render();return true;}
  if(x==='onar'){const M=S.mulk[i];if(M&&S.para>=120){S.para-=120;M.zayif=0;M.olay=null;kaydet();toast('🔨 Sur onarıldı.');}render();return true;}}
 return t(a,b);};})();
(function(){const kh=krallikHTML;krallikHTML=function(){if(UI.krlSehir&&S.mulk[UI.krlSehir]&&(UI.krlSek||'ozet')==='ozet'){return `<div class="win"><h3>❖ Krallığım</h3><div class="seg">${[['ozet','👑','Özet'],['divan','🏛','Divan'],['dis','🌍','Diplomasi'],['hanedan','👪','Hanedan']].map(([k,i,a])=>`<button class="${k==='ozet'?'on':''}" data-a="krlSek" data-k="${k}">${i} ${a}</button>`).join('')}</div>${krlSehirHTML(UI.krlSehir)}</div>`;}return kh();};})();

/* ===== ADIM 61: kuşatma yönetimi, vasal ordusu, darbe ===== */
function krlKusatCoz(c,iptal){const M=S.mulk[c];if(!M||!M.kusat)return;const Q=M.kusat,k=Q.k,X=diplo(k);M.kusat=null;if(iptal)return;
 const t=Q.t,s=Math.round(mulkSavunma(c)*(1+Q.ek));
 if(s>=t){X.skor=Math.min(100,X.skor+8);M.garnizon=Math.max(10,Math.round(M.garnizon*.97));krlHaber(`🛡 ${KUL_AD[k]} ordusu ${ekle(CITIES[c].ad,'yi')} kuşattı; surlardan püskürttün (savunma ${s} / saldırı ${t}).`);toast('🛡 '+CITIES[c].ad+' kuşatması püskürtüldü');}
 else{X.skor=Math.max(-100,X.skor-15);X.dinlen=S.gun+28;M.eski=k;mulkKaybet(c,'saldiri',s,t);}}
function krlKusatBasla(k,c){const M=S.mulk[c];if(!M||M.kusat)return;if(M.tefeci&&S.gun-(M.alinan||0)<120)return;const t=Math.round(mulkTehdit(c)*(0.8+Math.random()*.5)*(1+Math.min(krlSehirSay(k),12)/16));
 M.kusat={k,t,bit:S.gun+5,ek:0,sorti:false};const m=`⚔ ${KUL_AD[k]} ordusu ${ekle(CITIES[c].ad,'yi')} kuşattı! 5 gün içinde karar ver: Krallık › ${CITIES[c].ad}.`;krlHaber(m);toast('⚔ '+CITIES[c].ad+' kuşatma altında!');}
const KRL_DARBE_SAY={ord:'Ordu ağaları',tuc:'Esnaf ve tüccar',ulm:'Ulema'};
function krlDarbe(){const K=krl(),L=mulkler();const f=K.komplo.f;K.komplo=null;K.tac=false;
 const zen=L.slice().sort((a,b)=>mulkGelir(b)-mulkGelir(a))[0];if(zen){const M=S.mulk[zen];S.sahip[zen]=M.eski;if(M.vali&&S.yoldas.length<3)S.yoldas.push(M.vali);delete S.mulk[zen];lordUygula();}
 S.para=Math.round(S.para*.7);Object.keys(K.fak).forEach(x=>K.fak[x]=45);
 const m=`🗡 ${KRL_DARBE_SAY[f]} saray darbesi yaptı! Tacın elinden alındı, ${zen?CITIES[zen].ad+' şehrini yitirdin, ':''}hazinenin bir kısmı yağmalandı. Tacı yeniden giymen gerek.`;krlHaber(m);toast('🗡 Saray darbesi!');}
(function(){const g=krlGun;krlGun=function(){g.apply(this,arguments);if(!S)return;const L=mulkler();if(!L.length)return;const K=krl();
 L.forEach(c=>{const M=S.mulk[c];if(M&&M.kusat){if(diplo(M.kusat.k).d!=='savas')krlKusatCoz(c,true);else if(S.gun>=M.kusat.bit)krlKusatCoz(c);}});
 if(K.komplo&&S.gun>=K.komplo.bit)krlDarbe();
 else if(!K.komplo&&S.gun%7===0&&S.devlet){const mes=mesruiyet(),ks=Object.keys(K.fak).sort((a,b)=>K.fak[a]-K.fak[b]);if(mes<35&&K.fak[ks[0]]<30&&Math.random()<.3){K.komplo={f:ks[0],gun:S.gun,bit:S.gun+14};const m=`🗡 ${KRL_DARBE_SAY[ks[0]]} sana karşı komplo kuruyor! 14 gün içinde Divan'dan karar ver.`;krlHaber(m);toast('🗡 Komplo kokusu!');}}};})();
// haftalık saldırı artık kuşatma başlatır
(function(){const f=krlHaftalik;krlHaftalik=function(L){const ols=L.map(c=>S.mulk[c]);f.apply(this,arguments);};})();
(function(){const t=krlTik,d=krlDivan,sh=krlSehirHTML,dis=krlDis;
 krlDivan=function(){const K=krl();let kp='';if(K.komplo){const C=K.komplo;kp=`<div class="sec"><h4>🗡 Komplo!</h4><p class="note">${KRL_DARBE_SAY[C.f]} tacını elinden almak istiyor. ${Math.max(0,C.bit-S.gun)} gün içinde karar vermezsen darbe olur.</p><div class="chips"><button class="chip" data-a="krl" data-t="bastir" ${orduSay()>=30&&S.para>=200?'':'disabled'}>⛓ Bastır<small>200 akçe, en az 30 asker. Sadakat −15, korku +10.</small></button><button class="chip" data-a="krl" data-t="taviz" ${S.para>=300?'':'disabled'}>🤝 Taviz ver · 300 akçe<small>Sadakat +25. Komplo dağılır.</small></button></div></div>`;}return kp+d();};
 krlSehirHTML=function(c){let h=sh(c);const M=S.mulk[c];if(M&&M.kusat){const Q=M.kusat,s=Math.round(mulkSavunma(c)*(1+Q.ek));
  const ch=`<div class="sec"><h4>⚔ Kuşatma · ${Math.max(0,Q.bit-S.gun)} gün</h4><p class="note">${KUL_AD[Q.k]} ordusu surların önünde. Tahmini savunma <b>${s}</b> / saldırı <b>≈${Q.t}</b>. ${S.sehir===c?'Ordun şehirde, savunmaya katılıyor.':'Ordun şehirde olursa savunmaya katılır.'}</p><div class="chips"><button class="chip" data-a="krl" data-t="dagit" data-i="${c}" ${S.para>=100&&Q.ek<.4?'':'disabled'}>💰 Garnizona bahşiş · 100 akçe<small>Savunma +%10 (en çok +%40).</small></button><button class="chip" data-a="krl" data-t="sorti" data-i="${c}" ${!Q.sorti&&M.garnizon>=30?'':'disabled'}>⚔ Sorti<small>Garnizonun %10'u kaybedilir, savunma +%20.</small></button><button class="chip" data-a="krl" data-t="rusvet" data-i="${c}" ${S.para>=Math.round(Q.t*0.6)?'':'disabled'}>🪙 Rüşvet · ${Math.round(Q.t*0.6)} akçe<small>Komutanı satın alırsın; ordu çekilir. Saldırı gücünün %60'ı kadar pahalı.</small></button></div></div>`;h=h.replace('<h4>🏗 Yapılar</h4>',ch.replace(/^<div class="sec">/,'').replace(/<\/div><\/div>$/,'</div>')+'<h4>🏗 Yapılar</h4>');}return h;};
 krlDis=function(){let h=dis.apply(this,arguments);const k=UI.krlKral;if(!k||!S.devlet)return h;const X=diplo(k);if(!(X.vasal||X.ittifak))return h;
  const n=krlSehirSay(k),say=Math.round((X.vasal?25:15)*Math.max(1,n)),bek=Math.max(0,(X.cagir||-99)+30-S.gun),bos=cap()-orduSay();
  const b=`<div class="chips"><button class="chip" data-a="krl" data-t="cagir" data-k="${k}" ${bek===0&&bos>0&&!S.aktif?'':'disabled'}>📯 Ordusunu çağır · +${Math.min(say,Math.max(0,bos))} asker<small>${bek?bek+' gün sonra tekrar.':bos<=0?'Ordu sınırın dolu.':X.vasal?'Vasalın birliklerini gönderir; 30 günde bir.':'Müttefik yardım birliği yollar (ilişki −5); 30 günde bir.'}</small></button></div>`;
  return h.replace('<div class="chips">',b+'<div class="chips">');};
 krlTik=function(a,b){if(a==='krl'){const x=b.dataset.t,k=b.dataset.k,i=b.dataset.i,K=krl();
  if(x==='cagir'){const X=diplo(k),n=krlSehirSay(k),say=Math.min(Math.round((X.vasal?25:15)*Math.max(1,n)),cap()-orduSay());if(say>0&&S.gun-(X.cagir||-99)>=30){askerEkle('acemi',say);X.cagir=S.gun;if(!X.vasal)X.il=clamp(X.il-5,-100,100);const m=`📯 ${KUL_AD[k]} ${say} askerlik birlik gönderdi.`;krlHaber(m);toast(m);}kaydet();render();return true;}
  if(x==='dagit'){const M=S.mulk[i];if(M&&M.kusat&&S.para>=100&&M.kusat.ek<.4){S.para-=100;M.kusat.ek+=.1;toast('Garnizona bahşiş dağıtıldı.');}kaydet();render();return true;}
  if(x==='sorti'){const M=S.mulk[i];if(M&&M.kusat&&!M.kusat.sorti&&M.garnizon>=30){M.kusat.sorti=true;M.kusat.ek+=.2;M.garnizon=Math.round(M.garnizon*.9);toast('⚔ Sorti çıkıldı.');}kaydet();render();return true;}
  if(x==='rusvet'){const M=S.mulk[i];if(M&&M.kusat){const c=Math.round(M.kusat.t*0.6);if(S.para>=c){S.para-=c;const kk=M.kusat.k;M.kusat=null;diplo(kk).dinlen=S.gun+21;const m=`🪙 ${KUL_AD[kk]} komutanına ${c} akçe verdin; ordu ${CITIES[i].ad} önünden çekildi.`;krlHaber(m);toast(m.slice(0,60));}}kaydet();render();return true;}
  if(x==='bastir'&&K.komplo&&orduSay()>=30&&S.para>=200){S.para-=200;K.fak[K.komplo.f]=clamp(K.fak[K.komplo.f]-15,0,100);korkuEkle(10);const m='⛓ Komplocuları bastırdın; elebaşılar zindana atıldı.';K.komplo=null;krlHaber(m);toast(m);kaydet();render();return true;}
  if(x==='taviz'&&K.komplo&&S.para>=300){S.para-=300;K.fak[K.komplo.f]=clamp(K.fak[K.komplo.f]+25,0,100);const m='🤝 Tavizlerle komplo dağıldı.';K.komplo=null;krlHaber(m);toast(m);kaydet();render();return true;}}
  return t(a,b);};})();

function krlUyariHTML(){try{if(!S||!S.mulk)return '';const L=mulkler();let h='';
 L.forEach(c=>{const M=S.mulk[c];if(M&&M.kusat)h+=`<div class="hedefserit" style="border-color:#b3261e;background:rgba(120,30,20,.35)" data-a="krlGit" data-k="${c}">⚔ <b>${CITIES[c].ad} kuşatma altında</b><small>${Math.max(0,M.kusat.bit-S.gun)} gün kaldı · karar vermek için dokun</small></div>`;});
 const K=S.krl;if(K&&K.komplo)h+=`<div class="hedefserit" style="border-color:#b3261e;background:rgba(120,30,20,.35)" data-a="krlGit" data-k="_divan">🗡 <b>Saray'da komplo</b><small>${Math.max(0,K.komplo.bit-S.gun)} gün kaldı · Divan'a git</small></div>`;
 return h;}catch(e){return '';}}
(function(){const t=krlTik;krlTik=function(a,b){if(a==='krlGit'){const k=b.dataset.k;UI.sekme='krallik';UI.krlKral=null;if(k==='_divan'){UI.krlSek='divan';UI.krlSehir=null;}else{UI.krlSek='ozet';UI.krlSehir=k;}render();window.scrollTo(0,0);return true;}return t(a,b);};})();

/* ===== ADIM 63: mühendislik, hekimlik, test menüsü ===== */
SKILLS.push({k:'muhendis',ad:'Mühendislik'},{k:'hekimlik',ad:'Hekimlik'});
ADAY_YOLDAS.push({ad:'',uzm:'muhendis',ucret:1.5,bedel:130,not:'Kuşatma makineleri kurar: mancınık ve top.'},{ad:'',uzm:'hekimlik',ucret:1.5,bedel:120,not:'Savaşta yaralıları kurtarır; kayıplar azalır.'});
(function(){const y=yoldasAday;yoldasAday=function(c){const r=y(c);const N=['Usta Yakup','Hekim Yusuf'],L=kulIsim(c).y||[];return r.map((a,i)=>i>=3?Object.assign({},a,{ad:N[i-3]}):a);};})();
function yoldasEf(u){let b=0;(S.yoldas||[]).forEach(y=>{if(y.uzm===u)b=Math.max(b,150+ylvl(y)*20);});return b;}
const muhEf=()=>(S.beceri.muhendis||0)+yoldasEf('muhendis');
const hekEf=()=>(S.beceri.hekimlik||0)+yoldasEf('hekimlik');
function askerKayipSv(n){const r=Math.min(.4,hekEf()/1000),k=Math.max(0,Math.round(n*(1-r))),kurt=n-k;const l=askerKayip(k);if(n>0&&hekEf()>0){kazan('hekimlik',4);if(kurt>0)gunlukYaz(`🩺 Hekimlik: ${kurt} yaralı ölümden kurtarıldı.`);}return l;}

/* test (hile) menüsü */
(function(){const _ay=ayarlarHTML;ayarlarHTML=function(){let h=_ay.apply(this,arguments);if(!(S&&S.ekran==='oyun'))return h;
 h+=`<label>🧪 Test menüsü</label><div class="seg"><button class="${CFG.hile?'on':''}" data-a="hile" data-k="ac">${CFG.hile?'Açık':'Aç'}</button><button class="${CFG.hile?'':'on'}" data-a="hile" data-k="kapat">Kapalı</button></div>`;
 if(CFG.hile){const T=[['para','💰','+5000 akçe'],['nam','⭐','Nam bir kademe'],['namMax','👑','Nam Efsane'],['asker','⚔','+100 asker'],['beceri','📚','Beceriler +200'],['malzeme','🪵','Malzeme (kereste, demir, kömür)'],['yoldas','👥','Mühendis ve hekim yoldaş'],['can','❤','Can, enerji, moral'],['gun','⏩','30 gün ilerle'],['fethet','🏰','Bulunduğum şehri fethet'],['haydut','🗡','Haydut savaşı başlat'],['kusat','🛡','Şehrime kuşatma başlat'],['komplo','🕵','Komplo başlat'],['savasIlan','🔥','Osmanlıya savaş ilan et'],['hepsi','🔓','Her şey açık'],['para0','🪙','Parayı sıfırla']];
  h+=`<style>.hilegrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.hilegrid .chip{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:4px;padding:10px 4px;font-size:13px;min-height:84px;margin:0}.hilegrid .chip span{font-size:28px;line-height:1}</style><div class="hilegrid">${T.map(([k,i,a])=>`<button class="chip" data-a="hile" data-k="${k}"><span>${i}</span>${a}</button>`).join('')}</div><p class="note">Sadece test içindir. Kayıt bozulmaz ama oyunun dengesini atlar.</p>`;}
 return h;};})();
function hileYap(k){const m={};
 if(k==='ac'){CFG.hile=true;cfgKaydet();return 'Test menüsü açıldı.';}
 if(k==='kapat'){CFG.hile=false;cfgKaydet();return 'Test menüsü kapandı.';}
 if(k==='para'){S.para+=5000;return '+5000 akçe.';}
 if(k==='para0'){S.para=0;return 'Para sıfırlandı.';}
 if(k==='nam'){const t=Math.min(NAM.length-1,nam()+1);S.itibar=Math.max(S.itibar,NAM[t].i);return 'Nam: '+NAM[t].ad;}
 if(k==='namMax'){S.itibar=Math.max(S.itibar,NAM[NAM.length-1].i);return 'Nam: Efsane';}
 if(k==='asker'){const t=nam()>=3?'yeniceri':'azap';askerEkle(t,50);askerEkle('okcu',50);S.asker.moral=100;return '+100 asker (sınırı aşabilir).';}
 if(k==='beceri'){SKILLS.forEach(s=>S.beceri[s.k]=clamp((S.beceri[s.k]||0)+200,0,1000));return 'Tüm beceriler +200.';}
 if(k==='malzeme'){S.stok.kereste=(S.stok.kereste||0)+40;S.stok.demir=(S.stok.demir||0)+30;S.stok.komur=(S.stok.komur||0)+20;return '+40 kereste, +30 demir, +20 kömür.';}
 if(k==='yoldas'){['muhendis','hekimlik'].forEach((u,i)=>{if(S.yoldas.length<3&&!S.yoldas.some(y=>y.uzm===u))S.yoldas.push({ad:['Usta Yakup','Hekim Yusuf'][i],uzm:u,ucret:1.5,lvl:6,xp:0});});return 'Yoldaşlar eklendi (en çok 3).';}
 if(k==='can'){S.can=100;S.enerji=100;S.asker.moral=100;return 'Can, enerji, moral doldu.';}
 if(k==='gun'){for(let i=0;i<30;i++){S.gun++;try{gunIsle();}catch(e){}}return '30 gün geçti.';}
 if(k==='fethet'){const c=S.sehir;if(!CITIES[c]||sahipOf(c)==='oyuncu')return 'Bu şehir zaten senin.';return fethet(c);}
 if(k==='haydut'){if(S.savas||S.aktif)return 'Şu an meşgulsün.';S.panel=null;S.mod='dunya';savasBaslat({ad:'Test Haydutları',sayi:30});return 'Savaş başladı.';}
 if(k==='kusat'){const L=mulkler();if(!L.length)return 'Önce bir şehir fethet.';const c=L[0],ks=krlKrallar().find(x=>true);if(!ks)return 'Krallık yok.';const D=diplo(ks);D.d='savas';D.bas=S.gun-9;krlKusatBasla(ks,c);return CITIES[c].ad+' kuşatıldı.';}
 if(k==='komplo'){const K=krl();K.komplo={f:'ord',gun:S.gun,bit:S.gun+14};return 'Komplo başladı (Krallık › Divan).';}
 if(k==='savasIlan'){const D=diplo('osm');D.d='savas';D.bas=S.gun-9;D.il=-50;return 'Osmanlı ile savaştasın.';}
 if(k==='hepsi'){CFG.hepsiAcik=true;cfgKaydet();return 'Her özellik açık.';}
 return null;}
(function(){const t=krlTik;krlTik=function(a,b){if(a==='hile'){let m=null;try{m=hileYap(b.dataset.k);}catch(e){m='Hata: '+e;}kaydet();if(m)toast(m);if($('#ov')&&!$('#ov').hidden)menuAc();else render();return true;}return t(a,b);};})();

(function(){const _ay=ayarlarHTML;ayarlarHTML=function(){let h=_ay.apply(this,arguments);if(!(S&&S.ekran==='oyun'))return h;
 return h+`<label>Cihaz denemesi</label><div class="seg"><button data-a="dene" data-k="ses">🔊 Ses</button><button data-a="dene" data-k="tit">📳 Titreşim</button><button data-a="dene" data-k="kapi">🚪 Kapı</button></div><p class="note">Ses gelmezse: telefonun yan sessiz düğmesini kapat (Safari sessizde ses çalmaz) ve ekrana bir kez dokun. iPhone'da titreşim yalnızca yeni iOS sürümlerinde ve hafif çalışır.</p>`;};
 const t=krlTik;krlTik=function(a,b){if(a==='dene'){const k=b.dataset.k;try{if(k==='ses'){_AC=_AC||new (window.AudioContext||window.webkitAudioContext)();if(_AC.state!=='running')_AC.resume();SFX.tok();setTimeout(()=>SFX.boru(.9),260);toast('🔊 Ses çalındı'+(_AC.state!=='running'?' (ses motoru uyanıyor, tekrar dene)':''));}
  else if(k==='tit'){titre([40,30,40]);toast('📳 Titreşim gönderildi'+(navigator.vibrate?'':' (bu cihazda sınırlı)'));}
  else if(k==='kapi'){if($('#ov'))$('#ov').hidden=true;window.kapiAc&&window.kapiAc(false);}}catch(e){toast('Hata: '+e);}return true;}return t(a,b);};})();

/* ===== oyun sonu: hükümdarlık özeti ===== */
(function(){const v=varisSec;varisSec=function(i){const r=v.apply(this,arguments);if(r)S.nesil=(S.nesil||1)+1;return r;};
 const _h=hikayeKartHTML;hikayeKartHTML=function(){let h=_h.apply(this,arguments);const K=S.hikayeKart;if(!K||!K.son)return h;
  const yol=/Ekonomik/.test(K.baslik)?'ticaret':/Siyasi/.test(K.baslik)?'siyaset':'fetih';
  const son={fetih:'Kronikçiler seni "kılıçla dünyayı yeniden çizen" biri diye yazdı; surlar yıkıldı, yenileri senin adınla dikildi.',ticaret:'Kronikçiler seni "kılıcı çekmeden dünyayı satın alan" biri diye yazdı; limanlar, hanlar ve tezgâhlar senin hesabınla döndü.',siyaset:'Kronikçiler seni "tahta oturmadan hükmeden" biri diye yazdı; mühürler senin kaleminle kapandı, sarayın gölgesi sana düştü.'}[yol];
  const yil=Math.floor(S.gun/365),sa=(S.say&&S.say.haydut)||0,N=S.nesil||1;
  const ozet=`<div class="sec"><h4>📜 Hükümdarlığın özeti</h4><p class="note">${son}</p><div class="chips"><div class="chip" style="cursor:default;opacity:.92">⏳ ${yil} yıl · ${N}. kuşak<small>${tarih()}</small></div><div class="chip" style="cursor:default;opacity:.92">🏰 ${mulkler().length} şehir<small>${S.devlet?esc(S.devlet.ad):'devletsiz'}</small></div><div class="chip" style="cursor:default;opacity:.92">💰 ${fmt(servet())} akçe<small>toplam servet</small></div><div class="chip" style="cursor:default;opacity:.92">⭐ ${NAM[nam()].ad}<small>${S.itibar} nam</small></div><div class="chip" style="cursor:default;opacity:.92">⚔ ${orduSay()} asker<small>${sa} haydut çetesi yenildi</small></div><div class="chip" style="cursor:default;opacity:.92">${yol==='fetih'?'🗡':yol==='ticaret'?'🪙':'🏛'} ${yol==='fetih'?'Fetih':yol==='ticaret'?'Ticaret':'Siyaset'} yolu<small>kazandığın zafer</small></div></div></div>`;
  h=h.replace('</button></div></div>','</button><button class="alt" data-a="sifirla">↺ Yeni bir hayata başla (kayıt silinir)</button></div></div>');return h.replace('<div class="chips"><button class="go" data-a="hikayeKapat">',ozet+'<div class="chips"><button class="go" data-a="hikayeKapat">');};})();

/* ===== geç oyun para çukurları: anıtlar (şehir başına bir tane) ===== */
const KRL_ANIT={
 saray:{ad:'Saray',i:'🏛',c:4000,g:40,not:'Meşruiyet +5, şehirde huzur +10 ve haftalık vergi +%10.',ek:'Şehir sarayı yenilenir; vali yoksa bile huzur artar.'},
 camii:{ad:'Külliye / katedral',i:'🕌',c:6000,g:60,not:'Huzur haftada +2, ulema sadakati haftada +1, nam +150.'},
 akademi:{ad:'Akademi',i:'📚',c:5000,g:50,not:'Her hafta bilgi ve mühendislik +1 (sende), nam +100.'},
 donanma:{ad:'Tersane',i:'⚓',c:7000,g:70,not:'Savunma +%25, vergi +%12 (liman geliri).'},
 kale:{ad:'Büyük kale',i:'🏰',c:9000,g:90,not:'Savunma +%60. Kuşatma süresi 2 gün uzar.'}};
(function(){const g=mulkGelir,s=mulkSavunma;
 mulkGelir=function(c){const M=S.mulk[c],a=(M&&M.anit)||{};return Math.round(g(c)*(1+(a.saray?.1:0)+(a.donanma?.12:0)));};
 mulkSavunma=function(c){const M=S.mulk[c],a=(M&&M.anit)||{};return Math.round(s(c)*(1+(a.donanma?.25:0)+(a.kale?.6:0)));};
 const mg=mesruiyet;mesruiyet=function(){let b=mg();Object.values(S.mulk||{}).forEach(M=>{if(M.anit&&M.anit.saray)b+=5;});return Math.min(100,b);};
 const kg=krlGun;krlGun=function(){kg.apply(this,arguments);if(!S||!mulkler().length)return;mulkler().forEach(c=>{const M=S.mulk[c];if(M.anInsaat&&S.gun>=M.anInsaat.bit){const k=M.anInsaat.k;M.anit=M.anit||{};M.anit[k]=1;M.anInsaat=null;if(k==='saray')M.huzur=clamp(M.huzur+10,0,100);if(k==='camii')itibarEkle(150);if(k==='akademi')itibarEkle(100);const m=`🏛 ${CITIES[c].ad}: ${KRL_ANIT[k].ad} tamamlandı! Adın dillerde.`;krlHaber(m);toast(m.slice(0,60));}
  if(S.gun%7===0&&M.anit){if(M.anit.camii){M.huzur=clamp(M.huzur+2,0,100);const K=krl();K.fak.ulm=clamp(K.fak.ulm+1,0,100);}if(M.anit.akademi){beceriArt('bilgi',1);beceriArt('muhendis',1);}}});};
 const sh=krlSehirHTML;krlSehirHTML=function(c){let h=sh(c);const M=S.mulk[c];if(!M)return h;const ins=M.anInsaat,var_=M.anit||{};
  const ch=Object.keys(KRL_ANIT).map(k=>{const A=KRL_ANIT[k],y=var_[k];return `<button class="chip" data-a="krl" data-t="anit" data-k="${k}" data-i="${c}" ${y||ins||S.para<A.c?'disabled':''}>${A.i} ${A.ad} · ${y?'tamam':A.c+' akçe'}<small>${y?'İnşa edildi. '+A.not:ins?'Bir anıt inşa ediliyor.':A.g+' gün. '+A.not}</small></button>`;}).join('');
  return h.replace(/<\/div>$/,'')+`<h4>🏛 Büyük yapılar</h4>${ins?`<p class="note">🏗 ${KRL_ANIT[ins.k].ad} inşaatı · ${Math.max(0,ins.bit-S.gun)} gün kaldı.</p>`:''}<div class="chips">${ch}</div></div>`;};
 const kb=krlKusatBasla;krlKusatBasla=function(k,c){kb.apply(this,arguments);const M=S.mulk[c];if(M&&M.kusat&&M.anit&&M.anit.kale&&!M.kusat.kaleEk){M.kusat.bit+=2;M.kusat.kaleEk=1;}};
 const t=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='anit'){const k=b.dataset.k,i=b.dataset.i,M=S.mulk[i],A=KRL_ANIT[k];if(M&&A&&!M.anInsaat&&!(M.anit&&M.anit[k])&&S.para>=A.c){S.para-=A.c;M.anInsaat={k,bit:S.gun+A.g};kaydet();toast(`🏗 ${ekTR(CITIES[i].ad,'de')} ${A.ad} inşaatı başladı.`);}render();return true;}return t(a,b);};})();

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
 /* Ömer: ordu kurmadan ya da o ülkeyle savaşa girmeden kuşatma düğmesi hiç görünmesin */
 {let sv=false;try{sv=typeof savasta==='function'&&savasta(sahipOf(c));}catch(e){}if(!sv&&(n<2||ord<50))return '';}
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
 {n:1,hedef:'İlk şehrini fethet (nam Saygın ve 50+ asker gerekir; dünya haritasında şehir kapısından “kuşat”).',kart:['Yine o yaşlı adam. Bu kez ayakta, elinde bir harita.','“Yeminin yerine geldi. Ama kan davası bir yol değil, bir kapıydı.”','“İlteriş Kağan’la yola çıktığımızda yedi yüz kişiydik. Bir il, bir avuç yiğitle başlar. Sen de bir şehir al; surlarına sancağını dik, halkına adalet dağıt.”'],odul:{itibar:100,para:300}},
 {n:3,hedef:'Üç şehre sahip ol ve kendi devletini ilan et.',kart:['Yaşlı adam bir şehrin surlarında duruyor; rüzgâr sancağı dalgalandırıyor.','“Benim çağımda Türk budunu Tabgaç’a bağlıydı; ilini yitirmişti. Biz o ili yeniden kurduk.”','“Bir şehir bir beyliktir. Üç şehir bir devlet. Adını koy; tarih adsız olanları yazmaz.”'],odul:{itibar:200,para:600}},
 {cap:true,hedef:'Bir başkenti (büyük şehir) fethet.',kart:['Rüyada ormanlı dağlar; uzakta bir obanın ateşleri yanıyor.','“Bizim ilimizin başı Ötüken’di. Başkenti olmayan devlet gölgedir.”','“Bir başkent al; gölge tahta dönüşsün.”'],odul:{itibar:400,para:1200}},
 {n:12,hedef:'On iki şehre hükmet; Sultan ol.',kart:['Yaşlı adam yorgun, ama gözleri parlıyor.','“Şimdi sana sultan diyorlar. Ben de ömrümce kağanların yanında durdum; tahtı ayakta tutan, yanındaki akıldır.”','“Unutma: taht yükseldikçe gölgesi uzar.”'],odul:{itibar:800,para:3000}},
 {n:22,hedef:'Dünyanın yarısına hükmet: 22 şehir.',kart:['Son rüya. Yaşlı adam gülümsüyor.','“Gördüğün rüya gerçek oldu. Sekiz yüz yıl sonra kanım yine bir ili ayakta tutuyor.”','Uyandığında saray sessizdi. Pencereden bakınca bütün dünya ayaklarının altındaydı.'],odul:{itibar:2000,para:10000},son:true}];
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

/* ================= ADIM 28: CANLI ŞEHİR GÖRÜNÜMÜ, ŞEHİR SEKMELERİ, ÖZET ================= */
function mevsim(){const d=(S.gun+75)%365;return d<59?'kis':d<151?'ilkbahar':d<243?'yaz':d<334?'sonbahar':'kis';}
const MEVSIM_AD={kis:'Kış',ilkbahar:'İlkbahar',yaz:'Yaz',sonbahar:'Sonbahar'};
function gunVakti(){const h=new Date().getHours();return h>=6&&h<9?'sabah':h>=9&&h<18?'gunduz':h>=18&&h<21?'aksam':'gece';}
const SV_GOK={sabah:['#9cc4e8','#f8d8b0'],gunduz:['#7fb2e0','#eadbb6'],aksam:['#3a2a5a','#f0905a'],gece:['#070b1e','#252046']};
/* bir ev cephesi: kültüre göre */
function camiCiz(cx,by,r,mn,renk,o){o=o||{};const kc=renk||'#6a8aa0';let s='';const g=o.gece;
 s+=`<rect x="${cx-r*1.6}" y="${by-r*1.1}" width="${r*3.2}" height="${r*1.1}" fill="#e8e0cc" stroke="#5a4a32" stroke-width=".6"/>`;
 s+=`<path d="M${cx-r*1.6} ${by-r*1.1} Q${cx-r*1.15} ${by-r*1.9} ${cx-r*0.7} ${by-r*1.1}Z M${cx+r*0.7} ${by-r*1.1} Q${cx+r*1.15} ${by-r*1.9} ${cx+r*1.6} ${by-r*1.1}Z" fill="${kc}" stroke="#3a3a4a" stroke-width=".5"/>`;
 s+=`<rect x="${cx-r}" y="${by-r*1.35}" width="${r*2}" height="${r*0.3}" fill="#e0d6c0"/><path d="M${cx-r} ${by-r*1.35} A${r} ${r} 0 0 1 ${cx+r} ${by-r*1.35}Z" fill="${kc}" stroke="#3a3a4a" stroke-width=".6"/><path d="M${cx} ${by-r*2.35} v-${r*0.35}" stroke="#e8c25a" stroke-width="1"/><path d="M${cx-1.5} ${by-r*2.62} a1.5 1.5 0 1 0 3 0" fill="none" stroke="#e8c25a" stroke-width=".8"/>`;
 for(let i=0;i<mn;i++){const side=i%2?1:-1,dx=(r*1.9+Math.floor(i/2)*r*0.9)*side,mh=r*3.2-Math.floor(i/2)*r*0.4;s+=`<rect x="${cx+dx-1.4}" y="${by-mh}" width="2.8" height="${mh}" fill="#efe8d8" stroke="#6a5a40" stroke-width=".4"/><rect x="${cx+dx-2}" y="${by-mh*0.72}" width="4" height="1.2" fill="#d8d0bc"/><path d="M${cx+dx-1.6} ${by-mh} L${cx+dx} ${by-mh-r*0.9} L${cx+dx+1.6} ${by-mh}Z" fill="${kc}"/>${g?`<circle cx="${cx+dx}" cy="${by-mh*0.72}" r="1.4" fill="#ffd88a" class="isik"/>`:''}`;}
 for(let i=0;i<5;i++)s+=`<path d="M${cx-r*1.3+i*r*0.65} ${by} V${by-r*0.5} a${r*0.15} ${r*0.15} 0 0 1 ${r*0.3} 0 V${by}" fill="${g?'#ffcf6a':'#4a3a2a'}"/>`;
 return s;}
function kiliseCiz(cx,by,r,tur,o){o=o||{};const g=o.gece;let s='';
 if(tur==='sogan'){s+=`<rect x="${cx-r*1.4}" y="${by-r*1.4}" width="${r*2.8}" height="${r*1.4}" fill="#efe6d2" stroke="#5a4a32" stroke-width=".6"/>`;
  [[-1,0.7,'#2f8a5a'],[0,1,'#d4a84b'],[1,0.7,'#b3261e'],[-0.5,0.55,'#2a5aa8'],[0.5,0.55,'#e8c25a']].forEach(([dx,sc,c],i)=>{const x=cx+dx*r*0.95,h=r*(1.4+sc*1.3);s+=`<rect x="${x-r*0.22*sc-1}" y="${by-h}" width="${r*0.44*sc+2}" height="${h-r*1.2}" fill="#efe6d2" stroke="#6a5a40" stroke-width=".4"/><path d="M${x-r*0.34*sc} ${by-h} Q${x-r*0.42*sc} ${by-h-r*0.5*sc} ${x} ${by-h-r*0.9*sc} Q${x+r*0.42*sc} ${by-h-r*0.5*sc} ${x+r*0.34*sc} ${by-h}Z" fill="${c}" stroke="#2a1d0e" stroke-width=".4"/>${i<3?`<path d="M${x-r*0.25*sc} ${by-h-r*0.2} Q${x} ${by-h-r*0.5} ${x+r*0.25*sc} ${by-h-r*0.2}" stroke="#fff" stroke-opacity=".5" fill="none" stroke-width=".7"/>`:''}<path d="M${x} ${by-h-r*0.9*sc} v-3 M${x-1.4} ${by-h-r*0.9*sc-2} h2.8" stroke="#e8c25a" stroke-width=".7"/>`;});}
 else if(tur==='gotik'){s+=`<rect x="${cx-r*1.5}" y="${by-r*1.7}" width="${r*3}" height="${r*1.7}" fill="#cfc6b0" stroke="#5a4a32" stroke-width=".6"/><path d="M${cx-r*1.5} ${by-r*1.7} L${cx} ${by-r*2.6} L${cx+r*1.5} ${by-r*1.7}Z" fill="#4a5a5a"/>`;
  [-1,1].forEach(sd=>{const x=cx+sd*r*1.2;s+=`<rect x="${x-r*0.35}" y="${by-r*3.4}" width="${r*0.7}" height="${r*3.4}" fill="#cfc6b0" stroke="#5a4a32" stroke-width=".6"/><path d="M${x-r*0.4} ${by-r*3.4} L${x} ${by-r*4.6} L${x+r*0.4} ${by-r*3.4}Z" fill="#4a5a5a"/>${[0,1,2].map(j=>`<path d="M${x-1.4} ${by-r*(1+j*0.8)} v-3 a1.4 1.4 0 0 1 2.8 0 v3" fill="${g?'#ffcf6a':'#3a3a4a'}"/>`).join('')}`;});
  s+=`<circle cx="${cx}" cy="${by-r*1.1}" r="${r*0.38}" fill="${g?'#ffcf6a':'#3a4a7a'}" stroke="#e8c25a" stroke-width=".6"/><path d="M${cx-r*0.3} ${by} V${by-r*0.5} L${cx} ${by-r*0.75} L${cx+r*0.3} ${by-r*0.5} V${by}Z" fill="#3a2414"/>`;}
 else if(tur==='kule'){s+=`<rect x="${cx-r*1.5}" y="${by-r*1.3}" width="${r*2.4}" height="${r*1.3}" fill="#e8b888" stroke="#5a4a32" stroke-width=".6"/><path d="M${cx-r*1.6} ${by-r*1.3} L${cx-r*0.3} ${by-r*1.9} L${cx+r*1} ${by-r*1.3}Z" fill="#b5502e"/><rect x="${cx+r*1}" y="${by-r*4}" width="${r*0.6}" height="${r*4}" fill="#c87a4a" stroke="#5a3a22" stroke-width=".5"/><rect x="${cx+r*0.95}" y="${by-r*3.3}" width="${r*0.7}" height="${r*0.5}" fill="${g?'#ffcf6a':'#3a2414'}"/><path d="M${cx+r*0.95} ${by-r*4} L${cx+r*1.3} ${by-r*4.8} L${cx+r*1.65} ${by-r*4}Z" fill="#2f6a4a"/>${[0,1,2].map(j=>`<path d="M${cx-r*1.2+j*r*0.7} ${by} V${by-r*0.6} a${r*0.2} ${r*0.2} 0 0 1 ${r*0.4} 0 V${by}" fill="#3a2414"/>`).join('')}`;}
 return s;}
const SIMGE={
 istanbul:(o)=>camiCiz(180,118,15,4,'#7a8aa0',o),
 edirne:(o)=>camiCiz(180,118,13,4,'#6a8aa0',o),bursa:(o)=>camiCiz(180,118,11,2,'#6a8a7a',o)+[150,165,195,210].map(x=>`<path d="M${x-5} 108 A5 5 0 0 1 ${x+5} 108Z" fill="#6a8a7a"/>`).join(''),
 kahire:(o)=>camiCiz(170,118,11,2,'#8a7a5a',o)+`<rect x="208" y="70" width="3" height="48" fill="#e8dcc0"/><path d="M206 70 L209.5 58 L213 70Z" fill="#8a7a5a"/>`,
 kudus:(o)=>`<path d="M160 118 V96 L166 90 H194 L200 96 V118Z" fill="#3a7ab0" stroke="#e8c25a"/><path d="M168 90 A12 12 0 0 1 192 90Z" fill="#e8c25a" stroke="#8a6a1a"/><path d="M180 78 v-6" stroke="#e8c25a"/>`,
 sam:(o)=>camiCiz(180,118,12,3,'#5a7a6a',o),halep:(o)=>`<path d="M140 118 L156 84 H204 L220 118Z" fill="#c8a878" stroke="#5a4a32"/><rect x="160" y="70" width="40" height="16" fill="#d8b888" stroke="#5a4a32"/>${[0,1,2,3,4].map(i=>`<rect x="${161+i*8}" y="66" width="5" height="5" fill="#d8b888"/>`).join('')}`,
 bagdat:(o)=>camiCiz(180,118,12,2,'#2f8ab0',o),
 venedik:(o)=>`<rect x="140" y="98" width="60" height="20" fill="#e8d8c0" stroke="#5a4a32" stroke-width=".6"/>${[150,170,190].map((x,i)=>`<path d="M${x-8} 98 A8 8 0 0 1 ${x+8} 98Z" fill="#8a9aa0" stroke="#3a3a4a" stroke-width=".5"/><path d="M${x} 90 v-4" stroke="#e8c25a"/>`).join('')}<rect x="212" y="42" width="9" height="76" fill="#b5502e" stroke="#5a3a22" stroke-width=".6"/><rect x="211" y="54" width="11" height="7" fill="${o.gece?'#ffcf6a':'#e8dcc0'}"/><path d="M210 42 L216.5 28 L223 42Z" fill="#2f6a4a"/>`,
 roma:(o)=>`<rect x="146" y="96" width="68" height="22" fill="#e8dcc0" stroke="#5a4a32" stroke-width=".6"/>${[0,1,2,3,4,5].map(i=>`<rect x="${150+i*11}" y="98" width="3" height="20" fill="#d0c4a8"/>`).join('')}<path d="M160 96 A20 20 0 0 1 200 96Z" fill="#9aa6a8" stroke="#5a5e66"/><path d="M158 96 V60 M202 96 V60 M158 72 H202 M158 84 H202" stroke="#6a4a2a" stroke-width="1.1"/>`,
 floransa:(o)=>`<rect x="150" y="98" width="50" height="20" fill="#e8dcc0" stroke="#5a4a32"/><path d="M160 98 Q160 70 175 66 Q190 70 190 98Z" fill="#c4603a" stroke="#6a2e1a"/>${[166,175,184].map(x=>`<path d="M${x} 68 Q${x} 82 ${x} 98" stroke="#efe6d2" stroke-width=".8"/>`).join('')}<rect x="204" y="62" width="9" height="56" fill="#e8dcc0" stroke="#5a4a32"/><path d="M204 62 h9" stroke="#2f6a4a" stroke-width="2"/>`,
 paris:(o)=>kiliseCiz(180,118,13,'gotik',o),
 viyana:(o)=>`<rect x="150" y="90" width="50" height="28" fill="#cfc6b0" stroke="#5a4a32"/><path d="M150 90 L175 70 L200 90Z" fill="#c4603a"/>${[0,1,2,3,4,5].map(i=>`<path d="M${152+i*8} 90 l4 -3 l4 3" stroke="#2f6a4a" fill="none"/>`).join('')}<path d="M204 118 V60 L209 18 L214 60 V118Z" fill="#cfc6b0" stroke="#5a4a32"/>${[40,55,70,85].map(y=>`<path d="M206 ${y} h6" stroke="#5a4a32"/>`).join('')}`,
 prag:(o)=>kiliseCiz(180,118,12,'gotik',o)+`<rect x="120" y="98" width="40" height="20" fill="#e8dcc0" stroke="#5a4a32"/>`,
 moskova:(o)=>kiliseCiz(180,118,14,'sogan',o),novgorod:(o)=>kiliseCiz(180,118,12,'sogan',o),
 isfahan:(o)=>`<rect x="150" y="80" width="60" height="38" fill="#d8c09a" stroke="#5a4a32"/><path d="M168 118 V92 Q180 76 192 92 V118Z" fill="#1f6a8a" stroke="#e8c25a"/><path d="M158 80 A22 22 0 0 1 202 80Z" fill="#2fa0c0" stroke="#1f5a7a"/>${[0,1,2,3,4,5,6].map(i=>`<path d="M${162+i*6} 72 q2 3 4 0" stroke="#f2f0e0" fill="none" stroke-width=".6"/>`).join('')}<rect x="142" y="56" width="4" height="62" fill="#2f8ab0"/><rect x="214" y="56" width="4" height="62" fill="#2f8ab0"/>`,
 tebriz:(o)=>camiCiz(180,118,12,2,'#2f8ab0',o),kazvin:(o)=>camiCiz(180,118,11,2,'#2fa0c0',o),
 bahcesaray:(o)=>`<rect x="148" y="92" width="64" height="26" fill="#e8dcc0" stroke="#5a4a32"/><path d="M144 92 L180 78 L216 92Z" fill="#6a4a2a"/>${[0,1,2,3].map(i=>`<rect x="${154+i*15}" y="98" width="8" height="12" fill="${o.gece?'#ffcf6a':'#3a6a8a'}"/>`).join('')}<rect x="220" y="66" width="3" height="52" fill="#efe8d8"/><path d="M218.5 66 L221.5 56 L224.5 66Z" fill="#6a8a7a"/>`,
 krakow:(o)=>kiliseCiz(180,118,12,'gotik',o)+`<rect x="122" y="90" width="34" height="28" fill="#e8c48a" stroke="#5a4a32"/><path d="M120 90 L139 76 L158 90Z" fill="#7a3a2a"/>`};
function simgeCiz(c,o){if(SIMGE[c])return SIMGE[c](o);const k=SEHIR_KULTUR(c),b=CITY_EK[c].b,kb=(SEHIR_GORUNUM[c]||{}).kubbe;
 if(['osm','saf','kir'].includes(k))return camiCiz(180,118,8+b*2,b>=2?2:1,k==='saf'?'#2f8ab0':kb||'#6a8aa0',o);
 if(k==='mos')return kiliseCiz(180,118,9+b*1.5,'sogan',o);if(k==='ven'||k==='ita')return kiliseCiz(180,118,9+b*1.5,'kule',o);return kiliseCiz(180,118,8+b*1.6,'gotik',o);}
function sarayCiz(c,o){const k=SEHIR_KULTUR(c),x=272,by=140,rk=sahipRenk(c);let s='';
 if(['osm','kir'].includes(k))s=`<rect x="${x}" y="${by-40}" width="70" height="40" fill="#efe6d2" stroke="#5a4a32" stroke-width=".7"/><path d="M${x+22} ${by-40} A13 13 0 0 1 ${x+48} ${by-40}Z" fill="#7a8aa0"/><rect x="${x-4}" y="${by-56}" width="10" height="56" fill="#e8dcc0" stroke="#5a4a32" stroke-width=".6"/><path d="M${x-5} ${by-56} L${x+1} ${by-68} L${x+7} ${by-56}Z" fill="#4a5a6a"/><rect x="${x+64}" y="${by-56}" width="10" height="56" fill="#e8dcc0" stroke="#5a4a32" stroke-width=".6"/><path d="M${x+63} ${by-56} L${x+69} ${by-68} L${x+75} ${by-56}Z" fill="#4a5a6a"/>${[0,1,2,3,4].map(i=>`<rect x="${x+8+i*12}" y="${by-30}" width="5" height="8" fill="${o.gece?'#ffcf6a':'#3a2a1a'}"/>`).join('')}<path d="M${x+28} ${by} V${by-14} a7 7 0 0 1 14 0 V${by}Z" fill="#3a2414"/>`;
 else if(k==='saf')s=`<rect x="${x}" y="${by-44}" width="72" height="44" fill="#d8c09a" stroke="#5a4a32"/><path d="M${x+22} ${by} V${by-28} Q${x+36} ${by-46} ${x+50} ${by-28} V${by}Z" fill="#1f6a8a" stroke="#e8c25a"/><path d="M${x} ${by-40} H${x+72}" stroke="#2fa0c0" stroke-width="3"/>`;
 else if(k==='mos')s=`<rect x="${x}" y="${by-36}" width="70" height="36" fill="#efe6d2" stroke="#5a4a32"/><path d="M${x-2} ${by-36} L${x+35} ${by-58} L${x+72} ${by-36}Z" fill="#2f6a4a"/><path d="M${x+52} ${by-36} V${by-66} L${x+58} ${by-84} L${x+64} ${by-66} V${by-36}" fill="#efe6d2" stroke="#5a4a32"/><path d="M${x+52} ${by-66} L${x+58} ${by-84} L${x+64} ${by-66}Z" fill="#2f6a4a"/>${[0,1,2,3].map(i=>`<rect x="${x+8+i*12}" y="${by-26}" width="6" height="9" fill="${o.gece?'#ffcf6a':'#2a1d14'}" stroke="#b3261e" stroke-width=".6"/>`).join('')}`;
 else if(k==='ven')s=`<rect x="${x}" y="${by-38}" width="72" height="38" fill="#f0c8b0" stroke="#5a4a32"/>${[0,1,2,3,4,5].map(i=>`<path d="M${x+4+i*11.5} ${by} V${by-12} a4 4 0 0 1 8 0 V${by}" fill="#3a2414"/><path d="M${x+5+i*11.5} ${by-20} v-8 a3 3 0 0 1 6 0 v8Z" fill="${o.gece?'#ffcf6a':'#3a2414'}"/>`).join('')}<path d="M${x} ${by-38} H${x+72}" stroke="#e8c25a" stroke-width="2"/>`;
 else s=`<rect x="${x}" y="${by-40}" width="66" height="40" fill="#cfc6b0" stroke="#5a4a32"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${x+i*10}" y="${by-44}" width="6" height="5" fill="#cfc6b0"/>`).join('')}<rect x="${x-6}" y="${by-62}" width="14" height="62" fill="#c0b8a2" stroke="#5a4a32"/><path d="M${x-8} ${by-62} L${x+1} ${by-80} L${x+10} ${by-62}Z" fill="${k==='fra'?'#3e4658':'#7a3a2a'}"/><rect x="${x+58}" y="${by-56}" width="12" height="56" fill="#c0b8a2" stroke="#5a4a32"/><path d="M${x+56} ${by-56} L${x+64} ${by-72} L${x+72} ${by-56}Z" fill="${k==='fra'?'#3e4658':'#7a3a2a'}"/><path d="M${x+26} ${by} V${by-14} a7 7 0 0 1 14 0 V${by}Z" fill="#3a2414"/>`;
 const ty=k==='mos'?58:44;s+=`<path d="M${x+35} ${by-ty} v-16" stroke="#3a2414" stroke-width=".8"/><path class="bayrak" d="M${x+35} ${by-ty-16} L${x+47} ${by-ty-13} L${x+35} ${by-ty-10}Z" fill="${rk}"/>`;
 return s;}
const SV_BINA={han:[8,64],tuccar:[76,64],pazar:[144,72],demirci:[220,64],atolye:[288,64]};
function binaOnCiz(b,c,o){const k=SEHIR_KULTUR(c),[x,w]=SV_BINA[b],y=162,h=30;let s=evCiz(x,y,w,h,k,o);
 if(b==='han')s+=`<rect x="${x+w-18}" y="${y+4}" width="14" height="7" fill="#7a4a2a" stroke="#2a1d0e" stroke-width=".4"/><path d="M${x+6} ${y+6} v6" stroke="#3a2414"/><circle cx="${x+6}" cy="${y+13}" r="2.2" fill="#ffcf6a" class="isik"/>`;
 if(b==='tuccar')s+=[0,1,2,3,4,5,6,7].map(i=>`<path d="M${x+i*8} ${y+10} h8 l-1 5 h-6Z" fill="${i%2?'#f5efe2':'#b3261e'}"/>`).join('')+`<circle cx="${x+10}" cy="${y+h-3}" r="3" fill="#c8a868"/><circle cx="${x+16}" cy="${y+h-3}" r="3" fill="#b89858"/><rect x="${x+w-16}" y="${y+h-7}" width="9" height="7" fill="#8a6a3a"/>`;
 if(b==='demirci')s+=`<rect x="${x+w-14}" y="${y-22}" width="7" height="24" fill="#4a4040"/><circle class="duman d1" cx="${x+w-10}" cy="${y-26}" r="4" fill="#c8c8c8"/><circle class="duman d2" cx="${x+w-10}" cy="${y-26}" r="4" fill="#d8d8d8"/><rect x="${x+8}" y="${y+h-9}" width="14" height="9" fill="#2a1d14"/><circle cx="${x+15}" cy="${y+h-5}" r="3.4" fill="#ff7a2a" class="isik"/>`;
 if(b==='atolye')s+=`<circle cx="${x+w-14}" cy="${y+12}" r="6" fill="none" stroke="#6a4a2a" stroke-width="1.6"/><path d="M${x+w-20} ${y+12} h12 M${x+w-14} ${y+6} v12" stroke="#6a4a2a"/>`;
 return s;}
function yuruyenler(c,o){const k=SEHIR_KULTUR(c);const dogu=['osm','saf','kir'].includes(k);let s='';const R=['#8a1f3e','#2f6a4a','#1f4a7a','#9a3a1e','#5a2a7a','#6a4a2a'];
 for(let i=0;i<7;i++){const yy=204+(i%3)*1.5,sur=18+((i*7)%11)*3,dl=-((i*5.3)%sur),ters=i%2,r=R[i%R.length];
  const insan=`<g transform="translate(0 ${yy})"><ellipse cx="0" cy="0" rx="2.4" ry=".7" fill="#000" opacity=".25"/><path d="M-1.6 0 L-1.2 -6 L1.2 -6 L1.6 0Z" fill="${r}"/><circle cx="0" cy="-7.4" r="1.4" fill="#e6c09a"/>${dogu?'<ellipse cx="0" cy="-8.4" rx="1.8" ry="1" fill="#efe6d2"/>':k==='mos'?'<path d="M-1.6 -8 q1.6 -2.6 3.2 0Z" fill="#5a3a22"/>':'<path d="M-1.8 -8.2 h3.6 l-.6 -1.2 h-2.4Z" fill="#2a1d14"/>'}</g>`;
  const deve=dogu&&i===2?`<g transform="translate(0 ${yy-1})"><path d="M-6 0 V-5 Q-4 -10 -1 -6 Q1 -10 4 -6 L6 -8 L7 -7 L5 -4 V0" fill="#c8a06a" stroke="#6a4a2a" stroke-width=".3"/><path d="M-5 0 v-3 M-3 0 v-3 M2 0 v-3 M4 0 v-3" stroke="#6a4a2a"/></g>`:'';
  s+=`<g class="yuruyen" style="animation-duration:${sur}s;animation-delay:${dl.toFixed(1)}s;${ters?'animation-direction:reverse':''}">${deve||insan}</g>`;}
 return s;}
function sehirSVG(c){const g=SEHIR_GORUNUM[c]||{tip:'ova'},k=SEHIR_KULTUR(c),mv=mevsim(),vk=gunVakti(),kis=mv==='kis'&&!['kahire','kudus','sam','bagdat','isfahan','kazvin'].includes(c),gece=vk==='gece',o={kis,gece};
 const [g1,g2]=SV_GOK[vk],rk=sahipRenk(c),benim=sahipOf(c)==='oyuncu';
 let s=`<defs><linearGradient id="svgok" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/></linearGradient><linearGradient id="svdz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${gece?'#1a2a4a':'#4a8ab0'}"/><stop offset="1" stop-color="${gece?'#0a1424':'#2a5a7a'}"/></linearGradient><radialGradient id="svgun"><stop offset="0" stop-color="#fff6d0"/><stop offset="1" stop-color="#fff6d0" stop-opacity="0"/></radialGradient></defs>
 <rect width="360" height="215" fill="url(#svgok)"/>`;
 if(gece)s+=Array.from({length:30},(_,i)=>`<circle cx="${(i*83)%360}" cy="${(i*37)%80}" r="${i%5?0.5:1}" fill="#fff" class="yld" style="animation-delay:${(i%7)*0.4}s"/>`).join('')+`<circle cx="300" cy="28" r="9" fill="#f6efd2"/><circle cx="304" cy="25" r="8" fill="${g1}"/>`;
 else s+=`<circle cx="${vk==='aksam'?60:300}" cy="${vk==='aksam'?70:30}" r="22" fill="url(#svgun)"/><circle cx="${vk==='aksam'?60:300}" cy="${vk==='aksam'?70:30}" r="8" fill="#fff4cc"/>${[0,1].map(i=>`<path class="kus" style="animation-delay:${i*4}s" d="M0 ${30+i*12} q3 -3 6 0 q3 -3 6 0" stroke="#2a2a2a" fill="none" stroke-width=".7"/>`).join('')}`;
 /* uzak manzara */
 s+=bulutlar(c,vk,gece)+uzakManzara(c,g.tip,gece,kis,mv);
 if(['liman','korfez','haliç'].includes(g.tip)||c==='venedik')s+=`<rect y="104" width="360" height="30" fill="url(#svdz)"/><path class="dalgaz" d="M0 110 q8 -2 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" stroke="#cfe8f4" stroke-opacity=".4" fill="none"/><g class="gemiyuz"><path d="M30 112 L52 112 L48 117 L34 117Z" fill="#5a3a22"/><path d="M41 112 V96" stroke="#3a2414"/><path d="M41.5 97 Q50 104 41.5 111Z" fill="#efe6d2"/></g>`;
 /* şehir siluetinde arka evler */
 const hs=hsh('sv'+c);let ev='';for(let i=0;i<16;i++){const x=i*23-6+((hs>>>i)%7),w=18+((hs>>>(i+3))%10),h=10+((hs>>>(i+5))%12);if(x>130&&x<230)continue;ev+=evCiz(x,128-h,w,h,k,o);}
 s+=`<g opacity=".92">${ev}</g>`;
 s+=`<g class="bina simge" data-b="m_ibadet"><g transform="translate(180 128) scale(1.3) translate(-180 -118)">${simgeCiz(c,o)}</g></g>`;
 /* sur */
 const surRenk={osm:'#cdbf9e',saf:'#c8a878',kir:'#8a6a4a',mos:'#efe6d2',ven:'#d8b090',ita:'#d8b090',alm:'#a89a82',fra:'#b8b0a0',leh:'#b0745a'}[k]||'#cdbf9e';
 s+=`<rect x="0" y="128" width="360" height="16" fill="${surRenk}" stroke="#4a3a22" stroke-width=".6"/>${Array.from({length:36},(_,i)=>`<rect x="${i*10+1}" y="${k==='mos'?122:124}" width="6" height="${k==='mos'?6:4}" fill="${surRenk}" stroke="#4a3a22" stroke-width=".4"/>`).join('')}`;
 s+=`<rect x="0" y="124" width="360" height="20" fill="url(#svdv)"/>${Array.from({length:4},(_,j)=>`<path d="M0 ${131+j*3.4} H360" stroke="#3a2a14" stroke-width=".35" opacity=".35"/>`).join('')}${Array.from({length:60},(_,j)=>`<path d="M${(j*6+(j%4)*3)%360} ${131+(j%4)*3.4} v3.4" stroke="#3a2a14" stroke-width=".3" opacity=".3"/>`).join('')}<rect x="0" y="142" width="360" height="5" fill="#1a0e04" opacity=".22"/>`;
 [16,120,240,344].forEach((x,i)=>{s+=`<rect x="${x-7}" y="118" width="14" height="26" fill="${surRenk}" stroke="#4a3a22" stroke-width=".6"/>${k==='mos'||k==='alm'||k==='leh'||k==='fra'?`<path d="M${x-8} 118 L${x} 104 L${x+8} 118Z" fill="${k==='mos'?'#2f6a4a':'#7a3a2a'}"/>`:`${[0,1,2].map(j=>`<rect x="${x-7+j*5}" y="114" width="3.5" height="4" fill="${surRenk}"/>`).join('')}`}<path d="M${x} ${k==='mos'||k==='alm'||k==='leh'||k==='fra'?104:114} v-10" stroke="#3a2414" stroke-width=".6"/><path class="bayrak" d="M${x} ${k==='mos'||k==='alm'||k==='leh'||k==='fra'?94:104} l8 2 l-8 3Z" fill="${rk}"/>`;});
 s+=`<g class="bina" data-a="dunyayaCik"><path d="M168 144 V132 A12 12 0 0 1 192 132 V144Z" fill="#2a1d14" stroke="#4a3a22"/><path d="M171 144 V133 A9 9 0 0 1 189 133 V144" fill="none" stroke="#6a4a2a" stroke-dasharray="1.5 1.5"/></g>`;
 const mk=mekanlar(c)[1];
 s+=`<g class="bina" data-b="lord">${sarayCiz(c,o)}</g>`;
 if(mk){const x=24,by=144;s+=`<g class="bina" data-b="${mk.k}">${mk.tur==='hamam'?`<rect x="${x}" y="${by-18}" width="56" height="18" fill="${k==='mos'?'#b88a5a':'#e8e0cc'}" stroke="#5a4a32"/>${[0,1,2].map(i=>`<path d="M${x+6+i*16} ${by-18} A8 8 0 0 1 ${x+20+i*16} ${by-18}Z" fill="#c8c0ac" stroke="#7a7060"/>`).join('')}<path class="duman d1" d="M${x+28} ${by-28} q3 -4 0 -8" stroke="#fff" stroke-opacity=".6" fill="none"/>`:mk.tur==='eglence'?`<rect x="${x}" y="${by-22}" width="56" height="22" fill="#e8c48a" stroke="#5a4a32"/><path d="M${x-2} ${by-22} L${x+28} ${by-34} L${x+58} ${by-22}Z" fill="#7a1f22"/><path d="M${x+8} ${by} V${by-12} H${x+48} V${by}" fill="#2a1410"/>${[0,1,2,3].map(i=>`<circle cx="${x+12+i*10}" cy="${by-16}" r="1.6" fill="#ffcf6a" class="isik"/>`).join('')}`:mk.tur==='zurhane'?`<rect x="${x}" y="${by-18}" width="56" height="18" fill="#d8c09a" stroke="#5a4a32"/><path d="M${x+14} ${by-18} A14 12 0 0 1 ${x+42} ${by-18}Z" fill="#c8a878" stroke="#5a4a32"/>`:`<path d="M${x+4} ${by} L${x+28} ${by-28} L${x+52} ${by}Z" fill="#efe6d2" stroke="#6a4a2a"/><path d="M${x+28} ${by-28} v-8" stroke="#6a4a2a"/><path class="bayrak" d="M${x+28} ${by-36} l7 2 l-7 3Z" fill="#b3261e"/>`}</g>`;}
 /* sokak */
 const zemin=kis?'#e8ecf0':mv==='sonbahar'?'#b89a6a':'#c8b080';
 s+=`<rect y="144" width="360" height="71" fill="${zemin}"/><rect y="144" width="360" height="71" fill="url(#svzm)"/>${Array.from({length:70},(_,j)=>{const hx=hsh('tas'+j);return `<ellipse cx="${hx%360}" cy="${148+(hx>>>9)%64}" rx="${2+(hx>>>4)%3}" ry="${1+(hx>>>7)%2*.6}" fill="#000" opacity=".07"/>`;}).join('')}<rect y="144" width="360" height="8" fill="#1a0e04" opacity=".16"/><path d="M0 196 H360" stroke="#000" stroke-opacity=".12"/>${Array.from({length:40},(_,i)=>`<path d="M${i*9} ${198+(i%2)*4} h6" stroke="#000" stroke-opacity=".08"/>`).join('')}`;
 if(g.tip==='nehir'&&c!=='venedik')s+=`<path d="M0 150 Q90 146 180 150 T360 148 L360 156 Q270 154 180 158 T0 158Z" fill="url(#svdz)" opacity=".85"/>`;
 if(c==='venedik')s+=`<path d="M0 197 H360 V206 H0Z" fill="url(#svdz)"/><g class="gondol"><path d="M60 200 Q75 204 92 199 L90 201 Q75 206 62 202Z" fill="#1a1a1a"/><path d="M84 199 L88 188" stroke="#3a2414"/></g>`;
 Object.keys(SV_BINA).forEach(b=>{s+=`<g class="bina" data-b="${b}">${b==='pazar'?pazarCiz(o):binaOnCiz(b,c,o)}</g>`;});
 /* mülk bayrakları */
 (S.emlak||[]).filter(e=>e.sehir===c).forEach((e,i)=>{const x=10+i*12;s+=`<g><path d="M${x} 214 v-12" stroke="#3a2414"/><path d="M${x} 202 l7 2 l-7 3Z" fill="#f2c75c"/><text x="${x+1}" y="213" font-size="5">${EMLAK_TUR&&EMLAK_TUR[e.tur]?EMLAK_TUR[e.tur].i:'🏠'}</text></g>`;});
 (S.vakif&&S.vakif[c]||[]).forEach((v,i)=>{const x=318-i*14;s+=`<g transform="translate(${x} 206)">${v==='cesme'?'<rect x="-5" y="-8" width="10" height="8" fill="#efe6d2" stroke="#6a5a40" stroke-width=".4"/><path d="M-5 -8 A5 4 0 0 1 5 -8Z" fill="#7a8aa0"/><path d="M0 -3 v3" stroke="#4a8ab0"/>':'<rect x="-5" y="-6" width="10" height="6" fill="#e8dcc0" stroke="#6a5a40" stroke-width=".4"/><path d="M-6 -6 L0 -10 L6 -6Z" fill="#a8452a"/>'}</g>`;});
 s+=yuruyenler(c,o);
 if(kis)s+=`<g class="kar">${Array.from({length:40},(_,i)=>`<circle cx="${(i*47)%360}" cy="${(i*29)%200}" r="${i%3?0.7:1.1}" fill="#fff" style="animation-delay:${(i%9)*0.5}s"/>`).join('')}</g>`;
 if(gece)s+=`<rect width="360" height="215" fill="#0a0820" opacity=".25" pointer-events="none"/>`;
 if(benim)s+=`<g><rect x="120" y="2" width="120" height="13" rx="3" fill="#f2c75c" opacity=".92"/><text x="180" y="11" text-anchor="middle" font-size="7" font-family="Georgia,serif" fill="#2a1d0e" font-weight="bold">👑 ${S.devlet?esc(S.devlet.ad):'Senin şehrin'}</text></g>`;
 /* etiketler */
 const etk=[['m_ibadet',180,24,mekanlar(c)[0].ad],['lord',305,150,sahipOf(c)==='oyuncu'?'Sarayın':'Saray'],...(mk?[[mk.k,52,150,mk.ad]]:[]),['han',40,203,'Han'],['tuccar',108,203,'Tüccar'],['pazar',180,203,'Pazar'],['demirci',252,203,'Demirci'],['atolye',320,203,'Atölye']];
 s+=etk.map(([b,x,y,t])=>`<g class="bina etiket" data-b="${b}"><rect x="${x-t.length*1.75-4}" y="${y-6.5}" width="${t.length*3.5+8}" height="9" rx="2" fill="#1a120a" opacity=".72"/><text x="${x}" y="${y}" text-anchor="middle" font-size="6.2" font-family="Georgia,serif" fill="#f2e6c8">${esc(t)}</text></g>`).join('');
 const tum=s.split('<g class="bina etiket"');const etkB=tum.length>1?'<g class="bina etiket"'+tum.slice(1).join('<g class="bina etiket"'):'';
 return `<svg viewBox="0 0 360 215" preserveAspectRatio="xMidYMax slice" class="sehirsv"><defs>${boyaDefs('sv',360,215,{sc:2,vin:.45})}${sehirEvDefs()}</defs><g transform="translate(180 107.5) scale(1.018) translate(-180 -107.5)"><g filter="url(#svb)">${tum[0]}</g></g>${boyaUst('sv',360,215,{doku:.2})}${etkB}</svg>`;}
/* şehir özeti ve sekmeler */
function sehirOzetHTML(c){const il=S.lordIliski[c]||0,E=CITY_EK[c];
 const oran=Object.keys(MALLAR).filter(g=>!MALLAR[g].ozel).map(g=>[g,fiyat(c,g)/MALLAR[g].b]).sort((a,b)=>a[1]-b[1]);
 const ucuz=oran.slice(0,3).map(([g])=>ik(g)+' '+MALLAR[g].ad).join(', '),pahali=oran.slice(-3).reverse().map(([g])=>ik(g)+' '+MALLAR[g].ad).join(', ');
 const isler=S.gorevler.filter(x=>x.sehir===c).length,kisi=(S.kisiler||[]).filter(x=>x.sehir===c&&!x.evli&&x.tanis).length,sahis=buradakiSahislar().length;
 return `<div class="ozetkart"><div class="ozr"><span>🏳 ${sahipAd(c)}</span><span>${MEVSIM_AD[mevsim()]} · ${tarih()}</span></div>
 <div class="ozr"><span>👤 ${E.unvan} ${E.lord}</span><span>ilişki <b style="color:${il>=30?'var(--green)':il<10?'var(--muted)':'var(--fg)'}">${il}</b></span></div>
 <div class="ozr ozmal"><span>▼ Ucuz: ${ucuz}</span></div><div class="ozr ozmal"><span>▲ Pahalı: ${pahali}</span></div>
 ${isler||kisi||sahis||(S.emlak||[]).some(e=>e.sehir===c)?`<div class="ozr ozikon">${isler?`<span>📜 ${isler} iş</span>`:''}${kisi?`<span>💬 ${kisi} tanıdık</span>`:''}${sahis?`<span>⭐ ${sahis} tarihî kişi</span>`:''}${(S.emlak||[]).filter(e=>e.sehir===c).length?`<span>🏡 ${(S.emlak||[]).filter(e=>e.sehir===c).length} mülk</span>`:''}</div>`:''}</div>`;}
const SEHIR_SEK=[['carsi','⚖ Çarşı'],['saray','🏛 Saray'],['mekan','🕌 Mekânlar'],['mulk','🏡 Mülk']];
/* ================= ADIM 29: MÜLKLER — ÇİFTLİK, MADEN, LİMAN, HAN, AT ÇİFTLİĞİ ================= */
const LIMANLI=c=>['liman','korfez','haliç'].includes((SEHIR_GORUNUM[c]||{}).tip)||['venedik','izmir','selanik','istanbul','napoli','cenova','marsilya','kefe','trabzon','zara','kandiye'].includes(c);
const TARIM_MAL=['bugday','arpa','uzum','zeytin','ipek','yun'];
const EMLAK_TUR={
 ciftlik:{ad:'Çiftlik',i:'🌾',b:6000,acik:'Köylülerden toprak alırsın. İlkbaharda ekersin, sonbaharda hasat ambarına girer. Kâhya tutarsan ekimi o yapar.',uygun:c=>KOYLER[c].some(([g])=>TARIM_MAL.includes(g)),urunler:c=>[...new Set(KOYLER[c].map(([g])=>g).filter(g=>TARIM_MAL.includes(g)).concat(['bugday']))]},
 maden:{ad:'Maden ocağı',i:'⛏',b:12000,acik:'Ocak her hafta cevher çıkarır; işçi ücreti haftalık ödenir. Zanaatin verimi artırır.',uygun:c=>KOYLER[c].some(([g])=>['demir','tuz','komur'].includes(g))||['sofya','erzurum','viyana','prag','krakow','smolensk'].includes(c),urunler:c=>{const l=KOYLER[c].map(([g])=>g).filter(g=>['demir','tuz','komur'].includes(g));return l.length?[...new Set(l)]:['demir','komur'];}},
 liman:{ad:'İskele ve liman payı',i:'⚓',b:15000,acik:'Limandaki iskeleden haftalık gümrük payı alırsın; iskelen olan limanda gemi alıp deniz ticareti yaparsın.',uygun:c=>LIMANLI(c)},
 han:{ad:'Han',i:'🏚',b:8000,acik:'Han senin olur: yolculardan haftalık gelir; bu şehirde yoldaşlar %30 ucuz tutulur.',uygun:c=>true},
 hara:{ad:'At çiftliği (hara)',i:'🐎',b:10000,acik:'Tay yetiştirirsin; her ay binek atı ve yük beygiri doğar, ambara girer.',uygun:c=>KOYLER[c].some(([g])=>g==='at')||['kir','leh'].includes(SEHIR_KULTUR(c))||['edirne','belgrad','budin','erzurum','bagdat'].includes(c)}};
const emlakBedel=(t,c)=>Math.round(EMLAK_TUR[t].b*(0.7+CITY_EK[c].b*0.15)*(sahipOf(c)==='oyuncu'?0.7:1));
const emlakYukselt=e=>Math.round(EMLAK_TUR[e.tur].b*0.8*e.lvl);
const emlakBurada=(c,t)=>(S.emlak||[]).find(e=>e.sehir===c&&e.tur===t);
function emlakAl(t,c,urun){S.emlak=S.emlak||[];const T=EMLAK_TUR[t],f=emlakBedel(t,c);if(!T||!T.uygun(c)||emlakBurada(c,t)||S.para<f)return null;
 if(t!=='liman'&&t!=='han'&&T.urunler&&!T.urunler(c).includes(urun))urun=T.urunler(c)[0];
 S.para-=f;const e={id:'em'+S.gun+'_'+Math.floor(Math.random()*1e5),tur:t,sehir:c,lvl:1,urun,depo:{},top:0,ekildi:false,kahya:false,bas:S.gun};S.emlak.push(e);
 gunlukYaz(`${CITIES[c].ad}: ${T.ad} satın aldın.`);akisEkle(`🏡 ${S.ad}, ${ekle(CITIES[c].ad,'da')} ${T.ad.toLowerCase()} satın aldı.`,'oyuncu');
 return `${T.ad} artık senin (${f} akçe). ${t==='ciftlik'?(mevsim()==='ilkbahar'?'Tam ekim zamanı!':'İlkbaharda ekmeyi unutma.'):''}`;}
/* maden de han ve liman gibi: haftalık değer bedelin onda biri + ücret; dörtten çok mülkte aynı fren */
function madenVerim(e){const n=(S.emlak||[]).length,k=n>4?1/(1+0.12*(n-4)):1,ust=(EMLAK_TUR.maden.b*(0.7+CITY_EK[e.sehir].b*0.15)*0.1+100)*e.lvl/MALLAR[e.urun].b;
 return Math.max(1,Math.round(Math.min((6+e.lvl*5)*10,ust)*(1+S.beceri.zanaat/1000)*k));}
function depoEkle(e,g,n){e.depo[g]=(e.depo[g]||0)+n;}
function emlakGun(){const L=S.emlak||[];if(!L.length)return;const d=(S.gun+75)%365,hafta=S.gun%7===0,ay=S.gun%30===0;let gelir=0,rap=[];
 L.forEach(e=>{const c=e.sehir;if(e.tur==='ciftlik'){
   if(!e.ekildi&&e.kahya&&d>=59&&d<151){const t=Math.round(emlakTohum(e));if(S.para>=t){S.para-=t;e.ekildi=true;rap.push(`${CITIES[c].ad} çiftliğini kâhyan ekti (${t} akçe tohum)`);}}
   if(d===243&&e.ekildi){const n=Math.round(18000*e.lvl*(1+S.beceri.zanaat/2000)/MALLAR[e.urun].b);depoEkle(e,e.urun,n);e.ekildi=false;rap.push(`${CITIES[c].ad} çiftliğinde hasat: ${n} ${MALLAR[e.urun].ad.toLowerCase()} ambara girdi`);toast(`🌾 Hasat: ${n} ${MALLAR[e.urun].ad.toLowerCase()}`);}}
  else if(hafta&&e.tur==='maden'){const n=madenVerim(e),u=Math.min(Math.max(0,S.para),100*e.lvl);S.para-=u;gelir-=u;depoEkle(e,e.urun,n);}
  else if(hafta&&e.tur==='liman'){const g=Math.round(emlakBedel('liman',c)*0.1*e.lvl*(1+S.beceri.ticaret/1000)*ticSans());S.para+=g;gelir+=g;e.top+=g;}
  else if(hafta&&e.tur==='han'){const g=Math.round(emlakBedel('han',c)*0.1*e.lvl*ticSans());S.para+=g;gelir+=g;e.top+=g;}
  else if(ay&&e.tur==='hara'){depoEkle(e,'binek',e.lvl*5);depoEkle(e,'at',e.lvl*5);rap.push(`${CITIES[c].ad} harasında ${e.lvl*5} tay büyüdü`);}});
 if(hafta&&(gelir||rap.length)){S.raporlar.unshift({gun:S.gun,m:`🏡 Mülkler: ${gelir?isaret(gelir)+' akçe':''}${rap.length?(gelir?' · ':'')+rap.join(' · '):''}`});S.raporlar=S.raporlar.slice(0,14);}
 else if(rap.length){S.raporlar.unshift({gun:S.gun,m:'🏡 '+rap.join(' · ')});S.raporlar=S.raporlar.slice(0,14);}}
const emlakTohum=e=>Math.round(1800*e.lvl/12*10);
function emlakSat(e,g,n){const c=S.sehir;if(e.sehir!==c)return null;n=Math.min(n,e.depo[g]||0);if(n<=0)return null;let top=0;for(let i=0;i<n;i++){top+=satis1(c,g);S.pazar[c][g]=(S.pazar[c][g]||0)+1;}S.para+=top;e.depo[g]-=n;e.top+=top;return `Ambardan ${n} ${MALLAR[g].ad.toLowerCase()} ${top} akçeye satıldı.`;}
function emlakAl2Stok(e,g,n){n=Math.min(n,e.depo[g]||0);if(n<=0||e.sehir!==S.sehir)return null;e.depo[g]-=n;S.stok[g]=(S.stok[g]||0)+n;return `Ambardan ${n} ${MALLAR[g].ad.toLowerCase()} yüklendi.`;}
function emlakSehirHTML(c){const mesgul=!!S.aktif,dis=mesgul?'disabled':'';S.emlak=S.emlak||[];let h='';
 const sahip=S.emlak.filter(e=>e.sehir===c);
 h+=sahip.map(e=>{const T=EMLAK_TUR[e.tur],dep=Object.keys(e.depo).filter(g=>e.depo[g]>0),mv=mevsim();
  let durum='';if(e.tur==='ciftlik')durum=`${ik(e.urun)} ${MALLAR[e.urun].ad} · ${e.ekildi?'🌱 ekili, sonbaharda hasat':mv==='ilkbahar'?'⚠ ekim zamanı!':'boş tarla; ilkbaharda ekilir'}${e.kahya?' · kâhya var':''}`;
  else if(e.tur==='maden')durum=`${ik(e.urun)} haftada ≈${madenVerim(e)} ${MALLAR[e.urun].ad.toLowerCase()} (≈${fmt(madenVerim(e)*satis1(c,e.urun))} akçe) · işçi ücreti haftada ${100*e.lvl}`;
  else if(e.tur==='liman')durum=`haftalık gümrük payı ortalama ≈${Math.round(emlakBedel('liman',c)*0.1*e.lvl*(1+S.beceri.ticaret/1000))} akçe (haftadan haftaya değişir)`;
  else if(e.tur==='han')durum=`haftalık gelir ortalama ≈${Math.round(emlakBedel('han',c)*0.1*e.lvl)} akçe (haftadan haftaya değişir) · yoldaşlar %30 ucuz`;
  else durum=`her ay ${e.lvl*5} binek atı ve ${e.lvl*5} yük beygiri`;
  return `<div class="emlakkart"><div class="ekbas"><b>${T.i} ${T.ad}</b><span class="note">seviye ${e.lvl}/3 · toplam ${isaret(e.top)} akçe</span></div><p class="note">${durum}</p>
  ${dep.length?`<div class="depo">${dep.map(g=>`<span>${ik(g)} ${e.depo[g]} ${MALLAR[g].ad.toLowerCase()} <button class="mini" data-a="emSat" data-id="${e.id}" data-g="${g}" ${dis}>Sat · ${satis1(c,g)*Math.min(e.depo[g],1)}/ad</button><button class="mini" data-a="emYukle" data-id="${e.id}" data-g="${g}" ${dis}>Yükle</button></span>`).join('')}</div>`:''}
  <div class="ebt">${e.tur==='ciftlik'&&!e.ekildi&&mv==='ilkbahar'?`<button class="mini" data-a="emEk" data-id="${e.id}" ${S.para>=emlakTohum(e)&&!mesgul?'':'disabled'}>🌱 Ek · ${emlakTohum(e)} akçe</button>`:''}${e.tur==='ciftlik'&&!e.kahya?`<button class="mini" data-a="emKahya" data-id="${e.id}" ${S.para>=150&&!mesgul?'':'disabled'}>Kâhya tut · 150</button>`:''}${e.tur==='ciftlik'&&!e.ekildi?EMLAK_TUR.ciftlik.urunler(c).filter(g=>g!==e.urun).map(g=>`<button class="mini" data-a="emUrun" data-id="${e.id}" data-g="${g}">${ik(g)} ${MALLAR[g].ad} ek</button>`).join(''):''}${e.lvl<3?`<button class="mini" data-a="emYuk" data-id="${e.id}" ${S.para>=emlakYukselt(e)&&!mesgul?'':'disabled'}>⬆ Geliştir · ${emlakYukselt(e)}</button>`:''}${e.tur==='liman'?`<button class="mini" data-a="gemiAl" ${S.para>=15000&&nam()>=1&&(S.kervanlar||[]).length<kervanMax()&&!mesgul?'':'disabled'}>⛵ Gemi al · 15000</button>`:''}<button class="mini" data-a="emSatis" data-id="${e.id}" ${dis}>Mülkü sat · ${Math.round(emlakBedel(e.tur,c)*0.6*e.lvl)}</button></div></div>`;}).join('');
 const al=Object.keys(EMLAK_TUR).filter(t=>EMLAK_TUR[t].uygun(c)&&!emlakBurada(c,t));
 h+=al.length?`<h5 class="tgrup">Satın alınabilir</h5><div class="chips tilegrid">`+al.map(t=>{const T=EMLAK_TUR[t],f=emlakBedel(t,c);const ur=T.urunler?T.urunler(c):null;
  return `<button class="chip" data-a="emAl" data-k="${t}" data-u="${ur?ur[0]:''}" ${S.para>=f&&!mesgul?'':'disabled'}>${T.i} ${T.ad} · ${fmt(f)}<small>${T.acik}${ur?` Ürün: ${ur.map(g=>MALLAR[g].ad).join(', ')}.`:''}</small></button>`;}).join('')+'</div>':'';
 return `<div class="sec"><h4>🏡 ${CITIES[c].ad} mülklerin</h4><p class="note">Savaşmadan zenginleşmenin yolu: toprak, ocak, liman ve han. Ürünler mülkün ambarına girer; şehirdeyken satar ya da yüklersin. ${MEVSIM_AD[mevsim()]} mevsimindesin.</p></div>${h||'<p class="note">Bu şehirde alınabilecek mülk yok.</p>'}`;}
function emlakListeHTML(){const L=S.emlak||[];if(!L.length)return '';return `<h4>🏡 Mülklerin (${L.length})</h4>${L.map(e=>`<p class="note">${EMLAK_TUR[e.tur].i} ${EMLAK_TUR[e.tur].ad} · ${CITIES[e.sehir].ad} · sv ${e.lvl} · kazanç ${isaret(e.top)}${Object.keys(e.depo).some(g=>e.depo[g]>0)?' · ambarda: '+Object.keys(e.depo).filter(g=>e.depo[g]>0).map(g=>e.depo[g]+' '+MALLAR[g].ad.toLowerCase()).join(', '):''}</p>`).join('')}`;}
function gemiAl(){const c=S.sehir;if(!emlakBurada(c,'liman')||S.para<15000||nam()<1||(S.kervanlar||[]).length>=kervanMax())return null;S.para-=15000;S.kervanlar=S.kervanlar||[];const ad=rnd(kulIsim(c).t);
 const kv={id:'gm'+S.gun+'_'+Math.floor(Math.random()*1e5),ad,ev:c,muh:15,from:c,top:0,sefer:0,bas:S.gun,gemi:true};kervanHedef(kv);S.kervanlar.push(kv);gunlukYaz(`${CITIES[c].ad} iskelesinde bir kalyon aldın; kaptanı ${ad}.`);
 return `${ad} kaptanlığında bir kalyon denize açıldı. Deniz ticareti kervandan kârlıdır ama korsan riski taşır.`;}

/* ================= ADIM 30: İLTİZAM, SARRAFLIK, VAKIF, ZAFER YOLLARI, ZORLUK ================= */
/* ---- zorluk ---- */
const ZORLUK={kolay:{ad:'Kolay',i:'🌱',itibar:1.5,dusman:0.8,marj:0.7,risk:0.6,m:'İtibar hızlı gelir, düşmanlar zayıf, pazar dostça.'},normal:{ad:'Normal',i:'⚖',itibar:1,dusman:1,marj:1,risk:1,m:'Tasarlandığı gibi.'},zor:{ad:'Zor',i:'🔥',itibar:0.75,dusman:1.2,marj:1.25,risk:1.4,m:'İtibar yavaş, düşmanlar kalabalık, tüccarlar açgözlü.'},efsane:{ad:'Efsane',i:'💀',itibar:0.55,dusman:1.4,marj:1.5,risk:1.8,m:'Gerçek bir 16. yüzyıl: acımasız ve yavaş.'}};
const Z=()=>ZORLUK[(S&&S.zorluk)||'normal']||ZORLUK.normal;
/* ---- iltizam: bir şehrin bir yıllık vergisini peşin satın al ---- */
const iltizamBedel=c=>Math.round(CITY_EK[c].b*1400*(1+Math.max(0,yilNow()-(S.yil0||1550))/60));
/* iltizamGun() ile aynı oran; kuraklık/isyan (≈%5,5) ve tahsildar kaçağı (bedelin ≈%18'i) düşülmüş */
const iltizamBeklenen=f=>Math.round(f*(1.5*(0.98+S.beceri.siyaset/900+S.beceri.ticaret/2500)/Z().risk**0.25*0.945-0.18));
function iltizamUygun(c){return ['osm','saf','kir'].includes(sahipOf(c))&&sahipOf(c)!=='oyuncu';}
function iltizamAl(c){S.iltizam=S.iltizam||[];if(!iltizamUygun(c)||S.iltizam.some(x=>x.sehir===c)||nam()<1)return null;const f=iltizamBedel(c);if(S.para<f)return null;
 S.para-=f;S.iltizam.push({sehir:c,bedel:f,bas:S.gun,top:0,sahip:sahipOf(c)});kazan('siyaset',10);gunlukYaz(`${CITIES[c].ad} iltizamını ${f} akçeye aldın.`);
 return `Kadı huzurunda mukataa defterine adın yazıldı: ${ekle(CITIES[c].ad,'in')} bir yıllık vergisi senin. Mültezimler her hafta toplayıp getirecek.`;}
function iltizamGun(){const L=S.iltizam||[];if(!L.length||S.gun%7)return;let top=0;
 for(let i=L.length-1;i>=0;i--){const I=L[i];if(sahipOf(I.sehir)!==I.sahip){L.splice(i,1);const m=`📜 ${CITIES[I.sehir].ad} el değiştirdi; iltizamın geçersiz kaldı.`;gunlukYaz(m);toast(m);continue;}
  const sok=(S.sok||[]).some(s=>s.c===I.sehir&&s.g==='bugday');const g=Math.round(I.bedel/52*1.5*(0.98+S.beceri.siyaset/900+S.beceri.ticaret/2500)*(sok?0.6:1)/Z().risk**0.25);S.para+=g;I.top+=g;top+=g;
  if(S.gun-I.bas>=364){L.splice(i,1);const m=`📜 ${CITIES[I.sehir].ad} iltizamı bitti: ${I.bedel} akçe verdin, ${I.top} akçe topladın (${isaret(I.top-I.bedel)}).`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});}}
 if(top){S.raporlar.unshift({gun:S.gun,m:`📜 İltizam tahsilatı: +${top} akçe`});S.raporlar=S.raporlar.slice(0,14);}}
/* ---- sarraflık: lordlara faizle borç ---- */
const faizOrani=()=>0.12+S.beceri.ticaret/2500;
function borcVer(c,n){S.alacak=S.alacak||[];if(sahipOf(c)==='oyuncu'||S.para<n||S.alacak.some(a=>a.sehir===c)||(S.lordIliski[c]||0)<10)return null;
 S.para-=n;S.alacak.push({sehir:c,lord:CITY_EK[c].lord,ana:n,faiz:Math.round(n*faizOrani()),vade:S.gun+90});S.lordIliski[c]=clamp((S.lordIliski[c]||0)+6,0,100);kazan('ticaret',6);
 return `${CITY_EK[c].unvan} ${CITY_EK[c].lord} ${n} akçeyi aldı; 90 gün sonra ${n+Math.round(n*faizOrani())} akçe olarak geri ödeyecek. "Bu iyiliği unutmam."`;}
function alacakGun(){const L=S.alacak||[];for(let i=L.length-1;i>=0;i--){const A=L[i];if(S.gun<A.vade)continue;L.splice(i,1);
 const ayni=CITY_EK[A.sehir].lord===A.lord&&sahipOf(A.sehir)!=='oyuncu';
 if(ayni){S.para+=A.ana+A.faiz;itibarEkle(Math.max(1,Math.round(8/namBolen())));const m=`💰 ${A.lord} borcunu ödedi: ${A.ana+A.faiz} akçe (faiz ${A.faiz}).`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m);}
 else{const g=Math.round(A.ana*0.5);S.para+=g;const m=`💸 ${A.lord} artık ${CITIES[A.sehir].ad} lordu değil; mirasçılar borcun ancak yarısını (${g} akçe) ödedi.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});}}}
function sarrafChipHTML(c){if(sahipOf(c)==='oyuncu')return '';const mesgul=!!S.aktif,il=S.lordIliski[c]||0,var_=(S.alacak||[]).find(a=>a.sehir===c);
 let h=var_?`<p class="note">💰 ${var_.lord} sana ${var_.ana+var_.faiz} akçe borçlu; vade ${var_.vade-S.gun} gün sonra.</p>`:[500,1500,4000].map(n=>`<button class="chip" data-a="borcVer" data-n="${n}" ${S.para>=n&&il>=10&&!mesgul?'':'disabled'}>💰 Lorda ${n} akçe borç ver<small>${il<10?'Lord seni tanımıyor (ilişki 10 gerek).':`90 gün sonra %${Math.round(faizOrani()*100)} faizle döner; ilişki +6. Lord ölür ya da şehir düşerse yarısı döner.`}</small></button>`).join('');
 if(iltizamUygun(c)){const I=(S.iltizam||[]).find(x=>x.sehir===c),f=iltizamBedel(c);h+=I?`<p class="note">📜 İltizam sende: ${364-(S.gun-I.bas)} gün kaldı, şimdiye dek ${I.top}/${I.bedel} akçe toplandı.</p>`:`<button class="chip" data-a="iltizam" ${S.para>=f&&nam()>=1&&!mesgul?'':'disabled'}>📜 Şehrin iltizamını al · ${f} akçe<small>Bir yıllık vergiyi peşin alırsın, mültezimler her hafta toplar. Siyaset ve ticaret becerin kârı belirler (krizler dahil yıllık ortalama ≈${iltizamBeklenen(f)}). Veba ya da şehir el değiştirirse zarar edersin.${nam()<1?' Nam Tanınan gerek.':''}</small></button>`;}
 return h;}
/* ---- vakıf eserleri ---- */
const VAKIF={cesme:{ad:'Çeşme',b:300,it:20,h:2},kopru:{ad:'Köprü',b:900,it:60,h:3},medrese:{ad:'Medrese',b:2000,it:140,h:4},imaret:{ad:'İmaret (aşevi)',b:2500,it:180,h:6},cami:{ad:'Cami / kilise',b:5000,it:400,h:8},
 /* 162: geç oyun için büyük hayır eserleri (100 yıllık simülasyonda paranın harcanacak yeri azdı) */
 hamam:{ad:'Hamam',b:15000,it:900,h:10},kervansaray:{ad:'Kervansaray',b:40000,it:2000,h:14},kulliye:{ad:'Külliye',b:120000,it:6000,h:30,sart:'cami'}};
function vakifKur(c,k){S.vakif=S.vakif||{};const V=VAKIF[k];if(!V||S.para<V.b)return null;S.vakif[c]=S.vakif[c]||[];if(S.vakif[c].includes(k))return null;if(V.sart&&!S.vakif[c].includes(V.sart)){toast(`Önce bu şehirde ${VAKIF[V.sart].ad} yaptırmalısın.`);return null;}
 S.para-=V.b;S.vakif[c].push(k);itibarEkle(Math.round(V.it/Math.sqrt(namBolen())));if(S.mulk&&S.mulk[c])S.mulk[c].huzur=clamp(S.mulk[c].huzur+V.h*3,0,100);S.lordIliski[c]=clamp((S.lordIliski[c]||0)+V.h,0,100);
 const m=`🏛 ${S.ad}, ${ekle(CITIES[c].ad,'da')} bir ${V.ad.toLowerCase()} yaptırdı; halk dualar ediyor.`;akisEkle(m,'oyuncu');gunlukYaz(m);hikayeKontrol();zaferKontrol();return m;}
function vakifGun(){if(S.gun%30||!S.vakif)return;let n=0;Object.keys(S.vakif).forEach(c=>S.vakif[c].forEach(k=>{n+=VAKIF[k].h;if(S.mulk&&S.mulk[c])S.mulk[c].huzur=clamp(S.mulk[c].huzur+1,0,100);}));if(n)itibarEkle(Math.max(1,Math.round(n/namBolen())));}
function vakifHTML(c){const mesgul=!!S.aktif,var_=(S.vakif&&S.vakif[c])||[];
 return `<div class="sec"><h4>🏛 Vakıf eserleri</h4><p class="note">Hayır için yaptırdığın eserler kalıcıdır: bir kerelik büyük itibar, her ay biraz daha; şehrin huzuru ve lordla ilişkin artar. Şehir görünümünde de durur.${var_.length?' Burada yaptırdıkların: '+var_.map(k=>VAKIF[k].ad).join(', ')+'.':''}</p></div><div class="chips tilegrid">${Object.keys(VAKIF).filter(k=>!var_.includes(k)).map(k=>`<button class="chip" data-a="vakif" data-k="${k}" ${S.para>=VAKIF[k].b&&!mesgul&&!(VAKIF[k].sart&&!var_.includes(VAKIF[k].sart))?'':'disabled'}>🏛 ${VAKIF[k].ad} · ${fmt(VAKIF[k].b)}<small>${VAKIF[k].sart&&!var_.includes(VAKIF[k].sart)?'Önce '+VAKIF[VAKIF[k].sart].ad+' yaptır. ':''}İtibar +${Math.round(VAKIF[k].it/Math.sqrt(namBolen()))}, her ay +${VAKIF[k].h}.</small></button>`).join('')}</div>`;}
/* ---- servet ve zafer yolları ---- */
function servet(){let t=S.para;Object.values((S.banka&&S.banka.mev)||{}).forEach(h=>t+=(h&&+h.t)||0);(S.emlak||[]).forEach(e=>t+=emlakBedel(e.tur,e.sehir)*e.lvl*0.6);(S.kervanlar||[]).forEach(k=>t+=KERVAN_BEDEL*0.6);S.atolyeler.forEach(()=>t+=400);Object.keys(S.vakif||{}).forEach(c=>S.vakif[c].forEach(k=>t+=VAKIF[k].b*0.5));(S.alacak||[]).forEach(a=>t+=a.ana);Object.values((S.tf156&&S.tf156.kr)||{}).forEach(k=>t+=k.borc*0.7);mulkler().forEach(c=>t+=CITY_EK[c].b*3000);return Math.round(t);}
const ZAFER_SERVET_T={kolay:200000,normal:600000,zor:1000000,efsane:2000000};const ZS=()=>ZAFER_SERVET_T[(S&&S.zorluk)||'normal']||600000;
function vezirUygun(c){return sahipOf(c)!=='oyuncu'&&CITY_EK[c].b>=3&&S.hizmet&&sahipOf(S.hizmet.lord)===sahipOf(c)&&S.hizmet.tur!=='parali';}
function vezirSart(c){const il=S.lordIliski[c]||0;return {siyaset:S.beceri.siyaset>=500,nam:nam()>=4,iliski:il>=80,vakif:Object.values(S.vakif||{}).reduce((a,l)=>a+l.length,0)>=3};}
function zaferKontrol(){if(!S)return;S.zaferler=S.zaferler||{};if(S.zaferler.fetih==null&&mulkler().length>=22)S.zaferler.fetih=S.gun;
 if(S.zaferler.servet==null&&servet()>=ZS()){S.zaferler.servet=S.gun;S.hikayeKart={baslik:'Ekonomik zafer · Dünyanın en zengini',satir:['Fuggerler sana borç için mektup yazıyor; Medicilerin kâtibi kapında bekliyor.',`Servetin ${fmt(servet())} akçeyi aştı. Krallar savaş açmadan önce senin keseni soruyor.`,'Rüyadaki yaşlı adam gülümsedi: “Kılıçla değil, terazinle aldın dünyayı.”'],odul:'🏆 Ekonomik zafer kazanıldı. Oynamaya devam edebilirsin.',dugme:'Devam et',son:true};}
 }
function vezirOl(c){const s=vezirSart(c);if(!vezirUygun(c)||!Object.values(s).every(Boolean))return null;S.zaferler=S.zaferler||{};S.zaferler.siyaset=S.gun;S.vezir={sehir:c,gun:S.gun};
 const f=KUL_AD[sahipOf(c)];itibarEkle(500);S.hikayeKart={baslik:'Siyasi zafer · '+({osm:'Sadrazam',saf:'Vekil-i saltanat',mos:'Boyar dumasının başı',alm:'İmparatorluk şansölyesi',fra:'Kralın baş danışmanı',leh:'Büyük kansler',ven:'Doge',ita:'Dükalığın naibi',kir:'Kalgay'}[sahipOf(c)]||'Başvezir'),satir:[`${CITY_EK[c].unvan} ${CITY_EK[c].lord} seni divana çağırdı. ${f} hükümdarı mührü senin eline verdi.`,'Artık savaşlar senin kaleminle açılıp kapanacak; tahtın gölgesi sensin.','Rüyadaki yaşlı adam fısıldadı: “Tahta oturmadın; ama taht senin gölgende duruyor.”'],odul:'🏆 Siyasi zafer kazanıldı. Oynamaya devam edebilirsin.',dugme:'Devam et',son:true};
 akisEkle(`🏛 ${S.ad} ${f} devletinin en yüksek makamına getirildi!`,'oyuncu');return 'Mühür artık sende.';}
function vezirChipHTML(c){if(!vezirUygun(c)||(S.zaferler||{}).siyaset)return '';const s=vezirSart(c),ok=Object.values(s).every(Boolean);
 return `<button class="chip savasac" data-a="vezirOl" ${ok&&!S.aktif?'':'disabled'}>🏛 Devletin en yüksek makamına aday ol<small>Siyaset 500 ${s.siyaset?'✓':'✗'} · nam Şanlı ${s.nam?'✓':'✗'} · lordla ilişki 80 ${s.iliski?'✓':'✗'} · 3 vakıf eseri ${s.vakif?'✓':'✗'}</small></button>`;}
function zaferYollariHTML(){const z=S.zaferler||{},n=mulkler().length,sv=servet(),cap=Object.keys(CITIES).filter(c=>CITY_EK[c].b>=3);
 return `<h4>🏆 Zafer yolları</h4><p class="note">Oyunu üç yoldan kazanabilirsin; biri yeter, istersen hepsini dene.</p>
 ${statSatir('⚔ Fetih: 22 şehir',n,22,'#b3261e')}${z.fetih?'<p class="note">✅ Kazanıldı</p>':''}
 ${statSatir('💰 Servet: '+fmt(ZS())+' akçe',sv,ZS(),'#e8c25a')}${z.servet?'<p class="note">✅ Kazanıldı</p>':`<p class="note">Servetin: para + mülkler + kervanlar + atölyeler + vakıflar + alacaklar + şehirler ≈ ${fmt(sv)} akçe.</p>`}
 <div class="sk"><span>🏛 Siyaset: başvezirlik</span><span class="bar"><i style="width:${Math.min(100,S.beceri.siyaset/5)}%;background:#6a8ad0"></i></span><b>${z.siyaset?'✓':S.beceri.siyaset}</b></div><p class="note">${z.siyaset?'✅ Kazanıldı':`Bir büyük devletin hizmetine (tımar ya da vasallık) gir; o devletin büyük bir şehrinde bankaya uğrayıp aday ol. Şartlar: siyaset 500, nam Şanlı, lordla ilişki 80, 3 vakıf eseri.`}</p>`;}

/* ================= ADIM 31: GİRİŞ EKRANI, AYARLAR, TEMALAR ================= */
const TEMALAR=[['','Siyah-Altın','#070605','#d4a84b'],['yumusak','Yumuşak','#1a1b1e','#d9b56a'],['parsomen','Parşömen','#f4ecd8','#8a6a1f'],['lale','Lale Devri','#0f1a14','#d84a5a'],['venedik','Venedik Kızılı','#1c0a0c','#e8c25a'],['gece','Gece Mavisi','#0a1020','#7ab4ec'],['cini','İznik Çinisi','#f2f6f8','#1f7a9a'],['bozkir','Bozkır','#1e1810','#c88a4a']];
function ayarla(){const d=document.documentElement;d.style.setProperty('--z',[.9,1,1.12,1.25][CFG.fs]||1);const v=(TEMALAR[CFG.sk]||TEMALAR[0])[0];if(v)d.dataset.skin=v;else delete d.dataset.skin;if(CFG.az)d.dataset.az='1';else delete d.dataset.az;}
function ayarlarHTML(oyunda){return `<label>Yazı boyutu</label><div class="seg">${['A−','A','A+','A++'].map((x,i)=>`<button class="${CFG.fs===i?'on':''}" data-a="fs" data-i="${i}">${x}</button>`).join('')}</div>
 <label>Tema</label><div class="temagrid">${TEMALAR.map(([k,ad,bg,ac],i)=>`<button class="tema ${CFG.sk===i?'on':''}" data-a="sk" data-i="${i}" style="background:${bg};color:${ac};border-color:${CFG.sk===i?ac:'transparent'}"><i style="background:${ac}"></i>${ad}</button>`).join('')}</div>
 <label>Zorluk${oyunda?' (bu oyun)':' (yeni oyunlar için)'}</label><div class="zorgrid">${Object.keys(ZORLUK).map(k=>{const on=oyunda?(S.zorluk||'normal')===k:(CFG.zorluk||'normal')===k;return `<button class="chip ${on?'on':''}" data-a="zorlukSet" data-k="${k}">${ZORLUK[k].i} ${ZORLUK[k].ad}<small>${ZORLUK[k].m}</small></button>`;}).join('')}</div>
 <label>Hareket</label><div class="seg"><button class="${CFG.az?'':'on'}" data-a="azSet" data-v="0">Animasyonlar açık</button><button class="${CFG.az?'on':''}" data-a="azSet" data-v="1">Azalt (pil dostu)</button></div>
 <label>Özellikler</label><div class="seg"><button class="${CFG.hepsiAcik?'':'on'}" data-a="hepsiAcik" data-v="0">Kademeli açılsın (önerilen)</button><button class="${CFG.hepsiAcik?'on':''}" data-a="hepsiAcik" data-v="1">Hepsi baştan açık</button></div>`;}
function ekranBaslangic(){const kay=yukle(),sk=UI.girisSek||'ana',yd=yedekBilgi();let ic='';
 if(sk==='ana')ic=`<p class="gslogan">1500'ler dünyası. Kimsesiz bir yetimden tahtın gölgesine.</p>
  <button class="go" data-a="yeni">⚔ Yeni hayat <small>${ZORLUK[CFG.zorluk||'normal'].i} ${ZORLUK[CFG.zorluk||'normal'].ad}</small></button>
  ${kay?`<button class="alt" data-a="devam">⏵ Devam et · ${esc(kay.ad)}<small> ${kay.gun}. gün · ${ZORLUK[kay.zorluk||'normal'].ad}</small></button>`:''}<p class="note bulutnot">${bulutDurumHTML()}</p>
  ${yd&&(!kay||yd.gun!==kay.gun)?`<button class="alt" data-a="yedekYukle">♻ Otomatik yedekten dön · ${esc(yd.ad)}, ${yd.gun}. gün</button>`:''}
  <button class="alt" data-a="girisKod">📥 Kayıt kodu yükle</button>
  ${UI.girisKod?`<textarea id="kayitGir" class="kodalan" placeholder="TG1:..."></textarea><button class="go" data-a="kayitIceYukle">Yükle</button>`:''}`;
 else if(sk==='ayar')ic=ayarlarHTML(false);
 else if(sk==='nasil')ic=`<div class="nasil"><p>⚔ <b>Yolun senin:</b> savaşla şehir fethet, ticaretle dünyanın en zengini ol ya da siyasetle bir devletin başvezirliğine yüksel.</p><p>🗺 <b>Dünya:</b> 62 şehir, 9 medeniyet. Haritada şehirlere, köylere, kamplara dokun; yola çık.</p><p>🏙 <b>Şehirde:</b> Çarşı (pazar, tüccar, demirci), Saray (lord, tarihî kişiler, borç, iltizam), Mekânlar (han, ibadethane, hamam, eğlence), Mülk (çiftlik, maden, liman, han, hara, vakıf).</p><p>🛡 <b>Ordu:</b> köylerden ve lordlardan asker topla, savaşta tecrübe kazandır, terfi ettir. Başkent köylerinde seçkin askerler çıkar.</p><p>🐪 <b>Gelir:</b> kervan, gemi, atölye, çiftlik, maden, iltizam, faizle borç.</p><p>📜 <b>Defter:</b> rehber, görevler, zafer yolları. Takıldığında “🧭 Ne nerede?” bölümüne bak.</p><p>💾 <b>Kayıt:</b> oyun kendiliğinden kaydeder ve 10 günde bir yedek alır; ☰ menüsünden kodla başka cihaza taşırsın.</p></div>`;
 else ic=`<div class="nasil"><p><b>The Last Heir</b> — 16. yüzyıl dünyasında geçen, Mount & Blade: Bannerlord'dan esinlenen bir yazı-strateji oyunu.</p><p>Tarih 1550'de başlar; Şehzade Mustafa, Mimar Sinan, Michelangelo, Nostradamus, IV. İvan gibi dönemin insanlarıyla karşılaşırsın. Olaylar 1600'e kadar gerçek tarihe göre akar.</p><p class="note">Kayıtlar yalnız bu cihazın tarayıcısında durur; önemli ilerlemeyi kodla yedekle.</p></div>`;
 return `<div class="giris">${girisSvg()}<div class="gbaslik"><div class="crest">✦ ❖ ✦</div><h1>The Last Heir</h1><div class="gyil">Anno Domini MDL · H. 957</div></div>
 <div class="gkart"><div class="seg wrap gsek">${[['ana','⚜ Oyun'],['ayar','⚙ Ayarlar'],['nasil','📖 Nasıl oynanır'],['hakkinda','✦ Hakkında']].map(([k,a])=>`<button class="${sk===k?'on':''}" data-a="girisSek" data-k="${k}">${a}</button>`).join('')}</div>${ic}</div></div>`;}
function menuAc(){const o=$('#ov');$('#ovt').textContent='Menü';const oyunda=S&&S.ekran==='oyun';
 $('#ovc').innerHTML=ayarlarHTML(oyunda)+(oyunda?`<label>Oyun</label><button class="alt" data-a="kaydetBtn">💾 Kaydet</button><button class="alt" data-a="ogrTekrar">🎓 Öğreticiyi yeniden oyna</button>${kayitPanelHTML()}<button class="alt" data-a="anaMenu">🏠 Ana menü</button><button class="alt" style="border-color:var(--red);color:var(--red)" data-a="sifirla">${UI.silOnay?'Emin misin? Kayıt silinir':'↺ Yeni hayat (kaydı sil)'}</button>`:'');
 o.hidden=false;}
function itibarEkle(n){if(n<0)return;if(n>0)n=n*Z().itibar*(typeof ITIBAR_SERBEST!=='undefined'&&ITIBAR_SERBEST?1:1.15);S.itibar=Math.max(0,Math.round(S.itibar+n));if(n<0&&n<=-3&&typeof toast==='function'){try{toast('Nam kaybı: '+Math.round(-n));}catch(e){}}}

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

/* ================= DÜELLO v2 — tam ekran, adım adım, sol/sağ vuruş ve blok ================= */
const HAMLE2={
 sol:{m:'⟵ SOLDAN savuruyor!',k:'sal',dogru:'bsol',w:2.4},
 sag:{m:'SAĞDAN savuruyor! ⟶',k:'sal',dogru:'bsag',w:2.4},
 ust:{m:'⬇ TEPEDEN indiriyor!',k:'sal',dogru:'egil',w:1.4},
 gsol:{m:'Solunu kalkanla kapattı',k:'kor',acik:'vsag',w:1.5},
 gsag:{m:'Sağını kalkanla kapattı',k:'kor',acik:'vsol',w:1.5},
 acik:{m:'Nefes nefese… AÇIK verdi!',k:'acik',w:1}
};
const DUEL_BTN=[['bsol','🛡','Sol blok'],['egil','⬇','Eğil'],['bsag','🛡','Sağ blok'],['vsol','⚔','Sol vuruş'],['vsag','⚔','Sağ vuruş']];
let DUEL_T2=null,DUEL_A=null;
function duelloBaslat(o){const cm=100+zirh()*3,g=vurusGerek(o.ek||0);
 S.duello=Object.assign({can:cm,canMax:cm,kalan:g,gerek:g,tur:0,kayit:[],bitti:false},o);
 S.duello.sure=o.tip==='ogretici'?9:o.tip==='ogrreis'?6:Math.max(2.4,Math.round((o.sure||3.5)*1.05*10)/10);if(!['ogretici','ogrreis'].includes(o.tip)){S.duello.kalan+=1;S.duello.gerek+=1;if(silahsiz()){S.duello.kalan=Math.round(S.duello.kalan*3)+2;S.duello.gerek=S.duello.kalan;S.duello.silahsiz=true;}if(zirh()<3)S.duello.zirhsiz=true;}
 duelloTur();}
function duelloSec(){const d=S.duello;d.karsi=false;if(d.sonraki){const k=d.sonraki;d.sonraki=null;d.karsi=true;return k;}
 const L=Object.keys(HAMLE2);let t=L.reduce((a,k)=>a+HAMLE2[k].w,0)*Math.random();
 for(const k of L){t-=HAMLE2[k].w;if(t<=0)return k;}return 'sol';}
function duelloSaat(){clearTimeout(DUEL_T2);const d=S&&S.duello;if(!d||d.bitti||d.faz!=='sec')return;const t=d.tur;
 d.basla=Date.now();
 DUEL_T2=setTimeout(()=>{if(S&&S.duello&&!S.duello.bitti&&S.duello.tur===t&&S.duello.faz==='sec')duelloCevap(null);},d.sure*1000);}
function duelloTur(){const d=S.duello;if(!d||d.bitti)return;clearTimeout(DUEL_A);
 d.hamle=duelloSec();d.tur++;d.faz='sec';d.anim=null;duelloSaat();}
function duelloCevap(c){const d=S.duello;if(!d||d.bitti||d.faz!=='sec')return;clearTimeout(DUEL_T2);clearTimeout(DUEL_T);
 const H=HAMLE2[d.hamle]||HAMLE2.sol;
 const zor=!['ogretici','ogrreis'].includes(d.tip),tam0=Math.max(4,Math.round(d.hasar*(zor?1.3:1)*(d.zirhsiz?1.5:1)*(1-Math.min(0.4,zirh()/130)))),bekle=(c===null&&!d.girdi),tam=bekle?0:tam0;if(c!==null)d.girdi=1;
 let yedi=0,vur=0,m,anim='bos';
 const vurus=c==='vsol'||c==='vsag';
 if(H.k==='sal'){
  if(c===H.dogru&&c!=='egil'&&zor&&typeof blokTutar==='function'&&d.can>d.canMax*0.25&&Math.random()>blokTutar(d)){const kv=kalkanVar();yedi=Math.min(Math.round(tam*(kv?0.35:0.6)),Math.max(0,Math.floor(d.can-d.canMax*0.25)));/* 162: blok kırılması can götürür ama canı %25'in altına indiremez; doğru oynayan sırf kırılmadan ölmez */d.sonKir=true;m=kv?'💥 Blok kırıldı! Kalkanın sarsıldı, darbenin bir kısmı geçti.':'💥 Blok kırıldı! Boş kolla tutamadın, darbe geçti. Bir kalkan iyi olurdu.';anim='yedi';d.blokKir=(d.blokKir||0)+1;}
  else if(c===H.dogru){d.sonKir=false;m=c==='egil'?'Eğildin! Kılıç başının üstünden geçti; dengesi bozuldu.':'Darbeyi kalkanla karşıladın! Dengesi bozuldu.';d.sonraki=(!zor||Math.random()<0.6)?'acik':(Math.random()<0.5?'sol':'sag');if(d.sonraki!=='acik')m+=' Ama hemen toparlandı!';anim='blok';}
  else if(c===null){yedi=tam;m=bekle?'Rakip seni süzüyor; hazırlan, ilk hamleni yap!':`Geç kaldın! Darbe tam yerine indi.`;anim=bekle?'bos':'yedi';}
  else if(vurus){yedi=tam;if(Math.random()<(zor?0.25:0.4)){vur=1;m='Aynı anda vurdunuz! İkiniz de yara aldınız.';anim='takas';}else{m='Saldırırken açık verdin; onun kılıcı önce indi.';anim='yedi';}}
  else if(c==='egil'||(H.dogru==='egil'&&c!=='egil')){yedi=Math.round(tam*0.5);m=c==='egil'?'Eğildin ama kılıç yandan sıyırdı.':'Kalkanı kaldırdın ama tepeden gelen darbe yarı yarıya geçti.';anim='yedi';}
  else{yedi=tam;m='Yanlış tarafı kapattın! Darbe öbür yandan geldi.';anim='yedi';}
 }else if(H.k==='kor'){
  if(c===H.acik){vur=1;m='Açık tarafından vurdun! Darbe yerine oturdu.';anim='vur';}
  else if(vurus){yedi=Math.round(tam*0.4);m='Kılıcın kalkana çarptı; kısa bir karşılık yedin.';anim='blok';}
  else if(c===null){m='İkiniz de birbirinizi kolladınız.';}
  else{m='Bekledin; o da kalkanının ardında bekledi.';}
 }else{
  if(vurus&&zor&&!d.karsi&&typeof rakipBlok==='function'&&Math.random()<rakipBlok(d)){m='🛡 Rakip son anda kalkanını kaldırdı; darbeni karşıladı!';anim='blok';d.rBlok=(d.rBlok||0)+1;}
  else if(vurus){vur=d.karsi?1:2;m=d.karsi?'Dengesi bozukken vurdun! Darbe yerine oturdu.':'Açığı yakaladın! Ağır bir darbe indirdin.';anim='vur';}
  else{if(!d.karsi&&c!==null&&Math.random()<0.35){yedi=Math.round(tam*0.6);m='Beklerken nefeslendi ve ani bir hamleyle seni yakaladı!';anim='yedi';}else m=c===null?'Fırsatı kaçırdın; toparlandı.':'Fırsatı savunmada harcadın.';}
 }
 d.can=Math.max(0,d.can-yedi);d.kalan=Math.max(0,d.kalan-vur);
 d.anim={t:anim,yedi,vur,m,c,h:d.hamle,id:d.tur};d.faz='sonuc';
 d.kayit.unshift(m+(yedi?` (−${yedi} can)`:'')+(vur?` (${vur} darbe)`:''));d.kayit=d.kayit.slice(0,8);
 render();
 DUEL_A=setTimeout(()=>{const x=S&&S.duello;if(!x||x.bitti)return;
  if(x.kalan<=0)duelloBitir(true);else if(x.can<=0)duelloBitir(false);else duelloTur();render();},['ogretici','ogrreis'].includes(S.duello.tip)?2200:1700);}
function duelloTeslim(){const d=S.duello;if(!d||d.bitti)return;clearTimeout(DUEL_T2);clearTimeout(DUEL_A);d.kayit.unshift('Kılıcını yere bıraktın.');duelloBitir(false);kaydet();render();}
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(!S||!S.duello||S.duello.bitti)return;if(document.hidden)clearTimeout(DUEL_T2);else if(S.duello.faz==='sec'){duelloSaat();render();}else if(S.duello.faz==='sonuc'){duelloTur();render();}});

function rakipSVG(d){const h=d.faz==='sonuc'&&d.anim?d.anim.h:d.hamle;const r=tohum('rakip'+d.ad);
 const ten=['#e0b48c','#c99a72','#b07f58','#d8a983'][(r>>>0)%4],elb=['#a83a2e','#3a6a9a','#5a7a32','#7a4a8a','#9a6a2a'][(r>>>3)%5],sakal=['#2a1a10','#4a3020','#1a1a1a'][(r>>>5)%3];
 const kul=d.kul||(d.tip==='arena'?(S.sehir?SEHIR_KULTUR(S.sehir):'osm'):'osm');
 const basl=(kul==='osm'||kul==='saf')?`<path d="M118 82 Q150 40 182 82 Q186 94 150 92 Q114 94 118 82Z" fill="#ece4d0" stroke="#b8ab90" stroke-width="2"/><path d="M124 76 Q150 60 176 76" stroke="#c9bc9c" stroke-width="3" fill="none"/><circle cx="150" cy="58" r="5" fill="${elb}"/>`
  :(kul==='mos'||kul==='kir')?`<path d="M116 86 Q118 50 150 48 Q182 50 184 86Z" fill="#5a3a22"/><rect x="114" y="80" width="72" height="12" rx="6" fill="#3a2614"/>`
  :`<path d="M116 88 Q116 50 150 46 Q184 50 184 88 L176 90 Q150 80 124 90Z" fill="#9aa2aa" stroke="#5a6068" stroke-width="2"/><line x1="150" y1="46" x2="150" y2="88" stroke="#5a6068" stroke-width="3"/>`;
 const kilic=(x1,y1,x2,y2)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d8dde2" stroke-width="7" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
 const kol=(sx,sy,hx,hy)=>`<path d="M${sx} ${sy} Q${(sx+hx)/2+(hx<150?-10:10)} ${(sy+hy)/2} ${hx} ${hy}" stroke="${elb}" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="${hx}" cy="${hy}" r="10" fill="${ten}"/>`;
 const kalkan=(x)=>`<g><circle cx="${x}" cy="170" r="46" fill="#7a5a32" stroke="#c9a24a" stroke-width="6"/><circle cx="${x}" cy="170" r="12" fill="#c9a24a"/><circle cx="${x}" cy="170" r="30" fill="none" stroke="#5a3e1e" stroke-width="3"/></g>`;
 const _P=(DONEM.al().dovus.poz.rakip[h]||DONEM.al().dovus.poz.rakip.acik)({kilic,kol,kalkan});let kollar=_P.kollar||'',on=_P.on||'',arka=_P.arka||'',bas=_P.bas||0;
 const yuz=`<g transform="translate(0 ${bas}) rotate(${h==='acik'?8:0} 150 100)"><circle cx="150" cy="100" r="30" fill="${ten}"/><path d="M128 92 L142 96 M172 92 L158 96" stroke="#1a1008" stroke-width="3.5" stroke-linecap="round"/><circle cx="139" cy="101" r="3" fill="#1a1008"/><circle cx="161" cy="101" r="3" fill="#1a1008"/><path d="M134 116 Q150 108 166 116 Q160 132 150 134 Q140 132 134 116Z" fill="${sakal}"/>${h==='acik'?'<path d="M144 120 Q150 126 156 120" stroke="#5a1a10" stroke-width="3" fill="none"/><text x="196" y="80" font-size="22" fill="#cfe0f0">💨</text>':''}${basl}</g>`;
 const ok=HAMLE2[h]&&HAMLE2[h].k==='sal'?(h==='sol'?`<path class="dok" d="M60 160 L10 160 M10 160 L30 142 M10 160 L30 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:h==='sag'?`<path class="dok" d="M240 160 L290 160 M290 160 L270 142 M290 160 L270 178" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`:`<path class="dok" d="M150 -30 L150 10 M150 10 L132 -8 M150 10 L168 -8" stroke="#ff5a4a" stroke-width="8" stroke-linecap="round"/>`):'';
 return `<svg viewBox="0 -44 300 384" preserveAspectRatio="xMidYMid meet"><ellipse cx="150" cy="330" rx="90" ry="12" fill="#000" opacity=".35"/>${arka}
 <path d="M126 236 L112 326 L134 326 L148 244 M174 236 L188 326 L166 326 L152 244" fill="#6a5040" stroke="#1a1008" stroke-width="2"/><path d="M108 318 h30 v12 h-34Z M162 318 h30 l4 12 h-34Z" fill="#2a1a10"/><rect x="140" y="124" width="20" height="14" fill="${ten}"/>
 <path d="M112 134 Q150 122 188 134 L176 242 L124 242Z" fill="${elb}"/><path d="M124 210 L176 210 L177 222 L123 222Z" fill="#c9a24a"/><path d="M150 134 L150 210" stroke="#000" stroke-opacity=".2" stroke-width="3"/>
 ${kollar}${yuz}${on}${ok}</svg>`;}

function duelloHTML(){const d=S.duello;
 if(d.bitti)return `<div class="duelfs">${fsArka(fsDuel(d))}<div class="dsonuc ${d.zafer?'z':'y'}"><h2>${d.zafer?'⚔ Zafer!':'Yenilgi'}</h2><p class="dalt">${esc(d.ad)}</p>${scene('savas')}<p>${esc(d.sonMetin)}</p><div class="log">${d.kayit.slice(0,5).map(x=>`<p>${esc(x)}</p>`).join('')}</div><button class="go" data-a="duelloKapat">Devam et</button></div></div>`;
 const H=HAMLE2[d.hamle]||HAMLE2.sol,A=d.faz==='sonuc'?d.anim:null;
 const seg=Array.from({length:d.gerek},(_,i)=>`<i class="${i<d.kalan?'on':''}"></i>`).join('');
 const cp=d.can/d.canMax;
 const kalanSn=d.faz==='sec'&&d.basla?Math.max(0.3,d.sure-(Date.now()-d.basla)/1000):d.sure;
 const ust=A?`<div class="dmesaj ${A.t}">${esc(A.m)}</div>`:`<div class="dmesaj tel ${H.k}">${esc(H.m)}</div>`;
 const ipucu=A?'':H.k==='sal'?(H.dogru==='egil'?'Eğil!':'Doğru tarafı blokla!'):H.k==='kor'?'Açık tarafa vur!':'Şimdi vur!';
 return `<div class="duelfs">${fsArka(fsDuel(d))}
 <div class="dust"><div class="dad2">${esc(d.ad)}${d.silahsiz?' <small class="uyari">✊ silahsız</small>':''}${d.zirhsiz?' <small class="uyari">zırhsız</small>':''}</div><div class="dseg">${seg}</div><button class="dteslim" data-a="duelloTeslim">🏳 Teslim</button></div>
 ${ust}
 <div class="dsaat">${d.faz==='sec'?`<i style="animation-duration:${kalanSn}s" data-t="${d.tur}"></i>`:''}</div>
 <div class="dsahne ${A?'a-'+A.t:''}" data-k="${A?A.id:''}">${rakipSVG(d)}${A&&A.vur?`<b class="dsayi vur">−${A.vur} darbe</b>`:''}${A&&A.yedi?`<b class="dsayi yedi">−${A.yedi}</b>`:''}${A&&A.t==='blok'?'<b class="dkivilcim">✦</b>':''}${!A?`<span class="dipucu">${ipucu}</span>`:''}</div>
 <div class="dcan"><span>${esc(S.ad)}</span><span class="bar"><i style="width:${cp*100}%;background:${cp<0.35?'var(--red)':'var(--green)'}"></i></span><b>${d.can}</b></div>
 <div class="dbtn">${DUEL_BTN.map(([k,i,a])=>`<button class="${k[0]==='v'?'vur':'blk'} ${A&&A.c===k?'sec':''} ${!A&&d.tip==='ogretici'&&duelDogru(H,k)?'ipucu':''}" data-a="duello" data-k="${k}" ${A?'disabled':''}><b>${i}</b>${a}</button>`).join('')}</div>
 <p class="dnot">Sol/sağ: ekranda gördüğün taraf. Saldırıyı doğru bloklarsan dengesi bozulur, ardından vur. Kalkanla kapattığı tarafa değil, öbür tarafa vur.</p>
 </div>`;}

/* ================= ADIM 35: KADEMELİ AÇILAN ÖZELLİKLER, ÖĞRETİCİ, İKNA MİNİ OYUNU ================= */
const KILIT=[
 {id:'ordu',i:'⚔',ad:'Ordu sekmesi',kosul:'İlk askerini topla',k:()=>orduSay()>0,
  s:['Alttaki ⚔ Ordu sekmesinde askerlerini, ücretlerini ve erzağını görürsün.','Askerler savaştıkça tecrübe kazanır; tecrübe dolunca bir üst birliğe yükseltirsin.','Erzak bitmesin: pazardan buğday, et gibi yiyecek al. Aç ordu asker kaybeder.'],git:{sekme:'ordu'}},
 {id:'tuccar',i:'🧳',ad:'Tüccar',kosul:'İlk malını sat ya da 3 gün geçir',k:()=>((S.say||{}).sat||0)>0||S.gun>=3,
  s:['Çarşı › 🧳 Tüccar.','🧵 Terzi: kıyafet al; iyi giyim saygınlık getirir.','🗣 Sohbet: başka şehirlerin fiyat dedikodusunu öğren, kârlı ticaret yolunu bul.'],git:{sehirSek:'carsi',panel:'tuccar',tucSek:'terzi'}},
 {id:'mekan',i:'🕌',ad:'Şehrin mekânları',kosul:'Handa dinlen ya da 4 gün geçir',k:()=>((S.say||{}).dinlen||0)>0||S.gun>=4||orduSay()>=10,
  s:['🕌 Mekânlar sekmesinde han dışında ibadethane, hamam ve eğlence yerleri açıldı.','Hamam canını, ibadethane ve eğlence ordunun moralini yükseltir.','Her medeniyetin kendine özgü mekânı var: Osmanlı\'da hamam, Avrupa\'da meyhane ve tiyatro.'],git:{sehirSek:'mekan'}},
 {id:'demirci',i:'⚒',ad:'Demirci',kosul:'İlk yolculuğunu yap, 250 akçe biriktir ya da 7 gün geçir',k:()=>((S.say||{}).yol||0)>0||S.para>=250||S.gun>=7,
  s:['Çarşı › ⚒ Demirci: silahlar tek elli, çift elli, mızrak ve menzilli diye ayrılmış.','Malzemeyi (demir, kömür, kereste) pazardan al; eksik kalanı demirci parayla tamamlar.','Zanaatin arttıkça kalite yükselir. Dövdüğün silahı kuşan ya da sat. 🛡 Zırhçı sekmesinden zırh al.'],git:{sehirSek:'carsi',panel:'demirci'}},
 {id:'saray',i:'🏛',ad:'Saray kapıları',kosul:()=>`Nam: ${NAM[1].ad} ol (itibar ${NAM[1].i})`,k:()=>nam()>=1,
  s:['Lordlar seni artık bahşişsiz kabul ediyor: 🏛 Saray › Lordun salonu.','Lord hizmetine girebilirsin: paralı askerlik, tımar, vasallık. Haftalık gelir ve daha büyük ordu sınırı.','Şehirlerdeki tarihî şahıslarla (⭐) tanışabilirsin; görev ve büyük itibar verirler.'],git:{sehirSek:'saray'}},
 {id:'atolye',i:'🏗',ad:'Atölye kurmak',kosul:()=>`${Math.round(ATOLYE_BEDEL*0.8)} akçe biriktir ya da 25 gün geçir`,k:()=>S.para>=ATOLYE_BEDEL*0.8||S.gun>=25,
  s:['Çarşı › 🏗 Atölye: bir atölye kur, her hafta kendiliğinden mal üretip satsın.','Çevresinde hammadde köyü olan şehirde atölye daha kârlı.','Sen yoldayken de para kazandırır.'],git:{sehirSek:'carsi',panel:'atolye'}},
 {id:'kervan',i:'🐪',ad:'Kervanlar',kosul:'1000 akçe biriktir ya da 40 gün geçir',k:()=>S.para>=1000||S.gun>=40||S.beceri.ticaret>=100,
  s:['Tüccar › 🐪 Kervanlar: bir kervanbaşı tut; iki şehir arasında senin yerine ticaret yapsın.','Muhafız koyarsan haydut riski azalır.','Kervanlar haftalık kâr getirir ama yağmalanabilir.'],git:{sehirSek:'carsi',panel:'tuccar',tucSek:'kervan'}},
 {id:'emlak',i:'🏡',ad:'Mülk ve vakıf',kosul:'1800 akçe biriktir ya da 60 gün geçir',k:()=>S.para>=1800||S.gun>=60,
  s:['🏡 Mülk sekmesi: çiftlik, maden ocağı, liman payı, han ve at çiftliği satın al.','Çiftliği ilkbaharda ek, sonbaharda hasadı ambardan sat. Kâhya tutarsan ekimi o yapar.','Vakıf kurup halkın gönlünü kazan. Savaşmadan zenginleşmenin yolu bu: servet zaferi normalde 600.000 akçe (zorluğa göre değişir).'],git:{sehirSek:'mulk'}},
 {id:'sarraf',i:'💰',ad:'Sarraf ve iltizam',kosul:()=>`3000 akçe biriktir ya da Nam: ${NAM[2].ad} ol`,k:()=>S.para>=3000||nam()>=2,
  s:['🏛 Saray sekmesinde lorda faizle borç verebilirsin (lordla ilişki 10 gerekir).','Osmanlı, Safevi ve Kırım şehirlerinde bir yılın vergisini peşin alıp (iltizam) topladıkça kazanırsın.','Büyük servet ve güçlü dostlarla vezirliğe giden siyaset yolu da buradan başlar.'],git:{sehirSek:'saray'}},
 {id:'fetih',i:'🏰',ad:'Kuşatma ve fetih',kosul:()=>`Nam: ${NAM[2].ad} ol ya da 40 askere ulaş`,k:()=>nam()>=2||orduSay()>=40,
  s:['Şehirden çıkınca haritada “🏰 Kuşat” düğmesi çıkar (50 asker ve Nam gerekir).','Kuşatmada önce surları döv, sonra hücum et. Kazanırsan şehir senin olur.','Fethettiğin şehre vali ata, vergi koy, garnizon bırak.'],git:{sekme:'harita',dunya:true}}
];
function acik(id){return !S||!S.acik||(typeof CFG!=='undefined'&&CFG.hepsiAcik)||S.acik[id]!=null;}
const kilitKosul=K=>typeof K.kosul==='function'?K.kosul():K.kosul;
function kilitKontrol(){if(!S||S.ekran!=='oyun')return;
 if(!S.acik){S.acik={};if(S.gun>0)KILIT.forEach(K=>S.acik[K.id]=-1);return;}
 S.acilisK=S.acilisK||[];
 KILIT.forEach(K=>{if(S.acik[K.id]==null&&K.k()){S.acik[K.id]=S.gun;if(!(S.ogretici&&K.id==='ordu')&&!(typeof CFG!=='undefined'&&CFG.hepsiAcik))S.acilisK.push(K.id);}});}
function sakinMi(){return !S.aktif&&!S.enc&&!S.savas&&!S.duello&&!S.ikna&&!S.ogretici&&!S.parsomen&&!S.hikayeKart&&!S.olum&&!S.esirSecim&&!S.kusatma&&!S.mola&&!S.yerOlay&&!S.ruya&&!S.dugun&&!S.yeniSilah;}
function acilisOverlay(){const L=S.acilisK||[];if(!L.length||!sakinMi())return '';const K=KILIT.find(x=>x.id===L[0]);if(!K){L.shift();return '';}
 const n=KILIT.filter(x=>acik(x.id)).length;
 return `<div class="acilisov"><div class="acilis"><div class="acikon"><span>${K.i}</span><b>🔓</b></div><p class="acust">Yeni açıldı</p><h3>${K.ad}</h3><ol>${K.s.map(x=>`<li>${x}</li>`).join('')}</ol>
 <div class="acbtn"><button class="go" data-a="acilisGit">👉 Göster</button><button class="chip" data-a="acilisTamam">Tamam</button></div><p class="note">Açılan özellikler ${n}/${KILIT.length}${L.length>1?` · sırada ${L.length-1} yeni özellik daha`:''} · hepsi evindeki Defter'de</p></div></div>`;}
function acilisGit(){const id=(S.acilisK||[]).shift(),K=KILIT.find(x=>x.id===id);if(!K)return;const g=K.git||{};
 S.son=null;S.sohbet=null;S.hanciKonus=null;S.incele=null;
 if(g.sekme&&!g.dunya){UI.sekme=g.sekme;return;}
 UI.sekme='harita';
 if(g.dunya){S.mod='dunya';S.panel=null;return;}
 S.mod='sehir';S.hedef=null;if(g.sehirSek)UI.sehirSek=g.sehirSek;S.panel=g.panel||null;if(g.tucSek)UI.tucSek=g.tucSek;}
function kilitListeHTML(){const ac=KILIT.filter(K=>acik(K.id)),kap=KILIT.filter(K=>!acik(K.id));
 return `<h4>🔓 Açılanlar (${ac.length}/${KILIT.length})</h4><p class="note">Oyun ilerledikçe yeni özellikler açılır; her biri açıldığında nasıl kullanılacağını gösteririm.</p><div class="kilitler">${ac.map(K=>`<span class="kl on">${K.i} ${K.ad}</span>`).join('')}${kap.map(K=>`<span class="kl"><b>🔒 ${K.ad}</b><small>${kilitKosul(K)}</small></span>`).join('')}</div>`;}

/* ---------- öğretici ---------- */
function ogrKul(){return S.civ?S.civ.k:'osm';}
function ogrBasla(tekrar){S.ogretici={adim:0,tekrar:!!tekrar};}
function ogrIleri(){const O=S.ogretici,kul=ogrKul();if(!O)return;
 if(O.adim===0){O.gon=Array.from({length:6},(_,i)=>({ad:erkekAd(kul),al:false}));O.adim=1;}
 else if(O.adim===1){const n=O.gon.filter(g=>g.al).length;if(n<3)return;if(!O.tekrar){askerEkle(tk('acemi',kul),n);S.acik=S.acik||{};if(S.acik.ordu==null)S.acik.ordu=S.gun;}O.alinan=n;O.adim=2;}
 else if(O.adim===2){O.hoca=(kul==='osm'?'Yaşlı sipahi ':kul==='saf'?'Yaşlı kızılbaş ':kul==='kir'?'Yaşlı mirza ':'Yaşlı asker ')+erkekAd(kul);O.adim=3;}
 else if(O.adim===3){O.reis=rnd(haydutAdlar());O.adim=4;}}
function ogrDuello(){const O=S.ogretici;duelloBaslat({tip:'ogretici',ad:O.hoca,hasar:5,sure:6,ek:4-vurusGerek(0)});}
function ogrSec(k){const O=S.ogretici;O.adim=5;O.yol=k;
 if(k==='savas'){savasBaslat({ad:O.reis,sayi:2});S.savas.ogr=true;S.savas.arazi='ova';UI.sekme='harita';}
 else if(k==='reis')duelloBaslat({tip:'ogrreis',ad:O.reis,hasar:8,sure:5,ek:5-vurusGerek(0)});
 else iknaBaslat({ad:O.reis,sayi:6,ogr:true});}
function ogrBitir(){const O=S.ogretici;S.ogretici=null;
 S.son={metin:O.tekrar?'Öğreticiyi bir kez daha tamamladın.':`Köy ağası el sallayıp uğurladı: "Gözün açık olsun." Artık kendi yolundasın. Üst şeritteki 📌 hedefleri izle; yeni özellikler açıldıkça sana göstereceğim.`,chg:[]};
 kilitKontrol();}
function miniDuel(h,yazi){const d={ad:'hoca'+h,hamle:h,faz:'sec',tip:'ogretici'};return `<div class="ogrmini"><div class="ogrmf">${rakipSVG(d)}</div><p>${yazi}</p></div>`;}
function ogreticiHTML(){const O=S.ogretici,a=O.adim,kul=ogrKul();
 const ust=`<div class="ogrust"><span>🎓 Öğretici</span><span class="steps">${[0,1,2,3,4,5].map(i=>`<span class="${i<=a?'on':''}"></span>`).join('')}</span><button class="dteslim" data-a="ogrAtla">Atla ⏭</button></div>`;
 let ic='';
 if(a===0)ic=`${scene('kapi')}<h2>Yolun başı</h2><p>Bu kısa öğretici sana oyunun temelini gösterir. Gerisi ilerledikçe, sırası gelince açılacak; her biri açıldığında ne işe yaradığını anlatacağım.</p>
  <div class="ogrlist"><p><b>🧑 1.</b> Köyden asker toplamak ve asker kademeleri</p><p><b>⚔ 2.</b> Kılıç dövüşü: sol, sağ, blok, eğil</p><p><b>🏴 3.</b> Haydutla karşılaşma: savaş, düello ya da laf</p></div>
  <button class="go" data-a="ogrIleri">▶ Başla (3 dakika)</button>`;
 else if(a===1){const n=O.gon.filter(g=>g.al).length;
  ic=`${scene('koy')}<h2>Köy meydanı</h2><p class="koc">👉 Ordu olmadan yollar tehlikeli. Köyün gençleri meydanda toplanmış. <b>Yanına almak istediklerine dokun</b> (en az 3).</p>
  <div class="gonullu">${O.gon.map((g,i)=>`<button class="gk ${g.al?'on':''}" data-a="ogrGon" data-i="${i}">${portre({tip:'delikanli',kul,seed:'gon'+i+g.ad,ruh:g.al?'mutlu':'notr',uid:'g'+i})}<b>${esc(g.ad)}</b><small>${g.al?'✓ seninle':'gönüllü'}</small></button>`).join('')}</div>
  <p class="note">Köylerden az asker çıkar (birkaç kişi); şehirlerin arenasında çok. Büyük bir ordu için köy köy dolaşman gerekir. Asker toplamak gerçek oyunda para ister; bunlar köy ağasının hediyesi.</p>
  <button class="go" data-a="ogrIleri" ${n>=3?'':'disabled'}>${n>=3?`✓ ${n} gönüllüyle devam et`:`Seçilen ${n}/3`}</button>`;}
 else if(a===2){const ad=t=>(ASKER_KUL[kul]&&ASKER_KUL[kul][t])||ASKERLER[t].ad;
  const kol=[['azap','yeniceri'],['okcu','kemankes'],['akinci','sipahi']];
  ic=`<h2>Asker kademeleri</h2><p class="koc">👉 ${O.alinan||0} acemi artık seninle. Askerler savaştıkça <b>tecrübe</b> kazanır; tecrübe dolunca ⚔ Ordu sekmesinden bir üst kademeye yükseltirsin.</p>
  <div class="kademe"><div class="kd0">${ASKERLER.acemi.ik} <b>${ad('acemi')}</b><small>güç ${ASKERLER.acemi.guc} · ucuz</small></div><div class="kdok">⬇</div>
  <div class="kdkol">${kol.map(([t1,t3])=>`<div><div class="kd1">${ASKERLER[t1].ik} <b>${ad(t1)}</b><small>${SINIFAD[ASKERLER[t1].sinif]} · güç ${ASKERLER[t1].guc}</small></div><div class="kdok">⬇</div><div class="kd3">${ASKERLER[t3].ik} <b>${ad(t3)}</b><small>güç ${ASKERLER[t3].guc}</small></div></div>`).join('')}</div></div>
  <p class="note">Üst kademe çok daha güçlüdür ama günlük ücreti ve eğitim bedeli yüksektir. Süvari açık ovada, okçu tepede, piyade dar geçitte üstündür. Bazı başkentlerin köylerinde seçkin askerler de bulunur (İstanbul'da yeniçeri gibi).</p>
  <button class="go" data-a="ogrIleri">Anladım ▶</button>`;}
 else if(a===3)ic=`<h2>Kılıç dövüşü</h2><p class="koc">👉 ${esc(O.hoca)} sana kılıç tutmayı gösterecek. Rakibin duruşunu oku, doğru karşılığı ver:</p>
  <div class="ogrminiler">${miniDuel('sol','Soldan saldırıyor → <b>🛡 Sol blok</b>')}${miniDuel('ust','Tepeden indiriyor → <b>⬇ Eğil</b>')}${miniDuel('gsol','Solunu kapatmış → <b>⚔ Sağ vuruş</b>')}${miniDuel('acik','Açık verdi → <b>⚔ Vur!</b>')}</div>
  <p class="note">Doğru blok rakibin dengesini bozar, ardından vurursun. Antrenmanda doğru düğme parlayacak; gerçek dövüşte ipucu olmayacak.</p>
  <button class="go" data-a="ogrDuello">⚔ Antrenmana başla</button>`;
 else if(a===4)ic=`${scene('savas')}<h2>Yol kesildi!</h2><p>${O.sonuc?`<span class="note">${esc(O.sonuc)}</span><br>`:''}Köyden dönerken <b>${esc(O.reis)}</b> ve 5 adamı yolunu kesti: "Keseni bırak, yolcu!"</p>
  <p class="koc">👉 Gerçek yolculuklarda da bu seçenekler çıkar. Birini seç:</p>
  <div class="ogrsec"><button class="chip" data-a="ogrSec" data-k="savas">⚔ Ordunla savaş<small>Düzen seç, emir ver. Askerlerin tecrübe kazanır.</small></button>
  <button class="chip" data-a="ogrSec" data-k="reis">🗡 Reisini düelloya çağır<small>Az önce öğrendiğin dövüş; bu kez ipucu yok.</small></button>
  <button class="chip" data-a="ogrSec" data-k="konus">🗣 Konuşarak çöz<small>Savaş tek çözüm değil. Ruh hâlini oku, doğru sözü seç.</small></button></div>`;
 else{const kap=KILIT.filter(K=>!acik(K.id));
  ic=`${scene('kapi')}<h2>Yolun açık</h2>${O.sonuc?`<p>${esc(O.sonuc)}</p>`:''}
  <p class="koc">✓ Artık açık: ⚖ Pazar · 🏚 Han · 🏟 Arena (asker, turnuva) · 🏗 Gündelik iş · 🏟 Arena · 🗺 Harita ve köyler${acik('ordu')?' · ⚔ Ordu':''}</p>
  <h4>🔒 İlerledikçe açılacak</h4><div class="kilitler">${kap.map(K=>`<span class="kl"><b>${K.i} ${K.ad}</b><small>${kilitKosul(K)}</small></span>`).join('')}</div>
  <p class="note">Ne yapacağını bilemezsen üstteki 📌 hedef şeridine bak. İstersen Menü › Ayarlar'dan bütün özellikleri baştan açabilirsin.</p>
  <button class="go" data-a="ogrBitir">🏁 Oyuna başla</button>`;}
 return `<div class="ogrfs">${ust}<div class="ogric">${ic}</div></div>`;}
function ogrKocSavas(){const sv=S.savas;if(!sv||!sv.ogr)return '';
 return `<div class="kocbar">🎓 ${!sv.duzen?'1) Kendin savaşacak mısın, çadırdan mı yöneteceksin seç. 2) Bir <b>düzen</b> seç.':'Her emir bir tur. Arazi açık ova: <b>süvari</b> burada güçlü ama senin acemilerin piyade; <b>merkezden ilerle</b> ya da okçuları dene. 3 turda bitir!'}</div>`;}

/* ---------- ikna: söz oyunu ---------- */
const IKNA_YOL=[['anlayis','🤝','Anlayış göster'],['ovgu','👑','Öv'],['teklif','💰','Para teklif et'],['gozdagi','😠','Gözdağı ver'],['kurnaz','🦊','Kurnazlık et']];
const IKNA_HAL={aclik:{ad:'Aç ve çaresiz',i:'🍞'},gurur:{ad:'Gururlu',i:'🦁'},korku:{ad:'Korkuyor',i:'😰'},hirs:{ad:'Açgözlü',i:'💰'},suphe:{ad:'Şüpheci',i:'🤨'}};
const IKNA_SOZ={
 aclik:['Üç gündür ağzımıza lokma girmedi. Ya kesen ya canın!','Köyde çocuklarım aç bekliyor. Başka yolum yok, anla beni.','Ağa toprağımızı elimizden aldı. Bu dağlar besliyor bizi artık.','Kış geliyor, ambarımız bomboş. Ne verirsen al, ne istersen ver!'],
 gurur:['Bu dağların aslanı benim! Kimse benim yolumdan izinsiz geçemez.','Bana yol kesen deme; ben bu sırtların beyiyim!','Benim adımı duyan titrer. Sen kim oluyorsun?','Bir zamanlar sipahiydim ben, bilesin. Bana tepeden bakma!'],
 korku:['Ç-çabuk ver ne varsa! Arkandakiler… kaç kişi onlar?','Beyin adamları peşimizde. Uzatma, çabuk ol!','(Gözü arkandaki tozda) Yanında başkaları da mı var?','Asılmak istemiyoruz… kesesini veren gitsin, o kadar.'],
 hirs:['Kesen ağır görünüyor yolcu. Hepsi bizim!','Duyduk ki tüccarmışsın. Altınların nerede?','Az değil, çok isteriz. Atını da, kılıcını da!','Bize ne kazandıracaksın, onu söyle.'],
 suphe:['Sen kimsin? Beyin casusu musun yoksa?','Yalan söylersen anlarım. Nereye gidiyorsun?','Geçen gelen de “dostum” dedi, sonra bizi sancakbeyine sattı.','Gözlerin bir şey saklıyor gibi…']};
const IKNA_ETKI={
 aclik:{anlayis:[2,0],ovgu:[0,1],teklif:[3,0],gozdagi:[0,3],kurnaz:[1,1]},
 gurur:{anlayis:[1,0],ovgu:[3,0],teklif:[0,2],gozdagi:[0,3],kurnaz:[1,1]},
 korku:{anlayis:[2,0],ovgu:[0,1],teklif:[1,0],gozdagi:[3,0],kurnaz:[2,0]},
 hirs:{anlayis:[0,2],ovgu:[1,0],teklif:[2,0],gozdagi:[0,2],kurnaz:[3,0]},
 suphe:{anlayis:[3,0],ovgu:[0,2],teklif:[1,1],gozdagi:[1,1],kurnaz:[0,3]}};
const IKNA_TEPKI={
 iyi:{aclik:'(Gözleri doldu) …Allah razı olsun senden.',gurur:'(Göğsü kabardı) Hah! Doğru söze ne denir.',korku:'(Bir adım geri attı) Peki… peki, sakin ol.',hirs:'(Gözleri parladı) Hımm… anlat bakalım.',suphe:'(Kaşları gevşedi) Dürüst birine benziyorsun.'},
 kotu:{aclik:'Karnımız aç, sen hâlâ laf mı ediyorsun?!',gurur:'Bana ders mi veriyorsun?! Kim olduğumu bilmiyorsun!',korku:'Sus! Çok konuşuyorsun!',hirs:'Masal dinlemeye vaktim yok!',suphe:'İşte yalan! Biliyordum!'},
 orta:['Hımm. Belki de haklısın.','(Adamlarına baktı) Bir dinleyelim bakalım.','Söylediğinde bir doğruluk payı var.'],
 bos:['(Omuz silkti) Hıh.','Bu laflar karın doyurmaz.','(Sakalını sıvazladı, bir şey demedi.)']};
function iknaTeklif(I){return Math.round(Math.max(10,I.sayi*4)*(1+0.5*(I.teklifN||0)));}
function iknaBaslat(o){const p=snap();const hal=Object.keys(IKNA_HAL);
 const kul=S.aktif?SEHIR_KULTUR(S.aktif.to):(S.sehir?SEHIR_KULTUR(S.sehir):'osm');
 S.ikna=Object.assign({ikna:0,ofke:o.ogr?0:2,tur:0,max:o.ogr?8:6,hedef:o.ogr?7:Math.min(18,12+Math.floor(o.sayi/8)),ana:rnd(hal),faz:'sec',teklifN:0,kul,p},o);
 iknaTur();}
function iknaSans(k,I){try{const h=S.beceri.hitabet||0,g=iknaGozGor();let t=0;Object.keys(IKNA_HAL).forEach(x=>{const w=g?(x===I.hal?1:0):(x===I.ana?0.68:0.08);const b=IKNA_ETKI[x][k][0];t+=w*(b>=2?1:b===1?Math.min(1,h/700):0);});return Math.round(t*100);}catch(e){return 0;}} function iknaTur(){const I=S.ikna;I.tur++;I.hal=Math.random()<0.6?I.ana:rnd(Object.keys(IKNA_HAL));I.soz=rnd(IKNA_SOZ[I.hal]);I.faz='sec';I.son=null;}
function iknaGozGor(){return S.beceri.hitabet>=80||(S.ikna&&S.ikna.ogr);}
function iknaSoz(k,I){const n=orduSay();
 return k==='anlayis'?rnd(['Seni anlıyorum. Kimse bu dağlara heves ederek düşmez.','Kan dökmeden de bir yolu vardır; gel, konuşalım.','Senin de bir anan, bir köyün var. Bunu ben de bilirim.'])
  :k==='ovgu'?rnd(['Adın bu dağlarda dilden dile dolaşıyor; senin gibi bir yiğit yolcu soymaya tenezzül etmez.','Duruşundan belli, sen sıradan bir eşkıya değilsin.','Senin gibi bir yiğit bir beyin sancağı altında olmalıydı.'])
  :k==='teklif'?`Al şu ${iknaTeklif(I)} akçeyi. Ekmek alın, yolumu açın.`
  :k==='gozdagi'?(n>0?`Arkamda ${n} kılıç var. Bir işaretimle hepiniz toprağa düşersiniz.`:'Ben arenada nicelerini yere serdim. Kılıcımı çektirme.')
  :rnd(['Bir saat sonra buradan beyin vergi kervanı geçecek; benimle vakit mi kaybedeceksin?','Sancakbeyinin süvarileri arkamdan geliyor; çabuk karar ver.','Benim kesem boş. Asıl zengin olan arkamdaki tüccar; o bu yoldan gelecek.']);}
function iknaSec(k){const I=S.ikna;if(!I||I.faz!=='sec')return;
 if(k==='teklif'){const t=iknaTeklif(I);if(S.para<t)return;S.para-=t;I.teklifN++;}
 let [ik,of]=IKNA_ETKI[I.hal][k];
 if(k==='gozdagi'){const r=orduSay()/Math.max(1,I.sayi);if(r>=1.5){ik+=1;of=Math.max(0,of-1);}else if(r<0.5)of+=1;}
 if(ik>0){const x=ik*(1+S.beceri.hitabet/700);ik=Math.floor(x)+(Math.random()<x%1?1:0);}
 const kat=ik>=2?'iyi':of>=2?'kotu':ik>=1&&of===0?'orta':'bos';
 if(kat==='iyi')of=Math.max(-1,of-1);else if(!I.ogr)of+=1;
 I.ikna=Math.max(0,I.ikna+ik);I.ofke=clamp(I.ofke+of,0,10);
 const tepki=kat==='iyi'||kat==='kotu'?IKNA_TEPKI[kat][I.hal]:rnd(IKNA_TEPKI[kat]);
 I.son={k,soz:iknaSoz(k,I),tepki,ik,of,kat};I.faz='sonuc';kazan('hitabet',kat==='iyi'?2:1);}
function iknaDevam(){const I=S.ikna;if(!I||I.faz!=='sonuc')return;
 if(I.ikna>=I.hedef){I.faz='son';I.sonuc='kazandi';const bos=cap()-orduSay();I.katil=Math.max(0,Math.min(Math.ceil(I.sayi*0.3),bos));if(I.ogr)I.katil=0;}
 else if(I.ofke>=10){I.faz='son';I.sonuc='kavga';}
 else if(I.tur>=I.max){I.faz='son';I.sonuc=I.ikna>=I.hedef*0.6?'ucret':'kavga';}
 else iknaTur();}
function iknaSon(sec){const I=S.ikna;if(!I||I.faz!=='son')return null;let m;const kul=I.kul;
 if(I.sonuc==='kavga'){S.ikna=null;
  if(I.ogr){if(orduSay()>0){savasBaslat({ad:I.ad,sayi:2});S.savas.ogr=true;S.savas.arazi='ova';}else duelloBaslat({tip:'ogrreis',ad:I.ad,hasar:8,sure:5,ek:5-vurusGerek(0)});return null;}
  if(I.cete&&S.aktif)S.aktif.kampSaldiri=I.cete;if(orduSay()>0)savasBaslat({ad:I.ad,sayi:I.sayi});else duelloBaslat({tip:'reis',ad:I.ad,sayi:I.sayi,hasar:16+Math.round(I.sayi/3),sure:3.5,ek:Math.floor(I.sayi/12)});
  return null;}
 if(I.sonuc==='ucret'){const u=Math.min(S.para,Math.round(I.sayi*2.5));S.para-=u;kazan('hitabet',6);m=`Sözlerin yarı yarıya tuttu. ${I.ad} homurdandı ama ${u} akçe alıp yol verdi.`;}
 else{kazan('hitabet',12);itibarEkle(Math.max(2,Math.round(I.sayi*0.4/namBolen())));S.say=S.say||{};
  if(sec==='al'&&I.katil>0){askerEkle(tk('acemi',kul),I.katil);m=`${I.ad} silahını indirdi. "Senin gibi birinin yanında ekmek de var, onur da." Adamlarından ${I.katil} kişi sana katıldı.`;}
  else m=`${I.ad} silahını indirdi: "Git yolcu, yolun açık olsun." Tek damla kan dökmeden geçtin.`;
  m+=hayduttanZafer();if(I.cete)ceteSil(I.cete);gunlukYaz(`${I.ad} çetesini sözle ikna ettin.`);}
 S.ikna=null;
 if(I.ogr){if(S.ogretici)S.ogretici.sonuc=m;return null;}
 if(S.aktif)S.aktif.durdu=false;
 S.son={metin:m,chg:fark(I.p)};return null;}
function iknaVazgec(){const I=S.ikna;if(!I)return;S.ikna=null;if(I.ogr){if(S.ogretici)S.ogretici.adim=4;return;}if(I.enc)S.enc=I.enc;else if(S.aktif)S.aktif.durdu=false;}
function iknaHTML(){const I=S.ikna;
 const ruh=I.ofke>=6?'kizgin':I.ikna>=I.hedef*0.6?'mutlu':'notr';
 const por=portre({tip:'haydut',kul:I.kul,seed:'ikna'+I.ad,ruh,uid:'ik'});
 const bar=(v,m,cl)=>`<span class="bar"><i style="width:${Math.min(100,v/m*100)}%;background:${cl}"></i></span>`;
 const H=IKNA_HAL[I.hal];
 if(I.faz==='son'){const z=I.sonuc!=='kavga';
  const ic=I.sonuc==='kazandi'?`<h2>🗣 İkna ettin!</h2><p>${esc(I.ad)} kılıcını kınına soktu.</p>${I.katil>0?`<p class="koc">Adamlarından <b>${I.katil}</b> kişi sana katılmak istiyor.</p><button class="go" data-a="iknaSon" data-k="al">🤝 Yanına al (${I.katil} acemi)</button><button class="chip" data-a="iknaSon" data-k="git">Yollarına gönder</button>`:`<button class="go" data-a="iknaSon" data-k="git">Yoluna devam et</button>`}`
   :I.sonuc==='ucret'?`<h2>Yarı yarıya</h2><p>Sabrı tükendi ama öfkesi de yatıştı. Küçük bir geçiş ücreti istiyor.</p><button class="go" data-a="iknaSon" data-k="ode">💰 Öde ve geç (${Math.min(S.para,Math.round(I.sayi*2.5))} akçe)</button>`
   :`<h2>⚔ Laf bitti!</h2><p>${esc(I.ad)} kılıcını çekti: "Yeter bu kadar laf!"</p><button class="go" data-a="iknaSon" data-k="kavga">⚔ ${orduSay()>0?'Savaş düzenine geç':'Kılıcını çek'}</button>`;
  return `<div class="duelfs iknafs">${fsArka('ikna')}<div class="iknason ${z?'z':'y'}"><div class="ikpor">${por}</div>${ic}</div></div>`;}
 const S2=I.son;
 return `<div class="duelfs iknafs">${fsArka('ikna')}
 <div class="dust"><div class="dad2">🗣 ${esc(I.ad)}</div><span class="iktur">Tur ${I.tur}/${I.max}</span><button class="dteslim" data-a="iknaVazgec">↩ Vazgeç</button></div>
 <div class="ikbar"><span>🗣 İkna</span>${bar(I.ikna,I.hedef,'linear-gradient(90deg,#3a9a4a,#8ee08a)')}<b>${I.ikna}/${I.hedef}</b></div>
 <div class="ikbar"><span>🔥 Öfke</span>${bar(I.ofke,10,'linear-gradient(90deg,#c0502a,#ff3a2a)')}<b>${I.ofke}/10</b></div>
 <div class="iksahne"><div class="ikpor ${S2?'k-'+S2.kat:''}">${por}${S2&&S2.ik?`<b class="dsayi vur">+${S2.ik} ikna</b>`:''}${S2&&S2.of>0?`<b class="dsayi yedi">+${S2.of} öfke</b>`:''}</div>
 ${S2?`<div class="ikbalon sen">Sen: “${esc(S2.soz)}”</div><div class="ikbalon o ${S2.kat}">“${esc(S2.tepki)}”</div>`:`<div class="ikbalon o">“${esc(I.soz)}”</div>`}
 <div class="ikhal">${iknaGozGor()?`${H.i} <b>${H.ad}</b> görünüyor`:'❔ Ne hissettiğini kestiremiyorsun <small>(hitabet 80 olunca görünür)</small>'}</div></div>
 ${S2?`<button class="go ikdevam" data-a="iknaDevam">▶ Devam</button>`:`<div class="ikbtn">${IKNA_YOL.map(([k,i,a])=>{const t=k==='teklif'?iknaTeklif(I):0;const dis=k==='teklif'&&S.para<t;const ip=I.ogr&&IKNA_ETKI[I.hal][k][0]>=2;return `<button class="${ip?'ipucu':''}" data-a="iknaSec" data-k="${k}" ${dis?'disabled':''}><b>${i}</b>${a}<small class="ik-sans">%${iknaSans(k,I)} iyi gelir</small>${k==='teklif'?`<small>${t} akçe</small>`:k==='gozdagi'?`<small>ordun ${orduSay()} / ${I.sayi}</small>`:''}</button>`;}).join('')}</div>`}
 <p class="dnot">${I.ogr?'Öğretici: parlayan yaklaşım bu ruh hâline uyar. ':''}Ruh hâlini oku: aç olana yardım, gururluya övgü, korkana gözdağı, açgözlüye kurnazlık, şüpheciye dürüstlük iyi gelir. Öfke 10 olursa kavga çıkar.</p></div>`;}

/* ---------- düello bitişi: öğretici dalları ---------- */
function duelloBitir(z){const d=S.duello,p=snap();d.bitti=true;d.zafer=z;let m;
 if(d.tip==='ogretici'){kazan('dovus',10);m=z?`${d.ad}: "Bileğin sağlam! Yolda bu hamleleri unutma."`:`${d.ad} seni yere indirdi ama elini uzattı: "Önce hamlesini oku, sonra karşılık ver."`;}
 else if(d.tip==='ogrreis'){if(z){kazan('dovus',12);itibarEkle(5);S.say=S.say||{};S.say.haydut=(S.say.haydut||0)+1;m=`${d.ad} toza düştü; adamları dağılıp kaçtı.`;}else{kazan('dovus',6);m=`${d.ad} seni yere serdi; ama köylüler yetişince haydutlar kaçtı.`;}}
 else if(d.tip==='turnuva'){m=turnuvaSonuc(z);}
 else if(d.tip==='arena'){if(z){S.para+=d.odul;itibarEkle(d.nm);kazan('dovus',16);m=`${d.ad} yere serildi! ${d.odul} akçe ödül aldın.`;}else{kazan('dovus',8);m=`${d.ad} seni yendi. Ders aldın, giriş ücreti gitti.`;}S.arenaLog.unshift(m);S.arenaLog=S.arenaLog.slice(0,6);}
 else{if(z){kazan('dovus',18);itibarEkle(Math.max(2,Math.round(d.sayi*0.6/namBolen())));m=`Reis ${d.ad} toza düştü; adamları dağılıp kaçtı.`+hayduttanZafer();}else{const k=Math.max(5,Math.round(S.para*0.15));S.para=Math.max(0,S.para-k);kazan('dovus',6);m=`Reise yenildin. Seni soyup bıraktılar: ${k} akçe gitti.`;}}
 d.sonMetin=m;d.chg=fark(p);}
function duelloKapat(){const d=S.duello;clearTimeout(DUEL_T2);clearTimeout(DUEL_A);S.duello=null;
 if(d.tip==='ogretici'||d.tip==='ogrreis'){if(S.ogretici){S.ogretici.sonuc=d.sonMetin;if(d.tip==='ogretici')ogrIleri();}kaydet();render();window.scrollTo(0,0);return;}
 S.son={metin:d.sonMetin,chg:d.chg||[]};if(d.tip==='turnuva'){S.mod='sehir';S.panel='arena';UI.arenaSek='turnuva';}if(d.tip==='reis'&&S.aktif){S.aktif.durdu=false;}kaydet();render();zamanla();window.scrollTo(0,0);}

function duelDogru(H,k){return H.k==='sal'?H.dogru===k:H.k==='kor'?H.acik===k:k[0]==='v';}
const KILIT_SEK={carsi:['tuccar','demirci','atolye','kervan'],saray:['saray','sarraf'],mekan:['mekan']};
function kilitIpucuHTML(sek){if(typeof CFG!=='undefined'&&CFG.hepsiAcik)return '';const K=(KILIT_SEK[sek]||[]).map(id=>KILIT.find(x=>x.id===id)).find(K=>K&&!acik(K.id));
 return K?`<div class="chip kilitli" aria-disabled="true">🔒 ${K.ad}<small>${kilitKosul(K)}</small></div>`:'';}

function binaKilit(b){return b==='mulk'?'emlak':b==='tuccar'?'tuccar':b==='demirci'?'demirci':b&&b.startsWith('m_')?'mekan':null;}
/* ---- yeni harita zemini: boyalı kabartma resmi + vektör ayrıntılar ---- */
function dunyaZeminCiz(){
 const pt=([lo,la])=>[HX(lo),HY(la)];const f=n=>n.toFixed(1);
 const yumusak=(p,kapali)=>{const q=p.map(pt);const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
  if(kapali){let d='M'+m(q[q.length-1],q[0]).map(f).join(' ');for(let i=0;i<q.length;i++){const n=q[(i+1)%q.length],o=m(q[i],n);d+=' Q'+f(q[i][0])+' '+f(q[i][1])+' '+f(o[0])+' '+f(o[1]);}return d+' Z';}
  let d='M'+q[0].map(f).join(' ');for(let i=1;i<q.length-1;i++){const o=m(q[i],q[i+1]);d+=' Q'+f(q[i][0])+' '+f(q[i][1])+' '+f(o[0])+' '+f(o[1]);}const s=q[q.length-1];return d+' L'+f(s[0])+' '+f(s[1]);};
 const ras=zeminURL();
 const defs=`<defs>
 ${haritaSimgeDefs()}
 <radialGradient id="dz_vin" cx=".5" cy=".5" r=".72"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#140a02" stop-opacity=".5"/></radialGradient>
 <linearGradient id="dz_isik" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff4d6" stop-opacity=".16"/><stop offset=".5" stop-color="#fff4d6" stop-opacity="0"/><stop offset="1" stop-color="#3a1e00" stop-opacity=".12"/></linearGradient>
 ${Object.keys(KUL_RENK).concat(['oyuncu']).map(k=>{const r=KUL_RENK[k]||'#f2c75c';return `<radialGradient id="dz_k_${k}"><stop offset="0" stop-color="${r}" stop-opacity=".26"/><stop offset=".6" stop-color="${r}" stop-opacity=".12"/><stop offset="1" stop-color="${r}" stop-opacity="0"/></radialGradient>`;}).join('')}
 </defs>`;
 const dz=DUNYA_DENIZ.map(d=>yumusak(d.pts,true));
 let s=defs+`<rect width="${HAR_W}" height="${HAR_H}" fill="#93a06a"/>`+dz.map(d=>`<path d="${d}" fill="#24587a"/>`).join('');
 if(ras)s+=`<image class="zras" href="${ras}" x="0" y="0" width="${HAR_W}" height="${HAR_H}" preserveAspectRatio="none"/>`;
 else s+=DUNYA_GOL.map(p=>`<path d="${yumusak(p,true)}" fill="#2f6a88"/>`).join('');
 s+=`<rect width="${HAR_W}" height="${HAR_H}" fill="url(#dz_isik)"/>`;
 s+=mevsimKatman();
 /* medeniyet etki alanları: hafif renk */
 s+=parselKatman(dz,DUNYA_ADA.map(p=>yumusak(p,true)));
 /* kıyı çizgisi: koyu ince hat + açık dalga çizgisi */
 s+=`<g fill="none" stroke-linejoin="round">${dz.map(d=>`<path d="${d}" stroke="#16384e" stroke-width=".38" opacity=".55"/><path d="${d}" stroke="#cfe6ee" stroke-width=".18" opacity=".35" transform="translate(.35 .35)"/>`).join('')}${DUNYA_ADA.map(p=>`<path d="${yumusak(p,true)}" stroke="#16384e" stroke-width=".3" opacity=".5"/>`).join('')}</g>`;
 /* koordinat ağı: çok hafif */
 let ag='';for(let lo=10;lo<=50;lo+=10)ag+=`<path d="M${f(HX(lo))} 0 V${HAR_H}"/>`;for(let la=35;la<=60;la+=5)ag+=`<path d="M0 ${f(HY(la))} H${HAR_W}"/>`;
 s+=`<g stroke="#fff3d0" stroke-width=".18" opacity=".18">${ag}</g>`;
 /* nehirler: koyu kenar + parlak su */
 const nh=NEHIRLER.map((p,i)=>[yumusak(p,false),i<14?0.75:0.5]);
 s+=`<g fill="none" stroke-linecap="round" stroke-linejoin="round">${nh.map(([d,w])=>`<path d="${d}" stroke="#1d4560" stroke-width="${w+0.35}" opacity=".55"/>`).join('')}${nh.map(([d,w])=>`<path d="${d}" stroke="#5f9ec0" stroke-width="${w}"/>`).join('')}${nh.map(([d,w])=>`<path d="${d}" stroke="#bfe2f0" stroke-width="${w*0.3}" opacity=".55"/>`).join('')}</g>`;
 /* bölge ve deniz adları */
 s+=DUNYA_YAZI.map(([t,lo,la,tur,fs,rot])=>{const x=f(HX(lo)),y=f(HY(la));const deniz=tur[0]==='d';
  return `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-style="italic" font-family="Cinzel,Georgia,serif" letter-spacing="${deniz?1.4:1}" fill="${deniz?'#d6ecf6':'#2e1c08'}" opacity="${deniz?.8:.62}" paint-order="stroke" stroke="${deniz?'#0f2e44':'#f2e6c4'}" stroke-width="${deniz?.5:.45}" stroke-opacity="${deniz?.5:.55}"${rot?` transform="rotate(${rot} ${x} ${y})"`:''}>${t}</text>`;}).join('');
 /* pusula gülü */
 const px=22,py=166,yon=a=>`<path d="M0 -11 Q1.4 -3 0 0 Q-1.4 -3 0 -11Z" fill="#8a1f1f" transform="rotate(${a})"/><path d="M0 -11 Q1.4 -3 0 0Z" fill="#c94a3a" transform="rotate(${a})"/>`;
 s+=`<g transform="translate(${px} ${py})" opacity=".92"><circle r="9.5" fill="#f2e6c4" opacity=".55" stroke="#5a4422" stroke-width=".45"/><circle r="7" fill="none" stroke="#5a4422" stroke-width=".25"/>
  ${[45,135,225,315].map(a=>`<path d="M0 -7 Q.9 -2 0 0 Q-.9 -2 0 -7Z" fill="#5a4422" transform="rotate(${a})"/>`).join('')}${[0,90,180,270].map(yon).join('')}<circle r="1.2" fill="#c9a24a" stroke="#3a2610" stroke-width=".25"/>
  <text y="-12.4" text-anchor="middle" font-size="4" font-family="Cinzel,Georgia,serif" fill="#2a1a08" font-weight="bold" paint-order="stroke" stroke="#f2e6c4" stroke-width=".6">K</text></g>`;
 const gb=5.8*5;s+=`<g transform="translate(40 182)"><rect width="${gb}" height="1.8" rx=".9" fill="#f2e6c4" stroke="#3a2610" stroke-width=".35"/><rect width="${gb/2}" height="1.8" rx=".9" fill="#3a2610"/><text x="${gb+3}" y="1.9" font-size="3.6" font-family="Georgia,serif" font-style="italic" fill="#f2e6c4" paint-order="stroke" stroke="#2a1a08" stroke-width=".7">≈ 5 gün yol</text></g>`;
 /* başlık kartuşu: kıvrımlı tomar */
 s+=`<g transform="translate(5 4)"><path d="M3 0 H63 Q66 0 66 3 V12 Q66 15 63 15 H3 Q0 15 0 12 V3 Q0 0 3 0Z" fill="#f2e6c4" opacity=".92" stroke="#5a4422" stroke-width=".55"/><path d="M5 1.8 H61 Q64.2 1.8 64.2 5 V10 Q64.2 13.2 61 13.2 H5 Q1.8 13.2 1.8 10 V5 Q1.8 1.8 5 1.8Z" fill="none" stroke="#a8823a" stroke-width=".35"/>
  <text x="33" y="7.3" text-anchor="middle" font-size="4.8" font-family="Cinzel,Georgia,serif" fill="#3a2610" font-weight="bold">Memâlik-i Âlem</text><text x="33" y="11.6" text-anchor="middle" font-size="3.1" font-family="Georgia,serif" font-style="italic" fill="#5a4422">Dünya ülkeleri · H. 957 / M. 1550</text></g>`;
 s+=`<rect width="${HAR_W}" height="${HAR_H}" fill="url(#dz_vin)"/><rect x=".8" y=".8" width="${HAR_W-1.6}" height="${HAR_H-1.6}" rx="1.5" fill="none" stroke="#c9a24a" stroke-width="1.4"/><rect x="2.5" y="2.5" width="${HAR_W-5}" height="${HAR_H-5}" rx="1" fill="none" stroke="#2a1a08" stroke-width=".45"/>`;
 return s;}
/* mevsimler: kar örtüsü yukarıdan iner, renkler değişir */
function mevsimKatman(){const a=ayNo();
 let s='<defs><linearGradient id="mvkar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f9fc" stop-opacity=".88"/><stop offset=".55" stop-color="#eef3f8" stop-opacity=".72"/><stop offset=".85" stop-color="#e8eef4" stop-opacity=".35"/><stop offset="1" stop-color="#e8eef4" stop-opacity="0"/></linearGradient>'+
 ['#6aa84a','#c8762a','#d8b050','#f2f6fa'].map((r,i)=>`<radialGradient id="mvr${i}"><stop offset="0" stop-color="${r}" stop-opacity="1"/><stop offset=".7" stop-color="${r}" stop-opacity=".4"/><stop offset="1" stop-color="${r}" stop-opacity="0"/></radialGradient>`).join('')+'</defs>';
 const kar=[46,47,52,58,64,64,64,64,64,63,54,48][a];
 if(kar<62){const h=HY(kar);s+=`<path d="M0 0 H${HAR_W} V${(h-3).toFixed(1)} ${Array.from({length:17},(_,i)=>{const x=HAR_W-(i+1)*HAR_W/17;return `Q${(x+HAR_W/34).toFixed(1)} ${(h+((i*37)%7)-1).toFixed(1)} ${x.toFixed(1)} ${(h-2+((i*53)%5)).toFixed(1)}`;}).join(' ')} Z" fill="url(#mvkar)"/>`;}
 const E=(lo,la,rx,ry,i,op)=>`<ellipse cx="${HX(lo).toFixed(1)}" cy="${HY(la).toFixed(1)}" rx="${rx}" ry="${ry}" fill="url(#mvr${i})" opacity="${op}"/>`;
 if(a<=1||a===11)s+=E(36,39.5,70,22,3,.4)+E(46,38,40,18,3,.36)+E(24,43,30,14,3,.28);
 if(a>=2&&a<=4)s+=E(30,40,90,30,0,.26)+E(20,44,60,24,0,.24)+E(10,46,50,24,0,.2)+E(48,36,40,18,0,.18);
 if(a>=5&&a<=7)s+=E(36,35,110,26,2,.26)+E(16,39,70,20,2,.2);
 if(a>=8&&a<=10)s+=E(14,50,90,34,1,.34)+E(30,52,60,26,1,.28)+E(40,55,50,22,1,.24)+E(30,40,50,18,2,.18);
 return s;}

/* ---- harita simgeleri: kuş bakışı şehirler, köyler, ordular, özel yerler ---- */
const F2=n=>(+n).toFixed(2);
const MI={
 golge:(x,y,rx,ry,op)=>`<ellipse cx="${F2(x)}" cy="${F2(y)}" rx="${F2(rx)}" ry="${F2(ry)}" fill="#1a0e04" opacity="${op||.3}"/>`,
 flama:(x,y,h,renk,w)=>{w=w||1;const t=y-h;return `<path d="M${F2(x)} ${F2(y)} V${F2(t)}" stroke="#2a1d0e" stroke-width="${F2(.22*w)}" stroke-linecap="round"/><path d="M${F2(x)} ${F2(t)} Q${F2(x+1.3*w)} ${F2(t-.4*w)} ${F2(x+2.6*w)} ${F2(t+.3*w)} Q${F2(x+1.5*w)} ${F2(t+.55*w)} ${F2(x+2.3*w)} ${F2(t+1.15*w)} Q${F2(x+1.1*w)} ${F2(t+.95*w)} ${F2(x)} ${F2(t+1.15*w)}Z" fill="${renk}" stroke="#2a1d0e" stroke-width="${F2(.09*w)}"/>`;},
 ev:(x,y,w,h,rot,gi)=>`<g transform="translate(${F2(x)} ${F2(y)}) rotate(${rot})"><rect x="${F2(-w/2+.16)}" y="${F2(-h/2+.2)}" width="${F2(w)}" height="${F2(h)}" rx=".1" fill="#1a0e04" opacity=".38"/><rect x="${F2(-w/2)}" y="${F2(-h/2)}" width="${F2(w)}" height="${F2(h)}" rx=".1" fill="url(#dz_rf${gi})"/></g>`,
 kilic:(r,a)=>`<path d="M${F2(-r)} ${F2(r)} Q${F2(-r*.1)} ${F2(r*.2)} ${F2(r*.9)} ${F2(-r*.95)} Q${F2(r*.05)} ${F2(r*.05)} ${F2(-r*.8)} ${F2(r*1.05)}Z" fill="#e8eef4" stroke="#4a4a52" stroke-width=".06" transform="rotate(${a})"/>`
};
const CATI={isl:[0,1,2],rus:[3,4,5],avr:[6,7,8]};
const CATI_RENK=[['#ecd8b4','#b88a5c'],['#e2c098','#a87048'],['#f0e2c8','#c0a07a'],['#b8a088','#6a5440'],['#c0a890','#7a6048'],['#a8b89a','#5a6e4a'],['#d8805a','#8a3a22'],['#c8704e','#7a321e'],['#e0906a','#9a4a2e']];
function haritaSimgeDefs(){return CATI_RENK.map(([a,b],i)=>`<linearGradient id="dz_rf${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".48" stop-color="${a}"/><stop offset=".52" stop-color="${b}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')+
 `<radialGradient id="dz_kubbe" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#eef4f8"/><stop offset=".45" stop-color="#8aa4b8"/><stop offset="1" stop-color="#3a5064"/></radialGradient>
 <radialGradient id="dz_altin" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff4c0"/><stop offset=".5" stop-color="#d8a838"/><stop offset="1" stop-color="#6a4a10"/></radialGradient>
 <radialGradient id="dz_yer" cx=".48" cy=".45" r=".55"><stop offset="0" stop-color="#e2d2a6" stop-opacity=".78"/><stop offset=".6" stop-color="#cdb98c" stop-opacity=".5"/><stop offset="1" stop-color="#b8a478" stop-opacity="0"/></radialGradient>
 <radialGradient id="dz_ates"><stop offset="0" stop-color="#fff2a0"/><stop offset=".35" stop-color="#ff9a2a" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a00" stop-opacity="0"/></radialGradient>
 <radialGradient id="dz_cadir" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fbf4e4"/><stop offset="1" stop-color="#b8a888"/></radialGradient>
 <radialGradient id="dz_pin" cx=".35" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></radialGradient>
 <radialGradient id="dz_rozet" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#6a2018"/><stop offset="1" stop-color="#2a0a06"/></radialGradient>`;}
function evPoly(x,y,w,h,rot,y0,y1,dx,dy){const a=rot/57.2958,c=Math.cos(a),sn=Math.sin(a),P=[[-w/2,y0],[w/2,y0],[w/2,y1],[-w/2,y1]].map(([px,py])=>[(x+(dx||0)+px*c-py*sn).toFixed(2),(y+(dy||0)+px*sn+py*c).toFixed(2)]);return 'M'+P.map(p=>p.join(' ')).join('L')+'Z';}
function evToplu(evler){/* evler: [x,y,w,h,rot,gi] -> az sayıda path */const gol=[],ac={},ko={};evler.forEach(([x,y,w,h,r,gi])=>{gol.push(evPoly(x,y,w,h,r,-h/2,h/2,.16,.2));(ac[gi]=ac[gi]||[]).push(evPoly(x,y,w,h,r,-h/2,0));(ko[gi]=ko[gi]||[]).push(evPoly(x,y,w,h,r,0,h/2));});
 return `<path d="${gol.join('')}" fill="#1a0e04" opacity=".38"/>`+Object.keys(ac).map(gi=>`<path d="${ac[gi].join('')}" fill="${CATI_RENK[gi][0]}"/><path d="${ko[gi].join('')}" fill="${CATI_RENK[gi][1]}"/>`).join('');}
function kusBakisi(k,lv){const c=CITIES[k],E=CITY_EK[k],kul=E.kul,rk=sahipRenk(k),b=E.b,s=1.9+b*0.75+(lv>=3?0.3:0),h=hsh(k);
 const isl=['osm','saf','kir'].includes(kul),rus=kul==='mos',cat=isl?CATI.isl:rus?CATI.rus:CATI.avr;
 const EV=[];const n=6+b*3+(lv>=3?6:0);
 for(let i=0;i<n;i++){const a=((h>>>(i%24))%360)/57.3+i*2.39,d=s*(0.32+0.6*(((h>>>((i*7)%27))%100)/100)),x=c.x+Math.cos(a)*d,y=c.y+Math.sin(a)*d*0.8;
  const w=0.72+((h>>>(i%20))%3)*0.2,hh=w*(0.62+((h>>>(i%17))%3)*0.1);EV.push([x,y,w,hh,((h>>>(i%13))%50)-25,cat[i%3]]);}const ev=evToplu(EV);
 let sur='';if(b>=2){const kule=`<path d="${Array.from({length:6+b*2},(_,i)=>{const a=i/(6+b*2)*6.283,x=c.x+Math.cos(a)*s,y=c.y+Math.sin(a)*s*0.82;return `M${F2(x-.42)} ${F2(y)}a.42 .42 0 1 0 .84 0a.42 .42 0 1 0 -.84 0`;}).join('')}" fill="#e4d8b8" stroke="#4a3a24" stroke-width=".12"/>`;
  sur=`<ellipse cx="${F2(c.x+.15)}" cy="${F2(c.y+.25)}" rx="${F2(s)}" ry="${F2(s*0.82)}" fill="none" stroke="#1a0e04" stroke-width=".7" opacity=".35"/><ellipse cx="${F2(c.x)}" cy="${F2(c.y)}" rx="${F2(s)}" ry="${F2(s*0.82)}" fill="none" stroke="#4a3a24" stroke-width=".72"/><ellipse cx="${F2(c.x)}" cy="${F2(c.y)}" rx="${F2(s)}" ry="${F2(s*0.82)}" fill="none" stroke="#e8dcbc" stroke-width=".42"/>${kule}`;}
 const R=0.5+b*0.2;let mz;
 if(isl)mz=`<circle cx="${F2(c.x+.2)}" cy="${F2(c.y+.15)}" r="${F2(R+.12)}" fill="#1a0e04" opacity=".35"/><rect x="${F2(c.x-R*1.1)}" y="${F2(c.y-R*0.2)}" width="${F2(R*2.2)}" height="${F2(R*1.1)}" rx=".15" fill="#e8dcc4" stroke="#6a5a40" stroke-width=".08"/><circle cx="${F2(c.x)}" cy="${F2(c.y-.1)}" r="${F2(R)}" fill="url(#dz_kubbe)" stroke="#2a3a48" stroke-width=".08"/>${b>=2?[-1,1].map(q=>`<path d="M${F2(c.x+q*R*1.35)} ${F2(c.y+.2)} l.55 .45" stroke="#1a0e04" stroke-width=".2" opacity=".3"/><circle cx="${F2(c.x+q*R*1.35)}" cy="${F2(c.y+.2)}" r=".24" fill="#f6f0e2" stroke="#5a4a30" stroke-width=".07"/>`).join(''):''}`;
 else if(rus)mz=[[-0.5,0.1,0.8],[0.45,0,0.65],[0,-0.55,0.55]].map(([dx,dy,r])=>`<circle cx="${F2(c.x+dx+.15)}" cy="${F2(c.y+dy+.18)}" r="${F2(r*R)}" fill="#1a0e04" opacity=".3"/><circle cx="${F2(c.x+dx)}" cy="${F2(c.y+dy)}" r="${F2(r*R)}" fill="url(#dz_altin)" stroke="#5a3a08" stroke-width=".06"/>`).join('');
 else mz=`<g transform="translate(${F2(c.x)} ${F2(c.y)}) rotate(-12)"><rect x="${F2(-R*1.5+.18)}" y="${F2(-R*0.42+.22)}" width="${F2(R*3)}" height="${F2(R*0.84)}" rx=".1" fill="#1a0e04" opacity=".35"/><rect x="${F2(-R*0.42+.18)}" y="${F2(-R*1.1+.22)}" width="${F2(R*0.84)}" height="${F2(R*2.1)}" rx=".1" fill="#1a0e04" opacity=".35"/><rect x="${F2(-R*1.5)}" y="${F2(-R*0.42)}" width="${F2(R*3)}" height="${F2(R*0.84)}" rx=".1" fill="url(#dz_rf7)"/><rect x="${F2(-R*0.42)}" y="${F2(-R*1.1)}" width="${F2(R*0.84)}" height="${F2(R*2.1)}" rx=".1" fill="url(#dz_rf6)"/><circle cx="${F2(-R*1.45)}" cy="0" r="${F2(R*0.38)}" fill="#6a5a4a" stroke="#2a1d0e" stroke-width=".06"/></g>`;
 return `<g class="city" data-c="${k}">${MI.golge(c.x+.4,c.y+.5,s+.7,s*0.82+.6,.22)}<ellipse cx="${F2(c.x)}" cy="${F2(c.y)}" rx="${F2(s+.9)}" ry="${F2(s*0.82+.8)}" fill="url(#dz_yer)"/>${ev}${sur}${mz}${MI.flama(c.x+s*0.45,c.y-s*0.5,2.6+b*0.3,rk,0.85+b*0.1)}</g>`;}
function koylerSVG(){let s='';Object.values(YER).filter(Y=>Y.tur==='koy').forEach(Y=>{const x=Y.x,y=Y.y,sec=S.hedefYer===Y.id,h=hsh(Y.id);
 const tarla={bugday:'#d8b84a',arpa:'#c8b860',uzum:'#6a3a5a',zeytin:'#6a7a3a',ipek:'#7aa04a',yun:'#e8e0c8',at:'#8a6a3a',balik:'#3a7a9a'}[Y.g]||'#a8a05a';
 const kul=SEHIR_KULTUR(Y.c),cat=['osm','saf','kir'].includes(kul)?CATI.isl:kul==='mos'?CATI.rus:CATI.avr;const r=(h%40)-20;
 s+=`<g class="koy" data-y="${Y.id}"><path d="${evPoly(x-1.15,y+.95,2.1,1.3,r,-.65,.65)}${evPoly(x+1.1,y+1.05,1.8,1.1,r,-.55,.55)}" fill="${tarla}" opacity=".72"/>
 ${evToplu([[x-.7,y-.35,.7,.5,r/2,cat[0]],[x+.35,y-.6,.62,.45,-r/3,cat[1]],[x+.1,y+.05,.55,.42,r/4,cat[2]]])}
 ${Y.elit?`<circle cx="${F2(x)}" cy="${F2(y)}" r="2.2" fill="none" stroke="#e8c25a" stroke-width=".22" stroke-dasharray=".5 .35"/>`:''}${sec?`<circle cx="${F2(x)}" cy="${F2(y)}" r="2.8" fill="none" stroke="#f2c75c" stroke-width=".35"/>`:''}<text x="${F2(x)}" y="${F2(y+2.9)}" class="klbl">${Y.ad}</text></g>`;});return s;}
function askerKumesi(x,y,renk,n,sc){sc=sc||1;let s='';for(let i=0;i<n;i++){const cx=x+((i%3)-1)*0.75*sc,cy=y+Math.floor(i/3)*0.6*sc;s+=`<ellipse cx="${F2(cx+.12)}" cy="${F2(cy+.32*sc)}" rx="${F2(.34*sc)}" ry="${F2(.14*sc)}" fill="#1a0e04" opacity=".35"/><ellipse cx="${F2(cx)}" cy="${F2(cy)}" rx="${F2(.3*sc)}" ry="${F2(.36*sc)}" fill="${renk}" stroke="#1a0e04" stroke-width="${F2(.06*sc)}"/><circle cx="${F2(cx)}" cy="${F2(cy-.42*sc)}" r="${F2(.18*sc)}" fill="#e8c8a0"/>`;}return s;}
function ordularSVG(){let s='';Object.keys(CITIES).filter(k=>CITY_EK[k].b>=2).forEach(k=>{const c=CITIES[k],h=hsh('ordu'+k),a=(h%360)/57.3+S.gun*0.04,d=5.2+CITY_EK[k].b,x=clamp(c.x+Math.cos(a)*d,5,315),y=clamp(c.y+Math.sin(a)*d*0.8,22,186),rk=KUL_RENK[CITY_EK[k].kul],n=(60+(h%9)*20)*CITY_EK[k].b;
 s+=`<g class="lordordu">${askerKumesi(x-.2,y-.2,rk,6,1)}${MI.flama(x+1.4,y+.6,3.2,rk,.9)}<text x="${x}" y="${(y+2.6).toFixed(2)}" class="klbl ordulbl">${CITY_EK[k].lord.split(' ').slice(-1)[0]} · ${n}</text></g>`;});return s;}
function haydutlarSVG(){let s='';ROADS.forEach(([p,q])=>{if(!yolHaydutlu(p,q))return;const A=CITIES[p],B=CITIES[q],t=0.4+(hsh(p+q)%20)/100,x=A.x+(B.x-A.x)*t,y=A.y+(B.y-A.y)*t;
 s+=`<g class="hay"><circle cx="${F2(x+.15)}" cy="${F2(y+.2)}" r="1.35" fill="#1a0e04" opacity=".35"/><circle cx="${F2(x)}" cy="${F2(y)}" r="1.3" fill="url(#dz_rozet)" stroke="#d8483a" stroke-width=".22"/><g transform="translate(${F2(x)} ${F2(y)})">${MI.kilic(.85,0)}${MI.kilic(.85,90)}</g><text x="${F2(x)}" y="${F2(y+3)}" class="klbl haylbl">haydutlar</text></g>`;});return s;}
function yerSimge(Y,lv){const x=Y.x,y=Y.y,t=Y.tur;let g='';if(t==='cete')return ceteSimge(Y);
 if(t==='kamp')g=`<circle cx="${F2(x)}" cy="${F2(y+.3)}" r="1.4" fill="url(#dz_ates)"/>${[[-0.9,0],[0.8,-0.3]].map(([dx,dy])=>`<path d="M${F2(x+dx-1)} ${F2(y+dy+.7)} Q${F2(x+dx-.45)} ${F2(y+dy+.1)} ${F2(x+dx)} ${F2(y+dy-.9)} Q${F2(x+dx+.45)} ${F2(y+dy+.1)} ${F2(x+dx+1)} ${F2(y+dy+.7)}Z" fill="#8a6a44" stroke="#2a1a08" stroke-width=".08"/><path d="M${F2(x+dx)} ${F2(y+dy-.9)} Q${F2(x+dx+.45)} ${F2(y+dy+.1)} ${F2(x+dx+1)} ${F2(y+dy+.7)} L${F2(x+dx)} ${F2(y+dy+.7)}Z" fill="#5a4024"/>`).join('')}${MI.flama(x+.2,y-.6,1.8,'#8a1a12',.6)}`;
 else if(t==='kacak')g=`<circle cx="${F2(x)}" cy="${F2(y)}" r="1.5" fill="url(#dz_ates)"/><path d="M${F2(x-.6)} ${F2(y+.4)} l1.2 -.3 M${F2(x-.5)} ${F2(y-.1)} l1 .5" stroke="#3a2410" stroke-width=".18"/><ellipse cx="${F2(x-1.3)}" cy="${F2(y+.5)}" rx=".5" ry=".22" fill="#5a4a3a"/><ellipse cx="${F2(x+1.2)}" cy="${F2(y+.6)}" rx=".5" ry=".22" fill="#6a5a44"/>`;
 else if(t==='harabe')g=`${[[-1,0,1.2],[-.2,-.1,.7],[.7,0,1]].map(([dx,dy,hh])=>`<rect x="${F2(x+dx-.22+.15)}" y="${F2(y+dy-hh+.2)}" width=".44" height="${F2(hh)}" fill="#1a0e04" opacity=".3"/><rect x="${F2(x+dx-.22)}" y="${F2(y+dy-hh)}" width=".44" height="${F2(hh)}" rx=".08" fill="#e6dcc4" stroke="#6a5a40" stroke-width=".07"/>`).join('')}<path d="M${F2(x-1.2)} ${F2(y-1.2)} Q${F2(x-.6)} ${F2(y-1.9)} ${F2(x)} ${F2(y-1.3)}" stroke="#d8ccb0" stroke-width=".3" fill="none"/><rect x="${F2(x+.2)}" y="${F2(y+.3)}" width=".9" height=".4" rx=".1" fill="#cfc4aa" transform="rotate(14 ${F2(x+.6)} ${F2(y+.5)})"/>`;
 else if(t==='oba')g=[[-0.9,0.2,0.6],[0.5,-0.2,0.7],[0.2,0.8,0.5]].map(([dx,dy,r])=>`<circle cx="${F2(x+dx+.15)}" cy="${F2(y+dy+.2)}" r="${r}" fill="#1a0e04" opacity=".3"/><circle cx="${F2(x+dx)}" cy="${F2(y+dy)}" r="${r}" fill="url(#dz_cadir)" stroke="#6a5a3a" stroke-width=".07"/><circle cx="${F2(x+dx)}" cy="${F2(y+dy)}" r="${F2(r*.3)}" fill="#8a6a44"/>`).join('');
 else g=`<ellipse cx="${F2(x)}" cy="${F2(y+.2)}" rx="1.7" ry="1.1" fill="#8a7050"/><ellipse cx="${F2(x-.3)}" cy="${F2(y-.1)}" rx="1.2" ry=".7" fill="#a88a64"/><path d="M${F2(x-.5)} ${F2(y+.6)} Q${F2(x-.5)} ${F2(y-.3)} ${F2(x)} ${F2(y-.3)} Q${F2(x+.5)} ${F2(y-.3)} ${F2(x+.5)} ${F2(y+.6)}Z" fill="#1a0e04"/><rect x="${F2(x+.8)}" y="${F2(y+.5)}" width=".7" height=".4" rx=".1" fill="#5a4024"/>`;
 return g;}
function yerlerSVG(lv){return Object.values(YER).filter(Y=>Y.tur!=='koy'&&!Y.olu).map(Y=>{const sec=S.hedefYer===Y.id,son=S.yerGun&&S.yerGun[Y.id]!=null&&S.gun-S.yerGun[Y.id]<60;
 return `<g class="yer${son?' son':''}" data-y="${Y.id}"><circle cx="${F2(Y.x)}" cy="${F2(Y.y)}" r="${lv>=3?2.4:2}" fill="#f2e6c4" opacity=".28"/>${yerSimge(Y,lv)}${sec?`<circle cx="${F2(Y.x)}" cy="${F2(Y.y)}" r="2.6" fill="none" stroke="#f2c75c" stroke-width=".4"/>`:''}${lv>=3||Y.tur==='cete'?`<text x="${F2(Y.x)}" y="${F2(Y.y+3.4)}" class="klbl yerlbl${Y.tur==='cete'?' haylbl':''}">${Y.tur==='cete'?esc(Y.ad.replace(/ çetesi$/,''))+' · '+ceteGoster(Y):Y.ad}</text>`:''}</g>`;}).join('');}
function kervanlarSVG(){return (S.kervanlar||[]).map(kv=>{const A=CITIES[kv.from],B=CITIES[kv.to],p=1-kv.kalan/Math.max(1,kv.toplamGun),x=A.x+(B.x-A.x)*p,y=A.y+(B.y-A.y)*p;
 return `<g class="kvsvg" transform="translate(${F2(x)} ${F2(y)})"><circle r="2" fill="#6fd18a" opacity=".25"/>${kv.gemi?gemiCiz(0.45,'#2f8a4a'):deveCiz(0.75)}</g>`;}).join('');}
function deveCiz(sc,yuk){sc=sc||1;return `<g transform="scale(${sc})"><ellipse cy="1.25" rx="2.4" ry=".45" fill="#1a0e04" opacity=".3"/><path d="M-1.8 .9 V-.1 M-1.1 .9 V0 M1 .9 V0 M1.6 .9 V-.1" stroke="#6a4a2a" stroke-width=".3" stroke-linecap="round"/><path d="M-2 -.1 Q-2.1 -.9 -1.4 -1 Q-1 -2 -.3 -1.1 Q.3 -2.1 .9 -1.1 Q1.5 -1 1.8 -.6 Q2.3 -1.4 2.5 -2 Q2.8 -2.3 3.1 -2.05 L3.2 -1.8 L2.8 -1.7 Q2.6 -.9 2 -.1 Q1 .35 -.2 .3 Q-1.6 .35 -2 -.1Z" fill="#c8a06a" stroke="#5a3a1a" stroke-width=".12"/><path d="M-1.1 -1.05 Q-.3 -1.4 .6 -1.1 L.4 -.5 L-1 -.5Z" fill="${yuk||'#9a2a1e'}" stroke="#3a1a0a" stroke-width=".08"/></g>`;}
function gemiCiz(sc,renk){sc=sc||1;return `<g transform="scale(${sc})"><path d="M-5.2 .5 Q0 1.3 5.2 .5 Q4.6 2.7 0 2.8 Q-4.6 2.7 -5.2 .5Z" fill="#6a4424" stroke="#2a180c" stroke-width=".2"/><path d="M-4.6 1.2 Q0 1.9 4.6 1.2" stroke="#c8a06a" stroke-width=".25" fill="none"/><path d="M0 .7 V-7" stroke="#3a2414" stroke-width=".35"/><path d="M.3 -6.6 Q4.6 -4 4 -1 Q2.2 -.5 .3 -.5Z" fill="#f2eada" stroke="#8a7a5a" stroke-width=".15"/><path d="M-.3 -5.4 Q-3.4 -3.4 -3 -1.1 Q-1.6 -.7 -.3 -.8Z" fill="#e4d8bc" stroke="#8a7a5a" stroke-width=".12"/>${MI.flama(0,-6.6,1.3,renk||'#c0392b',.6)}</g>`;}
function gemiSVG(){return `<g class="gemi">${gemiCiz(1,KUL_RENK[S.civ?S.civ.k:'osm']||'#c0392b')}<path class="dalgacik" d="M-6 3.2 q1.5 -1 3 0 t3 0 t3 0 t3 0" stroke="#cfe8f4" stroke-width=".35" fill="none"/></g>`;}
function birlikSVG(a){const P=yolXY(a),rk=KUL_RENK[S.civ?S.civ.k:'osm']||'#c0392b';
 return `<g id="birlik" class="${a.deniz&&denizde(P.x,P.y)?'gemide':'karada'}" transform="translate(${P.x.toFixed(2)} ${P.y.toFixed(2)})">${a.deniz?gemiSVG():''}<g class="byon" transform="scale(${P.sol?-1:1} 1)">
 <circle class="toz t1" cx="-4.5" cy="1.6" r="1.2" fill="#d8c8a0" opacity=".7"/><circle class="toz t2" cx="-6.5" cy="1.2" r="1" fill="#d8c8a0" opacity=".6"/><circle class="toz t3" cx="-8" cy="1.8" r=".8" fill="#d8c8a0" opacity=".5"/>
 <ellipse cx="0" cy="2.7" rx="4" ry=".85" fill="#1a0e04" opacity=".4"/>
 <g class="bzipla"><path class="bac b1" d="M-1.9 .5 L-2.5 2.6" stroke="#3a2414" stroke-width=".55" stroke-linecap="round"/><path class="bac b2" d="M1.9 .5 L2.5 2.6" stroke="#3a2414" stroke-width=".55" stroke-linecap="round"/><path class="bac b3" d="M-1.2 .6 L-1 2.6" stroke="#2a180c" stroke-width=".55" stroke-linecap="round"/><path class="bac b4" d="M1.2 .6 L1 2.6" stroke="#2a180c" stroke-width=".55" stroke-linecap="round"/>
 <path d="M-2.9 -.1 Q-3.9 .3 -3.8 1.7 Q-3.3 .9 -2.6 .5" fill="#2a180c"/>
 <path d="M-2.8 -.2 Q-2.7 -1.3 -1.1 -1.25 L1.5 -1.3 Q2.3 -1.4 2.8 -2.3 L3.4 -3 Q4.1 -3.2 4.4 -2.5 L4.2 -1.9 Q3.7 -1.6 3.3 -.9 Q3 .55 1.7 .6 L-1.7 .7 Q-2.9 .75 -2.8 -.2Z" fill="#7a4e2a" stroke="#2a180c" stroke-width=".14"/><path d="M-2 -1 Q0 -1.55 2.3 -1.6" stroke="#a87448" stroke-width=".35" fill="none" opacity=".7"/>
 <path d="M3 -2.6 Q3.4 -3.6 4 -3.1" stroke="#2a180c" stroke-width=".35" fill="none"/>
 <path d="M-.9 -1.2 Q-1 -2.9 .1 -3 Q1.1 -2.9 1 -1.2Z" fill="#9a1f1f" stroke="#2a0c08" stroke-width=".1"/><circle cx=".05" cy="-3.6" r=".7" fill="#e6c09a" stroke="#5a3a1a" stroke-width=".08"/><ellipse cx=".05" cy="-4.15" rx=".8" ry=".5" fill="#f6f0e2" stroke="#8a7a5a" stroke-width=".07"/>
 <path d="M-.5 -2.2 L-.5 -8.4" stroke="#3a2414" stroke-width=".3" stroke-linecap="round"/><path class="bayrak" d="M-.5 -8.4 Q1.2 -8.9 2.9 -8 Q1.7 -7.6 2.6 -6.9 Q1 -7.1 -.5 -6.8Z" fill="${rk}" stroke="#2a1d0e" stroke-width=".12"/></g></g></g>`;}

function ambiyansSVG(lv){const hf=Math.floor(S.gun/7),sz=lv>1?0.75:1;let s='';
 const kara=ROADS.filter(([p,q])=>!DENIZ_YOL.includes(yolAnahtar(p,q))),deniz=ROADS.filter(([p,q])=>DENIZ_YOL.includes(yolAnahtar(p,q)));
 const yol=(A,B)=>`M${A.x.toFixed(1)} ${A.y.toFixed(1)} L${B.x.toFixed(1)} ${B.y.toFixed(1)}`;
 for(let i=0;i<9;i++){const r=kara[hsh('kv'+hf+i)%kara.length],[p,q]=i%2?r:[r[1],r[0]],A=CITIES[p],B=CITIES[q],L=Math.hypot(B.x-A.x,B.y-A.y),d=(L*1.1).toFixed(0);
  s+=`<g class="amb"><animateMotion dur="${d}s" repeatCount="indefinite" begin="-${(hsh('b'+i+hf)%d)}s" path="${yol(A,B)}"/><g transform="scale(${sz})">${deveCiz(.8)}<g transform="translate(-4.2 .2)">${deveCiz(.7,"#2a5a8a")}</g></g></g></g>`;}
 const buyuk=Object.keys(CITIES).filter(c=>CITY_EK[c].b>=2);
 for(let i=0;i<5;i++){const c=buyuk[hsh('or'+hf+i)%buyuk.length],kom=komsular(c).filter(x=>!DENIZ_YOL.includes(yolAnahtar(c,x)));if(!kom.length)continue;const h=kom[hsh('oh'+i+hf)%kom.length],A=CITIES[c],B=CITIES[h],d=(Math.hypot(B.x-A.x,B.y-A.y)*1.6).toFixed(0),rk=sahipRenk(c);
  s+=`<g class="amb"><animateMotion dur="${d}s" repeatCount="indefinite" begin="-${hsh('ob'+i)%d}s" path="${yol(A,B)} L${A.x.toFixed(1)} ${A.y.toFixed(1)}"/><g transform="scale(${sz})">${askerKumesi(0,0,rk,6,.9)}${MI.flama(1.6,.8,3.6,rk,.8)}</g></g></g>`;}
 for(let i=0;i<Math.min(4,deniz.length);i++){const r=deniz[(hf+i)%deniz.length],[p,q]=i%2?r:[r[1],r[0]],A=CITIES[p],B=CITIES[q],d=(Math.hypot(B.x-A.x,B.y-A.y)*0.9).toFixed(0);
  s+=`<g class="amb"><animateMotion dur="${d}s" repeatCount="indefinite" begin="-${hsh('gs'+i)%d}s" path="${yol(A,B)}"/><g transform="scale(${sz})">${gemiCiz(.5,"#efe6d2")}</g></g></g>`;}
 if(S.sehir&&!(S.aktif&&S.aktif.tur==='yol')){const kom=komsular(S.sehir).filter(x=>!DENIZ_YOL.includes(yolAnahtar(S.sehir,x)));if(kom.length>=1){const a=CITIES[kom[hf%kom.length]],m=CITIES[S.sehir],b=CITIES[kom[(hf+1)%kom.length]],rk=sahipRenk(kom[hf%kom.length]);
  s+=`<g class="amb gecen"><animateMotion dur="40s" repeatCount="indefinite" path="M${a.x.toFixed(1)} ${a.y.toFixed(1)} L${(m.x+2).toFixed(1)} ${(m.y+3).toFixed(1)} L${b.x.toFixed(1)} ${b.y.toFixed(1)}"/><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.1;.85;.95;1" dur="40s" repeatCount="indefinite"/><g transform="scale(${sz*1.1})">${askerKumesi(0,0,rk,6,1)}${MI.flama(1.8,.9,4.2,rk,.9)}</g></g></g>`;}}
 return s;}
/* yeni silahlar ve demirci listesi */

function sehirNokta(k,ben){const c=CITIES[k],E=CITY_EK[k],r=2.2+E.b*0.55;return `<g class="city" data-c="${k}">${MI.golge(c.x+.35,c.y+.45,r+.3,r+.2,.35)}${E.b>=3?`<circle cx="${c.x}" cy="${c.y}" r="${F2(r+1.3)}" fill="none" stroke="#f2d27a" stroke-width=".55" opacity=".9"/><circle cx="${c.x}" cy="${c.y}" r="${F2(r+1.3)}" fill="none" stroke="#2a1a08" stroke-width=".18" opacity=".7"/>`:''}<circle cx="${c.x}" cy="${c.y}" r="${F2(r)}" fill="${sahipRenk(k)}" stroke="${ben?'#fff':'#2a1a08'}" stroke-width="${ben?1.1:0.55}"/><circle cx="${c.x}" cy="${c.y}" r="${F2(r)}" fill="url(#dz_pin)"/></g>`;}

Object.assign(SILAHLAR,{
 elbalta:{ad:'El baltası',girdi:{maden:1,kereste:1,komur:1},zor:0,gun:2,b:60,s:[72,10,40,68,40]},
 kargi:{ad:'Süvari kargısı',girdi:{maden:1,kereste:4,komur:1},zor:60,gun:3,b:95,s:[10,96,22,48,100]},
 ikielli:{ad:'İki elli kılıç (Zweihänder)',girdi:{maden:4,komur:2,kereste:1,deri:1},zor:260,gun:5,b:260,s:[97,55,38,35,92]},
 arbalet:{ad:'Arbalet',girdi:{kereste:3,maden:1,boynuz:1},zor:120,gun:4,b:150,s:[0,95,0,32,96]}});
