"""docs/por/boy içindeki figürleri js/oyun_99_boydan.js listesine yazar, www kopyasını tamamlar, yapılmayanları YAPILMAYANLAR.txt'ye döker."""
import re,pathlib,shutil
K=pathlib.Path(__file__).resolve().parents[3];B=K/'docs/por/boy';W=K/'www/por/boy';W.mkdir(parents=True,exist_ok=True)
ad=sorted(f.stem for f in B.glob('*.webp') if f.stem!='derin' and not re.search(r'_ev\d$',f.stem))   # derin.webp canlı portrenin derinlik karesidir
for f in B.glob('*.webp'):shutil.copy2(f,W/f.name)
p=K/'js/oyun_99_boydan.js';s=p.read_text(encoding='utf-8');p.write_text(re.sub(r"var V=\{\};'[^']*'","var V={};'"+' '.join(ad)+"'",s,count=1),encoding='utf-8')
es=re.compile(r'^(osm|saf|kir|mos|leh|alm|fra|ita|ven)_|^oyuncu_');yok=sorted(f.stem for f in (K/'docs/por').glob('*.jpg') if f.stem not in ad and not es.match(f.stem))
ne=[k for k in yok if re.match(r'z_(e_|at$|kopek|mektup|tas$)',k)];be=[k for k in yok if k.startswith('bebek_')];ki=[k for k in yok if k not in ne+be]
(pathlib.Path(__file__).parent/'YAPILMAYANLAR.txt').write_text(f'YAPILAN: {len(ad)}\n\nYAPILMAYAN KİŞİLER ({len(ki)}):\n'+'\n'.join(ki)+f'\n\nBEBEKLER ({len(be)}):\n'+'\n'.join(be)+f'\n\nEŞYA VE HAYVAN, figür gerekmez ({len(ne)}):\n'+'\n'.join(ne)+'\n',encoding='utf-8')
print(len(ad),'yapıldı',len(ki),'kişi',len(be),'bebek',len(ne),'eşya kaldı')
