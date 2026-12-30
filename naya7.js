/* InviteMahal: openings you can touch, set seven (velvet, silk, zari). Loaded after mahal.js */
(()=>{
const M=window.MAHAL,O=M.O,$=(s,r=document)=>r.querySelector(s),cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),es=v=>v*v*(3-2*v),lp=(a,b,t)=>a+(b-a)*t;
const im=u=>{const i=new Image();i.src=u;return i};
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
/* shared: pull with a finger, or let the button do it. step(p) is called as p goes 0..1, done() once */
function pull(c,{len=.4,ms=1900,axis='y',done}){let p=0,drag=null,auto=0,fin=0;const op=()=>c.closest('#op')||document.getElementById('op');
 const set=v=>{p=cl(Math.max(p,v));if(p>=.985&&!fin){fin=1;p=1;done()}};
 setTimeout(()=>{const o=op(),b=$('#tap',o);if(!b)return;const orig=b.onclick;pull.open=orig;
  o.style.touchAction='none';o.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={y:e.clientY,x:e.clientX,p};});
  addEventListener('pointermove',e=>{if(drag&&!auto){const d=axis==='u'?(drag.y-e.clientY)/(innerHeight*len):axis==='x'?Math.abs(e.clientX-drag.x)/(innerWidth*len):(e.clientY-drag.y)/(innerHeight*len);if(d>0)set(drag.p+d)}},{passive:true});
  addEventListener('pointerup',()=>{drag=null});addEventListener('pointercancel',()=>{drag=null});
  b.onclick=()=>{if(auto||fin)return;auto=1;o.classList.add('kh');const s=p,t0=performance.now(),D=ms*(1-s);const f=t=>{const q=cl((t-t0)/D);set(s+(1-s)*(q<.5?2*q*q:1-Math.pow(-2*q+2,2)/2));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
  if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)b.onclick=orig},0);
 return{get p(){return p},get held(){return!!drag||!!auto}}}
const fit=c=>{const d=Math.min(2,devicePixelRatio||1);c.width=innerWidth*d;c.height=innerHeight*d;return d};
const dust=(g,W,H,t,D,L)=>{for(const s of L){const a=(Math.sin(t*1.3+s.k*9)+1)/2;g.globalAlpha=a*.75;g.fillStyle='#ffe3a0';g.beginPath();g.arc((s.x+Math.sin(t*.3+s.k*7)*.02)*W,((s.y-t*.012*s.z)%1+1)%1*H,s.z*1.25*D,0,7);g.fill()}g.globalAlpha=1};
const mk=n=>Array.from({length:n},()=>({x:Math.random(),y:Math.random(),k:Math.random(),z:.5+Math.random()}));

/* ---- Zari Dori: a laced velvet bodice. Pull the latkan and the ribbon runs out of the eyelets ---- */
O.dori={ms:350,end:2300,html:()=>'',live:c=>{const S=window.SHOW.dori||{},P=im(S.panel||'v8-dori.webp'),B=im(S.bow||'v8-bow.webp'),L=im(S.latkan||'v8-latkan.webp'),R=im(S.ribbon||'v8-ribbon.webp'),g=c.getContext('2d'),sp=mk(26);
 /* eyelets measured on the 525 x 1920 panel picture */
 const EX=412/525,EY=[165,431,697,963,1228,1495,1760].map(v=>v/1920);
 let D=fit(c);addEventListener('resize',()=>{D=fit(c)});let last=-1,seen=0;
 const st=pull(c,{len:.46,ms:2100,done:()=>{buzz([14,40,22]);setTimeout(()=>pull.open&&pull.open(),160)}});
 const band=(x1,y1,x2,y2,w,a=1,sh=1)=>{const l=Math.hypot(x2-x1,y2-y1);if(l<1)return;g.save();g.translate(x1,y1);g.rotate(Math.atan2(y2-y1,x2-x1));g.globalAlpha=a;if(sh){g.shadowColor='#000a';g.shadowBlur=9*D;g.shadowOffsetY=4*D}
  const iw=R.width||1024,ih=R.height||138,sw=Math.min(iw,l/w*ih);g.drawImage(R,(iw-sw)/2,0,sw,ih,0,-w/2,l,w);g.shadowColor='#0000';
  const q=g.createLinearGradient(0,0,l,0);q.addColorStop(0,'#1a0c00b0');q.addColorStop(.16,'#1a0c0000');q.addColorStop(.42,'#fff3cf38');q.addColorStop(.6,'#fff3cf00');q.addColorStop(.86,'#1a0c0000');q.addColorStop(1,'#1a0c00b0');g.fillStyle=q;g.fillRect(0,-w/2,l,w);g.restore()};
 return(t,go)=>{const W=c.width,H=c.height,p=st.p;g.clearRect(0,0,W,H);if(!P.naturalWidth||!R.naturalWidth)return;
  const o=es(cl((go-.02)/.8)),ph=Math.max(H*1.02,W*.5/ (525/1920)*1.02),pw=ph*525/1920,oy=(H-ph)/2,cx=W/2;
  /* how far apart the two halves are at height y (0..1) */
  const br=Math.sin(t*1.5)*.0016*(1-p),wob=st.held?Math.sin(t*34)*.0011:0;
  const gap=y=>{const loose=cl(p*1.18-(1-y)*0-.02),v=.5+.5*Math.cos((y-.5)*2.4);return W*(.012+br+wob+loose*.06*(.55+.45*v))};
  if(o<1){/* dark satin inside, with light growing as it loosens */
   g.globalAlpha=1-o;const q=g.createRadialGradient(cx,H*.46,0,cx,H*.46,H*.62);q.addColorStop(0,p>.02?`rgba(${lp(20,196,p)|0},${lp(34,142,p)|0},${lp(24,62,p)|0},1)`:'#142218');q.addColorStop(.5,'#0c2219');q.addColorStop(1,'#04100b');g.fillStyle=q;g.fillRect(cx-W*.3,0,W*.6,H);g.globalAlpha=1}
  /* the two velvet halves, in strips so the inner edge can curve */
  const N=48,sh=ph/N,slide=o*(pw*1.12),turn=1-.42*o;
  for(const s of[-1,1]){g.save();if(s>0){g.translate(W,0);g.scale(-1,1)}
   for(let i=0;i<N;i++){const y=(i+.5)/N,e=gap((oy+y*ph)/H)+slide*(1+.16*Math.sin(y*3+1)*o),x=cx-e-pw*turn;g.drawImage(P,0,i*P.height/N,P.width,P.height/N+1,x,oy+i*sh,pw*turn,sh+1)}
   const e0=gap(.5);const q=g.createLinearGradient(cx-pw*turn-slide-e0,0,cx-slide-e0,0);q.addColorStop(0,'#020806cc');q.addColorStop(.45,'#02080600');q.addColorStop(1,`rgba(2,8,6,${.1+.5*o})`);g.fillStyle=q;g.fillRect(cx-pw*turn-slide-e0,0,pw*turn-2*D,H);g.restore()}
  /* eyelets in screen space */
  const eL=EY.map(y=>[cx-gap((oy+y*ph)/H)-pw*(1-EX),oy+y*ph]),eR=eL.map(([x,y])=>[W-x,y]);
  const keep=EY.map((y,i)=>i).filter(i=>eL[i][1]>H*.17&&eL[i][1]<H*.54),n=keep.length;
  if(o<.98&&n>1){const w=Math.min(W*.058,H*.034),A=[],Z=[];keep.forEach((k,i)=>{A.push(i%2?eR[k]:eL[k]);Z.push(i%2?eL[k]:eR[k])});
   const tot=n-1,s0=cl((p-.12)/.86)*(tot+.02),fa=1-cl(o*2.4);
   const step=Math.floor(s0);if(step>last){if(last>=0)buzz(9);last=step}
   /* straight stitch at the top while still tied */
   if(s0<=0)band(...eL[keep[0]],...eR[keep[0]],w,fa);
   for(let i=0;i<tot;i++){for(const Q of(i%2?[Z,A]:[A,Z])){const a=Q[i],b=Q[i+1],f=cl(s0-i);if(f>=1)continue;const x=lp(a[0],b[0],f),y=lp(a[1],b[1],f);band(x,y,b[0],b[1],w,fa)}}
   /* the free ends slip loose just above where they leave */
   if(s0>0&&s0<tot){const i=Math.floor(s0),f=s0-i;for(const Q of[A,Z]){const a=Q[i],b=Q[i+1],x=lp(a[0],b[0],f),y=lp(a[1],b[1],f),d=a[0]<b[0]?-1:1;band(x,y,x+d*W*.05,y+W*(.05+.02*Math.sin(t*7)),w*.9,fa*.95)}}
   /* tails, bow, latkan */
   const k=keep[n-1],by=eL[k][1]+H*.05,fall=o*o*H*.9,pl=p*H*.2+fall,bx=cx+Math.sin(t*1.1)*W*.004;
   band(...eL[k],bx,by,w,1-o);band(...eR[k],bx,by,w,1-o);
   const loop=1-es(cl(p/.24)),ly=by+pl,sw=Math.sin(t*1.7)*.045*(1-p*.5)+(st.held?Math.sin(t*9)*.012:0);
   const lw=Math.min(W*.17,H*.1),lh=lw*839/300;
   if(pl>4){band(bx,by,bx,ly+lh*.05,w*.86,1-o*.6)}
   g.save();g.translate(bx,ly);g.rotate(sw);g.globalAlpha=1-cl(o*1.6-.6);g.shadowColor='#000b';g.shadowBlur=14*D;g.shadowOffsetX=5*D;g.shadowOffsetY=8*D;g.drawImage(L,-lw/2,lh*.0,lw,lh);g.restore();
   const bw=Math.min(W*.44,H*.25)*(.3+.7*loop),bh=bw*427/700*(.45+.55*loop);if(loop>.01||p<.3){g.save();g.translate(bx,by);g.rotate(Math.sin(t*1.1)*.012);g.globalAlpha=cl(loop*3)*(1-o);g.shadowColor='#000b';g.shadowBlur=14*D;g.shadowOffsetY=6*D;g.drawImage(B,-bw/2,-bh*.5,bw,bh);g.restore()}
   if(!st.held&&p<.04){/* a small nudge that says: pull */const q=(t%2.4)/2.4,yy=by+lh*(.78+.2*es(cl(q*1.6)));g.globalAlpha=cl(Math.sin(cl(q*1.6)*Math.PI))*.9;g.strokeStyle='#ffe9b8';g.lineWidth=2.4*D;g.lineCap='round';g.beginPath();g.moveTo(bx-9*D,yy);g.lineTo(bx,yy+9*D);g.lineTo(bx+9*D,yy);g.stroke();g.globalAlpha=1}}
  dust(g,W,H,t,D,sp)}}};

/* ---- Makhmal: a velvet envelope. Press the seal, it cracks, the four flaps fold open ---- */
O.makhmal={ms:900,end:3300,html:S=>{const v=S.velvet||'v8-lifafa.webp',s=S.seal||'v8-seal.webp';
 return`<div class="mkb" style="--v:url(${v})"></div><div class="mk" style="--v:url(${v})"><div class="mki"></div>${['b','l','r','t'].map(k=>`<div class="mf ${k}"><i></i></div>`).join('')}<button class="ms" type="button" aria-label="${S.btn}"><b style="background-image:url(${s})"></b><b style="background-image:url(${s})"></b><em></em></button></div>`}};
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('.ms');if(m){buzz([10,30,18]);const b=document.getElementById('tap');b&&b.click()}});
const css=document.createElement('style');css.textContent=`
#op.makhmal{perspective:1500px;background:none}
.mkb{position:absolute;inset:-40px;background:#2a0712 var(--v) 50%/cover;filter:blur(18px) brightness(.45);transition:opacity .9s .5s}.makhmal.go .mkb{opacity:0}
.mk{position:absolute;inset:0;margin:auto;width:min(100vw,62svh);height:100svh;transform-style:preserve-3d;animation:mkb 6s ease-in-out infinite alternate}@keyframes mkb{to{transform:scale(1.012)}}
.mki{position:absolute;inset:0;background:radial-gradient(60% 40% at 50% 50%,#6e1f2c,#2a0712 80%);transition:opacity .7s .9s}.makhmal.go .mki{opacity:0}
.mf{position:absolute;inset:0;transform-style:preserve-3d;filter:drop-shadow(0 6px 9px #0009);will-change:transform}
.mf i{position:absolute;inset:0;background:var(--v) 50%/100% 100%}
.mf.t i{clip-path:polygon(-1% -1%,101% -1%,51% 50.6%,49% 50.6%)}.mf.b i{clip-path:polygon(-1% 101%,101% 101%,50.8% 49.4%,49.2% 49.4%)}
.mf.l i{clip-path:polygon(-1% -1%,50.8% 49.6%,50.8% 50.4%,-1% 101%)}.mf.r i{clip-path:polygon(101% -1%,49.2% 49.6%,49.2% 50.4%,101% 101%)}
.mf.t{transform-origin:50% 0}.mf.b{transform-origin:50% 100%}.mf.l{transform-origin:0 50%}.mf.r{transform-origin:100% 50%}
.makhmal.go .mf{animation:.95s cubic-bezier(.5,0,.3,1) forwards}
.makhmal.go .mf.t{animation-name:mft;animation-delay:.42s}.makhmal.go .mf.l{animation-name:mfl;animation-delay:.92s}.makhmal.go .mf.r{animation-name:mfr;animation-delay:1.02s}.makhmal.go .mf.b{animation-name:mfb;animation-delay:1.5s}
@keyframes mft{0%{transform:none}65%{opacity:1}100%{transform:rotateX(112deg);filter:brightness(.35);opacity:0}}@keyframes mfb{65%{opacity:1}100%{transform:rotateX(-112deg);filter:brightness(.35);opacity:0}}
@keyframes mfl{65%{opacity:1}100%{transform:rotateY(-112deg);filter:brightness(.35);opacity:0}}@keyframes mfr{65%{opacity:1}100%{transform:rotateY(112deg);filter:brightness(.35);opacity:0}}
.ms{--w:min(37vw,21svh);position:absolute;z-index:3;left:50%;top:50%;width:var(--w);height:var(--w);margin:calc(var(--w)/-2);padding:0;border:0;background:none;cursor:pointer;filter:drop-shadow(0 9px 12px #000b);animation:msb 2.6s ease-in-out infinite}.ms:active{scale:.95}
@keyframes msb{50%{transform:scale(1.035)}}
.ms b{position:absolute;inset:0;background:50%/100% 100% no-repeat}.ms b:nth-child(1){clip-path:polygon(0 0,54% 0,46% 14%,55% 28%,44% 43%,56% 58%,45% 74%,52% 88%,47% 100%,0 100%)}.ms b:nth-child(2){clip-path:polygon(54% 0,100% 0,100% 100%,47% 100%,52% 88%,45% 74%,56% 58%,44% 43%,55% 28%,46% 14%)}
.ms em{position:absolute;inset:16%;border-radius:50%;overflow:hidden;opacity:.75}.ms em:after{content:"";position:absolute;inset:-20%;background:linear-gradient(115deg,#fff0 42%,#fffbe0b0 50%,#fff0 58%);background-size:260% 100%;animation:mse 3.6s ease-in-out infinite}@keyframes mse{0%,45%{background-position:130% 0}85%,100%{background-position:-60% 0}}
.makhmal.go .ms{animation:none;pointer-events:none}.makhmal.go .ms em{display:none}.makhmal.go .ms b{animation:msl .95s .05s cubic-bezier(.45,0,.8,.6) forwards}.makhmal.go .ms b:nth-child(2){animation-name:msr}
@keyframes msl{22%{transform:translate(-5%,1%) rotate(-4deg)}100%{transform:translate(-70%,190%) rotate(-58deg);opacity:0}}@keyframes msr{22%{transform:translate(5%,0) rotate(4deg)}100%{transform:translate(74%,175%) rotate(64deg);opacity:0}}
.makhmal .hd,.makhmal .ask p{background:none!important;box-shadow:none!important}.makhmal .ask{transition:opacity .2s}
`;document.head.append(css);

/* ---- Zip: royal brocade closed by a gold zip. Pull the slider down and the couple shows through ---- */
O.zip7={ms:250,end:1900,html:()=>'',live:c=>{const S=window.SHOW,P=im(S.zip||'v8-zip.webp'),P2=im(S.zip2||'v8-zip2.webp'),OV=18/765,L=im(S.slider||'v8-slider.webp'),g=c.getContext('2d'),sp=mk(24);let D=fit(c);addEventListener('resize',()=>{D=fit(c)});let last=0;
 const st=pull(c,{len:.6,ms:2000,done:()=>{buzz([12,30,20]);setTimeout(()=>pull.open&&pull.open(),60)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!P.naturalWidth||!P2.naturalWidth)return;const r=P.width/(1+OV)/P.height,ph=Math.max(H*1.01,W*.5/r*1.01),pw=ph*r,oy=(H-ph)/2,cx=W/2,o=es(cl(go/.85)),p=st.p,y0=H*.2,sy=lp(y0,H*1.06,p);
  const st2=Math.floor(p*26);if(st2!==last){last=st2;if(st2%2)buzz(5)}
  const N=220,sh=ph/N,base=H*.05;
  const gap=y=>{const d=sy-H*.018-y;if(d<=0)return 0;const u=d/H;return W*(.030*(1-Math.exp(-d/(H*.02)))+.46*Math.pow(u,1.25)*(1+.5*p))+Math.sin(t*2+y/H*5)*W*.0025*cl(u*4)};
  for(const s of[-1,1]){g.save();if(s>0){g.translate(W,0);g.scale(-1,1)}
   for(let i=0;i<N;i++){const y=oy+(i+.5)*sh,e=gap(y)+o*pw*1.1,k=1-cl(e/(pw*2.6))*.55;g.drawImage(s>0?P2:P,0,i*P.height/N,P.width,P.height/N+1.2,cx-e-pw*k,y-sh/2,pw*k*(1+OV),sh+1.2);
    if(e>1){const a=cl(e/(W*.12)),q=g.createLinearGradient(cx-e-W*.16,0,cx-e,0);q.addColorStop(0,'#02061800');q.addColorStop(.55,`rgba(2,6,24,${.34*a})`);q.addColorStop(.8,`rgba(255,240,205,${.13*a})`);q.addColorStop(1,`rgba(2,6,24,${.5*a})`);g.fillStyle=q;g.fillRect(cx-e-W*.16,y-sh/2,W*.16,sh+.6)}}
   g.restore()}
  if(o<1&&L.naturalWidth){const lw=Math.min(W*.2,H*.115),lh=lw*L.height/L.width;g.save();g.translate(cx,sy);g.rotate(Math.sin(t*2)*.03+(st.held?Math.sin(t*15)*.012:0));g.shadowColor='#000c';g.shadowBlur=14*D;g.shadowOffsetX=4*D;g.shadowOffsetY=8*D;g.globalAlpha=1-o;g.drawImage(L,-lw/2,-lw*.2,lw,lh);g.restore();
   if(!st.held&&p<.04){const q=(t%2.4)/2.4,yy=sy+lh*(.86+.16*es(cl(q*1.6)));g.globalAlpha=cl(Math.sin(cl(q*1.6)*Math.PI))*.95;g.strokeStyle='#ffe9b8';g.lineWidth=2.4*D;g.lineCap='round';g.beginPath();g.moveTo(cx-9*D,yy);g.lineTo(cx,yy+9*D);g.lineTo(cx+9*D,yy);g.stroke();g.globalAlpha=1}}
  dust(g,W,H,t,D,sp)}}};

/* ---- Kiwad: carved teak doors with brass rings. Knock, light comes through the seam, the leaves swing open ---- */
O.kiwad7={ms:1300,end:3500,html:S=>`<div class="kwb"></div><div class="kw"><div class="kwl"></div><button class="kd l" type="button" tabindex="-1" aria-hidden="true"><i></i></button><button class="kd r" type="button" tabindex="-1" aria-hidden="true"><i></i></button></div>`};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.kd')){buzz([18,60,18]);const b=document.getElementById('tap');b&&b.click()}});
/* ---- Parda: heavy velvet curtains. Drag them apart, they gather in real folds ---- */
O.parda7={ms:250,end:1900,html:()=>'',live:c=>{const S=window.SHOW,P=im(S.curtain||'v8-parda.webp'),P2=im(S.curtain2||'v8-parda2.webp'),g=c.getContext('2d'),sp=mk(30);let D=fit(c);addEventListener('resize',()=>{D=fit(c)});
 const st=pull(c,{axis:'x',len:.5,ms:2300,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),40)}});let v=0,pp=0;
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!P.naturalWidth||!P2.naturalWidth)return;const p=st.p;v=lp(v,p-pp,.12);pp=p;const o=es(cl(go)),C=30,R=22,rh=H/R,half=W/2,ph=Math.max(H,half*P.height/P.width),sx0=Math.max(0,P.width-half*P.height/ph),sw=P.width-sx0,oy=(H-ph)/2;
  for(const s of[-1,1]){g.save();if(s>0){g.translate(W,0);g.scale(-1,1)}const I=s>0?P2:P;
   for(let r=0;r<R;r++){const yn=(r+.5)/R,lag=cl(p-v*2.6*Math.pow(yn,1.4)),k=.9*es(lag)+o*.3,wd=half*(1-Math.min(k,.9))-o*half*.25,sh=I.height/R*(H/ph);
    for(let i=0;i<C;i++){const u0=i/C,u1=(i+1)/C,am=Math.min(1,p*1.6),f=u=>u*wd+Math.sin(u*34+yn*.8+t*1.1)*W*.004*(.35+am)*(.3+u),x0=f(u0),x1=f(u1);
     g.drawImage(I,sx0+sw*u0,(-oy+r*rh)/ph*I.height,sw/C,sh,x0,r*rh,x1-x0+1.4,rh+1);
     const b=Math.sin(u0*34+yn*.8+t*1.1+.9);const a=b*.30*am+Math.sin(u0*11+t*.7)*.05;g.fillStyle=a>0?`rgba(255,215,225,${a*.42})`:`rgba(10,0,8,${-a*1.5})`;g.fillRect(x0,r*rh,x1-x0+1.2,rh+.6)}
    if(p>.01){const e=wd,q=g.createLinearGradient(e,0,e+W*.09,0);q.addColorStop(0,`rgba(0,0,0,${.5*(1-o)})`);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(e,r*rh,W*.09,rh+.6)}}
   g.restore()}
  if(!st.held&&p<.03){const q=(t%2.6)/2.6,d=es(cl(q*1.6))*W*.07;g.globalAlpha=cl(Math.sin(cl(q*1.6)*Math.PI))*.9;g.strokeStyle='#ffe9b8';g.lineWidth=2.6*D;g.lineCap='round';for(const s of[-1,1]){const x=W/2+s*(W*.05+d),y=H*.56;g.beginPath();g.moveTo(x-s*8*D,y-9*D);g.lineTo(x,y);g.lineTo(x-s*8*D,y+9*D);g.stroke()}g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};
const css3=document.createElement('style');css3.textContent=`
#op.kiwad7{perspective:1300px;background:none}.kwb{position:absolute;inset:0;background:#140a04;transition:opacity .8s .9s}.kiwad7.go .kwb{opacity:0}
.kw{position:absolute;inset:0;margin:auto;width:min(100vw,64svh);height:100svh;transform-style:preserve-3d}
.kwl{position:absolute;left:50%;top:0;width:3px;height:100%;margin-left:4px;background:#ffd98a;box-shadow:0 0 18px 7px #ffb84a,0 0 90px 30px #ff9a2a88;opacity:.25;animation:kwl 2.4s ease-in-out infinite alternate}@keyframes kwl{to{opacity:.6}}.kiwad7.go .kwl{animation:kwg 1.9s forwards}@keyframes kwg{26%{opacity:1;width:3px}48%{opacity:.5}100%{opacity:0;width:90%;margin-left:-45%}}
.kd{position:absolute;top:0;height:100%;padding:0;border:0;cursor:pointer;background:var(--kl) 0 0/100% 100%;backface-visibility:hidden}.kd.l{left:0;width:52.6%;transform-origin:0 50%}.kd.r{right:0;width:47.5%;transform-origin:100% 50%;background-image:var(--kr)}
.kiwad7{--kl:url(v8-kl.webp);--kr:url(v8-kr.webp)}
.kd i{position:absolute;inset:0;background:linear-gradient(90deg,#0009,#0000 40%);opacity:0}
.kiwad7.go .kd.l{animation:kdl 2.2s .45s cubic-bezier(.45,0,.25,1) forwards}.kiwad7.go .kd.r{animation:kdr 2.2s .45s cubic-bezier(.45,0,.25,1) forwards}.kiwad7.go .kd i{animation:kdi 1.6s .5s forwards}
@keyframes kdl{8%{transform:rotateY(3deg)}14%{transform:rotateY(2deg)}100%{transform:rotateY(102deg)}}@keyframes kdr{8%{transform:rotateY(-3deg)}14%{transform:rotateY(-2deg)}100%{transform:rotateY(-102deg)}}@keyframes kdi{to{opacity:1}}
.kiwad7 .hd,.kiwad7 .ask p,.parda7 .hd,.parda7 .ask p{background:radial-gradient(closest-side,#120803e6,#12080399 60%,#12080300)!important;box-shadow:none!important;padding:12px 40px!important}
`;document.head.append(css3);

/* ---- Mandir: swipe up and the couple climbs the steps, the camera follows them through the doorway into the light ---- */
O.mandir7={ms:120,end:1500,html:()=>'',live:c=>{const S=window.SHOW,T=im(S.temple||'v8-mandir.webp'),J=im(S.jodi||'v8-jodi.webp'),F=im(S.frame||'v8-toran.webp'),g=c.getContext('2d'),pt=Array.from({length:26},()=>({x:Math.random(),y:Math.random(),k:Math.random(),z:.5+Math.random()})),sp=mk(20);let D=fit(c);addEventListener('resize',()=>{D=fit(c)});
 const st=pull(c,{axis:'u',len:.8,ms:4600,done:()=>{setTimeout(()=>pull.open&&pull.open(),30)}});let v=0;
 const DX=.4985,DY=.548;
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!T.naturalWidth||!J.naturalWidth)return;v=lp(v,st.p,st.held?.16:.3);const p=v,q=es(p),z=1+7.2*Math.pow(q,2.1),r=T.width/T.height;let ih=H*1.02,iw=ih*r;if(iw<W*1.02){iw=W*1.02;ih=iw/r}
  const cxS=lp(W*.5,W*.5,q),bx=(W-iw)/2,by=H-ih,dx=bx+iw*DX,dy=by+ih*DY,ty=lp(dy,H*.5,q),X=u=>W*.5+(bx+iw*u-dx)*z+(dx-W*.5)*(1-q),Y=u=>ty+(by+ih*u-dy)*z,o=es(cl(go));
  g.globalAlpha=1-o;g.imageSmoothingQuality='high';g.drawImage(T,X(0),Y(0),iw*z,ih*z);
  const gl=.25+.75*Math.pow(q,1.4),gr=(iw*.07+Math.sin(t*3)*iw*.004)*z*(1+q*.9),gx=X(DX),gy=Y(DY-.004);let G=g.createRadialGradient(gx,gy,0,gx,gy,gr*2.1);G.addColorStop(0,`rgba(255,236,176,${.75*gl})`);G.addColorStop(.35,`rgba(255,190,84,${.42*gl})`);G.addColorStop(1,'rgba(255,170,60,0)');g.fillStyle=G;g.fillRect(0,0,W,H);
  /* the couple, in the world of the picture */
  const w=es(cl(p/.93)),fy=lp(1.0,.605,Math.pow(w,.8)),hh=lp(.40,.047,Math.pow(w,.62))*ih*z,ww=hh*J.width/J.height,mv=cl(st.held||p>.01?1:0)*(1-cl((p-.9)/.08)),ph=p*46,fx=X(lp(.5,DX,w))+Math.sin(ph*.5)*ww*.012*mv,yy=Y(fy)-Math.abs(Math.sin(ph))*hh*.010*mv+hh*.005;
  g.save();g.translate(fx,yy);g.rotate(Math.sin(ph*.5)*.012*mv+Math.sin(t*1.2)*.0025);G=g.createRadialGradient(0,0,0,0,0,ww*.62);G.addColorStop(0,'rgba(20,8,0,.6)');G.addColorStop(1,'rgba(20,8,0,0)');g.save();g.scale(1,.13);g.fillStyle=G;g.beginPath();g.arc(0,0,ww*.62,0,7);g.fill();g.restore();g.globalAlpha=(1-o)*(1-cl((p-.9)/.08));g.drawImage(J,-ww/2,-hh*.985,ww,hh);g.restore();
  /* garlands and bells pass over the head of the camera */
  if(F.naturalWidth){const s=1+q*2.4,fw=Math.max(W*1.04,H*.62)*s,fh=fw*F.height/F.width,a=1-cl((p-.28)/.3);if(a>0){g.save();g.globalAlpha=a*(1-o);g.translate(W/2,-H*.012-q*H*.35);g.rotate(Math.sin(t*.9)*.004);g.drawImage(F,-fw/2,0,fw,fh);g.restore()}}
  g.globalAlpha=1;
  for(const s of pt){const k=(s.y+t*.05*s.z)%1,x=((s.x+Math.sin(t*.6+s.k*9)*.03)-.5)*(1+q*1.5)*W+W/2,y=k*H*1.1-H*.05,a=t*1.4*s.z+s.k*9;g.save();g.translate(x,y);g.rotate(a);g.scale(1,Math.cos(a*1.3));g.globalAlpha=(1-o)*.92;g.fillStyle=['#ff9a1f','#ffbe32','#e4344a','#ffd766'][s.k*4|0];g.beginPath();g.ellipse(0,0,6.2*s.z*D,3.8*s.z*D,0,0,7);g.fill();g.restore()}
  const fl=es(cl((p-.72)/.28));if(fl>0){g.globalAlpha=fl*(1-o);G=g.createRadialGradient(W/2,H*.5,0,W/2,H*.5,H*.8);G.addColorStop(0,'#fff6d8');G.addColorStop(.5,'#ffd98a');G.addColorStop(1,'#e59a34');g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=1}
  if(!st.held&&p<.02){const u=(t%2.4)/2.4,yy2=H*.735-es(cl(u*1.6))*H*.035;g.globalAlpha=cl(Math.sin(cl(u*1.6)*Math.PI))*.95;g.strokeStyle='#fff';g.shadowColor='#0009';g.shadowBlur=8*D;g.lineWidth=2.8*D;g.lineCap='round';g.beginPath();g.moveTo(W/2-10*D,yy2);g.lineTo(W/2,yy2-10*D);g.lineTo(W/2+10*D,yy2);g.stroke();g.shadowBlur=0;g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};

/* ---- Moti: a velvet bodice closed with pearl buttons. Run a finger down, each pearl pops off, the front opens ---- */
O.moti7={ms:250,end:1900,html:()=>'',live:c=>{const S=window.SHOW,P=im(S.moti||'v8-moti.webp'),P2=im(S.moti2||'v8-moti2.webp'),B=im(S.button||'v8-pearl.webp'),g=c.getContext('2d'),sp=mk(30),BY=[70,145,218,295,368,442,518].map(v=>v/587),off=BY.map(()=>0);let D=fit(c);addEventListener('resize',()=>{D=fit(c)});let v=0,n0=0;
 const st=pull(c,{len:.56,ms:2300,done:()=>{setTimeout(()=>pull.open&&pull.open(),260)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!P.naturalWidth||!P2.naturalWidth||!B.naturalWidth)return;const r=P.width/P.height,ph=Math.max(H*1.01,W*.5/r*1.01),pw=ph*r,oy=(H-ph)/2,cx=W/2,o=es(cl(go/.85));
  const ys=BY.map(y=>oy+y*ph),nOpen=Math.min(BY.length,Math.floor(st.p*(BY.length+.25)));for(let i=0;i<nOpen;i++)if(!off[i]){off[i]=t;buzz(12)}
  v=lp(v,nOpen/BY.length,.13);const last=v*BY.length,li=Math.min(BY.length-1,Math.floor(last)),yA=li>0?ys[li-1]:-H*.05,yB=ys[li],sy=v<=.001?-H*.02:(nOpen>=BY.length&&v>.93?lp(yB,H*1.1,cl((v-.93)/.06)):lp(yA,yB,last-Math.floor(last))+H*.02);
  const N=220,sh=ph/N,gap=y=>{const d=sy-y;if(d<=0)return 0;const u=d/H;return W*(.018*(1-Math.exp(-d/(H*.03)))+.36*Math.pow(u,1.2)*(1+.5*v))+Math.sin(t*1.8+y/H*5)*W*.002*cl(u*4)};
  for(const s of[1,-1]){g.save();if(s>0){g.translate(W,0);g.scale(-1,1)}const I=s>0?P2:P;
   for(let i=0;i<N;i++){const y=oy+(i+.5)*sh,e=gap(y)+o*pw*1.1,k=1-cl(e/(pw*2.6))*.55;g.drawImage(I,0,i*I.height/N,I.width,I.height/N+1.2,cx-e-pw*k,y-sh/2,pw*k+.6,sh+1.2);
    if(e>1){const a=cl(e/(W*.12)),q=g.createLinearGradient(cx-e-W*.16,0,cx-e,0);q.addColorStop(0,'#01030c00');q.addColorStop(.6,`rgba(1,3,12,${.36*a})`);q.addColorStop(.84,`rgba(220,230,255,${.13*a})`);q.addColorStop(1,`rgba(1,3,12,${.55*a})`);g.fillStyle=q;g.fillRect(cx-e-W*.16,y-sh/2,W*.16,sh+.6)}}
   g.restore()}
  const d=Math.min(W*.165,H*.082);BY.forEach((_,i)=>{const a=off[i]?t-off[i]:0;let x=cx+W*.012,y=ys[i],ro=0,al=1,sc=1;if(a){const s=i%2?1:-1;x+=s*W*(.32*a+.05*Math.sin(a*3));y+=H*(-.34*a+1.35*a*a);ro=s*a*6;sc=1+a*.25;al=1-cl((a-1)/.35)}else{const u=(t*.5+i*.12)%1;sc=1+.018*Math.sin(t*2+i)}
   if(al<=0||y>H*1.2)return;g.save();g.translate(x,y);g.rotate(ro);g.scale(sc*(a?Math.max(.25,Math.abs(Math.cos(a*5))):1),sc);g.globalAlpha=al*(1-o);g.shadowColor='#000c';g.shadowBlur=12*D;g.shadowOffsetX=4*D;g.shadowOffsetY=7*D;g.drawImage(B,-d/2,-d/2,d,d);g.shadowColor='#0000';
   if(!a){const f=(t*.42+i*.1)%1.6;if(f<.5){g.globalCompositeOperation='lighter';g.globalAlpha=.5*Math.sin(f*Math.PI*2);g.fillStyle='#fff';g.beginPath();g.ellipse(-d*.1,-d*.12,d*.1,d*.05,-.6,0,7);g.fill()}}g.restore()});
  if(!st.held&&st.p<.02){const q=(t%2.4)/2.4,yy=lp(ys[1],ys[4],es(cl(q*1.5)));g.globalAlpha=cl(Math.sin(cl(q*1.5)*Math.PI))*.55;const G=g.createRadialGradient(cx,yy,0,cx,yy,W*.11);G.addColorStop(0,'#fff8e2');G.addColorStop(1,'#fff8e200');g.fillStyle=G;g.fillRect(cx-W*.12,yy-W*.12,W*.24,W*.24);g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};

/* ---- Dhol: five beats on the drum, the phulkari cloth shakes and flies apart ---- */
const AC=()=>{const A=window.AudioContext||window.webkitAudioContext;return AC.c||(AC.c=A?new A():null)};
const thap=(n=0)=>{try{const a=AC();if(!a)return;a.resume&&a.resume();const t=a.currentTime,o=a.createOscillator(),v=a.createGain();o.frequency.setValueAtTime(n%2?210:120,t);o.frequency.exponentialRampToValueAtTime(n%2?120:48,t+.18);v.gain.setValueAtTime(.9,t);v.gain.exponentialRampToValueAtTime(.001,t+.42);o.connect(v).connect(a.destination);o.start(t);o.stop(t+.45);const b=a.createBuffer(1,a.sampleRate*.06|0,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);const s=a.createBufferSource(),q=a.createGain();q.gain.value=.45;s.buffer=b;s.connect(q).connect(a.destination);s.start(t)}catch(e){}};
O.dhol7={ms:250,end:2100,html:()=>'',live:c=>{const S=window.SHOW,P=im(S.cloth||'v8-phulkari.webp'),B=im(S.dhol||'v8-dhol.webp'),g=c.getContext('2d'),sp=mk(24),N=S.beats||5;let D=fit(c),n=0,last=-9,fin=0,now=0,px=.5,auto=0;addEventListener('resize',()=>{D=fit(c)});const pom=[];
 const hit=()=>{if(fin)return;n++;last=now;thap(n);buzz(n>=N?[30,30,60]:22);for(let i=0;i<9;i++){const a=Math.random()*6.28;pom.push({a,v:.35+Math.random()*.5,t:now,h:[45,20,330,140,190][i%5],r:Math.random()})}if(n>=N){fin=1;setTimeout(()=>orig&&orig(),330)}};let orig=null;
 setTimeout(()=>{const o=document.getElementById('op'),b=$('#tap',o);if(!b)return;orig=b.onclick;o.style.touchAction='manipulation';o.addEventListener('pointerdown',e=>{if(e.target.closest('button')||auto)return;px=e.clientX/innerWidth;hit()});
  b.onclick=()=>{if(auto||fin)return;auto=1;o.classList.add('kh');const T=[0,300,600,750,1050].slice(0,N-n);T.forEach(t=>setTimeout(hit,t))};
  if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)b.onclick=orig},0);
 return(t,go)=>{now=t;const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!P.naturalWidth||!B.naturalWidth)return;const a=t-last,o=es(cl(go/.9)),k=Math.exp(-a*6)*Math.cos(a*34),cx=W/2,cy=H*.5,R=Math.min(W*.46,H*.27);
  const ph=Math.max(H*1.03,W/P.width*P.height*1.03),pw=ph*P.width/P.height,M=60;
  for(const s of[-1,1]){g.save();g.translate(cx,0);if(s>0)g.scale(-1,1);const e0=o*W*.75;
   for(let i=0;i<M;i++){const y=i*H/M,yn=(i+.5)/M,ry=(yn-.5)*H,w1=Math.sin(a*26-Math.abs(ry)/H*14)*Math.exp(-a*3.4)*W*.02,ed=o>0?e0*(1+.35*Math.sin(yn*5+t*3))+0:0,sq=1-o*.35;
    g.drawImage(P,s>0?P.width/2:0,((y+(ph-H)/2)/ph)*P.height,P.width/2,P.height/M*(H/ph)+1,-pw/2*sq-ed+w1*(s>0?-1:1)*0-w1,y,pw/2*sq+w1+.6,H/M+1);
    const sh=Math.sin(yn*9+t*.8)*.05+(w1/W)*7;g.fillStyle=sh>0?`rgba(255,230,190,${sh*.6})`:`rgba(20,0,8,${-sh*1.3})`;g.fillRect(-pw/2-ed,y,pw/2*sq+.6,H/M+.6);
    if(o>0){const q=g.createLinearGradient(-ed-W*.12,0,-ed,0);q.addColorStop(0,'#1a000800');q.addColorStop(1,'#1a0008aa');g.fillStyle=q;g.fillRect(-ed-W*.12,y,W*.12,H/M+.6)}}
   g.restore()}
  const V=g.createRadialGradient(cx,cy,R*.7,cx,cy,H*.62);V.addColorStop(0,'#14000400');V.addColorStop(1,'#140004c0');g.globalAlpha=1-o;g.fillStyle=V;g.fillRect(0,0,W,H);g.globalAlpha=1;
  for(let i=0;i<3;i++){const q=a*1.5-i*.12;if(q>0&&q<1){g.globalAlpha=(1-q)*.5*(1-o);g.strokeStyle='#ffe6b0';g.lineWidth=(1-q)*9*D;g.beginPath();g.arc(cx,cy,R*(1+q*1.5),0,7);g.stroke()}}g.globalAlpha=1;
  g.save();g.translate(cx,cy+o*o*H*1.1);g.rotate(k*.03+o*.9);const z=1+k*.05+(a>1.2?.012*Math.sin(t*5):0);g.scale(z*(1+.02*k),z);const bw=R*2.35,bh=bw*B.height/B.width;g.shadowColor='#000d';g.shadowBlur=34*D;g.shadowOffsetY=20*D;g.drawImage(B,-bw/2,-bh/2,bw,bh);g.shadowColor='#0000';
  if(a<.5){const G=g.createRadialGradient(0,0,0,0,0,R*.86);G.addColorStop(0,`rgba(90,40,0,${.38*Math.exp(-a*7)})`);G.addColorStop(1,'rgba(90,40,0,0)');g.fillStyle=G;g.beginPath();g.arc(0,-R*.03,R*.86,0,7);g.fill()}
  for(let i=0;i<N;i++){const x=(i-(N-1)/2)*R*.2,y=R*.42;g.beginPath();g.arc(x,y,R*.045,0,7);g.fillStyle=i<n?'#a3142c':'#a3142c2e';g.fill()}
  if(!n&&!auto){const q=(t%1.5)/1.5;g.globalAlpha=(1-q)*.6;g.strokeStyle='#a3142c';g.lineWidth=3*D;g.beginPath();g.arc(0,-R*.03,R*(.12+q*.5),0,7);g.stroke();g.globalAlpha=1}
  g.restore();
  for(const p of pom){const q=t-p.t;if(q>1.6)continue;const r=R*(1.0+p.v*2.4*(1-Math.exp(-q*3))),x=cx+Math.cos(p.a)*r,y=cy+Math.sin(p.a)*r+H*.35*q*q;g.globalAlpha=cl(1.6-q);g.fillStyle=`hsl(${p.h} 88% ${48+p.r*14}%)`;g.save();g.translate(x,y);g.rotate(q*6*(p.r-.5)*4);g.fillRect(-5*D,-2.4*D,10*D,4.8*D);g.restore()}g.globalAlpha=1;
  dust(g,W,H,t,D,sp)}}};

/* ---- Sehra: a curtain of jasmine strings. Part it with a finger, every string swings on its own ---- */
O.sehra7={ms:200,end:2000,html:()=>'',live:c=>{const S=window.SHOW,L=im(S.lari||'v8-lari.webp'),g=c.getContext('2d'),sp=mk(30),n=S.laris||17,A=[];for(let l=0;l<2;l++)for(let i=0;i<n;i++)A.push({l,b:(i+.5+(l?.5:0))/n,o:Math.random(),a:0,v:0,px:0});let D=fit(c),ptr=null,wind=0;addEventListener('resize',()=>{D=fit(c)});
 addEventListener('pointermove',e=>{if(e.target&&e.target.closest&&!e.target.closest('#op'))return;const x=e.clientX/innerWidth,y=e.clientY/innerHeight;ptr={x,y,d:ptr?x-ptr.x:0,t:performance.now()}},{passive:true});
 const st=pull(c,{axis:'x',len:.5,ms:2500,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),60)}});let pp=0;
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!L.naturalWidth)return;const p=st.p,o=es(cl(go));wind=Math.sin(t*.7)*.5+Math.sin(t*1.9)*.25;
  const V=g.createLinearGradient(0,0,0,H);V.addColorStop(0,S.dim||'#04081acc');V.addColorStop(1,S.dim2||'#04081a88');g.globalAlpha=(1-p*.75)*(1-o);g.fillStyle=V;g.fillRect(0,0,W,H);g.globalAlpha=1;
  const lh=H*1.04,lw=lh*L.width/L.height,SG=26,dp=p-pp;pp=p;
  for(const s of A){const side=s.b<.5?-1:1,near=1-Math.abs(s.b-.5)*2,tg=side*es(p)*(.62*near+.14)*.92;let f=(tg-s.a)*34-s.v*5.2+wind*.05*(.6+s.o);if(ptr&&performance.now()-ptr.t<90&&!st.done){const dx=s.b+s.a*.6-ptr.x;f+=ptr.d*60*Math.exp(-dx*dx*160)}s.v+=f/60;s.a+=s.v/60}
  if(ptr)ptr.d*=.6;
  A.sort((a,b)=>a.l-b.l);for(const s of A){const far=!s.l,z=far?.86:1.06,top=s.b*W+((s.b<.5?-1:1)*o*W*.8)+((s.b-.5)*2)*es(p)*W*.10,am=s.a*W;g.globalAlpha=(far?.8:1)*(1-o*.6);
   const X=y=>top+am*Math.sin(Math.min(1,y*1.12)*1.45)+Math.sin(t*1.5+s.o*20+y*3)*W*.004*y;
   if(!far){g.shadowColor='#0009';g.shadowBlur=7*D;g.shadowOffsetX=5*D;g.shadowOffsetY=5*D}
   let x0=X(0),y0=-H*.03;const len=lh*(far?.9:1)*(.9+.12*s.o)/SG;for(let i=0;i<SG;i++){const yn=(i+1)/SG,x1=X(yn),dx=x1-x0,dy=Math.sqrt(Math.max(1,len*len-dx*dx)),an=Math.atan2(-dx,dy);g.save();g.translate(x0,y0);g.rotate(an);g.drawImage(L,0,i*L.height/SG,L.width,L.height/SG+1,-lw*z/2,0,lw*z,len+1.2);g.restore();x0=x1;y0+=dy}
   g.shadowColor='#0000';g.globalAlpha=1}
  if(!st.held&&p<.03){const q=(t%2.6)/2.6,d=es(cl(q*1.6))*W*.07;g.globalAlpha=cl(Math.sin(cl(q*1.6)*Math.PI))*.95;g.strokeStyle='#fff';g.shadowColor='#000';g.shadowBlur=8*D;g.lineWidth=3*D;g.lineCap='round';for(const s of[-1,1]){const x=W/2+s*(W*.05+d),y=H*.56;g.beginPath();g.moveTo(x-s*8*D,y-9*D);g.lineTo(x,y);g.lineTo(x-s*8*D,y+9*D);g.stroke()}g.globalAlpha=1;g.shadowColor='#0000'}
  dust(g,W,H,t,D,sp)}}};

/* ---- Phool chadar: the card lies under fresh flowers. Brush them away ---- */
O.phool7={ms:200,end:1900,html:()=>'',live:c=>{const S=window.SHOW,F=(S.phool||['v8-f1.webp','v8-f2.webp','v8-f3.webp','v8-f4.webp','v8-f5.webp','v8-f6.webp']).map(im),g=c.getContext('2d'),sp=mk(20);let D=fit(c),A=null,gone=0,orig=null,fin=0,auto=0,now=0,lx=null;const mkA=()=>{const W=innerWidth,H=innerHeight,s=Math.max(44,Math.min(W,560)*.155),R=[];let k=0;for(let l=0;l<2;l++)for(let y=-s*.4+(l*s*.4);y<H+s*.6;y+=s*.62){k++;for(let x=(k%2?-.2:.2)*s;x<W+s*.6;x+=s*.74)R.push({x:x+(Math.random()-.5)*s*.28,y:y+(Math.random()-.5)*s*.28,r:s*(.92+Math.random()*.4),a:Math.random()*6.28,f:Math.random()*F.length|0,z:l,vx:0,vy:0,va:0,g:0})}return R.sort((a,b)=>a.z-b.z||a.r-b.r)};A=mkA();addEventListener('resize',()=>{D=fit(c);if(!gone)A=mkA()});
 const go1=(f,ax,ay)=>{if(f.g)return;f.g=now||.001;gone++;f.vx=ax+(Math.random()-.5)*160;f.vy=ay-80-Math.random()*220;f.va=(Math.random()-.5)*9};
 const swipe=(x,y,dx,dy,R)=>{let q=0;for(const f of A)if(!f.g&&Math.hypot(f.x-x,f.y-y)<R){go1(f,dx*9,dy*9);q++}if(q)buzz(6);if(gone>A.length*.42)end()};
 const end=()=>{if(fin)return;fin=1;buzz([10,25,15]);for(const f of A)if(!f.g){const a=Math.atan2(f.y-innerHeight/2,f.x-innerWidth/2);setTimeout(()=>go1(f,Math.cos(a)*520,Math.sin(a)*420),Math.random()*260)}setTimeout(()=>orig&&orig(),240)};
 setTimeout(()=>{const o=document.getElementById('op'),b=$('#tap',o);if(!b)return;orig=b.onclick;o.style.touchAction='none';let dn=0;o.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;dn=1;lx={x:e.clientX,y:e.clientY};swipe(e.clientX,e.clientY,0,0,54)});addEventListener('pointermove',e=>{if(!dn||!lx||auto)return;swipe(e.clientX,e.clientY,e.clientX-lx.x,e.clientY-lx.y,62);lx={x:e.clientX,y:e.clientY}},{passive:true});addEventListener('pointerup',()=>{dn=0});
  b.onclick=()=>{if(auto||fin)return;auto=1;o.classList.add('kh');const t0=performance.now();let l=null;const f=t=>{const q=(t-t0)/1500;if(q>=1||fin){end();return}const x=innerWidth*(.5+.42*Math.sin(q*13)),y=innerHeight*(.12+q*.8);if(l)swipe(x,y,(x-l.x)*.6,(y-l.y)*.6,86);l={x,y};requestAnimationFrame(f)};requestAnimationFrame(f)};
  if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)b.onclick=orig},0);let pt=0;
 return(t,go)=>{now=t;const dt=Math.min(.05,t-pt||.016);pt=t;const W=c.width,H=c.height;g.clearRect(0,0,W,H);g.save();g.scale(D,D);
  if(!gone){g.fillStyle=S.under||'#4a1204';g.fillRect(0,0,innerWidth,innerHeight)}else{g.globalAlpha=Math.max(0,1-gone/A.length*2.6)*(1-cl(go));g.fillStyle=S.under||'#4a1204';g.fillRect(0,0,innerWidth,innerHeight);g.globalAlpha=1}
  for(const f of A){const I=F[f.f];if(!I.naturalWidth)continue;let a=1,k=1,sc=1;if(f.g){f.vy+=900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a+=f.va*dt;const q=t-f.g;sc=1+q*.25;k=Math.max(.35,Math.abs(Math.cos(q*f.va*.4)));if(f.y>innerHeight+90)continue;a=cl(2.2-q)}else{const b=Math.sin(t*1.1+f.x*.01+f.y*.008);f.b=b*.012}
   g.globalAlpha=a;g.save();g.translate(f.x,f.y);g.rotate(f.a+(f.b||0));g.scale(sc,sc*k);g.shadowColor=f.z?'#2a0800cc':'#0000';g.shadowBlur=f.z?9*D:0;g.shadowOffsetY=f.z?4*D:0;g.drawImage(I,-f.r*.62,-f.r*.62,f.r*1.24,f.r*1.24);if(!f.z&&!f.g){g.shadowColor='#0000';g.globalAlpha=.34;g.fillStyle='#1a0400';g.beginPath();g.arc(0,0,f.r*.56,0,7);g.fill()}g.restore()}
  g.globalAlpha=1;g.restore();
  if(!gone&&!auto){const q=(t%2.4)/2.4,x=W*(.3+.4*es(cl(q*1.4))),y=H*.55;g.globalAlpha=Math.sin(cl(q*1.4)*Math.PI)*.8;const G=g.createRadialGradient(x,y,0,x,y,W*.13);G.addColorStop(0,'#fffbe0');G.addColorStop(1,'#fffbe000');g.fillStyle=G;g.fillRect(x-W*.14,y-W*.14,W*.28,W*.28);g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};

/* ---- Ring box: lift the velvet lid, the ring lights up, the camera falls into the diamond ---- */
O.ring7={ms:500,end:2100,html:()=>'',live:c=>{const S=window.SHOW,I=['v8-rb1.webp','v8-rb2.webp','v8-rb3.webp','v8-rb4.webp'].map(im),BG=im(S.back||'v8-parda.webp'),g=c.getContext('2d'),sp=mk(44);let D=fit(c);addEventListener('resize',()=>{D=fit(c)});let cl1=0;
 const st=pull(c,{axis:'u',len:.42,ms:2100,done:()=>{buzz([12,40,20]);setTimeout(()=>pull.open&&pull.open(),420)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(I.some(i=>!i.naturalWidth))return;const p=st.p,o=cl(go/.95),z=1+es(o)*5.2,fade=1-es(cl((o-.45)/.55));if(p>.05&&!cl1){cl1=1;buzz(16)}
  g.globalAlpha=fade;g.fillStyle=S.dim||'#03130d';g.fillRect(0,0,W,H);const gl=es(cl((p-.35)/.6)),cx=W/2,base=H*.69,w=Math.min(W*.74,H*.42),u=w/470;/* one unit = one source pixel */
  let G=g.createRadialGradient(cx,base-w*.55,0,cx,base-w*.4,H*.62);G.addColorStop(0,S.glow||'#1c6a4c');G.addColorStop(.45,S.glow2||'#0b3324');G.addColorStop(1,S.dim||'#03130d');g.fillStyle=G;g.fillRect(0,0,W,H);
  for(const s of sp){const x=((s.x+t*.004*s.z)%1)*W,y=(s.y*.62+Math.sin(t*.25+s.k*9)*.015)*H,r=(4+s.z*17)*D,a=(.05+.1*(Math.sin(t*.8+s.k*20)+1)/2)*(.7+gl*1.2);const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,222,150,${a})`);q.addColorStop(.75,`rgba(255,205,120,${a*.8})`);q.addColorStop(1,'rgba(255,205,120,0)');g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
  const T=g.createLinearGradient(0,base-H*.02,0,H);T.addColorStop(0,'#0000');T.addColorStop(.12,'#02100acc');T.addColorStop(1,'#010805');g.fillStyle=T;g.fillRect(0,base-H*.02,W,H);
  g.save();const rx=cx,ry=base-330*u;g.translate(rx,ry);g.scale(z,z);g.translate(-rx,-ry);
  /* shadow and reflection */
  g.save();g.translate(cx,base-2*u);g.scale(1,.16);let Q=g.createRadialGradient(0,0,w*.2,0,0,w*.72);Q.addColorStop(0,'#000d');Q.addColorStop(1,'#0000');g.fillStyle=Q;g.fillRect(-w,-w,w*2,w*2);g.restore();
  const put=(i,x0,y0,sy=1,ay=0)=>{const s=[484,484,476,476][i]*u,h=s*I[i].height/I[i].width;const x=cx-s/2+x0*u;g.drawImage(I[i],x,base+(y0*u)+(ay?(h*(1-sy)):0),s,h*sy)};
  const topY=-382;/* base block starts 382 above the ground line */
  if(p<.004)put(0,0,-482);else{const q=p/.9,a=cl(q)*Math.PI*.58,k=cl(q);
   if(k<.5){const e=es(k/.5),h1=322*(1-.68*e),bt=-160-192*e,s=484*u*(1-.02*e),lid=()=>{g.save();g.filter=e>.05?`brightness(${1-.35*e})`:'none';g.drawImage(I[1],cx-s/2,base+(bt-h1)*u,s,h1*u);g.restore()};if(e>.62)lid();put(3,0,topY);if(e<=.62)lid();if(e<.35){g.globalAlpha=fade*(1-e/.35);const s1=484*u;g.drawImage(I[0],0,I[0].height*.667,I[0].width,I[0].height*.333,cx-s1/2,base-160.5*u,s1,160.5*u);g.globalAlpha=fade}}
   else{const e=es((k-.5)/.5),sy=.3+.7*e,s=476*u,h=397*u;g.save();g.filter=e<.95?`brightness(${.62+.38*e})`:'none';g.drawImage(I[2],cx-s/2,base+topY*u-h*sy+1*u,s,h*sy);g.restore();put(3,0,topY)}}
  if(gl>0){g.globalCompositeOperation='lighter';const L=g.createRadialGradient(cx,ry,0,cx,ry,w*.95);L.addColorStop(0,`rgba(255,238,190,${.6*gl*fade})`);L.addColorStop(.25,`rgba(255,214,130,${.26*gl*fade})`);L.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=L;g.fillRect(cx-w,ry-w,w*2,w*2);
   for(let i=0;i<10;i++){const a=i/10*Math.PI*2+t*.12,l=w*(.5+.32*Math.sin(t*1.4+i*2.1))*gl;g.save();g.translate(cx,ry);g.rotate(a);const r=g.createLinearGradient(0,0,l,0);r.addColorStop(0,`rgba(255,246,215,${.34*gl*fade})`);r.addColorStop(1,'rgba(255,230,160,0)');g.fillStyle=r;g.beginPath();g.moveTo(0,-1.5*D);g.lineTo(l,-7*D);g.lineTo(l,7*D);g.lineTo(0,1.5*D);g.fill();g.restore()}
   const f=(Math.sin(t*3)+1)/2,sl=w*(.12+.1*f)*gl;g.strokeStyle=`rgba(255,255,255,${.9*gl*fade})`;g.lineWidth=2*D;g.beginPath();g.moveTo(cx-sl,ry);g.lineTo(cx+sl,ry);g.moveTo(cx,ry-sl);g.lineTo(cx,ry+sl);g.stroke();g.globalCompositeOperation='source-over'}
  g.restore();
  if(o>0){const b=Math.sin(cl(o*1.15)*Math.PI);g.globalAlpha=b*.92;const L=g.createRadialGradient(cx,ry,0,cx,ry,H*(.15+o*.9));L.addColorStop(0,'#fffdf2');L.addColorStop(.5,'#ffe9b4');L.addColorStop(1,'#ffe9b400');g.fillStyle=L;g.fillRect(0,0,W,H)}
  g.globalAlpha=1;if(!st.held&&p<.03){const q=(t%2.2)/2.2,y=base-w*.98-es(cl(q*1.5))*H*.05;g.globalAlpha=Math.sin(cl(q*1.5)*Math.PI)*.9;g.strokeStyle='#ffe9b8';g.lineWidth=3*D;g.lineCap='round';g.beginPath();g.moveTo(cx-11*D,y+9*D);g.lineTo(cx,y);g.lineTo(cx+11*D,y+9*D);g.stroke();g.globalAlpha=1}
  if(o<.6)dust(g,W,H,t,D,sp)}}};

/* ---- Ghoonghat: a see-through net dupatta over the bride. Lift it with a finger ---- */
O.ghoonghat7={ms:0,end:1800,html:()=>'',live:c=>{const S=window.SHOW,P=im(S.dupatta||'v8-ghoonghat.webp'),g=c.getContext('2d'),sp=mk(30);let D=fit(c),fx=.5,v=0;addEventListener('resize',()=>{D=fit(c)});addEventListener('pointermove',e=>{fx=e.clientX/innerWidth},{passive:true});
 const st=pull(c,{axis:'u',len:.6,ms:2600,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),200)}});let pp=0,X=.5;
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!P.naturalWidth)return;const p=st.p,o=es(cl(go));v=lp(v,(p-pp)*30,.08);pp=p;X=lp(X,st.held?cl(fx,.2,.8):.5,.08);
  const N=46,pw=Math.max(W*1.1,H*1.0*P.width/P.height),ph=pw*P.height/P.width,L=H*.985;
  /* bottom edge: highest where the finger holds it */
  const edge=x=>{const d=(x-X),b=Math.exp(-d*d*7),lift=es(p)*(L*1.02)*(.80+.20*b)+o*H*.25;return L-lift+Math.sin(x*9+t*1.4)*H*.006*(1+3*Math.abs(v))+(1-b)*H*.035*Math.sin(cl(p)*Math.PI)};
  for(let i=0;i<N;i++){const x0=i/N,x1=(i+1)/N,xm=(x0+x1)/2,yb=edge(xm);if(yb<-H*.05)continue;const full=L,k=cl(yb/full,.02,1),fold=Math.sin(xm*N*.55+Math.sin(xm*7)*1.7+t*.35),a=.10+.55*(1-k);
   const sx=(xm-.5)*(1-.10*(1-k)*Math.exp(-Math.pow((xm-X)*2.2,2)))+.5,off=(pw-W)/2;
   const SG=10;for(let r=0;r<SG;r++){const q0=r/SG,q1=(r+1)/SG,f=q=>yb*(Math.pow(q,1+.7*(1-k))),y0=f(q0),y1=f(q1),wv=Math.sin(q0*6+xm*8+t*1.1)*W*.004*(1+2*Math.abs(v));
    g.drawImage(P,(x0*W+off)/pw*P.width,q0*P.height,P.width/N*(W/pw)+1.2,P.height/SG,x0*W+wv,y0,W/N+1,y1-y0+.8)}
   const sh=fold*a;g.globalCompositeOperation='source-atop';g.fillStyle=sh>0?`rgba(255,190,190,${sh*.22})`:`rgba(30,0,8,${-sh*.75})`;g.fillRect(x0*W-2,0,W/N+4,yb+4);g.globalCompositeOperation='source-over'}
  if(p>.01){g.globalAlpha=.35*(1-o);const q=g.createLinearGradient(0,0,0,H*.05);for(let i=0;i<N;i++){const y=edge((i+.5)/N);if(y<0)continue;const s=g.createLinearGradient(0,y,0,y+H*.05);s.addColorStop(0,'#000c');s.addColorStop(1,'#0000');g.fillStyle=s;g.fillRect(i/N*W,y,W/N+1,H*.05)}g.globalAlpha=1}
  if(!st.held&&p<.03){const q=(t%2.4)/2.4,y=H*.60-es(cl(q*1.5))*H*.09;g.globalAlpha=Math.sin(cl(q*1.5)*Math.PI);g.strokeStyle='#fff3d0';g.shadowColor='#000';g.shadowBlur=8*D;g.lineWidth=3.2*D;g.lineCap='round';for(let k=0;k<2;k++){g.beginPath();g.moveTo(W/2-12*D,y+10*D+k*11*D);g.lineTo(W/2,y+k*11*D);g.lineTo(W/2+12*D,y+10*D+k*11*D);g.stroke()}g.globalAlpha=1;g.shadowColor='#0000'}
  dust(g,W,H,t,D,sp)}}};

/* ---- Deepam: a dark temple. Every lamp a finger touches lights a little more of the picture ---- */
O.deep7={ms:200,end:2000,html:()=>'',live:c=>{const S=window.SHOW,I=im(S.diya||'v8-diya.webp'),g=c.getContext('2d'),sp=mk(26),A=[];const R=5,C=4;for(let r=0;r<R;r++)for(let i=0;i<C+(r%2);i++){const n=C+(r%2),x=(i+.5)/n;A.push({x,y:.235+r*.118+.028*Math.sin(x*Math.PI),l:0,k:Math.random()})}let D=fit(c),now=0,orig=null,fin=0,auto=0,n=3;[6,11,15].forEach(i=>A[i].l=-9);const M=document.createElement('canvas');addEventListener('resize',()=>{D=fit(c)});
 const lit=a=>{if(a.l)return;a.l=now||.001;n++;buzz(8);if(n>=A.length*.8&&!fin){fin=1;let k=0;A.forEach(b=>{if(!b.l)setTimeout(()=>{b.l=now;n++},70*k++)});setTimeout(()=>{buzz([10,25,16]);orig&&orig()},70*k+520)}};
 setTimeout(()=>{const o=document.getElementById('op'),b=$('#tap',o);if(!b)return;orig=b.onclick;o.style.touchAction='none';let dn=0;const h=e=>{for(const a of A)if(Math.hypot(a.x*innerWidth-e.clientX,a.y*innerHeight-e.clientY)<innerWidth*.0+46)lit(a)};o.addEventListener('pointerdown',e=>{if(e.target.closest('button')||auto)return;dn=1;h(e)});addEventListener('pointermove',e=>{if(dn&&!auto)h(e)},{passive:true});addEventListener('pointerup',()=>{dn=0});
  b.onclick=()=>{if(auto||fin)return;auto=1;o.classList.add('kh');A.slice().sort((p,q)=>q.y-p.y||p.x-q.x).forEach((a,i)=>setTimeout(()=>lit(a),i*85))};
  if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)b.onclick=orig},0);
 return(t,go)=>{now=t;const W=c.width,H=c.height,o=es(cl(go));if(M.width!==W>>1){M.width=W>>1;M.height=H>>1}const m=M.getContext('2d'),w=M.width,h=M.height;g.clearRect(0,0,W,H);if(!I.naturalWidth)return;
  m.globalCompositeOperation='source-over';m.globalAlpha=1;m.clearRect(0,0,w,h);const all=n/A.length;m.fillStyle=`rgba(5,3,10,${(.84-.2*all)*(1-o)})`;m.fillRect(0,0,w,h);m.globalCompositeOperation='destination-out';
  for(const a of A)if(a.l){const e=es(cl((t-a.l)/.7)),r=w*(.36+.02*Math.sin(t*7+a.k*30))*e+1,x=a.x*w,y=a.y*h;const q=m.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(0,0,0,.72)');q.addColorStop(1,'rgba(0,0,0,0)');m.fillStyle=q;m.fillRect(x-r,y-r,r*2,r*2)}
  g.drawImage(M,0,0,W,H);
  const d=Math.min(W*.135,H*.07);for(const a of A){const x=a.x*W,y=a.y*H-o*H*(.25+a.k*.5),e=a.l?es(cl((t-a.l)/.5)):0;g.globalAlpha=1-o;
   if(!e){const q=(t*.5+a.k*3)%3;g.globalAlpha=.85+(q<1?.15*Math.sin(q*Math.PI):0)}
   g.save();g.shadowColor='#000a';g.shadowBlur=8*D;g.shadowOffsetY=5*D;if(!e)g.filter='brightness(.85)';g.drawImage(I,x-d/2,y-d*.2,d,d*I.height/I.width);g.restore();
   if(e){const fy=y+d*.12,s=d*.52*e*(1+.07*Math.sin(t*13+a.k*40)),sw=Math.sin(t*3.1+a.k*20)*d*.05;g.globalCompositeOperation='lighter';let q=g.createRadialGradient(x,fy-s*.4,0,x,fy-s*.4,d*1.35);q.addColorStop(0,`rgba(255,190,80,${.55*(1-o)})`);q.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=q;g.fillRect(x-d*1.4,fy-d*1.8,d*2.8,d*2.8);g.globalCompositeOperation='source-over';
    for(const[k,col]of[[1,'#ff9a2a'],[.72,'#ffd35a'],[.42,'#fffbe6']]){g.fillStyle=col;g.beginPath();g.moveTo(x+sw*k,fy-s*1.25*k);g.bezierCurveTo(x+s*.42*k,fy-s*.45*k,x+s*.3*k,fy+s*.06,x,fy+s*.06);g.bezierCurveTo(x-s*.3*k,fy+s*.06,x-s*.42*k,fy-s*.45*k,x+sw*k,fy-s*1.25*k);g.fill()}}
   g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};

/* ---- shared: a picture with a hole in it. The hole shows the page behind; at the end the camera walks through it ---- */
const cover=(W,H,I,z=1)=>{const s=Math.max(W/I.width,H/I.height)*z;return{w:I.width*s,h:I.height*s,x:(W-I.width*s)/2,y:(H-I.height*s)/2}};
const walk=(g,W,H,b,h,o)=>{/* zoom so that hole h fills the screen */const cx=b.x+b.w*(h[0]+h[2])/2,cy=b.y+b.h*(h[1]+h[3])/2,z=1+(Math.max(W/(b.w*(h[2]-h[0])),H/(b.h*(h[3]-h[1])))*1.25-1)*o*o;g.translate(lp(cx,W/2,o),lp(cy,H/2,o));g.scale(z,z);g.translate(-cx,-cy);return z};

/* ---- Doli: part the silk curtains of the palanquin, the bride is inside ---- */
O.doli7={ms:0,end:2100,html:()=>'',live:c=>{const S=window.SHOW,F=im(S.frame||'v8-doli.webp'),A=im(S.pl||'v8-doli-l.webp'),B=im(S.pr||'v8-doli-r.webp'),h=S.hole||[.2124,.3904,.781,.9522,.498],g=c.getContext('2d'),sp=mk(30);let D=fit(c),v=0,pp=0;addEventListener('resize',()=>{D=fit(c)});
 const st=pull(c,{axis:'x',len:.42,ms:2300,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),260)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!F.naturalWidth||!A.naturalWidth||!B.naturalWidth)return;const p=st.p,o=es(cl(go));v=lp(v,(p-pp)*30,.1);pp=p;const b=cover(W,H,F,1.02+.012*Math.sin(t*.5));g.save();walk(g,W,H,b,h,o);
  const X0=b.x+b.w*h[0],X1=b.x+b.w*h[2],XM=b.x+b.w*h[4],Y0=b.y+b.h*h[1],Y1=b.y+b.h*h[3],hh=Y1-Y0;
  for(const s of[0,1]){const I=s?B:A,full=s?X1-XM:XM-X0,N=24,R=28;for(let r=0;r<R;r++){const yn=(r+.5)/R,k=.84*es(cl(p-Math.abs(v)*.05*yn))*(1-.16*Math.sin(yn*Math.PI)),wd=full*(1-k),y=Y0+r*hh/R;
    for(let i=0;i<N;i++){const u0=i/N,u1=(i+1)/N,am=Math.min(1,p*1.5),f=u=>u*wd+Math.sin(u*30+yn*.7+t)*full*.012*am*Math.min(1,u*4),a0=f(u0),a1=f(u1),sx=s?1-u1:u0;
     const dx=s?X1-a1:X0+a0;g.drawImage(I,sx*I.width,r*I.height/R,I.width/N,I.height/R+.5,dx-.4,y,a1-a0+1.2,hh/R+1);
     const q=Math.sin(u0*30+yn*.7+t+.9)*.34*am;g.fillStyle=q>0?`rgba(255,200,190,${q*.35})`:`rgba(20,0,4,${-q*1.4})`;g.fillRect(dx-.4,y,a1-a0+1.1,hh/R+.7)}}
   if(p>.01){const e=full*(1-.84*es(p)),x=s?X1-e:X0+e,q=g.createLinearGradient(x,0,x+(s?-1:1)*full*.25,0);q.addColorStop(0,'rgba(0,0,0,.55)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;s?g.fillRect(x-full*.25,Y0,full*.25,hh):g.fillRect(x,Y0,full*.25,hh)}}
  g.drawImage(F,b.x,b.y,b.w,b.h);
  if(p>.05){const q=g.createRadialGradient(XM,(Y0+Y1)/2,0,XM,(Y0+Y1)/2,b.w*.6);q.addColorStop(0,`rgba(255,214,140,${.20*p*(1-o)})`);q.addColorStop(1,'rgba(255,214,140,0)');g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(b.x,b.y,b.w,b.h);g.globalCompositeOperation='source-over'}
  g.restore();
  if(!st.held&&p<.03){const q=(t%2.6)/2.6,d=es(cl(q*1.6))*W*.06;g.globalAlpha=cl(Math.sin(cl(q*1.6)*Math.PI))*.95;g.strokeStyle='#fff3d0';g.shadowColor='#000';g.shadowBlur=8*D;g.lineWidth=3*D;g.lineCap='round';for(const s of[-1,1]){const x=W/2+s*(W*.05+d),y=H*.6;g.beginPath();g.moveTo(x-s*8*D,y-9*D);g.lineTo(x,y);g.lineTo(x-s*8*D,y+9*D);g.stroke()}g.globalAlpha=1;g.shadowColor='#0000'}
  if(o<.5)dust(g,W,H,t,D,sp)}}};

/* ---- Ghar: bring the brass key to the lock, the doors swing in, walk through ---- */
O.chaabi7={ms:0,end:2600,html:()=>'',live:c=>{const S=window.SHOW,F=im('v8-ghar.webp'),A=im('v8-ghar-l.webp'),B=im('v8-ghar-r.webp'),K=im('v8-key.webp'),h=[.1935,.225,.8065,.8654,.5013],lk=[.536,.598],g=c.getContext('2d'),sp=mk(26);let D=fit(c),T0=0,now=0;addEventListener('resize',()=>{D=fit(c)});
 const st=pull(c,{axis:'u',len:.26,ms:1300,done:()=>{T0=now||.001;buzz([14,60,24]);setTimeout(()=>pull.open&&pull.open(),760)}});
 return(t,go)=>{now=t;const W=c.width,H=c.height;g.clearRect(0,0,W,H);if([F,A,B,K].some(i=>!i.naturalWidth))return;const p=es(st.p),tu=T0?es(cl((t-T0)/.55)):0,sw=es(cl(go/.72)),o=es(cl((go-.42)/.58)),b=cover(W,H,F,1.06);b.y+=H*.0;g.save();walk(g,W,H,b,h,o);
  const X0=b.x+b.w*h[0],X1=b.x+b.w*h[2],XM=b.x+b.w*h[4],Y0=b.y+b.h*h[1],Y1=b.y+b.h*h[3],hh=Y1-Y0,cyy=(Y0+Y1)/2;
  if(sw<1||o<1){const N=46;g.fillStyle=`rgba(6,2,0,${.9*(1-sw)})`;g.fillRect(X0,Y0,X1-X0,hh);for(const s of[0,1]){const I=s?B:A,full=s?X1-XM:XM-X0,th=sw*1.42,co=Math.cos(th),si=Math.sin(th);let q=[];for(let i=0;i<=N;i++){const u=i/N,z=1/(1+u*si*.55);q.push([u*co*full*z,z])}
    for(let i=N-1;i>=0;i--){const[a0,z0]=q[i],[a1,z1]=q[i+1],z=(z0+z1)/2,w=Math.max(.6,a1-a0),dx=s?X1-a1:X0+a0,sx=s?1-(i+1)/N:i/N;g.drawImage(I,sx*I.width,0,I.width/N,I.height,dx-.4,cyy-hh/2*z,w+1,hh*z);g.fillStyle=`rgba(8,3,0,${sw*.55*(1-i/N*.4)})`;g.fillRect(dx-.4,cyy-hh/2*z,w+.9,hh*z)}}
   if(sw>0&&sw<1){const w=(X1-X0)*(.02+sw*.7),q=g.createLinearGradient(XM-w,0,XM+w,0);q.addColorStop(0,'rgba(255,206,120,0)');q.addColorStop(.5,`rgba(255,226,160,${.75*Math.sin(Math.min(1,sw*1.6)*Math.PI)*.8+.0})`);q.addColorStop(1,'rgba(255,206,120,0)');g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(XM-w,Y0,w*2,hh);g.globalCompositeOperation='source-over'}}
  g.drawImage(F,b.x,b.y,b.w,b.h);g.restore();
  /* key */
  if(go<.12){const lx=b.x+b.w*lk[0],ly=b.y+b.h*lk[1],kh=Math.min(H*.22,W*.5),kw=kh*K.width/K.height,rx=W/2,ry=H*.69,x=lp(rx,lx,p),y=lp(ry+Math.sin(t*2)*H*.004,ly+kh*.40,p);g.save();g.translate(x,y);const s=lp(.95,.62,p);g.scale(s,s);g.globalAlpha=1-cl(go/.1);g.rotate(Math.PI);g.shadowColor='#000c';g.shadowBlur=14*D;g.shadowOffsetY=7*D;g.scale(Math.max(.18,Math.abs(Math.cos(tu*Math.PI*.5))),1);g.drawImage(K,-kw/2,-kh/2,kw,kh);g.restore();
   if(T0){const q=cl((t-T0)/.8),r=W*(.05+.3*q);g.globalCompositeOperation='lighter';const G=g.createRadialGradient(lx,ly,0,lx,ly,r);G.addColorStop(0,`rgba(255,236,180,${.9*(1-q)})`);G.addColorStop(1,'rgba(255,200,90,0)');g.fillStyle=G;g.fillRect(lx-r,ly-r,r*2,r*2);g.globalCompositeOperation='source-over'}
   else if(st.p<.02){const q=(t%1.8)/1.8,G=W*(.03+.05*q);g.globalAlpha=(1-q)*.9;g.strokeStyle='#ffe9b0';g.lineWidth=2.4*D;g.beginPath();g.arc(lx,ly,G,0,7);g.stroke();g.globalAlpha=1}}
  if(o<.5)dust(g,W,H,t,D,sp)}}};

/* ---- Sheesh Mahal: mirror tiles turn over under the finger ---- */
O.sheesh7={ms:200,end:1900,html:()=>'',live:c=>{const S=window.SHOW,I=im(S.wall||'v8-sheesh.webp'),g=c.getContext('2d'),sp=mk(30);let D=fit(c),A=[],n=0,fin=0,auto=0,orig=null,now=0,px=-9,py=-9;const C=5;const mkA=()=>{A=[];n=0;const s=innerWidth/C,R=Math.ceil(innerHeight/s)+1;for(let r=0;r<=R*2;r++)for(let i=-1;i<=C;i++)A.push({x:(i+(r%2?1:.5))*s,y:r*s/2,s,f:0,d:1})};mkA();addEventListener('resize',()=>{D=fit(c);if(!n)mkA()});
 const flip=(a,dx)=>{if(a.f)return;a.f=now||.001;a.d=dx<0?-1:1;n++};const end=()=>{if(fin)return;fin=1;buzz([10,25,15]);A.forEach(a=>{if(!a.f){const q=Math.hypot(a.x-px,a.y-py)/innerHeight;setTimeout(()=>flip(a,a.x-px),q*520)}});setTimeout(()=>orig&&orig(),330)};
 const go1=(x,y,dx,R)=>{px=x;py=y;let k=0;for(const a of A)if(!a.f&&Math.hypot(a.x-x,a.y-y)<R){flip(a,dx);k++}if(k)buzz(7);if(n>A.length*.42)end()};
 setTimeout(()=>{const o=document.getElementById('op'),b=$('#tap',o);if(!b)return;orig=b.onclick;o.style.touchAction='none';let dn=0,lx=0;o.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;dn=1;lx=e.clientX;go1(e.clientX,e.clientY,1,innerWidth*.12)});addEventListener('pointermove',e=>{if(!dn||auto)return;go1(e.clientX,e.clientY,e.clientX-lx,innerWidth*.13);lx=e.clientX},{passive:true});addEventListener('pointerup',()=>{dn=0});
  b.onclick=()=>{if(auto||fin)return;auto=1;o.classList.add('kh');const t0=performance.now(),f=t=>{const q=(t-t0)/1500;if(q>=1||fin){end();return}go1(innerWidth*(.5+.42*Math.sin(q*12)),innerHeight*(.1+q*.85),Math.cos(q*12),innerWidth*.17);requestAnimationFrame(f)};requestAnimationFrame(f)};
  if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)b.onclick=orig},0);
 return(t,go)=>{now=t;const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!I.naturalWidth)return;const b=cover(W,H,I),gx=(.5+.5*Math.sin(t*.6))*W,gy=(.35+.25*Math.cos(t*.43))*H;
  for(const a of A){const q=a.f?cl((t-a.f)/.62):0;if(q>=1)continue;const e=es(q),k=Math.cos(e*Math.PI/2*1.0),x=a.x*D,y=a.y*D-Math.sin(e*Math.PI)*H*.012,s=a.s*D/2+.7;g.save();g.translate(x,y);g.scale(Math.max(.02,k),1);g.globalAlpha=1-cl((q-.82)/.18);g.beginPath();g.moveTo(0,-s);g.lineTo(s,0);g.lineTo(0,s);g.lineTo(-s,0);g.closePath();g.save();g.clip();g.drawImage(I,(x-s-b.x)/b.w*I.width,(y-s-b.y)/b.h*I.height,2*s/b.w*I.width,2*s/b.h*I.height,-s,-s,2*s,2*s);
   const d=Math.hypot(x-gx,y-gy)/W,L=Math.max(0,.5-d)*.7+(q>0?Math.sin(q*Math.PI)*.85:0)+(Math.sin(t*1.7+a.x*.13+a.y*.09)>.985?.5:0);if(L>.01){const w=g.createLinearGradient(-s,-s,s,s);w.addColorStop(0,`rgba(255,244,214,${L*.9})`);w.addColorStop(.5,`rgba(255,214,130,${L*.35})`);w.addColorStop(1,`rgba(255,240,200,${L*.75})`);g.globalCompositeOperation='lighter';g.fillStyle=w;g.fillRect(-s,-s,2*s,2*s);g.globalCompositeOperation='source-over'}g.restore();
   g.lineWidth=2.1*D;g.strokeStyle='#caa04e';g.stroke();g.lineWidth=.8*D;g.strokeStyle='#fff0c0';g.stroke();g.restore()}
  if(!n&&!auto){const q=(t%2.4)/2.4,x=W*(.25+.5*es(cl(q*1.4))),y=H*.56;g.globalAlpha=Math.sin(cl(q*1.4)*Math.PI)*.8;const G=g.createRadialGradient(x,y,0,x,y,W*.13);G.addColorStop(0,'#fffbe0');G.addColorStop(1,'#fffbe000');g.fillStyle=G;g.fillRect(x-W*.14,y-W*.14,W*.28,W*.28);g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};

/* ---- Chanda mama: lift the moon, the stars come on one by one and the night opens ---- */
O.chanda7={ms:200,end:2000,html:()=>'',live:c=>{const S=window.SHOW,M=im('v8-moon.webp'),T=im('v8-star.webp'),g=c.getContext('2d'),sp=mk(90),A=[[.13,.30,.8],[.87,.27,.85],[.30,.44,.62],[.72,.46,.7],[.50,.33,.58],[.09,.56,.55],[.91,.60,.6],[.40,.61,.5],[.63,.68,.5]].map((a,i)=>({x:a[0],y:a[1],s:a[2],k:i*1.7,l:0}));let D=fit(c),fx=.5,X=.5;addEventListener('resize',()=>{D=fit(c)});addEventListener('pointermove',e=>{fx=e.clientX/innerWidth},{passive:true});
 const st=pull(c,{axis:'u',len:.52,ms:2700,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),420)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!M.naturalWidth||!T.naturalWidth)return;const p=st.p,o=es(cl(go));X=lp(X,st.held&&p>0?cl(fx,.2,.8):.5,.07);
  const N=g.createLinearGradient(0,0,0,H);N.addColorStop(0,'#050a26');N.addColorStop(.55,'#101a48');N.addColorStop(1,'#2a2358');g.globalAlpha=(1-.45*es(p))*(1-o);g.fillStyle=N;g.fillRect(0,0,W,H);
  for(const s of sp){const a=(Math.sin(t*(1+s.z)+s.k*30)+1)/2;g.globalAlpha=(.25+.75*a)*(1-o)*(.5+.5*p);g.fillStyle='#fff6da';g.beginPath();g.arc(s.x*W,s.y*H*.92,s.z*1.1*D,0,7);g.fill()}
  /* clouds */
  for(let i=0;i<7;i++){const x=((i/6+t*.006*(i%2?1:-1))%1.2+1.2)%1.2*W-W*.1,y=H*(.86+.05*(i%3)),r=W*(.3+.07*(i%3));const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba(196,190,240,.30)');q.addColorStop(1,'rgba(196,190,240,0)');g.globalAlpha=(1-o)*(1-.5*p);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2)}
  const my=lp(H*.63,H*.215,es(p))-o*H*.12,mx=X*W,mr=Math.min(W*.2,H*.1)*(1+.1*Math.sin(p*Math.PI));
  A.forEach((a,i)=>{const on=p>(i+.6)/(A.length+1);a.l=lp(a.l,on?1:0,.07);const sw=Math.sin(t*.9+a.k)*.05,s=Math.min(W*.3,H*.15)*a.s,L=a.y*H-o*H*.7*(1+a.s);g.save();g.translate(a.x*W,-H*.02);g.rotate(sw);g.globalAlpha=(.22+.78*a.l)*(1-o*.7);g.strokeStyle='rgba(255,226,160,.55)';g.lineWidth=1.1*D;g.beginPath();g.moveTo(0,0);g.lineTo(0,L-s*.4);g.stroke();if(a.l>.02){const q=g.createRadialGradient(0,L,0,0,L,s*1.15);q.addColorStop(0,`rgba(255,206,120,${.6*a.l})`);q.addColorStop(1,'rgba(255,190,90,0)');g.fillStyle=q;g.fillRect(-s*1.2,L-s*1.2,s*2.4,s*2.4)}g.translate(0,L);g.rotate(-sw*2+Math.sin(t*.7+a.k)*.06);if(a.l<.5)g.filter='brightness(.55)';g.drawImage(T,-s/2,-s/2,s,s);g.restore()});
  g.globalAlpha=1-o;let q=g.createRadialGradient(mx,my,mr*.8,mx,my,mr*3.4);q.addColorStop(0,'rgba(255,244,214,.62)');q.addColorStop(.3,'rgba(240,226,220,.22)');q.addColorStop(1,'rgba(220,214,255,0)');g.fillStyle=q;g.fillRect(mx-mr*3.5,my-mr*3.5,mr*7,mr*7);g.drawImage(M,mx-mr,my-mr,mr*2,mr*2);
  if(!st.held&&p<.03){const q=(t%2.2)/2.2,y=my-mr*1.25-es(cl(q*1.5))*H*.05;g.globalAlpha=Math.sin(cl(q*1.5)*Math.PI);g.strokeStyle='#fff3d0';g.lineWidth=3*D;g.lineCap='round';g.beginPath();g.moveTo(mx-11*D,y+9*D);g.lineTo(mx,y);g.lineTo(mx+11*D,y+9*D);g.stroke()}g.globalAlpha=1}}};

/* ---- Gulab: a closed peony with a wax seal. Touch it, the petals open and carry you in ---- */
O.gulab7={ms:350,end:2100,html:()=>'',live:c=>{const S=window.SHOW,P=im(S.petal||'v8-petal.webp'),Q=im(S.seal||'v8-seal3.webp'),g=c.getContext('2d'),sp=mk(34);let D=fit(c),A=null;addEventListener('resize',()=>{D=fit(c)});const L=7;A=[];for(let l=0;l<L;l++){const n=11-l;for(let i=0;i<n;i++)A.push({l,a:(i+(l%2)*.5+Math.sin(i*7+l)*.13)/n*Math.PI*2,k:(Math.sin(i*12.9+l*78.2)+1)/2})}
 const st=pull(c,{axis:'u',len:.42,ms:3300,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),60)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!P.naturalWidth||!Q.naturalWidth)return;const p=st.p,o=cl(go),R=Math.hypot(W,H)*.5,cx=W/2,cy=H*.47,br=Math.sin(t*1.1)*.012;
  g.globalAlpha=(1-es(cl((p-.6)/.4)))*(1-o);const B=g.createRadialGradient(cx,cy,0,cx,cy,R);B.addColorStop(0,'#5a1d34');B.addColorStop(1,'#1d0714');g.fillStyle=B;g.fillRect(0,0,W,H);g.globalAlpha=1;
  const rush=Math.pow(cl((p-.5)/.5),1.6)*.62+o*.95;
  for(const a of A){const u=a.l/(L-1),open=es(cl(p*2.3-u*.75)),len=R*lp(1.02,.26,Math.pow(u,.8)),sc=lp(.72+.1*a.k,1.06,open),fly=Math.pow(rush,1.5)*R*(1.35+.5*(1-u)+.3*a.k),r0=R*lp(.10,.015,u)+fly,ang=a.a+t*.012*(a.l%2?1:-1)+open*.10*(a.k-.5)+rush*.35*(a.l%2?1:-1),x=cx+Math.cos(ang)*r0,y=cy+Math.sin(ang)*r0,h=len*sc*(1+br*(1-u)),w=h*.86*lp(1.16,1,open);
   if(r0>R*1.25)continue;g.save();g.translate(x,y);g.rotate(ang+Math.PI/2);const sh=lp(.42,.12,open)*u+.1*(1-u)*(1-open);
   g.shadowColor='rgba(70,10,34,.62)';g.shadowBlur=16*D;g.shadowOffsetY=3*D;g.drawImage(P,-w/2,-h,w,h);g.shadowColor='#0000';
   g.globalCompositeOperation='source-atop';g.restore();
   if(u>.15){const q=g.createRadialGradient(cx,cy,0,cx,cy,len*.62);q.addColorStop(0,`rgba(168,44,92,${.055*(1-cl((p-.35)/.25))})`);q.addColorStop(1,'rgba(168,44,92,0)');g.fillStyle=q;g.fillRect(cx-len,cy-len,len*2,len*2)}}
  const s=Math.min(W*.34,H*.17),k=cl(p/.22);if(k<1){g.save();g.translate(cx,cy+k*k*H*.12);g.rotate(k*.6);const z=1+k*.5+(st.held?0:.02*Math.sin(t*3));g.scale(z,z);g.globalAlpha=1-k*k;g.shadowColor='#3a0518cc';g.shadowBlur=18*D;g.shadowOffsetY=8*D;g.drawImage(Q,-s/2,-s/2,s,s);g.shadowColor='#0000';const q=((t*.45)%1.7);if(q<1){g.beginPath();g.arc(0,0,s*.47,0,7);g.clip();const G=g.createLinearGradient(-s+q*2*s,-s,-s*.5+q*2*s,s);G.addColorStop(0,'#fff0');G.addColorStop(.5,'#fff8');G.addColorStop(1,'#fff0');g.fillStyle=G;g.fillRect(-s,-s,2*s,2*s)}g.restore()}
  if(o<.6)dust(g,W,H,t,D,sp)}}};

/* ---- Batua: a zardozi clutch. Lift the clasp, the flap opens, the card is inside ---- */
O.batua7={ms:200,end:2000,html:()=>'',live:c=>{const S=window.SHOW,F=im('v8-batua1.webp'),B=im('v8-batua2.webp'),g=c.getContext('2d'),sp=mk(36);let D=fit(c),v=0,pp=0;addEventListener('resize',()=>{D=fit(c)});
 const st=pull(c,{axis:'u',len:.5,ms:2300,done:()=>{buzz([14,30,18]);setTimeout(()=>pull.open&&pull.open(),150)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!F.naturalWidth||!B.naturalWidth)return;const p=st.p,o=es(cl(go)),w=Math.max(W,H*.594),h=w/.594,x=(W-w)/2,y0=0;v=lp(v,(p-pp)*20,.1);pp=p;
  /* silk lining */
  const la=(1-es(cl((p-.25)/.6)))*(1-o);g.globalAlpha=la;const G=g.createLinearGradient(0,0,0,h*.7);G.addColorStop(0,'#3c0420');G.addColorStop(1,'#a3134f');g.fillStyle=G;g.fillRect(0,0,W,H);for(let i=0;i<16;i++){g.fillStyle=i%2?'#ffffff08':'#0000001f';g.fillRect(i*W/16,0,W/16,H)}g.globalAlpha=1;
  const by=y0+h*.4272+o*H*.8,bh=w*B.height/B.width;g.shadowColor='#000c';g.shadowBlur=26*D;g.shadowOffsetY=-8*D;g.drawImage(B,x,by,w,bh);g.shadowColor='#0000';if(by+bh<H){g.drawImage(B,0,B.height*.7,B.width,B.height*.3,x,by+bh-1,w,H-by-bh+2)}
  g.fillStyle='#d8a948';g.fillRect(x,by-3*D,w,5*D);g.fillStyle='#fff0b8';g.fillRect(x,by-3*D,w,1.4*D);const s1=g.createLinearGradient(0,by,0,by+h*.2);s1.addColorStop(0,`rgba(30,0,14,${.62*(1-p*.8)})`);s1.addColorStop(1,'rgba(30,0,14,0)');g.fillStyle=s1;g.fillRect(x,by,w,h*.2);
  if(p>.1){const q=g.createRadialGradient(W/2,by,0,W/2,by,W*.8);q.addColorStop(0,`rgba(255,226,150,${.55*Math.sin(cl(p)*Math.PI)+.15*p*(1-o)})`);q.addColorStop(1,'rgba(255,226,150,0)');g.globalCompositeOperation='lighter';g.fillStyle=q;g.fillRect(0,by-W*.8,W,W*.8);g.globalCompositeOperation='source-over'}
  /* flap turns on its top edge */
  const th=es(p)*2.05+Math.sin(t*1.2)*.004+v*.1,fh=w*F.height/F.width,N=70,co=Math.cos(th),si=Math.sin(th);if(o<1){g.save();g.translate(0,-o*H*.5);const Y=u=>{const z=1/(1-u*si*.42);return[y0+u*fh*co*z,z]};const back=co<0;for(let i=back?N-1:0;back?i>=0:i<N;back?i--:i++){const[a,z0]=Y(i/N),[b,z1]=Y((i+1)/N),z=(z0+z1)/2,ww=w*z,top=Math.min(a,b),hh=Math.max(.8,Math.abs(b-a)+1);g.drawImage(F,0,i*F.height/N,F.width,F.height/N,W/2-ww/2,top,ww,hh)}
   if(!back){g.globalCompositeOperation='source-atop'}g.restore();if(p>.02&&!back){const[e]=Y(.8);const s2=g.createLinearGradient(0,e,0,e+H*.16);s2.addColorStop(0,'rgba(20,0,10,.5)');s2.addColorStop(1,'rgba(20,0,10,0)')}}
  if(!st.held&&p<.03){const q=(t%2.2)/2.2,y=y0+h*.52-es(cl(q*1.5))*H*.07;g.globalAlpha=Math.sin(cl(q*1.5)*Math.PI);g.strokeStyle='#fff3d0';g.shadowColor='#000';g.shadowBlur=8*D;g.lineWidth=3.2*D;g.lineCap='round';for(let k=0;k<2;k++){g.beginPath();g.moveTo(W/2-12*D,y-H*.09+k*11*D+10*D);g.lineTo(W/2,y-H*.09+k*11*D);g.lineTo(W/2+12*D,y-H*.09+k*11*D+10*D);g.stroke()}g.globalAlpha=1;g.shadowColor='#0000'}
  if(o<.6)dust(g,W,H,t,D,sp)}}};

/* ---- Kitaab: an old royal storybook. Turn the cover, the pages follow, step into the story ---- */
O.kitaab7={ms:0,end:2300,html:()=>'',live:c=>{const S=window.SHOW,F=im('v8-kitaab1.webp'),C=im('v8-kitaab2.webp'),b0=[.0477,.0853,.9974,.9213],h=[.0595,.0967,.9797,.9088],g=c.getContext('2d'),sp=mk(40);let D=fit(c);addEventListener('resize',()=>{D=fit(c)});
 const st=pull(c,{axis:'x',len:.62,ms:2700,done:()=>{buzz([10,20,14]);setTimeout(()=>pull.open&&pull.open(),80)}});
 return(t,go)=>{const W=c.width,H=c.height;g.clearRect(0,0,W,H);if(!F.naturalWidth||!C.naturalWidth)return;const p=st.p,o=es(cl(go)),b=cover(W,H,F,1);g.save();walk(g,W,H,b,h,o);
  const X0=b.x+b.w*b0[0],X1=b.x+b.w*b0[2],Y0=b.y+b.h*b0[1],Y1=b.y+b.h*b0[3],fw=X1-X0,hh=Y1-Y0,cy=(Y0+Y1)/2;g.drawImage(F,b.x,b.y,b.w,b.h);
  const hx=b.x+b.w*h[0],hy=b.y+b.h*h[1],hw=b.w*(h[2]-h[0]),hh2=b.h*(h[3]-h[1]),vv=1-es(cl((p-.55)/.45));if(vv>0){g.fillStyle=`rgba(240,224,188,${vv})`;g.fillRect(hx,hy,hw,hh2)}
  const leaf=(q,img,k)=>{const th=q*Math.PI*1.02,co=Math.cos(th),si=Math.sin(th),N=34;if(q>=1)return;const f=u=>{const z=1/(1-u*si*.32);return[u*co*fw*z*k,z]};const rev=co<0;for(let j=0;j<N;j++){const i=rev?j:j,[a0,z0]=f(i/N),[a1,z1]=f((i+1)/N),z=(z0+z1)/2,x=X0+Math.min(a0,a1),w=Math.abs(a1-a0)+.9,y=cy-hh/2*z*k,H2=hh*z*k;if(img&&co>0){g.drawImage(img,i*img.width/N,0,img.width/N,img.height,x,y,w,H2);const d=si*.55*(1-i/N*.5);g.fillStyle=`rgba(4,6,20,${d})`;g.fillRect(x,y,w,H2)}else{const s=rev?.72+.2*(i/N):1-.34*si*(1-i/N),L=img?.86:1;g.fillStyle=`rgb(${Math.round(243*s*L)},${Math.round(228*s*L)},${Math.round(194*s*L)})`;g.fillRect(x,y,w,H2)}}};
  if(o<1){for(let k=4;k>=0;k--){const q=es(cl((p-.16-k*.075)/.52));if(q<1&&q>=0&&p>.02)leaf(q,null,.975-.004*k)}leaf(es(cl(p/.62)),C,1)}
  if(p>.35){const L=g.createRadialGradient(X0+fw/2,cy,0,X0+fw/2,cy,fw*.9);L.addColorStop(0,`rgba(255,236,176,${.6*Math.sin(cl((p-.35)/.65)*Math.PI)})`);L.addColorStop(1,'rgba(255,220,130,0)');g.globalCompositeOperation='lighter';g.fillStyle=L;g.fillRect(X0-fw*.4,Y0,fw*1.9,hh);g.globalCompositeOperation='source-over'}g.restore();
  const n=p>.3?1:0;for(let i=0;i<34*n;i++){const s=sp[i],q=((t*.35*s.z+s.k)%1),x=W/2+(s.x-.5)*W*(.5+q),y=H*(.8-q*.75);g.globalAlpha=Math.sin(q*Math.PI)*cl((p-.3)/.2)*(1-o);g.fillStyle='#ffe9a8';g.beginPath();g.arc(x,y,s.z*2.1*D,0,7);g.fill()}g.globalAlpha=1;
  if(!st.held&&p<.03){const q=(t%2.4)/2.4,x=W*.78-es(cl(q*1.5))*W*.16,y=H*.62;g.globalAlpha=Math.sin(cl(q*1.5)*Math.PI);g.strokeStyle='#fff3d0';g.shadowColor='#000';g.shadowBlur=8*D;g.lineWidth=3.2*D;g.lineCap='round';g.beginPath();g.moveTo(x+10*D,y-11*D);g.lineTo(x,y);g.lineTo(x+10*D,y+11*D);g.stroke();g.globalAlpha=1;g.shadowColor='#0000'}
  if(o<.5)dust(g,W,H,t,D,sp)}}};

/* ---- Gubbare: a wall of balloons. Pop them ---- */
const phat=()=>{try{const a=AC();if(!a)return;a.resume&&a.resume();const n=a.sampleRate*.09|0,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,5);const s=a.createBufferSource(),v=a.createGain();v.gain.value=.5;s.playbackRate.value=.8+Math.random()*.5;s.buffer=b;s.connect(v).connect(a.destination);s.start()}catch(e){}};
O.gubbare7={ms:200,end:1900,html:()=>'',live:c=>{const S=window.SHOW,F=[1,2,3,4,5,6].map(i=>im(`v8-b${i}.webp`)),HU=[335,42,212,268,356,30],g=c.getContext('2d'),sp=mk(20);let D=fit(c),A=[],n=0,fin=0,auto=0,orig=null,now=0,T0=0;const bits=[];const mkA=()=>{A=[];const W=innerWidth,H=innerHeight,s=Math.max(86,Math.min(W,560)*.33);let r=0;for(let y=-s*.1;y<H+s*.7;y+=s*.66){for(let x=(r%2?0:.5)*s*.84;x<W+s*.5;x+=s*.84)A.push({x:x+(Math.random()-.5)*s*.12,y:y+(Math.random()-.5)*s*.12,s:s*(1.12+Math.random()*.2),i:(A.length*5+r*2+(Math.random()*2|0))%6,k:Math.random()*6.3,g:0});r++}A.sort((a,b)=>a.s-b.s)};mkA();addEventListener('resize',()=>{D=fit(c);if(!n)mkA()});
 const pop=a=>{if(a.g)return;a.g=now||.001;n++;phat();buzz(14);for(let i=0;i<13;i++){const q=Math.random()*6.28,v=120+Math.random()*320;bits.push({x:a.x,y:a.y,vx:Math.cos(q)*v,vy:Math.sin(q)*v-120,t:now,h:HU[a.i]+(Math.random()-.5)*24,r:Math.random(),l:a.i==5?90:58})}if(n>=Math.min(9,A.length*.4)&&!auto)end()};
 const end=()=>{if(fin)return;fin=1;T0=now;setTimeout(()=>orig&&orig(),420)};
 setTimeout(()=>{const o=document.getElementById('op'),b=$('#tap',o);if(!b)return;orig=b.onclick;o.style.touchAction='manipulation';o.addEventListener('pointerdown',e=>{if(e.target.closest('button')||auto)return;let h=null;for(const a of A)if(!a.g&&Math.hypot(a.x-e.clientX,(a.y-e.clientY)*.86)<a.s*.46)h=a;h&&pop(h)});
  b.onclick=()=>{if(auto||fin)return;auto=1;o.classList.add('kh');const V=A.filter(a=>!a.g&&a.x>0&&a.x<innerWidth&&a.y>0&&a.y<innerHeight).sort((p,q)=>Math.sin(p.k*9)-Math.sin(q.k*9)).slice(0,9);V.forEach((a,i)=>setTimeout(()=>pop(a),i*130));setTimeout(end,V.length*130+120)};
  if(document.documentElement.classList.contains('calm')||matchMedia('(prefers-reduced-motion:reduce)').matches)b.onclick=orig},0);
 return(t,go)=>{now=t;const W=c.width,H=c.height,o=es(cl(go)),up=T0?Math.pow(cl((t-T0)/1.7),1.7):0;g.clearRect(0,0,W,H);const a0=Math.max(0,1-n/A.length*2.4)*(1-o);if(a0>0){g.globalAlpha=a0;const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,S.sky||'#5b1a4e');G.addColorStop(1,S.sky2||'#2a0f3a');g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=1}
  g.save();g.scale(D,D);for(const a of A){const I=F[a.i];if(!I.naturalWidth)continue;const q=a.g?(t-a.g)/.09:0;if(q>=1)continue;const y=a.y+Math.sin(t*1.1+a.k)*4-up*innerHeight*(1.5+a.k*.12),x=a.x+Math.cos(t*.8+a.k)*3+up*Math.sin(a.k)*60;if(y<-a.s*1.4)continue;g.save();g.translate(x,y);g.rotate(Math.sin(t*.9+a.k)*.05);const z=1+q*.35;g.scale(z,z);g.globalAlpha=1-q*.8;g.shadowColor='rgba(20,0,30,.45)';g.shadowBlur=10*D;g.shadowOffsetY=5*D;const w=a.s,h=w*I.height/I.width;g.drawImage(I,-w/2,-h*.46,w,h);g.restore()}
  for(const b of bits){const q=t-b.t;if(q>1.6)continue;g.save();g.translate(b.x+b.vx*q*(1-q*.25),b.y+b.vy*q+520*q*q);g.rotate(q*9*(b.r-.5)*3);g.globalAlpha=cl(1.6-q);g.fillStyle=`hsl(${b.h} 86% ${b.l}%)`;g.beginPath();g.ellipse(0,0,7+b.r*6,3+b.r*3,0,0,7);g.fill();g.restore()}g.restore();g.globalAlpha=1;
  if(!n&&!auto){const q=(t%1.6)/1.6;g.globalAlpha=(1-q)*.9;g.strokeStyle='#fff';g.lineWidth=3*D;g.beginPath();g.arc(W*.5,H*.5,W*(.05+.1*q),0,7);g.stroke();g.globalAlpha=1}
  dust(g,W,H,t,D,sp)}}};
})();
