# Eski kayıtlar yeni sistemlerle açılıyor mu? Her kaydı yükle, sekmeleri çiz, 40 gün oynat; hata/NaN say.
import asyncio,glob,json,sys
from playwright.async_api import async_playwright
JS="""d=>{const E=[];const oe=console.error;console.error=(...a)=>{E.push(a.join(' ').slice(0,160));};
try{kayitYukleObj(JSON.parse(d));S.ekran='oyun';S.tanit=new Proxy({},{get:()=>1,has:()=>true});
for(const t of ['harita','karakter','envanter','ordu','krallik']){UI.sekme=t;render();}
S.mod='dunya';S.panel=null;UI.sekme='harita';render();S.mod='sehir';render();
for(let i=0;i<40;i++){if(S.olum)break;gunIsle();S.olay161=null;S.konusma=null;S.son=null;S.hikayeKart=null;S.enc=null;S.esir207=null;}render();
if(window.__bl208){const B=window.__bl208;B.haftalik();B.zindanHafta();B.yoldasAy();render();}
if(!isFinite(S.para)||!isFinite(S.itibar))E.push('NaN para/itibar');
}catch(e){E.push('HATA '+e.message);}console.error=oe;return E;}"""
async def main():
  F=sorted(glob.glob('/tmp/sim196/*.json'))
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':414,'height':794});PE=[]
    pg.on('pageerror',lambda e: PE.append(str(e)[:160]))
    await pg.goto('file:///home/claude/tg.html');await pg.wait_for_timeout(800)
    # en sade, çok eski bir kayıt: yalnızca ilk sürümdeki alanlar
    eski=await pg.evaluate("()=>{S.civ=S.civ||CIVS[0];S.dogum=S.dogum||'bursa';S.cins=S.cins||'erkek';S.ad=S.ad||'Deneme';S.koken=S.koken||'savasci';pazarKur();kisilerKur();/* oyun başlamadan bunlar boştur; oynanmış kayıtta hep doludur */const o=JSON.parse(JSON.stringify(S));['yoldas','kart208','zn208','yg208','nr208','ih209','esir207','dv207','hk206','npc169','kupalar','turnuva','yol199'].forEach(k=>delete o[k]);return JSON.stringify(o);}")
    kotu=0;n=0
    for f in F+['ESKI']:
      d=eski if f=='ESKI' else open(f).read();PE.clear()
      E=await pg.evaluate(JS,d);E=[e for e in E if 'favicon' not in e]+PE;n+=1
      if E:kotu+=1;print(f.split('/')[-1],E[:3])
    print(f'ESKİ KAYIT: {n} kayıt · {kotu} sorunlu')
    await b.close()
asyncio.run(main())
