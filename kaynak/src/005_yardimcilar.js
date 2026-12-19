/* ================= YARDIMCILAR ================= */
function tarih(){const y=S.yil0+Math.floor(S.gun/365);let m=null;try{m={ilkbahar:'İlkbahar',yaz:'Yaz',sonbahar:'Sonbahar',kis:'Kış'}[mevsim()];}catch(e){}return y+' '+(m||['İlkbahar','Yaz','Sonbahar','Kış'][Math.floor((S.gun%365)/91.25)%4]);}
/* İtibar büyük bir ölçektir (Efsane = 10.000); kazanç namın yükseldikçe zorlaşır */
const namBolen=()=>1+0.3*nam();
function nam(){let t=0;NAM.forEach((x,i)=>{if(S.itibar>=x.i)t=i});return t;}
const iaseEk=()=>Math.floor(((S&&S.beceri&&S.beceri.iase)||0)/25)+((typeof window!=='undefined'&&window.__pkCap)?window.__pkCap():0);
const cap=()=>NAM[nam()].cap+(S.hizmet&&HIZMET[S.hizmet.tur].capEk||0)+iaseEk();
function beceriArt(k,n){S.beceri[k]=clamp(Math.round((S.beceri[k]||0)+n),0,1000);}
/* Yaptıkça gelişir: ilk puanlar hızlı, sonra yavaşlar */
function kazan(k,taban){const s=S.beceri[k]||0;const d=k==='dovus'?Math.max(0.2,1-s/750):Math.max(0.08,1-s/500);const n=Math.max(1,Math.round(taban*d));beceriArt(k,n);return n;}
function egitimFiyat(s){return Math.round(50*(1+s/500));}
function kapasite(){return 25+5*partiSayi()+Object.keys(MALLAR).reduce((a,g)=>a+(MALLAR[g].kap||0)*(S.stok[g]||0),0);}
function yukCarpani(){const y=yuk(),k=kapasite();return y<=k?1:Math.min(2,1+(y-k)/k);}
function zirh(){return ['bas','govde','kol','bacak'].reduce((a,sl)=>a+(S.donanim[sl]&&ZIRHLAR[S.donanim[sl]]?ZIRHLAR[S.donanim[sl]].z:0),0);}
function silahQ(){return silahGucu(S.donanim.silah);}
function kisiselGuc(){return Math.round((S.beceri.dovus+zirh()*4+silahQ())*(0.5+(S.can??100)/200));}
function yemekToplam(){return YEMEKLER.reduce((a,g)=>a+(S.stok[g]||0),0);}
function yemekCesit(){return YEMEKLER.filter(g=>(S.stok[g]||0)>0).length;}
function orduSay(){S.asker.sayi=Object.values(S.ordu).reduce((a,n)=>a+n,0);return S.asker.sayi;}
function askerEkle(t,n){S.ordu[t]=(S.ordu[t]||0)+n;orduSay();}
function askerKayip(n){n=Math.min(n,orduSay());for(let i=0;i<n;i++){const top=S.asker.sayi;let r=Math.random()*top;for(const t in S.ordu){r-=S.ordu[t];if(r<0){S.ordu[t]--;if(!S.ordu[t])delete S.ordu[t];break;}}orduSay();}return n;}
function orduGucHam(){return Object.keys(S.ordu).reduce((a,t)=>a+S.ordu[t]*ASKERLER[t].guc,0);}
function orduUcret(){return Object.keys(S.ordu).reduce((a,t)=>a+S.ordu[t]*ASKERLER[t].ucret,0);}
function orduOran(){const o={piyade:0,okcu:0,suvari:0},n=orduSay()||1;for(const t in S.ordu)o[ASKERLER[t].sinif]+=S.ordu[t]/n;return o;}
function birimUcret(t){const vas=S.hizmet&&S.hizmet.tur!=='parali'&&S.hizmet.lord===S.sehir;return Math.round(ASKERLER[t].pesin*(S.askerCarpan||1)*(1-(S.lordIliski[S.sehir]||0)/250)*(vas?0.7:1));}
function havuz(c){const H=S.havuz[c];if(!H||S.gun-H.gun>=7){const b=CITY_EK[c].b,il=(S.lordIliski[c]||0)/10;const kul=SEHIR_KULTUR(c);const n={};n[tk('acemi',kul)]=Math.round(b*6+il*1.5);if(RUMELI.includes(c)||kul==='kir')n[tk('akinci',kul)]=Math.round(b*2+il/3);n.sekban=2+Math.floor(Math.random()*4);S.havuz[c]={gun:S.gun,n};}return S.havuz[c].n;}
function topla(t,n){const c=S.sehir,H=havuz(c);n=Math.min(n,H[t]||0,cap()-orduSay());if(n<=0)return null;const u=birimUcret(t);n=Math.min(n,Math.floor(S.para/u));if(n<=0)return 'Paran yetmiyor.';
 S.para-=u*n;H[t]-=n;askerEkle(t,n);return t==='sekban'?`${n} sekban pazarlığı bitirip sancağına geçti (${u*n} akçe).`:`${CITIES[c].ad} köylerinden ${n} ${ASKERLER[t].ad.toLocaleLowerCase('tr')} sancağına katıldı (${u*n} akçe). Onları beslemeyi unutma.`;}
const terfiXP=u=>5*(ASKERLER[u].tier+1);
function terfiSayi(t,u){const A=ASKERLER[t];u=u||(A.ust||[])[0];const U=ASKERLER[u];if(!U||!(A.ust||[]).includes(u))return 0;let n=Math.min(S.ordu[t]||0,Math.floor((S.tecrube[t]||0)/terfiXP(u)),Math.floor(S.para/U.egitim));if(U.at)n=Math.min(n,S.stok.binek||0);return Math.max(0,n);}
function terfi(t,u){const A=ASKERLER[t];u=u||(A.ust||[])[0];const U=ASKERLER[u];const n=Math.min(5,terfiSayi(t,u));if(!n)return null;S.para-=n*U.egitim;S.tecrube[t]-=n*terfiXP(u);if(U.at)S.stok.binek-=n;S.ordu[t]-=n;if(!S.ordu[t])delete S.ordu[t];askerEkle(u,n);
 return `${n} ${A.ad.toLocaleLowerCase('tr')} eğitimden geçti ve ${U.ad.toLocaleLowerCase('tr')} oldu (${n*U.egitim} akçe${U.at?', '+n+' binek atı':''}).`;}
function partiSayi(){return S.asker.sayi+S.yoldas.length;}
function gunlukGider(){return GECIM+orduUcret()+S.yoldas.reduce((a,y)=>a+y.ucret,0);}
function erzakGun(){const p=partiSayi();if(!p)return null;return Math.floor(yemekToplam()*ADAM_GUN_CUVAL/p);}
function gunlukYaz(m){S.gunluk.unshift({gun:S.gun,m});S.gunluk=S.gunluk.slice(0,40);}
function snap(){return{para:S.para,itibar:S.itibar,nam:nam(),b:{...S.beceri},asker:S.asker.sayi}}
function fark(p){const o=[];const dp=Math.round(S.para-p.para);if(dp)o.push(['💰 '+isaret(dp)+' akçe',dp>0]);
 const di=S.itibar-p.itibar;if(di)o.push(['⭐ İtibar '+isaret(di),di>0]);
 if(nam()!==p.nam)o.push(['⭐ '+NAM[nam()].ad,nam()>p.nam]);
 SKILLS.forEach(s=>{const d=S.beceri[s.k]-p.b[s.k];if(d)o.push(['⚔ '+s.ad+' '+isaret(d),d>0]);});
 const da=Math.round(S.asker.sayi-p.asker);if(da)o.push(['🛡 '+isaret(da)+' asker',da>0]);return o;}
function yap(fn){const p=snap();const m=fn();if(m!==undefined&&m!==null)S.son={metin:m,chg:fark(p)};kaydet();render();}
let toastT=null;
function toast(m){const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,Math.min(6000,2000+String(m||'').length*30));}
