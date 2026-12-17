/* ===== ADIM 156b: dünya motoru — sen hiçbir şey yapmasan da devletler yükselir, çöker, şehir el değiştirir ===== */
(function(){
const DK=['osm','ven','alm','mos','kir','saf','ita','fra','leh'];
const SUF={osm:'Bey',saf:'Han',kir:'Mirza',mos:'Knez',alm:'von ',fra:'de ',ven:'Contarini',leh:'Pan',ita:'di '};
const UNV={osm:'Sancakbeyi',saf:'Beylerbeyi',kir:'Bey',mos:'Voyvoda',leh:'Starosta',alm:'Hauptmann',fra:'Vali',ita:'Vali',ven:'Provveditore'};
const rn=Math.random;
const P=()=>{S.dn156=S.dn156||{};DK.forEach(k=>{if(!S.dn156[k])S.dn156[k]={m:(rn()-0.5)*0.6,era:'durgun',t:Math.round(365*(1+rn()*4)),tm:0};});return S.dn156;};
const sahipler=k=>Object.keys(CITIES).filter(c=>sahipOf(c)===k);
const guc=k=>{let g=0;sahipler(k).forEach(c=>{try{g+=CITY_EK[c].b*30+sehirGarnizon(c)*0.25;}catch(e){}});return g;};
const cg=c=>{try{return CITY_EK[c].b*30+sehirGarnizon(c)*0.25;}catch(e){return 40;}};
const dist=(a,b)=>Math.hypot(CITIES[a].x-CITIES[b].x,CITIES[a].y-CITIES[b].y);
const ERA_YAZI={yuk:{osm:'Osmanlı sarayında yeni bir enerji var; ordu ve hazine toparlanıyor.',ven:'Venedik tersaneleri gece gündüz çalışıyor; Signoria yeni bir seferin hazırlığında.',alm:'Alman prensleri bir araya geldi; imparatorluk ordusu güçleniyor.',mos:'Moskova’da bojarlar sustu, çar ordusunu büyütüyor.',kir:'Kırım hanı atlıları toplamaya başladı; akınlar sıklaşıyor.',saf:'Şah ordusunu yeniden düzenledi; Kızılbaş süvarileri sınıra çekiliyor.',ita:'İtalyan bankerleri ve paralı kondotiyerler yeni bir ittifak kurdu.',fra:'Fransız kralı soyluları toparladı; ordu İtalya ve Ren sınırına çekiliyor.',leh:'Lehistan’da Sejm kralın etrafında birleşti; kanatlı süvariler sınıra iniyor.'},
 cok:{osm:'Osmanlı’da taht kavgaları ve yeniçeri huzursuzluğu başladı; sınır beyleri kendi başına buyruk.',ven:'Venedik’te hazine boş, donanma çürüyor; konsey kavgalı.',alm:'Alman prenslikleri arasında din kavgaları; imparatorluk dağılıyor.',mos:'Moskova’da bojar isyanları; çarın otoritesi sarsıldı.',kir:'Kırım’da han sülalesi kavgada; mirzalar ayrı yürüyor.',saf:'Şah sarayında Kızılbaş boyları birbirine girdi; ülke zayıfladı.',ita:'İtalyan şehir devletleri birbirine düştü; paralı askerler maaş bekliyor.',fra:'Fransa’da din savaşları alevlendi; kral otoritesini yitiriyor.',leh:'Lehistan soyluları krala karşı birleşti; Sejm çalışamıyor.'}};
const SADI=k=>KUL_AD[k]||({ita:'İtalyan devletleri',fra:'Fransa',leh:'Lehistan'}[k])||k;
function yeniEra(k,Q,sayi){const o=sayi/Math.max(1,Object.keys(CITIES).length);
 // büyük devlet çöküşe, küçük devlet yükselişe daha yatkın
 const wy=0.25+(0.2-o)*0.8,wc=0.25+(o-0.15)*0.9;let x=rn()*(wy+wc+0.5);
 if(x<Math.max(0.05,wy)){Q.era='yuk';Q.tm=0.45+rn()*0.5;}else if(x<Math.max(0.05,wy)+Math.max(0.05,wc)){Q.era='cok';Q.tm=-(0.45+rn()*0.5);}else{Q.era='durgun';Q.tm=(rn()-0.5)*0.3;}
 Q.t=Math.round(365*(2+rn()*7));
 if(Q.era!=='durgun'&&sayi>0){try{akisEkle((Q.era==='yuk'?'📈 ':'📉 ')+ERA_YAZI[Q.era][k],'dunya');}catch(e){}}}
function aktar(A,B,c){S.sahip=S.sahip||{};S.sahip[c]=A;S.lordAd=S.lordAd||{};
 try{const suf=A==='alm'||A==='fra'||A==='ita'?SUF[A]+CITIES[c].ad:SUF[A]||'';S.lordAd[c]=(typeof erkekAd==='function'?erkekAd(A):'Ali')+' '+suf;S.unvanAd=S.unvanAd||{};S.unvanAd[c]=UNV[A]||'Vali';S.garAI=S.garAI||{};S.garAI[c]=-40;if(typeof lordUygula==='function')lordUygula();if(S.hizmet&&S.hizmet.lord===c){gunlukYaz('Hizmetindeki lordun şehri düştü; hizmetin sona erdi.');S.hizmet=null;}}catch(e){}
 try{if(S.mulk&&S.mulk[c])return;akisEkle(`⚔ ${SADI(A)}, ${ekle(CITIES[c].ad,'yi')} ${SADI(B)} elinden aldı!`,'savas');}catch(e){}
 S.dunyaLog156=(S.dunyaLog156||[]);S.dunyaLog156.unshift({gun:S.gun,c,A,B});S.dunyaLog156=S.dunyaLog156.slice(0,300);}
function saldiri(A,Pm){const SA=sahipler(A);if(!SA.length)return false;
 const adaylar=[];DK.forEach(B=>{if(B===A)return;const SB=sahipler(B);if(SB.length<3)return;
  SB.forEach(c=>{if(S.mulk&&S.mulk[c])return;let d=1e9;SA.forEach(a=>{d=Math.min(d,dist(a,c));});if(d<=45)adaylar.push({B,c,d,w:(1/(1+d/18))*(1+Math.min(1.5,((S.tf156&&S.tf156.kr[c])?S.tf156.kr[c].borc/(CITY_EK[c].b*4000):0)))*(1.3-0.5*Pm[B].m)*(typeof DUSMANLAR!=='undefined'&&DUSMANLAR.some(x=>(x[0]===A&&x[1]===B)||(x[0]===B&&x[1]===A))?2:1)*((S.sv193&&((S.sv193[A+'|'+B]||0)>(S.gun||0)||(S.sv193[B+'|'+A]||0)>(S.gun||0)))?3:1)*(CITY_EK[c].b>=3?(Pm[A].m>0.6?0.6:0.15):1)/Math.sqrt(CITY_EK[c].b)});});});
 if(!adaylar.length)return false;
 let t=adaylar.reduce((a,x)=>a+x.w,0)*rn(),h=adaylar[adaylar.length-1];for(const x of adaylar){t-=x.w;if(t<=0){h=x;break;}}
 const gA=guc(A)*(1+0.5*Pm[A].m),gB=guc(h.B)*(1+0.5*Pm[h.B].m)*0.55+cg(h.c);const r=gA/Math.max(20,gB);
 const p=(1/(1+Math.exp(-1.7*Math.log(r))))*Math.max(0.15,1.4-2.8*(SA.length/47));
 if(rn()<p){aktar(A,h.B,h.c);Pm[A].m=Math.min(1,Pm[A].m+0.12);Pm[h.B].m=Math.max(-1,Pm[h.B].m-0.15);
  if(Pm[A].m>0.75&&rn()<0.3)Pm[A].zincir=1;return true;}
 Pm[A].m=Math.max(-1,Pm[A].m-0.08);return false;}
function dunyaAy(){const Pm=P();const n=Object.keys(CITIES).length;
 DK.forEach(k=>{const Q=Pm[k],s=sahipler(k).length;Q.t-=30;if(s/47>0.3&&Q.era!=='cok'&&rn()<0.3){Q.era='cok';Q.tm=-(0.5+rn()*0.4);Q.t=Math.round(365*(2+rn()*4));try{akisEkle('📉 '+ERA_YAZI.cok[k],'dunya');}catch(e){}}else if(s/47<0.1&&Q.era!=='yuk'&&rn()<0.3){Q.era='yuk';Q.tm=0.5+rn()*0.4;Q.t=Math.round(365*(2+rn()*4));try{akisEkle('📈 '+ERA_YAZI.yuk[k],'dunya');}catch(e){}}if(Q.t<=0)yeniEra(k,Q,s);Q.m=Math.max(-1,Math.min(1,Q.m+(Q.tm-Q.m)*0.12+(rn()-0.5)*0.12));});
 const sira=DK.slice().sort(()=>rn()-0.5);const dz=(typeof Z==='function'&&Z().dusman)||1;
 sira.forEach(k=>{const Q=Pm[k];if(!sahipler(k).length)return;const pay=sahipler(k).length/47,p=((0.02+0.06*Math.max(0,Q.m))*Math.min(1.3,dz)+(Q.zincir?0.5:0))*Math.max(0.08,1.6-4.2*pay);Q.zincir=0;if(rn()<p)saldiri(k,Pm);});}
const _gi156=gunIsle;gunIsle=function(){const r=_gi156.apply(this,arguments);try{if(S&&S.gun%30===7)dunyaAy();}catch(e){if(window.console)console.error('dunya156',e);}return r;};
/* yıkım: bir devletin elinde hiç şehir kalmayınca (oyuncu son şehri alınca) */
window.__dn156={dunyaAy,P,guc,sahipler,DK,aktar};
})();
