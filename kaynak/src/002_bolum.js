/* =====================================================================
   CROWN OF ASH
   Kurallar: oyuncu kendisi çıkmadıkça yer değişmez; zar yok, sonuç beceriden;
   metinler gerçek durumdan üretilir; fiyatlar arz ve talepten doğar.
   Ölçü: G = vasıfsız işçinin günlük ücreti ≈ 4 akçe (1550'ler).
   ===================================================================== */
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const fmt=n=>Math.round(n).toLocaleString('tr-TR');
/* Türkçe ek: ekle('Bursa','ye') → Bursa'ya, ekle('Halep','de') → Halep'te */
function ekle(w,k){const l=w.toLocaleLowerCase('tr');const sesli='aeıioöuü';let v='a';for(let i=l.length-1;i>=0;i--)if(sesli.includes(l[i])){v=l[i];break;}
 const kalin='aıou'.includes(v),son=l[l.length-1],sert='çfhkpsşt'.includes(son),bv=sesli.includes(son);const de=(sert?'t':'d')+(kalin?'a':'e');
 const d4={a:'ı',ı:'ı',e:'i',i:'i',o:'u',u:'u',ö:'ü',ü:'ü'}[v];const f={yi:(bv?'y':'')+d4,in:(bv?'n':'')+d4+'n',ye:(bv?'y':'')+(kalin?'a':'e'),de,da:de,den:de+'n',deki:de+'ki',dasın:de+(kalin?'sın':'sin')}[k];return w+"'"+f;}
const isaret=n=>(n>0?'+':'−')+fmt(Math.abs(n));
