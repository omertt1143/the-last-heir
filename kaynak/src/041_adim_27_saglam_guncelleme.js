/* ================= ADIM 27: SAĞLAM GÜNCELLEME ================= */
/* ---------- 1. kayıt dışa / içe aktarma, otomatik yedek ---------- */
const YEDEK='tg_yeni_yedek';
function kayitKodu(){return 'TG1:'+btoa(unescape(encodeURIComponent(JSON.stringify(S))));}
function kayitCoz(t){t=(t||'').trim();if(t.startsWith('TG1:'))t=t.slice(4);try{const k=JSON.parse(decodeURIComponent(escape(atob(t))));return k&&k.ekran==='oyun'?k:null;}catch(e){return null;}}
function kayitYukleObj(k){try{localStorage.setItem(KAYIT,JSON.stringify(k));}catch(e){return false;}const y=yukle();if(!y)return false;S=y;S.kisiler=S.kisiler||[];S.cocuklar=S.cocuklar||[];S.tarihDone=S.tarihDone||[];kisilerKur();UI.sekme='harita';$('#ov').hidden=true;kaydet();render();zamanla();toast('Kayıt yüklendi ✓');return true;}
function yedekBilgi(){try{const j=localStorage.getItem(YEDEK);if(!j)return null;const k=JSON.parse(j);return k&&k.ekran==='oyun'?k:null;}catch(e){return null;}}
function kayitPanelHTML(){const y=yedekBilgi();return `<label>Kayıt</label><button class="alt" data-a="kayitDisa">📤 Kaydı dışa aktar (kod)</button><button class="alt" data-a="kayitIce">📥 Kayıt kodu yükle</button>${y?`<button class="alt" data-a="yedekYukle">♻ Otomatik yedeğe dön (${y.gun}. gün, ${esc(y.ad||'')})</button>`:''}<p class="note">Oyun her 10 günde bir kendiliğinden yedek alır. Kodu bir yere kopyalarsan başka cihazda da devam edersin.</p>`;}

/* ---------- 2. harita: kara/deniz denetimi, önbellek, deniz yolculuğu ---------- */
function icinde(p,lo,la){let b=p._bb;if(!b){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let i=0;i<p.length;i++){const q=p[i];if(q[0]<x0)x0=q[0];if(q[0]>x1)x1=q[0];if(q[1]<y0)y0=q[1];if(q[1]>y1)y1=q[1];}b=[x0,x1,y0,y1];try{Object.defineProperty(p,'_bb',{value:b,enumerable:false});}catch(e){}}
 if(lo<b[0]||lo>b[1]||la<b[2]||la>b[3])return false;/* 161: sınır kutusu ön denetimi (aynı sonuç, çok daha hızlı) */
 let ic=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const pi=p[i],pj=p[j],xi=pi[0],yi=pi[1],xj=pj[0],yj=pj[1];if((yi>la)!==(yj>la)&&lo<(xj-xi)*(la-yi)/(yj-yi)+xi)ic=!ic;}return ic;}
function denizdeLL(lo,la){if(DUNYA_ADA.some(p=>icinde(p,lo,la)))return false;return DUNYA_DENIZ.some(d=>icinde(d.pts,lo,la))||DUNYA_GOL.some(p=>icinde(p,lo,la));}
function XY2LL(x,y){return [(x-4)/5.8+2,HARITA_Y-(y-1)/5.8];}
function denizde(x,y){const [lo,la]=XY2LL(x,y);return denizdeLL(lo,la);}
function koyXY(k,i){const c=CITIES[k],h=hsh('koy'+k),r0=3.6+CITY_EK[k].b*0.9;
 for(let j=0;j<40;j++){const a=((h>>>(i*5))%360)/57.3+i*2.1+j*0.55*(j%2?1:-1),d=Math.max(1.3,r0+2+((h>>>(i*3))%3)-j*0.22);const x=clamp(c.x+Math.cos(a)*d,5,315),y=clamp(c.y+Math.sin(a)*d*0.8,22,186);if(!denizde(x,y))return {x,y};}
 return {x:c.x+(i-1)*3,y:c.y+4};}
Object.values(YER).forEach(Y=>{if(Y.tur==='koy'||!denizde(Y.x,Y.y))return;const c=CITIES[Y.c],h=hsh(Y.id);for(let j=0;j<24;j++){const a=(h%360)/57.3+j*0.5,d=4+(j%4)*1.5,x=clamp(c.x+Math.cos(a)*d,6,314),y=clamp(c.y+Math.sin(a)*d*0.8,22,184);if(!denizde(x,y)){Y.x=x;Y.y=y;break;}}});