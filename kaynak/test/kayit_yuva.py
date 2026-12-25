#!/usr/bin/env python3
"""Yeni hayat: eski oyun, kayıt listesinde görünen bir yuvaya yedeklenmeli; eskiden 0. yuvaya düşenler taşınmalı."""
import sys
from playwright.sync_api import sync_playwright
sorun=[]
def ol(ad,ok,ek=''):
    print('✓' if ok else '✗',ad,ek)
    if not ok:sorun.append(ad)
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':736})
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(1000)
    r=pg.evaluate('''()=>{S=fresh();S.ekran='oyun';S.ad='Eski';S.civ=CIVS[0];S.dogum='bursa';S.gun=40;kaydet();const y=__eskiYedekle();
      return {y,k:Object.keys(localStorage).filter(k=>/^tg_slot_/.test(k)),liste:kayitlarHTML(false).includes('Eski')};}''')
    ol('yedek 1. yuvada ve doğru söyleniyor',r['y']['yuva']==1 and r['k']==['tg_slot_1'] and r['liste'],r)
    pg.evaluate("()=>{localStorage.setItem('tg_slot_0',localStorage.getItem('tg_slot_1').replace(/Eski/g,'Kayip'))}");pg.reload();pg.wait_for_timeout(1000)
    r=pg.evaluate("()=>({k:Object.keys(localStorage).filter(k=>/^tg_slot_/.test(k)).sort(),bir:localStorage.getItem('tg_slot_1').includes('Eski'),iki:(localStorage.getItem('tg_slot_2')||'').includes('Kayip')})")
    ol('0. yuvadaki kayıp oyun boş yuvaya taşındı, 1. yuva durdu',r['k']==['tg_slot_1','tg_slot_2'] and r['bir'] and r['iki'],r)
    b.close()
print('TEMİZ' if not sorun else 'SORUN');sys.exit(bool(sorun))
