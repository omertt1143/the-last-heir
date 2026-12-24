/* OKÇULUK: karakterin yayı ve okları (window.__ok62).
   Savaş (oyun_44), kuşatma (oyun_45) ve savunma (oyun_48/50) aynı yayı kullanır: sahnede biri nişanla biri kendiliğinden atılır.
   Yaylar gerçek silahtır (S.donanim.sirt yuvası, kalite q, okçuluk becerisi). Oklar S.oklar. Pazarda "Yay, ok" düğmesinden alınır.
   men: menzil (savaş birimi) · has: hasar · dol: dolum sn. Dengeyi YAY tablosundan değiştir. */
(function(){
'use strict';
if(typeof window==='undefined'||window.__ok62||typeof SILAHLAR==='undefined')return;
var YAY={
 kisayay:{ad:'Kısa yay',men:300,has:46,dol:1.5,f:140,not:'Hızlı atar, yakından vurur',kul:null,b:1,sil:{girdi:{kereste:2,boynuz:1},zor:60,gun:3,b:60,s:[0,60,0,85,60]}},
 yay:{men:390,has:60,dol:1.8,f:480,not:'At üstünde en rahatı',kul:['osm','kir','saf','mos','leh'],b:1},
 uzunyay:{ad:'Uzun yay',men:440,has:72,dol:2.4,f:560,not:'Uzağa atar, germesi zor',kul:['fra','alm','ita','ven','leh'],b:1,sil:{girdi:{kereste:4,deri:1},zor:180,gun:5,b:170,s:[0,88,0,45,100]}},
 arbalet:{ad:'Kundaklı yay',men:480,has:135,dol:4.4,f:950,not:'Yavaş dolar, sert vurur',kul:['ven','ita','alm','fra','leh','osm'],b:2,kundak:1},
 agirarbalet:{ad:'Çelik kundaklı yay',men:560,has:215,dol:6.4,f:2200,not:'En uzağı ve en serti',kul:['ven','ita','alm','fra','osm'],b:3,kundak:1,sil:{girdi:{kereste:3,celik:2,boynuz:1},zor:320,gun:7,b:520,s:[0,100,0,18,100]}}};
var SIRA=['kisayay','yay','uzunyay','arbalet','agirarbalet'],EN_OK=200;
function kaydol(){for(var t in YAY){var Y=YAY[t];if(Y.sil&&!SILAHLAR[t])SILAHLAR[t]=Object.assign({ad:Y.ad},Y.sil);if(t==='arbalet'&&SILAHLAR.arbalet)SILAHLAR.arbalet.ad=Y.ad;if(typeof YAYLAR!=='undefined'&&YAYLAR.indexOf(t)<0)YAYLAR.push(t);}}
kaydol();/* dönem verisi yüklenince SILAHLAR baştan yazılır, yaylar yine eklenir */try{window.DONEM.turet.push(kaydol);}catch(e){}
try{var _si=silahIkon;silahIkon=function(t){return YAY[t]?'🏹':_si.apply(this,arguments);};var _sv=silahSvg;silahSvg=function(t,q){return _sv.call(this,t==='kisayay'||t==='uzunyay'?'yay':t==='agirarbalet'?'arbalet':t,q);};}catch(e){}
var bec=function(){return (S&&S.beceri&&S.beceri.okculuk)||0;};
/* kuşanılmış yay; sırt boşsa heybedeki en iyisi */
function elde(){if(!S)return null;var d=S.donanim||{},L=[d.sirt,d.silah].concat((S.kiliclar||[]).slice().sort(function(a,b){return (b&&b.q||0)-(a&&a.q||0);}));for(var i=0;i<L.length;i++)if(L[i]&&YAY[L[i].t])return L[i];return null;}
/* savaş ekranlarına verilen özet; n azaldıkça esit() oyuna yazar */
function savas(){var w=elde();if(!w)return null;var Y=YAY[w.t],q=w.q||40,b=bec(),B=window.__bcSavas?window.__bcSavas():{men:1,okh:1};
  return {t:w.t,ad:Y.ad||SILAHLAR[w.t].ad,kun:Y.kundak?1:0,men:Math.round(Y.men*(.94+q/900)*(1+b/5000)*(B.men||1)),has:Math.round(Y.has*(.82+q/280)*(1+b/1400)),dol:+(Y.dol*(1-Math.min(.25,b/3200))*(B.okh||1)).toFixed(2),n:Math.max(0,Math.round(S.oklar||0)),at:0,nis:0};}
function esit(o){if(o&&S)S.oklar=Math.max(0,o.n);}
/* savaş bitince: atılan ok kadar okçuluk */
function bitti(o){if(!o||!o.at)return;try{kazan('okculuk',Math.min(14,1+Math.round(o.at/3)));}catch(e){}o.at=0;esit(o);}
/* nişan: dokunulan yerin yakınındaki düşman */
function hedef(o,l,q,D,z,uygun){var v=null,m=40/Math.min(1,z||1);D.forEach(function(u){if(u.can<=0||uygun&&!uygun(u))return;var d=Math.hypot(u.x-q.x,u.y-20-q.y);if(d<m){m=d;v=u;}});
  if(o.n<=0)return {err:'Okun kalmadı, pazardan al'};if(!v)return {err:'Vuracağın düşmana dokun'};if(Math.hypot(v.x-l.x,v.y-l.y)>o.men)return {err:'Menzil dışı, atını yaklaştır'};return {v:v};}
/* çizim (oyun_42 çizicisi): menzil halkası, dolum çubuğu, elde yay */
var ALTIN=[1,.86,.45],TAHTA=[.36,.2,.09];
function menzil(Z,x,y,r,t){var n=Math.round(r/6);for(var i=0;i<n;i++){var a=(i+t*1.2)/n*6.2832;Z.nokta(x+Math.cos(a)*r,y+Math.sin(a)*r,4.5,4.5,ALTIN,.85);}}
function dolum(Z,x,y,f){Z.dolu(x-19,y,38,6,.05,.055,.09,.8);Z.dolu(x-18,y+1,36*Math.max(0,Math.min(1,f)),4,1,.74,.28,1);}
function yayCiz(Z,x,y,a,kun,ger){var c=Math.cos(a),s=Math.sin(a),p=function(u,v){return [x+c*u-s*v,y+s*u+c*v];},P=[],i,r=kun?11:17;for(i=-3;i<=3;i++){var w=i/3*1.15;P.push(p(8+Math.cos(w)*(kun?6:9)-(kun?0:3),Math.sin(w)*r));}
  if(kun){var a0=p(-14,0),b0=p(13,0);Z.cubuk(a0[0],a0[1],b0[0],b0[1],5,TAHTA,1);}for(i=1;i<P.length;i++)Z.cubuk(P[i-1][0],P[i-1][1],P[i][0],P[i][1],4,kun?[.72,.76,.82]:TAHTA,1);
  var k=p(kun?-4:ger?-6:3,0);Z.cubuk(P[0][0],P[0][1],k[0],k[1],1.6,[.95,.92,.82],1);Z.cubuk(P[6][0],P[6][1],k[0],k[1],1.6,[.95,.92,.82],1);if(ger){var u=p(18,0);Z.cubuk(k[0],k[1],u[0],u[1],2.4,[.3,.2,.1],1);}}
var dugme=function(o,bek){return o?'🏹 '+(o.n>0?(o.nis?'Nişan açık':'Ok at'):'Ok bitti')+'<small>'+o.n+' ok</small>':'';};
window.__ok62={YAY:YAY,elde:elde,savas:savas,esit:esit,bitti:bitti,hedef:hedef,menzil:menzil,dolum:dolum,yayCiz:yayCiz,dugme:dugme,html:html,kaydol:kaydol};
/* ---------- pazar: Yay, ok ---------- */
var E=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
function satilan(c){var k=(CITY_EK[c]&&CITY_EK[c].kul)||'osm',b=(CITY_EK[c]&&CITY_EK[c].b)||1;return SIRA.filter(function(t){var Y=YAY[t];return (!Y.kul||Y.kul.indexOf(k)>=0)&&b>=Y.b;});}
var kal=function(c){return 38+((CITY_EK[c]&&CITY_EK[c].b)||1)*10;};
var adi=function(t){return YAY[t].ad||SILAHLAR[t].ad;};
function html(){var c=S.sehir,w=elde(),n=Math.round(S.oklar||0),q=kal(c),mes=!!S.aktif,L=satilan(c),cub=function(a,x){return '<span>'+a+'</span><u><i style="width:'+Math.round(Math.min(1,x)*100)+'%"></i></u>';};
  return '<div class="pz51 ic ok62"><button class="m285b" data-pz51="">‹ Pazar</button><div class="ok6u">💰 <b>'+fmt(S.para)+'</b> · 🏹 <b>'+n+' ok</b> · '+(w?'Sırtında: <b>'+E(adi(w.t))+'</b>':'<b>Yayın yok</b>')+'</div>'+
   L.map(function(t){var Y=YAY[t],var_=w&&w.t===t&&(w.q||0)>=q,f=Y.f;return '<div class="ok6k'+(var_?' on':'')+'"><div class="ok6r">'+(window.__rs76&&window.__rs76.yay(t)||silahSvg(t,60))+'</div><div class="ok6b"><b>'+E(adi(t))+'</b><small>'+Y.not+'</small><div class="ok6c">'+cub('Menzil',Y.men/560)+cub('Hasar',Y.has/215)+cub('Hız',1.5/Y.dol)+'</div></div><button data-ok62="al" data-t="'+t+'" '+(mes||var_||S.para<f?'disabled':'')+'>'+(var_?'Sende':fmt(f))+(var_?'':'<small>akçe</small>')+'</button></div>';}).join('')+
   '<div class="ok6o">'+[[20,40],[60,110]].map(function(x){return '<button data-ok62="ok" data-n="'+x[0]+'" data-f="'+x[1]+'" '+(mes||S.para<x[1]||n+x[0]>EN_OK?'disabled':'')+'>'+x[0]+' ok al<small>'+x[1]+' akçe</small></button>';}).join('')+'</div><p class="note">Savaşta, kuşatmada ve şehir savunmasında at üstünden atarsın. En çok '+EN_OK+' ok taşırsın.</p></div>';}
if(typeof document==='undefined'||!document.body||!document.head)return;
document.addEventListener('click',function(ev){var b=ev.target.closest&&ev.target.closest('[data-ok62]');if(!b||!S||S.ekran!=='oyun'||S.panel!=='pazar'||b.disabled)return;ev.preventDefault();ev.stopImmediatePropagation();var k=b.dataset.ok62;
  if(k==='ac')UI.pz51='yayok';else if(S.aktif)return;
  else if(k==='al'){var t=b.dataset.t,Y=YAY[t];if(!Y||S.para<Y.f)return;S.para-=Y.f;S.donanim=S.donanim||{};S.kiliclar=S.kiliclar||[];silahYerles({t:t,q:kal(S.sehir)});try{SFX.para&&SFX.para();}catch(e){}toast('🏹 '+adi(t)+' sırtında');gunlukYaz(adi(t)+' aldın ('+Y.f+' akçe).');}
  else if(k==='ok'){var n=+b.dataset.n,f=+b.dataset.f;if(S.para<f)return;S.para-=f;S.oklar=Math.min(EN_OK,(S.oklar||0)+n);try{SFX.para&&SFX.para();}catch(e){}}
  try{kaydet();}catch(e){}render();},true);
var st=document.createElement('style');st.textContent='#savun50 #sv_ok small{display:block;font-size:11px;font-weight:500;line-height:1.1}#savun50 #sv_ok{line-height:1.15}.ok62{gap:7px!important}.ok6u{text-align:center;font-size:13.5px;padding:6px;border-radius:9px;background:rgba(0,0,0,.28)}.ok6k{display:grid;grid-template-columns:44px 1fr 82px;gap:9px;align-items:center;border:1px solid var(--line);border-radius:12px;background:var(--card);padding:6px 8px}.ok6k.on{border-color:var(--accent)}.ok6r svg{width:44px;height:58px;display:block;animation:none!important;transform:none!important}.ok6b{min-width:0}.ok6b>b{display:block;font-size:15.5px;line-height:1.15}.ok6b>small{display:block;font-size:12px;color:var(--muted);margin-bottom:3px}.ok6c{display:grid;grid-template-columns:44px 1fr;gap:2px 6px;align-items:center;font-size:11.5px;color:var(--muted)}.ok6c u{height:6px;border-radius:4px;background:rgba(0,0,0,.45);overflow:hidden}.ok6c i{display:block;height:100%;background:var(--accent)}'+
 'html body #app .ok62 .ok6k button,html body #app .ok6o button{min-height:48px;border-radius:10px;border:1px solid #e0b354;background:linear-gradient(180deg,#d9a83f,#9c7020)!important;color:#1d1407!important;font:inherit;font-weight:700;font-size:15px;line-height:1.1;padding:2px 4px}.ok62 button small{display:block;font-weight:400;font-size:12px;color:inherit!important}.ok62 button:disabled{opacity:.5}.ok6o{display:grid;grid-template-columns:1fr 1fr;gap:7px}.ok62 .note{margin:0;text-align:center}';document.head.appendChild(st);
})();
