#!/usr/bin/env python3
"""Kadına özel sohbetler (oyun_99_ozel): her kadının dört sahnesi kendi ağzından, ortak sahnelerden önce ve gönül sırasıyla geliyor mu, bütün cevaplar yürüyor ve sığıyor mu; hanımların sofrası ve gizli buluşması; kırgına flört gelmez.
Kullanım: ozel99.py [kaçta-kaç, ör. 1/4] [ad ad …] [en boy]. Resimler /tmp/oz99"""
import sys,os,re
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
A=sys.argv[1:];PAY=next((a for a in A if re.match(r'^\d+/\d+$',a)),'1/1');NUM=[int(a) for a in A if a.isdigit()];AD=[a for a in A if re.match(r'^[a-z_]+$',a)];W,H=NUM[:2] if len(NUM)>1 else (414,726)
KUR="""(o)=>{const a=o.a;if(__fl54.acik())__fl54.kapat();const y=__dt99.YER[a];S.cins='erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99=null;S.zn67={};S.ask9=null;S.es=null;S.dd99=null;S.sl79=null;kisilerKur();Object.assign(S,{sehir:y.c,mod:'sehir',panel:null,aktif:null,para:5000,gun:Math.max(S.gun,900),ev2:null});
 if(y.tur==='hanim'){let k=null;if(S.sahip)delete S.sahip[y.c];if(S.mulk)delete S.mulk[y.c];try{k=__sl79.tanis(y.c,30);}catch(e){}if(!k)k=__as9.A9().sv['l:'+y.c]={key:'l:'+y.c,id:'as99',ad:'Gülnuş',c:y.c,tur:'lord',kim:'bey hanımı',yas:40,kul:'osm',gonul:30,risk:0,tanis:true,son:-99,mek:0,buluste:0};k.tanis=true;k.gonul=o.g;__sl79.D().sf['ilk_'+y.c]=1;return [y.c,k.yas];}
 const d=S.dt99[a];S.kisiler.forEach(k=>{k.tanis=false;});const k=S.kisiler.find(x=>x.id===d.id);k.tanis=true;k.gonul=o.g;k.konus=2;window.__w=()=>__fl54.kim('k:'+d.id);const t=__fl54.T('k:'+d.id);t.ms=3;t.ilk=S.gun-40;t.bay=o.bay||{};return [y.c,k.yas];}"""
BOZ=r"[{}]|undefined|null|NaN|\||  |[A-Za-zçğıöşü]'[a-zçğıöşü]"
ESKI={'edirne_s':'edirne','nurnberg_s':'nurnberg','istanbul_l':'istanbul'}
with basla('/tmp/oz99',W,H) as T:
    pg,ev=T.pg,T.pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}');T.kur();n=[0,0]
    def ol(ad,ok,ek=''):
        n[0]+=1
        if not ok:T.ol(ad,ok,ek)
    i,k=map(int,PAY.split('/'));Y=ev("()=>Object.keys(__ozl99.K)");L=[a for j,a in enumerate(Y) if j%k==i-1 and (not AD or a in AD)]
    hep=ev("()=>Object.keys(__dt99.YER)");ol('her kadının sohbeti var, sahipsiz sohbet yok',sorted(ESKI.get(a,a) for a in Y)==sorted(hep),[set(hep)-{ESKI.get(a,a) for a in Y},{ESKI.get(a,a) for a in Y}-set(hep)])
    for a in L:
        d=ESKI.get(a,a);S=ev("(a)=>__ozl99.K[a].map(s=>({id:s.id,min:s.min,et:s.et,n:s.n.length}))",a)
        if a.endswith('_h'):
            try:q=ev(KUR,{'a':d,'g':80})
            except Exception as e:ol(a+' kurulamadı',False,str(e)[:90]);continue
            ol(a+' yetişkin',q[1]>=18,q)
            for tur in('sofra','gizli'):
                for z in range(2):
                    r=ev("""([c,tur])=>{const s=__sl79.hanim(c);s.gonul=80;const X=__ozl99.hanim(c,tur,80);if(!X)return null;S.gun++;if(tur==='sofra')__sl79.sofra(c);else __sl79.bulusma(s,'buluştunuz. ','oda');return X.id;}""",[q[0],tur])
                    ol(f'{a} {tur} {z} sahnesi açılıyor',r==f'oz.{a}.{tur}{z+1}',r)
                    if not r:break
                    N=next(s['n'] for s in S if s['id']==r)
                    for b in range(N):
                        pg.wait_for_timeout(30);x=ev("()=>{const A=__sl79.durum();return [A.op.map(o=>o.t),A.log.map(l=>l[1])];}");ol(f'{r}.{b} üç cevap',len(x[0])==3,x[0]);ol(f'{r}.{b} metin',not any(re.search(BOZ,y) for y in x[0]+x[1]),x)
                        s=ev("()=>{const e=__sl79.el,B=[...e.querySelectorAll('button')].filter(b=>b.offsetParent);return B.filter(b=>{const r=b.getBoundingClientRect();return r.bottom>innerHeight+1||r.right>innerWidth+1||r.top<0||b.scrollWidth>b.clientWidth+2;}).map(b=>b.textContent.slice(0,40));}");ol(f'{r}.{b} sığıyor',not s,s)
                        if AD:pg.wait_for_timeout(1500);T.sh(f'{a}_{tur}{z}_{b}')
                        ev("(b)=>{const A=__sl79.durum();A.op[b%3].f();__sl79.ciz();}",b+z)
                    ol(f'{r} bitiyor',ev("()=>__sl79.durum().op.length")==1);ev("()=>__sl79.kapat()")
            ol(a+' bitince ortak sahneye döner',ev("(c)=>!__ozl99.hanim(c,'sofra',90)&&!__ozl99.hanim(c,'gizli',90)",q[0]))
        else:
            q=ev(KUR,{'a':d,'g':50});ol(a+' yetişkin',q[1]>=18,q);bek=[s['id'] for s in sorted(S,key=lambda s:s['min'])]
            ol(a+' adı doğru',ev("()=>__ozl99.ad(__w())")==a);gel=[]
            for z,b in enumerate(bek):
                r=ev("()=>{const F=__fl54,s=F.sirada(__w(),'y');return s&&s.id;}");gel.append(r)
                if r!=b:break
                N=next(s['n'] for s in S if s['id']==b)
                for bl in range(N):
                    x=ev("""([id,i,c])=>{const s=__ozl99.K[id.split('.')[1]].find(x=>x.id===id),n=s.n[i];return [n.h.map(h=>h[1]),n.o.map(o=>o.t),n.o.map(o=>o.k)];}""",[b,bl,0]);ol(f'{b}.{bl} üç cevap',len(x[1])==3)
                ev("(id)=>{const F=__fl54,t=F.T(__w().key);t.gor[id]=S.gun;S.yz54.gl[id]=S.gun;t.sahne=null;}",b)
            ol(a+' sırası',gel==bek,(gel,bek))
            r=ev("()=>{const s=__fl54.sirada(__w(),'y');return !s||!s.oz;}");ol(a+' bitince ortak sahneye döner',r)
            # gerçek ekran: ilk sahneyi düğmelere basarak baştan sona
            ev(KUR,{'a':d,'g':5});ev("()=>__fl54.kisiAc(__w(),'y')")
            for bl in range(6):
                pg.wait_for_timeout(60);h=ev("()=>{const F=__fl54,w=__w(),t=F.T(w.key);const e=document.querySelector('#fl54 header');e&&e.click();return [t.sahne&&t.sahne.sid,t.log.map(x=>x.m),t.sahne?[...document.querySelectorAll('#fl54 footer [data-f=sec]')].map(b=>b.textContent):[]];}")
                if bl==0:ol(a+' ilk görüşme kendi sahnesi',h[0]==bek[0],h)
                if h[0]!=bek[0]:break
                ol(f'{a} ekran {bl} metin',not any(re.search(BOZ,y) for y in h[1]+h[2]),h);pg.wait_for_timeout(120);s=T.sig('#fl54 footer button');ol(f'{a} ekran {bl} sığıyor',not s,s)
                if AD:pg.wait_for_timeout(1800);T.sh(f'{a}_{bl}')
                ev("(i)=>{const B=document.querySelectorAll('#fl54 footer [data-f=sec]');B[i%B.length].click();}",bl)
            ev(KUR,{'a':d,'g':50,'bay':{'kst':1}});r=ev("()=>__ozl99.sahneler(__w()).filter(s=>s.et.includes('f')).length");ol(a+' kırgına flört gelmez',r==0,r)
        n[1]+=1
    if i==1:ol('kadın oyuncuda kapalı',ev("()=>{const c=S.cins;S.cins='kadin';const r=[__ozl99.hanim('edirne','sofra',90),__ozl99.sahneler({k:{},key:'k:1'}).length];S.cins=c;return r;}")==[None,0])
    print(f'✓ {n[1]} kadın, {n[0]} denetim',flush=True)
