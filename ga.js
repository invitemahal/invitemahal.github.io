/* Google Analytics: sirf ginti. Naam, number ya WhatsApp message kabhi nahi bheja jaata. Customer ke asli invitation par yeh nahi chalta. */
(()=>{const ID='G-TM9667BL7V';if(location.hostname!='invitemahal.github.io'||window.__ga)return;window.__ga=1;
window.dataLayer=window.dataLayer||[];const g=window.gtag=function(){dataLayer.push(arguments)};
const q=new URLSearchParams(location.search),k=new URLSearchParams();for(const[a,b]of q)if(/^(utm_[a-z]+|gclid|fbclid)$/.test(a))k.set(a,b);
const u=location.origin+location.pathname+(k.size?'?'+k:''),r=document.referrer,rf=r.startsWith(location.origin)?r.split(/[?#]/)[0]:r;
g('js',new Date());g('config',ID,{page_location:u,page_referrer:rf,allow_google_signals:false,allow_ad_personalization_signals:false});
const go=()=>{const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)};
document.readyState=='complete'?setTimeout(go,1200):addEventListener('load',()=>setTimeout(go,1200));
addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const h=a.href,pg=location.pathname.split('/').pop()||'home';
if(/^https:\/\/www\.instagram\.com/.test(h))g('event','instagram',{from_page:pg});
if(/^https:\/\/(wa\.me|api\.whatsapp\.com)/.test(h)){const d=document.getElementById('o-des');g('event',a.id=='o-send'?'whatsapp_order':'whatsapp_chat',{from_page:pg,design:a.id=='o-send'&&d?(d.selectedOptions[0]?.text||''):''})}
else if(h.startsWith('tel:'))g('event','call_click',{from_page:pg});
else if(a.dataset.des)g('event','make_mine',{design:a.dataset.des,from_page:pg})},true)})();
