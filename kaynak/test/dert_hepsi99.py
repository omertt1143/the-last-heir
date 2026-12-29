#!/usr/bin/env python3
"""Bütün mektup hikâyelerini (DERT_SOZ + DERT_KISA) motorun kendi yoluyla yürütür: sahibi doğru mu, her sonuna varılıyor mu, metinde boşluk ya da eksik yer var mı, kâğıt ve cevaplar ekrana sığıyor mu.
Kullanım: dert_hepsi99.py [kaçta-kaç, ör. 1/4] [ad ad …] [en boy]. Resimler /tmp/dh99"""
import sys,os,re,json,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
A=sys.argv[1:];PAY=next((a for a in A if re.match(r'^\d+/\d+$',a)),'1/1');NUM=[int(a) for a in A if a.isdigit()];AD=[a for a in A if re.match(r'^[a-z_]+$',a)];W,H=NUM[:2] if len(NUM)>1 else (414,726)
KUR="""(a)=>{if(__fl54.acik())__fl54.kapat();const y=__dt99.YER[a],uz=y.c==='ankara'?'bursa':'ankara';S.cins='erkek';S.kisiler=[];S.yz54=null;S.ak99=null;S.ht78=null;S.dt99=null;S.zn67={};S.ask9=null;S.es=null;kisilerKur();Object.assign(S,{sehir:uz,mod:'sehir',panel:null,aktif:null,para:5000,ev2:{c:uz,sv:0,oda:4,kira:true,gecik:0}});
 if(y.tur==='hanim'){S.sl79=null;let k=null;try{k=__sl79.tanis(y.c,30);}catch(e){}if(!k){/* şu an hanımı olmayan şehir: lord değişince açılır */k=__as9.A9().sv['l:'+y.c]={key:'l:'+y.c,id:'as99',ad:'Gülnuş',c:y.c,tur:'lord',kim:'bey hanımı',yas:+y.yas||30,kul:'osm',gonul:30,risk:0,tanis:true,son:-99,mek:0,buluste:0};}S.dt99={};S.dt99[a]={key:'sv:l:'+y.c,b:{}};window.__w=()=>__fl54.kim('sv:l:'+y.c);return [k.c,'hanim','',k.kim,k.yas,k.ad];}const d=S.dt99&&S.dt99[a];if(!d)return null;S.kisiler.forEach(k=>{k.tanis=false;});const k=S.kisiler.find(x=>x.id===d.id);k.tanis=true;k.gonul=30;k.konus=2;window.__w=()=>__fl54.kim('k:'+d.id);return [k.sehir,k.tur,k.yer,k.kim,k.yas,k.ad];}"""
YUR="""(o)=>{const F=__fl54,Y=__dt99.YER[o.a],t=()=>F.T(__w().key),L=[],son=i=>{const x=DERT_SOZ[o.a].b.find(x=>x.id===i);return x.son||/^8/.test(i);};let g=0,h=o.t*7919+3;const zar=n=>{h=(h*1103515245+12345)%2147483648;return Math.floor(h/65536)%n;};
 while(g++<900){S.gun++;F.gun();const z=Y.zn&&S.zn67[Y.zn];if(z&&z.d!=='son'&&o.sr&&S.gun-z.g>8){z.v.r=o.sr;z.d='son';}const q=S.yz54.kuy.find(q=>S.gun>=q.g);if(!q)continue;F.teslim(q,'ev');const m=t().mkt.slice(-1)[0],mk=t().mek,s=q.sid||'';
  if(!/^dert/.test(s)){if(mk)t().mek=null;continue;}
  const i=s.split('.')[2];let tas=0;if(o.olc){F.kisiAc(__w(),'m');const e=document.querySelector('#fl54 main');const olc=()=>e.scrollHeight-e.clientHeight;tas=olc();const cv=e.querySelector('.cv');if(cv){cv.__cevir();tas=Math.max(tas,olc());}F.kapat();}L.push([i,m.p,tas]);if(son(i)){if(mk)F.mekCevap(__w(),F.mekSec(mk)[0]);break;}if(!mk)continue;
  const O=F.mekSec(mk),b=o.c==null?zar(O.length):Math.min(o.c,O.length-1);F.mekCevap(__w(),O[b]);}
 return {L,g:__w().k.gonul,c:__w().c,kim:__w().k.kim,sus:__dt99.sus(__w()),gun:g};}"""
with basla('/tmp/dh99',W,H) as T:
    pg,ev=T.pg,T.pg.evaluate;pg.add_style_tag(content='#sr210,#bl208,#hd96,#al99{display:none!important}');T.kur()
    n=[0,0]
    def ol(ad,ok,ek=''):
        n[0]+=1
        if not ok:T.ol(ad,ok,ek)
    H_=ev("()=>Object.keys(__dt99.YER)");i,k=map(int,PAY.split('/'));L=AD or [a for j,a in enumerate(H_) if j%k==i-1]
    ol('her yerin metni, her metnin yeri var',ev("()=>Object.keys(DERT_SOZ).filter(a=>!__dt99.YER[a]).concat(Object.keys(__dt99.YER).filter(a=>!DERT_SOZ[a]||!CITIES[__dt99.YER[a].c]))")==[],'eksik')
    for a in L:
        y=ev("(a)=>{const y=__dt99.YER[a],s=DERT_SOZ[a];return {c:y.c,tur:y.tur,kim:y.kim||'',akis:!!s.akis,zn:y.zn||'',hat:s.hat||'',don:s.don||'',tas:y.tas||{},yuz:Object.keys(s.yuz||{}),b:s.b.map(x=>({id:x.id,o:x.o,son:!!x.son||/^8/.test(x.id)}))};}",a)
        ids=[x['id'] for x in y['b']];son=[x['id'] for x in y['b'] if x['son']];ol(a+' sonu var, adlar tek',son and len(set(ids))==len(ids) and not ids[0] in son,ids);ol(a+' hatırlatma sözü var',bool(y['hat']),y['hat'])
        ol(a+' yüz ve taşınma bölümleri var',not y['akis'] or all(k in ids for k in y['yuz']+list(y['tas'])),(y['yuz'],y['tas']));ol(a+' taşındığı yer haritada',all(ev("(c)=>!!CITIES[c]",t['c']) for t in y['tas'].values()),y['tas'])
        for x in y['b']:
            ol(f"{a}.{x['id']} cevapları",not x['o'] or (len(x['o'])>=2 and all(len(o)>=3 and o[0] and o[2] and isinstance(o[1],int) and -6<=o[1]<=7 for o in x['o'])),x['o'])
            ol(f"{a}.{x['id']} cevap uzunluğu",all(len(o[0])<=66 for o in x['o']),[o[0] for o in x['o'] if len(o[0])>66])
        # her cevap en az bir kez seçilsin, her sona varılsın: düz yollar + rastgele yollar
        ol(a+' sahibi',(q:=ev(KUR,a)) and q[0]==y['c'] and q[1]==y['tur'] and (not y['kim'] or q[3]==y['kim']) and q[4]>=18,q)
        if not q:continue
        R=['iyi','para','korku','gec',None]
        if y['zn']:R=ev("(z)=>{const a=__zn67.ZN[z].d.gel.a,r=[];Object.keys(a).forEach(k=>{const e=a[k][3];if(e&&e.is){const v={};e.is(v);r.push(v.r);}});return r;}",y['zn'])+[None]
        var=set();gor=set();T0=time.time()
        for t in range(40):
            if t>11 and var>=set(son):break
            if time.time()-T0>14:break
            c=t%4 if t<4 else None;ev(KUR,a);r=ev(YUR,{'a':a,'c':c,'t':t,'sr':R[t%len(R)],'olc':1});ol(f'{a} yol {t} kâğıtları sığıyor',all(x[2]<=8 for x in r['L']),[(x[0],x[2]) for x in r['L'] if x[2]>8]);s=[x[0] for x in r['L']];gor|=set(s)
            ol(f'{a} yol {t} sonuna varır',s and s[-1] in son,(s,r['gun']))
            ol(f'{a} yol {t} metni',all(p and not re.search(r"[{}]|undefined|null|NaN|\||^[?!>]|  |[A-Za-zçğıöşü]'[a-zçğıöşü]",p) for x in r['L'] for p in x[1]),[p for x in r['L'] for p in x[1] if not p or re.search(r"[{}]|undefined|null|NaN|\||^[?!>]|  |'",p)][:3])
            ol(f'{a} yol {t} boş kâğıt yok',all(len(' '.join(x[1]))>60 for x in r['L']),[x for x in r['L'] if len(' '.join(x[1]))<=60])
            if s:
                var.add(s[-1])
                if s[-1] in y['tas']:ol(a+' taşınır',r['c']==y['tas'][s[-1]]['c'],r['c'])
        ol(a+' bütün sonlara varılıyor',var>=set(son),(sorted(var),son));ol(a+' bütün bölümler görülebiliyor',gor>=set(ids),sorted(set(ids)-gor))
        # ekran: her bölümün kâğıdı (uzun bir karşılıkla birlikte), cevapları
        ev(KUR,a);TP=max([o[2] for x in y['b'] for o in x['o']],key=len)
        for x in y['b']:
            g=ev("""(o)=>{if(__fl54.acik())__fl54.kapat();const t=__fl54.T(__w().key);t.mkt=[];t.mek=null;S.dt99[o.a].sus=0;S.para=5000;__fl54.teslim(Object.assign({key:__w().key,sid:'dert.'+o.a+'.'+o.i,yz:S.gun},o.t?{tepki:o.t}:{}),'ev');__fl54.kisiAc(__w(),'m');const m=document.querySelector('#fl54 main'),k=m.querySelector('article:last-of-type');let ta=m.scrollHeight-m.clientHeight;const cv=m.querySelector('.cv');if(cv){cv.__cevir();ta=Math.max(ta,m.scrollHeight-m.clientHeight);cv.__cevir();}return [ta,k?Math.round(k.getBoundingClientRect().height):0,m.clientHeight];}""",{'a':a,'i':x['id'],'t':TP if y['akis'] and x['id']!=ids[0] else ''})
            ol(f"{a}.{x['id']} kâğıdı sığıyor",g[0]<=8,g)
            if a in AD:
                pg.wait_for_timeout(200);T.sh(a+'_'+x['id'])
                if pg.locator('#fl54 .cv').count():pg.locator('#fl54 .cv').click();T.sh(a+'_'+x['id']+'_arka')
            if x['o']:
                pg.locator('#fl54 [data-f=yazb]').click();s=T.sig('#fl54 footer button');ol(f"{a}.{x['id']} cevapları sığıyor",not s,s)
        ev("__fl54.kapat()");n[1]+=1
        if y['zn'] and a in AD:
            c=ev("(z)=>__zn67.ZN[z].kur().c",y['zn']);ev("([z,c])=>{__zn67.basla(z);S.sehir=c;S.panel='han';S.mod='sehir';}",[y['zn'],c]);ol(a+' sahnesi yerinde',ev("(z)=>__zn67.uygun(z)",y['zn']));ev("(z)=>{__ol161.olayBaslat(__zn67.ZN[z].d.gel.E,false);render()}",y['zn']);pg.wait_for_timeout(2600);T.sh(a+'_sahne');s=T.sig();ol(a+' sahnesi sığıyor',not s,s)
            D=ev("(z)=>{const a=__zn67.ZN[z].d.gel.a;return Object.keys(a).map(k=>[k,(a[k][2]||[]).map?(a[k][2]||[]).map(x=>x[1]):[]]);}",y['zn']);K=[k for k,_ in D];ol(a+' sahnesinin yolları',all(h in K for _,L2 in D for h in L2),D)
            for h in [d for d in K if d!='bas']:ev("([z,h])=>{S.zn67={};S.olay161=null;__zn67.basla(z);S.para=5000;const E=__zn67.ZN[z].d.gel.E,x=E.kur();E.sec(h,x);}",[y['zn'],h])
            ev("S.olay161=null;S.panel=null")
    print(f'✓ {n[1]} hikâye, {n[0]} denetim',flush=True)
