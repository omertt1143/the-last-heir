import json,re,glob
p='/home/claude/the-last-heir/js/oyun_33_yuz.js';s=open(p,encoding='utf-8').read()
i=s.index('/*HARITA*/')+10;j=s.index('/*SON*/');M=json.loads(s[i:j]);EL={}
for f in sorted(glob.glob('/tmp/up/M_?.json')):a,b=json.load(open(f));M.update(a);EL.update(b)
s=s[:i]+json.dumps(M,separators=(',',':'))+s[j:]
t='const ELY='+json.dumps(EL,separators=(',',':'))+'; /* boydan giysiler: sol kol ağzının ortası (eksene göre) ve alt kenarı */'
s=re.sub(r'const ELY=.*',lambda m:t,s) if 'const ELY=' in s else s.replace("const ORTU=",t+"\nconst ORTU=",1)
open(p,'w',encoding='utf-8').write(s)
