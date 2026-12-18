/* ================= RENDER ================= */
function render(){
 const e={baslangic:ekranBaslangic,medeniyet:window.ekranMedeniyet,kimlik:ekranKimlik,koken:window.ekranKoken,cocuk:ekranCocuk,hikaye:ekranHikaye,ozet:ekranOzet,oyun:ekranOyun}[S.ekran]||ekranBaslangic;
 if(S&&S.ekran==='oyun'&&S.aktif&&S.aktif.durdu&&!S.aktif.bekle218&&!S.kov218&&!S.kr226&&!S.enc&&!S.savas&&!S.esirSecim&&!S.duello&&!S.mola&&!S.yerOlay&&!S.kusatma&&!S.olum&&!S.hikayeKart&&!S.dugun&&!S.ruya&&!S.parsomen){S.aktif.durdu=false;setTimeout(zamanla,0);}
 if(S&&S.ekran==='oyun'&&S.ceteler)ceteSenkron();
 if(S&&S.ekran==='oyun'){lordUygula();rehberKontrol();kilitKontrol();if(S.intikam&&S.intikam.bitti&&!S.hikayeAcildi)hikayeKontrol();}
 $('#app').innerHTML=e();
 harKaydir();
}
function hata(m){const h=$('#hata');if(h)h.textContent=m;}