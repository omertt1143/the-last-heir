/* ================= ADIM 87: ARKA SOKAKLAR İÇİN ÖZEL SAHNELER VE ANİMASYONLAR ================= */
(function(){
if(window.__a87)return;window.__a87=1;
const DEFS=`<defs><linearGradient id="ysb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b1522"/><stop offset="1" stop-color="#0c0809"/></linearGradient>
<linearGradient id="ysw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2018"/><stop offset="1" stop-color="#150f0b"/></linearGradient>
<linearGradient id="ysg0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2c20"/><stop offset="1" stop-color="#17110c"/></linearGradient>
<radialGradient id="ysg"><stop offset="0" stop-color="#ffcf6a" stop-opacity=".85"/><stop offset="1" stop-color="#ffcf6a" stop-opacity="0"/></radialGradient>
<radialGradient id="ysr"><stop offset="0" stop-color="#ff5a3a" stop-opacity=".8"/><stop offset="1" stop-color="#ff5a3a" stop-opacity="0"/></radialGradient>
<radialGradient id="yst"><stop offset="0" stop-color="#4fe0c0" stop-opacity=".75"/><stop offset="1" stop-color="#4fe0c0" stop-opacity="0"/></radialGradient>
<radialGradient id="ysp"><stop offset="0" stop-color="#b070ff" stop-opacity=".7"/><stop offset="1" stop-color="#b070ff" stop-opacity="0"/></radialGradient>
<radialGradient id="ysv"><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs>`;
const O=(c,x,y,r,cl,dl)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${c})" class="${cl||'ys-fl'}" style="animation-delay:${dl||0}s"/>`;
/* kukuletalı figür: x,y ayak noktası */
const F=(x,y,c,s,cl,dl)=>`<g transform="translate(${x} ${y}) scale(${s||1})"><g class="${cl||'ys-bob'}" style="animation-delay:${dl||0}s"><ellipse cx="0" cy="1" rx="8" ry="2" fill="#000" opacity=".4"/><path d="M-8 0Q-9-15-3.5-23Q0-27 3.5-23Q9-15 8 0Z" fill="${c}"/><path d="M-4-22Q0-30 4-22Q0-17-4-22Z" fill="${c}" opacity=".7"/><ellipse cx="0" cy="-21" rx="3.4" ry="3.8" fill="#0b0706"/><circle cx="-1.4" cy="-21" r=".75" fill="#ffd27a" class="ys-blink" style="animation-delay:${dl||0}s"/><circle cx="1.4" cy="-21" r=".75" fill="#ffd27a" class="ys-blink" style="animation-delay:${dl||0}s"/></g></g>`;
const LANT=(x,y,g,col,dl,len)=>`<g transform="translate(${x} ${y})"><g class="ys-sw" style="animation-delay:${dl||0}s"><line x1="0" y1="${-(len||10)}" x2="0" y2="0" stroke="#5a4630" stroke-width=".8"/><rect x="-3" y="0" width="6" height="8" rx="1.5" fill="#241a10" stroke="#b08a3a" stroke-width=".7"/><rect x="-1.8" y="1.6" width="3.6" height="4.8" fill="${col||'#ffcf6a'}" class="ys-fl" style="animation-delay:${dl||0}s"/>${O(g||'ysg',0,4.5,16,'ys-fl',dl)}</g></g>`;
const BRICK=(x,y,w,h,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c||'#241a14'}"/>`+Array.from({length:Math.floor(h/8)},(_,i)=>`<path d="M${x} ${y+i*8+8}H${x+w}" stroke="#0e0907" stroke-width=".6" opacity=".7"/>`).join('')+Array.from({length:Math.floor(h/8)*Math.floor(w/16)},(_,i)=>{const r=Math.floor(i/Math.floor(w/16)),cc=i%Math.floor(w/16);return `<path d="M${x+cc*16+(r%2?8:0)} ${y+r*8}v8" stroke="#0e0907" stroke-width=".5" opacity=".6"/>`;}).join('');
const COB=(y)=>`<rect y="${y}" width="320" height="${140-y}" fill="url(#ysg0)"/>`+Array.from({length:8},(_,i)=>`<path d="M${i*46-10} ${y+4+(i%3)*9}q18-4 36 0" stroke="#0c0806" stroke-width="1" fill="none" opacity=".7"/>`).join('');
const STAR=n=>Array.from({length:n},(_,i)=>`<circle cx="${(i*53+17)%320}" cy="${(i*29+6)%46}" r=".7" fill="#fff4d0" class="ys-tw" style="animation-delay:-${(i*.37)%3}s"/>`).join('');
const MOON=`<circle cx="270" cy="22" r="11" fill="#f0e6c8" opacity=".9"/><circle cx="266" cy="19" r="9" fill="#1b1522" opacity=".55"/>`;
const SAHNE={
dovus:()=>`<rect width="320" height="140" fill="url(#ysw)"/>${Array.from({length:22},(_,i)=>`<path d="M${i*15} 0V104" stroke="#0d0907" stroke-width="1.2" opacity=".6"/>`).join('')}<path d="M0 22H320M0 24H320" stroke="#0a0705" stroke-width="3"/>
<path d="M0 104H320V140H0Z" fill="#1d150e"/>${Array.from({length:30},(_,i)=>`<path d="M${(i*29)%320} ${106+(i*7)%30}l4-2 3 1" stroke="#c9a24a" stroke-width=".8" opacity=".5"/>`).join('')}
${O('ysg',22,46,30)}${O('ysg',298,46,30,'ys-fl',.2)}<g class="ys-torch"><rect x="20" y="50" width="4" height="34" fill="#3a2614"/><path d="M22 36q-7 9-1 16q7-4 1-16z" fill="#ff9a2a" class="ys-flame"/><path d="M22 41q-3 6 0 9q4-3 0-9z" fill="#ffe08a" class="ys-flame" style="animation-delay:.15s"/></g><g><rect x="296" y="50" width="4" height="34" fill="#3a2614"/><path d="M298 36q-7 9-1 16q7-4 1-16z" fill="#ff9a2a" class="ys-flame" style="animation-delay:.2s"/><path d="M298 41q-3 6 0 9q4-3 0-9z" fill="#ffe08a" class="ys-flame" style="animation-delay:.3s"/></g>
${[44,70,96,224,250,276].map((x,i)=>F(x,88+(i%2)*4,['#5a2a2a','#2a3a5a','#4a3a1a'][i%3],.85,'ys-cheer',i*.23)).join('')}
<ellipse cx="160" cy="112" rx="98" ry="17" fill="#6a4c2a" stroke="#2a1b0d" stroke-width="2"/><ellipse cx="160" cy="112" rx="98" ry="17" fill="none" stroke="#b08a3a" stroke-width="1" stroke-dasharray="3 5" opacity=".6"/>
<g class="ys-lungeL"><ellipse cx="134" cy="121" rx="9" ry="2.2" fill="#000" opacity=".4"/><path d="M127 120V99q7-5 14 0V120z" fill="#2a4a8a"/><circle cx="134" cy="94" r="5" fill="#c99a6a"/><path d="M141 101l11-3" stroke="#c99a6a" stroke-width="3.5" stroke-linecap="round"/><circle cx="153" cy="98" r="3.2" fill="#c99a6a"/></g>
<g class="ys-lungeR"><ellipse cx="186" cy="121" rx="9" ry="2.2" fill="#000" opacity=".4"/><path d="M179 120V99q7-5 14 0V120z" fill="#8a2a2a"/><circle cx="186" cy="94" r="5" fill="#b8865a"/><path d="M179 101l-11-3" stroke="#b8865a" stroke-width="3.5" stroke-linecap="round"/><circle cx="167" cy="98" r="3.2" fill="#b8865a"/></g>
<g class="ys-hit" transform="translate(160 96)"><path d="M0-9L2-3 8-5 4 0 9 3 3 3 2 9 0 4-2 9-3 3-9 3-4 0-8-5-2-3z" fill="#ffe08a"/></g>
${[0,1,2].map(i=>`<circle cx="${150+i*10}" cy="86" r="2.2" fill="#e8c25a" stroke="#8a6a1a" stroke-width=".5" class="ys-coin" style="animation-delay:${i*.7}s"/>`).join('')}
<rect width="320" height="140" fill="url(#ysv)"/>`,
mal:()=>`<rect width="320" height="140" fill="url(#ysb)"/>${STAR(14)}${MOON}${BRICK(0,30,100,74)}${BRICK(220,30,100,74)}${BRICK(100,50,120,54,'#1c1511')}
<path d="M138 104V70q22-26 44 0V104z" fill="#0a0605"/>${O('ysg',160,86,26,'ys-fl')}<path d="M146 104V76q14-16 28 0V104z" fill="#ffb24a" opacity=".3" class="ys-fl"/>
<rect x="14" y="44" width="16" height="20" fill="#0a0605"/><rect x="16" y="46" width="12" height="16" fill="#ffb24a" opacity=".55" class="ys-fl" style="animation-delay:.5s"/>
<rect x="276" y="40" width="18" height="22" fill="#0a0605"/><circle cx="282" cy="52" r="1.2" fill="#9cf06a" class="ys-blink" style="animation-delay:.4s"/><circle cx="288" cy="52" r="1.2" fill="#9cf06a" class="ys-blink" style="animation-delay:.4s"/>
${COB(104)}
<g><path d="M20 88h60l-6-14H26z" fill="#8c1f2e"/><path d="M32 74l-4 14M44 74l-2 14M56 74l0 14M68 74l2 14" stroke="#d9a441" stroke-width="1.4"/><rect x="22" y="94" width="56" height="12" fill="#3a2614"/><rect x="28" y="86" width="10" height="8" fill="#5a3c1c"/><rect x="42" y="88" width="12" height="6" fill="#6a4a24"/><circle cx="64" cy="91" r="4" fill="#7a5a2a"/></g>
<g><path d="M240 88h60l-6-14h-48z" fill="#1f3f6a"/><path d="M252 74l-4 14M264 74l-2 14M276 74l0 14M288 74l2 14" stroke="#d9a441" stroke-width="1.4"/><rect x="242" y="94" width="56" height="12" fill="#3a2614"/><path d="M250 94l5-8h8l5 8z" fill="#3b2a1a"/><rect x="274" y="86" width="10" height="8" fill="#5a3c1c"/></g>
${F(112,112,'#2a2438',1.15,'ys-bob',0)}${F(206,112,'#3a2a22',1.1,'ys-bob',.6)}<g class="ys-pass"><rect x="-3" y="-3" width="7" height="5" rx="1" fill="#c9a24a" stroke="#6a4a14" stroke-width=".6" transform="translate(130 96)"/></g>
${LANT(160,26,'ysg','#ffcf6a',0,14)}${LANT(112,30,'ysr','#ff5a3a',.7,12)}
<g class="ys-rat"><ellipse cx="0" cy="130" rx="6" ry="3" fill="#2a2420"/><circle cx="6" cy="128.5" r="2" fill="#2a2420"/><path d="M-6 130q-7 1-12-3" stroke="#2a2420" stroke-width="1" fill="none"/><circle cx="7" cy="128" r=".5" fill="#ff6a4a"/></g>
<rect width="320" height="140" fill="url(#ysv)"/>`,
bilgi:()=>`<rect width="320" height="140" fill="url(#ysw)"/>${BRICK(0,0,320,104,'#1d1611')}<path d="M0 0Q160 60 320 0V-2H0z" fill="#0a0705"/>
<g>${[0,1,2].map(i=>`<rect x="14" y="${22+i*26}" width="78" height="4" fill="#3a2614"/>${Array.from({length:6},(_,j)=>`<rect x="${18+j*12}" y="${10+i*26+(j%2)*3}" width="8" height="${12-(j%2)*3}" rx="1" fill="${['#6a2a2a','#2a4a5a','#5a4a1a','#3a2a4a'][(i+j)%4]}"/>`).join('')}`).join('')}</g>
<g><rect x="232" y="30" width="76" height="4" fill="#3a2614"/>${[0,1,2,3,4].map(i=>`<rect x="${236+i*14}" y="20" width="10" height="10" rx="5" fill="#d8c8a0" stroke="#8a7440" stroke-width=".6"/>`).join('')}<rect x="232" y="64" width="76" height="4" fill="#3a2614"/><circle cx="250" cy="58" r="5" fill="#d8d0b8"/><circle cx="248" cy="57" r="1.2" fill="#0a0705"/><circle cx="252" cy="57" r="1.2" fill="#0a0705"/></g>
${COB(104)}<rect x="96" y="92" width="130" height="8" rx="2" fill="#4a3018"/><rect x="104" y="100" width="6" height="26" fill="#3a2410"/><rect x="212" y="100" width="6" height="26" fill="#3a2410"/>
${F(196,92,'#2a2438',1.45,'ys-nod',0)}${O('ysg',134,78,34,'ys-fl')}
<g><path d="M118 92l16-6 16 6v-3l-16-6-16 6z" fill="#e8dcc0"/><path d="M134 86v6" stroke="#8a7440" stroke-width=".7"/><path d="M134 86q8-3 16 3" fill="#f0e6c8" class="ys-page"/></g>
<rect x="110" y="76" width="4" height="16" fill="#e8dcc0"/><path d="M112 76q-4 -8 0-14q4 6 0 14z" fill="#ffb02a" class="ys-flame" style="animation-delay:.1s"/><path d="M112 74q-1.6-4 0-7q1.6 3 0 7z" fill="#fff2b0" class="ys-flame"/>
<path d="M112 60q-6-10 2-18q-6-8 0-16" stroke="#cfc6b8" stroke-width="1.2" fill="none" opacity=".4" class="ys-smoke"/>
${Array.from({length:12},(_,i)=>`<circle cx="${40+i*20}" cy="${50+(i*17)%44}" r=".9" fill="#ffe8a8" class="ys-dust" style="animation-delay:-${(i*.8)%7}s;animation-duration:${6+i%4}s"/>`).join('')}
<rect width="320" height="140" fill="url(#ysv)"/>`,
atolye:()=>`<rect width="320" height="140" fill="url(#ysw)"/>${BRICK(0,0,320,104,'#1d1611')}
<path d="M18 104V54q36-30 72 0V104z" fill="#0a0605" stroke="#3a2c22" stroke-width="4"/>${O('ysr',54,84,46,'ys-fl')}<path d="M32 104V74q22-22 44 0V104z" fill="#ff7a2a" class="ys-fl"/><path d="M40 104V84q14-14 28 0V104z" fill="#ffd25a" class="ys-flame" style="animation-delay:.1s"/>
<rect x="46" y="0" width="16" height="30" fill="#17110d"/>${[0,1,2].map(i=>`<circle cx="54" cy="26" r="${5+i*2}" fill="#8a8078" opacity=".4" class="ys-smoke" style="animation-delay:${i*1.3}s"/>`).join('')}${[0,1,2,3,4].map(i=>`<circle cx="${40+i*8}" cy="92" r="1" fill="#ffd25a" class="ys-spark" style="animation-delay:${i*.45}s"/>`).join('')}
${COB(104)}
<rect x="104" y="64" width="96" height="4" fill="#3a2614"/><rect x="110" y="68" width="4" height="36" fill="#3a2614"/><rect x="190" y="68" width="4" height="36" fill="#3a2614"/>
${[0,1,2,3].map(i=>`<rect x="${108+i*22}" y="${50}" width="12" height="14" rx="3" fill="${['#4fe0c0','#ff7a4a','#b070ff','#e8c25a'][i]}" opacity=".7" class="ys-fl" style="animation-delay:${i*.3}s"/><rect x="${110+i*22}" y="46" width="8" height="5" fill="#3a2614"/>`).join('')}
<rect x="116" y="104" width="62" height="14" fill="#3a2614"/><path d="M124 104v-20h46v20" fill="#5a3c1c"/>
<circle cx="146" cy="84" r="11" fill="#2a6a5a" opacity=".85"/><circle cx="146" cy="84" r="11" fill="none" stroke="#c9e8e0" stroke-width="1"/><rect x="143" y="68" width="6" height="8" fill="#c9e8e0" opacity=".6"/><path d="M149 70q18-6 20 10" stroke="#c9e8e0" stroke-width="1.6" fill="none"/>${[0,1,2,3].map(i=>`<circle cx="${142+i*3}" cy="88" r="1.6" fill="#b8fff0" class="ys-bub" style="animation-delay:${i*.5}s"/>`).join('')}<circle cx="169" cy="86" r="1.5" fill="#4fe0c0" class="ys-drip"/>${O('yst',146,84,24,'ys-fl')}
<g><path d="M222 104q-4-24 22-24t22 24z" fill="#17110d" stroke="#3a2c22" stroke-width="2"/><ellipse cx="244" cy="80" rx="22" ry="5" fill="#6aa84a" class="ys-fl"/>${[0,1,2,3,4].map(i=>`<circle cx="${232+i*6}" cy="78" r="${1.4+(i%2)}" fill="#c8f08a" class="ys-bub" style="animation-delay:${i*.35}s"/>`).join('')}<g class="ys-stir"><path d="M244 80L262 44" stroke="#8a6a3a" stroke-width="2.4" stroke-linecap="round"/></g></g>
${F(282,112,'#3a2a22',1.4,'ys-bob',.3)}${O('ysg',160,16,26,'ys-fl',.4)}
<rect width="320" height="140" fill="url(#ysv)"/>`,
kbors:()=>`<rect width="320" height="140" fill="url(#ysb)"/>${STAR(26)}${MOON}
${BRICK(0,36,60,68,'#1a1218')}${BRICK(260,40,60,64,'#1a1218')}
<path d="M64 64h60l-6-18H70z" fill="#3a1f5a"/><path d="M130 58h60l-6-18h-48z" fill="#1f4a4a"/><path d="M196 64h60l-6-18h-48z" fill="#5a1f2e"/>
${[70,136,202].map(x=>`<path d="M${x} 46v18M${x+12} 46v18M${x+24} 46v18M${x+36} 46v18" stroke="#d9a441" stroke-width="1" opacity=".5"/>`).join('')}
${COB(104)}
<rect x="66" y="92" width="54" height="10" fill="#2a1c28"/><rect x="132" y="86" width="54" height="10" fill="#1c2a2a"/><rect x="198" y="92" width="54" height="10" fill="#2a1c20"/>
<g><rect x="74" y="84" width="9" height="8" rx="2" fill="#6a4a2a"/><circle cx="96" cy="88" r="4" fill="#d8c8a0"/><path d="M104 92l5-9 5 9z" fill="#5a3c1c"/></g>
<g><rect x="140" y="78" width="8" height="8" rx="1" fill="#c9a24a"/><rect x="152" y="80" width="5" height="6" rx="2" fill="#4fe0c0" opacity=".8"/><circle cx="170" cy="82" r="4" fill="#8a2a2a"/></g>
<g><rect x="206" y="84" width="10" height="8" rx="2" fill="#6a4a2a"/><rect x="222" y="82" width="6" height="10" rx="1" fill="#e8dcc0"/><circle cx="240" cy="88" r="3.4" fill="#b070ff" opacity=".8"/></g>
${[0,1,2,3,4,5].map(i=>`<circle cx="${[78,96,146,160,212,238][i]}" cy="${[84,86,76,80,80,86][i]}" r="1.3" fill="#fff4b0" class="ys-tw" style="animation-delay:${i*.4}s"/>`).join('')}
${F(94,100,'#2a1f3a',1.15,'ys-bob',.2)}${F(160,94,'#1f3a3a',1.1,'ys-bob',.9)}${F(226,100,'#3a1f28',1.15,'ys-bob',.5)}
${LANT(70,10,'ysp','#b070ff',0,6)}${LANT(130,12,'yst','#4fe0c0',.8,8)}${LANT(194,10,'ysr','#ff5a3a',.4,6)}${LANT(256,12,'ysg','#ffcf6a',1.1,8)}
<g class="ys-walk">${F(0,122,'#150f1c',1.35,'ys-bob',.2)}</g>
<ellipse cx="80" cy="128" rx="90" ry="8" fill="#9a90b8" opacity=".14" class="ys-fog"/><ellipse cx="250" cy="122" rx="80" ry="7" fill="#9a90b8" opacity=".12" class="ys-fog" style="animation-delay:-5s"/>
<circle cx="14" cy="96" r="1.1" fill="#ff6a4a" class="ys-blink" style="animation-delay:.3s"/><circle cx="18" cy="96" r="1.1" fill="#ff6a4a" class="ys-blink" style="animation-delay:.3s"/>
<rect width="320" height="140" fill="url(#ysv)"/>`,
cete:()=>`<rect width="320" height="140" fill="url(#ysb)"/>${STAR(18)}${MOON}${BRICK(0,40,70,64,'#1a1411')}${BRICK(250,34,70,70,'#1a1411')}
<rect x="278" y="6" width="3" height="40" fill="#3a2614"/><path d="M281 8q16-4 30 2t-4 10q-12 4-26 0z" fill="#0a0808" stroke="#8a2a2a" stroke-width="1" class="ys-wave"/><circle cx="296" cy="14" r="2.4" fill="#d8d0c0"/>
${COB(104)}
<rect x="236" y="96" width="28" height="22" fill="#4a3018"/><rect x="236" y="96" width="28" height="22" fill="none" stroke="#2a1b0d" stroke-width="1.4"/><path d="M236 104h28" stroke="#2a1b0d"/>
<rect x="20" y="92" width="24" height="26" rx="3" fill="#5a3c1c"/><path d="M20 100h24M20 110h24" stroke="#2a1b0d" stroke-width="1.4"/>
${O('ysr',140,96,50,'ys-fl')}<path d="M126 118l4-24h20l4 24z" fill="#2a2018" stroke="#5a4630" stroke-width="1.4"/><path d="M130 94q-9-14 3-26q4 10 8 4q6 8 2 18q8-6 4-16q10 8 2 20z" fill="#ff8a2a" class="ys-flame"/><path d="M136 94q-4-8 2-14q5 6 0 14z" fill="#ffe08a" class="ys-flame" style="animation-delay:.12s"/>${[0,1,2,3].map(i=>`<circle cx="${132+i*5}" cy="78" r="1" fill="#ffd25a" class="ys-spark" style="animation-delay:${i*.5}s"/>`).join('')}
${F(98,116,'#3a2a22',1.25,'ys-bob',.1)}${F(184,116,'#2a3a3a',1.25,'ys-bob',.7)}
<g><rect x="203" y="86" width="26" height="32" rx="3" fill="#6a4a24"/><path d="M203 96h26M203 108h26" stroke="#2a1b0d" stroke-width="1.4"/><g transform="translate(216 70)"><ellipse cx="0" cy="-2" rx="14" ry="3.6" fill="#17110d"/><path d="M-8-2q2-12 8-12t8 12z" fill="#17110d"/><path d="M-7 14q-2-14 7-17t7 17z" fill="#2a1f3a" transform="translate(0 2)"/><ellipse cx="0" cy="3" rx="3.2" ry="3.6" fill="#0b0706"/><circle cx="-1.3" cy="3" r=".7" fill="#ffd27a"/><circle cx="1.3" cy="3" r=".7" fill="#ffd27a"/></g></g>
<g class="ys-flip"><ellipse cx="216" cy="66" rx="3.4" ry="3.4" fill="#e8c25a" stroke="#8a6a1a" stroke-width=".6"/></g>
<path d="M232 108l22-4" stroke="#c9d0d8" stroke-width="1.6"/><path d="M248 104l8-1" stroke="#5a3c1c" stroke-width="2.4"/>
<path d="M140 52q-5-10 2-18q-5-8 1-16" stroke="#cfc6b8" stroke-width="1.4" fill="none" opacity=".35" class="ys-smoke"/>
${LANT(60,12,'ysg','#ffcf6a',.3,6)}
<rect width="320" height="140" fill="url(#ysv)"/>`
};
const CSS=`.ys-fl{animation:ysfl .9s ease-in-out infinite alternate}@keyframes ysfl{from{opacity:.65}to{opacity:1}}
.ys-flame{transform-box:fill-box;transform-origin:50% 100%;animation:ysfm .32s ease-in-out infinite alternate}@keyframes ysfm{from{transform:scale(.9,.86) skewX(-4deg)}to{transform:scale(1.08,1.16) skewX(4deg)}}
.ys-sw{transform-box:fill-box;transform-origin:50% 0;animation:yssw 3.2s ease-in-out infinite alternate}@keyframes yssw{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
.ys-bob{animation:ysbob 2.6s ease-in-out infinite}@keyframes ysbob{50%{transform:translateY(-1.4px)}}
.ys-cheer{animation:yscheer .7s ease-in-out infinite}@keyframes yscheer{50%{transform:translateY(-4px)}}
.ys-nod{animation:ysnod 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:50% 100%}@keyframes ysnod{45%,55%{transform:rotate(-3deg)}}
.ys-blink{animation:ysbl 4.6s infinite}@keyframes ysbl{0%,92%,100%{opacity:1}95%{opacity:0}}
.ys-tw{animation:ystw 2.4s ease-in-out infinite}@keyframes ystw{0%,100%{opacity:.25}50%{opacity:1}}
.ys-lungeL{animation:yslL 1.9s ease-in-out infinite}@keyframes yslL{0%,60%,100%{transform:translateX(0)}30%{transform:translateX(18px)}45%{transform:translateX(-4px)}}
.ys-lungeR{animation:yslR 1.9s ease-in-out infinite;animation-delay:.95s}@keyframes yslR{0%,60%,100%{transform:translateX(0)}30%{transform:translateX(-18px)}45%{transform:translateX(4px)}}
.ys-hit{opacity:0;animation:yshit 1.9s infinite;transform-box:fill-box;transform-origin:center}@keyframes yshit{28%{opacity:0;transform:scale(.4)}32%{opacity:1;transform:scale(1.1)}42%,100%{opacity:0;transform:scale(1.3)}}
.ys-coin{animation:yscoin 2.4s ease-out infinite;transform-box:fill-box}@keyframes yscoin{0%{transform:translateY(8px);opacity:0}25%{opacity:1}60%{transform:translateY(-14px)}100%{transform:translateY(6px);opacity:0}}
.ys-pass{animation:yspass 3s ease-in-out infinite}@keyframes yspass{0%,15%{transform:translateX(0)}50%,70%{transform:translateX(62px)}100%{transform:translateX(0)}}
.ys-rat{animation:ysrat 11s linear infinite}@keyframes ysrat{from{transform:translateX(-30px)}to{transform:translateX(360px)}}
.ys-page{transform-box:fill-box;transform-origin:0 100%;animation:yspg 3.6s ease-in-out infinite}@keyframes yspg{50%{transform:skewY(-8deg) scaleY(.9)}}
.ys-smoke{animation:yssmk 4.2s ease-out infinite}@keyframes yssmk{0%{opacity:0;transform:translateY(6px)}30%{opacity:.5}100%{opacity:0;transform:translateY(-22px) scale(1.5)}}
.ys-dust{animation:ysdust 7s linear infinite}@keyframes ysdust{0%{opacity:0;transform:translateY(0)}20%{opacity:.8}100%{opacity:0;transform:translate(8px,-18px)}}
.ys-bub{animation:ysbub 1.8s ease-in infinite;transform-box:fill-box}@keyframes ysbub{0%{opacity:0;transform:translateY(6px)}30%{opacity:1}100%{opacity:0;transform:translateY(-12px)}}
.ys-drip{animation:ysdrip 2.2s ease-in infinite;transform-box:fill-box}@keyframes ysdrip{0%{opacity:0;transform:translateY(-6px)}20%{opacity:1}100%{opacity:0;transform:translateY(22px)}}
.ys-stir{transform-box:view-box;transform-origin:244px 80px;animation:ysst 2.4s ease-in-out infinite alternate}@keyframes ysst{from{transform:rotate(-14deg)}to{transform:rotate(14deg)}}
.ys-spark{animation:ysspk 1.6s ease-out infinite;transform-box:fill-box}@keyframes ysspk{0%{opacity:1;transform:translate(0,0)}100%{opacity:0;transform:translate(6px,-26px)}}
.ys-walk{animation:yswalk 15s linear infinite}@keyframes yswalk{from{transform:translateX(-40px)}to{transform:translateX(370px)}}
.ys-fog{animation:ysfog 14s ease-in-out infinite alternate}@keyframes ysfog{from{transform:translateX(-22px)}to{transform:translateX(34px)}}
.ys-wave{transform-box:fill-box;transform-origin:0 50%;animation:yswv 1.4s ease-in-out infinite alternate}@keyframes yswv{from{transform:skewY(-5deg) scaleX(.94)}to{transform:skewY(5deg) scaleX(1.04)}}
.ys-flip{transform-box:fill-box;transform-origin:center;animation:ysfp 1.6s ease-in-out infinite}@keyframes ysfp{0%,100%{transform:translateY(0) scaleX(1)}50%{transform:translateY(-16px) scaleX(.15)}}
@media (prefers-reduced-motion:reduce){.asahne.s-arka *{animation:none!important}}`;
if(document.body&&document.head){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);}
function arkaSahne(){const k=(typeof UI!=='undefined'&&UI.arkaSek)||'dovus',f=SAHNE[k]||SAHNE.mal;
 return `<div class="asahne s-arka"><svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Arka sokaklar">${DEFS}${f()}</svg></div>`;}
const _sc=scene;scene=function(k){if(k==='arka')return arkaSahne();return _sc.apply(this,arguments);};
BINALAR.forEach(b=>{if(b.k==='arka')b.sahne='arka';});
window.__arkaSahne=arkaSahne;
})();