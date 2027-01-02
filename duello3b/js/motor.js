/* DÜELLO MOTORU: yalnız kural. Çizim, ses ve dövüşçü bilmez; her dönemle çalışır.
   YÖNLÜ DÖVÜŞ: kılıç önce bir yana GERİLİR (yön görünür, beklenebilir, değiştirilebilir), bırakınca SAVRULUR.
   Savunma ancak aynı yana kalkarsa tutar ve tutulduğu sürece durur. Gerili kılıcın yönünü değiştirmek ya da bloğa geçmek aldatmadır.
   DOĞRU AN: darbe inmeden hemen önce (pencere) doğru yana kaldırılan blok rakibi her seferinde sersemletir, o sırada darbe iki sayılır. Erken blok yalnız korur. Görünmeyen birikim yoktur; yalnız gürz, bloğa vura vura bloğu kırar.
   ZAR YOK: rakip yönünü görünce becerisi kadar sürede o yana blok kaldırır. Darbenin tutması bu yarıştır.
   Düz ve ardı ardına vurana alışır, daha çabuk kapatır; aldatana geç kalır. Kolunu rastgele sallayan hep bloğa çarpar ve karşılığını yer.
   Yanlar hep oyuncunun ekranına göredir: sol, tepe, sag.
   d=new Duello(rakip,{beceri,silah,talim},olay); d.adim(ms); d.ger(yan); d.sal(); d.iptal(); d.blok(yan); d.birak(); d.kac(); */
const SILAH={
 pala:{ad:'Pala',hiz:.88,nefes:7,kir:0,not:'Hızlı, az yorar'},
 kilic:{ad:'Kılıç',hiz:1,nefes:9,kir:0,not:'Dengeli'},
 gurz:{ad:'Gürz',hiz:1.22,nefes:13,kir:30,not:'Yavaş, blok kırar'}};
/* DÖVÜŞÜN HIZI karakterin becerisinden gelir, seçilmez (Ömer, 2 Ocak). Rakipten ustaysan onu daha yavaş görürsün, acemiysen sana hızlı gelir;
   kendi kolun da ustalaştıkça hızlanır. Çarpanlar rakibi yavaşlatır: savurma, saldırı arası, zincir arası, öfke, fırsat kollama */
const TEMPO={k:1.3,usta:[1.3,1.6,1.5,4,3],denk:[1.14,1.28,1.22,2.2,1.8],acemi:[1.1,1.16,1.12,1.7,1.5]};
/* fark: -1 (rakip çok üstün) … 0 (denk) … 1 (sen çok üstünsün) */
function tempo(b,rb){const f=Math.max(-1,Math.min(1,(b-rb)/600)),u=f<0?TEMPO.acemi:TEMPO.usta;return TEMPO.denk.map((x,i)=>x+(u[i]-x)*Math.abs(f));}
const HAT=['sol','tepe','sag'];
/* oyuncu: kaç darbe, çelme payı, yön oku, nefes, germe, savurma, toparlanma */
function beceriEtki(b){return {gerek:Math.round(9-b/250),pencere:150+b*.08,ok:.8-.7*b/1000,toplar:13+b*.006,germe:300-b*.09,savur:250-b*.06,topar:230-b*.08};}
/* rakip: yönünü görüp bloğu kaldırma süresi, savurma, toparlanma, zincir */
function rakipEtki(b){return {kaydir:470-b*.28,savur:700-b*.2,topar:430-b*.2,zincir:1+Math.floor(b/350)};}
class Duello{
 constructor(R,o,olay){this.R=R;this.o=o;this.S=SILAH[o.silah];this.B=beceriEtki(o.beceri);this.RB=rakipEtki(R.beceri);this.olay=olay||(()=>{});
  const k=this.k=TEMPO.k,D=o.talim?TEMPO.denk:tempo(o.beceri,R.beceri),az=1+(k-1)*.45,el=o.talim?1:1-.14*o.beceri/1000;this.R=R={...R,ara:R.ara*k*D[1]*.8,ofke:R.ofke*k*D[3],bag:R.bag*k*D[2],firsat:R.firsat*D[4],baski:(R.atak?900:1300)*D[2],sabirli:(R.atak?260:360)*k};
  this.B.germe*=az*this.S.hiz*el;this.B.savur*=az*this.S.hiz*el;this.B.topar*=el;this.B.pencere*=az;this.RB.savur*=k*D[0];this.RB.topar*=k;this.RB.kaydir*=az;this.otoSure=(500-o.beceri*.24)*k;
  if(o.talim){this.B.pencere=300;this.B.ok=0;this.RB.kaydir*=1.15;}
  this.us=o.beceri/1000;this.hafif=1.45-.75*this.us;this.blokYuk=(9-5*this.us)*(o.kalkan?.7:1);this.sersemAn=Math.max(600,Math.min(1100,900+(o.beceri-R.beceri)*.4));
  this.gerek=this.B.gerek+R.ek;this.kalan=this.gerek;this.can=this.canMax=100;/* oyun kendi sayılarını verebilir */if(o.gerek){this.gerek=o.gerek;this.kalan=o.kalan;this.can=o.can;this.canMax=o.canMax;}this.carp=o.carp||1;if(o.pencere)this.B.pencere*=o.pencere;if(o.goz)this.RB.kaydir*=o.goz;this.nefes=100;this.denge=0;this.z=0;this.son=null;
  /* dur = serbest | ger (kılıç gerili) | kur (iniyor) | topar | sars | kac */
  this.p={dur:'serbest',t:0,T:0,hat:'',blok:null,bz:0,temiz:true};this.r={dur:'serbest',t:0,T:0,hat:'',blok:null,kay:null,nefes:100};
  this.sabir=900;this.zincir=0;this.sonBlok=-9999;this.kacti=-9999;this.hatlar=[];this.aldatti=0;this.alda=[];this.duz=0;this.tuttu=0;
  this.say={celme:0,blok:0,isabet:0,carpisma:0,yedi:{sol:0,sag:0,tepe:0},aldat:0};}
 dengeEkle(n,kirik){this.denge+=n;if(this.denge<100)return false;this.denge=0;Object.assign(this.r,{dur:'sars',t:0,T:this.sersemAn,blok:null,agir:1});this.zincir=0;this.olay('sersem',{kirik:!!kirik});return true;}
 /* ---- oyuncu ---- */
 agirlik(h){return h==='tepe'?1.08:1;}
 ger(h){const p=this.p;if(this.son)return;
  if(p.dur==='ger'){if(h===p.hat)return;if(this.nefes<6)return;
   this.kandir();this.nefes-=5;p.hat=h;p.hatT=this.z;p.T=this.B.germe*this.agirlik(h);p.t=Math.min(p.t,p.T*.35);p.ald=true;this.olay('ger',{hat:h,ald:true});return;}
  if(p.dur!=='serbest'){p.ister=h;p.isterT=this.z;p.isterSal=false;return;}
  if(this.nefes<this.S.nefes){if(!(this.z-this.solukT<500)){this.solukT=this.z;this.olay('nefessiz');}return;}
  this.birak();Object.assign(p,{dur:'ger',t:0,T:this.B.germe*this.agirlik(h),hat:h,hatT:this.z,sal:false,ald:false,kandi:false,ister:null});p.gerT=this.z;this.bas=null;this.olay('ger',{hat:h});}
 /* aldatma ancak rakip ilk yana bloğunu kaldırdıysa sayılır: boşa titretmek kimseyi kandırmaz */
 kandir(){const r=this.r;if(r.dur==='serbest'&&r.blok===this.p.hat){this.alda.push(this.z);this.duz=0;this.p.kandi=true;}}
 /* parmağı kaldırmak: kılıç iner. Germe bitmediyse bitince iner */
 sal(){const p=this.p;if(p.dur==='ger')p.sal=true;else if(p.ister)p.isterSal=true;}
 iptal(){const p=this.p;p.ister=null;if(p.dur==='ger'){this.kandir();Object.assign(p,{dur:'serbest',t:0});this.olay('iptal');}}
 blok(h,oto){const p=this.p;if(this.son||p.blok===h&&(oto||!p.oto))return;if(p.dur==='ger')this.iptal();p.ister=null;
  if(p.dur!=='serbest'){p.blokIster=h;return;}
  p.temiz=this.z-this.sonBlok>240;if(!oto)this.sonBlok=this.z;p.blok=h;p.bz=this.z;p.oto=!!oto;this.olay('gard',{hat:h});}
 birak(){this.p.blok=null;this.p.blokIster=null;}
 kac(){const p=this.p;if(this.son)return;if(p.dur==='ger')this.iptal();if(p.dur!=='serbest')return;if(this.nefes<16){this.olay('nefessiz');return;}this.nefes-=16;this.birak();Object.assign(p,{dur:'kac',t:0,T:380});this.olay('kac',{kim:'ben'});}
 /* ---- zaman ---- */
 adim(ms){if(this.son)return;this.z+=ms;const p=this.p,r=this.r;
  this.nefes=Math.max(0,Math.min(100,this.nefes+(p.dur==='ger'?(p.t>p.T+250?-.7:0):p.dur==='kur'?0:p.blok?.55:1)*this.B.toplar*ms/1000));r.nefes=Math.min(100,r.nefes+13*ms/1000);this.denge=Math.max(0,this.denge-5*ms/1000);
  p.t+=ms;r.t+=ms;this.alda=this.alda.filter(x=>this.z-x<1500);
  if(p.dur==='ger'&&this.nefes<=0)p.sal=true;
  if(p.dur==='ger'&&p.sal&&p.t>=p.T){this.nefes=Math.max(0,this.nefes-this.S.nefes);Object.assign(p,{dur:'kur',t:0,T:this.B.savur*this.agirlik(p.hat),sal:false});this.olay('savur',{hat:p.hat,ald:p.ald});}
  /* iki kılıç aynı anda inerse çarpışır */
  if(p.dur==='kur'&&r.dur==='kur'&&Math.max(p.T-p.t,r.T-r.t)<70&&Math.min(p.T-p.t,r.T-r.t)<=0){this.say.carpisma++;Object.assign(p,{dur:'topar',t:0,T:260});Object.assign(r,{dur:'topar',t:0,T:260});this.zincir=0;this.olay('carpisma',{hat:p.hat,rhat:r.hat});}
  if(p.dur==='kur'&&p.t>=p.T)this.benimDarbem();if(this.son)return;
  if(r.dur==='kur'&&r.t>=r.T)this.onunDarbesi();if(this.son)return;
  if((p.dur==='topar'||p.dur==='sars'||p.dur==='kac')&&p.t>=p.T){p.dur='serbest';p.t=0;
   if(p.blokIster){const h=p.blokIster;p.blokIster=null;this.blok(h);}else if(p.ister){const h=p.ister,s=p.isterSal,taze=!s||this.z-p.isterT<380;p.ister=null;if(taze){this.ger(h);if(s)this.sal();}}}
  if(r.dur!=='serbest'&&r.dur!=='kur'&&r.t>=r.T){r.dur='serbest';r.t=0;r.agir=0;r.acik=0;this.bosT=this.z;}
  if(this.o.oto&&p.dur==='serbest'&&!p.blok&&r.dur==='kur'&&r.t>=this.otoSure&&r.T-r.t>30&&this.nefes>4)this.blok(r.hat,true);
  if(p.blok&&p.oto&&r.dur!=='kur')this.birak();
  this.akil(ms);}
 benimDarbem(){const p=this.p,r=this.r,h=p.hat;const biter=T=>Object.assign(p,{dur:'topar',t:0,T});const ald=p.kandi;
  if(r.dur==='kac'){biter(this.B.topar+260);this.olay('bosa',{kim:'ben',hat:h});return;}
  if(r.dur==='serbest'&&r.blok===h){/* bloğa çarptı: kılıcın geri teper, karşılık gelir */
   biter(this.B.topar+190);this.nefes=Math.max(0,this.nefes-5);this.duz=ald?Math.max(0,this.duz-1):this.duz+1;this.tuttu++;this.olay('kalkan',{hat:h});
   if(!this.dengeEkle(this.S.kir,true)&&(this.R.karsi||this.tuttu%2===0||this.duz>1))this.karsilik=this.z+70;return;}
  const acik=r.dur==='sars'&&(r.agir||r.acik),n=(acik?2:1)*this.carp,kesti=r.dur==='kur';biter(this.B.topar);this.say.isabet++;this.kalan=Math.max(0,this.kalan-n);if(r.dur==='topar'||acik||ald)this.duz=0;else this.duz++;
  this.olay('vurdu',{hat:h,n,kesti});
  if(!this.kalan){this.son='yendi';this.olay('bitti',{zafer:true});return;}
  this.zincir=0;/* sersemleyene tek ağır darbe iner, sonra kendine gelir */
  Object.assign(r,{dur:'sars',t:0,T:230,blok:null,agir:0,acik:0});this.sabir=Math.min(this.sabir,this.R.ofke+120);}
 onunDarbesi(){const p=this.p,r=this.r,h=r.hat;const biter=T=>Object.assign(r,{dur:'topar',t:0,T,blok:null});
  if(p.dur==='kac'){this.zincir=0;biter(this.RB.topar+330);this.olay('bosa',{kim:'o',hat:h});return;}
  if(p.blok===h&&p.dur==='serbest'){const gec=this.z-p.bz;
   if(gec<=this.B.pencere&&p.temiz&&!p.oto){this.celdi(h);return;}
   this.say.blok++;this.nefes-=p.oto?20:this.blokYuk;
   if(this.nefes>=0){/* karşılık vakti: zinciri sürmüyorsa açığı var */const bag=this.zincir>0;biter(bag?this.R.bag+120:this.RB.topar+280);if(!bag)this.sabir=Math.min(this.sabir,this.R.ara*.35);this.olay('blok',{hat:h});return;}
   this.nefes=30;this.birak();Object.assign(p,{dur:'sars',t:0,T:900,ister:null});this.zincir=0;biter(160);this.sabir=0;this.olay('kirik',{hat:h});return;}
  biter(this.zincir>0?this.R.bag+120:this.RB.topar);this.yara(h,1,p.blok?'yanlis':p.dur==='ger'||p.dur==='kur'||p.dur==='topar'?'acele':'yedi');}
 celdi(h){this.say.celme++;this.nefes=Math.min(100,this.nefes+12);this.zincir=0;this.duz=0;Object.assign(this.r,{dur:'sars',t:0,T:this.sersemAn+150,blok:null,agir:1,acik:0});this.olay('celme',{hat:h});}
 yara(h,k,tur){const p=this.p,n=this.o.vurus?Math.round(this.o.vurus*k):Math.round(this.R.hasar*this.hafif*k*(this.o.talim?.5:1));this.can=Math.max(0,this.can-n);this.say.yedi[h]++;
  /* darbe yiyenin kılıcı düşer: gerili ya da inen savurması bozulur */
  Object.assign(p,{dur:'sars',t:0,T:240,ister:null,sal:false});p.blokIster=p.blok||p.blokIster;p.blok=null;this.sabir=Math.max(this.sabir,this.zincir>0?0:260*this.k);this.olay('yara',{hat:h,n,tur});if(!this.can){this.son='yenildi';this.olay('bitti',{zafer:false});}}
 /* ---- rakibin aklı ---- */
 tepki(){/* aldatıldıkça geç kalır, düz vuranı ezberler */return this.RB.kaydir*(1+.34*Math.min(3,this.alda.length))*Math.max(.55,1-.13*this.duz);}
 akil(ms){const p=this.p,r=this.r,R=this.R,gelen=p.dur==='ger'||p.dur==='kur',gordu=gelen&&this.z-p.hatT>=this.tepki()&&this.z-(this.bosT||-9e9)>=this.tepki()*.5,vakit=!gelen?9e9:p.dur==='kur'?p.T-p.t:Math.max(0,p.T-p.t)+this.B.savur;
  if(r.dur==='kur'){const kalan=r.T-r.t;
   /* sen önce vuracaksan saldırısını bırakıp bloğa döner */
   if(gordu&&kalan>vakit&&(p.dur==='kur'||p.sal)){Object.assign(r,{dur:'serbest',t:0,blok:p.hat,bt:this.z});this.zincir=0;this.sabir=Math.max(this.sabir,260);this.olay('vazgec',{hat:p.hat});return;}
   /* aldatma: erken kaldırdığın bloğu görürse öbür yana döner */
   if(this.aldatti>0&&p.blok===r.hat&&this.z-p.bz>120&&r.t>r.T*.25&&r.t<r.T*.66){this.aldatti--;this.say.aldat++;const L=HAT.filter(x=>x!==r.hat);r.hat=L[Math.floor(Math.random()*2)];r.T=Math.max(420*this.k,this.RB.savur*.74);r.t=0;this.olay('aldat',{hat:r.hat,sure:r.T});}return;}
  if(r.dur==='topar'&&this.zincir>0&&r.t>=r.T-20&&!gelen){r.dur='serbest';this.saldir(.8);return;}
  if(r.dur!=='serbest')return;
  if(gelen){this.karsilik=0;
   /* sıra beklemez: kılıcını gerip oyalanırsan boş yandan üstüne iner. Huyu belirler, zar değil */
   if(p.dur==='ger'&&!p.sal&&r.nefes>=14&&this.z-(this.baskiT||-9e9)>R.baski&&this.z-p.gerT>R.sabirli&&this.z-p.hatT>120){this.baskiT=this.z;this.zincir=1;this.aldatti=0;this.saldir(1);return;}
   /* SIRA YOKTUR (Ömer, 2 Ocak: "sıra tabanlı gibi geliyor"): yönünü okuyamadığı savurmayı seyretmez, o da savurur. İki kılıç birlikte iner, çabuk olan keser */
   if(!gordu&&r.nefes>=14&&this.z-(this.birT||-9e9)>R.baski&&this.z-p.hatT>90&&vakit>160){this.birT=this.z;this.zincir=1;this.aldatti=0;this.saldir(.62);return;}
   if(gordu){if(r.blok!==p.hat){r.blok=p.hat;this.olay('kaydir',{hat:p.hat});}r.bt=this.z;}
   else if(R.kac&&p.dur==='kur'&&this.z-this.kacti>R.kac&&vakit<200&&r.blok!==p.hat&&this.tepki()-(this.z-p.hatT)>vakit){this.kacti=this.z;Object.assign(r,{dur:'kac',t:0,T:420,blok:null});this.olay('kac',{kim:'o'});}
   return;}
  if(r.blok&&this.z-r.bt>240)r.blok=null;
  if(this.karsilik&&this.z>=this.karsilik){this.karsilik=0;this.zincir=1;this.saldir(.66);return;}
  this.sabir-=ms*(r.nefes<25?.4:1)*(this.nefes<20?1.6:1);
  if(R.beceri>=350&&(p.dur==='topar'&&p.t<80||p.dur==='sars')&&this.z-(this.firsat||-9e9)>R.firsat){this.firsat=this.z;this.sabir=0;}
  if(this.sabir<=0&&r.nefes>=14){this.zincir=1+Math.floor(Math.random()*this.RB.zincir);this.aldatti=R.aldat;this.sabir=R.ara*(.75+Math.random()*.6);this.saldir(1);}}
 saldir(c){const r=this.r,p=this.p;this.zincir--;const L=HAT.filter(h=>h!==p.blok&&!(this.hatlar.at(-1)===h&&this.hatlar.at(-2)===h)),h=L[Math.floor(Math.random()*L.length)];this.hatlar.push(h);
  r.nefes-=8;Object.assign(r,{dur:'kur',t:0,T:Math.max(430*this.k,this.RB.savur*c*(h==='tepe'?1.1:1)*(c===1?1+Math.random()*.22:1)),hat:h,blok:null});this.olay('hazir',{hat:h,sure:r.T});}
}
if(typeof module!=='undefined')module.exports={Duello,SILAH,TEMPO,beceriEtki,rakipEtki,HAT};
