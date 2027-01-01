/* Bir kadının bütün dosyası: node kaynak/sohbet/oku.js konya_s */
const fs=require('fs'),J=__dirname+'/../../js/',oku=f=>fs.readFileSync(J+f,'utf8');global.window=global;
const ESKI={edirne_s:'edirne',nurnberg_s:'nurnberg',istanbul_l:'istanbul'};
for(const a of process.argv.slice(2)){console.log('\n######## '+a+'  HİTAP: '+(/_h$/.test(a)&&a!=='azak_h'||/DERT_SIZ='([^']*)'/.exec(oku('oyun_99_soz_flort.js'))[1].includes(' '+a+' ')?'siz':'sen'));
 console.log((fs.readFileSync(__dirname+'/../kadinlar.md','utf8').split('\n').find(l=>l.startsWith('- '+a+' '))||''));
 const [c,t]=a.split('_');
 if(ESKI[a]){const s=oku('oyun_99_soz_dert.js'),i=s.search(new RegExp('^\\s*'+ESKI[a]+'\\s*:','m')),b=s.slice(i<0?0:i),o=Object.values(ESKI).filter(x=>x!==ESKI[a]).map(x=>b.search(new RegExp('^\\s*'+x+'\\s*:','m'))).filter(x=>x>0);console.log(b.slice(0,Math.min(16000,...o)));}
 else for(const f of fs.readdirSync(J).filter(f=>/soz_dk\d/.test(f)).sort()){let p=0;for(const l of oku(f).split('\n')){if(l[0]==='@'||l[0]==='`')p=l[0]==='@'&&l.slice(1).split('|')[0]===c&&(l.split('|')[1]==='lord'?'l':l.split('|')[1]==='hanim'?'h':'s')===t;if(p)console.log(l);}}
 for(const f of [1,2,3]){let p=0;for(const l of oku('oyun_99_soz_ates'+f+'.js').split('\n')){if(l[0]==='@')p=l.trim()==='@'+a;if(p&&l.trim()!=='`;')console.log('ATEŞ '+l);}}}
