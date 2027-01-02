#!/usr/bin/env python3
"""Kovalamaca donmasın: görünmeyen eski sonuç yazısı (S.son) avı bekletmez, açık pencere bekletir. Kullanım: python3 kaynak/test/av_donma.py [en boy]"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,656)
kay=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'av97.py')).read()
HZ=kay.split("HZ='''")[1].split("'''")[0];SIF=kay.split('SIF="""')[1].split('"""')[0].replace('#fl54,','')  # mektup penceresi sayfadan silinmez, yoksa açık sayılıp görünmez
BAS="()=>{S.npc169=null;document.querySelectorAll('#sonkart,#nr225').forEach(e=>e.remove());S.poz218={x:CITIES.edirne.x-1.5,y:CITIES.edirne.y+.5};S.mod='dunya';render();__av97.basla('cete','cete_t');window.__p0={...S.poz218};return !!S.av97;}"
OL="()=>({yol:+Math.hypot(S.poz218.x-__p0.x,S.poz218.y-__p0.y).toFixed(2),son:S.son&&S.son.metin,av:!!S.av97,sonkart:!!document.getElementById('sonkart'),sr:(document.getElementById('av97')||{}).innerText})"
TUT="""()=>{const r=['enc','savas','duello','kov218','konusma','sohbet','olay161','dv67','kr226','hikayeKart','esir207','esirSecim','yerOlay','mola','ikna','son','olum','dugun','ruya','parsomen','kusatma','panel','aktif'].filter(k=>S[k]);['bl208','sy220','nr225','vs227','lh175ov','np169k','tk238k','sr210'].forEach(i=>{const e=document.getElementById(i);if(e)r.push('#'+i+':'+e.innerText.slice(0,80));});if(__fl54.acik())r.push('fl54');if(window.__sf78&&__sf78.acik())r.push('sf78');const e=document.elementFromPoint(innerWidth/2,innerHeight*.42);r.push('ust:'+(e&&(e.id+'.'+e.className+'.'+e.tagName)),S.mod,UI.sekme);return r;}"""
with basla('/tmp/av_donma',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();pg.evaluate(HZ);W8=pg.wait_for_timeout
    def hazir():
        pg.evaluate(SIF,{'ordu':{'azap':46},'cete':6,'uz':14});pg.wait_for_function('window.__glHarita',timeout=15000);W8(900)
    hazir();pg.evaluate(BAS);W8(1800);x=pg.evaluate(OL);ol('temiz hâlde av yürüyor',x['yol']>.3,x)
    hazir();pg.evaluate("()=>{S.son={metin:'Bir gün geçti.',chg:[]};render();}");pg.evaluate(BAS);W8(1800);x=pg.evaluate(OL);print('  ',x);T.sh('son');ol('eski sonuç yazısı avı dondurmuyor',x['yol']>.3,x)
    hazir();pg.evaluate("()=>{S.poz218={x:CITIES.edirne.x-1.5,y:CITIES.edirne.y+.5};render();}");W8(400)
    b=pg.evaluate("()=>{const b=document.querySelector('[data-sd=bekle]');if(b)b.click();return [!!b,S.son&&S.son.metin];}");print('   ordugâhta 1 gün bekle:',b);W8(600)
    pg.evaluate("()=>{['kr226','dv67','konusma'].forEach(k=>S[k]=null)}");pg.evaluate(BAS);W8(1800);x=pg.evaluate(OL);print('  ',x);ol('ordugâhta bekledikten sonra av yürüyor',x['yol']>.3,x)
    hazir();pg.evaluate(BAS);pg.evaluate("()=>{const v=S.av97;const p=S.ceteler[0];S.av97=null;delete p.av;savasBaslat({ad:'Kara Yusuf çetesi',sayi:6});savasBitir('zafer');S.esirSecim=null;S.ceteler=[{id:'cete_t',c:'edirne',x:CITIES.edirne.x+8,y:CITIES.edirne.y-6,sayi:6,ad:'Hasan',dog:S.gun,omur:60}];ceteSenkron();S.mod='dunya';render();}");W8(900);pg.evaluate("document.querySelectorAll('#nr225').forEach(e=>e.remove())");pg.get_by_text('Devam et').first.click();W8(900)
    print('   zaferden sonra kalan yazı:',pg.evaluate("S.son&&S.son.metin"));pg.evaluate("()=>{['kr226','dv67','konusma','hikayeKart'].forEach(k=>S[k]=null)}");pg.evaluate(BAS);W8(1800);x=pg.evaluate(OL);print('  ',x);print('   tutan:',pg.evaluate(TUT));T.sh('savas');ol('savaştan sonra av yürüyor',x['yol']>.3,x)
    hazir();pg.evaluate("()=>{S.son={metin:'x',chg:[]};const d=document.createElement('div');d.id='ort';d.style.cssText='position:fixed;inset:0;z-index:99999;background:#000a';document.body.appendChild(d);}");pg.evaluate(BAS);W8(1500);x=pg.evaluate(OL);ol('açık pencere varken av bekliyor',x['yol']<.3,x);pg.evaluate("document.getElementById('ort').remove()")
    hazir();pg.evaluate("()=>{S.poz218={x:CITIES.edirne.x-1.5,y:CITIES.edirne.y+.5};S.pusu233=null;render();}");W8(400)
    b=pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(b=>/Pusu kur/.test(b.textContent));if(b)b.click();return !!b;}");W8(700);k=[b,pg.evaluate("[S.son&&S.son.metin,!!document.getElementById('sonkart')]")];pg.evaluate("()=>{const b=document.querySelector('#sonkart button');if(b)b.click();}");W8(700);pg.evaluate("__av97.basla('cete','cete_t');window.__p0={...S.poz218};");W8(1800);x=pg.evaluate(OL);print('   pusu:',k,x,pg.evaluate(TUT));ol('pusu kurduktan sonra av yürüyor (gerçek düğmelerle)',x['yol']>.3,x)
    # deniz aşırı çete: sonu gelmeli, sonsuza dek kalmamalı
    hazir();pg.evaluate("()=>{const c=S.ceteler[0];c.x=CITIES.bursa.x-6;c.y=CITIES.bursa.y+3;ceteSenkron();render();}");W8(500);pg.evaluate(BAS);pg.evaluate("UI.hiz=3");iz=[]
    for _ in range(16):
        W8(1000);y=pg.evaluate("S.av97&&!S.savas?[+S.poz218.x.toFixed(1),+S.poz218.y.toFixed(1),+Math.hypot(S.av97.x-S.poz218.x,S.av97.y-S.poz218.y).toFixed(1),S.av97.g]:null");iz.append(y);pg.evaluate("()=>{['kr226','dv67','konusma'].forEach(k=>S[k]=null);if(__fl54.acik())__fl54.kapat();}")
        if y is None:break
    print('   tutan:',pg.evaluate(TUT));T.sh('deniz')
    print('   deniz aşırı:',iz[:7],pg.evaluate("[S.gun,S.savas&&S.savas.dusman.ad,(document.getElementById('bl79')||{}).textContent]"));ol('deniz aşırı av bir sona varıyor',iz[-1] is None,iz)
