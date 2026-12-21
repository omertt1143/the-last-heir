/* ================= YOL OLAYI SEÇİMLERİ ================= */
function encSec(k){const e=S.enc;let m;
 if(e.tip==='haydut'){
  if(k==='konus'){S.enc=null;iknaBaslat({ad:e.ad,sayi:e.sayi,enc:e});return null;}
  if(k==='konus_eski'){const need=40+e.sayi*2;if(S.beceri.hitabet>=need){itibarEkle(5*(1));kazan('hitabet',10);m=`Sözlerin ${ekTR(e.ad,'yi')} yumuşattı; yol açıldı.`;}else{const k2=Math.min(S.para,5);S.para-=k2;kazan('hitabet',4);m=`Konuşma tutmadı. Seni itip kakıp ${k2} akçeni aldılar.`;}}
  else if(k==='savas'){S.enc=null;savasBaslat({ad:e.ad,sayi:e.sayi});return null;}
  else if(k==='reis'){S.enc=null;duelloBaslat({tip:'reis',ad:e.ad,sayi:e.sayi,hasar:16+Math.round(e.sayi/3),sure:3.5,ek:Math.floor(e.sayi/12)});return null;}
  else if(k==='tek'){if(kisiselGuc()>=e.sayi*3){kazan('dovus',14);itibarEkle(Math.max(1,Math.round(e.sayi*0.6/namBolen())));m=`Kılıcını çektin; ilk ikisi düşünce ötekiler dağıldı.`+hayduttanZafer();}else{const k2=Math.max(5,Math.round(S.para*0.15));S.para=Math.max(0,S.para-k2);kazan('dovus',6);m=`Tek başına baş edemedin. Dövülüp soyuldun: ${k2} akçe gitti.`;}}
  else if(k==='kac'){gunIsle();m=`${CETE.reis} arkandan kahkaha attı. Daha güçlü dönmeye yemin ederek yoluna devam ettin.`;}
  else{const h=Math.min(S.para,Math.max(5,Math.min(60,Math.round(S.para*0.08))));S.para=Math.max(0,S.para-h);m=`${h} akçe harçlık verdin; haydutlar yol verdi.`;}
 }else{
  if(k==='yardim'){gunIsle();itibarEkle(5*(2));kazan('hitabet',5);m='Bütün gün çamurla uğraştın; tüccarlar adını aklına yazdı.';}
  else if(k==='sohbet'){kazan('hitabet',4);m='Tüccarlar anlattı: '+dedikoduUret();}
  else if(k==='sar'){if(S.asker.sayi<cap()){askerEkle('sipahi',1);m='Yarasını sardın. "Sana borçluyum" dedi ve yanına katıldı.';}else{itibarEkle(5*(1));m='Yarasını sardın; ordun dolu olduğu için yoluna gitti, ama seni unutmayacak.';}}
  else if(k==='al'){if(S.para>=9){S.para-=9;S.stok.bugday=(S.stok.bugday||0)+3;maliyetEkle('bugday',3,9);m='3 çuval buğdayı 9 akçeye aldın.';}else m='Paran yetmedi.';}
  else m='Yoluna devam ettin.';
 }
 S.enc=null;if(S.aktif){S.aktif.durdu=false;}return m;
}
