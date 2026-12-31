/* Dertsiz mektupları hikâyelerin arasına koyar (varsa yenisiyle değiştirir): node kaynak/sohbet/araya.js
   kaynak: kaynak/sohbet/mektup/<ad>.txt  ·  ilk satır "sonra 2" = #2 bölümünden sonra girer, bölüm adı #ya olur */
const fs=require('fs'),J=__dirname+'/../../js/',D=__dirname+'/mektup/';let n=0;
const dosya=fs.readdirSync(J).filter(f=>/soz_dk\d/.test(f)).map(f=>[J+f,fs.readFileSync(J+f,'utf8').split('\n')]);
for(const f of fs.readdirSync(D)){const a=f.slice(0,-4),[c,t]=a.split('_'),R=fs.readFileSync(D+f,'utf8').split('\n').map(x=>x.trim()).filter(Boolean),son=R[0].split(' ')[1];let ok=0;
 for(const [,L] of dosya){const i=L.findIndex(l=>l[0]==='@'&&l.slice(1).split('|')[0]===c&&(l.split('|')[1]==='lord'?'l':l.split('|')[1]==='hanim'?'h':'s')===t);if(i<0)continue;let j=i+1;while(j<L.length&&L[j][0]!=='@'&&L[j][0]!=='`')j++;
  const y=L.slice(i,j).findIndex(l=>/^#ya( |$)/.test(l));if(y>=0){let q=i+y+1;while(q<j&&(L[q][0]==='>'||L[q][0]==='-'))q++;L.splice(i+y,q-i-y);j-=q-i-y;}
  let k=i+1;while(k<j&&!(L[k][0]==='#'&&L[k].slice(1).split(/\s/)[0]===son))k++;if(k>=j||/ son( |$)/.test(L[k])){console.error('✗ '+a+': #'+son+' yok ya da son mektup');ok=3;break;}
  k++;while(k<j&&(L[k][0]==='>'||L[k][0]==='-'))k++;L.splice(k,0,'#ya',...R.slice(1).map(x=>x.replace(/\s*\|\s*/g,'|')));ok=1;n++;break;}
 if(!ok)console.error('✗ '+a+' hikâyesi bulunamadı');}
dosya.forEach(([p,L])=>fs.writeFileSync(p,L.join('\n')));console.log('konan mektup',n);
