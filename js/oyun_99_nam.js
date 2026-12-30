/* NAM, ETKİ, KANUNLAR VE İLİŞKİYLE ASKER (window.__nm30, durum S.nm30 {etki, kn:{id:gün}, erime, etkiTop}; 30 Aralık, Ömer: "Bannerlord'daki nam sistemini buraya al")
   Bannerlord'dan alınanlar (kaynak: oyunun wiki'si ve rehberler):
   · Nam erir: Bannerlord'da her hafta namın 200'de biri gider. Burada da öyle, ama kazandığın kademenin altına inmez; açtığın şeyler elinden gitmez.
   · Kademeler: her kademenin açtığı şeyler Karakter ekranında tek tabloda.
   · Etki: Bannerlord'da savaşla kazanılan, siyasette harcanan ayrı bir para. Burada savaş zaferi, kuşatma, iş ve kendi şehirlerinden gelir; Osmanlı kanunlarını yürürlüğe koymaya harcanır.
   · Kanunlar: Bannerlord'daki krallık politikaları gibi her birinin artısı ve eksisi var. Kendi şehrin olunca açılır, en çok üçü birden yürürlükte olur.
   · İlişkiyle asker: Bannerlord'da ileri gelenlerle ilişki arttıkça üst kademe asker açılır. Burada şehrin beyiyle ilişkin 30'da azap ve okçu, 60'ta akıncı, 85'te yeniçeri ve kemankeş de gönüllü yazılır. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__nm30||typeof NAM==='undefined'||typeof gunIsle!=='function')return;
var cl=function(v,a,b){return Math.max(a,Math.min(b,v));},R=Math.round,fm=function(n){return R(n).toLocaleString('tr-TR');},es=function(x){return String(x==null?'':x).replace(/[&<>"]/g,'');};
var D=function(){var d=S.nm30=S.nm30||{};if(d.etki==null)d.etki=0;d.kn=d.kn||{};return d;};
var ogr=function(){return !!(S.rp229z&&!S.rp229serbest);};
var mulkL=function(){try{return mulkler();}catch(e){return Object.keys(S.mulk||{});}};
var etkiEkle=function(n){if(!(n>0)||!S)return;var d=D();d.etki=R((d.etki+n)*10)/10;d.etkiTop=R(((d.etkiTop||0)+n)*10)/10;};

/* ---- kademeler: her birinin açtığı şeyler (oyunun kendi şartlarından) ---- */
var ACAR=[
 'Kendi başınasın: atölye ve 1 kervan yeri yok, sarayın kapısı kapalı.',
 'Saray kapıları, lordun huzuru, paralı asker hizmeti, kervan ve gemi, iltizam, tüccar ailesine dünür olmak.',
 'Tımar (vasallık), kendi bankan, kuşatma ve fetih, lord ailesine dünür olmak, haremlik, kale görevleri.',
 'Zeamet, tahta aday olmak, yeniçeri yazmak, yeraltı baronluğu.',
 'Vezirlik (siyasi zafer) için gereken nam.',
 'Adın destan olur; ordu sınırı en yüksek.'];
function kademeHTML(){var t=nam(),d=D();
 var sat=NAM.map(function(x,i){var ak=Math.min(6,1+i);return '<tr'+(i===t?' style="background:rgba(201,162,74,.18)"':'')+'><td>'+(i===t?'⭐ ':'')+'<b>'+es(x.ad)+'</b><br><span class="note">itibar '+fm(x.i)+'</span></td><td class="note">ordu '+x.cap+' · atölye ve kervan '+ak+'<br>'+es(ACAR[i]||'')+'</td></tr>';}).join('');
 return '<details><summary>⭐ Nam kademeleri ve açtıkları</summary><table>'+sat+'</table><p class="note">Nam her hafta 200\'de bir erir (Bannerlord\'daki gibi), ama ulaştığın kademenin altına inmez: açtığın şeyler elinden gitmez. Şimdiye dek eriyen: '+fm(d.erime||0)+'.</p></details>'
  +'<p class="note">⚖ Etki: <b>'+fm(d.etki)+'</b>. Savaş zaferi, kuşatma, tamamlanan iş ve kendi şehirlerin etki getirir; kendi şehrin olunca Krallık ekranındaki kanunlara harcanır.</p>';}
var _kh=karakterHTML;karakterHTML=function(){var h=_kh.apply(this,arguments);try{if(typeof h!=='string')return h;var i=h.indexOf('<h4>Beceriler');if(i>=0)h=h.slice(0,i)+kademeHTML()+h.slice(i);}catch(e){if(window.console)console.error('nm30 kh',e);}return h;};

/* ---- haftalık: nam erimesi, şehirlerden etki, kanunların huzur etkisi ---- */
var _g=gunIsle;gunIsle=function(){var r=_g.apply(this,arguments);try{if(!S||S.ekran!=='oyun'||ogr()||S.gun%7!==0)return r;var d=D();
 var alt=NAM[nam()].i,k=Math.floor((S.itibar||0)/200);if(k>0&&S.itibar>alt){var y=Math.max(alt,S.itibar-k);d.erime=(d.erime||0)+(S.itibar-y);S.itibar=y;}
 var L=mulkL();etkiEkle(Math.min(6,L.length));
 var dh=(d.kn.avariz?-1:0)+(d.kn.adalet?1:0)+(d.kn.devsirme?-1:0);if(dh)L.forEach(function(c){var M=S.mulk[c];if(M)M.huzur=cl(M.huzur+dh,0,100);});
 if(!L.length&&Object.keys(d.kn).length){d.kn={};try{gunlukYaz('📜 Şehrin kalmadığı için kanunların yürürlükten kalktı.');}catch(e){}}
}catch(e){if(window.console)console.error('nm30 g',e);}return r;};

/* ---- etki kaynakları ---- */
try{var _sb=savasBitir;savasBitir=function(s){var sv=S.savas,once=sv&&sv.bitti;var r=_sb.apply(this,arguments);try{if(sv&&!once&&s==='zafer'&&!sv.ogr){var n=(sv.ilk||(sv.dusman&&sv.dusman.sayi)||10);etkiEkle(cl(R(n/25),1,10));}}catch(e){}return r;};}catch(e){}
try{var _kz=kusZafer;kusZafer=function(){var r=_kz.apply(this,arguments);try{etkiEkle(15);}catch(e){}return r;};}catch(e){}
try{var _gb=gorevBitir;gorevBitir=function(){var r=_gb.apply(this,arguments);try{etkiEkle(2);}catch(e){}return r;};}catch(e){}

/* ---- kanunlar ---- */
var KN={
 timar:{ad:'Tımar düzeni',ik:'🐎',f:30,ar:'Kendi şehirlerinde asker yazmak %20 ucuz.',ek:'Şehirlerinin vergisi %10 az (dirlikler sipahiye gider).'},
 avariz:{ad:'Avarız vergisi',ik:'💰',f:40,ar:'Şehirlerinin vergisi %15 fazla.',ek:'Huzur her hafta 1 düşer.'},
 adalet:{ad:'Adaletnâme',ik:'⚖',f:30,ar:'Huzur her hafta 1 artar.',ek:'Şehirlerinin vergisi %5 az.'},
 devsirme:{ad:'Devşirme',ik:'⚔',f:50,ar:'Kendi şehirlerinde her hafta yeniçeri adayı yazılır.',ek:'Huzur her hafta 1 düşer.'},
 miri:{ad:'Mîrî ambar',ik:'🌾',f:30,ar:'Ordunun günlük gideri %10 az.',ek:'Şehirlerinin vergisi %5 az.'}};
var EN=3;
var acik=function(k){return !!(S&&S.nm30&&S.nm30.kn&&S.nm30.kn[k]);};
try{var _mg=mulkGelir;mulkGelir=function(c){var g=_mg.apply(this,arguments);try{var m=1+(acik('avariz')?0.15:0)-(acik('timar')?0.10:0)-(acik('adalet')?0.05:0)-(acik('miri')?0.05:0);if(m!==1)g=R(g*m);}catch(e){}return g;};}catch(e){}
try{var _gg=gunlukGider;gunlukGider=function(){var g=_gg.apply(this,arguments);try{if(acik('miri')&&typeof g==='number')g=R(g*0.9);}catch(e){}return g;};}catch(e){}

/* ---- ilişkiyle asker: üst kademe gönüllüler ve kendi bedeli olmayanların fiyatı ---- */
var UST={yeniceri:70,kemankes:65,sipahi:120};
var kok=function(t){return String(t).split('_')[0];};
try{var _bu=birimUcret;birimUcret=function(t){var A=ASKERLER[t];if(A&&A.pesin==null&&UST[kok(t)]){A.pesin=UST[kok(t)];try{var r=_bu.apply(this,arguments);}finally{delete A.pesin;}return acik('timar')&&sahipOf(S.sehir)==='oyuncu'?Math.max(1,R(r*0.8)):r;}
 var u=_bu.apply(this,arguments);try{if(acik('timar')&&sahipOf(S.sehir)==='oyuncu')u=Math.max(1,R(u*0.8));}catch(e){}return u;};}catch(e){}
try{var _hv=havuz;havuz=function(c){var n=_hv.apply(this,arguments);try{var H=S.havuz[c];if(!H||H.nm30===H.gun)return n;H.nm30=H.gun;
 var il=Math.max(0,(S.lordIliski||{})[c]||0),kul=SEHIR_KULTUR(c),b=(CITY_EK[c]||{}).b||1,ek=function(t,m){var k=tk(t,kul);if(!ASKERLER[k]||m<=0)return;n[k]=(n[k]||0)+m;};
 if(il>=30){ek('azap',R(b*2+(il-30)/10));ek('okcu',R(b*1.5+(il-30)/15));}
 if(il>=60)ek('akinci',R(b*1.5));
 if(il>=85){ek('yeniceri',1+Math.floor(b/2));ek('kemankes',1+Math.floor(b/2));}
 if(acik('devsirme')&&sahipOf(c)==='oyuncu')ek('yeniceri',b*3);
}catch(e){if(window.console)console.error('nm30 hv',e);}return n;};}catch(e){}
try{var _aa=askerAlHTML;askerAlHTML=function(){var h=_aa.apply(this,arguments);try{var il=R((S.lordIliski||{})[S.sehir]||0);h+='<p class="note">🤝 Bu şehrin beyiyle ilişkin '+il+'. İlişki 30 olunca azap ve okçu, 60 olunca akıncı, 85 olunca yeniçeri ve kemankeş de gönüllü yazılır (Bannerlord\'daki ileri gelenler gibi).</p>';}catch(e){}return h;};}catch(e){}

/* ---- Krallık ekranında kanunlar ---- */
function kanunHTML(){var d=D(),n=Object.keys(d.kn).length;
 return '<div class="sec"><h4>📜 Kanunlar ve etki</h4><p class="note">Etkin <b>'+fm(d.etki)+'</b>. Kanunu yürürlüğe koymak etki ister, kaldırmak bedavadır. En çok '+EN+' kanun birden yürürlükte olur ('+n+'/'+EN+').</p><div class="chips">'
  +Object.keys(KN).map(function(k){var K=KN[k],on=!!d.kn[k],dis=!on&&(n>=EN||d.etki<K.f)||!!S.aktif;
   return '<button class="chip'+(on?' on':'')+'" data-a="krl" data-t="kn30" data-k="'+k+'" '+(dis?'disabled':'')+'>'+K.ik+' '+K.ad+(on?' · yürürlükte':' · '+K.f+' etki')+'<small>+ '+K.ar+' − '+K.ek+(on?' Dokun: kaldır.':'')+'</small></button>';}).join('')+'</div></div>';}
try{var _kr=krallikHTML;krallikHTML=function(){var h=_kr.apply(this,arguments);try{if(typeof h!=='string'||(UI.krlSek||'ozet')!=='ozet'||!mulkL().length)return h;var i=h.lastIndexOf('</div>');if(i>0)h=h.slice(0,i)+kanunHTML()+h.slice(i);}catch(e){if(window.console)console.error('nm30 kr',e);}return h;};}catch(e){}
var _kt=krlTik;krlTik=function(a,b){var dd=b&&b.dataset;if(a==='krl'&&dd&&dd.t==='kn30'){var d=D(),k=dd.k,K=KN[k],m=null;
  if(K&&!S.aktif&&mulkL().length){if(d.kn[k]){delete d.kn[k];m='📜 '+K.ad+' yürürlükten kalktı.';}
   else if(Object.keys(d.kn).length<EN&&d.etki>=K.f){d.etki=R((d.etki-K.f)*10)/10;d.kn[k]=S.gun;m='📜 '+K.ad+' yürürlüğe girdi: '+K.ar+' Bedeli: '+K.ek;try{gunlukYaz(m);}catch(e){}}}
  if(m){S.son={metin:m,chg:[]};try{kaydet();}catch(e){}}try{render();}catch(e){}return true;}
 return _kt.apply(this,arguments);};

window.__nm30={D:D,KN:KN,etkiEkle:etkiEkle,kademeHTML:kademeHTML,kanunHTML:kanunHTML};
})();
