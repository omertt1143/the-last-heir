#!/usr/bin/env python3
"""Uzun hikâyelerin (__zn67.ZN) her bölümü ve cevabı İngilizcede çevriliyor mu? Erkek ve kadın oyuncuyla kurar, sözlükten geçirir.
Kullanım: dil_hikaye.py [zincir ...]  (boşsa çevrilmiş sayılanların hepsi: TAMAM). '--hepsi' bütün zincirlerin durumunu sayar. Eksikler /tmp/dil_hikaye.txt"""
import os,sys
os.environ['DIL']='en';sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ortak70 import basla
TAMAM=['hanci','harita','kefil','at','rakip','casus','nefer','anasi','yazma','alacak','reis','reisk','usta','ufortak','ufborc','ufcagri','ufsaray','reisis','reisad','ufreis','sancak','boru','sampiyon','terazi','posta','tuz','kopek','soz81','haritaci','dilsiz','ninni','oteki','miras','davut','hekim72','saatci','izci72','tepe','kuskanat','kopru','salgin','sahte','mezar','sandik','mendil','esirk','vezir','vezirlik']
AL="""(L)=>{const c=[],h={};const Z=__zn67.ZN;['erkek','kadin'].forEach(cins=>{for(const a of (L.length?L:Object.keys(Z))){if(!Z[a]){h[a]='YOK';continue;}for(const d in Z[a].d){const N=Z[a].d[d];
 try{S.cins=cins;S.zn67={};for(const q of Object.keys(Z))if(q!==a&&['hanci','harita','rakip'].includes(q))try{__zn67.basla(q)}catch(e){}
  const z=__zn67.basla(a);z.d=d;z.v.adi=z.v.adi||'Rüzgâr';for(const [k,w] of [['kadin','Ayşe'],['vz','Ali Efendi'],['kd','Venedik'],['fi','500']])z.v[k]=z.v[k]||w;/* oyun bunları hikâye başlarken doldurur */const o=N.E.kur();const T=[o.kim,o.anlat,o.soz,__zn67.V(N.davet||'',z.v)];(o.sec||[]).forEach(s=>T.push(s[0]));
  if(N.oz)N.oz.forEach(x=>T.push(__zn67.V(x,z.v)));const I=__zn67.IPU&&__zn67.IPU[a]&&__zn67.IPU[a][d];if(I)[].concat(I).forEach(x=>typeof x==='string'&&T.push(__zn67.V(x,z.v)));
  for(const x in N.a){const y=N.a[x];T.push(__zn67.V(y[0],z.v),__zn67.V(y[1],z.v));(y[2]||[]).forEach(s=>T.push(__zn67.V(s[0],z.v)));const k=y[3]&&y[3].kavga;if(k&&k.ad)T.push(__zn67.V(k.ad,z.v));}
  T.forEach(t=>{t=String(t||'').trim();if(t&&!/^\\{\\w+\\}$/.test(t)&&!/^(\\p{Lu}\\p{Ll}+[. ]*)+$/u.test(t))c.push([a,d,cins,t,__dil.cevir(t)]);});}catch(e){h[a+'.'+d]=String(e.message).slice(0,80);}}}});return [c,h];}"""
if __name__=='__main__':
    A=[x for x in sys.argv[1:] if not x.startswith('-')];hep='--hepsi' in sys.argv
    with basla('/tmp/dh',414,726) as T:
        T.kur();print('zincirler',T.pg.evaluate('Object.keys(__zn67.ZN)'))
        C,H=T.pg.evaluate(AL,[] if hep else (A or TAMAM));print('kurulamayan',H)
        say={};E=[]
        for a,d,cins,t,e in C:
            s=say.setdefault(a,[0,0]);s[0]+=1
            ad=not any(ch.islower() for ch in t[1:2]) or len(t.split())<3 and t.istitle()
            if e==t and not ad or any(ch in 'ğışĞİŞ' for ch in e) and len(e)>40 and sum(w in e.split() for w in ('bir','ve','bu','sen','o','ne','da','de'))>1:s[1]+=1;E.append(f'{a}.{d} [{cins}] {t}')
        print({k:f'{v[0]-v[1]}/{v[0]}' for k,v in say.items()});E=list(dict.fromkeys(E));open('/tmp/dil_hikaye.txt','w').write('\n'.join(E))
        if not hep:T.ol('hikâyeler çevrildi',not E,E[:5])
        k=[e for *_,t,e in C if '«' in e or ('{' in e or '|' in e) and '{' not in t];T.ol('işaret sızmıyor',not k,k[:3])
