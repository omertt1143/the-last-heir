#!/usr/bin/env python3
"""3 boyutlu düello (oyun_99_duello3b): her düello türü açılır, oynanır, kazanınca ve kaybedince sonucu oyuna işler, ekran kapanır; yedek ekran, duraklatma, teslim, kayıttan dönüş. Kullanım: duello3b.py [en boy]. Resimler /tmp/d3b"""
import sys,os;os.environ['D3']='1';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
TUR=[dict(tip='ogretici',ad='Musa Usta',hasar=5,sure=6,ek=0),dict(tip='ogrreis',ad='Kara Haydar',hasar=8,sure=5,ek=0),dict(tip='reis',ad='Kanlı Cafer',sayi=14,hasar=20,sure=3.5,ek=1),
 dict(tip='sokak',ad='Topal Rıza',hasar=9,sure=3,ek=1,odul=40,sg=2),dict(tip='arena',ad='Arslan',hasar=24,sure=3.2,ek=2,odul=60,nm=1,giris=5),dict(tip='lordmey',ad='Bey Halil',hasar=18,sure=2.7,ek=2,c='istanbul'),
 dict(tip='kavga',ad='Sarhoş leventler',hasar=10,ek=0,odul=0,sure=3.6),dict(tip='yol',ad='Harabe eşkıyası',hasar=12,ek=1),dict(tip='cetelider',ad='Deli Yusuf',hasar=20,sure=2.6,ek=3,cete='istanbul'),
 dict(tip='as9',ad='Gölge suikastçı',hasar=18,sure=2.8,ek=2)]
with basla('/tmp/d3b',W,H) as t:
    pg,ol,w=t.pg,t.ol,t.pg.wait_for_timeout
    F="document.querySelector('#d3b iframe').contentWindow"
    def ac(o):
        t.kur();pg.evaluate("o=>{document.querySelectorAll('#s134').forEach(e=>e.remove());S.can=100;S.enerji=100;duelloBaslat(o);render();}",dict(o,an154=1))
    def hazir(n=60):
        for _ in range(n*2):
            if pg.evaluate("()=>{const k=document.querySelector('#d3b');return !!(k&&!k.hidden&&window.__d3b.hazir&&k.querySelector('.d3y').hidden&&"+F+".__d3.d)}"):return True
            w(500)
        return False
    for i,o in enumerate(TUR):
        ac(o);ok=hazir();ol(o['tip']+' açıldı',ok,pg.evaluate("()=>JSON.stringify([!!S.duello,__d3b.var(),__d3b.hazir])"))
        if not ok:continue
        if pg.evaluate(F+".__d3.kip")=='yardim':t.sh('yardim');pg.evaluate(F+".document.querySelector('#anladim').click()")
        b=pg.evaluate("()=>{const d="+F+".__d3.d,x=S.duello;return {m:d.R&&__d3b.model(x),b:d.RB&&__d3b.veri(x).R.beceri,g:x.gerek,mg:d.gerek,can:x.canMax,v:d.o.vurus,sure:x.sure}}");print('  ',b);ol('darbe sayısı 5-13',5<=b['mg']<=13)
        w(1800);t.sh(o['tip'])
        z=i%2==0
        pg.evaluate("z=>{const d="+F+".__d3.d;if(z){d.r.dur='topar';d.r.T=999;d.r.t=0;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}else{d.can=1;d.p.dur='topar';d.p.t=0;d.p.T=3000;d.r.dur='kur';d.r.hat='sol';d.r.t=0;d.r.T=1;}}",z)
        for _ in range(60):
            w(500);pg.evaluate("()=>{const W="+F+";if(W.__d3.kip==='karar')W.document.querySelector('#karar [data-k=esir]').click();}")
            if pg.evaluate("!!(S.duello&&S.duello.bitti)"):break
        w(2500);r=pg.evaluate("()=>({b:S.duello&&S.duello.bitti,z:S.duello&&S.duello.zafer,s:!!document.querySelector('#s134'),p:!!document.querySelector('#d3b .d3s:not([hidden])'),m:S.duello&&S.duello.sonMetin})")
        ol(o['tip']+' sonucu işledi',r['b'] and r['z']==z and (r['s']!=r['p']),r);t.sh(o['tip']+'_son')
        pg.evaluate("()=>{const k=document.querySelector('#s134 .d280kr [data-d280=\"af\"]');if(k)k.click();}");w(300)
        pg.evaluate("()=>{const b=document.querySelector('#s134 #s134b')||document.querySelector('#d3b .d3s button');b&&b.click();}");w(700)
        r=pg.evaluate("()=>[!!S.duello,document.body.classList.contains('d3bacik'),!document.querySelector('#d3b')||document.querySelector('#d3b').hidden]");ol(o['tip']+' kapandı',r==[False,False,True],r)
    # gerçek parmak: sağ çubuk gerer ve vurur, sol çubuk bloklar
    ac(TUR[7]);hazir();pg.evaluate("()=>{const d="+F+".__d3.d;d.akil=()=>{};}");w(300);pg.mouse.move(W*.78,H*.72);pg.mouse.down();pg.mouse.move(W*.78+40,H*.72,steps=4);w(150);a=pg.evaluate("()=>{const p="+F+".__d3.d.p;return [p.dur,p.hat]}");pg.mouse.up();w(1500);b=pg.evaluate("()=>{const d="+F+".__d3.d;return [d.say.isabet,S.duello.kalan<S.duello.gerek]}");ol('sağ çubuk vurur',a==['ger','sag'] and b==[1,True],[a,b])
    pg.mouse.move(W*.2,H*.72);pg.mouse.down();pg.mouse.move(W*.2-40,H*.72,steps=4);w(300);a=pg.evaluate(F+".__d3.d.p.blok");pg.mouse.up();w(200);ol('sol çubuk bloklar',a=='sol' and pg.evaluate(F+".__d3.d.p.blok")is None,a)
    # son sahne: karar 3B'de verilir, sonucu oyun_27_ek yazar
    for k,cub,kul in (('oldur',.78,'osm'),('af',.2,'alm'),('esir',0,'fra')):
        ac(dict(tip='lordmey',ad='Bey '+k,hasar=18,sure=2.7,ek=2,c='istanbul',kul=kul));hazir();w(500)
        pg.evaluate("()=>{const d="+F+".__d3.d;d.r.dur='topar';d.r.T=999;d.r.t=0;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}")
        for _ in range(60):
            w(300)
            if pg.evaluate(F+".__d3.kip")=='karar':break
        w(1500);t.sh('karar_'+k);pg.frame_locator('#d3b iframe').locator('#karar [data-k='+k+']').click(timeout=30000);w(1500)
        if cub:pg.mouse.move(W*cub,H*.72);pg.mouse.down();pg.mouse.move(W*cub,H*.72-40,steps=4);w(700);t.sh('once_'+k);pg.mouse.up();w(900);ol(k+' çubukla yapılır',pg.evaluate(F+".__d3.sh.sn.ev")>=2)
        for _ in range(60):
            w(300)
            if pg.evaluate("!!document.querySelector('#s134')"):break
            if _==2:t.sh('sahne_'+k)
        w(900);r=pg.evaluate("()=>[S.duello.karar280,!document.querySelector('.d280kr'),document.querySelector('#s134b').style.display!=='none']");ol(k+' oyuna işledi',r==[k,True,True],r);t.sh('sonuc_'+k)
        pg.evaluate("()=>document.querySelector('#s134b').click()");w(800);ol(k+' kapandı',pg.evaluate("()=>!S.duello&&document.querySelector('#d3b').hidden"))
    # kayıttan dönüş
    ac(TUR[2]);hazir();pg.evaluate("()=>{const d="+F+".__d3.d;d.can=d.canMax*.5;d.kalan=Math.round(d.kalan-2);"+F+".document.querySelector('#dur').click();}");w(300);t.sh('mola')
    a=pg.evaluate("()=>[S.duello.can,S.duello.kalan]");pg.evaluate("()=>{S=JSON.parse(JSON.stringify(S));render();}");w(500);hazir()
    b=pg.evaluate("()=>{const d="+F+".__d3.d;return [d.can,d.kalan]}");ol('yarım düello kaldığı yerden sürer',a[0]==b[0] and a[1]>0 and b[1]<pg.evaluate(F+'.__d3.d.gerek'),[a,b])
    ol('sığıyor',pg.evaluate("()=>{const D="+F+".document;return [...D.querySelectorAll('button,p,li,b')].every(e=>{const r=e.getBoundingClientRect();return !r.width||(r.bottom<=D.defaultView.innerHeight+1&&r.right<=D.defaultView.innerWidth+1&&r.top>=-1&&r.left>=-1)})}"))
    pg.evaluate(F+".document.querySelector('#dur').click()");w(200);pg.evaluate(F+".document.querySelector('#birak').click()");w(1200);r=pg.evaluate("()=>[S.duello.bitti,S.duello.zafer]");ol('teslim',r==[True,False],r)
    pg.evaluate("()=>{const b=document.querySelector('#s134b');b&&b.click();}");w(500)
    # ayardan kapatınca eski ekran kaldığı yerden
    ac(TUR[2]);hazir();pg.evaluate("()=>{const b=document.createElement('button');b.dataset.a='d3bSet';b.dataset.v='0';document.body.appendChild(b);b.click();b.remove();}");w(1500)
    r=pg.evaluate("()=>[!!document.querySelector('.dl30y'),!document.querySelector('#d3b'),S.duello.faz]");ol('kapatınca eski düello',r[0] and r[1],r);t.sh('eski')
    pg.evaluate("()=>{CFG.d3b='1';cfgKaydet();S.duello=null;render();}")
    # dosya inmezse kendiliğinden eski ekran
    pg.route('**/duello3b/k/*',lambda y:y.abort());pg.evaluate("()=>{document.querySelector('#d3b')&&document.querySelector('#d3b').remove();}");pg.reload();w(3000);pg.evaluate("()=>0")
    from ortak70 import BAS
    pg.evaluate(BAS,{});ac(TUR[2]);w(6000);r=pg.evaluate("()=>[!!document.querySelector('.dl30y'),!document.querySelector('#d3b'),__d3b.var()]");ol('inmeyen dosyada eski düello',r==[True,True,False],r)
    t.hata[:]=[h for h in t.hata if 'ERR_FAILED' not in h and 'duello3b/k' not in h]
sys.exit(1 if t.sorun or t.hata else 0)
