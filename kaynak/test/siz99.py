#!/usr/bin/env python3
"""Mektupta hitap: "siz" diyen kadına giden cevabın selamı, haberi, sözü ve kapanışı siz'li mi, ötekilerde sen'li mi; sen'li her çerçeve sözünün siz'li hâli var mı (FL_SIZ, DERT_SIZ). Kullanım: siz99.py [ad ad …]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
JS=r"""(ADLAR)=>{if(__fl54.acik())__fl54.kapat();const F=__fl54,o={kalan:[],bos:[],mek:[],say:0,siz:0,ates:[],stok:[],serbest:[],listede:[]};
 const tir=x=>String(x||'').replace(/“[^”]*”/g,''),SEN=/(^|[^\p{L}])(sen|sana|seni|senin\p{L}*|seninle|senden|sende)(?!\p{L})|\p{L}*(?:yorsun|[mt][ıiuü]şsın)(?!\p{L})/giu,SIZ=/(^|[^\p{L}])siz(?!l)\p{L}*|\p{L}*[ıiuü]n[ıiuü]z(?!\p{L}*[ıi]ld)\p{L}*/giu,
  /* birden çok kişiye söylenen "siz" ile kendi başına selam olan söz karışma sayılmaz */COK=/^(İkiniz|Üçünüz|Biriniz|biriniz|Hanginiz|Hepiniz|hepiniz)/u,COGUL=['Monna Lapa, elinizi öperim.','Oğlunuza karşı zor olmaz mı?','Tarif dışında bir şey yazıyor musunuz?','Ne konuştunuz orada?','Artık ortak sayılırsınız.','Bir kâğıda yaz: ben vazgeçtim, sıra sizin.','Bir sou da iyidir, sesinizi çıkarmayın.','Fabrikayı siz alın, on dokuz hisse.','Emredersiniz.'],
  bul=(x,R)=>(tir(x).match(R)||[]).map(y=>y.trim()).filter(y=>!COK.test(y));
 /* 1: her çerçeve sözü çevrilince geriye sen kalmıyor, her ek kullanılıyor */
 const Ç=[],g=x=>typeof x==='string'?Ç.push(x):Object.values(x).forEach(g);[FL_BENM,FL_MEKB].forEach(g);Object.values(FL_BEN).forEach(v=>g(v[2]));Object.values(__ht78.CVP).forEach(L=>L.forEach(c=>Ç.push(c[1])));
 Ç.forEach(x=>{const y=F.sizle(x),k=bul(y,SEN);if(k.length)o.kalan.push([k,y]);if(bul(x,SEN).length&&x===y)o.kalan.push(['aynı',x]);});FL_SIZ.split('\n').forEach(s=>{const p=s.split('|');if(p.length!==2||!Ç.some(x=>x.includes(p[0])))o.bos.push(s);});
 /* 2: her hikâyenin her cevabı */
 S.cins='erkek';const H=F.coz().hepsi;DERT_SIZ.trim().split(/ +/).forEach(a=>{if(!DERT_SOZ[a])o.listede.push(a);});
 const w={key:'k:siz99',ad:'Deneme',c:'ankara',k:{id:'siz99',gonul:80,konus:9,huy:'x'}};const L=ADLAR.length?ADLAR:Object.keys(DERT_SOZ);let n=0;
 const yaz_=(w,sid,her,soz,tur)=>{const t=F.T(w.key),v=n++%4;Object.assign(t,{ms:[1,4,9,20][v],ilk:S.gun-[2,20,60,200][v],mkt:her==null?[]:[{b:0,p:her,g:S.gun}],par:null,mek:sid?{sid,yer:'ev',g:S.gun}:null,taslak:null,htc:n%3?null:'Kime yazdığımı soruyorsun. Yalnız sana yazıyorum, ulağın çenesine bakma.',os:['Bir söz yazmıştım.','İkinci söz.'],sz:['Üçüncü.','Dört.']});S.mod=n%2?'sehir':'dunya';F.Y().gd={};return F.benimMektubum(w,soz,true,tur).p;};
 for(const a of L){const siz=DERT_SIZ.includes(' '+a+' ')||/_h$/.test(a)&&a!=='azak_h';for(const x of DERT_SOZ[a].b)for(const c of x.o||[]){if(/^\(|^\[/.test(c[0])||COGUL.includes(c[0]))continue;const p=yaz_(w,'dert.'+a+'.'+x.id,['…'],c[0]);o.say++;if(siz)o.siz++;const k=bul(p.join(' '),siz?SEN:SIZ);if(k.length)o.mek.push([a,x.id,siz?'siz':'sen',c[0],k]);}}
 if(!ADLAR.length){/* 3: ateş mektupları */Object.keys(__at99.K).forEach(a=>{const K=__at99.K[a];(K.mo||[]).forEach(c=>{const p=yaz_(w,'ates.'+a,K.m,c[0]).join(' '),s=bul(p,SIZ),e=bul(p,SEN);if(s.length&&e.length)o.ates.push([a,c[0],s.slice(0,3),e.slice(0,3)]);});});
  /* 4: huylara göre yazılmış mektuplar */Object.keys(H).filter(k=>!/^(dert|ates)/.test(k)).forEach(k=>{const N=H[k].n&&H[k].n[0];if(!(H[k].et||[]).includes('m')||!N||!N.o)return;N.o.forEach(c=>{const p=yaz_(w,k,N.h.map(x=>x[1]),c.t).join(' '),s=bul(p,SIZ),e=bul(p,SEN);if(s.length&&e.length)o.stok.push([k,c.t,s.slice(0,3),e.slice(0,3)]);});});
  /* 5: oyuncunun kendi mektupları */Object.keys(FL_BEN).forEach(tur=>FL_BEN[tur][2].concat(FL_BENM.soz[tur].flat()).forEach(x=>[['Sizi bekliyorum.'],['Seni bekliyorum.']].forEach(her=>{const p=yaz_(w,null,her,x,tur).join(' '),s=bul(p,SIZ),e=bul(p,SEN);if(s.length&&e.length||/Sizi/.test(her[0])&&e.length)o.serbest.push([tur,x,s.slice(0,3),e.slice(0,3)]);})));}
 return o;}"""
with basla('/tmp/siz99') as T:
    T.kur();r=T.pg.evaluate(JS,sys.argv[1:]);print('  cevap',r['say'],'siz’li',r['siz'])
    for k,ad in (('kalan','sen’li çerçeve sözlerinin siz’li hâli tam'),('bos','FL_SIZ satırlarının hepsi kullanılıyor'),('listede','DERT_SIZ adları doğru'),('mek','hikâye cevaplarında sen ile siz karışmıyor'),('ates','ateş mektuplarında karışmıyor'),('stok','huy mektuplarında karışmıyor'),('serbest','kendi mektuplarında karışmıyor')):
        T.ol(ad,not r[k],len(r[k]))
        for x in r[k][:60]:print('     ',x)
