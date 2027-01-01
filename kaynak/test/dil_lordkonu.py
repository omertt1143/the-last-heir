#!/usr/bin/env python3
"""Lordla açılan konuların, beylerin, klan sahiplerinin ve tarihî hükümdarların hikâyelerinin İngilizcesi (en_33_lord): her sözü, adlar yerine konmuş hâliyle sözlükten geçirir. Eksikler /tmp/dil_lordkonu.txt"""
import os
os.environ['DIL']='en'
from ortak70 import basla
JS=r"""()=>{const D=__dil,o=[],kir=[];let n=0;const C=__ld99.coz();
 const bak=t=>{if(!t)return;n++;const c=D.cevir(t);if(c===t&&!/^“(Gurbet|Nazar)\.”$/.test(t)&&/\p{L}{3}/u.test(t))o.push(t);else if(/\{|\}|«|»|[ğşıİĞŞ]/.test(c.replace(/\p{Lu}[\p{L}’']*/gu,'')))kir.push(c);};
 const f=t=>bak(String(t||'').replace(/^~ /,'').replace(/\{ben\}/g,'Selim').replace(/\{yer\}/g,'Edirne').replace(/\{@([\w:]+)\}/g,(m,k)=>__ld99.adi(k)));
 Object.keys(C).filter(a=>!/^[ht]:/.test(C[a].kim||'')).forEach(a=>{const Z=C[a];f(Z.ad);f(Z.yer);Z.L.forEach(s=>s.n.forEach(t=>{t.h.forEach(h=>f(h.m));t.o.forEach(q=>{f(q.t);f(q.k);});}));});
 /* konular: gerçek komşu ve düşman adlarıyla */
 const ek=(a,b)=>{try{return window.ekle(a,b);}catch(e){return a;}};
 [['Hasan Paşa','Selanik','Venedik'],['Yuri Kurakin','Smolensk','Lehistan'],['II. Henri','Paris','Almanlar']].forEach(A=>{const y=t=>String(t).replace(/\{(ks?)(?::(\w+))?\}/g,(m,a,e)=>{const v=a==='k'?A[0]:A[1];return e?ek(v,e):v;}).replace(/\{d\}/g,A[2]).replace(/\{ben\}/g,'Selim');
  const hk=t=>t.replace(/([Ll])ord(um|un|u|dan)?(?![a-zçğıöşü])/g,(m,l,e)=>(l==='L'?'Hükümdar':'hükümdar')+({um:'ım',un:'ın',u:'ı',dan:'dan'}[e]||''));
  const L=[];const gz=x=>{if(typeof x==='string')L.push(x);else if(x&&typeof x==='object')Object.values(x).forEach(gz);};
  const K=__kn99.coz();Object.values(K).forEach(g=>g.forEach(s=>{L.push(...s.h);s.o.forEach(q=>L.push(q.t,q.k));}));[window.KONU_AC,window.KONU_TEPKI,window.KONU_KES,window.KONU_ALISTI,window.KONU_HAT].forEach(gz);__kn99.KONU.forEach(k=>L.push(k[1],k[2]));
  L.forEach(t=>{bak(y(t));if(/[Ll]ord/.test(t))bak(hk(y(t)));});});
 ['⚔ Savaş','Osmanlı ile','Venedik ile','Almanlar ile','Moskova ile','Kırım ile','Safeviler ile','Fransa ile','İtalyanlar ile','Lehistan ile','sınırın hâli','halk ve hazine','evi, geçmişi','seni nasıl görüyor','3 gün sonra yine açılır','🦊 Kurnaz · siyaset 12/80','ilişki 15 olunca','12 gün sonra','ağzında bir şey var','kaldığı yerden','🤝 İlişki −3','🤝 İlişki +5 · devletin olursa sana katılır','🤝 İlişki +5 · 8 atlı sana katıldı','önce verdiği görevi bitir','önce handaki işini bitir','seni Halil Bey yolladı','Sözün hoşuna gitti. Bu hafta seni yeterince dinledi, ilişki artmaz.'].forEach(bak);
 return [n,[...new Set(o)],[...new Set(kir)]];}"""
if __name__=='__main__':
    with basla('/tmp/dlk',414,736) as T:
        T.kur();n,L,K=T.pg.evaluate(JS);open('/tmp/dil_lordkonu.txt','w',encoding='utf-8').write('\n'.join(L));print(n,'söz')
        T.ol('lord konuşmaları ve hikâyeleri çevrildi',n>5000 and not L,len(L));T.ol('çeviride Türkçe harf ya da boşluk kalmadı',not K,K[:12])
        for x in L[:60]:print('  ',x[:220])
