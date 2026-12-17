/* ================= TARİH (1550-1574, gerçek olaylar) ================= */
const TARIH=[
 {y:1550.6,m:"İstanbul'da Mimar Sinan, Kanuni Sultan Süleyman adına Süleymaniye Camii'nin inşasına başladı.",sok:{c:'istanbul',g:'kereste',gun:40}},
 {y:1553.6,m:"Nahçıvan seferi: padişahın ordusu Anadolu üzerinden doğuya yürüyor; Konya ve Halep'te at ve buğday aranıyor.",sok:{c:'konya',g:'bugday',gun:40},sok2:{c:'halep',g:'at',gun:40}},
 {y:1553.8,m:"Konya Ereğlisi'ndeki ordugâhta Şehzade Mustafa, babası Kanuni Sultan Süleyman'ın emriyle boğduruldu. Askerler arasında derin bir öfke var."},
 {y:1553.9,m:"Sadrazam Rüstem Paşa görevden alındı; mühür Kara Ahmed Paşa'ya verildi."},
 {y:1555.4,m:"Amasya Antlaşması: Osmanlılar ile Safeviler arasında barış imzalandı; doğu sınırı bir süre sakinleşecek."},
 {y:1555.7,m:"Kara Ahmed Paşa idam edildi; Rüstem Paşa yeniden sadrazam oldu."},
 {y:1557.8,m:"Süleymaniye Camii tamamlandı; İstanbul'un yedi tepesinden biri artık Sinan'ın kubbesiyle taçlanıyor."},
 {y:1558.3,m:"Hürrem Sultan vefat etti."},
 {y:1559.4,m:"Konya önlerinde şehzadeler Selim ile Bayezid'in kuvvetleri çarpıştı; Bayezid yenilip İran'a kaçtı.",sok:{c:'konya',g:'kilic',gun:30}},
 {y:1561.5,m:"Sadrazam Rüstem Paşa öldü; yerine Semiz Ali Paşa geçti."},
 {y:1561.7,m:"Şehzade Bayezid, Safeviler tarafından teslim edildikten sonra Kazvin'de idam edildi."},
 {y:1565.4,m:"Sokollu Mehmed Paşa sadrazam oldu."},
 {y:1565.7,m:"Malta kuşatması başarısız oldu; ünlü denizci Turgut Reis kuşatma sırasında öldü."},
 {y:1566.3,m:"Zigetvar seferi: padişah ordusuyla Edirne ve Belgrad üzerinden Macaristan'a yürüyor; silah ve at aranıyor.",sok:{c:'belgrad',g:'kilic',gun:50},sok2:{c:'edirne',g:'at',gun:50}},
 {y:1566.7,m:"Kanuni Sultan Süleyman, Zigetvar kuşatması sırasında otağında vefat etti; II. Selim tahta çıktı."},
 {y:1570.6,m:"Kıbrıs seferi başladı; Lefkoşa alındı. Tersaneler kereste istiyor.",sok:{c:'istanbul',g:'kereste',gun:40},sok2:{c:'izmir',g:'bugday',gun:40}},
 {y:1571.6,m:"Magosa düştü; Kıbrıs'ın fethi tamamlandı."},
 {y:1571.8,m:"İnebahtı'da Osmanlı donanması Kutsal İttifak'a ağır yenildi."},
 {y:1574.7,m:"Tunus Osmanlılarca alındı."},
 {y:1574.95,m:"II. Selim öldü; III. Murad tahta çıktı."}
];
TARIH.push(
 {y:1551.6,m:"Turgut Reis ile Sinan Paşa Trablusgarp'ı şövalyelerden aldı; Akdeniz'de Osmanlı donanması güç kazanıyor.",sok:{c:'izmir',g:'kereste',gun:30}},
 {y:1552.8,m:"Moskova çarı IV. İvan Kazan Hanlığı'nı ele geçirdi; İdil boyu artık Moskova'nın.",sok:{c:'moskova',g:'kilic',gun:40}},
 {y:1553.0,m:"Yaşlı kaptan ve haritacı Pîrî Reis, Kahire'de idam edildi."},
 {y:1556.5,m:"IV. İvan Astrahan'ı da aldı; Hazar ticaret yolu Moskova'nın eline geçti.",sok:{c:'kazvin',g:'kurk',gun:40}},
 {y:1556.6,m:"Şair Fuzûlî Kerbelâ'da vebadan öldü."},
 {y:1559.5,m:"Fransa kralı II. Henri bir mızrak turnuvasında gözünden yaralanıp öldü; kâhin Nostradamus'un bunu önceden söylediği konuşuluyor."},
 {y:1564.1,m:"Michelangelo Roma'da seksen dokuz yaşında öldü; Aziz Petrus kubbesi onsuz tamamlanacak."},
 {y:1566.5,m:"Nostradamus öldü; kehanetleri yüzyıllar boyu tartışılacak."},
 {y:1569.5,m:"Lublin Birliği: Lehistan ile Litvanya tek bir devlet oldu.",sok:{c:'krakow',g:'at',gun:30}},
 {y:1569.7,m:"Sokollu'nun Don-İdil kanalı ve Astrahan seferi başarısız oldu; ordu kışın bozkırdan geri döndü.",sok:{c:'kefe',g:'bugday',gun:40}},
 {y:1571.4,m:"Kırım hanı Devlet Giray Moskova'yı yaktı; kürk ve deri fiyatları fırladı.",sok:{c:'moskova',g:'kereste',gun:60},sok2:{c:'novgorod',g:'bugday',gun:40}},
 {y:1572.6,m:"Paris'te Saint-Barthélemy katliamı: binlerce Protestan öldürüldü."}
);
const SAHSIYET=[
 {ad:'Kanuni Sultan Süleyman',r:'Padişah (1520-1566)',olum:1566.7,not:'Kanunları ve seferleriyle ünlü; Zigetvar kuşatmasında vefat etti.'},
 {ad:'Hürrem Sultan',r:'Padişahın eşi (Haseki)',olum:1558.3,not:'Sarayın en güçlü kadınlarından; 1558\'de öldü.'},
 {ad:'Şehzade Mustafa',r:'Padişahın büyük oğlu',olum:1553.8,not:'Askerin sevdiği şehzade; 1553\'te Ereğli ordugâhında boğduruldu.'},
 {ad:'Şehzade Selim (II. Selim)',r:'Şehzade, 1566\'dan sonra padişah',olum:1574.95,not:'Kardeşi Bayezid\'i 1559\'da Konya önlerinde yendi.'},
 {ad:'Şehzade Bayezid',r:'Şehzade',olum:1561.7,not:'Taht kavgasında İran\'a sığındı; 1561\'de idam edildi.'},
 {ad:'Rüstem Paşa',r:'Sadrazam (1544-1553, 1555-1561)',olum:1561.5,not:'Hazineyi zenginleştiren, Kanuni\'nin damadı.'},
 {ad:'Mimar Sinan',r:'Mimarbaşı',olum:1588.3,not:'Süleymaniye\'yi 1550-1557 arasında yaptı.'},
 {ad:'Ebussuud Efendi',r:'Şeyhülislam (1545-1574)',olum:1574.6,not:'Fetvalarıyla hukuku şekillendiren âlim.'},
 {ad:'Sokollu Mehmed Paşa',r:'Sadrazam (1565\'ten itibaren)',olum:1579.8,not:'Üç padişaha sadrazamlık yapacak devlet adamı.'},
 {ad:'Turgut Reis',r:'Kaptan, Trablusgarp beylerbeyi',olum:1565.5,not:'Akdeniz\'in korkulan denizcisi; Malta\'da öldü.'}
];
const yilNow=()=>S.yil0+S.gun/365;
function tarihGun(){S.tarihDone=S.tarihDone||[];TARIH.forEach((t,i)=>{if(!S.tarihDone.includes(i)&&yilNow()>=t.y){S.tarihDone.push(i);gunlukYaz('📜 '+t.m);akisEkle('📜 '+t.m,'tarih');S.haberler=[{gun:S.gun,m:t.m}].concat(S.haberler||[]).slice(0,10);
  [t.sok,t.sok2].filter(Boolean).forEach(x=>{if(!sokBul(x.c,x.g))S.sok.push({c:x.c,g:x.g,tip:'talep',son:S.gun+x.gun,bas:S.gun,metin:t.m});});
  if(S.ekran==='oyun')toast('📜 '+t.m.split(';')[0].slice(0,80));}});}
function tarihHTML(){const yl=yilNow();
 return akisHTML()+sahislarAnsikHTML()+`<h4>📜 Tarih (yaşadıkların)</h4>${(S.tarihDone||[]).slice().reverse().map(i=>`<p class="note"><b>${Math.floor(TARIH[i].y)}</b> · ${TARIH[i].m}</p>`).join('')||'<p class="note">Henüz büyük bir olay yaşanmadı. Tarih kendi akışında ilerliyor.</p>'}
 <h4>👑 Tarihî şahsiyetler</h4>${diyalogHTML(portre({tip:'padisah',seed:'kanuni-suleyman'}),'Kanuni Sultan Süleyman','Padişah-ı Âlem',yl>=1566.7?'Zigetvar önlerinde vefat etti; tahtta artık II. Selim var.':'Üç kıtaya hükmeden padişah. Divanda konuştuğunda sarayın mermerleri bile susar.','o')}${SAHSIYET.map(p=>`<p class="note"><b>${p.ad}</b> · ${p.r} · ${yl>=p.olum?'<span style="color:var(--red)">vefat etti</span>':'<span style="color:var(--green)">hayatta</span>'}<br>${p.not}</p>`).join('')}`;}
