/* birthday posters: card.html aur index.html dono yahin se bante hain. Tasveeron mein SAMPLE likha hua hai. */
(()=>{const box=document.getElementById('bposter');if(!box)return;const W='919967860091',P=[
['dabba','Toy Box Hero','b','Your child as a collector toy, packed in a real toy box'],
['mag','Magazine Queen','g','Her first cover story, with the name as the magazine title'],
['sheher','The Big One','b','A giant baby in a tiny city, planes flying around'],
['taj','Rani ka Taj','g','Five photos set like jewels in a giant crown'],
['chaand','Chaand ki Pari','g','Sitting on a moon swing above the clouds'],
['gudiya','Doll House','g','A different photo in every room of a pink doll house'],
['cricket','Match Day','b','First innings, first birthday, full stadium'],
['jalpari','Little Mermaid','g','Photos glowing inside pearl shells under the sea'],
['film','Blockbuster','b','A film poster, with your child as the superstar'],
['mela','Mela','g','A lit giant wheel with a photo in every cabin'],
['train','Jungle Express','b','Animals, smoke and a photo in every coach'],
['kitaab','Fairytale Palace','g','A pink palace rising out of a story book'],
['space','Space Mission','b','Mission birthday, with an astronaut in charge'],
['marathi','Marathi Peshwai','b','Pheta, toran and a traditional courtyard'],
['cake','Giant Cake','b','A cake as tall as a house, your child on top'],
['one','Royal One','b','A big golden ONE filled with photos']];
const txt=n=>`Hello InviteMahal, I want a birthday poster.\n\nDesign: ${n}\nName:\nAge:\nDate and time:\nVenue:\nLanguage:\n\nI will send 5 or 6 photos here.`,wa=n=>`https://wa.me/${W}?text=${encodeURIComponent(txt(n))}`;
const st=document.createElement('style');st.textContent=`#bposter{position:relative;isolation:isolate;overflow:hidden;padding:clamp(34px,4.6vw,64px) 0;color:#fbeed8;background:radial-gradient(90% 80% at 50% 0,#7a1650,#3a0830 60%,#1d0420)}#bposter[hidden]{display:none}
#bposter .bh{max-width:1220px;margin:0 auto;padding:0 max(5vw,18px)}#bposter h2{font:600 clamp(30px,4.2vw,48px)/1.12 "El Messiri",serif;color:#ffe3a6;margin:0}#bposter .bh p{font-size:clamp(17.5px,1.5vw,20px);margin:10px 0 0;max-width:36em}
#bpk{display:flex;flex-wrap:wrap;gap:9px;margin-top:18px}#bpk button{min-height:44px;padding:6px 18px;border-radius:99px;border:1.5px solid #ffffff3d;background:#ffffff14;color:#ffe9bd;font:700 16px "Alegreya Sans",sans-serif;cursor:pointer}#bpk [aria-pressed=true]{background:linear-gradient(#f3d692,#c9953e);color:#2a1606;border-color:#f3d692}
#bpl{list-style:none;margin:20px 0 0;padding:6px max(5vw,18px,calc((100vw - 1220px)/2 + 5vw)) 20px;display:flex;gap:18px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:thin;scrollbar-color:#f0c169 #0000}#bpl li{flex:0 0 clamp(226px,22vw,282px);scroll-snap-align:center}#bpl li[hidden]{display:none}
#bpl button{display:block;width:100%;padding:0;border:0;background:none;color:inherit;cursor:pointer;text-align:center;font:500 16.5px/1.35 "Alegreya Sans",sans-serif}#bpl img,#bpd img{display:block;width:100%;height:auto;aspect-ratio:9/16;border-radius:16px;box-shadow:0 16px 40px #0009,0 0 0 1.5px #f0c16966}#bpl b{display:block;font:600 21px/1.2 "El Messiri",serif;color:#ffe3a6;margin:12px 0 3px}
#bposter .ba,#bpd .ba{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:10px;border-radius:99px;background:#157a40;color:#fff;font:700 17px "Alegreya Sans",sans-serif;text-decoration:none}#bposter .bn{max-width:1220px;margin:8px auto 0;padding:0 max(5vw,18px);font-size:17px}#bposter .bn b{color:#ffe3a6}
#bpd{width:min(94vw,calc((100svh - 150px)*.5625));max-width:520px;padding:12px;border:0;border-radius:22px;background:#2a0624;color:#fff;overflow:visible}#bpd::backdrop{background:#12020ee6}#bpd .x{position:absolute;right:-6px;top:-14px;width:46px;height:46px;border:0;border-radius:50%;background:#ffe3a6;color:#2a0624;font:700 24px/1 sans-serif;cursor:pointer}#bposter :focus-visible,#bpd :focus-visible{outline:3px solid #ffe3a6;outline-offset:3px}`;document.head.append(st);
box.innerHTML=`<div class="bh"><h2>Birthday posters</h2><p>Your child becomes the hero of the poster. Pick one, send 5 or 6 photos on WhatsApp, and we make it with the name, date and venue in your language.</p><div id="bpk" role="group" aria-label="Poster type"><button data-k="" aria-pressed="true">All</button><button data-k="g" aria-pressed="false">For her</button><button data-k="b" aria-pressed="false">For him</button></div></div><ul id="bpl" tabindex="0" aria-label="Birthday poster designs">${P.map(([k,n,g,d])=>`<li data-k="${g}"><button type="button" data-p="${k}" aria-label="See ${n} bigger"><img src="bp-${k}.webp" alt="${n} birthday poster sample" width="756" height="1344" loading="lazy"><b>${n}</b>${d}</button><a class="ba" href="${wa(n)}" target="_blank" rel="noopener">I want this one</a></li>`).join('')}</ul><p class="bn">Every poster can be made for a girl or a boy, at any age. <b>Have your own idea?</b> Send us a reference and we will make it for you.</p>`;
const L=box.querySelector('#bpl');box.querySelector('#bpk').onclick=e=>{const b=e.target.closest('button');if(!b)return;box.querySelectorAll('#bpk button').forEach(x=>x.setAttribute('aria-pressed',x==b));for(const l of L.children)l.hidden=!!b.dataset.k&&l.dataset.k!=b.dataset.k;L.scrollTo({left:0})};
const D=document.createElement('dialog');D.id="bpd";D.setAttribute('aria-label','Poster');document.body.append(D);D.onclick=e=>{if(e.target==D||e.target.closest('.x'))D.close()};
L.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const p=P.find(x=>x[0]==b.dataset.p);D.innerHTML=`<button class="x" aria-label="Close">×</button><img src="bp-${p[0]}.webp" alt="${p[1]} birthday poster sample" width="756" height="1344"><a class="ba" href="${wa(p[1])}" target="_blank" rel="noopener">I want this one</a>`;D.showModal()};
/* card.html: sirf Birthday chunne par dikhe */
const o=document.getElementById('occ');if(o&&box.dataset.on=='birthday'){const f=()=>box.hidden=!/^Birthday/.test(o.querySelector('[aria-pressed=true]')?.textContent||'');new MutationObserver(f).observe(o,{subtree:true,childList:true,attributes:true,attributeFilter:['aria-pressed']});f()}})();
