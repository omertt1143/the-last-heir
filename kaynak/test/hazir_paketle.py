#!/usr/bin/env python3
"""sim196 kayıtlarını tek dosyada toplar: app/../kart dışında kayit/hazir.bin (gzip JSON) + src/197 içine liste bilgisi."""
import json,glob,gzip,os,re
D='/tmp/sim196';OUT='/home/claude/kayit';os.makedirs(OUT,exist_ok=True)
AD={'osm':['Mehmed','Ahmed','Murad'],'saf':['Abbas','Tahmasp','Ismail'],'mos':['Ivan','Dmitri','Fyodor'],'mem':['Kayıtbay','Tumanbay','Barsbay'],'ven':['Marco','Andrea','Lorenzo'],'ita':['Lorenzo','Cosimo','Giulio'],
    'fra':['Louis','Henri','François'],'alm':['Friedrich','Karl','Heinrich'],'leh':['Jan','Stanisław','Zygmunt'],'tatar':['Devlet','Mengli','Gazi'],'kir':['Devlet','Mengli','Gazi'],'arap':['Halid','Yusuf','Ömer']}
KK={'kadin':['Ayşe','Hürrem','Mihrimah']}
CITY={}
html=open('/home/claude/tg.html').read()
for m in re.finditer(r'(\w+):\{ad:"([^"]+)",lon:',html):CITY.setdefault(m.group(1),m.group(2))
veri={};meta={}
for f in sorted(glob.glob(D+'/*_*.json')):
    b=os.path.basename(f)[:-5];ark,y=b.rsplit('_',1)
    if y=='son':y='100'
    try:s=json.load(open(f))
    except Exception:continue
    if s.get('ekran')!='oyun':continue
    civ=(s.get('civ') or {}).get('k','osm') if isinstance(s.get('civ'),dict) else 'osm'
    if re.match(r'^(F\d+|Evlatlık\d*)$',str(s.get('ad',''))):
        L=AD.get(civ,AD['osm']);h=sum(map(ord,ark));s['ad']=L[(h+(1 if str(s.get('ad','')).startswith('Evlat') else 0))%3]
    for k in ['aktif','enc','savas','duello','kusatma','sohbet','yerOlay','mola','konusma','hikayeKart','olay161','dugun','ikna','incele','hanciKonus']:
        if s.get(k):s[k]=None
    s['tanit']={};s['_hazir']=ark+'_'+y
    yas=None
    try:yas=int(s.get('yasBaz',15)+(s['gun']-s.get('yasGun',0))/365)
    except Exception:pass
    veri[ark+'_'+y]=s
    meta[ark+'_'+y]={'yil':int(y),'ad':s['ad'],'yas':yas,'sehir':s.get('sehir'),'para':f"{int(s.get('para',0)):,}".replace(',','.'),'itibar':int(s.get('itibar',0)),
        'mulk':len(s.get('mulk') or {}),'es':bool(s.get('es')),'cocuk':len(s.get('cocuklar') or []),'nesil':s.get('nesil',1)}
ham=json.dumps(veri,ensure_ascii=False,separators=(',',':')).encode()
import base64
gz=gzip.compress(ham,9)
open(OUT+'/hazir.txt','w').write(base64.b64encode(gz).decode())
if os.path.exists(OUT+'/hazir.bin'):os.remove(OUT+'/hazir.bin')
p='/home/claude/src/197_hazir_kayit.js';src=open(p).read()
src=re.sub(r'/\*META\*/.*?/\*META\*/','/*META*/'+json.dumps(meta,ensure_ascii=False,separators=(',',':'))+'/*META*/',src,flags=re.S)
open(p,'w').write(src)
print(len(veri),'kayıt · ham',len(ham)//1024,'KB · sıkışık',os.path.getsize(OUT+'/hazir.txt')//1024,'KB')

