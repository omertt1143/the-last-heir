/* ================= PORTRELER ================= */
function tohum(str){let h=0;for(const ch of String(str))h=(h*31+ch.charCodeAt(0))>>>0;return h;}
function diyalogHTML(p,ad,unvan,metin,kim){return `<div class="diyalog"><div class="dport">${p}<div class="dad">${esc(ad)}<small>${esc(unvan)}</small></div></div><div class="balon ${kim==='sen'?'sen':''}"><p>${metin}</p></div></div>`;}
