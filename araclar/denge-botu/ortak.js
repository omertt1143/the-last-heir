/* Ortak yardımcılar: yeni oyun kurma, gün geçirme, servet ölçümü */
'use strict';
const O=require('./ortam.js');
function yeniOyun(tohum,o={}){O.yukle(tohum);const t=d=>O.tikla(d);
 t({a:'yeni'});O.oy('S').ad='Bot'+tohum;t({a:'civ',i:String(o.civ||0)});t({a:'dogum',k:o.dogum||'bursa'});t({a:'kimlikIleri'});
 const sec=o.secim||[0,0,0];for(let i=0;i<3;i++)t({a:'secim',i:String(sec[i]||0)});t({a:'yer',y:o.yer||'han'});t({a:'basla'});
 const S=O.oy('S');if(!S||S.ekran!=='oyun')throw new Error('oyun başlamadı');
 /* öğretici: gerçek oyuncu öğreticiyi bir kez bitirir; ölçümlerde kolaylaştırmasın diye kapat */
 if(o.ogreticiKapat!==false){try{O.oy('typeof ogrBitir==="function"&&ogrBitir()');}catch(e){}try{S.ogr=null;S.ogretici=null;S.og240=null;}catch(e){}}
 defterKur();return S;}
function gunGec(n){defterKur();const S=O.oy('S');for(let i=0;i<n&&!S.olum;i++){try{O.oy('gunIsle()');}catch(e){O.HATA['gunIsle → '+String(e.message).slice(0,80)]=(O.HATA['gunIsle → '+String(e.message).slice(0,80)]||0)+1;}
  /* gün içinde açılan sahneleri kapat: ölçüm botu kararsız kalmasın (savaş/düello açılırsa ayrı sayılır) */
  modalKapat();}}
const MODAL_KEYS=['konusma','sohbet','hikayeKart','enc','mola','yerOlay','dugun','tanis','hanciKonus','ruya','parsomen','esirSecim','mg112','oyun112'];
const SAY={};
/* Para defteri: S.para her değiştiğinde değişikliği yapan oyun işlevine yazar (yığın izinin ilk oyun_ satırı). DEFTER=1 ile açılır. */
const DEFTER={};let _dS=null;
function kaynak(){const L=String(new Error().stack).split('\n');const r=[];for(const l of L){const m=/at (?:([\w$.<>\[\] ]+) )?\(?[^()\s]*?(oyun_[\w]+\.js):(\d+)/.exec(l);if(m){r.push(m[2].replace('.js','')+':'+(m[1]||'anon').replace(/^Object\./,'')+':'+m[3]);if(r.length>=40)break;}}if(process.env.DEFTERHAM)return String(new Error().stack).split('\n').slice(3,14).map(x=>x.trim().slice(3,70)).join(' < ');if(process.env.DEFTERATLA){const re=new RegExp(process.env.DEFTERATLA);let i=-1;r.forEach((x,j)=>{if(re.test(x))i=j;});return r.slice(i+1,i+1+(+process.env.DEFTERDERIN||1)).join(' < ')||r[0]||'?';}return r[0]||'?';}
function defterKur(){const S=O.oy('S');if(!process.env.DEFTER||!S||S===_dS)return;_dS=S;const F=process.env.DEFTERALAN||'para';let v=S[F];
 Object.defineProperty(S,F,{get(){return v;},set(n){n=+n;const d=n-v;if(d&&isFinite(d)){const k=kaynak();const e=DEFTER[k]=DEFTER[k]||[0,0];if(d>0)e[0]+=d;else e[1]+=d;}v=n;},enumerable:true,configurable:true});}
function defterOzet(n){return Object.entries(DEFTER).map(([k,[a,b]])=>[k,Math.round(a),Math.round(b)]).sort((x,y)=>(Math.abs(y[1])+Math.abs(y[2]))-(Math.abs(x[1])+Math.abs(x[2]))).slice(0,n||40);}
function modalKapat(){const S=O.oy('S');for(const k of MODAL_KEYS)if(S[k]){SAY[k]=(SAY[k]||0)+1;S[k]=null;}
 if(S.duello){SAY.duello=(SAY.duello||0)+1;try{O.oy('duelloKapat()');}catch(e){S.duello=null;}}
 if(S.savas){SAY.savas=(SAY.savas||0)+1;S.savas=null;}
 if(S.aw&&S.aw.tip){SAY.aw=(SAY.aw||0)+1;S.aw=null;}}
function servet(){try{return Math.round(O.oy('typeof servet==="function"?servet():S.para'));}catch(e){return Math.round(O.oy('S').para);}}
module.exports={O,yeniOyun,gunGec,modalKapat,servet,SAY,DEFTER,defterKur,defterOzet};
