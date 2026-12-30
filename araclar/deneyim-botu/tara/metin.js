// görünen yazıdaki biçim hataları: ekranda okunan metne en yakın hâle getirip denetler
const BUL=global.__BUL=global.__BUL||{};
function gorunen(h){h=h.replace(/<(style|script)[\s\S]*?<\/\1>/g,' ').replace(/<!--[\s\S]*?-->/g,'');
 h=h.replace(/<\/?(div|p|br|li|dt|dd|dl|h\d|button|tr|td|th|section|header|footer|ul|ol|table|small|label|select|option|svg|img|input|textarea|canvas|hr)\b[^>]*>/gi,' ¶ ');
 h=h.replace(/<[^>]+>/g,'');h=h.replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&[a-z]+;/g,' ');
 return h.split('¶').map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean);}
const K=[
 ['kalıntı',/\bundefined\b|(^|[^A-Za-zçğıöşü])NaN([^A-Za-zçğıöşü]|$)|\[object|\bnull\b(?! ?[=:])|\{[a-zçğıöşü_0-9]+\}|\$\{/],
 ['noktalamadan önce boşluk',/[A-Za-zÇĞİÖŞÜçğıöşü0-9)”] [,.;:!?](?=\s|$)/],
 ['virgül/noktadan sonra boşluk yok',/[a-zçğıöşü]{2}[,;][A-Za-zÇĞİÖŞÜçğıöşü]{2}|[a-zçğıöşü]{3}[.!?][A-ZÇĞİÖŞÜ][a-zçğıöşü]{2}/],
 ['boş parantez',/\(\s*\)|\[\s*\]/],
 ['yanlış küçük İ',/i̇/],
 ['çift sözcük',/(^|\s)(ve|ile|bir|bu|için|gibi|ama|çok|en)\s+\2(\s|$)/i],
 ['yüzde sonda',/\d ?%(?![\d(])/],
 ['çift noktalama',/[,;:]{2}|\.\.(?!\.)|\s·\s·\s|\(\s*·|·\s*\)/],
 ['ondalık nokta',/(^|[^\d.])\d{1,3}\.\d{1,2}(?![\d.])/],['çift cümle',/([A-ZÇĞİÖŞÜ][^.!?]{15,}[.!?]) \1/],
];
function denetle(ekran,h){for(const s of gorunen(h)){
  for(const [ad,re] of K){const m=s.match(re);if(m){const ornek=s.slice(Math.max(0,m.index-45),m.index+55);const k=ad+'|'+ornek.replace(/\d+/g,'#');const o=BUL[k]=BUL[k]||{ad,ekran,ornek,n:0};o.n++;}}
  const a=(s.match(/\(/g)||[]).length,b=(s.match(/\)/g)||[]).length;if(a!==b&&s.length<400){const k='parantez|'+s.slice(0,90).replace(/\d+/g,'#');const o=BUL[k]=BUL[k]||{ad:'parantez',ekran,ornek:s.slice(0,140),n:0};o.n++;}
  const c=(s.match(/“/g)||[]).length,d=(s.match(/”/g)||[]).length;if(c!==d&&s.length<400){const k='tırnak|'+s.slice(0,90).replace(/\d+/g,'#');const o=BUL[k]=BUL[k]||{ad:'tırnak',ekran,ornek:s.slice(0,140),n:0};o.n++;}
 }}
module.exports={denetle,gorunen,BUL};
