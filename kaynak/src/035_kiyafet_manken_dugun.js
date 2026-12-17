/* ================= KIYAFET, MANKEN, DÜĞÜN ================= */
const KIYAFET={
 entari:{e:'Köylü entarisi',k:'Köylü entarisi',renk:'#8a7a5a',hit:0,b:0},
 kaftan:{e:'Tüccar kaftanı',k:'Yün ferace',renk:'#2f6a4a',hit:3,b:60},
 sipahi:{e:'Sipahi kaftanı',k:'Kadife kaftan',renk:'#8a1f1f',hit:6,b:180},
 ipek:{e:'İpek düğün kaftanı',k:'İpek gelinlik',renk:'#c9a24a',hit:8,b:400,dugun:true},
 samur:{e:'Samur kürklü kaftan',k:'Samur kürklü ferace',renk:'#3a2a6a',hit:12,b:1200,kurk:true}
};
const kiyAd=k=>KIYAFET[k][S.cins==='kadin'?'k':'e'];
function oyuncuPortre(ruh,uid){const K=KIYAFET[S.donanim.kiyafet||'entari'];return portre({tip:S.cins==='kadin'?'kiz':'delikanli',kul:S.civ?S.civ.k:'osm',seed:'oyuncu-'+S.ad,ruh:ruh||'notr',elb:K.renk,uid:uid||'o'});}
function dugunHTML(){const D=S.dugun,k=S.kisiler.find(x=>x.id===D.es);const ptip=k.cins==='k'?(k.tur==='dul'?'dul':'kiz'):'delikanli';
 const fener=Array.from({length:14},(_,i)=>`<span class="fener" style="left:${(i*7.3)%100}%;animation-delay:${(i*0.37)%4}s"></span>`).join('');
 return `<div class="win dugun"><h3>❖ Düğün · ${esc(k.ad)}</h3><div class="dugunsahne">${fener}<div class="ciftler"><div>${oyuncuPortre('mutlu','d1')}<div class="dad">${esc(S.ad)}<small>${kiyAd(S.donanim.kiyafet||'entari')}</small></div></div><div class="kalp">❤</div><div>${portre({tip:ptip,yas:k.yas,kul:k.kul||SEHIR_KULTUR(k.sehir),seed:k.id+k.ad,ruh:'mutlu',elb:k.cins==='k'?'#b3263e':'#8a1f1f',uid:'d2'})}<div class="dad">${esc(k.ad)}<small>${esc(k.kim)}</small></div></div></div></div>
 <div class="tx"><p>Davullar, zurnalar çalıyor; ${CITIES[k.sehir].ad} meydanında kazanlar kaynıyor. ${D.ipek?'İpek düğün kıyafetinle göz kamaştırdın; misafirler adını dilden dile dolaştırıyor.':'Herkes yeni çiftin mutluluğuna kadeh kaldırıyor.'}</p><p class="olay">${esc(D.m)}</p></div><div class="chips"><button class="go" data-a="dugunKapat">Devam et</button></div></div>`;}
