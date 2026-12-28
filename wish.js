/* InviteMahal: naam aasman mein patakhon se. Naam sirf link ke # mein rehta hai, kahin save nahi hota. */
(()=>{
const C=window.WISH,$=i=>document.getElementById(i),st=$('st'),cv=$('fx'),c=cv.getContext('2d'),pic=$('pic');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const F=[[/[\u0600-\u06ff\ufb50-\ufeff]/,'Noto Nastaliq Urdu',700,1.95],[/[\u0900-\u097f]/,'Kalam',700,1.3],[/[\u0980-\u09ff]/,'Galada',400,1.4],[/[\u0a00-\u0a7f]/,'Mukta Mahee',800,1.35],[/[\u0a80-\u0aff]/,'Mukta Vaani',800,1.35],[/[\u0b80-\u0bff]/,'Mukta Malar',800,1.35],[/[\u0c00-\u0c7f]/,'Ramabhadra',400,1.22],[/[\u0c80-\u0cff]/,'Baloo Tamma 2',800,1.35],[/[\u0d00-\u0d7f]/,'Manjari',700,1.35]];
const LAT=[0,'Kaushan Script',400,1.18],fOf=s=>F.find(f=>f[0].test(s))||LAT,got={};
const font=f=>got[f[1]]||(got[f[1]]=new Promise(r=>{if(f!==LAT){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1].replace(/ /g,'+')+':wght@'+f[2]+'&display=swap';l.onload=()=>r();l.onerror=()=>r();document.head.append(l)}else r();setTimeout(r,3500)}));
const ready=async s=>{const f=fOf(s);await font(f);try{await Promise.race([document.fonts.load(`${f[2]} 60px "${f[1]}"`,s),new Promise(r=>setTimeout(r,3500))])}catch(e){}return f};
/* sirf akshar: number ya link nahi likh sakte */
const clean=s=>(s||'').normalize('NFC').replace(/[^\p{L}\p{M}\u200c\u200d .&'’-]/gu,'').replace(/\.(?=\S*\.)|\.(?=\p{L}{2,4}\b)/gu,' ').replace(/\s+/g,' ').trim().slice(0,28);
const H=new URLSearchParams(location.hash.slice(1));
let from=clean(H.get('n')),lang=C.L[H.get('l')]?H.get('l'):'en',got1=!!from,name=from||'Your Name',mode=got1?'open':'make';
let W=0,Hh=0,D=1,S=1,px=0,py=0,wide=false,T0=0,parts=[],dots=[],rk=[],lit=0,ink=null,last=0,sky,skyY,runs=0,box={};

function lay(){
 const r=st.getBoundingClientRect();W=r.width;Hh=r.height;D=Math.min(devicePixelRatio||1,W>900?1.5:2);cv.width=W*D;cv.height=Hh*D;wide=W/Hh>=1;
 const src=wide?C.wide:C.tall;if(pic.getAttribute('src')!=src)pic.src=src;
 const iw=wide?2560:1080,ih=wide?1440:1920,ph=$('pn').offsetHeight||200;let off;
 if(wide){off=0;S=Math.max(W/iw,Hh/ih)}else{off=Math.round(ph*.55);S=Math.max(W*1.03/iw,Math.min(Hh*.86/ih,W*1.2/iw))}
 pic.style.width=iw*S+'px';px=(W-iw*S)/2;py=Hh-off-ih*S;pic.style.left=px+'px';pic.style.top=py+'px';
 const m=wide?'none':`linear-gradient(#0000 ${Math.max(0,-py)}px,#000 ${Math.max(0,-py)+90}px,#000 88%,#0000)`;pic.style.maskImage=pic.style.webkitMaskImage=m;
 const head=wide?py+790*S:py+1075*S; /* logon ke sir yahan se shuru */
 const top=wide?Hh*.05:58;box={top,bot:Math.min(head-8,Hh*.62),head};
 const h=box.bot-box.top,g=$('gr'),q=$('ms');
 const gs=wide?Math.min(46,Hh*.05):Math.min(30,W*.066,h*.1),mst=wide?Math.min(25,Hh*.031):Math.max(16,Math.min(19,W*.046,h*.062));
 g.style.fontSize=gs+'px';q.style.fontSize=mst+'px';$('lv').style.fontSize=Math.max(15,mst*.92)+'px';
 g.style.top=box.top+'px';const gh=g.offsetHeight,lh=$('lv').offsetHeight,mh=q.offsetHeight;
 $('lv').style.top=box.top+gh+h*.012+'px';
 box.n0=box.top+gh+lh+h*.02;box.n1=box.bot-mh-h*.02;q.style.top=box.n1+h*.01+'px';
 sky=W/2;skyY=(box.n0+box.n1)/2;
}
const P=(x,y)=>wide?[px+(W>0?(1280-405+x*.75)*S:0),py+y*.75*S]:[px+x*S,py+y*S];
const SP=[[424,1420],[667,1415],[500,1281],[561,1286],[308,1256],[841,1253],[364,1139],[697,1129]];

/* chamakti bindu, ek baar banakar baar baar */
const spr={};function dot(col){if(spr[col])return spr[col];const k=document.createElement('canvas');k.width=k.height=32;const g=k.getContext('2d'),r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,'#fff');r.addColorStop(.18,col);r.addColorStop(.45,col+'55');r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,32,32);return spr[col]=k}
const PAL=[['#ffd36b','#ffefb0'],['#ff7f6b','#ffd36b'],['#7fd0ff','#e6f6ff'],['#c79bff','#ffd0f2'],['#7ff0b2','#f4ffd0'],['#ffa8d6','#ffefb0']];

function lines(t,f,bw,bh,g){ /* ek ya do line, jo bada dikhe */
 const fit=a=>{g.font=`${f[2]} 100px "${f[1]}"`;const w=Math.max(...a.map(s=>g.measureText(s).width));return Math.min(bw/w*100,bh/(a.length*f[3]))};
 let best=[t],z=fit(best);const w=t.split(' ');for(let i=1;i<w.length;i++){const a=[w.slice(0,i).join(' '),w.slice(i).join(' ')],s=fit(a);if(s>z*1.12){z=s;best=a}}
 return[best,z]}
function paint(t,f,w,h,scale,big){ /* naam ki tasveer: isi se bindu nikalte hain */
 const k=document.createElement('canvas');k.width=w*scale;k.height=h*scale;const g=k.getContext('2d');g.scale(scale,scale);
 let[a,z]=lines(t,f,w*.94,h*.96,g);z=Math.min(z,big);g.font=`${f[2]} ${z}px "${f[1]}"`;g.textAlign='center';g.textBaseline='alphabetic';if(f[1].includes('Urdu'))g.direction='rtl';
 const L=z*f[3],y0=h/2-(a.length*L)/2,gd=g.createLinearGradient(0,y0,0,y0+a.length*L);gd.addColorStop(.1,'#fffbe6');gd.addColorStop(.5,'#ffd675');gd.addColorStop(.95,'#ff9d3c');g.fillStyle=gd;
 a.forEach((s,i)=>{const m=g.measureText(s),as=m.actualBoundingBoxAscent,ds=m.actualBoundingBoxDescent;g.fillText(s,w/2,y0+L*(i+.5)+(as-ds)/2)});
 return{k,z}}
function form(t,f,ox,oy,fast){
 const bw=Math.min(W*.96,1200),bh=Math.max(60,box.n1-box.n0),q=paint(t,f,bw,bh,D,wide?bh*.7:W*.30),w=q.k.width,h=q.k.height,d=q.k.getContext('2d').getImageData(0,0,w,h).data,pts=[];
 let s=Math.max(2,Math.round(q.z*D/22));for(;;){pts.length=0;for(let y=0;y<h;y+=s)for(let x=(y/s&1)*(s>>1);x<w;x+=s)if(d[(y*w+x)*4+3]>120)pts.push([(x+(Math.random()-.5)*s*.7)/D,(y+(Math.random()-.5)*s*.7)/D]);if(pts.length<(W>700?1500:950))break;s++}
 const X=(W-bw)/2,Y=box.n0,old=dots,n=pts.length;for(let i=n-1;i>0;i--){const j=Math.random()*(i+1)|0;[pts[i],pts[j]]=[pts[j],pts[i]]}
 dots=pts.map((p,i)=>{const o=old[i],a=Math.random()*6.283,v=(.25+Math.random()*.75)*Math.min(W,700)*.42;const sx=o?o.x:ox,sy=o?o.y:oy;
  return{x:sx,y:sy,sx,sy,bx:sx+(o?Math.cos(a)*v*.35:Math.cos(a)*v),by:sy+(o?Math.sin(a)*v*.35:Math.sin(a)*v),tx:X+p[0],ty:Y+p[1],d:Math.random()*.35,c:Math.random()<.2?'#fff2c4':Math.random()<.5?'#ffc957':'#ffb03d',r:1.6+Math.random()*1.6,f:Math.random()*9}});
 for(let i=n;i<old.length;i+=2){const o=old[i];spark(o.x,o.y,(Math.random()-.5)*60,(Math.random()-.5)*60,'#ffc957',1)}
 const pd=26*D,gl=document.createElement('canvas');gl.width=w+pd*2;gl.height=h+pd*2;const gc=gl.getContext('2d');gc.shadowColor='#ff9a2e';gc.shadowBlur=20*D;gc.drawImage(q.k,pd,pd);
 ink={k:q.k,gl,pd:pd/D,x:X,y:Y,w:bw,h:bh,t:now()+(fast?.9:1.75)};dots.t=now();dots.sp=fast?.62:1}
const spark=(x,y,vx,vy,col,l,g=60)=>{if(parts.length<900)parts.push({x,y,vx,vy,col,l,m:l,g})};
function burst(x,y,z,p,n=70){const[a,b]=p||PAL[Math.random()*PAL.length|0];for(let i=0;i<n;i++){const t=i/n*6.283+Math.random()*.1,v=z*(.55+Math.random()*.5);spark(x,y,Math.cos(t)*v,Math.sin(t)*v,Math.random()<.35?b:a,1+Math.random()*.7,46)}}
const now=()=>performance.now()/1000;
function rocket(x,y,tx,ty,d,cb){rk.push({x,y,sx:x,sy:y,tx,ty,t:now(),d,cb});snd('up',d)}

/* awaaz: khud banayi hui */
let ac,out,mute=false,song;
function audio(){if(ac)return;try{ac=new(window.AudioContext||webkitAudioContext)();out=ac.createGain();out.gain.value=.9;out.connect(ac.destination);ac.resume();song=new Audio(C.music);song.loop=true;song.volume=.42;song.play().catch(()=>{})}catch(e){ac=null}}
let nb;function noise(){if(!nb){nb=ac.createBuffer(1,ac.sampleRate*1.5,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=ac.createBufferSource();s.buffer=nb;return s}
function snd(k,d=1,v=1){if(!ac||mute||ac.state!='running')return;const t=ac.currentTime,g=ac.createGain();g.connect(out);
 if(k=='up'){const o=ac.createOscillator();o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(1500,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.12);g.gain.linearRampToValueAtTime(0,t+d);o.connect(g);o.start(t);o.stop(t+d)}
 else if(k=='boom'){const n=noise(),f=ac.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(900,t);f.frequency.exponentialRampToValueAtTime(70,t+.9);g.gain.setValueAtTime(.75*v,t);g.gain.exponentialRampToValueAtTime(.001,t+1.2);n.connect(f);f.connect(g);n.start(t);n.stop(t+1.3);for(let i=0;i<16*v;i++){const q=noise(),h=ac.createBiquadFilter(),e=ac.createGain(),u=t+.25+Math.random()*1.1;h.type='highpass';h.frequency.value=3200;e.gain.setValueAtTime(.1*v*Math.random(),u);e.gain.exponentialRampToValueAtTime(.001,u+.05);q.connect(h);h.connect(e);e.connect(out);q.start(u,Math.random());q.stop(u+.06)}}
 else{const n=noise(),f=ac.createBiquadFilter();f.type='highpass';f.frequency.value=4200;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.15);g.gain.linearRampToValueAtTime(0,t+1.3);n.connect(f);f.connect(g);n.start(t);n.stop(t+1.4)}}

/* poora khel */
let q=[],id=0;const at=(s,f)=>q.push({t:now()+s,f,id});
const words=()=>{const L=C.L[lang];$('gr').textContent=L.g+' '+C.year;$('lv').textContent=L.v;$('ms').textContent=L.m;document.querySelectorAll('.t').forEach(e=>{e.lang=lang=='hg'?'hi-Latn':lang;e.dir=lang=='ur'?'rtl':'ltr'});
 const f=fOf(L.g);if(f!==LAT)font(f);st.style.setProperty('--sf',f===LAT?'serif':`"${f[1]}"`)};
const say=on=>document.querySelectorAll('.t').forEach(e=>e.classList.toggle('v',on));
async function show(){
 id++;q=[];rk=[];parts=[];dots=[];ink=null;say(false);lit=0;runs++;const me=id,f=await ready(name);if(me!=id)return;words();lay();st.classList.add('lit');
 const done=()=>{say(true);$('pn').classList.remove('h');lay2()};
 if(calm){lit=8;form(name,f,sky,skyY,1);dots.forEach(d=>{d.x=d.tx;d.y=d.ty});dots.t=-9;ink.t=-9;done();return}
 for(let i=0;i<8;i++)at(.15+i*.13,()=>{lit=i+1;if(i%3==0)snd('sp')});
 const a=P(...SP[0]),b=P(...SP[1]);
 at(1.2,()=>rocket(...a,sky,skyY,1.05,()=>{burst(sky,skyY,Math.min(W,700)*.5,PAL[0],90);snd('boom');form(C.year,LAT,sky,skyY)}));
 at(2.9,()=>rocket(...b,W*.16,box.top+(box.n1-box.top)*.35,.8,()=>{burst(W*.16,box.top+(box.n1-box.top)*.35,150,PAL[2],50);snd('boom',1,.45)}));
 at(3.5,()=>rocket(...a,W*.85,box.top+(box.n1-box.top)*.3,.8,()=>{burst(W*.85,box.top+(box.n1-box.top)*.3,150,PAL[3],50);snd('boom',1,.45)}));
 at(4.5,()=>rocket(...b,sky,skyY,.9,()=>{burst(sky,skyY,Math.min(W,700)*.55,PAL[1],90);snd('boom');form(name,f,sky,skyY)}));
 at(6.6,()=>say(true));at(8.2,done);ev('wish_open',{lang})}
function lay2(){const n0=box.n0;lay();if(ink&&Math.abs(box.n0-n0)>2)redo()}
async function redo(){const f=await ready(name);if(dots.length||calm){form(name,f,sky,skyY,1);if(calm){dots.forEach(d=>{d.x=d.tx;d.y=d.ty});dots.t=-9;ink.t=-9}}}

let amb=0;
function tick(ms){
 requestAnimationFrame(tick);const t=now(),dt=Math.min(.05,t-last||.016);last=t;if(document.hidden||scrollY>Hh)return;
 for(const e of q)if(!e.x&&t>=e.t){e.x=1;if(e.id==id)e.f()}q=q.filter(e=>!e.x);
 c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,Hh);c.globalCompositeOperation='lighter';c.lineCap='round';
 if(lit==8&&!calm&&dots.length&&t>amb){amb=t+2.1+Math.random()*1.8;const l=Math.random()<.5,x=W*(l?.03+Math.random()*.2:.77+Math.random()*.2),y=box.top+Math.random()*(box.n1-box.top)*.9;burst(x,y,70+Math.random()*60,0,34);snd('boom',1,.14)}
 /* phuljhadi */
 for(let i=0;i<lit;i++){const[x,y]=P(...SP[i]),R=(wide?30:38)*S*(1+.12*Math.sin(t*31+i)),m=calm?0:t;c.globalAlpha=.9;c.drawImage(dot('#ffd27a'),x-R*.9,y-R*.9,R*1.8,R*1.8);c.strokeStyle='#ffe6a8';c.lineWidth=1;c.beginPath();for(let k=0;k<9;k++){const a=(calm?k*.7:Math.random()*6.283),r=R*(.5+(calm?.4:Math.random()*.9));c.moveTo(x+Math.cos(a)*r*.25,y+Math.sin(a)*r*.25);c.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}c.stroke();if(!calm&&Math.random()<.25)spark(x,y,(Math.random()-.5)*70,-Math.random()*50,'#ffd36b',.5,150)}
 rk=rk.filter(r=>{const k=Math.min(1,(t-r.t)/r.d),e=1-(1-k)*(1-k),x=r.sx+(r.tx-r.sx)*e+Math.sin(k*9)*4,y=r.sy+(r.ty-r.sy)*e;c.globalAlpha=1;c.drawImage(dot('#ffe08a'),x-9,y-9,18,18);for(let i=0;i<3;i++)spark(x,y,(Math.random()-.5)*26,30+Math.random()*40,'#ffb648',.45,40);if(k>=1){r.cb();return false}return true});
 const dr=Math.pow(.18,dt);
 parts=parts.filter(p=>{const ox=p.x,oy=p.y;p.l-=dt;if(p.l<=0)return false;p.vx*=dr;p.vy=p.vy*dr+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.min(1,p.l/p.m*1.6);c.globalAlpha=a;c.strokeStyle=p.col;c.lineWidth=1.7;c.beginPath();c.moveTo(ox-p.vx*.035,oy-p.vy*.035);c.lineTo(p.x,p.y);c.stroke();return true});
 if(ink){const a=Math.min(1,Math.max(0,(t-ink.t)/.7));if(a){c.globalCompositeOperation='source-over';c.globalAlpha=a*(calm?.9:.72+.28*Math.sin(t*2));c.drawImage(ink.gl,ink.x-ink.pd,ink.y-ink.pd,ink.w+ink.pd*2,ink.h+ink.pd*2);c.globalAlpha=a*.95;c.drawImage(ink.k,ink.x,ink.y,ink.w,ink.h);c.globalCompositeOperation='lighter'}}
 const sp=dots.sp||1,al=ink?Math.max(.3,1-Math.max(0,(t-ink.t)/.9)*.7):1;
 for(const d of dots){const k=(t-dots.t)/sp-d.d*.5;if(k<.6){const e=1-Math.pow(1-Math.max(0,k)/.6,3);d.x=d.sx+(d.bx-d.sx)*e;d.y=d.sy+(d.by-d.sy)*e}else{const u=Math.min(1,(k-.6)/.85),e=u*u*(3-2*u);d.x=d.bx+(d.tx-d.bx)*e;d.y=d.by+(d.ty-d.by)*e}
  const z=d.r*(1.7+(calm?0:.9*Math.sin(t*5+d.f)));c.globalAlpha=al;c.drawImage(dot(d.c),d.x-z,d.y-z,z*2,z*2)}
 c.globalAlpha=1;c.globalCompositeOperation='source-over'}

/* link, WhatsApp, photo */
const ev=(n,o)=>{try{window.gtag&&gtag('event',n,o)}catch(e){}};
const link=()=>C.url+'#'+(lang=='en'?'':'l='+lang+'&')+'n='+encodeURIComponent(name).replace(/%20/g,'+').replace(/'/g,'%27');
const need=()=>{const n=clean($('nm').value);if(!n){$('er').textContent='Write your name first.';$('nm').focus();return false}$('er').textContent='';if(n!=name){name=n;redo()}return true};
$('snd').onclick=()=>{if(!need())return;ev('wish_send',{lang});const L=C.L[lang];window.open('https://wa.me/?text='+encodeURIComponent(`${L.g} ${C.year} 🎆\n${L.t}\n👇\n${link()}`),'_blank','noopener')};
async function photo(){
 const K=document.createElement('canvas'),w=K.width=1080,h=K.height=1920,g=K.getContext('2d'),im=new Image;im.src=C.tall;await im.decode();const f=await ready(name),L=C.L[lang],lf=fOf(L.g),ff=lf===LAT?'"Marcellus",serif':`"${lf[1]}"`;await ready(L.g);await document.fonts.load('40px Marcellus');
 g.fillStyle='#080f1c';g.fillRect(0,0,w,h);g.drawImage(im,0,0,w,h);let b=g.createLinearGradient(0,1560,0,h);b.addColorStop(0,'#06091300');b.addColorStop(.75,'#060913e6');g.fillStyle=b;g.fillRect(0,1560,w,360);
 g.globalCompositeOperation='lighter';for(const[x,y,z,p]of[[130,120,120,2],[955,105,135,3],[545,60,105,0]]){const n=46;for(let i=0;i<n;i++){const a=i/n*6.283,r=z*(.75+.25*Math.random());g.strokeStyle=PAL[p][i&1];g.globalAlpha=.55;g.lineWidth=2.4;g.beginPath();g.moveTo(x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r+r*.06);g.stroke();g.globalAlpha=.9;g.drawImage(dot(PAL[p][1]),x+Math.cos(a)*r-7,y+Math.sin(a)*r+r*.06-7,14,14)}}
 for(const[x,y]of SP){g.globalAlpha=1;g.drawImage(dot('#ffd27a'),x-44,y-44,88,88)}g.globalAlpha=1;g.globalCompositeOperation='source-over';
 g.textAlign='center';g.shadowColor='#000';g.shadowBlur=16;const txt=(s,y,z,col,fm,mw)=>{g.font=`${z}px ${fm}`;while(g.measureText(s).width>mw&&z>20)g.font=`${--z}px ${fm}`;g.fillStyle=col;g.fillText(s,w/2,y)};
 g.direction=lang=='ur'?'rtl':'ltr';txt(L.g+' '+C.year,290,74,'#ffd98a',ff,960);txt(L.v,378,42,'#ffe6b3',lf===LAT?'"Mukta",sans-serif':ff,900);
 const q=paint(name,f,1000,400,1,330);g.shadowColor='#ff9a2e';g.shadowBlur=46;g.drawImage(q.k,40,415);g.drawImage(q.k,40,415);
 g.globalCompositeOperation='lighter';const d=q.k.getContext('2d').getImageData(0,0,1000,400).data;for(let i=0;i<620;i++){const x=Math.random()*1000|0,y=Math.random()*400|0;if(d[(y*1000+x)*4+3]>120){const z=5+Math.random()*9;g.drawImage(dot('#fff2c4'),40+x-z,415+y-z,z*2,z*2)}}g.globalCompositeOperation='source-over';
 g.shadowColor='#000';g.shadowBlur=14;const wf=lf===LAT?'"Mukta",sans-serif':ff;g.font=`44px ${wf}`;const wd=L.m.split(' '),ls=[''],tw=g.measureText(L.m).width,mw=tw<880?900:tw/Math.ceil(tw/800)*1.14;for(const x of wd){const n=(ls.at(-1)+' '+x).trim();if(g.measureText(n).width>mw)ls.push(x);else ls[ls.length-1]=n}ls.forEach((s,i)=>txt(s,895+i*(lang=='ur'?92:62),44,'#fff6e2',wf,900));
 g.direction='ltr';txt('Make yours free',1812,38,'#ffe6b3','"Mukta",sans-serif',900);txt('invitemahal.github.io',1866,46,'#ffd98a','"Marcellus",serif',900);
 return new Promise(r=>K.toBlob(r,'image/jpeg',.92))}
window.__photo=photo;
$('ph').onclick=async()=>{if(!need())return;const b=$('ph'),o=b.lastChild.textContent;b.disabled=true;b.lastChild.textContent='Making…';try{const bl=await photo(),fl=new File([bl],'new-year-wish.jpg',{type:'image/jpeg'});ev('wish_photo',{lang});if(/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[fl]}))await navigator.share({files:[fl]});else{const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=fl.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9e3)}}catch(e){if(e.name!='AbortError')$('er').textContent='The photo could not be saved. Please try again.'}b.disabled=false;b.lastChild.textContent=o};
let tm;$('nm').oninput=()=>{$('er').textContent='';clearTimeout(tm);tm=setTimeout(()=>{const n=clean($('nm').value)||'Your Name';if(n==name)return;name=n;if(dots.length)redo()},550)};
$('nm').onkeydown=e=>{if(e.key=='Enter'){$('nm').blur();scrollTo({top:0})}};
$('lg').onchange=async()=>{lang=$('lg').value;words();await ready(C.L[lang].g);lay();redo()};
$('mu').onclick=()=>{if(!ac){audio();mute=false;$('mu').classList.remove('off');return}mute=!mute;$('mu').classList.toggle('off',mute);if(song)mute?song.pause():song.play().catch(()=>{})};
$('mine').onclick=()=>{ev('wish_make',{from:'received'});mode='make';name='Your Name';$('cta').hidden=true;$('mk').hidden=false;lay();redo();$('nm').focus({preventScroll:false})};
$('ag').onclick=()=>{$('pn').classList.add('h');show()};
$('ob').onclick=()=>{audio();st.classList.add('go');$('mu').classList.remove('off');show()};
st.addEventListener('pointerdown',e=>{if(e.target.closest('button,a,input,select,#pn,#op')||!dots.length||calm)return;const r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;if(y<box.head)rocket(...P(...SP[Math.random()*8|0]),x,y,.55,()=>{burst(x,y,130+Math.random()*90);snd('boom',1,.6)})});
let lw=0,rt;addEventListener('resize',()=>{if(innerWidth==lw)return;lw=innerWidth;clearTimeout(rt);rt=setTimeout(()=>{lay();redo()},160)});lw=innerWidth;
document.addEventListener('visibilitychange',()=>{if(song&&!mute)document.hidden?song.pause():song.play().catch(()=>{})});
addEventListener('hashchange',()=>location.reload());

for(const k in C.L){const o=document.createElement('option');o.value=k;o.textContent=C.L[k].n;$('lg').append(o)}$('lg').value=lang;
$('mk').hidden=got1;$('cta').hidden=!got1;words();lay();
if(got1){const L=C.L[lang],f=fOf(from);$('on').textContent=from;$('ot').textContent=L.o;$('ob').textContent=L.b;$('ot').lang=$('ob').lang=lang=='hg'?'hi-Latn':lang;$('ot').dir=lang=='ur'?'rtl':'ltr';font(f);st.style.setProperty('--nf',`"${f[1]}"`);$('pn').classList.add('h')}
else{st.classList.add('go');$('mu').classList.add('off');show();$('pn').classList.remove('h')}
requestAnimationFrame(tick);
})();
