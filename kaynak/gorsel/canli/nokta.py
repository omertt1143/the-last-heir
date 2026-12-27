# figürü olup yüz noktası çıkarılmamış kişiler
import re,os
s=open('kafa1.py').read();s=s.replace("HEP=sorted(set(sum(K.values(),[])))","HEP=sorted(x[:-5] for x in os.listdir('/tmp/yeni/www/por/boy'))").replace("json.dump(K,open('kisiler.json','w'));","")
s=s.replace("8164","8166").replace("K['yasli']=[x for x in ek if x in P];","K['yasli']=[x for x in ek if x in P];")
s=s.replace("open('kf/merk.json','w')","open('cp/merk.json','w')").replace("open('kf/nok.json','w')","open('cp/nok.json','w')");exec(compile(s,'k','exec'))
