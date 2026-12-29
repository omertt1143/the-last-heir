#!/usr/bin/env python3
"""Bütün mektup hikâyelerini (DERT_SOZ + DERT_KISA) motorun kendi yoluyla yürütür: sahibi doğru mu, her sonuna varılıyor mu, metinde boşluk ya da eksik yer var mı, kâğıt ve cevaplar ekrana sığıyor mu.
Kullanım: dert_hepsi99.py [kaçta-kaç, ör. 1/4] [ad ad …] [en boy]. Resimler /tmp/dh99"""
import sys,os,re,json
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
A=sys.argv[1:];PAY=next((a for a in A if re.match(r'^\d+/\d+$',a)),'1/1');NUM=[int(a) for a in A if a.isdigit()];AD=[a for a in A if re.match(r'^[a-z_]+$',a)];W,H=NUM[:2] if len(NUM)>1 else (414,726)
KUR="""(a)=>{if(__fl54.acik())__fl54.kapat();const y=__dt99.YER[a],uz=y.c==='ankara'?'bursa':'ankara';S.cins='erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99=null;S.zn67={};S.ask9=null;S.es=null;kisilerKur();Object.assign(S,{sehir:uz,mod:'sehir',panel:null,aktif:null,para:5000,ev2:{c:uz,sv:0,oda:4,kira:true,gecik:0}});
 const d=S.dt99&&S.dt99[a];if(!d)return null;S.kisiler.forEach(k=>{k.tanis=false;});const k=S.kisiler.find(x=>x.id===d.id);k.tanis=true;k.gonul=30;k.konus=2;window.__w=()=>__fl54.kim('k:'+d.id);return [k.sehir,k.tur,k.yer,k.kim,k.yas,k.ad];}"""
YUR="""(o)=>{const F=__fl54,Y=__dt99.YER[o.a],t=()=>F.T(__w().key),L=[];let g=0;while(g++<700){S.gun++;F.gun();const q=S.yz54.kuy.find(q=>S.gun>=q.g);if(!q)continue;F.teslim(q,'ev');const m=t().mkt.slice(-1)[0],mk=t().mek,s=q.sid||'';
  if(!/^dert/.test(s)){if(mk)t().mek=null;const z=Y.zn&&S.zn67[Y.zn];if(z&&z.d!=='son'&&o.sr){z.v.r=o.sr;z.d='son';}if(L.length>40)break;L.push(['-',m.p]);continue;}
  const i=s.split('.')[2];L.push([i,m.p]);if(/^(8[abc]|[abc])$/.test(i)){if(mk)F.mekCevap(__w(),F.mekSec(mk)[0]);break;}
  const O=F.mekSec(mk),b=typeof o.c==='function'?o.c(i):o.c[(+i.replace(/\\D/g,'')||1)-1]||0;F.mekCevap(__w(),O[Math.min(b,O.length-1)]);}
 return {L:L.filter(x=>x[0]!=='-'),g:__w().k.gonul,c:__w().c,kim:__w().k.kim,sus:__dt99.sus(__w()),gun:g};}"""
with basla('/tmp/dh99',W,H) as T:
    pg,ev=T.pg,T.pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}');T.kur()
    n=[0,0]
    def ol(ad,ok,ek=''):
        n[0]+=1
        if not ok:T.ol(ad,ok,ek)
    H_=ev("()=>Object.keys(__dt99.YER)");i,k=map(int,PAY.split('/'));L=AD or [a for j,a in enumerate(H_) if j%k==i-1]
    ol('her yerin metni, her metnin yeri var',ev("()=>Object.keys(DERT_SOZ).filter(a=>!__dt99.YER[a]).concat(Object.keys(__dt99.YER).filter(a=>!DERT_SOZ[a]||!CITIES[__dt99.YER[a].c]))")==[],'eksik')
    for a in L:
        y=ev("(a)=>{const y=__dt99.YER[a],s=DERT_SOZ[a];return {c:y.c,tur:y.tur,kim:y.kim||'',kisa:!!s.kisa,zn:y.zn||'',hat:s.hat||'',don:s.don||'',tas:y.tas||{},b:s.b.map(x=>({id:x.id,o:x.o}))};}",a);kis=y['kisa'];sayi=[x['id'] for x in y['b'] if x['id'][0].isdigit() and not re.match(r'^8[abc]$',x['id'])];son=['a','b','c'] if kis else ['8a','8b','8c']
        ids=[x['id'] for x in y['b']];ol(a+' bölümleri tam',all(s in ids for s in son) and ids[0]=='1',ids);ol(a+' hatırlatma ve barışma sözü var',y['hat'] and (y['don'] or a=='istanbul'),y)
        for x in y['b']:
            if x['id']==son[2]:ol(a+' küsünce cevap yok',not x['o']);continue
            ol(f"{a}.{x['id']} cevapları",len(x['o'])>=2 and all(len(o)>=3 and o[0] and o[2] and isinstance(o[1],int) for o in x['o']),x['o'])
        bay=[[o[3] if len(o)>3 else None for o in x['o']] for x in y['b'] if x['id'] in sayi]
        ol(a+' iki yol da seçilebiliyor',not kis or (any('a' in f for f in bay) and any('b' in f for f in bay)),bay)
        S=len(sayi)
        YOL=[([0]*S,'iyi',None),([1]*S,'para',None),([2]*S,None,son[2])]
        if kis:
            sb=[(j,f.index('b')) for j,f in enumerate(bay) if 'b' in f][-1];p=[0]*S;p[sb[0]]=sb[1];sa=[(j,f.index('a')) for j,f in enumerate(bay) if 'a' in f][-1];q=[1]*S;q[sa[0]]=sa[1];YOL=[(q,None,'a'),(p,None,'b'),([2]*S,None,'c')]
        for c,sr,bek in YOL:
            T.kur() if False else None
            q=ev(KUR,a);ol(a+' sahibi',q and q[0]==y['c'] and q[1]==y['tur'] and (not y['kim'] or q[3]==y['kim']) and q[4]>=18,(q,y['c'],y['tur']))
            if not q:break
            r=ev(YUR,{'a':a,'c':c,'sr':sr});s=[x[0] for x in r['L']];ol(f'{a} {c} sonuna varır',s and s[-1] in son and (not bek or s[-1]==bek),(s,bek,r['gun']))
            ol(f'{a} {c} metni',all(p and not re.search(r'[{}]|undefined|null|\||^[?!]|  |[A-Za-zçğıöşü]\'[a-zçğıöşü]',p) for x in r['L'] for p in x[1]),[p for x in r['L'] for p in x[1] if not p or re.search(r'[{}]|undefined|null|\||^[?!]|  |\'',p)][:3])
            if s and s[-1] in y['tas']:ol(a+' taşınır',r['c']==y['tas'][s[-1]]['c'],r['c'])
            if s and s[-1]==son[2]:ol(a+' küser',r['sus'] or a=='istanbul')
        # ekran: her bölümün kâğıdı, cevapları
        ev(KUR,a)
        for x in y['b']:
            g=ev("""(o)=>{if(__fl54.acik())__fl54.kapat();const t=__fl54.T(__w().key);t.mkt=[];t.mek=null;S.dt99[o.a].sus=0;__fl54.teslim({key:__w().key,sid:'dert.'+o.a+'.'+o.i,yz:S.gun},'ev');__fl54.kisiAc(__w(),'m');const m=document.querySelector('#fl54 main'),k=m.querySelector('article:last-of-type');return [m.scrollHeight-m.clientHeight,k?Math.round(k.getBoundingClientRect().height):0,m.clientHeight];}""",{'a':a,'i':x['id']})
            ol(f"{a}.{x['id']} kâğıdı sığıyor",g[0]<=8,g)
            if a in AD:pg.wait_for_timeout(200);T.sh(a+'_'+x['id'])
            if x['o']:
                pg.locator('#fl54 [data-f=yazb]').click();s=T.sig('#fl54 footer button');ol(f"{a}.{x['id']} cevapları sığıyor",not s,s)
        ev("__fl54.kapat()");n[1]+=1
        if y['zn'] and a in AD:
            c=ev("(z)=>__zn67.ZN[z].kur().c",y['zn']);ev("([z,c])=>{__zn67.basla(z);S.sehir=c;S.panel='han';S.mod='sehir';}",[y['zn'],c]);ol(a+' sahnesi yerinde',ev("(z)=>__zn67.uygun(z)",y['zn']));ev("(z)=>{__ol161.olayBaslat(__zn67.ZN[z].d.gel.E,false);render()}",y['zn']);pg.wait_for_timeout(2600);T.sh(a+'_sahne');s=T.sig();ol(a+' sahnesi sığıyor',not s,s)
            D=ev("(z)=>{const a=__zn67.ZN[z].d.gel.a;return Object.keys(a).map(k=>[k,(a[k][2]||[]).map?(a[k][2]||[]).map(x=>x[1]):[]]);}",y['zn']);K=[k for k,_ in D];ol(a+' sahnesinin yolları',all(h in K for _,L2 in D for h in L2),D)
            for h in [d for d in K if d!='bas']:
                ev("([z,h])=>{S.zn67={};S.olay161=null;__zn67.basla(z);S.para=5000;const E=__zn67.ZN[z].d.gel.E,x=E.kur();E.sec(h,x);}",[y['zn'],h])
            ev("S.olay161=null;S.panel=null")
    print(f'✓ {n[1]} hikâye, {n[0]} denetim',flush=True)
