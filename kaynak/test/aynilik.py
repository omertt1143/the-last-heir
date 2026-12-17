#!/usr/bin/env python3
"""Aynılık: iki sürümde her mekânın (ve alt sekmelerinin) ürettiği HTML'i karşılaştırır.
Kullanım: python3 test/aynilik.py eski.html yeni.html"""
import sys,difflib
from playwright.sync_api import sync_playwright
import os
A,B=os.path.abspath(sys.argv[1]),os.path.abspath(sys.argv[2])
src=open('/home/claude/test/sweep158.py').read();START=src.split("JS='''")[1].split("'''")[0]
DURUM=[]
for pn,key,vals in [('arka','arkaSek',['dovus','mal','bilgi','atolye','kara','cete','isyan','ocak']),('arena','arenaSek',[None,'dovus','asker','egitim']),('lord','sarSek',['huzur','asker','insan']),('demirci','demSek',[None,'zirh']),('tuccar','tucSek',[None,'kervan','sahaf','sohbet'])]:
    for v in vals:DURUM.append((pn,key,v))
for pn in ['han','banka','atolye','m_hamam','m_ibadet','mulk','pazar','varis']:DURUM.append((pn,None,None))
JS="""async(L)=>{let sd=12345;Math.random=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648;};
S.hikayeKart=null;S.acik=S.acik||{};['atolye','demirci','emlak','fetih','kervan','mekan','ordu','saray','sarraf','tuccar'].forEach(k=>S.acik[k]=1);
if(S.zincir){S.zincir.adim=99;['lonca','hoca','pazar','arena','tuccar','demirci','saray','hamam','harita','atolye','mulk','kapi','han','lord','sahaf','arka'].forEach(k=>S.zincir.ac[k]=1);}
S.tanit=new Proxy({},{get:()=>1,set:()=>true});S.para=90000;S.itibar=900;S.mod='sehir';S.sehir='istanbul';UI.sekme='harita';
const out=[];for(const [pn,key,v] of L){sd=777;S.panel=pn;if(key)UI[key]=v;UI.lordSek=null;UI.hanSek=null;let h='';try{h=panelIcerik(pn);}catch(e){h='HATA '+e;}out.push([pn+(v?'>'+v:''),String(h).replace(/\\s+/g,' ')]);}return out;}"""
def al(f):
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':794})
        pg.add_init_script("(()=>{let sd=1;Math.random=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648;};Date.now=()=>1700000000000;})()");pg.goto('file://'+f);pg.wait_for_timeout(500);pg.evaluate(START);pg.wait_for_timeout(300)
        r=pg.evaluate(JS,DURUM);b.close();return r
ra,rb=al(A),al(B);fark=0
for (t,x),(_,y) in zip(ra,rb):
    if x!=y:
        fark+=1;print('≠',t,len(x),len(y))
        sm=difflib.SequenceMatcher(None,x,y)
        for op,i1,i2,j1,j2 in sm.get_opcodes():
            if op!='equal':print('   ',op,'ESKİ:',x[i1:i2][:160],'| YENİ:',y[j1:j2][:160]);break
print(f'AYNILIK: {len(ra)} durum · {fark} fark')
sys.exit(1 if fark else 0)
