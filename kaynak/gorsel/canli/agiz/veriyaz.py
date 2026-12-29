"""iz.json + elle.json -> veri dosyalarındaki ağız ölçüsü"""
import json,sys,os
K0='/home/claude/the-last-heir/js/';K1='yeni/';D=json.load(open('dis.json'));E=json.load(open('elle.json')) if os.path.exists('elle.json') else {}
for f,z in(('oyun_99_canli_veri.js','iz.json'),('oyun_99_canli_veri_ev.js','iz_ev.json')):
    if not os.path.exists(z):continue
    s=open(K0+f,encoding='utf-8').read();i=s.index('{"');j=s.rindex('}')+1;V=json.loads(s[i:j]);C=json.load(open(z))
    for k,v in V.items():
        a=v[6];b=a[3];e=E.get(k)
        if e=='eski':continue
        c=C[k];yc,yk,eg=(b+c['yc'],b+c['yk'],c['eg'])
        w0=a[1]
        ds=D.get(k)
        if ds:e=None;yc,yk,eg=b+ds[0],b+ds[1],ds[2];v[8]|=128
        if e:
            if '3' in e:yc,yk,eg=b+e['3'],b+e['2'],e['4']
            a[0]=round(a[0]+e.get('dx',0),1);a[1]=e.get('1',a[1])
        a[1]=min(a[1],64)
        if not ds and not(e and '3' in e):t=a[1]/w0;yk=yc+(yk-yc)*t*t;eg*=t   # aynı eğrinin dar parçası
        a[2],a[3],a[4]=round(yk,1),round(yc,1),round(eg,1)
    open(K1+f,'w',encoding='utf-8').write(s[:i]+json.dumps(V,separators=(',',':'),ensure_ascii=False)+s[j:])
