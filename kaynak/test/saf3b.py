#!/usr/bin/env python3
"""Saflara dalma (S.dal) 3 boyutlu düelloda: savaş, çete kapısı, haydut ini ve er savaşı baştan sona; rakip değişirken sahne kapanmaz, bekleyenler yerde durur, can taşınır, çekilme ve yenilgi sonucu yazar. Resimler /tmp/saf3b"""
import sys,os;os.environ['D3']='1';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
W,H=(int(x) for x in (sys.argv[1:3] or (414,736)))
F="document.querySelector('#d3b iframe').contentWindow"
VUR="()=>{const d="+F+".__d3.d;d.akil=()=>{};d.r.dur='topar';d.r.T=9999;d.r.t=0;d.r.blok=null;d.p.dur='kur';d.p.hat='sag';d.p.t=0;d.p.T=1;d.kalan=.5;}"
with basla('/tmp/saf3b',W,H) as t:
    pg,ol,w=t.pg,t.ol,t.pg.wait_for_timeout;pg.evaluate("localStorage.tlh_d3b=JSON.stringify({y:1,y2:1,n:9,h:'orta'})")
    def bekle(i,n=90):
        for _ in range(n):
            if pg.evaluate("i=>!!(S.duello&&S.dal&&S.dal.i===i&&document.querySelector('#d3b')&&!document.querySelector('#d3b').hidden&&document.querySelector('#d3b .d3y').hidden&&"+F+".__d3&&"+F+".__d3.d&&!"+F+".__d3.d.son)",i):return True
            w(300)
        return False
    def kur(mod):
        t.kur();pg.evaluate("()=>{S.dal=S.duello=S.savas=S.son=null;S.can=100;S.rp229z=null;S.enerji=100;document.querySelectorAll('#in195s').forEach(e=>e.remove());}")
        if mod=='savas':pg.evaluate("()=>{S.ordu={acemi:60};S.mod='dunya';S.panel=null;savasBaslat({ad:'Haydutlar',sayi:60});S.savas.faz='sec';S.savas.kendin=true;__sd180.basla();}")
        elif mod=='cete':pg.evaluate("()=>{S.yeralti={heat:0,saygi:90,bilgi:{},lider:{},cete:{[S.sehir]:{lider:'Kara Yusuf',n:20,il:0}}};__sd180.basla({mod:'cete',c:S.sehir,reis:'Kara Yusuf',dizi:['kalkan','mizrak','kalkan','komutan'],adlar:['Kapı bekçisi','Bıçaklı kolcu','Demirci kolu','Sağ kol'],img:['cp_c_bekci','cp_c_kolcu','cp_c_bekci','cp_c_sagkol'],set:'kabadayi',bg:'kart/cephe/cp_arka_sokak.jpg'});}")
        else:pg.evaluate("()=>{__sd180.basla({mod:'in195',c:'x',reis:'Deli Ali',dizi:['kalkan','mizrak','komutan'],adlar:['Uyuklayan nöbetçi','Bıçaklı gözcü','Reis Deli Ali'],img:['cp_c_bekci','cp_c_kolcu','cp_c_sagkol'],set:'kabadayi',bg:'kart/savas/arazi_orman.jpg'});}")
    for mod,n in (('savas',5),('cete',4)):
        kur(mod);mo=[]
        for i in range(n):
            ok=bekle(i);ol(f'{mod} {i+1}. rakip çıktı',ok)
            if not ok:break
            w(1600);r=pg.evaluate("()=>{const s="+F+".__d3.sh;return [s.mng.length,s.mng.every(k=>k.m.position.y===0),!!s.set,S.duello.kalan,"+F+".__d3.d.gerek,Math.round(S.duello.can/S.duello.canMax*100),s.on.model]}");mo.append(r[6]);print('  ',r)
            ol(f'{mod} {i+1}. bekleyen {n-i-1}, hepsi yerde',r[0]==min(4,n-i-1) and r[1] and r[2],r);t.sh(f'{mod}{i+1}')
            if i==0:# bekleyenler dünyada sabit mi, kadrajda mı, kamera ne kadar dönüyor
                P="()=>{const s="+F+".__d3.sh;"+F+".__d3.d.can="+F+".__d3.d.canMax;return [s.don,s.mng.map(k=>{const p=k.m.position,q=p.clone();q.y=1;q.project(s.C);return [p.x,p.z,q.x]})]}";K=[]
                for _ in range(24):w(400);K.append(pg.evaluate(P))
                ol(mod+' bekleyenler yerinden oynamaz',all(abs(a[0]-b[0])+abs(a[1]-b[1])<1e-6 for k in K for a,b in zip(k[1],K[0][1])))
                ol(mod+' bekleyenler kadrajda kalır',all(abs(a[2])<1.2 for k in K for a in k[1][:2]),[[round(a[2],2) for a in k[1]] for k in K]);print('   dönüş',round(min(k[0] for k in K),2),round(max(k[0] for k in K),2));t.sh(mod+'1b')
            pg.evaluate(VUR.replace('d.akil=()=>{};','d.akil=()=>{};'+('d.can=d.canMax*.7;' if i==0 else '')));kapandi=False
            for _ in range(40):
                w(150)
                if pg.evaluate("i=>!S.dal||S.dal.i>i",i):break
            if i<n-1:
                w(500);g=pg.evaluate("()=>{const k=document.querySelector('#d3b');return [!k.hidden,!k.querySelector('.d3g').hidden,k.querySelector('.d3g').innerText,k.contains(document.elementFromPoint(200,300))]}");ol(f'{mod} {i+1}. arada sahne açık kaldı, üstünde savaş haritası yok',g[0] and g[1] and g[3],g);t.sh(f'{mod}{i+1}_ara')
                if i==0:c=pg.evaluate("()=>S.dal.can");ol(mod+' can taşınır',abs(c-.7)<.03,c)
        ol(mod+' ardışık rakipler farklı',all(a!=b for a,b in zip(mo,mo[1:])),mo)
        w(1500);r=pg.evaluate("()=>[!S.dal,S.savas&&S.savas.dusman.sayi,S.son&&S.son.metin,!!S.duello,S.duello&&S.duello.tip]");print('  ',r);ol(mod+' sonuç',r[0] and (mod!='savas' or (r[1]==55 and not r[3])) and (mod!='cete' or r[4]=='cetelider' or r[4]=='cetekapi'),r)
    # arada çekilme
    kur('in');ol('in açıldı',bekle(0));w(800);t.sh('in1');pg.evaluate(VUR)
    for _ in range(40):
        w(150)
        if pg.evaluate("()=>S.dal&&S.dal.i===1"):break
    w(300);pg.evaluate("()=>document.querySelector('#d3b .d3g button').click()");w(900);r=pg.evaluate("()=>[!S.dal,!S.duello,document.querySelector('#d3b').hidden]");ol('arada geri çekilme',r==[True,True,True],r)
    # yenilgi
    kur('savas');bekle(0);pg.evaluate("()=>{const d="+F+".__d3.d;d.can=1;d.p.dur='topar';d.p.t=0;d.p.T=3000;d.r.dur='kur';d.r.hat='sol';d.r.t=0;d.r.T=1;}");w(4500);r=pg.evaluate("()=>[!S.dal,!S.duello,S.son&&S.son.metin]");ol('yenilgi',r[0] and r[1] and 'yara' in (r[2] or ''),r)
    # dövüş içinden çekilme, kayıttan dönüş
    kur('savas');bekle(0);pg.evaluate("()=>{S=JSON.parse(JSON.stringify(S));render();}");ol('kayıttan dönüş',bekle(0));w(600);pg.evaluate(F+".document.querySelector('#dur').click()");w(300);ol('düğme adı',pg.evaluate(F+".document.querySelector('#birak').textContent")=='Saflarına dön');pg.evaluate(F+".document.querySelector('#birak').click()");w(900);ol('saflara dönüş',pg.evaluate("()=>!S.dal&&!S.duello"))
sys.exit(1 if t.sorun or t.hata else 0)
