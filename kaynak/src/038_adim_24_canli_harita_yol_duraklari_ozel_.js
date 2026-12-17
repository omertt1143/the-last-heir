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
