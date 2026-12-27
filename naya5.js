/* InviteMahal: family occasions, festivals and folk art, set five. Loaded after mahal.js */
(()=>{
const M=window.MAHAL,O=M.O,N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(''),R=(a,b)=>a+Math.random()*(b-a),code=S=>S.sc[0].i.split('-')[0];
const spark=n=>`<div class="ds">${N(n,i=>`<b style="--x:${R(0,100).toFixed(1)};--y:${R(0,100).toFixed(1)};--k:${(i%9)/9};--z:${R(.5,1.5).toFixed(2)};--dx:${R(-60,60).toFixed(0)}px"></b>`)}</div>`;
const far=S=>`<div class="v5far"><i style="background-image:url(w-${code(S)}.webp)"></i></div>`;
const cloud=(L,c)=>`<div class="v5cl">${L.map(([x,y,w,d],i)=>`<i style="--x:${x};--y:${y};--w:${w}vmax;--d:${d};--k:${i};--c:${c[i%c.length]}"></i>`).join('')}</div>`;
Object.assign(O,{
/* ---- the needle drops on an old record ---- */
gramo:{ms:3000,end:5000,html(S){return`<div class="hole" style="--ht:2.2s;--hd:1.6s;--cy:47%"><div class="bg"></div></div><div class="v5rec"><img src="cv-${code(S)}.webp" alt=""></div><div class="v5arm"><svg viewBox="0 0 60 340"><circle cx="30" cy="28" r="26" fill="#8a5a1c"/><circle cx="30" cy="28" r="19" fill="#e8bd62"/><circle cx="30" cy="28" r="8" fill="#6b4210"/><path d="M30 28V262q0 20-10 40" stroke="#7a4c14" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M29 28V262q0 20-10 40" stroke="#f3d58c" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="4" y="292" width="26" height="40" rx="6" transform="rotate(16 17 312)" fill="#c08a34" stroke="#6b4210" stroke-width="2"/></svg></div><div class="v5nt">${N(12,i=>`<b style="--nx:${R(-46,46).toFixed(0)}vmin;--ny:${R(-62,-20).toFixed(0)}vmin;--tw:${R(-50,50).toFixed(0)}deg;--k:${(i*.09).toFixed(2)}s;--z:${R(.8,1.8).toFixed(1)}"><svg viewBox="0 0 24 30"><path d="M8 24V4l13-3v19" stroke="#ffe2a0" stroke-width="2.6" fill="none"/><ellipse cx="5" cy="25" rx="5" ry="3.8" fill="#ffe2a0"/><ellipse cx="18" cy="21" rx="5" ry="3.8" fill="#ffe2a0"/></svg></b>`)}</div>${spark(12)}`}},
/* ---- the cradle mobile turns and the clouds part ---- */
jhumar:{ms:2900,end:4900,html(S){return`<div class="hole" style="--ht:1.9s;--hd:1.7s;--cy:50%"><div class="bg"></div></div><div class="v5mob"><img src="cv-${code(S)}.webp" alt=""></div>${cloud([[4,74,62,-1],[96,76,64,1],[30,88,60,-1],[74,92,66,1],[50,101,80,-1],[8,101,60,-1],[94,103,60,1]],['#8390da','#6c79c9','#a493cf'])}${spark(26)}`}},
/* ---- a palm leaf book is untied ---- */
pothi:{ms:2600,end:4600,html(S){const h=innerHeight,n=Math.max(9,Math.round(h/64)),z=(h/n).toFixed(2);return`<div class="hole" style="--ht:1s;--hd:1.9s;--cy:50%"><div class="bg"></div></div><div class="v5lv" style="--h:${z}px">${N(n,i=>`<div style="--i:${i};--b:${(3+i*94/(n-1)).toFixed(1)};--d:${i%2?1:-1};--t:${Math.abs(i-(n-1)/2).toFixed(1)}"></div>`)}</div><div class="v5th a"></div><div class="v5th b"></div>`}},
/* ---- the curtain of the makhar goes up ---- */
makharg:{ms:3000,end:5000,html(S){return`<div class="cam5"><div class="v5in" style="background-image:url(x-${code(S)}-2.webp)"></div><div class="v5cu"></div><div class="v5sd l"></div><div class="v5sd r"></div><img class="v5mk" src="cv-${code(S)}.webp" alt=""></div>${spark(16)}`}},
/* ---- the lantern throws its stars on the walls ---- */
eidn:{ms:3000,end:5000,html(S){const st=(x,y,r,o)=>{let p='';for(let i=0;i<16;i++){const a=i*Math.PI/8,q=i%2?r*.56:r;p+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1)}return`<path d="${p}Z" fill="#ffd98a" opacity="${o}"/>`};let s='';[[70,10,9],[118,14,14],[178,18,20],[250,22,27],[336,26,35],[430,28,44]].forEach(([r,n,z],k)=>{for(let i=0;i<n;i++){const a=(i+(k%2)/2)/n*Math.PI*2;s+=st(500+Math.cos(a)*r,500+Math.sin(a)*r,z*.62,(.62-k*.07).toFixed(2))}});return`<div class="hole" style="--ht:2.1s;--hd:1.7s;--cy:46%"><div class="bg"></div><div class="v5pt"><svg viewBox="0 0 1000 1000">${s}</svg></div></div><div class="v5ln"><img src="cv-${code(S)}.webp" alt=""></div>${spark(20)}`}},
/* ---- a balloon rises out of the clouds ---- */
udaan:{ms:2900,end:4900,html(S){return`<div class="hole" style="--ht:1.9s;--hd:1.8s;--cy:50%"><div class="bg"></div></div><div class="v5bn"><img src="cv-${code(S)}.webp" alt=""></div>${cloud([[12,20,40,-1],[92,14,38,1],[2,62,66,-1],[98,64,66,1],[34,78,64,-1],[70,80,66,1],[50,94,86,-1],[10,98,66,-1],[92,100,70,1]],['#eaa89e','#d98894','#f2c0a2'])}`}},
/* ---- the royal elephant bows ---- */
gajr:{ms:2700,end:4800,html(S){const u=`cv-${code(S)}.webp`;return`<div class="hole" style="--ht:1.8s;--hd:1.7s;--cy:44%"><div class="bg" style="background-image:url(x-${code(S)}-1.webp)"></div></div><div class="v5el">${['v5a','v5b','v5c','v5d','v5e'].map(k=>`<img class="${k}" src="${u}" alt="">`).join('')}</div><div class="v5du">${N(9,i=>`<i style="--x:${i*12.5};--k:${i%4}"></i>`)}</div>${spark(14)}`}},
/* ---- shadow puppets ---- */
chhayan:{ms:3200,end:5200,html(S){return`<div class="v5sc"><div class="v5lm"></div><div class="v5pp l"></div><div class="v5pp r"></div></div>`}}
});
})();
