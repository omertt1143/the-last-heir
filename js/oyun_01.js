
/* Türkçe ek (isme göre ünlü uyumu): ekTR('Murad','in') → Murad'ın, ekTR('Venedik','de') → Venedik'te. Yerel 'ekle' adlarıyla çakışmasın diye ayrı ad. */
window.ekTR=function(w,k){w=String(w==null?'':w);if(!w)return w;const l=w.toLocaleLowerCase('tr').replace(/[àáâã]/g,'a').replace(/[èéêëä]/g,'e').replace(/[ìíîï]/g,'i').replace(/[òóôõ]/g,'o').replace(/[ùúû]/g,'u');const sesli='aeıioöuü';let v='a';for(let i=l.length-1;i>=0;i--)if(sesli.includes(l[i])){v=l[i];break;}const kalin='aıou'.includes(v),son=l[l.length-1],sert='çfhkpsşt'.includes(son),bv=sesli.includes(son);const de=(sert?'t':'d')+(kalin?'a':'e');const d4={a:'ı',ı:'ı',e:'i',i:'i',o:'u',u:'u',ö:'ü',ü:'ü'}[v];const f={yi:(bv?'y':'')+d4,in:(bv?'n':'')+d4+'n',ye:(bv?'y':'')+(kalin?'a':'e'),de,den:de+'n'}[k];return f?w+"'"+f:w;};

/* KODLA ÜRETİLEN SESLER KAPALI: yalnız dokunma sesleri (tık/tok) osilatör/gürültü üretebilir */
try{window.__tikCal=0;const C=window.AudioContext||window.webkitAudioContext;if(C&&C.prototype){const nul=()=>{const f=function(){};const p=new Proxy(f,{get:(t,k)=>k==='then'?undefined:(k in t?t[k]:p),set:(t,k,v)=>{t[k]=v;return true},apply:()=>p});return p;};
['createOscillator','createBufferSource','createConstantSource'].forEach(n=>{const o=C.prototype[n];if(!o)return;C.prototype[n]=function(){return window.__tikCal?o.apply(this,arguments):nul();};});}}catch(e){}

/* DÜZELTME 1: halkGonulEkle hiç tanımlı değildi; halk gönlü (S.halkSev, 0-100) çarşı/dilekçe/ifşa/yağma olaylarında değişmiyordu */
window.halkGonulEkle=function(c,n){try{if(typeof S==='undefined'||!S)return;n=+n||0;const v=(S.halkSev==null?50:S.halkSev)+n;S.halkSev=Math.max(0,Math.min(100,v));}catch(e){}};

