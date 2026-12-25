#!/usr/bin/env python3
"""Kaydı sil: silinen karakter otomatik yedekten geri gelmemeli; başka karakterin yedeği durmalı."""
import sys
from playwright.sync_api import sync_playwright
SIL='''(yedekAd)=>{S=fresh();S.ekran='oyun';S.ad='Silinecek';S.civ=CIVS[0];S.dogum='bursa';S.gun=40;
 const j=JSON.stringify(S);localStorage.setItem(KAYIT,j);localStorage.setItem(YEDEK,JSON.stringify(Object.assign(JSON.parse(j),{ad:yedekAd})));
 UI.silOnay=true;const d=document.createElement('button');d.dataset.a='sifirla';document.querySelector('#app').appendChild(d);d.click();return S.ekran;}'''
sorun=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':736})
    for yedek,bek in (('Silinecek',None),('Baskasi','Baskasi')):
        pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(1000)
        ek=pg.evaluate(SIL,yedek);pg.reload();pg.wait_for_timeout(1000)
        don=pg.evaluate('()=>{const k=yukle();return k&&k.ad}');ok=ek=='baslangic' and don==bek
        print('✓' if ok else '✗','yedek:',yedek,'→ dönen:',don)
        if not ok:sorun.append(yedek)
    b.close()
print('TEMİZ' if not sorun else 'SORUN');sys.exit(bool(sorun))
