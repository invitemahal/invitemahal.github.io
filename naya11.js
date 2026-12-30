/* InviteMahal: openings set eleven. Journeys you drive yourself: the wedding road, the lane of havelis, the lotus lake. Loaded after naya8.js */
(()=>{
const M=window.MAHAL,O=M.O,{cl,es,lp,im,ok,buzz,cover,glow,dust,chev,pull,snd,base,css,PI,R,$}=M.h8;
const V=(n,x='')=>im(`n11-${n}${x}.webp`);
css.textContent+=`#op.gali11 .ask{bottom:auto;top:max(15.5svh,116px)}#op.fin11 .hd,#op.fin11 .ask,#op.kh.sadak11 .ask,#op.kh.gali11 .ask,#op.kh.shikara11 .ask{opacity:0!important;transition:opacity .4s;pointer-events:none}#op.kh.sadak11 .hd,#op.kh.gali11 .hd{opacity:0!important}#op.sadak11 .hd,#op.gali11 .hd,#op.shikara11 .hd{transition:opacity .4s}`;
const fin=()=>$('#op').classList.add('fin11');
let ac=null;const note=(f,v=.14,d=1.4,ty='sine',w=0)=>{try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume&&ac.resume();const t=ac.currentTime+w;for(const[k,a]of[[1,1],[2,.3],[3,.1]]){const o=ac.createOscillator(),g=ac.createGain();o.type=ty;o.frequency.value=f*k;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*a,t+.012);g.gain.exponentialRampToValueAtTime(.0006,t+d/k**.5);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05)}}catch(e){}};
M.h9=M.h9||{note};
const run=(L,s=.16,v=.12)=>L.forEach((f,i)=>note(f,v,1.8,'triangle',i*s));
const HF=()=>getComputedStyle(document.documentElement).getPropertyValue('--hf').trim()||'serif',BF=()=>getComputedStyle(document.body).fontFamily||'sans-serif';
const plain=s=>{const d=document.createElement('i');d.innerHTML=String(s||'');return d.textContent};
/* one centred line that always fits; returns its height */
const line=(g,s,x,y,px,max,font,w='')=>{g.font=`${w} ${px}px ${font}`;const m=g.measureText(s).width;if(m>max){px*=max/m;g.font=`${w} ${px}px ${font}`}g.fillText(s,x,y);return px};
/* a long line broken into short ones */
const wrap=(g,s,px,max,font,w='')=>{g.font=`${w} ${px}px ${font}`;const L=[];let q='';for(const k of s.split(' ')){const n=q?q+' '+k:k;if(g.measureText(n).width>max&&q){L.push(q);q=k}else q=n}q&&L.push(q);return L};
const who=()=>{const c=(window.INV||{}).couple||{};return[plain(c.groom),plain(c.bride)]};

/* ---- 1. SADAK: drive the car up the road, the date is written behind it ---- */
O.sadak11={ms:260,end:1900,html:()=>'',live:c=>{const S=V('road'),K=V('car'),B=base(c,60),{g}=B;let T=0,now=0,off=0,lt=0,v=0,lastP=0,hum=0;const P=[];
 const st=pull({axis:'u',len:.46,ms:3200,done:go=>{T=now;fin();buzz([14,30,14]);run([392,523,659,784,1047],.2);snd('bell');setTimeout(go,4300)}});
 return(t,go)=>{const dt=Math.min(.05,t-lt||.016);lt=t;now=t;const W=c.width,H=c.height,D=B.D,o=es(cl(go));g.clearRect(0,0,W,H);if(!ok(S,K))return;
  const p=st.p,dp=p-lastP;lastP=p;v=lp(v,T?0:dp/dt*2.6+.035,.12);off+=v*dt;/* in screens */
  const e=T?t-T:0,rw=Math.max(W,H*S.width/S.height),rh=rw*S.height/S.width,x0=(W-rw)/2;
  const u=T?es(cl(e/2.7)):0,kw=Math.min(rw*.30,H*.20),kh=kw*K.height/K.width,sway=Math.sin(off*7)*W*.008*(1-u),cx=W/2+sway,cy=lp(H*.585,-kh*.75,u*u*.35+u*.65);
  g.save();g.globalAlpha=1-es(cl((go-.45)/.5));const z=1+o*o*1.1;g.translate(W/2,H*.42);g.scale(z,z);g.translate(-W/2,-H*.42);
  let y=((off*H)%rh+rh)%rh;for(let q=y-rh*Math.ceil((y+H*.6)/rh+0);q<H*1.6;q+=rh)g.drawImage(S,x0,q,rw,rh+1.5);
  /* names painted on the road, the car rolls over them */
  const[A,Z]=who(),hf=HF(),mw=rw*.36;g.textAlign='center';g.textBaseline='middle';
  if(!T){const M2=[[.62,A],[.98,plain((window.INV.T||{}).amp)||'&'],[1.34,Z],[1.95,(SHOW.rd||{}).soon||'']];const tot=p*2.35;for(const[d,s]of M2){const yy=H*.40-(d-tot)*H*.95;if(yy<-H*.2||yy>H*1.2||!s)continue;g.save();g.globalAlpha*=.92*cl((yy+H*.1)/(H*.2));g.fillStyle='#fff6df';g.shadowColor='#2a140699';g.shadowBlur=9*D;line(g,s,W/2,yy,rw*.115,mw,hf);g.restore()}}
  /* petals fly up behind the car */
  if((dp>0||T&&u<1)&&P.length<150)for(let i=0;i<(T?3:1);i++)P.push({x:cx+(R()-.5)*kw*.9,y:cy+kh*.42,a:R()*6,s:(3+R()*5)*D,vx:(R()-.5)*W*.05,b:t,c:['#ff8a1e','#ffb52a','#d9304a','#ff5f7a'][R()*4|0]});
  if(T){const q=SHOW.rd||{},lim=cy+kh*.30;g.save();g.beginPath();g.rect(0,lim,W,H*2);g.clip();const f=g.createLinearGradient(0,lim,0,lim+H*.10);f.addColorStop(0,'#fff6df00');f.addColorStop(1,'#fff6df');g.fillStyle=f;g.shadowColor='#1e0c04cc';g.shadowBlur=12*D;let Y=H*.20;
   Y+=line(g,q.d||'',W/2,Y,rw*.155,mw*1.02,hf)*.98;Y+=line(g,q.m||'',W/2,Y,rw*.088,mw,hf)*1.05;Y+=line(g,q.y||'',W/2,Y,rw*.088,mw,hf)*1.15;
   const bf=BF();for(const s of wrap(g,q.t||'',rw*.036,mw,bf,'600')){g.font=`600 ${rw*.036}px ${bf}`;g.fillText(s,W/2,Y);Y+=rw*.047}Y+=rw*.055;
   Y+=line(g,A,W/2,Y,rw*.105,mw,hf)*1.02;Y+=line(g,q.a||'&',W/2,Y,rw*.056,mw,hf)*1.55;Y+=line(g,Z,W/2,Y,rw*.105,mw,hf)*.98;
   for(const s of wrap(g,q.v||'',rw*.035,mw,bf,'700')){g.font=`700 ${rw*.035}px ${bf}`;g.fillText(s,W/2,Y);Y+=rw*.046}g.restore()}
  for(let i=P.length;i--;){const m=P[i],a=t-m.b;if(a>5){P.splice(i,1);continue}const yy=m.y+(T?0:0)+a*H*.02+(T?0:0);m.y+=v*dt*H;g.save();g.globalAlpha*=cl((5-a)/1.6)*.95;g.translate(m.x+m.vx*Math.min(a,1),yy);g.rotate(m.a+a*.6);g.fillStyle=m.c;g.beginPath();g.ellipse(0,0,m.s,m.s*.6,0,0,7);g.fill();g.restore()}
  if(cy>-kh){const jig=(v>.1||T?1:.35)*Math.sin(t*34)*.8*D;g.save();g.translate(cx,cy+jig);g.rotate(Math.cos(off*7)*.02*(1-u));/* soft shadow, headlights */g.save();g.globalAlpha*=.42;g.fillStyle='#0c0502';g.filter=`blur(${7*D}px)`;g.beginPath();g.ellipse(kw*.05,kh*.03,kw*.50,kh*.49,0,0,7);g.fill();g.restore();g.globalCompositeOperation='lighter';for(const s of[-1,1]){const l=g.createLinearGradient(0,-kh*.48,0,-kh*1.05);l.addColorStop(0,'rgba(255,224,150,.34)');l.addColorStop(1,'rgba(255,224,150,0)');g.fillStyle=l;g.beginPath();g.moveTo(s*kw*.30,-kh*.45);g.lineTo(s*kw*.30-kw*.26,-kh*1.05);g.lineTo(s*kw*.30+kw*.26,-kh*1.05);g.fill()}g.globalCompositeOperation='source-over';g.drawImage(K,-kw/2,-kh/2,kw,kh);g.restore()}
  if(!T&&p<.03)chev(g,D,W/2,cy-kh*.72,0,.5+.45*Math.sin(t*4));
  g.restore();const n=g.createLinearGradient(0,0,0,H);n.addColorStop(0,'#0a0402aa');n.addColorStop(.2,'#0a040200');n.addColorStop(.75,'#0a040200');n.addColorStop(1,'#0a0402bb');g.globalAlpha=1-cl(go*1.4);g.fillStyle=n;g.fillRect(0,0,W,H);g.globalAlpha=1;if(!go)dust(g,W,H,t,D,B.sp.slice(0,18))}}};

/* ---- 2. GALI: roll the painted auto down the lane; grandmother drops the odhni; through the window to the palace ---- */
O.gali11={ms:3300,end:4300,html:()=>'',live:c=>{const S=V('gali'),K=V('auto'),A=V('dadi'),C=V('odhni'),N=V('mahal'),Q=V('mahal','-raat'),SR=V('strut'),B=base(c,60),{g}=B;let T=0,now=0;const G=M.gali11;
 const st=pull({axis:'x',len:.70,ms:4200,done:go=>{T=now;fin();buzz([10,30,10]);snd('bell');run([440,554,659,880],.22);setTimeout(()=>snd('drop'),1150);setTimeout(go,5600)}});
 return(t,go)=>{now=t;const W=c.width,H=c.height,D=B.D;g.clearRect(0,0,W,H);if(!ok(S,K,A,C,N,Q,SR))return;
  const p=st.p,e=T?t-T:0,h=H,w=h*S.width/S.height,[hx0,hy0,hx1,hy1]=G.hole,wx=w*(hx0+hx1)/2,wy=h*(hy0+hy1)/2,ww=w*(hx1-hx0),wh=h*(hy1-hy0);
  /* on wide screens the street is simply seen wider */
  const end=Math.min(wx-W/2,w-W<0?1e9:w-W),X=lp(Math.min(0,end-w*.62),end,p),o=cl((go-.10)/.62),f=o*o*(3-2*o),z=lp(1,Math.max(W/ww,H/wh)*1.22,f*f),night=es(cl((go-.42)/.42));
  g.save();g.globalAlpha=1-es(cl((go-.90)/.16));
  /* palace behind the window */{const sx=wx-X,mx=lp(sx,W/2,f),my=lp(wy,H/2,f),k=Math.max(lp(ww,W,f)/N.width,lp(wh,H,f)/N.height)*lp(1.08,1.04,f),nw=N.width*k,nh=N.height*k;g.save();if(f<1){g.beginPath();const rw=ww*z*1.06,rh=wh*z*1.06;g.rect(mx-rw/2,my-rh/2,rw,rh);g.clip()}g.drawImage(N,mx-nw/2,my-nh/2,nw,nh);if(night>0){g.globalAlpha*=night;g.drawImage(Q,mx-nw/2,my-nh/2,nw,nh);g.globalAlpha=night;g.globalCompositeOperation='lighter';for(let i=0;i<26;i++){const m=B.sp[i],y=((m.y+.2-t*.018*m.z)%1+1)%1;glow(g,(m.x+Math.sin(t*.4+m.k*9)*.02)*W,y*H*.62,(9+m.z*13)*D,'255,170,70',.62);g.fillStyle='#ffe0a0';const s=(1.6+m.z*2)*D;g.fillRect((m.x+Math.sin(t*.4+m.k*9)*.02)*W-s,y*H*.62-s*1.3,s*2,s*2.6)}g.globalCompositeOperation='source-over'}g.restore()}
  g.save();const cx=wx-X,cy=wy;g.translate(lp(cx,W/2,f),lp(cy,H/2,f));g.scale(z,z);g.translate(-cx,-cy);
  for(let i=Math.floor(X/w);i*w<X+W;i++){const q=i*w-X;if(i){g.fillStyle='#2a1a22';g.fillRect(q+w*(i%2?1-hx1:hx0)-2,wy-wh*.6,ww+4,wh*1.2)}if(i%2){g.save();g.translate(q+w,0);g.scale(-1,1);g.drawImage(S,-1,0,w+2,h);g.restore()}else g.drawImage(S,q-1,0,w+2,h)}
  /* grandmother leans over the parapet, then lets the cloth go */
  const up=T?es(cl((e-.15)/.8)):0,ay=h*G.par,aw=H*.225,ah=aw*A.height/A.width;const DD=()=>{if(up>0){g.save();g.beginPath();const k=ah*.905;g.rect(cx-W,0,W*2,up<.98?ay:ay+ah*.2);g.clip();g.drawImage(A,cx-aw/2,ay-k*up+Math.sin(t*1.6)*1.2*D,aw,ah);g.restore()}};if(up<.98)DD();
  if(T&&e>.95){const dn=1-Math.pow(1-cl((e-1.05)/1.15),3),lift=es(cl((go-.03)/.16)),cw=Math.min(W*.84,H*.44),ch=Math.min(H*.60,cw*C.height/C.width),vis=dn*(1-lift);if(vis>.004){const n=46,sh=C.height/n;g.save();g.shadowColor='#0008';g.shadowBlur=22*D;g.shadowOffsetY=12*D;g.fillStyle='#5a1020';g.fillRect(cx-cw*.46,ay+4*D,cw*.92,ch*vis*.94);g.restore();
    /* the cloth is drawn in strips so that it can breathe */for(let i=0;i<n;i++){const v=i/n,y=ay+ch*(v-(1-vis));if(y+ch/n<ay)continue;const amp=(1+6*(1-cl((e-1.2)/2)))*v*D*2.2,dx=Math.sin(t*2.2+v*5)*amp,ty=Math.max(y,ay);g.drawImage(C,0,sh*i,C.width,sh+1,cx-cw/2+dx,ty,cw,ch/n+1.2)}
    /* words */const[a,b]=who(),hf=HF(),bf=BF(),q=SHOW.rd||{},I=[];let Y=ay+ch*.17;const add=(s,px,F,wt,gap)=>{if(s)I.push([s,Y,px,F,wt]);Y+=px*gap};const mw=cw*.70;add(q.bl,cw*.044,bf,'600',1.75);for(const s of wrap(g,q.t||'',cw*.045,mw,bf,'600'))add(s,cw*.045,bf,'600',1.36);Y+=cw*.075;add(a,cw*.145,hf,'',.92);add(q.a||'&',cw*.066,hf,'',1.85);add(b,cw*.145,hf,'',.88);add(q.d,cw*.062,hf,'',1.45);add(q.v,cw*.043,bf,'600',1);
    g.textAlign='center';g.textBaseline='middle';I.forEach(([s,y,px,F,wt],i)=>{const k=es(cl((e-2.0-i*.17)/.6));const fade=1-cl(go/.055);if(k<=0||fade<=0)return;g.globalAlpha=k*fade;g.fillStyle=q.c||'#8a1420';line(g,s,cx,y+(1-k)*14*D,px,mw,F,wt)});g.globalAlpha=1}}
  if(up>=.98)DD();
  /* the auto: wheels turn with the road */
  if(!f){const aw2=Math.min(H*.375,W*.84),ah2=aw2*K.height/K.width,ax=lp(W*.46,W*.40,p)+(T?Math.pow(cl(e/1.5),2)*W*1.5:0),ay2=H*G.road,roll=(X+(T?Math.pow(cl(e/1.5),2)*W*1.5:0));if(ax-aw2/2<W){const bob=Math.sin(roll/(24*D))*1.3*D+Math.sin(t*26)*.45*D,x=ax-aw2/2,y=ay2-ah2+bob;g.save();g.fillStyle='#0007';g.filter=`blur(${5*D}px)`;g.beginPath();g.ellipse(ax,ay2-2*D,aw2*.46,aw2*.030,0,0,7);g.fill();g.restore();g.drawImage(K,x,y,aw2,ah2);const[bu,bv]=G.wheel[0];G.wheel.forEach(([u,v,r],i)=>{const q=aw2*r,X1=x+aw2*u,Y1=y+ah2*v,R1=K.width*r;g.save();g.translate(X1,Y1);g.save();g.rotate(roll/(q*1.55));g.beginPath();g.arc(0,0,q,0,7);g.clip();g.drawImage(K,K.width*bu-R1,K.height*bv-R1,R1*2,R1*2,-q,-q,q*2,q*2);g.restore();if(i)g.drawImage(SR,-q*1.013,-q*1.013,q*2.026,q*2.026);g.restore()});
     /* exhaust and dust */if(st.held||T)for(let i=0;i<7;i++){const q=(t*1.3+i/7)%1;g.globalAlpha=(1-q)*.30;g.fillStyle='#e6cfa6';g.beginPath();g.arc(x+aw2*.06-q*aw2*.30,ay2-aw2*.03-q*aw2*.07,aw2*(.014+.045*q),0,7);g.fill()}g.globalAlpha=1}
   if(!T&&p<.03)chev(g,D,ax+aw2*.60,ay2-ah2*.5,PI/2,.5+.45*Math.sin(t*4))}
  g.restore();g.restore();if(!go){const n=g.createLinearGradient(0,0,0,H);n.addColorStop(0,'#1a0806b8');n.addColorStop(.2,'#1a080600');n.addColorStop(.8,'#1a080600');n.addColorStop(1,'#1a0806cc');g.globalAlpha=T?1-cl(e):1;g.fillStyle=n;g.fillRect(0,0,W,H);g.globalAlpha=1;dust(g,W,H,t,D,B.sp.slice(0,20))}}}};
M.gali11={hole:[.820,.5105,.878,.6575],par:.242,road:.955,wheel:[[.1565,.880,.0525],[.9194,.858,.0525]]};

/* ---- 3. SHIKARA: steer the boat with a finger, the lotus leaves drift apart ---- */
O.shikara11={ms:260,end:2000,html:()=>'',live:c=>{const S=V('jheel'),K=V('shikara'),L=[V('patta1'),V('patta2'),V('kamal')],B=base(c,40),{g}=B;let T=0,now=0,lt=0,F=null,b=null,orig=null,auto=0,ta=0,clr=0,held=0,goal=null,rip=[],lr=0;
 const seed=(W,H)=>{const a=[],st=Math.min(W*.17,H*.095);let j=0;for(let y=H*.10;y<H*.80;y+=st*.80,j++)for(let x=-st*.2+(j%2?st*.5:0);x<W+st*.5;x+=st){const k=R();a.push({x:x+(R()-.5)*st*.35,y:y+(R()-.5)*st*.3,vx:0,vy:0,a:R()*6.3,w:st*(1.12+R()*.42),k:k<.24?2:k<.62?0:1,q:R()*6})}a.sort((p,q)=>(p.k==2)-(q.k==2));return a};
 setTimeout(()=>{const o=$('#op'),t=$('#tap',o);if(!t)return;orig=t.onclick;o.style.touchAction='none';const at=e=>{goal={x:e.clientX/innerWidth*c.width,y:e.clientY/innerHeight*c.height}};o.addEventListener('pointerdown',e=>{if(e.target.closest('button')||auto||T)return;held=1;at(e)});addEventListener('pointermove',e=>held&&!auto&&at(e),{passive:true});addEventListener('pointerup',()=>held=0);addEventListener('pointercancel',()=>held=0);t.onclick=()=>{if(auto||T)return;auto=1;ta=now;o.classList.add('kh')}},0);
 const done=()=>{if(T)return;T=now;fin();buzz([12,24,12]);run([523,587,698,880,1047],.2);snd('bell');setTimeout(()=>orig&&orig(),3300)};
 return(t,go)=>{const dt=Math.min(.04,t-lt||.016);lt=t;now=t;const W=c.width,H=c.height,D=B.D,o=es(cl(go));if(!ok(S,K,...L))return;if(!F||F.W!=W){F=seed(W,H);F.W=W;b={x:W/2,y:H*.625,a:0,v:0}}
  const e=T?t-T:0,kw=Math.min(W*.27,H*.15),kh=kw*K.height/K.width;
  if(auto&&!T){const q=(t-ta)/5.2;if(q<1){goal={x:W/2+Math.sin(q*PI*4.2)*Math.min(W*.33,H*.22),y:lp(H*.66,H*.20,q)}}else done()}
  if(T)goal={x:W/2,y:-H*.4};
  if(goal){const dx=goal.x-b.x,dy=goal.y-b.y,d=Math.hypot(dx,dy);const sp=T?H*.34:H*1.0;b.v=lp(b.v,d>10*D?Math.min(sp,d*3):0,.10);if(d>10*D){let A=Math.atan2(dx,-dy)-b.a;while(A>PI)A-=2*PI;while(A<-PI)A+=2*PI;b.a+=A*Math.min(1,dt*6)}const m=Math.min(b.v*dt,d);b.x+=dx/(d||1)*m;b.y+=dy/(d||1)*m}
  if(b.v>20*D&&t-lr>.16){lr=t;rip.push({x:b.x,y:b.y,t})}rip=rip.filter(r=>t-r.t<2.4);
  /* leaves are pushed by the boat and slow down again */let mid=0,cn=0;const rr=kh*.42,ux=Math.sin(b.a),uy=-Math.cos(b.a);for(const l of F){const px=l.x-b.x,py=l.y-b.y,al=cl(px*ux+py*uy,-kh*.42,kh*.42),qx=px-ux*al,qy=py-uy*al,d=Math.hypot(qx,qy)||1,R0=kw*.40+l.w*.52;if(d<R0){const f=(R0-d)*7;l.vx+=qx/d*f;l.vy+=qy/d*f;l.sp=(l.sp||0)+(R()-.5)*.4}
   if(T){const s=l.x<W/2?-1:1;l.vx+=s*W*.55*dt*cl(e*1.2)}l.vx*=.955;l.vy*=.955;l.x+=l.vx*dt;l.y+=l.vy*dt;l.a+=(l.sp||0)*dt;l.sp=(l.sp||0)*.97;if(Math.abs(l.x-W/2)<Math.min(W*.36,H*.22)&&l.y>H*.24&&l.y<H*.66){mid++}cn++}
  if(F.m0==null)F.m0=mid;clr=1-mid/(F.m0||1);if(!T&&!auto&&clr>.90)done();
  g.save();g.globalAlpha=1-es(cl((go-.4)/.55));const z=1+o*.5;g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);const q=cover(W,H,S,1.08);g.drawImage(S,q.x+Math.sin(t*.25)*W*.012,q.y+Math.cos(t*.2)*H*.01,q.w,q.h);
  for(const r of rip){const a=(t-r.t)/2.4;g.globalAlpha=(1-a)*.45*(1-o);g.strokeStyle='#cfeee6';g.lineWidth=1.6*D;g.beginPath();g.ellipse(r.x,r.y,kw*(.35+a*1.0),kw*(.35+a*1.0),0,0,7);g.stroke()}g.globalAlpha=1-es(cl((go-.4)/.55));
  /* the names float on the water */{const[A,Z]=who(),hf=HF(),bf=BF(),r=SHOW.rd||{},m=Math.min(W*.78,H*.46);g.textAlign='center';g.textBaseline='middle';g.save();g.globalAlpha*=T?lp(cl((clr-.2)/.6),1,cl(e)):cl((clr-.2)/.6);g.fillStyle='#fff1cf';g.shadowColor='#ffcf7acc';g.shadowBlur=(10+8*Math.sin(t*1.5))*D;let Y=H*.285;const wv=i=>Math.sin(t*1.1+i)*2.5*D;line(g,r.bl||'',W/2,Y+wv(0),m*.062,m,bf,'600');Y+=m*.20;line(g,A,W/2+wv(1),Y,m*.21,m,hf);Y+=m*.165;line(g,r.a||'&',W/2+wv(2),Y,m*.10,m,hf);Y+=m*.165;line(g,Z,W/2+wv(3),Y,m*.21,m,hf);Y+=m*.21;line(g,r.d||'',W/2+wv(4),Y,m*.10,m,hf);Y+=m*.115;line(g,r.v||'',W/2,Y+wv(5),m*.058,m,bf,'600');g.restore()}
  for(const l of F){const I=L[l.k],s=l.w*(l.k==2?.86:1),h=s*I.height/I.width;g.save();g.translate(l.x+Math.sin(t*.7+l.q)*2*D,l.y+Math.cos(t*.6+l.q)*2*D);g.rotate(l.a+Math.sin(t*.5+l.q)*.04);g.save();g.globalAlpha*=.35;g.fillStyle='#021a18';g.beginPath();g.ellipse(4*D,7*D,s*.47,h*.47,0,0,7);g.fill();g.restore();g.drawImage(I,-s/2,-h/2,s,h);g.restore()}
  g.save();g.translate(b.x,b.y+Math.sin(t*1.6)*2*D);g.rotate(b.a+Math.sin(t*1.2)*.02);g.save();g.globalAlpha*=.45;g.fillStyle='#02100f';g.beginPath();g.ellipse(6*D,10*D,kw*.42,kh*.48,0,0,7);g.fill();g.restore();g.drawImage(K,-kw/2,-kh/2,kw,kh);g.restore();
  if(!T&&!goal)chev(g,D,W/2,b.y-kh*.68,0,.5+.45*Math.sin(t*4));
  g.restore();if(!go){const n=g.createLinearGradient(0,0,0,H);n.addColorStop(0,'#02100ecc');n.addColorStop(.2,'#02100e00');n.addColorStop(.78,'#02100e00');n.addColorStop(1,'#02100edd');g.fillStyle=n;g.globalAlpha=T?1-cl(e):1;g.fillRect(0,0,W,H);g.globalAlpha=1;dust(g,W,H,t,D,B.sp.slice(0,22))}}}};
})();
