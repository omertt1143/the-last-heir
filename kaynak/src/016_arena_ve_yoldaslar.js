/* ================= ARENA VE YOLDAŞLAR ================= */
function arenaHTML(){const mesgul=!!S.aktif;arenaAdla();
 return `<div class="sec"><h4>🏟 Arena</h4><p class="note">Rakibin hamlesini oku, doğru karşılığı zamanında seç. Giriş 5 akçe. Gücün dövüş, zırh, silah, taktik ve binicilikten gelir.</p><div class="chips">`+
 ARENA.map((r,i)=>`<button class="chip" data-a="arenaGir" data-i="${i}" ${S.itibar>=r.itibar&&S.para>=5&&!mesgul?'':'disabled'}>${['🥊','🤺','👑'][i]||'⚔'} ${r.ad} · ödül ${r.odul} akçe<small>itibar ${fmt(r.itibar)} gerek · ${vurusGerek([0,2,4][i])} darbe · süre ${[4,3.2,2.5][i]} sn</small></button>`).join('')+
 `<button class="chip" data-a="egitim" data-k="dovus" data-n="5" ${mesgul?'disabled':''}>📚 Dövüş dersi · ${egitimUcret('dovus',5)} akçe<small>Arena hocasından 5 puan.</small></button></div><div class="log">${S.arenaLog.slice(0,3).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>`;}
function arenaDovus(i,tarz){const r=ARENA[i];
 if(S.itibar<r.itibar)return 'Bu rakip seninle dövüşmez: itibar '+r.itibar+' gerekir.';
 if(S.para<5)return 'Giriş ücretine paran yetmiyor.';
 S.para-=5;const g=oyuncuGuc(tarz);let m;
 if(g>=r.guc){S.para+=r.odul;itibarEkle(r.nm);kazan('dovus',16);m=`${r.ad} ile dövüştün ve yendin (güç ${g} / ${r.guc}). ${r.odul} akçe ödül aldın.`;}
 else{kazan('dovus',8);m=`${r.ad} seni yere serdi (güç ${g} / ${r.guc}). Ders aldın, ama giriş ücreti gitti.`;}
 S.arenaLog.unshift(m);S.arenaLog=S.arenaLog.slice(0,6);return m;}