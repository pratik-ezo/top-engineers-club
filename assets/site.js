/* Top Engineers Club: code shared by every page (loaded once, then cached) */
/* ---------- member ID ---------- */
const ID_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
/* Demo: the member ID is worked out from the login (WhatsApp number or email), so the same person
   gets the same ID on every phone and laptop. On the real site the server makes and stores it. */
const idFrom=seed=>{let h1=0x811c9dc5,h2=0x1b873593,out='';for(let i=0;i<seed.length;i++){const c=seed.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,2246822519)}
  for(let i=0;i<9;i++){h1=Math.imul(h1^(h2>>>13),16777619)>>>0;h2=Math.imul(h2^(h1>>>11),2246822519)>>>0;out+=ID_CHARS[((h1^h2)>>>0)%32]}
  if(!/[A-Z]/.test(out))out='K'+out.slice(1);if(!/[0-9]/.test(out))out=out.slice(0,8)+'7';return out};
const loginSeed=()=>{let v='';try{v=JSON.parse(localStorage.getItem('tec-login-id'))||''}catch(e){}v=String(v).trim().toLowerCase();
  if(!v)return'';if(v.includes('@'))return'mail:'+v;const dg=v.replace(/\D/g,'');return dg?'wa:'+dg.slice(-10):''};
const newId=()=>{let id;do{const r=crypto.getRandomValues(new Uint32Array(9));id=[...r].map(x=>ID_CHARS[x%32]).join('')}while(!/[A-Z]/.test(id)||!/[0-9]/.test(id));return id};
const memberId=acct=>{const k='tec-id-'+acct;const seed=acct==='me'?loginSeed():'sample-member-rank-'+acct;let id=null;
  if(seed)id=idFrom(seed);else{try{id=localStorage.getItem(k)}catch(e){}if(!id||!/^[A-Z0-9]{9}$/.test(id))id=newId()}
  try{localStorage.setItem(k,id)}catch(e){}return id};
/* ---------- setup and profile progress ---------- */
/* ---------- profile completion: 4 steps, 25% each (profile.html) ----------
   1 Basic details     name, headline, email, phone (required). Photo, address and pincode are optional and never block completion
   2 Fill from LinkedIn years of work, jobs (not needed with 0 years), education, about you, 3+ skills, resume
   3 Job preferences   preferred role, location, salary
   4 Your rank         rank 1 to 4 */
const profileSections=acct=>{let pf=null;try{pf=JSON.parse(localStorage.getItem('tec-profile-'+acct))}catch(e){}
  pf=pf||{};const P=pf.profile||{},pre=pf.prefs||{},loc=(P.location&&P.location.parsed)||{},yrs=pf.years;
  const S=[
   ['basic','Basic details',[['First name',!!pf.name],['Last name',!!pf.last],['Gender',!!pf.gender],['Headline',!!P.headline],['Email',!!pre.email],['Phone',/^\d{10}$/.test(pre.whatsapp||'')]]],
   ['work','Fill from LinkedIn',[['Years of work',yrs!==undefined&&yrs!==null&&yrs!==''],['Work experience',+yrs===0||!!(P.experience||[]).length],['Education',!!(P.education||[]).length],['About you',!!P.about],['3+ skills',(P.skills||[]).length>=3],['Resume',!!pre.resume]]],
   ['prefs','Job preferences',[['Preferred role',!!pre.role],['Preferred location',!!pre.locations],['Preferred salary',!!pre.expected]]],
   ['rank','Your rank',[['Rank',+pf.rank>=1&&+pf.rank<=4]]]];
  return S.map(([k,t,c])=>({key:k,title:t,done:c.every(x=>x[1]),missing:c.filter(x=>!x[1]).map(x=>x[0])}))};
const profilePct=acct=>profileSections(acct).filter(s=>s.done).length*25;
const setupDone=acct=>{try{const st=JSON.parse(localStorage.getItem(acct==='me'?'tec-onboard':'tec-onboard-'+acct));return !!(st&&st.rankDone)}catch(e){return false}};
const hasPaid=acct=>{try{const st=JSON.parse(localStorage.getItem(acct==='me'?'tec-onboard':'tec-onboard-'+acct));return !!(st&&(st.paid||st.rankDone))}catch(e){return false}};
const dashFor=acct=>'onboarding.html'+(acct==='me'?'?me=1':'?rank='+acct)+'#home';
/* demo: one browser can hold several member accounts. Each login keeps its own setup, profile and wallet:
   switching login puts the previous member's data aside and brings back the new member's data. */
const ME_KEYS=['tec-onboard','tec-profile-me','tec-id-me','tec-learn-me','tec-mentor-me','tec-applied-me','tec-events-me','tec-wallet-me','tec-rank','tec-explorer','tec-xevents','tec-ai-wait','tec-plan-req','tec-li','tec-net-me'];
const seedOf=v=>{v=String(v||'').trim().toLowerCase();if(!v)return'';if(v.includes('@'))return'mail:'+v;const d=v.replace(/\D/g,'');return d?'wa:'+d.slice(-10):''};
const switchMe=newLogin=>{try{let old='';try{old=JSON.parse(localStorage.getItem('tec-login-id'))||''}catch(e){}
  const a=seedOf(old),b=seedOf(newLogin);if(a===b)return;
  if(a){const keep={};ME_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)keep[k]=v});localStorage.setItem('tec-stash-'+a,JSON.stringify(keep))}
  ME_KEYS.forEach(k=>localStorage.removeItem(k));
  const back=JSON.parse(localStorage.getItem('tec-stash-'+b)||'null');if(back)Object.keys(back).forEach(k=>localStorage.setItem(k,back[k]))}catch(e){}};

/* ---------- free Explorer tier (demo: kept in this browser) ----------
   An Explorer is someone who added a WhatsApp number but has not paid. A paid member is anyone whose setup is done. */
const exGet=()=>{try{return JSON.parse(localStorage.getItem('tec-explorer'))||null}catch(e){return null}};
const exSave=o=>{try{localStorage.setItem('tec-explorer',JSON.stringify(o))}catch(e){}};
const phoneOf=v=>{v=String(v||'');if(v.includes('@'))return'';const d=v.replace(/\D/g,'').slice(-10);return/^[6-9]\d{9}$/.test(d)?d:''};
const quizRankGet=()=>{try{const r=+localStorage.getItem('tec-quiz-rank');return r>=1&&r<=4?r:0}catch(e){return 0}};
/* the logged-in member's own rank, or 0 while it isn't known yet
   (no quiz taken, rank not set in setup or profile) */
const myRank=()=>{try{const pf=JSON.parse(localStorage.getItem('tec-profile-me'))||{};if(+pf.rank>=1&&+pf.rank<=4)return +pf.rank;
  const st=JSON.parse(localStorage.getItem('tec-onboard'))||{};if(st.rankDone&&+st.rank>=1&&+st.rank<=4)return +st.rank}catch(e){}return quizRankGet()};
const RANK_COL={0:'#D9D2C3',1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const quizRankSet=r=>{try{localStorage.setItem('tec-quiz-rank',String(r))}catch(e){}};
const RANK_INFO={1:['Rank 1','Industry experts and consultants','#FF6B4A'],2:['Rank 2','5 or more years of work','#FFC233'],3:['Rank 3','1 to 4 years of work','#B9A8FF'],4:['Rank 4','Students, freshers and interns','#35C78E']};

/* log out: keep this member's data aside (as switchMe does) so the same login gets it back */
const signOut=()=>{try{let old='';try{old=JSON.parse(localStorage.getItem('tec-login-id'))||''}catch(e){}const a=seedOf(old);
  if(a){const keep={};ME_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)keep[k]=v});localStorage.setItem('tec-stash-'+a,JSON.stringify(keep))}
  ME_KEYS.forEach(k=>localStorage.removeItem(k));['tec-login-id','tec-login-via','tec-login-at'].forEach(k=>localStorage.removeItem(k))}catch(e){}};
/* ---------- stay logged in for 30 days ----------
   Members log in with their phone number and password (or Google).
   Once someone logs in, we keep them logged in on that phone or laptop for 30 days.
   They log in again after 30 days, after they tap "Log out", or on a new device.
   Demo: the login time is kept in this browser (tec-login-at).
   Real site: the server sets a secure, httpOnly session cookie that lasts 30 days
   (Max-Age=2592000) and renews it when the member comes back in the last week. */
const SESSION_DAYS=30;
const loginGet=()=>{try{return JSON.parse(localStorage.getItem('tec-login-id'))||''}catch(e){return''}};
const loginStamp=()=>{try{localStorage.setItem('tec-login-at',String(Date.now()))}catch(e){}};
const sessionLeft=()=>{try{const t=+localStorage.getItem('tec-login-at');return t?Math.max(0,Math.ceil((t+SESSION_DAYS*864e5-Date.now())/864e5)):0}catch(e){return 0}};
(()=>{try{if(!loginGet())return;
  /* logged in before this rule existed: start their 30 days now */
  if(!localStorage.getItem('tec-login-at')){loginStamp();return}
  if(sessionLeft()<=0)signOut()}catch(e){}})();
/* LinkedIn profile link, asked right after the first login (kept per member) */
const liGet=()=>{try{return JSON.parse(localStorage.getItem('tec-li'))||null}catch(e){return null}};
const liSave=o=>{try{localStorage.setItem('tec-li',JSON.stringify(o))}catch(e){}};
const liOk=v=>/^(https?:\/\/)?([a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9\-_%]{3,100}\/?(\?.*)?$/i.test(String(v||'').trim());
/* ---------- referral codes and wallet (demo: kept in this browser; the server takes over later) ---------- */
/* Rules, all in one place: change the numbers here */
/* ===== Theme: light (default) or dark, chosen on settings.html; kept per device ===== */
const themeGet=()=>{try{return localStorage.getItem('tec-theme')==='dark'?'dark':'light'}catch(e){return 'light'}};
const themeSet=t=>{try{localStorage.setItem('tec-theme',t)}catch(e){}document.documentElement.dataset.theme=t;
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#F6F7FB':'#04040F'};
document.documentElement.dataset.theme=themeGet();
document.addEventListener('DOMContentLoaded',()=>{const m=document.querySelector('meta[name=theme-color]');if(m)m.content=themeGet()==='light'?'#F6F7FB':'#04040F'});
/* member settings (settings.html): notifications and WhatsApp messages, both on unless turned off */
const prefsGet=()=>{try{return Object.assign({notify:true,wa:true},JSON.parse(localStorage.getItem('tec-settings-me'))||{})}catch(e){return{notify:true,wa:true}}};
const prefsSet=p=>{try{localStorage.setItem('tec-settings-me',JSON.stringify(p))}catch(e){}};

/* ===== The club's WhatsApp number: change it HERE only =====
   Country code + number, digits only. Every WhatsApp link and every number shown on the site uses it. */
const SUPPORT_WA='917666555854';
/* ---------- the club on social media ----------
   Sample links: replace each address with the club's real page. Any element with data-social
   (the home page footer) gets a row of round icons that open these in a new tab. */
const SOCIAL=[
 ['instagram','Instagram','https://www.instagram.com/topengineersclub/','<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/>'],
 ['linkedin','LinkedIn','https://www.linkedin.com/company/topengineersclub/','<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10.5V17M8 7.2v.1M12 17v-3.6a2.3 2.3 0 0 1 4.6 0V17M12 10.5V17"/>'],
 ['youtube','YouTube','https://www.youtube.com/@topengineersclub','<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor"/>'],
 ['facebook','Facebook','https://www.facebook.com/topengineersclub','<path d="M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.5 1.6-1.5H17V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.7 1.4-3.7 3.9v2.2H8.5v3H11V21"/>'],
 ['x','X (Twitter)','https://x.com/topengineersclub','<path d="M4 4l16 16M20 4L4 20" stroke-width="2.2"/>'],
 ['whatsapp','WhatsApp channel','https://whatsapp.com/channel/topengineersclub','<path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.6z"/><path d="M9.3 8.6c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.1.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .6-.5.8-.6.3-1.6.5-3-.2a8.6 8.6 0 0 1-3.8-3.8c-.7-1.4-.5-2.4-.2-3z" fill="currentColor" stroke="none"/>']];
const socialHTML=()=>SOCIAL.map(x=>'<li><a class="soc soc-'+x[0]+'" href="'+x[2]+'" target="_blank" rel="noopener" aria-label="'+x[1]+' (opens in a new tab)" title="'+x[1]+'"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+x[3]+'</svg></a></li>').join('');
{const fill=()=>document.querySelectorAll('[data-social]').forEach(el=>{el.innerHTML=socialHTML()});
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fill);else fill()}

const CLUB={FEE:1999,MENTOR:3999,REF_REWARD:200,REF_DISCOUNT:100,WITHDRAW_MIN:500};
/* Plans: Free is Rs 0. Member and Mentor are yearly. The rank discount is bigger for juniors (up to Rs 1,000). */
const PLANS={member:{name:'Member',base:CLUB.FEE},mentor:{name:'Mentor',base:CLUB.MENTOR}};
const RANK_DISC={4:1000,3:750,2:500,1:250};
const mentorOk=r=>r>=1&&r<=3;
/* price = plan price - rank discount - friend's code discount. rank 0 means not picked yet: no rank discount */
const planPrice=(plan,rank,ref)=>{const base=PLANS[plan].base,rk=RANK_DISC[rank]||0,rf=ref?CLUB.REF_DISCOUNT:0;return{base,rank:rk,ref:rf,total:base-rk-rf}};
/* what this visitor pays a year: the plan price minus their rank discount (full price until a rank is known).
   Every price on the member pages uses this, so it always matches plans.html */
const myPriceNote=plan=>{const r=myRank(),p=planPrice(plan,r,0);if(plan==='mentor'&&r&&!mentorOk(r))return rupee(p.base)+' a year';return p.rank?rupee(p.total)+' a year with your Rank '+r+' discount':rupee(p.base)+' a year, less with your rank discount'};
/* the plan a visitor picked on the plans page (kept before and after login) */
const pickGet=()=>{try{const o=JSON.parse(localStorage.getItem('tec-plan-pick'));return o&&PLANS[o.plan]?o:null}catch(e){return null}};
const pickSet=o=>{try{localStorage.setItem('tec-plan-pick',JSON.stringify(o))}catch(e){}};
const rupee=n=>'₹'+Math.round(n).toLocaleString('en-IN');
/* each member's referral code is worked out from their member ID, so it never changes */
const refCode=acct=>'TEC'+idFrom('ref:'+memberId(acct)).slice(0,6);
const validRef=c=>/^TEC[A-Z0-9]{6}$/.test(String(c||'').trim().toUpperCase());
/* the code a visitor arrived with (site link ?ref=CODE) */
const incomingRef=()=>{try{return localStorage.getItem('tec-ref-in')||''}catch(e){return''}};
(()=>{try{const c=new URLSearchParams(location.search).get('ref');if(c&&validRef(c))localStorage.setItem('tec-ref-in',c.trim().toUpperCase())}catch(e){}})();
/* sample wallet history and friends for the demo members */
const WALLET_SEED={
 1:{tx:[['2026-10-05','in',6000,'Paid talk: Hiring in manufacturing'],['2026-10-28','out',8000,'Withdrawn to UPI'],['2026-11-09','in',200,'Referral reward: Suresh Nair joined'],['2026-12-06','in',6000,'Paid talk: From engineer to plant head']],
    friends:[['Suresh Nair','2026-11-02','joined'],['Meena Joshi','2026-12-10','applied']]},
 2:{tx:[['2026-09-14','in',4800,'PMP prep class: 4 students'],['2026-10-12','in',4800,'PMP prep class: 4 students'],['2026-10-20','in',200,'Referral reward: Rahul Desai joined'],['2026-11-01','out',6000,'Withdrawn to UPI'],['2026-11-18','in',1500,'Paid 1-to-1 session: Priya Shah'],['2026-12-02','in',200,'Referral reward: Neha Kulkarni joined']],
    friends:[['Rahul Desai','2026-10-15','joined'],['Neha Kulkarni','2026-11-28','joined'],['Amit Shinde','2026-12-12','applied']]},
 3:{tx:[['2026-10-25','in',200,'Referral reward: Karan Mehta joined'],['2026-11-15','out',500,'Bought: Advanced SQL'],['2026-12-07','in',2400,'SQL class: 4 students']],
    friends:[['Karan Mehta','2026-10-21','joined'],['Sneha Patil','2026-12-09','applied']]},
 4:{tx:[['2026-11-30','in',200,'Referral reward: Om Gawde joined']],
    friends:[['Om Gawde','2026-11-25','joined'],['Riya Sawant','2026-12-11','applied'],['Aditya More','2026-12-14','applied']]}};
const wallet=acct=>{const k='tec-wallet-'+acct;let w=null;try{w=JSON.parse(localStorage.getItem(k))}catch(e){}
  if(!w){const sd=WALLET_SEED[acct]||{tx:[],friends:[]};w={tx:sd.tx.map((t,i)=>({id:'s'+i,date:t[0],dir:t[1],amt:t[2],label:t[3],status:'done'})),friends:sd.friends.map(f=>({name:f[0],date:f[1],status:f[2]}))};
    try{localStorage.setItem(k,JSON.stringify(w))}catch(e){}}
  return w};
const walletSave=(acct,w)=>{try{localStorage.setItem('tec-wallet-'+acct,JSON.stringify(w))}catch(e){}};
const walletBalance=w=>w.tx.reduce((s,t)=>s+(t.dir==='in'?t.amt:t.status==='failed'?0:-t.amt),0);
const walletAdd=(acct,dir,amt,label,status)=>{const w=wallet(acct);w.tx.push({id:'t'+Date.now().toString(36),date:new Date().toISOString().slice(0,10),dir,amt,label,status:status||'done'});walletSave(acct,w);return w};
/* which account the open page is about: a team sample (?rank=N) or this device's member ('me') */
const pageAcct=()=>{const q=new URLSearchParams(location.search),sr=+q.get('rank');return !q.get('me')&&sr>=1&&sr<=4?String(sr):'me'};
/* ---------- plan credit ----------
   A paid member gets the price of their plan in the wallet, to spend on courses and 1-to-1 sessions.
   It can be spent but not withdrawn; money earned (teaching, referrals) can be withdrawn. */
const walletPlanCredit=()=>{const acct=pageAcct();if(acct==='me'&&!hasPaid('me'))return;
  let st={};try{st=JSON.parse(localStorage.getItem(acct==='me'?'tec-onboard':'tec-onboard-'+acct))||{}}catch(e){}
  const w=wallet(acct);if(w.tx.some(t=>t.kind==='plan'))return;
  const plan=st.plan==='mentor'?'mentor':'member',rank=acct==='me'?myRank():+acct,amt=planPrice(plan,rank,0).total;
  w.tx.push({id:'p'+Date.now().toString(36),date:new Date().toISOString().slice(0,10),dir:'in',amt,label:(plan==='mentor'?'Mentor':'Member')+' plan credit: spend it on courses and 1-to-1s',status:'done',kind:'plan'});
  walletSave(acct,w);noteAdd('rupee',rupee(amt)+' added to your wallet','Your '+(plan==='mentor'?'Mentor':'Member')+' plan price is in your wallet. Use it for courses and 1-to-1 sessions.','earn.html'+(acct==='me'?'?me=1':'?rank='+acct)+'#wallet',acct)};
/* plan credit not yet spent (spending uses the credit first) and what can be withdrawn */
const walletCreditLeft=w=>{const c=w.tx.filter(t=>t.kind==='plan').reduce((a,t)=>a+t.amt,0),sp=w.tx.filter(t=>t.dir==='out'&&t.status!=='failed'&&!/UPI/.test(t.label)).reduce((a,t)=>a+t.amt,0);return Math.max(0,c-sp)};
const walletWithdrawable=w=>Math.max(0,walletBalance(w)-walletCreditLeft(w));

/* ---------- payment gateway (demo) ----------
   payGateway(amount, what) shows a payment step and resolves true when paid, false when closed.
   Demo only: no money moves. The real site hands this to a payment gateway (UPI, cards, net banking). */
const payGateway=(amt,what)=>new Promise(res=>{let d=document.getElementById('payGw');
  if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="payGw" class="paygw" aria-labelledby="pgT"><div class="pg-in">'
   +'<button type="button" class="pg-x" aria-label="Close">×</button><p class="pg-k"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg> Secure payment</p>'
   +'<h2 id="pgT"></h2><p class="pg-w" id="pgW"></p><div class="pg-m" role="radiogroup" aria-label="Pay with">'
   +['UPI app','Debit or credit card','Net banking'].map((m,i)=>'<label><input type="radio" name="pgM" value="'+m+'"'+(i?'':' checked')+'><span>'+m+'</span></label>').join('')
   +'</div><button type="button" class="btn b pg-go" id="pgGo"></button><p class="pg-n">Demo: no money moves. On the real site this is the payment gateway.</p><p class="pg-ok" id="pgOk" role="status"></p></div></dialog>');d=document.getElementById('payGw')}
  const go=d.querySelector('#pgGo');let paid=false;
  d.querySelector('#pgT').textContent='Pay '+rupee(amt);d.querySelector('#pgW').textContent=what;go.textContent='Pay '+rupee(amt);go.disabled=false;d.querySelector('#pgOk').textContent='';
  const close=()=>{d.close()};d.querySelector('.pg-x').onclick=close;d.onclick=e=>{if(e.target===d)close()};
  d.onclose=()=>res(paid);
  go.onclick=()=>{go.disabled=true;go.textContent='Paying…';setTimeout(()=>{paid=true;d.querySelector('#pgOk').textContent='Paid ✓ Reference TEC'+Date.now().toString(36).toUpperCase().slice(-6);setTimeout(close,700)},900)};
  try{d.showModal()}catch(e){d.setAttribute('open','')}});

/* ---------- notifications ----------
   Kept per account on this device; the menu shows how many are unread. noteAdd() is called when something happens
   (a request, a booking, a payment). The first visit gets a few starting notes. */
const notesKey=acct=>'tec-notes-'+(acct||pageAcct());
const notesGet=acct=>{let n=null;try{n=JSON.parse(localStorage.getItem(notesKey(acct)))}catch(e){}if(!Array.isArray(n)){n=notesSeed(acct||pageAcct());notesSave(n,acct)}return n};
const notesSave=(n,acct)=>{try{localStorage.setItem(notesKey(acct),JSON.stringify(n.slice(0,60)))}catch(e){}};
const noteAdd=(ic,t,m,href,acct)=>{const n=notesGet(acct);n.unshift({id:'n'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),ic,t,m,href:href||'',at:Date.now(),read:false});notesSave(n,acct)};
const notesUnread=acct=>notesGet(acct).filter(x=>!x.read).length;
const notesSeed=acct=>{const qs=acct==='me'?'?me=1':'?rank='+acct,h=36e5,now=Date.now(),paid=acct!=='me'||hasPaid('me');
  return [
   ['users','Welcome to Top Engineers Club','Start with Grow network: see who is free for a 1-to-1 this week.','network.html'+qs,2*h],
   ['briefcase','New jobs for your rank','3 openings were shared by members this week.','jobs.html'+qs,20*h],
   ['calendar','Seminar on Saturday','“Cracking your first interview” is online at 11 am. Save your seat.','onboarding.html'+qs+'#events',30*h],
   paid?['star','Your membership is active','Your rank group, 1-to-1 sessions and courses are open.','earn.html'+qs,50*h]
       :['star','Get more from the club','Member adds introductions, 1-to-1s with mentors and courses.','plans.html',50*h],
   ['user','Finish your profile','Employers and referrers see it when you apply or ask for a referral.','profile.html'+qs,70*h]
  ].map((x,i)=>({id:'s'+i,ic:x[0],t:x[1],m:x[2],href:x[3],at:now-x[4],read:i>2}))};
/* passwords for the email login: only a salted hash is stored, never the password itself */
const hashPw=async(pw,salt)=>{const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(salt+':'+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')};

/* ---------- WhatsApp help button ---------- */
document.addEventListener('DOMContentLoaded',()=>{
/* every WhatsApp link and shown number on the page uses SUPPORT_WA */
document.querySelectorAll('a[href*="wa.me/"]').forEach(a=>{const h=a.getAttribute('href');if(/wa\.me\/\d+/.test(h))a.setAttribute('href',h.replace(/wa\.me\/\d+/,'wa.me/'+SUPPORT_WA))});
document.querySelectorAll('[data-wa-num]').forEach(e=>{const n=SUPPORT_WA.replace(/^91/,'');e.textContent='+91 '+n.slice(0,5)+' '+n.slice(5)});
document.querySelectorAll('[data-rupee]').forEach(e=>{e.textContent=rupee(e.dataset.rupee==='FIRST_YEAR'?CLUB.FEE-CLUB.REF_DISCOUNT:e.dataset.rupee==='LOWEST'?CLUB.FEE-RANK_DISC[4]:CLUB[e.dataset.rupee])});
document.body.insertAdjacentHTML('beforeend','<div class="wa" id="wa"><p class="tip" id="waTip" role="status"><span>Need any help?</span><button type="button" id="waClose" aria-label="Hide message">×</button></p><a id="waBtn" href="#" target="_blank" rel="noopener" aria-label="Chat with Top Engineers Club support on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3.2 29l6.9-1.8c1.9 1 4 1.6 6 1.6 7 0 12.7-5.7 12.7-12.6C28.8 8.6 23 3 16 3zm0 23.4c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.1 1.1-4-.3-.4c-1.1-1.7-1.6-3.7-1.6-5.7 0-5.8 4.8-10.5 10.7-10.5s10.6 4.7 10.6 10.5S21.9 26.4 16 26.4zm5.9-7.9c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a></div>');
{/* support WhatsApp number: set once at the top of this file (SUPPORT_WA) */
const g=id=>document.getElementById(id);let mid='';try{const q=new URLSearchParams(location.search);mid=localStorage.getItem('tec-id-'+(q.get('me')?'me':(q.get('rank')||'')))||''}catch(e){}
g('waBtn').href='https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent('Hi, I need help with Top Engineers Club.'+(mid?' My member ID: '+mid:''));
/* phones, public pages: a slim bar at the bottom with the main action and WhatsApp, so the round button never covers a card's button
   (member pages have their own tab bar, see member.js) */
if(!/\/(onboarding|jobs|courses|profile|settings|notifications|network|earn|meetup)\.html$/.test(location.pathname)){const li=!!loginGet(),onLogin=/\/login\.html$/.test(location.pathname);
 const main=onLogin?'':li?'<a class="pb-go" href="onboarding.html#home">My dashboard</a>':'<a class="pb-go" href="login.html?explorer=1">Join free</a>';
 document.body.insertAdjacentHTML('beforeend','<div class="pbar'+(onLogin?' solo':'')+'" id="pBar">'+main+'<a class="pb-wa" href="'+g('waBtn').href+'" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3Z"/></svg><span>'+(onLogin?'Need help? Chat with us':'WhatsApp')+'</span></a></div>')}
const tip=g('waTip');let hidden=false;try{hidden=sessionStorage.getItem('tec-wa-hide')==='1'}catch(e){}
/* the "Need any help?" note shows once per visit, for 5 seconds, above the button.
   Not on phones: there it would cover buttons, and the green WhatsApp button speaks for itself. */
const show=()=>{if(hidden||innerWidth<700)return;tip.classList.add('on');setTimeout(()=>tip.classList.remove('on'),5000);hidden=true;try{sessionStorage.setItem('tec-wa-hide','1')}catch(e){}};
if(!hidden)setTimeout(show,3000);
g('waClose').addEventListener('click',()=>{hidden=true;tip.classList.remove('on');try{sessionStorage.setItem('tec-wa-hide','1')}catch(e){}})}
});

/* ---------- member pages are only for people who have joined ----------
   dashboard, jobs, courses and setup: logged in. Free and paid members see the same pages.
   onboarding (setup): logged in (they pay there).
   ?rank=N sample members: only for the club team, after the team passcode on the login page.
   Real site: the server checks this before sending the page. */
const demoOn=()=>{try{return localStorage.getItem('tec-demo')==='1'}catch(e){return false}};
const gateMember=page=>{const q=new URLSearchParams(location.search),r=+q.get('rank'),sample=!q.get('me')&&r>=1&&r<=4;
  const go=u=>{document.documentElement.style.visibility='hidden';location.replace(u)};
  if(sample&&!demoOn()){go('login.html?team=1');return}
  if(!sample&&!loginGet()){go('login.html');return}
  if(sample)return;
  /* free and paid members see the same pages; only some buttons are for paid members (see MEMBER_ONLY) */
  if(page==='profile')return;
  if(!q.get('me'))go(page+'.html?me=1'+(page==='onboarding'?(location.hash||'#home'):''))};
/* ---------- member-only buttons ----------
   A free member who clicks one of these sees the "Upgrade to Member" popup (shown by onboarding.html).
   Change this list to decide what is for members. Add data-member to any button to lock it too. */
const MEMBER_ONLY='[data-member],#grpBtn,#bookBtn,#offerBtn,#wOut,#rsvp,#wSpend,#coursesShort,#mSend,#mLog,#shareLink';
const isFree=()=>{const q=new URLSearchParams(location.search),r=+q.get('rank');return !(!q.get('me')&&r>=1&&r<=4)&&!hasPaid('me')};
try{if(/\/(onboarding|jobs|courses|network|earn|meetup)\.html$/.test(location.pathname)&&isFree()){
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest(MEMBER_ONLY);if(!t)return;e.preventDefault();e.stopImmediatePropagation();if(window.tecAskUpgrade)window.tecAskUpgrade()},true);
  /* a small lock after each member-only button, so free members know before they click */
  const lk="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='4' y='11' width='16' height='10' rx='2.5'/%3E%3Cpath d='M8 11V7a4 4 0 0 1 8 0v4'/%3E%3C/svg%3E\")";
  const st=document.createElement('style');st.textContent=MEMBER_ONLY.split(',').filter(s=>s!=='[data-member]').map(s=>s+'::after').join(',')+'{content:"";display:inline-block;flex:none;width:15px;height:15px;margin-left:7px;vertical-align:-2px;background:currentColor;-webkit-mask:'+lk+' center/contain no-repeat;mask:'+lk+' center/contain no-repeat}';
  document.head.appendChild(st)}}catch(e){}


/* ---------- one top bar for every page ----------
   Put <nav class="tbar" data-cur="home|plans|legal|login|member"></nav> in a page's header.
   Not logged in: Home · Plans · Log in · [Join free].  Logged in: Home · Plans · [My dashboard].
   The link for the page you are on is left out. On phones only the buttons show. */
const drawTopBar=()=>document.querySelectorAll('.tbar').forEach(el=>{
  const cur=el.dataset.cur||'',L=el.dataset.l||'tb-l',Bc=el.dataset.b||'tb-b',q=new URLSearchParams(location.search),rk=+q.get('rank');
  const li=!!loginGet(),sample=rk>=1&&rk<=4&&demoOn(),join=cur==='login'&&q.get('explorer');
  const a=(h,t,c,k)=>k===cur?'':'<a class="'+c+'" href="'+h+'">'+t+'</a>';
  const dash='<a class="'+Bc+'" href="onboarding.html'+(sample&&!li?'?rank='+rk:'')+'#home">My dashboard</a>';
  if(cur==='member'){el.innerHTML=dash;return}
  const sec=cur==='home'?'<a class="'+L+' tb-nav" href="#why">Why join</a>':'';
  el.innerHTML=a('index.html','Home',L+(cur==='login'?'':' tb-nav'),'home')+sec+a('plans.html','Plans',L+' tb-nav','plans')+(cur==='home'?'<a class="'+L+' tb-nav" href="#faq">FAQs</a>':'')
   +(li?dash:(join?'<a class="'+L+'" href="login.html">Log in</a>':a('login.html','Log in',L,'login')+(cur==='login'?'':'<a class="'+Bc+'" href="login.html?explorer=1"><span class="tb-lg">Join free</span><span class="tb-sh">Join</span></a>')))});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',drawTopBar);else drawTopBar();
