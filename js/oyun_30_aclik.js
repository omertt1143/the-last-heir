/* ADIM 30: Yolda açlık / parasızlık kaybı sağ üstte küçük küçük görünür.
   Kural burada değildir (aclikGun oyun_04, parasızlık gunIsle oyun_02); yalnız her günün kaybı ekranda gösterilir. */
(function(){
if(typeof window==='undefined'||typeof document==='undefined'||window.__ac30)return;window.__ac30=1;
var st=document.createElement('style');
st.textContent='#ac30{position:fixed;right:10px;top:calc(env(safe-area-inset-top,0px) + 104px);z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:4px;pointer-events:none}'+
'#ac30 b{font:700 12px/1 system-ui,sans-serif;color:#ffd9c9;background:rgba(40,10,8,.82);border:1px solid rgba(214,90,60,.7);border-radius:11px;padding:4px 9px;animation:ac30k 3.2s ease-out forwards;white-space:nowrap}'+
'@keyframes ac30k{0%{opacity:0;transform:translateY(8px)}12%{opacity:1;transform:none}75%{opacity:1}100%{opacity:0;transform:translateY(-10px)}}';
document.head.appendChild(st);
function kap(){var k=document.getElementById('ac30');if(!k){k=document.createElement('div');k.id='ac30';document.body.appendChild(k);}return k;}
function goster(t){try{var k=kap();while(k.children.length>=3)k.removeChild(k.firstChild);var b=document.createElement('b');b.textContent=t;k.appendChild(b);setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b);},3300);}catch(e){}}
var acBayrak=false;
try{var _a=aclikGun;aclikGun=function(){acBayrak=true;return _a.apply(this,arguments);};}catch(e){}
try{var _g=gunIsle;gunIsle=function(){
  var o={ask:S.asker&&S.asker.sayi||0,can:S.can==null?100:S.can,yol:(S.yoldas||[]).length};acBayrak=false;
  var r=_g.apply(this,arguments);
  try{if(S.ekran==='oyun'){var ask=(S.asker&&S.asker.sayi||0),can=S.can==null?100:S.can,yol=(S.yoldas||[]).length;
    var neden=acBayrak?'🍞':(S.para<=0||S.parasizGun===S.gun?'💰':'');
    if(neden){
      if(ask<o.ask)goster(neden+' −'+(o.ask-ask)+' asker');
      else if(yol<o.yol)goster(neden+' yoldaş ayrıldı');
      if(can<o.can)goster(neden+' −'+Math.round(o.can-can)+' can');}}}catch(e){}
  return r;};}catch(e){}
})();
