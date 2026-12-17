from playwright.sync_api import sync_playwright
src=open('/home/claude/test/sweep158.py').read()
START=src.split("JS='''")[1].split("'''")[0]
SET=open('/tmp/all.py').read().split('SET="""')[1].split('"""')[0]
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':414,'height':794})
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('file:///home/claude/tg.html');pg.wait_for_timeout(500);pg.evaluate(START);pg.wait_for_timeout(500)
    for kazan in [True,False]:
        r=pg.evaluate("""(kz)=>{"""+SET+"""S.gun=400+(kz?0:5);S.can=100;S.yeralti=S.yeralti||{};S.yeralti.saygi=999;S.yeralti.trnGun=-1;S.yeralti.kbSon=-99;S.yeralti.trn113=null;S.duello=null;S.aktif=null;UI.sekme='harita';S.panel='arka';UI.arkaSek='dovus';render();UI.kbahis=150;
 const btn=document.querySelector('[data-a="trn113"][data-n="0"]');if(!btn)return 'buton yok '+document.querySelector('#app').innerText.slice(-300);const p0=S.para;btn.dispatchEvent(new MouseEvent('click',{bubbles:true}));
 if(S.beklet154){const o=S.beklet154.o;o.an154=1;S.beklet154=null;S.hikayeKart=null;duelloBaslat(o);}const out=['başlangıç bahis='+(S.yeralti.trn113&&S.yeralti.trn113.bahis)];
 for(let i=0;i<3;i++){const d=S.duello;if(!d){out.push('duello yok');break;}d.bitti=true;d.zafer=kz||i<1;d.sonMetin='Rakip '+(d.zafer?'yenildi':'kazandı')+'.';d.chg=[];duelloKapat();out.push(i+': '+(S.son&&S.son.metin)+' | '+JSON.stringify(S.son&&S.son.chg));if(!d.zafer)break;}
 out.push('para farkı '+(S.para-p0));return out.join('\\n');}""",kazan)
        print(r);print(pg.evaluate("document.querySelector('#sonkart')?document.querySelector('#sonkart .t').innerText:'kart yok'"));print('---')
    b.close()
print(errs)
