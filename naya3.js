/* InviteMahal: painted openings in real 3D, set three. Loaded after mahal.js */
(()=>{
const O=window.MAHAL.O,N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),R=(a,b)=>a+Math.random()*(b-a);
const code=S=>S.sc[0].i.split('-')[0],cv=S=>`url(cv-${code(S)}.webp)`;
/* the first painting, laid out exactly as the page behind will show it */
const far=(S,k=1)=>{const n=code(S)+'-'+k,x=(window.XI||{})[n]||{d:1,s:'#1d0a22'};return`<div class="far"><i style="background-image:url(w-${code(S)}.webp)"></i><div class="fw" style="--s:${x.s}${x.d?'d0':'ea'}"><img src="x-${n}.webp" alt=""></div></div>`};
/* width of one repeat of the door painting, for the largest window this screen can have */
const pic=()=>{const w=Math.max(innerWidth,screen.width||0),h=innerHeight,p=innerWidth*4<innerHeight*3;return{w,t:p?Math.max(innerWidth,h*.5625):h*.5625}};
const dust=(n,c='')=>`<div class="ds ${c}">${N(n,i=>`<b style="--x:${R(0,100).toFixed(1)};--y:${R(0,100).toFixed(1)};--k:${(i%9)/9};--z:${R(.5,1.5).toFixed(2)};--dx:${R(-60,60).toFixed(0)}px"></b>`)}</div>`;
Object.assign(O,{
/* ---- two heavy haveli doors ---- */
haveli:{ms:1300,end:4300,html(S){const d=k=>`<div class="lf ${k}"><div class="fc"><u style="background-image:${cv(S)}"></u><s></s></div><div class="ed"></div></div>`;return`<div class="cam">${d('l')}${d('r')}</div><div class="seam"></div>${dust(16)}`}},
/* ---- walk through seven arches ---- */
mehrab:{ms:3300,end:5200,fade:1,html(S){return`<div class="bg"></div><div class="cam">${far(S)}<div class="flr"></div>${N(7,i=>`<div class="ar" style="--i:${6-i};background-image:${cv(S)}"></div>`)}</div>${dust(18)}`}},
/* ---- grandmother's trunk ---- */
sandook:{ms:2500,end:4500,fade:1,html(S){return`<div class="bg" style="background-image:url(w-${code(S)}.webp)"></div><div class="sh"></div><div class="obj"><div class="box"><div class="in"><img src="x-${code(S)}-1.webp" alt=""></div><div class="wl t"></div><div class="wl b"></div><div class="wl l"></div><div class="wl r"></div><div class="ray"></div><div class="lid"><div class="tp" style="background-image:${cv(S)}"><s></s></div><div class="un"></div><div class="lp"></div></div></div></div>${dust(26,'up')}`}},
/* ---- fort gate comes down like a drawbridge ---- */
gadh:{ms:1500,end:4100,html(S){return`<div class="cam"><div class="slab"><div class="fc" style="background-image:${cv(S)}"><s></s></div></div></div><i class="chn l"></i><i class="chn r"></i>${dust(34,'puff')}`}},
/* ---- mirror shutters fold like a paper fan ---- */
jharokha:{ms:1200,end:3900,html(S){const p=pic(),w=p.t/4,m=Math.ceil(p.w/2/w)+(p.w/2/w%1>.92?1:0);
 /* fold from the outer edge inwards */
 const side=s=>{let h='';for(let k=0;k<m;k++)h=`<div class="st ${k==m-1?'o':(m-1-k)%2?'e':'f'}"><div class="fc" style="background-image:${cv(S)};background-position:${(s<0?-(((2-1-k)%4+4)%4):-((k+2)%4))*w}px 50%"><s></s></div>${h}</div>`;return`<div class="sd ${s<0?'l':'r'}" style="--sw:${w}px;--m:${m}">${h}</div>`};
 return`<div class="cam">${side(-1)}${side(1)}</div>${dust(18)}`}},
/* ---- a leather storybook ---- */
kitaab:{ms:3700,end:5600,fade:1,html(S){const c=code(S);return`<div class="bg" style="background-image:url(w-${c}.webp)"></div><div class="obj"><div class="bk"><div class="pg z"><img src="x-${c}-1.webp" alt=""></div><div class="bd r"></div><div class="bd b"></div>${[3,2].map((k,i)=>`<div class="pg p${i}"><img src="x-${c}-${k}.webp" alt=""><u></u></div>`).join('')}<div class="cvr"><div class="fc" style="background-image:${cv(S)}"><s></s></div><u></u></div></div></div>${dust(22,'up')}`}},
/* ---- a gift box that falls open ---- */
dibba:{ms:3000,end:4900,fade:1,html(S){const f=k=>`<div class="w ${k}"><div class="fc" style="background-image:${cv(S)}"></div><u></u></div>`,lp=a=>`<g transform="rotate(${a} 100 100)"><path d="M100 104C70 60 30 40 22 62s34 44 78 42Z" fill="url(#bw1)"/><path d="M100 104C76 78 50 62 40 68s26 30 60 36Z" fill="#8f2f22"/></g><g transform="translate(200 0) scale(-1 1) rotate(${a} 100 100)"><path d="M100 104C70 60 30 40 22 62s34 44 78 42Z" fill="url(#bw1)"/><path d="M100 104C76 78 50 62 40 68s26 30 60 36Z" fill="#8f2f22"/></g>`;
 return`<div class="bg" style="background-image:url(w-${code(S)}.webp)"></div><div class="glw"></div><div class="obj"><div class="cube">${f('bk')}${f('rt')}${f('lt')}${f('fr')}<div class="bt"></div><div class="top"><div class="fc" style="background-image:${cv(S)}"></div><i class="rm a"></i><i class="rm b"></i><i class="rm c"></i><i class="rm d"></i><svg class="bow" viewBox="0 0 200 130"><defs><linearGradient id="bw1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffb49a"/><stop offset=".5" stop-color="#ee6a52"/><stop offset="1" stop-color="#b53c2c"/></linearGradient></defs><path d="M96 104 62 128 74 130 84 124 100 108ZM104 104 138 128 126 130 116 124 100 108Z" fill="#d9543f"/>${lp(0)}${lp(24)}<ellipse cx="100" cy="102" rx="14" ry="12" fill="#ff9a80"/><path d="M92 96q8-5 16 0" stroke="#ffd9cc" stroke-width="2.4" fill="none"/></svg></div></div></div><div class="zm">${far(S)}</div><div class="cf">${N(46,i=>`<b style="--a:${(i*137.5%360).toFixed(0)}deg;--d:${R(26,95).toFixed(0)}vmin;--k:${R(0,.5).toFixed(2)};--c:${['#ffcf4a','#ff7d63','#38c9c0','#b98cff','#ff5f8a'][i%5]}"></b>`)}</div>`}},
/* ---- golden pillars that turn ---- */
swarna:{ms:2700,end:4700,html(S){const p=pic(),w=p.t/5,m=Math.ceil((p.w/w-1)/2);return`<div class="cam" style="--cw:${w}px;--pt:${p.t}px">${N(2*m+1,i=>{const k=i-m,q=((k+2)%5+5)%5;return`<div class="col" style="--q:${k};--k:${Math.abs(k)}"><div class="fc" style="background-image:${cv(S)};background-position:${-q*w}px 50%"><s></s></div><div class="sf">${far(S)}</div><div class="cp"></div></div>`})}</div>${dust(16)}`}}
});
})();
