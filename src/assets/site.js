/* Top Engineers Club: the small script every page loads. Members' pages also load club.js.
   Needs config.js first. */
/* ---------- helpers ---------- */
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ic=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const rupee=n=>'₹'+Math.round(n).toLocaleString('en-IN');
/* TEC coins: what members spend inside the club. coins(299) is plain text; coinT() puts the gold coin in front of every
   "299 TEC coins" in a piece of HTML; coinH(299) is the short form, coin and number, for buttons and lists */
const coinN=n=>Math.round(n).toLocaleString('en-IN');
const coins=n=>coinN(n)+' TEC coin'+(Math.round(n)===1?'':'s');
const coinT=h=>String(h).replace(/\d[\d,]* TEC coins?\b/g,m=>'<span class="tc">'+ic('coin')+m+'</span>');
const coinH=n=>'<span class="tc">'+ic('coin')+coinN(n)+'<span class="sr"> TEC coins</span></span>';
const load=(k,d=null)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const onReady=f=>document.readyState==='complete'?f():document.addEventListener('DOMContentLoaded',f);
const openD=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
/* every popup closes on its × button ([data-close]) and on a click outside it */
document.addEventListener('click',e=>{const t=e.target;if(t.tagName==='DIALOG'&&!t.dataset.stay)t.close();else{const x=t.closest&&t.closest('[data-close]');if(x)x.closest('dialog').close()}});
/* a short message at the bottom. link: {href,label} shows where to see it next */
const toast=(t,link)=>{let el=$('toast');if(!el){document.body.insertAdjacentHTML('beforeend','<div class="toast" id="toast" role="status"></div>');el=$('toast')}
  el.innerHTML=coinT(esc(t))+(link?' <a href="'+esc(link.href)+'">'+esc(link.label)+'</a>':'');el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),link?5000:2800)};
/* a "done" popup. next: {href,label} is a button to the page where the member sees the result */
const done=(title,msg,list,next)=>{let d=$('okD');if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="okD" class="okdlg" aria-labelledby="okT"><div class="okin"></div></dialog>');d=$('okD')}
  d.firstChild.innerHTML='<span class="okic">'+ic('check')+'</span><h2 id="okT">'+esc(title)+'</h2><p>'+esc(msg)+'</p>'+(list&&list.length?'<ul>'+list.map(x=>'<li>'+coinT(esc(x))+'</li>').join('')+'</ul>':'')
   +'<div class="acts">'+(next?'<a class="btn b" href="'+esc(next.href)+'">'+esc(next.label)+'</a>':'')+'<button type="button" class="btn'+(next?'':' b')+'" data-close>Done</button></div>';
  openD(d)};
/* the four levels, by the number we store (rank in the code): 1 is the highest. People only ever see the names; levels(k) is for groups */
const LEVEL={0:'Level not set',1:'Expert',2:'Senior',3:'Professional',4:'Fresher'},levels=k=>LEVEL[k]+'s',anLevel=k=>(k===1?'an ':'a ')+LEVEL[k];
const RANK_COL={0:'#D5CEE8',1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};

/* ---------- login state (demo: kept in this browser) ----------
   Members stay logged in for 30 days on a device. Real site: a secure, httpOnly session cookie from the server. */
const SESSION_DAYS=30;
const sessionLeft=()=>{const t=+localStorage.getItem('tec-login-at');return t?Math.max(0,Math.ceil((t+SESSION_DAYS*864e5-Date.now())/864e5)):0};
const loginGet=()=>{try{const v=load('tec-login-id','');return v&&(!localStorage.getItem('tec-login-at')||sessionLeft()>0)?v:''}catch(e){return ''}};
const demoOn=()=>{try{return localStorage.getItem('tec-demo')==='1'}catch(e){return false}};
/* the rank from the 5-second quiz on the home page; 0 = not taken */
const quizRankGet=()=>{const r=+load('tec-quiz-rank',0);return r>=1&&r<=4?r:0};
const quizRankSet=r=>save('tec-quiz-rank',r);
/* the plan a visitor tapped "Buy now" on before joining: kept for this visit only, so they come back to it after joining */
const wantPlan={get(){try{const p=sessionStorage.getItem('tec-want-plan');return PLANS[p]?p:''}catch(e){return ''}},set(p){try{p?sessionStorage.setItem('tec-want-plan',p):sessionStorage.removeItem('tec-want-plan')}catch(e){}}};
/* the friend's code a visitor arrived with (…?ref=CODE), used when they pick a paid plan */
const incomingRef=()=>{try{return localStorage.getItem('tec-ref-in')||''}catch(e){return ''}};
try{const c=String(new URLSearchParams(location.search).get('ref')||'').trim().toUpperCase();if(/^TEC[A-Z0-9]{6}$/.test(c))localStorage.setItem('tec-ref-in',c)}catch(e){}

/* ---------- WhatsApp and social links (addresses come from config.js) ---------- */
const waLink=t=>'https://wa.me/'+SITE.WHATSAPP+(t?'?text='+encodeURIComponent(t):'');
const WA_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg>';
const SOC=[['instagram','Instagram','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>'],
 ['linkedin','LinkedIn','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-3.6a2.3 2.3 0 0 1 4.6 0V17M12 10.5V17"/>'],
 ['youtube','YouTube','<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/>'],
 ['facebook','Facebook','<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.7 1.4-3.7 3.9v2.2H8.5v3H11V21"/>'],
 ['x','X','<path d="M4 4l16 16M20 4L4 20" stroke-width="2.2"/>']];
/* open a club link, or say it opens at launch while it is still empty in config.js */
const openSoon=(url,name)=>url?window.open(url,'_blank','noopener'):toast(name+' opens when the club launches.');
onReady(()=>{
  document.querySelectorAll('[data-social]').forEach(el=>{el.innerHTML=SOC.map(([k,n,d])=>{const u=SITE.SOCIAL[k],svg='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
    return '<li>'+(u?'<a class="soc soc-'+k+'" href="'+esc(u)+'" target="_blank" rel="noopener" aria-label="'+n+' (opens in a new tab)">'+svg+'</a>':'<button type="button" class="soc soc-'+k+'" data-soon="Our '+n+' page" aria-label="'+n+' (opens at launch)">'+svg+'</button>')+'</li>'}).join('')});
  document.addEventListener('click',e=>{const b=e.target.closest('[data-soon]');if(b)toast(b.dataset.soon+' opens when the club launches.')});
  /* links marked data-wa="message" and numbers marked data-wa-num use the number in config.js */
  document.querySelectorAll('[data-wa]').forEach(a=>{a.href=waLink(a.dataset.wa);a.target='_blank';a.rel='noopener'});
  document.querySelectorAll('[data-wa-num]').forEach(e=>{const n=SITE.WHATSAPP.replace(/^91/,'');e.textContent='+91 '+n.slice(0,5)+' '+n.slice(5)});
  document.querySelectorAll('[data-rupee]').forEach(e=>{e.textContent=rupee(CLUB[e.dataset.rupee])});
  document.querySelectorAll('[data-coins]').forEach(e=>{e.innerHTML=coinT(coins(CLUB[e.dataset.coins]))});
  /* the help button: a round one on laptops; on phones a bar with the main action (members' pages have their own tab bar, member.js) */
  if(document.body.id==='home')return;/* the home page has its own (home.js) */
  const li=!!loginGet(),onLogin=/login\.html$/.test(location.pathname),member=document.body.classList.contains('mshell')||!!document.querySelector('[data-cur=member]');
  let mid='';try{const q=new URLSearchParams(location.search);mid=localStorage.getItem('tec-id-'+(q.get('rank')&&!q.get('me')?q.get('rank'):'me'))||''}catch(e){}
  const help=waLink('Hi, I need help with Top Engineers Club.'+(mid&&li?' My member ID: '+mid:''));
  document.querySelectorAll('[data-help]').forEach(a=>{a.href=help;a.target='_blank';a.rel='noopener'});
  document.body.insertAdjacentHTML('beforeend','<a class="wa" href="'+help+'" target="_blank" rel="noopener" aria-label="Get help on WhatsApp">'+WA_SVG+'</a>'
   +(member?'':'<div class="pbar">'+(onLogin?'':li?'<a class="btn b" href="onboarding.html">My dashboard</a>':'<a class="btn b" href="login.html?explorer=1">Join free</a>')+'<a class="btn pb-wa" href="'+help+'" target="_blank" rel="noopener">'+WA_SVG+(onLogin?'Need help? Chat with us':'WhatsApp')+'</a></div>'))});

/* ---------- one top bar for every public page: <div class="tbar" data-cur="home|plans|legal|login"></div> ---------- */
onReady(()=>document.querySelectorAll('.tbar').forEach(el=>{const cur=el.dataset.cur||'';if(cur==='member'||cur==='home')return;
  const li=!!loginGet(),join=cur==='login'&&new URLSearchParams(location.search).get('explorer'),a=(h,t,k,c)=>k===cur?'':'<a class="tb-l'+(c||'')+'" href="'+h+'">'+t+'</a>';
  el.innerHTML=a('index.html','Home','home',' tb-nav')+(cur==='home'?'<a class="tb-l tb-nav" href="#why">Why join</a>':'')+a('plans.html','Plans','plans',' tb-nav')+(cur==='home'?'<a class="tb-l tb-nav" href="#faq">FAQs</a>':'')
   +(li?'<a class="btn b" href="onboarding.html"><span class="tb-lg">My dashboard</span><span class="tb-sm">Dashboard</span></a>':join?'<a class="tb-l" href="login.html">Log in</a>':a('login.html','Log in','login')+(cur==='login'?'':'<a class="btn b" href="login.html?explorer=1">Join<span class="tb-lg"> free</span></a>'))}));
