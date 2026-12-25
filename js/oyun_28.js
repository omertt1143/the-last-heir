/* ================= ADIM 246: YENİ MÜZİKLER (ElevenLabs ile üretildi, 21 Aralık) =================
 ADIM 95'in müzik motorunu (window.__ses95) kullanır: aynı ses ayarı (vMuz), aynı sessize alma, aynı yumuşak geçiş.
 - Düello artık kendi hareketli müziğiyle çalar (eskiden savaş müziği çalıyordu).
 - Okuma ekranları (başlangıç parşömeni, hikâye kartları, yol olayları, kitap okuma) sakin ney/kanun müziği çalar.
 - Rüyalar açıkken müzik tamamen susar, Tonyukuk'un sesi ve rüya ortam sesleri tek başına kalır.
 - Çeşitlilik: savaşta 4, kuşatmada 2, yolda 3, Osmanlı şehirlerinde 2, ana menüde 2 parça arasından sırayla
   (bir öncekini tekrar etmeden) seçilir. Seçim o ekran sürdükçe değişmez.
 - Zafer ve yenilgide kısa bir ezgi çalar; o sırada arka plan müziği kısılır (ADIM 95 tekCal).
 Dosyalar ses/muzik/ altında, yalnız gerektiğinde indirilir. Dosya yoksa ya da açılmazsa eski müzik çalar. */
(function(){
if(typeof window==='undefined'||window.__muz246||typeof document==='undefined'||!document.body)return;
const M=window.__ses95;if(!M||!M.DOSYA||!M.TEK)return;window.__muz246=1;
const Y='ses/muzik/';
const YENI={duello:'duello',okuma:'okuma',savas3:'savas3',savas4:'savas4',yol3:'yol3',sehir2:'sehir2',menu2:'menu2',savas_osm:'savas_osm'};/* yeni parça: dosyayı ses/muzik/ altına koy, buraya bir satır ekle */
const bozuk={};
Object.keys(YENI).forEach(k=>{M.DOSYA[k]=Y+YENI[k]+'.mp3';});
/* dosyası açılmayan parça bir daha seçilmez */
setInterval(()=>{try{Object.keys(YENI).forEach(k=>{const a=M.A[k];if(a&&a.error&&!bozuk[k]){bozuk[k]=1;try{M.esitle();}catch(e){}}});}catch(e){}},1000);
const HAVUZ={savas:['savas','savas2','savas3','savas4'],kusatma:['savas2','savas4'],menu:['menu','menu2'],sehir:['sehir','sehir2'],yol:['yol','yol2','yol3']};
/* krallığın kendi savaş müziği (Ömer, 25 Aralık): hizmetindeki lordun krallığı, hizmette değilse doğduğu krallık. Yeni parça: YENI'ye ve buraya birer satır */
const KRL_SAVAS={osm:'savas_osm'};
function krlSavas(){try{const k=S.hizmet&&S.hizmet.lord?SEHIR_KULTUR(S.hizmet.lord):S.civ&&S.civ.k,x=KRL_SAVAS[k];return x&&!bozuk[x]?x:null;}catch(e){return null;}}
let sonGrup=null;const secim={},onceki={};
function sec(g){const H=HAVUZ[g].filter(x=>M.DOSYA[x]&&!bozuk[x]);if(g===sonGrup&&secim[g]&&!bozuk[secim[g]])return secim[g];
 const L=H.length>1?H.filter(x=>x!==onceki[g]):H;const k=L[Math.floor(Math.random()*L.length)]||H[0];secim[g]=k;onceki[g]=k;return k;}
const yedek=(k,y)=>bozuk[k]?y:k;
const ruyaVar=()=>{try{return !!(document.querySelector('.win.ruya')||(typeof S!=='undefined'&&S&&S.ruya));}catch(e){return false;}};
/* ekranda okuma penceresi mi var? anaGorunum'daki öncelik sırasına uyar */
function okumaVar(){try{
 if(S.parsomen)return true;
 if(S.ruya||S.yeniSilah||S.duello||(S.huzur&&S.huzur.c===S.sehir)||S.kusatma||S.dugun||S.sohbet||S.tanis||S.hanciKonus)return false;
 if(S.aktif&&S.aktif.tur==='kilic')return false;if(S.incele!=null&&S.kiliclar&&S.kiliclar[S.incele])return false;
 if(S.savas||S.esirSecim||S.olum)return false;
 if(S.hikayeKart)return true;if(S.mola)return false;if(S.yerOlay)return true;
 if(S.aktif&&S.aktif.tur==='oku'&&!S.enc&&S.mod!=='dunya'&&!S.panel)return true;
 return false;}catch(e){return false;}}
window.__muzSec=function(k,d){
 d=d||{};let g=null,out=k;
 if(d.menu){g='menu';}
 else if(ruyaVar())return null;                                   /* rüya: anlatımla çakışmasın */
 else if(d.sin)return k;
 else if(d.savas&&S.duello&&!S.duello.bitti)out=yedek('duello',k);
 else if(S.kusatma&&(k==='savas'||k==='savas2'))g='kusatma';
 else if(d.savas)g='savas';
 else if(okumaVar())out=yedek('okuma',k);
 else if(k==='sehir')g='sehir';
 else if(k==='yol'||k==='yol2')g='yol';
 const kr=(g==='savas'||g==='kusatma')&&krlSavas();if(kr)g=out=kr;else if(g)out=sec(g);
 sonGrup=g||out;return out;};
/* zafer ve yenilgi ezgisi */
M.TEK.zafer_m={url:Y+'zafer.mp3',k:'vMuz',v:.9,duk:.12};
M.TEK.yenilgi_m={url:Y+'yenilgi.mp3',k:'vMuz',v:.9,duk:.12};
const muzAcik=()=>{try{return !(typeof CFG!=='undefined'&&CFG&&CFG.ses===false)&&(window.sesVol?window.sesVol('vMuz'):1)>0.02;}catch(e){return false;}};
const tekBozuk={};
['zafer','yenilgi'].forEach(ad=>{if(!window.SFX)return;const eski=SFX[ad];let son=0;
 SFX[ad]=function(){try{const t=Date.now();if(t-son<1500)return;son=t;
  if(muzAcik()&&!tekBozuk[ad]){M.tekCal(ad+'_m');return;}}catch(e){}
  return eski&&eski.apply(this,arguments);};});
/* ezgi dosyası açılmazsa eski efekte dön */
setTimeout(()=>{try{['zafer','yenilgi'].forEach(ad=>{const a=new Audio();a.preload='metadata';a.onerror=()=>{tekBozuk[ad]=1;};a.src=Y+ad+'.mp3';});}catch(e){}},4000);
try{M.esitle();}catch(e){}
window.__muz246={HAVUZ,secim,bozuk,okumaVar};
})();
