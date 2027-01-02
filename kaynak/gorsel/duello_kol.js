/* Oyuncunun düelloda görünen kolları, elleri ve kılıcı: Yeniçeri paketinden (tam.bin) yalnız onları ayırır → k/ben.bin. tam değişince: node kaynak/gorsel/duello_kol.js, sonra yayin.py */
const fs=require('fs'),cp=require('child_process'),PY=__dirname+'/duello_paket.py',PAKET={};cp.execFileSync('python3',[PY,'--ac','tam']);eval(fs.readFileSync('/tmp/duello_k/tam.js','utf8'));const P=PAKET.tam,o={...P,parca:{}};delete o.etek;
for(const k in P.parca)if(/^(kolluk|kayis|iclik)|^(elR_kav|elL_kav|kilic)$/.test(k))o.parca[k]=P.parca[k];
fs.writeFileSync('/tmp/duello_k/ben.js','PAKET.ben='+JSON.stringify(o)+';\n');console.log(cp.execFileSync('python3',[PY,'/tmp/duello_k/ben.js'],{encoding:'utf8'}));
