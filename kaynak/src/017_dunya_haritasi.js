/* ================= DÜNYA HARİTASI ================= */
function encHTML(){const e=S.enc;let ops;
 if(e.tip==='haydut'){const need=40+e.sayi*2,dov=e.sayi*3,har=Math.max(10,Math.round(S.para*0.1));
  ops=[['konus',`🗣 Konuşarak çöz`,`Savaş tek çözüm değil: ruh hâlini oku, doğru sözü seç. Hitabetin ${S.beceri.hitabet}${S.beceri.hitabet<80?' (80 olunca ruh hâlini görürsün)':''}.`],
   ...(S.asker.sayi?[['savas',`⛺ Çadırı kur, savaş düzenine geç`,`Ordun ${Math.floor(S.asker.sayi)} kişi, karşında ${e.sayi} haydut. Araziyi gör, düzen seç, emir ver.`]]:[]),['reis',`🗡 Reisini teke tek dövüşe çağır`,`Süreli düello: ${vurusGerek(Math.floor(e.sayi/12))} darbe gerek. Kazanırsan çete dağılır; kaybedersen soyulursun.`],
   ['ode',`💰 Harçlık ver · ${har} akçe`,'Kayıp az, yol açılır.']];
  if(e.intikam)ops=ops.filter(o=>o[0]!=='konus'&&o[0]!=='ode').concat([['kac','🏃 Şimdilik geri çekil','Hazır değilsen yoluna dön; çete bu yolda kalmaya devam eder.']]);}
 else ops=e.secenek;
 return `<div class="win"><h3>❖ Yolda bir olay</h3><div class="loc">📍 ${CITIES[S.aktif.from].ad} – ${CITIES[S.aktif.to].ad} yolu</div>${scene(e.tip==='haydut'?'savas':'koy')}<div class="tx"><p>${esc(e.metin)}</p></div>
 <div class="chips">${ops.map(([k,m,n])=>`<button class="chip" data-a="encSec" data-k="${k}">${m}<small>${n}</small></button>`).join('')}</div></div>`;}
