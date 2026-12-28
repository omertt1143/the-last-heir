#!/usr/bin/env python3
"""Esaret (oyun_99_esaret): günler geçer, fidye, parasız salınma, ekran sığması, eski kayıt. Kullanım: esaret99.py [en boy]. Resimler /tmp/es99"""
import sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (414,736)
SIF=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'yorgun99.py'),encoding='utf8').read().split('SIF="""')[1].split('"""')[0]
SG="()=>{const o=document.getElementById('es99');if(!o)return ['yok'];const E=[],r=o.getBoundingClientRect();o.querySelectorAll('.pn *,.gn').forEach(e=>{const b=e.getBoundingClientRect();if(b.right>r.right+1||b.left<r.left-1||b.bottom>innerHeight+1)E.push('taşan '+e.textContent.slice(0,20));});o.querySelectorAll('button').forEach(b=>{if(b.scrollHeight>b.clientHeight+2||b.scrollWidth>b.clientWidth+2)E.push('dar '+b.textContent)});const s=o.querySelector('.sah').getBoundingClientRect();if(s.height<150)E.push('sahne '+s.height);return E}"
with basla('/tmp/es99',W,H) as T:
    pg,ol=T.pg,T.ol;T.kur();js=lambda k:pg.evaluate("()=>{"+k+"}")
    bas=lambda k:pg.click(f'#es99 [data-es="{k}"]')
    def kur(kim,para=5000,gun=400):
        pg.evaluate(SIF,{});js("S.para=%d;S.ordu={azap:100};orduSay();S.gun=%d;S.mod='dunya';S.panel=null;UI.sekme='harita';S.esir207={kim:'%s',gun:S.gun,kayip:320,deneme:0};render()"%(para,gun,kim))
    TEM="['olay161','konusma','enc','hikayeKart','dv67','kr226','ruya','tanis'].forEach(k=>S[k]=null);"
    for kim,y,n in (('Kara Davut çetesi','kamp',7),('Osmanlı ordusu','zindan',8)):
        for tur in range(3):
            kur(kim,gun=400+tur);g0=js("return S.gun");kotu=[];yazi=[]
            for i in range(n):
                kotu+=pg.evaluate(SG);yazi.append(js("return document.querySelector('#es99 .pn p:not(.k)').innerText"))
                if tur==0 or i==0:pg.wait_for_timeout(250);T.sh(f'{y}_{tur}_{i+1}')
                bas('gun');js(TEM+"render()")
            kotu+=pg.evaluate(SG);T.sh(f'{y}_{tur}_son');g=js("return [S.gun,S.esir207&&S.esir207.bit,orduSay()]")
            ol(f'{y} {tur}: {n} gün, sonu var, sığıyor',g[0]-g0==n and g[1] and not kotu and len(set(yazi))==n,[g,kotu]);print('  ',g[1][1],'|',g[1][3])
            bas('son');ol('kapanıyor',js("return !S.esir207&&!document.getElementById('es99')"))
    kur('Kara Davut çetesi');p=js("return [S.para,__es99.fidye()]");bas('gun');js(TEM+"render()");p1=js("return [S.para,__es99.fidye()]");bas('fidye');g=js("return [S.para,S.esir207.bit]");ol('fidye bir kez, yazan kadar',g[0]==p1[0]-p1[1],[p1,g]);T.sh('fidye');ol('sığıyor',not pg.evaluate(SG));bas('son')
    kur('Haydutlar',para=20);ol('parası yetmeyene fidye kapalı',js("return document.querySelector('[data-es=fidye]').disabled"));T.sh('parasiz')
    for i in range(7):js("S.para=20;");bas('gun');js(TEM+"render()")
    ol('parasızı salıyorlar',js("return S.esir207.bit[1]")=='Seni saldılar',js("return S.esir207.bit"));T.sh('sal');ol('sığıyor',not pg.evaluate(SG))
    # kayıt ortasında ve eski biçimde
    kur('Venedik ordusu');bas('gun');g=js("const d=JSON.stringify(S);S.esir207=null;render();S.esir207=JSON.parse(d).esir207;S.olay161=null;render();return [S.esir207.n,!!document.getElementById('es99')]");ol('kayıttan aynı güne açılır',g==[2,True],g)
    # gerçek yenilgi
    kur('x');js("S.esir207=null;render();savasBaslat({ad:'Test çetesi',sayi:60});");g=js("savasBitir('yenilgi');S.savas=null;S.son=null;"+TEM+"render();return [S.esir207&&S.esir207.kim,!!document.getElementById('es99')]");ol('yenilince esaret açılıyor',g==['Test çetesi',True],g)
    ol('haydut kampa, ordu zindana',js("return ['Kara Davut çetesi','Haydutlar','Ali Bey · Osmanlı ordusu','Bursa garnizonu'].map(__es99.yer).join()")=='kamp,kamp,zindan,zindan')
    print('HATA',T.hata);print('TEMİZ' if not T.hata else 'SORUN')
