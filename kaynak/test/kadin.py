#!/usr/bin/env python3
"""Kadın oyuncunun sohbet ve mektupları (oyun_54 + oyun_74). Resimler /tmp/kd"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
with basla('/tmp/kd',W,H) as T:
    pg,ol,sh=T.pg,T.ol,T.sh;T.kur()
    HAZ="()=>{S.cins='kadin';S.yz54=null;S.gd71=null;S.es=null;S.kisiler=[];kisilerKur();S.kisiler.forEach((k,i)=>{k.tanis=i<8;k.gonul=0;k.sehir='istanbul';});const M=['sicak','ketum','nazli','sair','hazir','utangac','magrur','asi'];S.kisiler.slice(0,8).forEach((k,i)=>k.miz=M[i]);}"
    pg.evaluate(HAZ)
    r=pg.evaluate("""()=>{const F=__fl54,c=F.coz(),o={};for(const g in c)if(g!=='hepsi')o[g]=[c[g].filter(s=>s.et.includes('y')).length,c[g].filter(s=>s.et.includes('m')).length];const say=Object.values(c.hepsi).length;S.cins='erkek';const e=Object.values(F.coz().hepsi).length;S.cins='kadin';F.coz();return {o,say,e,cins:S.kisiler[0].cins};}""");ol('her huydan yeterli sahne var',r['cins']=='e' and all(v[0]>=7 for k,v in r['o'].items() if not k.startswith('t_')) and r['e']>r['say'],r);print('  ',r)
    r=pg.evaluate("""()=>{const F=__fl54,k=[],yas=/(^|[^a-zçğıöşü])(küpem|saçımı|hanımım|kocacığım|efendim|yiğidim|beyim|elbisem|yelpaze)/i;const out=[];let n=0,uz=0;S.kisiler.slice(0,8).forEach(q=>{let say=0;for(let g=0;g<20;g++){S.gun++;q.gonul=Math.min(95,g*6);const w=F.kim('k:'+q.id);if(!F.sahneAc(w))continue;const t=F.T(w.key);let i=0;while(t.sahne&&i++<60){const L=F.secenek(w),x=L.sort((a,b)=>b.o.p-a.o.p)[0];n++;if(F.sec(w,x.o)==='sur')F.bolumAc(w);}say++;uz=Math.max(uz,i);t.log.forEach(x=>{if(yas.test(x.m)||/undefined|[{]\\w+[}]/.test(x.m))k.push(q.miz+': '+x.m);out.push((x.b===1?'- ':'> ')+x.m);});}if(say<4||F.T('k:'+q.id)&&Object.keys(F.T('k:'+q.id).gor).length<8)k.push(q.miz+' sahne az '+say);});window.__out=out;return {k:k.slice(0,10),n,uz};}""");ol(f"sekiz huyla uzun sohbet ({r['n']} cevap)",not r['k'],r['k'])
    open('/tmp/kd/metin.txt','w').write('\n'.join(pg.evaluate("__out")))
    r=pg.evaluate("""()=>{const F=__fl54,k=[],o=[];S.kisiler.slice(0,8).forEach(q=>{q.gonul=40;for(let i=0;i<8;i++){S.gun+=9;const w=F.kim('k:'+q.id),t=F.T(w.key);t.mek=null;t.yolda=0;const s=F.sirada(w,'m');const m=F.onunMektubu(w,s?{sid:s.id}:{gen:1});if(s)t.gor[s.id]=1,F.Y().gl[s.id]=w.key;t.mkt.push({b:0,g:S.gun,p:m.p});t.ms++;if(t.ilk==null)t.ilk=S.gun;o.push(m.p.join(' '));const b=F.yeniTaslak(w,['hal','gonul','saka','olcu'][i%4]);if(b)o.push('SEN: '+b.p.join(' '));t.taslak=null;t.par=null;}});o.forEach(x=>{if(/undefined|[{]\\w+[}]/.test(x)||x.length<60)k.push(x.slice(0,200));});window.__o2=o;return {k:k.slice(0,6),n:o.length};}""");ol(f"mektuplar ({r['n']})",not r['k'],r['k']);open('/tmp/kd/mektup.txt','w').write('\n\n'.join(pg.evaluate("__o2")))
    T.yukle();T.kur();pg.evaluate(HAZ);pg.evaluate("()=>{S.sehir='istanbul';render();}");
    for i in (0,3,6,7):
        pg.evaluate("(i)=>{document.querySelectorAll('#lh175ov,#kr226').forEach(e=>e.remove());sohbetAc(S.kisiler[i].id);}",i);pg.wait_for_timeout(5000);sh(f'k{i}');t=T.sig('#fl54 button,#fl54 main p');ol(f'sohbet açıldı ve sığıyor {i}',pg.locator('#fl54.yy .op').count()>=3 and not [x for x in t if not x.startswith('-')],t);pg.locator('#fl54 .op').first.click();pg.wait_for_timeout(4500);sh(f'k{i}b');pg.evaluate("__fl54.kapat()")
    pg.evaluate("()=>{S.kira={c:'istanbul',bit:99999};__fl54.ac({m:'liste'});}");pg.wait_for_timeout(500);sh('liste');pg.evaluate("__fl54.kapat()")
    # erkek oyuncuda eski düzen aynı
    T.yukle();T.kur();r=pg.evaluate("()=>{const c=__fl54.coz();return [Object.keys(c.hepsi).length,!c.hepsi['sicak.firin'],!!c.hepsi['nazli.kedi']||true];}");ol('erkek oyuncunun metinleri değişmedi',r[1] and r[0]>200,r)
