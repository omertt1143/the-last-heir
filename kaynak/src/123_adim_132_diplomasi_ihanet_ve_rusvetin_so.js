/* ================= ADIM 132: DİPLOMASİ, İHANET VE RÜŞVETİN SONUÇLARI ================= */
(function(){
if(typeof window==='undefined'||window.__sonuc132)return;window.__sonuc132=1;
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const sev=n=>{S.halkSev=cl((S.halkSev==null?50:S.halkSev)+n,0,100);};
const kor=n=>{S.korku=cl((S.korku||0)+n,0,100);};
const ek=(t,chg)=>{if(S.son&&S.son.metin){S.son.metin+=' '+t;S.son.chg=(S.son.chg||[]).concat(chg||[]);}else S.son={metin:t,chg:chg||[]};try{toast(t.slice(0,70));}catch(e){}};
const digerleri=(k,n)=>{Object.keys(S.diplo||{}).forEach(x=>{if(x!==k&&x!=='oyuncu'){const D=S.diplo[x];D.il=cl(D.il+n,-100,100);}});};
const duzenle=(f)=>f;
/* diplomasi */
try{const _kt=krlTik;krlTik=function(a,b){
 const d=b&&b.dataset,t=a==='krl'&&d?d.t:null,L=['ittifakBoz','savas','bar1','bar2','bar3','bar4','evlen','vasalBirak'];
 if(!t||L.indexOf(t)<0||!d.k||!S.diplo)return _kt.apply(this,arguments);
 const X=diplo(d.k),d0=X.d,it0=X.ittifak,v0=X.vasal,ak0=X.akraba,r=_kt.apply(this,arguments);
 try{
  if(t==='ittifakBoz'&&it0&&!X.ittifak){digerleri(d.k,-5);sev(-2);ek('Sözünden döndün: diğer devletler seni güvenilmez buluyor (ilişkiler −5, halkın gönlü −2).',[['Güven −5',false]]);}
  else if(t==='savas'&&d0!=='savas'&&X.d==='savas'){sev(-2);kor(2);if(d0==='ateskes'){digerleri(d.k,-8);sev(-2);ek('Ateşkesi bozdun; ahde vefasız sayıldın (ilişkiler −8, halkın gönlü −4).',[['Güven −8',false]]);}else ek('Savaş vergisi ve oğullar cepheye gidiyor (halkın gönlü −2, korku +2).',[['Gönül −2',false]]);}
  else if(t==='bar3'&&!v0&&X.vasal){kor(6);digerleri(d.k,-4);ek('Bir hükümdarı diz çöktürmen komşuları ürküttü (korku +6, ilişkiler −4).',[['Korku +6',false]]);}
  else if(t==='bar2'&&d0==='savas'&&X.d==='ateskes'){kor(3);}
  else if((t==='bar1'||t==='bar4')&&d0==='savas'&&X.d==='ateskes'){sev(2);ek('Halk barıştan memnun (halkın gönlü +2).',[['Gönül +2',true]]);}
  else if(t==='evlen'&&!ak0&&X.akraba){sev(2);ek('Hanedan evliliği şehirlerde şenlikle karşılandı (halkın gönlü +2).',[['Gönül +2',true]]);}
  else if(t==='vasalBirak'&&v0&&!X.vasal){sev(3);X.il=cl(X.il+10,-100,100);ek('Vasalı serbest bırakman cömertlik sayıldı (halkın gönlü +3).',[['Gönül +3',true]]);}
 }catch(e){if(window.console)console.error('s132',e);}
 return r;};}catch(e){}
/* yasak aşk: yakalanırsa skandal; fısıltılar */
try{const X=window.__as9;if(X&&X.eylem){const _e=X.eylem;X.eylem=function(e,key){const r=_e.apply(this,arguments);try{
  if(S.aw&&S.aw.tip==='yakala'&&S.aw.key===key){const s=((S.ask9||{}).sv||{})[key];if(s&&!s._sk132){s._sk132=S.gun;sev(-8);if(S.lordIliski&&S.lordIliski[s.c]!=null)S.lordIliski[s.c]=cl(S.lordIliski[s.c]-25,0,100);try{gunlukYaz('Yasak aşk ortaya çıktı; saray ve çarşı seni konuşuyor.');}catch(x){}}}
  if(S.aw&&S.aw.tip!=='yakala'){const s=((S.ask9||{}).sv||{})[key];if(s)s._sk132=0;}
 }catch(x){}return r;};}}catch(e){}
/* günlük: gizli ilişkinin fısıltısı, rüşvetin bedeli */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||S.gun%7!==3)return r;
 const sv=((S.ask9||{}).sv)||{};Object.keys(sv).forEach(k=>{const s=sv[k];if(!s||!(s.buluste>=1)||s.risk<55||Math.random()>.1)return;
  sev(-3);if(S.lordIliski&&S.lordIliski[s.c]!=null)S.lordIliski[s.c]=cl(S.lordIliski[s.c]-6,0,100);s.risk=cl(s.risk+4,0,100);
  const m='🤫 Saray hizmetkârları gece bahçedeki gölgeyi konuşuyor; söylenti dolaşıyor. Halkın gönlü −3, lord ilişkisi −6, yakalanma riski +4.';try{gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}catch(x){}});
 }catch(e){}return r;};}catch(e){}
/* rüşvet: alışırlar */
try{const _kt2=krlTik;krlTik=function(a,b){const d=b&&b.dataset;if(!(a==='krl'&&d&&d.t==='y85'&&d.k==='rusvet'))return _kt2.apply(this,arguments);
 const r=_kt2.apply(this,arguments);try{const y=S.yeralti||{};const w=S.rus132=(S.rus132||[]).filter(g=>S.gun-g<=14);w.push(S.gun);S.rus132=w;
  if(w.length>=3){y.saygi=Math.max(0,(y.saygi||0)-1);if(Math.random()<.25){y.heat=cl((y.heat||0)+10,0,100);ek('Subaşı rüşvete alıştı; adamının dili gevşedi ve aranma +10.',[['Aranma +10',false]]);}else ek('Subaşı her hafta kapına dayanıyor; saygın zedelendi (−1).',[['Saygı −1',false]]);}}catch(e){}
 return r;};}catch(e){}
})();
