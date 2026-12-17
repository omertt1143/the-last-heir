/* ================= ADIM 88: yolsuz kalan olay ekranı çökmesi ================= */
(function(){
if(window.__fx88)return;window.__fx88=1;
const _r=render;render=function(){if(S&&S.enc&&!S.aktif)S.enc=null;return _r.apply(this,arguments);};
const _ik=iknaVazgec;iknaVazgec=function(){const r=_ik.apply(this,arguments);if(S&&S.enc&&!S.aktif)S.enc=null;return r;};
})();