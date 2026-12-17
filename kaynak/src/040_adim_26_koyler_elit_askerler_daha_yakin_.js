/* ================= ADIM 26: KÖYLER, ELİT ASKERLER, DAHA YAKIN HARİTA ================= */
HZOOM.push(6);
/* başkentlerin özel asker ocakları: günde 2 aday, pahalı, terfi edilebilir */
const ELIT={
 istanbul:[['e_ist1','Kapıkulu adayı (Enderun)','⚔','piyade',2.2,95,2],['e_ist2','Solak (padişah muhafızı)','🏹','okcu',3.6,90,3],['e_ist3','Yeniçeri serdengeçtisi','⚔','piyade',5.0,160,4]],
 venedik:[['e_ven1','Kandiyeli stradiot','🐎','suvari',2.4,100,2.2],['e_ven2','Stradiot kaptanı','🏇','suvari',3.9,120,3.2]],
 viyana:[['e_via1','Landsknecht','🗡','piyade',2.2,85,2],['e_via2','Doppelsöldner','⚔','piyade',3.6,90,3],['e_via3','Feldwebel','⚔','piyade',4.8,150,4]],
 moskova:[['e_mos1','Strelets','🔫','okcu',2.3,85,2],['e_mos2','Çarın muhafız streletsi','🎯','okcu',3.7,100,3]],
 isfahan:[['e_saf1','Kızılbaş korçu','🏇','suvari',2.6,110,2.4],['e_saf2','Korçubaşı','🏇','suvari',4.0,120,3.4]],
 bahcesaray:[['e_kir1','Kırım bahadırı','🐎','suvari',2.4,90,2],['e_kir2','Şirin beyi bahadırı','🏇','suvari',3.8,100,3]],
 paris:[['e_fra1','İskoç muhafızı','🛡','piyade',2.4,100,2.2],['e_fra2','Kral muhafızı (Garde écossaise)','⚔','piyade',3.9,110,3.2]],
 krakow:[['e_leh1','Hüsar yoldaşı (towarzysz)','🏇','suvari',2.8,120,2.6],['e_leh2','Kanatlı hüsar','🏇','suvari',4.4,140,3.8]],
 roma:[['e_ita1','İsviçre muhafızı','🛡','piyade',2.4,100,2.2],['e_ita2','Papalık muhafız kaptanı','⚔','piyade',3.9,110,3.2]]};
Object.keys(ELIT).forEach(c=>{const L=ELIT[c];L.forEach(([k,ad,ik,sinif,guc,bedel,ucret],i)=>{ASKERLER[k]={ad,ik,sinif,tier:2+i,guc,ucret,elit:c,kul:SEHIR_KULTUR(c)};if(i===0)ASKERLER[k].pesin=bedel;else ASKERLER[k].egitim=bedel;if(i<L.length-1)ASKERLER[k].ust=[L[i+1][0]];});});
/* köyler: her şehrin üç köyü haritada gidilebilir yer */
function koyXY(k,i){const c=CITIES[k],h=hsh('koy'+k),r0=3.6+CITY_EK[k].b*0.9,a=((h>>>(i*5))%360)/57.3+i*2.1,d=r0+2+((h>>>(i*3))%3);return {x:clamp(c.x+Math.cos(a)*d,5,315),y:clamp(c.y+Math.sin(a)*d*0.8,22,186)};}
Object.keys(CITIES).forEach(k=>KOYLER[k].forEach(([g,ad],i)=>{const P=koyXY(k,i);YER['k_'+k+'_'+i]={id:'k_'+k+'_'+i,c:k,i,x:P.x,y:P.y,tur:'koy',ad,g,elit:i===0&&ELIT[k]?k:null};}));
YER_IK.koy='🌾';YER_TUR_AD.koy='Köy';
function koyHavuz(Y){S.koyHavuz=S.koyHavuz||{};const il=(S.lordIliski[Y.c]||0),mx=8+Math.floor(il/15)+(CITY_EK[Y.c].b-1);let H=S.koyHavuz[Y.id];
 if(!H)H=S.koyHavuz[Y.id]={gun:S.gun,n:mx,e:2};
 const g=S.gun-H.gun;if(g>0){H.n=Math.min(mx,H.n+Math.floor(g/3));H.e=Math.min(6,(H.e||0)+g*2);H.gun=S.gun-(g%3);}return H;}
function koyBirim(Y){return Math.max(3,Math.round(birimUcret(tk('acemi',SEHIR_KULTUR(Y.c)))*0.85));}
function koyHTML(){const O=S.yerOlay,Y=YER[O.id],c=Y.c,kul=SEHIR_KULTUR(c),H=koyHavuz(Y),bos=cap()-orduSay(),t=tk('acemi',kul),A=ASKERLER[t],u=koyBirim(Y),M=MALLAR[Y.g];
 const f=Math.ceil(alis1(c,Y.g)*0.7),geri=gunNokta(Y,CITIES[c]);let el='';
 if(Y.elit){const E=ASKERLER[ELIT[Y.elit][0][0]],eu=E.pesin,en=H.e;el=`<div class="sec elitsec"><h4>🌟 Özel asker ocağı</h4><p class="note">Bu köy ${ekle(CITIES[c].ad,'in')} seçkin askerlerini yetiştirir. Her gün yalnız 2 aday çıkar (en çok 6 birikir). Pahalıdırlar ama savaşta iki üç acemiye bedeldirler ve tecrübe kazandıkça daha da yükselirler: ${ELIT[Y.elit].map(x=>x[1]).join(' → ')}.</p>
  <table><tr><td>${E.ik} <b>${E.ad}</b><br><span class="note">${SINIFAD[E.sinif]} · güç ${E.guc} · günde ${E.ucret} akçe</span></td><td class="r note">${en} aday<br>${eu} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="elit1" ${en>0&&bos>0&&S.para>=eu?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="elit2" ${en>1&&bos>1&&S.para>=eu*2?'':'disabled'}>2</button></td></tr></table></div>`;}
 return `<div class="win"><h3>🌾 ${Y.ad} köyü</h3><div class="loc">📍 ${CITIES[c].ad} köyleri · ${M.ad.toLowerCase()} üretir</div>${scene('koy')}
 <div class="tx"><p>${{osm:'Kerpiç evler, bir çeşme, çınar altında kahvehane. Muhtar seni köy meydanında karşıladı.',saf:'Toprak damlı evler, kanatlı değirmenler. Kethüda seni çay ve hurmayla karşıladı.',kir:'Keçe çadırlar ve ağıllar. Köyün aksakalı seni kımızla karşıladı.',mos:'Kütük izbalar, ahşap bir kilise. Starosta seni ekmek ve tuzla karşıladı.',leh:'Saz damlı kulübeler, bir karczma. Wójt şapkasını çıkarıp seni selamladı.'}[kul]||'Taş evler, bir kilise çanı, tarlalarda çalışan köylüler. Köy kâhyası seni karşıladı.'}</p></div>${sonHTML()}
 <div class="sec"><h4>🛡 Köyden asker topla</h4><p class="note">Köyde sancağa katılmaya hazır ${H.n} delikanlı var; şehirden az ama ucuz. Her üç günde bir yenisi çıkar; lordla ilişkin arttıkça köy daha çok asker verir. Ordunda ${bos} yer var.</p>
 <table><tr><td>${A.ik} ${A.ad}<br><span class="note">${SINIFAD[A.sinif]} · güç ${A.guc} · günde ${A.ucret} akçe</span></td><td class="r note">${H.n} kişi<br>${u} akçe</td><td class="r"><button class="mini" data-a="yerSec" data-k="topla1" ${H.n>0&&bos>0&&S.para>=u?'':'disabled'}>1</button><button class="mini" data-a="yerSec" data-k="topla5" ${H.n>0&&bos>0&&S.para>=u?'':'disabled'}>5</button><button class="mini" data-a="yerSec" data-k="toplaHepsi" ${H.n>0&&bos>0&&S.para>=u?'':'disabled'}>Hepsi</button></td></tr></table></div>${el}
 <div class="chips"><button class="chip" data-a="yerSec" data-k="mal" ${S.para>=f*5?'':'disabled'}>${ik(Y.g)} 5 ${M.ad.toLowerCase()} al · ${f*5} akçe<small>Köyden doğrudan, şehirden %30 ucuz.</small></button>
 <button class="chip" data-a="yerSec" data-k="yardim" ${(S.koyYardim||{})[Y.id]!=null&&S.gun-(S.koyYardim||{})[Y.id]<14?'disabled':''}>🤝 Köylülere yardım et · 1 gün<small>Hasat, ark, ahır… Lord ilişkisi +3, itibar; köyde 3 delikanlı daha sancağına yazılmak ister. İki haftada bir.</small></button>
 <button class="chip exit" data-a="yerSec" data-k="devam">🧭 ${ekle(CITIES[c].ad,'ye')} dön · ${geri} gün</button></div></div>`;}
function koySec(k){const O=S.yerOlay,Y=YER[O.id],c=Y.c,H=koyHavuz(Y),a=S.aktif;
 if(k==='devam'){S.yerOlay=null;if(a)a.durdu=false;return null;}
 if(k.startsWith('topla')){const t=tk('acemi',SEHIR_KULTUR(c)),u=koyBirim(Y);let n=k==='topla1'?1:k==='topla5'?5:H.n;n=Math.min(n,H.n,cap()-orduSay(),Math.floor(S.para/u));if(n<=0)return null;S.para-=n*u;H.n-=n;askerEkle(t,n);return `${Y.ad} köyünden ${n} ${ASKERLER[t].ad.toLocaleLowerCase('tr')} sancağına katıldı (${n*u} akçe). Anaları ağlayarak uğurladı.`;}
 if(k.startsWith('elit')){const E=ELIT[Y.elit][0][0],A=ASKERLER[E];let n=k==='elit2'?2:1;n=Math.min(n,H.e,cap()-orduSay(),Math.floor(S.para/A.pesin));if(n<=0)return null;S.para-=n*A.pesin;H.e-=n;askerEkle(E,n);return `${n} ${A.ad} sancağına katıldı (${n*A.pesin} akçe). Ocak ustası: "Onlara iyi bak; böylesi her gün yetişmez."`;}
 if(k==='mal'){const f=Math.ceil(alis1(c,Y.g)*0.7)*5;if(S.para<f)return null;S.para-=f;S.stok[Y.g]=(S.stok[Y.g]||0)+5;maliyetEkle(Y.g,5,f);return `Köylülerden 5 ${MALLAR[Y.g].ad.toLowerCase()} aldın (${f} akçe).`;}
 if(k==='yardim'){S.koyYardim=S.koyYardim||{};if(S.koyYardim[Y.id]!=null&&S.gun-S.koyYardim[Y.id]<14)return null;S.koyYardim[Y.id]=S.gun;gunIsle();S.lordIliski[c]=clamp((S.lordIliski[c]||0)+3,0,100);itibarEkle(Math.max(1,Math.round(10/namBolen())));H.n+=3;return 'Bütün gün köylülerle çalıştın. Akşam sofrasında yer verdiler; üç delikanlı "seninle gelelim" dedi.';}
 return null;}
