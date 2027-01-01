/* metin/*.txt → js/oyun_99_soz_oz1…6.js (OZ_KISA). Önce araya.js'yi, sonra bunu, en son yayin.py'yi çalıştır. */
const fs=require('fs'),D=__dirname+'/metin/',N=6,L=fs.readdirSync(D).filter(f=>/\.txt$/.test(f)).sort(),B=Math.ceil(L.length/N);
for(let i=0;i<N;i++){const s=L.slice(i*B,i*B+B).map(f=>'@'+f.slice(0,-4)+'\n'+fs.readFileSync(D+f,'utf8').split('\n').map(x=>x.trim()).filter(Boolean).join('\n')).join('\n\n');
 if(/[`\\]|\$\{/.test(s))throw Error('kaçış gerekir');fs.writeFileSync(__dirname+'/../../js/oyun_99_soz_oz'+(i+1)+'.js','/* kadına özel sohbetler; ELLE DEĞİŞTİRME: kaynak/sohbet/metin → node kaynak/sohbet/uret.js */\nwindow.OZ_KISA=(window.OZ_KISA||\'\')+`\n'+s+'\n`;\n');}
console.log(L.length+' kadın');
