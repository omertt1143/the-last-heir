/* ================= ADIM 129: KOMPAKT HUD, YÜZEN MESAJ ÇUBUĞU, BİTEN TURNUVA GÖSTERGESİ ================= */
(function(){
if(typeof window==='undefined'||window.__ui129||typeof document.createElement!=='function'||typeof window.addEventListener!=='function')return;window.__ui129=1;
const st=document.createElement('style');
st.textContent=`
.hud{gap:5px!important;padding-top:4px!important}
.hud .hi{font-size:14px!important;padding:1px 9px!important;border-width:1px!important;line-height:1.45!important;box-shadow:none!important}
.kocbar,.hedefserit{font-size:12.5px!important;padding:3px 9px!important;margin:4px 10px 0!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35!important}
.kocbar small,.kocbar span{font-size:12px!important}
#nav button{padding-top:4px!important;padding-bottom:3px!important}
#nav b{font-size:20px!important}
#topbar,.kocbar,.hedefserit,.win>h3.sabit{position:static!important}
#topbar{background:none!important;padding-bottom:4px!important;margin-bottom:2px!important}
#toast{top:calc(env(safe-area-inset-top,0px) + 6px)!important;bottom:auto!important;font-size:13px!important;padding:5px 12px!important;max-width:92%!important;line-height:1.3!important;font-weight:600!important;opacity:.96}
#sonbar{position:fixed;left:8px;right:8px;z-index:60;background:linear-gradient(180deg,rgba(58,42,24,.97),rgba(24,16,8,.97));border:1px solid var(--gold2,#c9a24a);border-radius:12px;padding:7px 11px;box-shadow:0 6px 18px rgba(0,0,0,.6);color:var(--fg,#eee);font-size:14px;line-height:1.35;opacity:0;transition:opacity .25s;pointer-events:auto}
#sonbar.on{opacity:1}
#sonbar .t{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font-style:italic}
#sonbar.ac .t{-webkit-line-clamp:12}
#sonbar .c{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}
#sonbar .c span{font-size:12px;padding:0 8px;border-radius:10px;border:1px solid var(--line,#555)}
#sonbar .c .up{color:var(--green,#7fd18a)}#sonbar .c .dn{color:#ff9d8e}
`;
document.head.appendChild(st);
/* mesaj artık sayfayı itmez; yüzen çubukta görünür */
try{window.sonHTML=undefined;}catch(e){}
try{sonHTML=function(){return '';};}catch(e){}
let son=null,zam=null;
function kapat(){const b=document.getElementById('sonbar');if(b){b.classList.remove('on');setTimeout(()=>{if(b.parentNode)b.parentNode.removeChild(b);},260);}if(zam){clearTimeout(zam);zam=null;}}
function goster(){
 const m=S.son;if(!m||!m.metin)return;
 let b=document.getElementById('sonbar');if(b&&b.parentNode)b.parentNode.removeChild(b);
 b=document.createElement('div');b.id='sonbar';
 const esc=x=>String(x).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 b.innerHTML='<div class="t">'+esc(m.metin)+'</div>'+((m.chg&&m.chg.length)?'<div class="c">'+m.chg.map(([t,u])=>'<span class="'+(u?'up':'dn')+'">'+esc(t)+'</span>').join('')+'</div>':'');
 const nav=document.getElementById('nav');const h=nav?nav.getBoundingClientRect().height:0;const fit=()=>{const pb=document.getElementById('pgbar');const ph=pb&&pb.style.display!=='none'&&pb.offsetHeight?pb.offsetHeight:0;b.style.bottom=(h+ph+8)+'px';};fit();const iv=setInterval(()=>{if(!b.parentNode){clearInterval(iv);return;}fit();},200);
 b.addEventListener('click',function(){if(b.classList.contains('ac'))kapat();else{b.classList.add('ac');if(zam)clearTimeout(zam);zam=setTimeout(kapat,9000);}});
 document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'));
 if(zam)clearTimeout(zam);zam=setTimeout(kapat,Math.min(11000,3800+String(m.metin).length*55));}
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{if(S&&S.ekran==='oyun'){if(S.son&&S.son!==son){son=S.son;goster();}}else{kapat();}}catch(e){}
 return r;};
/* biten turnuvanın göstergesi kalkar */
try{const _tb=turnuvaBurada;turnuvaBurada=function(c){c=c||S.sehir;const t=_tb.call(this,c);if(!t)return t;const kat=(S.turnuvaKatil||{})[c+'_'+t.d],T=S.turnuva,aktif=T&&T.c===c&&!T.bitti;if(kat&&!aktif)return undefined;return t;};}catch(e){}
})();
