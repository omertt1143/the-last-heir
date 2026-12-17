/* ================= ÇADIRDAN MUHAREBE ================= */
function savasBitir(s){const sv=S.savas;sv.bitti=true;sv.sonuc=s;
 if(s==='zafer'){const gm=hayduttanZafer();if(gm)sv.kayit.push(gm.trim());const esir=Math.floor(sv.ilk*0.2);sv.esir=esir;sv.ganimet=sv.ilk*3;S.para+=sv.ganimet;sv.itibar=Math.max(2,Math.round(sv.ilk*0.6*clamp(sv.ilk/Math.max(1,sv.biz||1),0.2,1.5)/namBolen()));itibarEkle(sv.itibar);kazan('taktik',3);S.asker.moral=clamp(S.asker.moral+5,0,100);for(const t in S.ordu)S.tecrube[t]=(S.tecrube[t]||0)+Math.round(S.ordu[t]*Math.min(6,2+sv.ilk/10));sv.kayit.push('Askerlerin tecrübe kazandı; Ordu sekmesinden terfi ettirebilirsin.');if(esir)S.esirSecim={esir,kaynak:sv.dusman.ad};gunlukYaz(`${sv.dusman.ad} çetesini yendin.`);}
 else if(s==='bozgun'){const k=askerKayipSv(Math.round(S.asker.sayi*0.35));const p=Math.round(S.para*0.1);S.para-=p;itibarEkle(-4);sv.kayit.push(`Ordun bozguna uğradı: ${k} asker kaçtı, ${p} akçe yağmalandı.`);gunlukYaz(sv.kus?'Yardım ordusu karşısında bozguna uğradın.':'Haydutlar karşısında bozguna uğradın.');}
 else if(s==='yenilgi'){itibarEkle(-8);const k=Math.round(S.para*0.2);S.para-=k;sv.kayit.push(`Ordun dağıldı; ${k} akçe yağmalandı.`);S.ordu={};orduSay();gunlukYaz(sv.kus?'Yardım ordusuna yenildin; kuşatma bozuldu.':'Haydutlara yenildin.');}
}
function esirHTML(){const es=S.esirSecim;
 return `<div class="win"><h3>❖ Esirler</h3><div class="tx"><p>${es.esir} esir aldın (${esc(es.kaynak)} çetesinden). Ne yapacaksın?</p></div><div class="chips">
 <button class="chip" data-a="esir" data-k="fidye">💰 Fidye için sat · ${es.esir*8} akçe</button>
 <button class="chip" data-a="esir" data-k="isci">🪵 Kerestede çalıştır · +${es.esir} kereste</button>
 <button class="chip" data-a="esir" data-k="serbest">🕊 Serbest bırak · itibar +3</button>
 <button class="chip" data-a="esir" data-k="idam">☠ İdam et · moral +5, korku +12, lord ilişkisi −5</button></div></div>`;}
function esirSec(k){const n=S.esirSecim.esir;let m;
 if(k==='fidye'){S.para+=n*8;m=`${n} esiri fidye karşılığı sattın.`;}
 else if(k==='isci'){S.stok.kereste=(S.stok.kereste||0)+n;m=`${n} esiri kerestede çalıştırdın.`;}
 else if(k==='serbest'){itibarEkle(5*(3));m='Esirleri serbest bıraktın. Halk seni konuşuyor.';}
 else{korkuEkle(12);S.husumet=clamp((S.husumet||0)+10,0,100);S.lordIliski[S.sehir]=clamp((S.lordIliski[S.sehir]||0)-5,0,100);S.asker.moral=clamp(S.asker.moral+5,0,100);m='Esirler idam edildi. Askerlerin sana daha çok çekiniyor; ama halk ve lordlar zalimliğini konuşuyor (korku +12, ilişki −5; esirlerin dostları intikam peşinde).';}
 S.esirSecim=null;S.savas=null;if(S.aktif)S.aktif.durdu=false;return m;}
