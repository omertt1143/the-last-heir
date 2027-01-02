/* Oyuncunun düelloda görünen kolları, elleri ve kılıcı: tam.js (Yeniçeri) paketinden yalnız onları ayırır → k/ben.js. tam.js değişince: node kaynak/gorsel/duello_kol.js, sonra yayin.py */
const fs=require('fs'),PAKET={};eval(fs.readFileSync(__dirname+'/../../docs/duello3b/k/tam.js','utf8'));const P=PAKET.tam,o={...P,parca:{}};delete o.etek;
for(const k in P.parca)if(/^(kolluk|kayis|iclik)|^(elR_kav|elL_kav|kilic)$/.test(k))o.parca[k]=P.parca[k];
const s='/* oyuncunun kolları (kaynak/gorsel/duello_kol.js üretir) */\nPAKET.ben='+JSON.stringify(o)+';\n';for(const d of['docs','www'])fs.writeFileSync(__dirname+`/../../${d}/duello3b/k/ben.js`,s);console.log('ben.js',s.length);
