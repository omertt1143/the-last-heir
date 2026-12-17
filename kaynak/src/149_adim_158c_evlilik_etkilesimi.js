/* ===== ADIM 158c: EVLİLİK ETKİLEŞİMİ ===== */
(function(){
const CD={hed:3,sofra:7,cocuk:2};
const E=()=>S.evl=S.evl||{cd:{}};
const es=()=>S.es?S.kisiler.find(x=>x.id===S.es):null;
const bek=n=>Math.max(0,((E().cd[n]||-99)+CD[n])-S.gun);
function hed(){return Object.keys(MALLAR).filter(x=>MALLAR[x].kat==='hediye'&&(S.stok[x]||0)>0);}
const _a=aileHTML;aileHTML=function(){let h=_a.apply(this,arguments);const k=es();if(!k)return h;
 const bos=S.aktif||S.savas||S.duello||S.enc;const hl=hed();const cocuk=(S.cocuklar||[]).length;
 const mut=k.gonul,durum=mut>=80?'🥰 Çok mutlu':mut>=60?'😊 Huzurlu':mut>=35?'😐 Soğuk':'💔 Küskün';
 h+=`<div class="sec"><h4>💍 Evlilik · ${esc(k.ad)}</h4><p class="note">Durum: <b>${durum}</b> · gönül ${mut}/100. İlgilenmezsen zamanla soğur; mutlu evlilik arada destek ve huzur getirir.</p><span class="bar"><i style="width:${mut}%;background:linear-gradient(90deg,#c0508a,#ff8ab8)"></i></span><div class="chips">`+
 `<button class="chip" data-a="krl" data-t="zs158" data-k="esg" ${bos||k.son===S.gun?'disabled':''}>💬 Eşinle sohbet et<small>${k.son===S.gun?'Bugün konuştunuz':'Cilveli bir sohbet; gönül artar'}</small></button>`+
 `<button class="chip" data-a="krl" data-t="zs158" data-k="esh" ${bos||!hl.length||bek('hed')?'disabled':''}>🎁 Armağan ver<small>${!hl.length?'Elinde hediye yok':bek('hed')?bek('hed')+' gün sonra':'Gönül +6'}</small></button>`+
 `<button class="chip" data-a="krl" data-t="zs158" data-k="ess" ${bos||S.para<50||bek('sofra')?'disabled':''}>🍽 Aile sofrası kur · 50 akçe<small>${bek('sofra')?bek('sofra')+' gün sonra':'Gönül +5, itibar küçük artar'}</small></button>`+
 (cocuk?`<button class="chip" data-a="krl" data-t="zs158" data-k="esc" ${bos||bek('cocuk')?'disabled':''}>👶 Çocuklarla vakit geçir<small>${bek('cocuk')?bek('cocuk')+' gün sonra':'Gönül +3'}</small></button>`:'')+`</div></div>`;
 return h;};
function sonuc(m,d,soz){const k=es(),p=snap();k.gonul=clamp(k.gonul+d,0,100);const chg=fark(p).concat([[`💗 Gönül ${isaret(d)} (${k.gonul}/100)`,d>0]]);
 if(soz){S.konusma={anlat:m,soz,chg,ad:k.ad,kim:'Eşin',p:{tip:k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli',yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu'}};S.son=null;}else S.son={metin:m,chg};}
const _kt=krlTik;krlTik=function(a,b){if(a==='krl'&&b.dataset.t==='zs158'&&/^es[ghsc]$/.test(b.dataset.k)){const k=es(),t=b.dataset.k;if(!k||S.aktif||S.savas||S.duello||S.enc)return true;
  if(t==='esg'){if(k.son===S.gun)return true;sohbetAc(k.id);UI.sekme='harita';S.panel=null;S.mod='sehir';}
  else if(t==='esh'){const l=hed();if(!l.length||bek('hed'))return true;const g=k.hediye,ver=l.includes(g)?g:l[0];S.stok[ver]--;E().cd.hed=S.gun;sonuc(`${k.ad}, ${MALLAR[ver].ad.toLowerCase()} armağanını ${ver===g?'çok sevdi':'memnuniyetle aldı'}.`,ver===g?9:6,ver===g?rnd(['Bunu nereden bildin? Tam da istediğim şeydi!','Yine aklında tutmuşsun… Seni nasıl sevmeyeyim?']):rnd(['Ne güzel düşünmüşsün, eline sağlık.','Sağ ol. Senin gönderdiğin her şey bana kıymetli.']));}
  else if(t==='ess'){if(S.para<50||bek('sofra'))return true;S.para-=50;E().cd.sofra=S.gun;itibarEkle(Math.max(1,Math.round(8/namBolen())));sonuc(`Evde aile sofrası kurdunuz; mumlar yandı, yemekler sıcak geldi.`,5,rnd(['Böyle akşamlar olsun hep. Sofrada sen olunca ev başka türlü ısınıyor.','Bugün pazarda ne duydum biliyor musun? Dur, anlatayım… Ama önce şu pilavdan bir kaşık daha al.',...((S.cocuklar||[]).length?['Çocuklar bütün gün seni sordu. Yine yollara düşmeden biraz otur bizimle.']:['Bütün gün seni bekledim. Yine yollara düşmeden biraz otur benimle.']),'Sofranın bereketi dirlikten gelir derdi annem. Haklıymış.']));}
  else if(t==='esc'){if(bek('cocuk'))return true;E().cd.cocuk=S.gun;sonuc(`Çocuklarla avluda oynadın; ${k.ad} kapının eşiğinden sizi izledi.`,3,rnd(['Bak, sana nasıl benziyorlar. Küçüğü kılıç tutar gibi değnek sallıyor!','Seni görünce yüzleri nasıl aydınlanıyor, fark ettin mi?','Büyüyünce babaları gibi olacaklarmış. Ben de dua ediyorum.','Bunlar seni özlüyor. Daha sık eve uğra, olur mu?']));}
  kaydet();render();return true;}
 return _kt.apply(this,arguments);};
const _gi=gunIsle;gunIsle=function(){const r=_gi.apply(this,arguments);try{const k=es();if(k&&!S.olum){
  if(S.gun%15===0&&S.gun-(k.son||-99)>20&&k.gonul>20)k.gonul-=2;
  if(S.gun%30===5){if(k.gonul>=70&&S.gun-(k.son||-99)<=45){S.para+=80;toast(`💍 ${k.ad} işlerinde destek oldu: +80 akçe`);}else if(k.gonul<30)toast(`💔 ${k.ad} küskün; biraz ilgilen.`);}}}catch(e){}return r;};
})();
