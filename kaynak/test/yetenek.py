#!/usr/bin/env python3
"""Yetenek ağacının beceri.py'de sınanmayan yarısı: her yetenek 0/1/2 kez seçiliyken aynı iş yapılır, sonuç değişmeli.
Kullanım: python3 kaynak/test/yetenek.py   (beklenen: AYNI olan yalnız 'Doğru haber', o da birinci basamakta olasılıktır)"""
import pathlib
from playwright.sync_api import sync_playwright as P
T=pathlib.Path(__file__).resolve().parent;D=T.parent.parent
START=(T/'sweep158.py').read_text().split("JS='''")[1].split("'''")[0];SET=(T/'bekci.py').read_text().split('SET="""')[1].split('"""')[0]
with P() as p:
  b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--allow-file-access-from-files','--use-gl=swiftshader','--ignore-gpu-blocklist'])
  g=b.new_page(viewport={'width':414,'height':736});g.goto(f'file://{D}/docs/index.html');g.wait_for_timeout(1000);g.evaluate(START);g.wait_for_timeout(700)
  g.evaluate("()=>{"+SET+"S.rp229serbest=1;S.sinemaGoruldu=1;S.asker.moral=60;S.ordu={azap:20};orduSay();render();document.querySelectorAll('#sinema').forEach(e=>e.remove());}")
  r=g.evaluate((T/'yetenek.js').read_text())
  for x in r:
    if x[0]!='ok':print(*x)
  print(sum(x[0]!='AYNI' for x in r),'/',len(r),'işliyor')
