/* InviteMahal shared invitation engine.
   A design page sets window.INV = {...} and calls INVITE.mount(). The intro calls INVITE.go() when it has opened. */
(function(){
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
/* ---- bhasha: INV.lang = 'mr' (Marathi) ya 'hl' (Hinglish) */
const LANGS={
mr:{dig:1,days:['रविवार','सोमवार','मंगळवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],mon:['जानेवारी','फेब्रुवारी','मार्च','एप्रिल','मे','जून','जुलै','ऑगस्ट','सप्टेंबर','ऑक्टोबर','नोव्हेंबर','डिसेंबर'],
 part:['सकाळी','दुपारी','सायंकाळी','रात्री'],baje:'वाजता',title:'शुभविवाह',invite:'आमच्या घरच्या मंगल कार्यास आपण सहकुटुंब, सहपरिवार उपस्थित राहून वधू-वरांस शुभाशीर्वाद द्यावेत, ही नम्र विनंती.',
 pk:'दोन मने, एक प्रवास',ph:'वर आणि वधू',groom:'वर',bride:'वधू',sk:'एक गोड गुपित',sh:'लग्नाची तारीख उघडून पाहा',ss:'सोनेरी कार्डावर बोट फिरवा',sc:'✦  इथे बोट फिरवा  ✦',sl:'बोट फिरवून तारीख उघडा',
 cd:'शुभ मुहूर्त',cu:['दिवस','तास','मिनिटे','सेकंद'],eh:'मंगल सोहळे',es:'आपली उपस्थिती हाच आमचा खरा आनंद',en:'सोहळा',map:'मार्ग पाहा',cal:'कॅलेंडरमध्ये जोडा',
 gk:'जपून ठेवलेले क्षण',gh:'आमच्या आठवणी',gb:n=>`फोटो ${n} मोठा करा`,rh:'आपण येताय ना?',rs:'कृपया कळवा, म्हणजे आपले स्वागत मनापासून करता येईल',yes:'हो, नक्की येणार',no:'या वेळी जमणार नाही',yn:'येणार की नाही',
 rw:'कोणत्या सोहळ्यांना येणार?',rn:'आपले नाव',rp:'उदा. पाटील परिवार',rc:'किती जण येणार?',less:'एक कमी',more:'एक जास्त',send:'WhatsApp वर उत्तर पाठवा',
 close:'आपल्या आगमनाची आतुरतेने वाट पाहत आहोत',fk:'आपले नम्र',ty:'आमच्या आनंदात सहभागी झाल्याबद्दल मनःपूर्वक आभार',demo:'हे नमुना निमंत्रण आहे. नावे आणि तारखा काल्पनिक आहेत.',by:'निमंत्रण:',shut:'बंद करा',music:'संगीत',scroll:'आपोआप स्क्रोल',and:'आणि',we:'आम्ही',
 my:(n,g,b,k,e)=>`नमस्कार!${n?` ${n} यांच्याकडून:`:''} ${g} आणि ${b} यांच्या लग्नाला आम्ही ${k} जण नक्की येणार.${e?'\nसोहळे: '+e:''}\nमनःपूर्वक अभिनंदन!`,
 mn:(n,g,b)=>`नमस्कार!${n?` ${n} यांच्याकडून:`:''} ${g} आणि ${b} यांना खूप खूप शुभेच्छा. या वेळी येणे जमणार नाही, क्षमस्व.`},
hi:{dig:0,days:['रविवार','सोमवार','मंगलवार','बुधवार','गुरुवार','शुक्रवार','शनिवार'],mon:['जनवरी','फ़रवरी','मार्च','अप्रैल','मई','जून','जुलाई','अगस्त','सितंबर','अक्टूबर','नवंबर','दिसंबर'],
 part:['सुबह','दोपहर','शाम','रात'],baje:'बजे',title:'शुभ विवाह',invite:'हमारे परिवार के इस मंगल अवसर पर आप सपरिवार पधारकर वर-वधू को अपना आशीर्वाद दें।',
 pk:'दो मन, एक सफ़र',ph:'वर और वधू',groom:'वर',bride:'वधू',sk:'एक छोटा सा राज़',sh:'शादी की तारीख़ खोलिए',ss:'सुनहरे कार्ड पर उंगली फेरिए',sc:'✦  यहाँ उंगली फेरिए  ✦',sl:'कार्ड खुरचकर तारीख़ खोलिए',
 cd:'शुभ मुहूर्त',cu:['दिन','घंटे','मिनट','सेकंड'],eh:'मंगल कार्यक्रम',es:'आपका आना ही हमारे लिए सबसे बड़ा उपहार है',en:'रस्म',map:'रास्ता देखें',cal:'कैलेंडर में जोड़ें',
 gk:'सँजोए हुए पल',gh:'हमारी यादें',gb:n=>`फ़ोटो ${n} बड़ी करें`,rh:'आप आ रहे हैं न?',rs:'कृपया बता दें, ताकि हम आपका स्वागत दिल से कर सकें',yes:'जी हाँ, ज़रूर आएँगे',no:'इस बार नहीं आ पाएँगे',yn:'आएँगे या नहीं',
 rw:'किन रस्मों में आएँगे?',rn:'आपका नाम',rp:'जैसे: वर्मा परिवार',rc:'कितने लोग?',less:'एक कम',more:'एक ज़्यादा',send:'WhatsApp पर जवाब भेजें',
 close:'आपके आगमन की प्रतीक्षा में',fk:'सादर',ty:'हमारे साथ इस पल को जीने के लिए दिल से धन्यवाद',demo:'यह नमूना निमंत्रण है। नाम और तारीख़ें काल्पनिक हैं।',by:'निमंत्रण:',shut:'बंद करें',music:'संगीत',scroll:'अपने आप स्क्रॉल',and:'और',we:'हम',
 my:(n,g,b,k,e)=>`नमस्ते!${n?` ${n} की ओर से:`:''} ${g} और ${b} की शादी में हम ${k} लोग ज़रूर आएँगे।${e?'\nरस्में: '+e:''}\nबहुत-बहुत बधाई!`,
 mn:(n,g,b)=>`नमस्ते!${n?` ${n} की ओर से:`:''} ${g} और ${b} को ढेर सारी शुभकामनाएँ। इस बार हम नहीं आ पाएँगे, क्षमा करें।`},
en:{days:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],mon:['January','February','March','April','May','June','July','August','September','October','November','December'],
 tm:1,title:'Wedding Invitation',invite:'Together with our families, we invite you to celebrate our wedding with us.',
 pk:'Two hearts, one journey',ph:'The Bride and Groom',groom:'Groom',bride:'Bride',sk:'A little secret',sh:'Uncover the date',ss:'Rub the golden card with your finger',sc:'✦  Rub here  ✦',sl:'Rub the card to uncover the date',
 cd:'Counting down',cu:['Days','Hours','Minutes','Seconds'],eh:'The celebrations',es:'Your presence is the gift we are waiting for',en:'Event',map:'Get directions',cal:'Add to calendar',
 gk:'Moments we keep',gh:'Our story in pictures',gb:n=>`Enlarge photo ${n}`,rh:'Will you be there?',rs:'Let us know, so we can welcome you well',yes:"Yes, we'll be there",no:"Sorry, can't make it",yn:'Coming or not',
 rw:'Which events will you attend?',rn:'Your name',rp:'e.g. The Fernandes family',rc:'How many guests?',less:'One less',more:'One more',send:'Send reply on WhatsApp',
 close:'We look forward to seeing you',fk:'With love',ty:'Thank you for being part of our story',demo:'This is a sample invitation. Names and dates are fictional.',by:'Invitation by',shut:'Close',music:'Music',scroll:'Auto scroll',and:'&',we:'We',
 my:(n,g,b,k,e)=>`Hello!${n?` This is ${n}.`:''} ${k} of us will be at ${g} and ${b}'s wedding.${e?'\nEvents: '+e:''}\nCongratulations!`,
 mn:(n,g,b)=>`Hello!${n?` This is ${n}.`:''} Our warmest wishes to ${g} and ${b}. Sorry, we can't make it this time.`},
hl:{days:['Ravivar','Somvar','Mangalvar','Budhvar','Guruvar','Shukravar','Shanivar'],mon:['January','February','March','April','May','June','July','August','September','October','November','December'],
 part:['Subah','Dopahar','Shaam','Raat'],baje:'baje',title:'Shubh Vivah',invite:'Hamare ghar ke shubh vivah mein aapko saparivaar saadar aamantrit karte hain.',
 pk:'Do dil, ek safar',ph:'Dulha aur Dulhan',groom:'Dulha',bride:'Dulhan',sk:'Ek chhota sa raaz',sh:'Tareekh ragad kar dekho',ss:'Ungli se sunehre card ko ragdo',sc:'✦  Yahan ragdo  ✦',sl:'Card ragad kar tareekh kholo',
 cd:'Shubh muhurat',cu:['Din','Ghante','Minute','Second'],eh:'Shubh avsar',es:'Aapke aane se hamari khushi badhegi',en:'Rasm',map:'Rasta dekho',cal:'Calendar mein jodo',
 gk:'Kuch pal, kuch yaadein',gh:'Hamari tasveerein',gb:n=>`Photo ${n} badi karo`,rh:'Aap aayenge na?',rs:'Bata dijiye, taaki hum aapka swagat achhe se kar sakein',yes:'Haan, zaroor aayenge',no:'Is baar nahi aa paayenge',yn:'Aayenge ya nahi',
 rw:'Kin rasmon mein aayenge',rn:'Aapka naam',rp:'Jaise: Verma parivaar',rc:'Kitne log',less:'Ek kam',more:'Ek zyada',send:'WhatsApp par jawab bhejo',
 close:'आपके आगमन की प्रतीक्षा में',fk:'',ty:'Hamari khushi mein shaamil hone ke liye dil se dhanyavaad',demo:'Yeh demo invitation hai. Naam aur tareekh sample hain.',by:'Invitation by',shut:'Band karo',music:'Music',scroll:'Apne aap scroll',and:'&',we:'Hum',
 my:(n,g,b,k,e)=>`Namaste!${n?` ${n} ki taraf se:`:''} ${g} aur ${b} ki shaadi mein hum ${k} log aayenge.${e?'\nRasmein: '+e:''}\nBahut bahut badhai!`,
 mn:(n,g,b)=>`Namaste!${n?` ${n} ki taraf se:`:''} ${g} aur ${b} ko dher saari shubhkamnayein. Is baar hum aa nahi paayenge, maaf kijiyega.`}};
let T=LANGS.mr;
const N=x=>T.dig?String(x).replace(/\d/g,d=>'०१२३४५६७८९'[d]):String(x);
const pd=(d,t)=>{const[y,m,dd]=d.split('-').map(Number);const[h,mi]=(t||'00:00').split(':').map(Number);return new Date(y,m-1,dd,h,mi)};
const fd=x=>`${T.days[x.getDay()]}, ${N(x.getDate())} ${T.mon[x.getMonth()]} ${N(x.getFullYear())}`;
const ft=x=>{const H=x.getHours(),m=x.getMinutes();if(T.tm)return`${H%12||12}:${String(m).padStart(2,'0')} ${H<12?'am':'pm'}`;return`${T.part[H<12?0:H<16?1:H<20?2:3]} ${N(H%12||12)}${m?':'+N(String(m).padStart(2,'0')):''} ${T.baje}`};
const P={
 haldi:'M8 22h32l-3 10a10 10 0 0 1-10 7h-6a10 10 0 0 1-10-7Z|M14 22c0-6 4-9 10-9s10 3 10 9|M24 13V8|M20 9c2-3 6-3 8 0',
 mehendi:'M17 40V22a3 3 0 0 1 6 0v-8a3 3 0 0 1 6 0v8|M29 18a3 3 0 0 1 6 0v12c0 6-4 10-10 10h-1c-5 0-8-3-10-7l-4-7a3 3 0 0 1 5-3l2 3|M24 30a3 3 0 1 0 0 .1',
 sangeet:'M18 34V12l18-4v22|M18 34a5 5 0 1 1-5-5 5 5 0 0 1 5 5Z|M36 30a5 5 0 1 1-5-5 5 5 0 0 1 5 5Z',
 shaadi:'M24 6c5 6 9 10 9 17a9 9 0 0 1-18 0c0-4 2-7 4-9 0 4 2 6 4 6-1-5 0-9 1-14Z|M10 40h28|M14 40l3-6h14l3 6',
 baraat:'M10 38l4-12 6-3 4-9 6 2 2 6 6 4-2 4-6-2-4 4 2 6|M14 26l-4-2|M24 14l-2-6 4 2',
 varat:'M14 12c-4 0-6 5-6 12s2 12 6 12 6-5 6-12-2-12-6-12Z|M14 12h20c4 0 6 5 6 12s-2 12-6 12H14|M22 13l7 22M31 13l-6 22|M14 22v4|M36 8l6-4',
 reception:'M16 8h16l-2 12a6 6 0 0 1-12 0Z|M24 26v12|M17 40h14|M8 12l3 2|M40 12l-3 2|M24 4v-2',
 tilak:'M24 6c4 6 6 10 6 14a6 6 0 0 1-12 0c0-4 2-8 6-14Z|M24 26v14|M18 40h12',
 sagai:'M24 18a11 11 0 1 1 0 22 11 11 0 0 1 0-22Z|M18 10l6-6 6 6-6 6Z',
 puja:'M10 34h28|M12 34c0-8 5-13 12-13s12 5 12 13|M24 21V9|M24 9c2-2 2-4 0-6-2 2-2 4 0 6Z|M8 40h32'};
const icon=k=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(P[k]||P.puja).split('|').map(d=>`<path d="${d}"/>`).join('')}</svg>`;
const ORN='<svg class="orn" viewBox="0 0 150 22" aria-hidden="true"><path d="M0 11h52M98 11h52" stroke="currentColor" stroke-width="1.5"/><path d="M75 2l7 9-7 9-7-9Z" fill="currentColor"/><circle cx="60" cy="11" r="3" fill="currentColor"/><circle cx="90" cy="11" r="3" fill="currentColor"/></svg>';
const cal=(e,c)=>{const s=pd(e.d,e.t),x=new Date(s.getTime()+3*3600e3),f=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'T'+String(d.getHours()).padStart(2,'0')+String(d.getMinutes()).padStart(2,'0')+'00';
 return`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.n+': '+(c.bride?c.groom+' & '+c.bride:c.groom))}&dates=${f(s)}/${f(x)}&ctz=Asia/Kolkata&location=${encodeURIComponent(e.v||'')}`};
const map=e=>e.map||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.v||'')}`;
const AV=k=>k=='g'?`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="avg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe3b3"/><stop offset="1" stop-color="#f2b56b"/></linearGradient></defs><rect width="200" height="200" fill="url(#avg)"/><path d="M40 200c4-40 26-58 60-58s56 18 60 58Z" fill="#f3e2c2"/><path d="M78 150l22 26 22-26" fill="none" stroke="#c48a2c" stroke-width="5"/><ellipse cx="100" cy="102" rx="30" ry="36" fill="#c98a5e"/><path d="M64 88c-2-30 18-46 38-46 22 0 40 14 36 46-10-12-24-16-37-16s-27 4-37 16Z" fill="#b3122b"/><path d="M66 86c12-14 22-18 35-18 14 0 26 4 36 18" fill="none" stroke="#f2c14e" stroke-width="5"/><path d="M128 50c8-12 10-24 4-32 10 6 12 22 2 36Z" fill="#f2c14e"/><circle cx="118" cy="60" r="6" fill="#fff4d6"/><g stroke="#fff6df" stroke-width="4.5" stroke-linecap="round" stroke-dasharray=".1 6.5" fill="none"><path d="M70 88Q100 78 131 88"/><path d="M70 90v50"/><path d="M131 90v50"/></g><path d="M97 80v9" stroke="#c0141e" stroke-width="4" stroke-linecap="round"/></svg>`:`<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="avb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd8e0"/><stop offset="1" stop-color="#f39aae"/></linearGradient></defs><rect width="200" height="200" fill="url(#avb)"/><path d="M30 200c6-46 30-66 70-66s64 20 70 66Z" fill="#b3122b"/><path d="M48 200c4-30 22-48 52-48s48 18 52 48" fill="none" stroke="#f2c14e" stroke-width="5"/><path d="M58 120c-6-50 14-82 42-82s48 32 42 82c-10-40-22-56-42-56S68 80 58 120Z" fill="#c2183a"/><path d="M60 118c-4-42 12-74 40-74" fill="none" stroke="#f2c14e" stroke-width="4"/><ellipse cx="100" cy="104" rx="27" ry="33" fill="#d39a70"/><circle cx="100" cy="78" r="4" fill="#b3122b"/><circle cx="88" cy="112" r="5" fill="none" stroke="#f2c14e" stroke-width="2.5"/><path d="M74 96c8-14 44-14 52 0" fill="none" stroke="#f2c14e" stroke-width="3"/><g stroke="#fff6df" stroke-width="4.5" stroke-linecap="round" stroke-dasharray=".1 6.5" fill="none"><path d="M72 90Q100 80 128 90"/><path d="M72 92v52"/><path d="M128 92v52"/></g></svg>`;
function scratch(){const box=$('.scr'),cv=box&&box.querySelector('canvas');if(!cv)return;const r=box.getBoundingClientRect(),dp=Math.min(2,devicePixelRatio||1);cv.width=r.width*dp;cv.height=r.height*dp;const g=cv.getContext('2d');
 const gr=g.createLinearGradient(0,0,cv.width,cv.height);gr.addColorStop(0,'#b8862b');gr.addColorStop(.35,'#f7dc8c');gr.addColorStop(.6,'#c99a3c');gr.addColorStop(1,'#f3d27a');g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);
 g.fillStyle='#ffffff22';for(let i=0;i<260;i++){g.beginPath();g.arc(Math.random()*cv.width,Math.random()*cv.height,Math.random()*2*dp,0,7);g.fill()}
 g.fillStyle='#5a3a06';g.font=`600 ${15*dp}px ${getComputedStyle(document.body).fontFamily}`;g.textAlign='center';g.fillText(T.sc,cv.width/2,cv.height/2+5*dp);
 g.globalCompositeOperation='destination-out';let down=false,done=false;
 const at=e=>{const b=cv.getBoundingClientRect();return[(e.clientX-b.left)*dp,(e.clientY-b.top)*dp]};
 const rub=e=>{if(!down||done)return;const[x,y]=at(e);g.beginPath();g.arc(x,y,24*dp,0,7);g.fill();check()};
 let n=0;const check=()=>{if(++n%8)return;const d=g.getImageData(0,0,cv.width,cv.height).data;let c=0;for(let i=3;i<d.length;i+=64)if(d[i]<20)c++;if(c/(d.length/64)>.45){done=true;cv.style.transition='opacity .8s';cv.style.opacity=0;box.classList.add('done');burst(box)}};
 cv.addEventListener('pointerdown',e=>{down=true;cv.setPointerCapture(e.pointerId);pause();rub(e)});cv.addEventListener('pointermove',rub);cv.addEventListener('pointerup',()=>down=false);
 cv.addEventListener('keydown',e=>{if(e.key=='Enter'||e.key==' '){done=true;cv.style.opacity=0;box.classList.add('done')}});cv.tabIndex=0}
function rasm(){const l=document.createElement('link'),k=document.createElement('script');l.rel='stylesheet';l.href='rasm.css';l.onload=()=>{k.src='rasm.js';k.onload=()=>window.RASM(C.events.map(e=>{const d=pd(e.d,e.t);return{n:e.n,k:e.k,rs:e.rs,D:{d:N(d.getDate()),m:T.mon[d.getMonth()],w:T.days[d.getDay()]}}}));document.head.append(k)};document.head.append(l)}
function tarikh(){if(C.scr||C.tk=='scratch'||!$('#s-sc'))return;const l=document.createElement('link'),k=document.createElement('script');l.rel='stylesheet';l.href='tarikh.css';l.onload=()=>{k.src='tarikh.js';k.onload=()=>{const e=C.events.find(e=>e.main)||C.events[C.events.length-1],M=pd(e.d,e.t);window.TARIKH({o:M,n:N,mon:T.mon,day:T.days,Y:M.getFullYear(),d:N(M.getDate()),m:T.mon[M.getMonth()],y:N(M.getFullYear()),w:T.days[M.getDay()],t:T.title,full:fd(M)})};document.head.append(k)};document.head.append(l)}
function burst(el){const b=el.getBoundingClientRect();for(let i=0;i<36;i++){const p=document.createElement('i');p.className='cf';p.style.cssText=`left:${b.left+b.width/2}px;top:${b.top+b.height/2}px;--dx:${(Math.random()-.5)*360}px;--dy:${-80-Math.random()*220}px;background:${['#f2c14e','#e2354f','#ff9a3c','#fff'][i%4]}`;document.body.append(p);setTimeout(()=>p.remove(),1600)}}
function petals(){const P=C.petals;if(!P||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const cv=document.createElement('canvas');cv.className='petals';document.body.append(cv);const g=cv.getContext('2d');let W,H;const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
 const A=Array.from({length:P.count||22},()=>({x:Math.random()*W,y:Math.random()*H,s:6+Math.random()*8,v:20+Math.random()*30,w:Math.random()*6,r:Math.random()*6,c:P.colors[Math.random()*P.colors.length|0]}));let t0=0;
 const fr=t=>{const dt=Math.min(.05,(t-(t0||t))/1e3);t0=t;g.clearRect(0,0,W,H);for(const p of A){p.y+=p.v*dt;p.w+=dt*1.3;p.r+=dt*1.6;p.x+=Math.sin(p.w)*18*dt;if(p.y>H+20){p.y=-20;p.x=Math.random()*W}
  g.save();g.translate(p.x,p.y);g.rotate(p.r);g.scale(1,Math.abs(Math.cos(p.r*.7))*.7+.3);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,p.s*.55,p.s,0,0,7);g.fill();g.restore()}requestAnimationFrame(fr)};requestAnimationFrame(fr)}
const setT=()=>{T=Object.assign({},LANGS[window.INV.lang]||LANGS.mr,window.INV.T||{})};let C,AUD,SPEED=55,auto=false,idleT,last=0,acc=0,raf;
/* mehmaan ka naam: link ke aakhir mein #m=Naam. Naam server par nahi jaata, sirf phone par dikhta hai */
const guest=(()=>{try{return decodeURIComponent((/[#&]m=([^&]*)/.exec(location.hash)||[])[1]||'').replace(/\+/g,' ').trim().slice(0,60)}catch(e){return''}})();
function naam(){if(!guest)return;const L={mr:['सप्रेम निमंत्रण','खास तुमच्यासाठी एक निमंत्रण आले आहे'],hi:['सादर निमंत्रण','ख़ास आपके नाम एक बुलावा आया है'],en:['Specially for you','An invitation has arrived in your name'],hl:['Khaas aapke liye','Aapke naam ek bulawa aaya hai']}[window.INV.lang]||['',''];
 const d=document.createElement('div');d.id='naam';d.className='n'+[...(location.pathname.split('/').pop()||'x')].reduce((a,c)=>(a*33+c.charCodeAt(0)*7)%9973,7)%4;d.innerHTML='<svg viewBox="0 0 300 40" aria-hidden="true"><path d="M0 20h118M182 20h118" stroke="currentColor" stroke-width="1.6"/><path d="M150 4l12 16-12 16-12-16Z" fill="currentColor"/><circle cx="128" cy="20" r="4" fill="currentColor"/><circle cx="172" cy="20" r="4" fill="currentColor"/></svg><p></p><h1></h1><small></small>';
 d.querySelector('p').textContent=L[0];d.querySelector('small').textContent=L[1];const h=d.querySelector('h1');const seg=window.Intl&&Intl.Segmenter?[...new Intl.Segmenter().segment(guest)].map(x=>x.segment):[guest];const lat=/^[\x20-\x7e]+$/.test(guest);(lat?seg:guest.split(/(\s+)/)).forEach((c,i)=>{const b=document.createElement('span');b.textContent=c;b.style.animationDelay=(.12+i*(lat?.035:.16))+'s';h.append(b)});
 document.body.append(d);const off=()=>{d.classList.add('x');setTimeout(()=>d.remove(),500)};d.onclick=off;setTimeout(off,matchMedia('(prefers-reduced-motion: reduce)').matches?1500:2200)}
function mount(){
 C=window.INV;setT();const c=C.couple||{groom:C.solo.name,bride:''},main=C.events.find(e=>e.main)||C.events[C.events.length-1],M=pd(main.d,main.t);
 // computer par: poori screen ka background
 if(C.wide){const H=document.documentElement,w=document.createElement('div');w.id='wide';H.classList.add('bgd');H.classList.add('bgd');H.classList.add('bgd');H.style.setProperty('--w',`url(${C.wide}.webp)`);document.body.prepend(w);const q=matchMedia('(min-width:900px) and (min-aspect-ratio:1/1)'),f=()=>H.classList.toggle('wd',q.matches);f();q.addEventListener('change',f);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('pointermove',e=>{if(e.pointerType!='mouse')return;w.style.setProperty('--px',((e.clientX/innerWidth-.5)*-22).toFixed(1)+'px');w.style.setProperty('--py',((e.clientY/innerHeight-.5)*-14).toFixed(1)+'px')},{passive:true})}
 const root=$('#inv');
 root.innerHTML=`
 <section class="sec rv" id="s-who">
  ${C.blessing?`<p class="dev" style="font-size:20px;color:var(--acc2)">${esc(C.blessing)}</p>`:''}
  <h2 style="margin-top:10px">${esc(C.title||T.title)}</h2>${ORN}
  <p class="lead">${esc(C.invite||T.invite)}</p>
 </section>
 ${C.solo?`<section class="sec rv" id="s-pair"><p class="kick">${esc(C.solo.kick||"")}</p><h2>${esc(C.solo.full||C.solo.name)}</h2>${ORN}${C.solo.photo?`<img class="solo" src="${esc(C.solo.photo)}" alt="">`:""}<p class="quote">${esc(C.solo.text||"")}</p></section>`:`<section class="sec" id="s-pair">
  <p class="kick rv">${T.pk}</p><h2 class="rv">${T.ph}</h2>${ORN}
  <div class="pair">
   <article class="pc rv"><div class="ph">${c.groomPhoto?`<img src="${esc(c.groomPhoto)}" alt="${esc(c.groom)}">`:AV('g')}</div><p class="role">${T.groom}</p><h3>${esc(c.groomFull||c.groom)}</h3><p class="par">${esc(c.groomP||'')}</p></article>
   <p class="amp rv" aria-hidden="true">${T.dig?"व":"&amp;"}</p>
   <article class="pc rv"><div class="ph">${c.bridePhoto?`<img src="${esc(c.bridePhoto)}" alt="${esc(c.bride)}">`:AV('b')}</div><p class="role">${T.bride}</p><h3>${esc(c.brideFull||c.bride)}</h3><p class="par">${esc(c.brideP||'')}</p></article>
  </div>
  ${C.quote?`<p class="quote rv">${esc(C.quote)}</p>`:''}
 </section>`}
 <section class="sec rv" id="s-sc">
  <p class="kick">${T.sk}</p><h2>${T.sh}</h2>${ORN}
  <p class="sub">${T.ss}</p>
  <div class="scr"><div class="scr-in">${C.scr?`<span>${esc(C.scr[0])}</span><b>${esc(C.scr[1])}</b><span>${esc(C.scr[2])}</span>`:`<span>${T.title}</span><b>${N(M.getDate())} ${T.mon[M.getMonth()]}</b><span>${N(M.getFullYear())} · ${T.days[M.getDay()]}</span>`}</div><canvas aria-label="${T.sl}" role="button"></canvas></div>
 </section>
 <section class="sec rv" id="s-cd">
  <h2>${T.cd}</h2>${ORN}
  <p class="date">${fd(M)}</p><p class="sub">${ft(M)} · ${esc(main.v)}</p>
  <div class="cd" aria-live="off"><div><b id="cd-d">0</b><span>${T.cu[0]}</span></div><div><b id="cd-h">0</b><span>${T.cu[1]}</span></div><div><b id="cd-m">0</b><span>${T.cu[2]}</span></div><div><b id="cd-s">0</b><span>${T.cu[3]}</span></div></div>
 </section>
 <section class="sec" id="s-ev">
  <h2 class="rv">${T.eh}</h2>${ORN}
  <p class="sub rv">${T.es}</p>
  <div class="evs">${C.events.map((e,i)=>{const d=pd(e.d,e.t);return`<article class="ev rv" data-i="${i}"><span class="ic">${icon(e.k)}</span><div><p class="no">${T.en} ${N(String(i+1).padStart(2,'0'))}</p><h3>${esc(e.n)}</h3>${e.hi?`<p class="hi">${esc(e.hi)}</p>`:''}${e.desc?`<p class="desc">${esc(e.desc)}</p>`:''}<p class="when">${fd(d)} · ${ft(d)}</p><p class="where">${esc(e.v)}</p><div class="act"><a class="btn s" href="${map(e)}" target="_blank" rel="noopener">${T.map}</a><a class="btn o s" href="${cal(e,c)}" target="_blank" rel="noopener">${T.cal}</a></div></div></article>`}).join('')}</div>
 </section>
 ${C.photos&&C.photos.length?`<section class="sec" id="s-gal"><p class="kick rv">${T.gk}</p><h2 class="rv">${T.gh}</h2>${ORN}<div class="pol">${C.photos.map((p,i)=>`<button class="rv" style="--r:${[-4,3,-2,4,-3,2][i%6]}deg" data-src="${esc(p.src)}" aria-label="${T.gb(N(i+1))}"><img src="${esc(p.src)}" alt="${esc(p.alt||'')}" loading="lazy"><small>${esc(p.cap||'')}</small></button>`).join('')}</div></section>`:''}
 ${C.extra||""}
 <section class="sec rv" id="s-rsvp">
  <h2>${T.rh}</h2>${ORN}
  <p class="sub">${T.rs}</p>
  <form class="rs" id="rs">
   <div class="yn" role="radiogroup" aria-label="${T.yn}"><button type="button" role="radio" aria-checked="true" data-v="1">${T.yes}</button><button type="button" role="radio" aria-checked="false" data-v="0">${T.no}</button></div>
   <fieldset class="evf"><legend>${T.rw}</legend><div class="chk">${C.events.map((e,i)=>`<label><input type="checkbox" value="${esc(e.n)}" checked>${esc(e.n)}</label>`).join('')}</div></fieldset>
   <label>${T.rn}<input id="rs-n" autocomplete="name" placeholder="${T.rp}"></label>
   <div class="gst"><span>${T.rc}</span><div><button type="button" id="rs-m" aria-label="${T.less}">−</button><output id="rs-c">${N(2)}</output><button type="button" id="rs-p" aria-label="${T.more}">+</button></div></div>
   <a class="btn" id="rs-y" href="#" target="_blank" rel="noopener">${T.send}</a>
  </form>
 </section>
 <footer class="end rv">
  ${ORN}<p class="dev" style="margin-top:16px">${esc(C.closing||T.close)}</p>
  ${T.fk?`<p class="fk">${T.fk}</p>`:''}<p class="fam">${esc(C.family||'')}</p><p class="ty">${T.ty}</p><p class="tyn">${esc(c.groom)}${c.bride?` <span>${T.and}</span> ${esc(c.bride)}`:""}</p>
  <small>${C.demo?T.demo+'<br>':''}${T.by} <a href="${C.home||'index.html'}">InviteMahal</a></small>
 </footer>
 <div class="lb" id="lb" role="dialog" aria-label="Photo"><img alt=""><button aria-label="${T.shut}">×</button></div>
 <div class="ctl hide" id="ctl">
  <button id="b-mu" aria-pressed="true" aria-label="${T.music}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg></button>
  ${C.demo?`<button id="b-ch" aria-label="Change music"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h11M4 11h11M4 16h6"/><path d="M16 19V9l4-1"/><circle cx="14.2" cy="19" r="2"/></svg></button>`:''}
  <button id="b-as" aria-pressed="false" aria-label="${T.scroll}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M6 14l6 6 6-6"/></svg></button>
 </div>`;
 if(C.demo){const k=document.createElement('script');k.src='ga.js';document.head.append(k)}
 if(C.demo){const d=document.createElement('p');d.className='demo';d.textContent=T.dig?'नमुना · InviteMahal':window.INV.lang=='hi'?'नमूना · InviteMahal':'Demo · InviteMahal';document.body.append(d)}
 // countdown
 const tick=()=>{let s=Math.max(0,(M-Date.now())/1e3|0);$('#cd-d').textContent=N(s/86400|0);$('#cd-h').textContent=N((s%86400)/3600|0);$('#cd-m').textContent=N((s%3600)/60|0);$('#cd-s').textContent=N(s%60)};tick();setInterval(tick,1000);
 // reveal
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 document.querySelectorAll('.rv').forEach(x=>io.observe(x));
 // lightbox
 const lb=$('#lb');document.querySelectorAll('.pol button').forEach(b=>b.onclick=()=>{lb.querySelector('img').src=b.dataset.src;lb.classList.add('on');pause()});
 lb.onclick=e=>{if(e.target!==lb.querySelector('img'))lb.classList.remove('on')};
 // rsvp
 const num=(C.whatsapp||'').replace(/\D/g,'');
 const wa=t=>`https://wa.me/${num}?text=${encodeURIComponent(t)}`;
 let yes=1,cnt=2;
 document.querySelectorAll('.yn button').forEach(b=>b.onclick=()=>{yes=+b.dataset.v;document.querySelectorAll('.yn button').forEach(x=>x.setAttribute('aria-checked',x===b));$('.evf').hidden=!yes;$('.gst').hidden=!yes;upd()});
 $('#rs-m').onclick=()=>{cnt=Math.max(1,cnt-1);$('#rs-c').textContent=N(cnt);upd()};$('#rs-p').onclick=()=>{cnt=Math.min(20,cnt+1);$('#rs-c').textContent=N(cnt);upd()};
 const upd=()=>{const n=$('#rs-n').value.trim(),ev=[...document.querySelectorAll('.chk input:checked')].map(x=>x.value).join(', ');
  $('#rs-y').href=wa(yes?T.my(n,c.groom,c.bride,N(cnt),ev):T.mn(n,c.groom,c.bride))};
 $('#rs').addEventListener('input',upd);$('#rs').addEventListener('change',upd);$('#rs').addEventListener('submit',e=>e.preventDefault());upd();
 if(guest&&$('#rs-n')){$('#rs-n').value=guest;upd()}
 scratch();petals();naam();rasm();tarikh();
 // music
 const qm=C.demo&&new URLSearchParams(location.search).get('m');if(qm&&/^[a-z-]{2,12}$/.test(qm))C.music=qm+'.mp3';
 if($('#b-ch'))$('#b-ch').onclick=()=>gaane();
 if(C.music){AUD=new Audio(C.music);AUD.loop=true;AUD.volume=.7;AUD.preload='auto'}
 $('#b-mu').onclick=()=>{if(!AUD)return;const on=AUD.paused;on?AUD.play().catch(()=>{}):AUD.pause();$('#b-mu').setAttribute('aria-pressed',on)};
 $('#b-as').onclick=()=>{auto?stop():start(true)};
 for(const ev of['pointerdown','wheel','touchstart','keydown'])addEventListener(ev,e=>{if(e.target.closest&&e.target.closest('.ctl'))return;if(auto){pause()}},{passive:true});
}
/* demo mein music badalne ki list */
function gaane(){pause();const C=window.INV,go=()=>{let b=$('#gn');if(b){b.remove();return}b=document.createElement('div');b.id='gn';const cur=()=>(C.music||'').replace('.mp3','');
  b.innerHTML=`<div class="gb" role="dialog" aria-label="Choose music"><h3>Choose your music<button class="gx" aria-label="${T.shut}">×</button></h3><ul>${window.MUSIC.map(m=>`<li><button data-m="${m[0]}" aria-pressed="${m[0]==cur()}"><b>${m[1]}</b><span>${m[2]}</span></button></li>`).join('')}</ul><p>Have your own song? Tell us on WhatsApp.</p><a class="go">Order with this music</a></div>`;document.body.append(b);
  const lk=()=>b.querySelector('.go').href=`${C.home||'index.html'}?design=${encodeURIComponent(location.pathname.split('/').pop())}&music=${cur()}#order`;lk();b.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'center'});
  b.onclick=e=>{if(e.target==b||e.target.closest('.gx'))return b.remove();const x=e.target.closest('[data-m]');if(!x)return;C.music=x.dataset.m+'.mp3';b.querySelectorAll('[data-m]').forEach(y=>y.setAttribute('aria-pressed',y==x));const v=AUD?AUD.volume:.7;AUD&&AUD.pause();AUD=new Audio(C.music);AUD.loop=true;AUD.volume=v;AUD.play().catch(()=>{});$('#b-mu').setAttribute('aria-pressed',true);lk()}};
 if(window.MUSIC)return go();const k=document.createElement('script');k.src='gaane.js';k.onload=go;document.head.append(k)}
function loop(t){if(!auto)return;const dt=Math.min(.05,(t-(last||t))/1e3);last=t;acc+=SPEED*dt;const s=acc|0;if(s){acc-=s;scrollBy(0,s)}
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-2){stop();return}raf=requestAnimationFrame(loop)}
function start(user){if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!user)return;auto=true;last=0;$('#b-as').setAttribute('aria-pressed','true');cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)}
function stop(){auto=false;clearTimeout(idleT);$('#b-as').setAttribute('aria-pressed','false');cancelAnimationFrame(raf)}
function pause(){stop();clearTimeout(idleT);idleT=setTimeout(()=>{const f=document.activeElement;if($('#lb.on')||(f&&f.matches('input')))return pause();if(innerHeight+scrollY<document.documentElement.scrollHeight-4)start()},6000)}
function go(opt={}){ // called by intro after the opening moment (a user tap)
 document.documentElement.classList.add('opened');$('#ctl').classList.remove('hide');
 if(AUD){AUD.play().catch(()=>{});}
 if(opt.speed)SPEED=opt.speed;clearTimeout(idleT);idleT=setTimeout(()=>start(),opt.delay??1500)}
window.INVITE={mount,go,start,stop,burst,when:e=>{setT();const d=pd(e.d,e.t);return[fd(d),ft(d)]},wa:t=>`https://wa.me/${(window.INV.whatsapp||'').replace(/\D/g,'')}?text=${encodeURIComponent(t)}`,set speed(v){SPEED=v}};
})();
