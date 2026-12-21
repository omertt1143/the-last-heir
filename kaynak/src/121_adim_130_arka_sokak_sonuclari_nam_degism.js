/* ================= ADIM 130: ARKA SOKAK SONUÇLARI — nam değişmez, korku artar, mahalle tepki verir ================= */
(function(){
if(typeof window==='undefined'||window.__sokak130)return;window.__sokak130=1;
const SUC=['cep','ksat','kbSat','soygun','meydan','dovus','kal'];
const K=()=>{S.sokak130=S.sokak130||{k:{}};return S.sokak130.k;};
const own=c=>{try{return typeof sahipOf==='function'&&sahipOf(c)==='oyuncu'&&S.mulk&&S.mulk[c];}catch(e){return false;}};
const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const heat=()=>((S.yeralti||{}).heat)||0;
function etki(c,dh){ /* dh: aranma artışı; döner: [metin, chg[]] */
 const k=K(),chg=[];dh=Math.max(1,dh);
 k[c]=cl((k[c]||0)+dh*1.2,0,100);
 const kg=Math.max(1,Math.round(dh/4));S.korku=cl((S.korku||0)+kg,0,100);chg.push(['Korku +'+kg,false]);
 let ek='';
 if(own(c)){const M=S.mulk[c],d=Math.max(1,Math.round(dh/4)+(k[c]>=50?1:0));M.huzur=cl(M.huzur-d,0,100);chg.push(['Huzur −'+d+' ('+CITIES[c].ad+')',false]);
  if(k[c]>=40)ek=' Kendi şehrinin halkı artık kapısını sana kapatıyor; vergi huzurla birlikte düşer.';}
 else if(heat()>=50){const L=S.lordIliski||(S.lordIliski={});const d=Math.max(1,Math.round(dh/5));L[c]=cl((L[c]||0)-d,0,100);chg.push(['Lord ilişkisi −'+d,false]);}
 return [ek,chg];}
function ekle(ek,chg){ if(S.son&&S.son.metin){S.son.metin+=ek;S.son.chg=(S.son.chg||[]).concat(chg);} else S.son={metin:ek||'Sokağın havası ağırlaştı.',chg:chg}; }
/* eylem sonrası */
try{const _kt=krlTik;krlTik=function(a,b){
 const d=b&&b.dataset,sc=a==='krl'&&d&&d.t==='y85'&&SUC.indexOf(d.k)>=0&&d.k!=='kal';
 if(!sc)return _kt.apply(this,arguments);
 const h0=heat(),it0=S.itibar,c=S.sehir,r=_kt.apply(this,arguments);
 try{ if(S.itibar>it0)S.itibar=it0; /* suç nam kazandırmaz */
  const dh=heat()-h0; if(dh>0&&S.ekran==='oyun'){const [ek,chg]=etki(c,dh);ekle(ek,chg);} }catch(e){if(window.console)console.error('s130',e);}
 return r;};}catch(e){}
/* düello sonucu (çukur dövüşü / çete reisi) */
try{const _db=duelloBitir;duelloBitir=function(z){const d=S.duello,sok=d&&(d.tip==='sokak'||d.tip==='cetelider');
 if(!sok)return _db.apply(this,arguments);
 const h0=heat(),it0=S.itibar,c=S.sehir,r=_db.apply(this,arguments);
 try{ if(S.itibar>it0)S.itibar=it0;
  const dh=Math.max(heat()-h0,2);const [ek,chg]=etki(c,dh);d.sonMetin=(d.sonMetin||'')+ek;d.chg=(d.chg||[]).concat(chg);}catch(e){if(window.console)console.error('s130d',e);}
 return r;};}catch(e){}
/* arka sokak panelinde mahalle korkusu */
try{const _pi=panelIcerik;PANEL_EK.push({k:'*',yer:'donustur',f:(k,h)=>{if(k!=='arka')return h;
 const v=Math.round(K()[S.sehir]||0),o=own(S.sehir);
 const s=v>=70?'Halk senden dehşetle kaçıyor; her an isyan çıkabilir.':v>=40?'Mahalle seni tanıyor ve senden çekiniyor.':v>=15?'Fısıltılar seni izliyor.':'Sokaklar henüz seni tanımıyor.';
 return `<div class="tx"><p class="muted">😨 ${CITIES[S.sehir].ad} korkusu: <b style="color:${v>=70?'#d8483a':v>=40?'#e8a838':'#6fd18a'}">${v}/100</b> · ${s}${o?' Bu şehir senin; suçun bedelini kendi halkın öder (huzur ↓, vergi ↓).':''} Nam değişmez, ama korku ve tepki birikir.</p></div>`+h;}});}catch(e){}
/* günlük: sönme + sonuçlar */
try{const _g=gunIsle;gunIsle=function(){const r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun')return r;const k=K();
 if(S.gun%2===0)Object.keys(k).forEach(c=>{k[c]=Math.max(0,k[c]-1);if(k[c]<=0)delete k[c];});
 if(S.gun%7!==0)return r;
 Object.keys(k).forEach(c=>{const v=k[c];if(v<35)return;
  if(own(c)){const M=S.mulk[c];
   if(v>=70&&Math.random()<.35){M.huzur=cl(M.huzur-12,0,100);M.garnizon=Math.max(10,Math.round(M.garnizon*.9));k[c]=cl(v-25,0,100);const m=`🔥 ${ekTR(CITIES[c].ad,'de')} korkudan bıkan halk ayaklandı! Huzur −12, garnizondan asker firar etti; mahalle bir süre sessiz kalacak.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}
   else if(Math.random()<.4){M.huzur=cl(M.huzur-4,0,100);const m=`🚪 ${CITIES[c].ad} esnafı kepenk indirdi: "Kendi hükümdarımızdan korkuyoruz." Huzur −4.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}}
  else if(S.sehir===c&&Math.random()<.25&&!S.aktif&&!S.savas&&!S.duello){S.can=Math.max(5,(S.can??100)-15);k[c]=cl(v-10,0,100);const m=`🗡 ${CITIES[c].ad} sokaklarında bir gece yolun kesildi: mahallenin intikamı! Can −15.`;gunlukYaz(m);S.raporlar.unshift({gun:S.gun,m});toast(m.slice(0,70));}
  else if(!own(c)&&v>=50){const L=S.lordIliski||(S.lordIliski={});L[c]=cl((L[c]||0)-2,0,100);}});
 S.raporlar=(S.raporlar||[]).slice(0,14);}catch(e){}return r;};}catch(e){}
})();
