/* Top Engineers Club: accounts, profile, wallet, notifications and payments.
   Loaded by login.html, plans.html and every members' page, after config.js and site.js
   (and after sample/data.js on the pages that use it).
   Demo: everything is kept in this browser. On the real site the server does this work. */

/* ---------- member ID: 5 characters, at least 2 capital letters and 2 numbers, worked out from the login, so it is
   the same on every device. Real site: the server must check that nobody else has the ID before giving it. ---------- */
const ID_CHARS='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const idFrom=seed=>{let h1=0x811c9dc5,h2=0x1b873593,out='';for(let i=0;i<seed.length;i++){const c=seed.charCodeAt(i);h1=Math.imul(h1^c,16777619);h2=Math.imul(h2^c,2246822519)}
  for(let i=0;i<9;i++){h1=Math.imul(h1^(h2>>>13),16777619)>>>0;h2=Math.imul(h2^(h1>>>11),2246822519)>>>0;out+=ID_CHARS[((h1^h2)>>>0)%32]}
  if(!/[A-Z]/.test(out))out='K'+out.slice(1);if(!/[0-9]/.test(out))out=out.slice(0,8)+'7';return out};
const seedOf=v=>{v=String(v||'').trim().toLowerCase();if(!v)return '';if(v.includes('@'))return 'mail:'+v;const d=v.replace(/\D/g,'');return d?'wa:'+d.slice(-10):''};
const shortId=seed=>{for(let i=0;i<200;i++){const id=idFrom(seed+'#'+i).slice(0,5);if(/[A-Z].*[A-Z]/.test(id)&&/\d.*\d/.test(id))return id}return 'K7'+'M4'+idFrom(seed)[0]};
const idSeed=acct=>acct==='me'?seedOf(load('tec-login-id','')):'sample-member-rank-'+acct;
const memberId=acct=>{const s=idSeed(acct),id=s?shortId(s):'';if(id)try{localStorage.setItem('tec-id-'+acct,id)}catch(e){}return id};

/* ---------- accounts: each login keeps its own data; switching login puts the last member's data aside ---------- */
const ME_KEYS=['tec-onboard','tec-profile-me','tec-id-me','tec-learn-me','tec-applied-me','tec-refasked-me','tec-events-me','tec-wallet-me','tec-rank','tec-explorer','tec-plan-req','tec-li','tec-net-me','tec-meet-me','tec-give-me','tec-teach-me','tec-notes-me','tec-settings-me','tec-jobs-saved-me','tec-jobs-hidden-me','tec-tasks-me','tec-tasks-free-me','tec-tasks-mentor-me','tec-talks-me','tec-intro-me','tec-jobfind-me','tec-need-me','tec-refby-me','tec-ended-me','tec-quiz-rank'];
const putAside=()=>{const a=seedOf(load('tec-login-id',''));if(a){const keep={};ME_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)keep[k]=v});save('tec-stash-'+a,keep)}ME_KEYS.forEach(k=>localStorage.removeItem(k))};
const switchMe=login=>{try{const b=seedOf(login);if(seedOf(load('tec-login-id',''))===b)return;putAside();const back=load('tec-stash-'+b);if(back)Object.keys(back).forEach(k=>localStorage.setItem(k,back[k]))}catch(e){}};
const signOut=()=>{try{putAside();['tec-login-id','tec-login-via','tec-login-at'].forEach(k=>localStorage.removeItem(k))}catch(e){}};
/* one person, one account: the accounts kept on this device whose own login, or saved email or phone, is this one.
   A paid account comes first, then the one whose login it is. Real site: the server does this, and only after the email or
   phone was checked with a code (Google has already checked the email) */
const findAcct=(key,val)=>{const l=[],me=seedOf(load('tec-login-id',''));/* not the one logged in now */try{Object.keys(localStorage).filter(k=>k.startsWith('tec-stash-')).forEach(k=>{const v=load(k)||{},j=x=>{try{return JSON.parse(v[x])||{}}catch(e){return {}}},
    ex=j('tec-explorer'),pre=j('tec-profile-me').prefs||{},seed=k.slice(10),own=seed===seedOf(val),
    has=key==='email'?[ex.email,pre.email].some(m=>String(m||'').trim().toLowerCase()===val):[ex.phone,pre.whatsapp].some(n=>phone10(n)===val);
    if(seed!==me&&(own||has))l.push({login:seed.replace(/^(wa|mail):/,''),google:seed.startsWith('mail:'),own,paid:!!j('tec-onboard').paid})})}catch(e){}
  return l.sort((a,b)=>b.paid-a.paid||b.own-a.own)[0]};
const loginStamp=()=>{try{localStorage.setItem('tec-login-at',String(Date.now()))}catch(e){}};
try{if(load('tec-login-id','')){if(!localStorage.getItem('tec-login-at'))loginStamp();else if(sessionLeft()<=0)signOut()}}catch(e){}

/* what a free member typed when joining */
const exGet=()=>load('tec-explorer'),exSave=o=>save('tec-explorer',o);
const phone10=v=>String(v||'').replace(/[\s()+-]/g,'').replace(/^(91|0)(?=\d{10}$)/,'');
const phoneOk=v=>/^[6-9]\d{9}$/.test(v),mailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const phonePretty=v=>{const d=phone10(v);return phoneOk(d)?'+91 '+d.slice(0,5)+' '+d.slice(5):String(v||'')};
const planOf=acct=>load(acct==='me'?'tec-onboard':'tec-onboard-'+acct,{});
/* a paid plan lasts one year from the day it was paid. After its last day the account is on the Free plan again: nothing is
   deleted (profile, connections, coins, bookings), and it all opens again when they renew. ENDED is the plan that ended, or '' */
const isoOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TODAY=isoOf(new Date());
const planEnds=acct=>{const on=String(planOf(acct).paidOn||'').slice(0,10);return /^\d{4}-\d\d-\d\d$/.test(on)?(+on.slice(0,4)+1)+on.slice(4).replace('-02-29','-02-28'):''};
const everPaid=acct=>{const s=planOf(acct);return !!(s.paid||s.rankDone)};
const planOver=acct=>everPaid(acct)&&!!planEnds(acct)&&TODAY>planEnds(acct);
const hasPaid=acct=>everPaid(acct)&&!planOver(acct);
/* the member's own rank, or 0 while it isn't known: profile, then plan, then the home page quiz */
const myRank=()=>{const ok=k=>k>=1&&k<=4,p=+load('tec-profile-me',{}).rank,s=planOf('me');return ok(p)?p:s.rankDone&&ok(+s.rank)?+s.rank:quizRankGet()};

/* ---------- which account this page is about ----------
   The logged-in member ("me"), or one of the team's sample members (?rank=1 to 4, after the team passcode). */
const TEAM_SAMPLE={1:['Rajesh','Kulkarni','Mulund'],2:['Anita','Patil','Thane'],3:['Priya','Shah','Mulund'],4:['Rohan','More','Mulund']};
const PQ=new URLSearchParams(location.search),SAMPLE_R=!PQ.get('me')&&+PQ.get('rank')>=1&&+PQ.get('rank')<=4?+PQ.get('rank'):0;
const isMe=!SAMPLE_R,ACCT=isMe?'me':String(SAMPLE_R),QS=isMe?'?me=1':'?rank='+SAMPLE_R;
const FREE=isMe&&!hasPaid('me'),MENTOR=!FREE&&planOf(ACCT).plan==='mentor';
const ENDED=isMe&&planOver('me')?planOf('me').plan||'member':'';
const KNOWN_RANK=SAMPLE_R||myRank();/* 0 = not known yet */
const RANK=KNOWN_RANK||(FREE?4:3);/* the rank whose content we show meanwhile */
const PROFILE=load('tec-profile-'+ACCT,{});
const MY=(()=>{const ex=isMe?exGet()||{}:{},s=TEAM_SAMPLE[SAMPLE_R]||[],exn=String(ex.name||'').trim().split(/\s+/);
  const first=PROFILE.name||ex.first||exn[0]||s[0]||'',last=PROFILE.name?PROFILE.last||'':ex.last||exn.slice(1).join(' ')||s[1]||'',l=((PROFILE.profile||{}).location||{}).parsed||{};
  return{first,last,full:[first,last].filter(Boolean).join(' '),city:l.city||s[2]||'',photo:/^data:image\//.test(PROFILE.photo||'')?PROFILE.photo:''}})();
/* members' pages (<html data-page="…">) are only for people who have joined. Real site: the server checks first. */
const PAGE=document.documentElement.dataset.page||'';
if(PAGE){const go=!isMe?(demoOn()?'':'login.html?team=1'):loginGet()?'':'login.html';if(go)location.replace(go)}

/* ---------- profile: 4 steps, 25% each. Photo, date of birth and address never block completion ---------- */
const profileSections=()=>{const pf=load('tec-profile-'+ACCT,{}),P=pf.profile||{},pre=pf.prefs||{},y=pf.years;
  return [
   ['basic','Basic details',[['First name',pf.name],['Last name',pf.last],['Gender',pf.gender],['Headline',P.headline],['Pincode',/^\d{6}$/.test(((P.location||{}).parsed||{}).postalCode||'')],['Email',pre.email],['Phone',/^\d{10}$/.test(pre.whatsapp||'')]]],
   ['work','Fill from LinkedIn',[['Years of work',y!=null&&y!==''],['Work experience',+y===0||(P.experience||[]).length],['Education',(P.education||[]).length],['About you',P.about],['3+ skills',(P.skills||[]).length>=3],['Resume',pre.resume]]],
   ['prefs','Job preferences',[['Preferred role',pre.role],['Preferred location',pre.locations],['Preferred salary',pre.expected]]],
   ['rank','Your level',[['Level',+pf.rank>=1&&+pf.rank<=4]]]
  ].map(([key,title,c])=>({key,title,done:c.every(x=>x[1]),missing:c.filter(x=>!x[1]).map(x=>x[0])}))};
const profilePct=()=>profileSections().filter(s=>s.done).length*25;
const prefsGet=()=>Object.assign({notify:true,wa:true},load('tec-settings-me',{})),prefsSet=p=>save('tec-settings-me',p);

/* ---------- learning record: Udemy courses this member opened (the older lists are from the club’s first demo courses), and 1-to-1s booked ---------- */
const LKEY='tec-learn-'+ACCT;
const LEARN=Object.assign({opened:isMe?[]:['generative-ai-for-beginners-b'],completed:[],claimed:[],bought:[],unlocked:[],sessions:[],rsvp:false},load(LKEY,{}));
const saveLearn=()=>save(LKEY,LEARN);

/* ---------- dates ---------- */
const asDate=x=>typeof x==='string'?new Date(x.length===10?x+'T12:00':x):x;
const dayF=x=>asDate(x).toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const dateF=x=>asDate(x).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);if(m<60)return m<=1?'just now':m+' min ago';const h=Math.round(m/60);if(h<24)return h+' h ago';const d=Math.round(h/24);return d===1?'yesterday':d<7?d+' days ago':d<14?'1 week ago':Math.round(d/7)+' weeks ago'};

/* ---------- coupon for free members (COUPON in config.js). Home saves the time they first saw it (tasks.js) ---------- */
const couponEnds=()=>{if(everPaid('me'))return 0;/* only for the first year */const o=load('tec-tasks-free-me',{}).offer;return o?o+COUPON.DAYS*864e5:0};
const couponOn=()=>couponEnds()>Date.now();
/* TEC coins that come with the Member plan: 1 for every ₹1 paid, so fewer when the coupon is used */
const memberCoins=()=>CLUB.FEE-(!hasPaid('me')&&couponOn()?COUPON.OFF:0);
/* who they are, at the end of a WhatsApp message about a plan, so the team can find the account and reward the friend */
const whoAmI=()=>{const f=load('tec-refby-me','');return ' My member ID: '+memberId('me')+'.'+(f?' My friend’s code: '+f+'.':'')};
const renewLink=()=>waLink('Hi, my '+PLANS[ENDED].name+' plan ended on '+dateF(planEnds('me'))+'. I would like to renew it.'+whoAmI());
const couponLink=()=>waLink('Hi, I would like the Member plan with coupon code '+COUPON.CODE+' (₹'+COUPON.OFF+' off, valid until '+dateF(new Date(couponEnds()))+').'+whoAmI());

/* ---------- notifications: kept per account, the menu shows how many are unread ---------- */
const NOTES='tec-notes-'+ACCT;
const notesSeed=()=>[
   ['briefcase','Welcome! Your jobs are ready','See the openings members shared for your level this week.','jobs.html'+QS,2],
   ['calendar','Free online seminars','See what is coming up and save your seat.','seminars.html'+QS,20],
   FREE?['star','Get more from the club','Member adds introductions, job referrals and 1-to-1s with mentors.','plans.html',30]
       :['star','Your membership is active','Your level’s WhatsApp group, 1-to-1s and job referrals are open.','onboarding.html'+QS+'#home',30],
   ['user','Finish your profile','Employers and referrers see it when you apply or ask for a referral.','profile.html'+QS,50]
  ].map((x,i)=>({id:'s'+i,ic:x[0],t:x[1],m:x[2],href:x[3],at:Date.now()-x[4]*36e5,read:i>1}));
const notesSave=n=>save(NOTES,n.slice(0,60));
const notesGet=()=>{let n=load(NOTES);if(!Array.isArray(n)){n=notesSeed();notesSave(n)}
  /* the welcome note used to open Grow network: it now opens Jobs for you */
  /* notes saved while TEC coins were still called credit, in rupees */
  n.forEach(x=>{if(/plan price is in your wallet/.test(x.m||'')){x.ic='coin';x.t=x.t.replace(/₹([\d,]+)/,'$1 TEC coins');x.m=coinUse+'.'}x.m=String(x.m||'').replace(/₹([\d,]+) credit used/,'$1 TEC coins used')});
  const w=n.find(x=>x.id==='s0');if(w&&/^network/.test(w.href||'')){Object.assign(w,notesSeed()[0],{at:w.at,read:w.read});notesSave(n)}return n};
const noteAdd=(icon,t,m,href)=>{const n=notesGet();n.unshift({id:'n'+Date.now().toString(36)+n.length,ic:icon,t,m,href:href||'',at:Date.now(),read:false});notesSave(n);if(window.tecNotesRefresh)window.tecNotesRefresh()};
const notesUnread=()=>notesGet().filter(x=>!x.read).length;

/* ---------- wallet ----------
   The screen shows one number, TEC coins (walletBalance). Behind it are two kinds, 1 coin = ₹1:
   Plan coins  come with a paid plan, 1 coin for every ₹1 paid. For use inside the club, they can't be withdrawn. Member plan: 1-to-1s,
               joining the rank WhatsApp group (tasks.js), and job searches (jobs.js). Connecting and job referrals use none.
               Mentor plan: 1-to-1s only; the rest uses none.
   Earned      from 1-to-1s, teaching and referrals. They can be spent on 1-to-1s and job searches, or withdrawn at ₹1 each on the Mentor plan only (earn.js).
   Spending uses the plan coins first. walletCoins() is the plan part, walletEarned() the earned part. */
/* ---------- "What do you need?" ----------
   Asked once, in the "Welcome to the club" popup (member.js), as checkbox buttons: a member can tick more than one.
   Home opens with a card for what they ticked (tasks.js), where it can be changed.
   Each: icon, name, then what Home says on a free and on a paid plan, the button and its page. Saved in tec-need-<acct>, a list */
const NEEDS={
 network:['network','Grow my network','See who is in the club and send connection requests. It’s free.','See who is in the club and send a request.','See engineers','network.html',''],
 job:['briefcase','A job','See openings shared by members. Applying is free.','See openings shared by members, and ask for a referral.','See jobs for me','jobs.html',''],
 senior:['handshake','A senior’s advice','See the seniors in the club. Booking comes with the Member plan.','Pick a senior and a time. One hour, just the two of you.','See seniors','meetup.html','#mentors'],
 course:['cap','A course','See the top courses for your branch.','See the top courses for your branch.','See courses','courses.html','']};
const needGet=a=>[].concat(load('tec-need-'+a,[])).filter(k=>NEEDS[k]);
const needBoxes=on=>'<fieldset class="nds"><legend>What do you need?</legend>'+Object.entries(NEEDS).map(([k,n])=>'<label class="nd"><input type="checkbox" name="need" value="'+k+'"'+(on.includes(k)?' checked':'')+'>'+ic(n[0])+'<span>'+n[1]+'</span></label>').join('')+'</fieldset>';
const needRead=box=>[...box.querySelectorAll('[name=need]:checked')].map(i=>i.value);

/* ---------- job IDs ----------
   Every job has an ID: JB0001, JB0002 and so on, in the order they are shared. A removed job's number is not used again.
   newJobNo() gives the next one; sharedJobs() are the jobs members shared, and gives an ID to any saved before IDs existed.
   Demo: numbers are counted in this browser. Real site: the server must give the number, so two members never get the same one. */
const jobNum=j=>+String(j.no||'').slice(2)||0;
const newJobNo=()=>{const n=Math.max(+load('tec-job-no',0),...SAMPLE.jobs.map(jobNum),...load('tec-jobs',[]).map(jobNum))+1;save('tec-job-no',n);return 'JB'+String(n).padStart(4,'0')};
const sharedJobs=()=>{const l=load('tec-jobs',[]);if(l.some(j=>!j.no)){l.slice().reverse().forEach(j=>{if(!j.no)j.no=newJobNo()});save('tec-jobs',l)}return l};

/* made from the first, 9-character ID, so codes members already shared keep working */
const codeFor=seed=>'TEC'+idFrom('ref:'+(seed?idFrom(seed):'')).slice(0,6),refCode=codeFor(idSeed(ACCT));
/* someone new who joins with a friend's code gets CLUB.REF_FRIEND coins at once, on the Free plan (login.js calls this for a new
   account only). kind 'gift': for use inside the club, never withdrawn. Real site: the server checks the code and gives them once */
const friendCoins=()=>{const f=incomingRef();try{localStorage.removeItem('tec-ref-in')}catch(e){}if(!f||f===codeFor(idSeed('me')))return;
  save('tec-refby-me',f);save('tec-wallet-me',{tx:[{id:'g1',date:TODAY,dir:'in',amt:CLUB.REF_FRIEND,label:'Welcome coins, with friend’s code '+f,status:'done',kind:'gift'}],friends:[]})};
const HAS_SAMPLE=typeof SAMPLE!=='undefined';
const WKEY='tec-wallet-'+ACCT;
const wallet=()=>{let w=load(WKEY);if(!w){const s=!isMe&&HAS_SAMPLE&&SAMPLE.wallets[ACCT];w={tx:(s?s.tx:[]).map((t,i)=>({id:'s'+i,date:t[0],dir:t[1],amt:t[2],label:t[3],status:'done'})),friends:(s?s.friends:[]).map(f=>({name:f[0],date:f[1],status:f[2]}))};if(isMe||s)save(WKEY,w)}return w};
const walletAdd=(dir,amt,label,extra)=>{const w=wallet();w.tx.push(Object.assign({id:'t'+Date.now().toString(36),date:TODAY,dir,amt,label,status:'done'},extra));save(WKEY,w)};
const sum=(l,f)=>l.reduce((a,t)=>a+(f(t)?t.amt:0),0);
const walletBalance=()=>{const x=wallet().tx;return sum(x,t=>t.dir==='in')-sum(x,t=>t.dir==='out'&&t.status!=='failed')};
/* a cancelled booking that was paid from the wallet goes back to where it came from, so coins stay coins */
const isRefund=t=>t.kind==='refund'||(!t.kind&&/^Refund/.test(t.label));
/* coins for use inside the club only: from the plan, or a welcome gift */
const isClubCoin=t=>t.kind==='plan'||t.kind==='gift';
const walletCoins=()=>{const x=wallet().tx,c=sum(x,isClubCoin),spent=sum(x,t=>t.dir==='out'&&t.status!=='failed'&&!/UPI/.test(t.label))-sum(x,isRefund);return Math.min(walletBalance(),Math.max(0,c-Math.max(0,spent)))};
/* asking the club team to find more jobs (jobs.js) uses CLUB.FIND TEC coins each time, plan coins first, then earned ones. Mentors: none */
const findFee=()=>MENTOR?0:CLUB.FIND;
/* where each wallet entry came from, and everything earned so far by helping others */
const kindOf=t=>isClubCoin(t)?'plan':t.kind==='back'||isRefund(t)?'other':/Referral/i.test(t.label)?'ref':/1-to-1/i.test(t.label)?'one':/class|course|talk|teach/i.test(t.label)?'teach':'other';
const walletMade=()=>sum(wallet().tx,t=>t.dir==='in'&&/ref|one|teach/.test(kindOf(t)));
const walletEarned=()=>Math.max(0,walletBalance()-walletCoins());
/* what a payment from the wallet takes: plan coins first, then earned ones. partT says the total in words: "499 TEC coins" */
const payParts=amt=>{const c=Math.min(walletCoins(),amt);return{c,r:amt-c}};
const partT=p=>coins(p.c+p.r);
/* what TEC coins are for, in one line: the same words everywhere */
const coinUse='Use coins inside the club';
/* coins that came with the plan year they are in now. A renewed plan brings new coins (t.on is the day that year was paid) */
const planTx=()=>{const on=String(planOf(ACCT).paidOn||'').slice(0,10);return wallet().tx.filter(t=>t.kind==='plan'&&(!on||t.on===on||!t.on&&(asDate(on)-asDate(t.date))/864e5<300))};
if(PAGE&&!FREE&&(isMe||HAS_SAMPLE)){const had=planTx(),plan=MENTOR?'mentor':'member',ob=(isMe&&load('tec-onboard',{}))||{},x={kind:'plan',pl:plan,on:String(ob.paidOn||'').slice(0,10)};
  if(!had.length){const amt=ob.paidAmt||PLANS[plan].base;walletAdd('in',amt,'TEC coins with your '+PLANS[plan].name+' plan',x);
    noteAdd('coin',coins(amt)+' added to your wallet','They come with your '+PLANS[plan].name+' plan. '+coinUse+'.','earn.html'+QS)}
  /* a Member who moved to Mentor: the extra they paid comes as coins too */
  else if(MENTOR&&!had.some(t=>t.pl==='mentor'||/Mentor/.test(t.label))){const amt=CLUB.MENTOR-CLUB.FEE;walletAdd('in',amt,'TEC coins for moving to the Mentor plan',x);
    noteAdd('coin',coins(amt)+' added to your wallet','For the '+rupee(amt)+' you paid to move to the Mentor plan. '+coinUse+'.','earn.html'+QS)}}
if(PAGE&&isMe){const w=wallet(),g=w.tx.find(t=>t.kind==='gift'&&!t.told);
  if(g){g.told=true;save(WKEY,w);noteAdd('coin',coins(g.amt)+' added to your wallet','For joining with your friend’s code. Use them when you’re a Member.','earn.html'+QS)}
  /* once, on the first visit after the plan ended */
  if(ENDED&&load('tec-ended-me','')!==planEnds('me')){save('tec-ended-me',planEnds('me'));
    noteAdd('star','Your '+PLANS[ENDED].name+' plan has ended','You’re on the Free plan now. Your profile, connections and coins are saved.','plans.html')}}

/* ---------- paying: from the wallet or through the payment gateway ----------
   payOptions(amount) is the choice shown in a popup; takePayment(popup, amount, what) closes it and
   returns 'wallet', 'gateway', or '' when the member did not pay. Demo: no money moves. */
const payOptions=amt=>{const p=payParts(amt),b=walletBalance(),ok=b>=amt;
  return '<fieldset class="pick"><legend>How do you want to pay?</legend><label><input type="radio" name="pm" value="wallet"'+(ok?' checked':' disabled')+'><span><b>'+(ok?coinT(partT(p)):'My wallet')+'</b><small>You have '+(ok?coinN(b)+(MENTOR&&p.c&&p.r?'. Coins from your plan are used first':''):coins(b)+'. Not enough for this')+'</small></span></label>'
   +'<label><input type="radio" name="pm" value="gateway"'+(ok?'':' checked')+'><span><b>'+rupee(amt)+' by UPI, card or net banking</b><small>Opens the payment page</small></span></label></fieldset>'};
const takePayment=async(d,amt,what)=>{const viaW=(d.querySelector('[name=pm]:checked')||{}).value==='wallet'&&walletBalance()>=amt;d.close();
  if(viaW){walletAdd('out',amt,what);return 'wallet'}return await payGateway(amt,what)?'gateway':''};
const payGateway=(amt,what)=>new Promise(res=>{let d=$('payGw'),paid=false;
  if(!d){document.body.insertAdjacentHTML('beforeend','<dialog id="payGw" aria-labelledby="pgT"><div class="dlg"></div></dialog>');d=$('payGw')}
  d.firstChild.innerHTML='<button type="button" class="x" data-close aria-label="Close">×</button><h2 id="pgT">Pay '+rupee(amt)+'</h2><p class="mute">'+esc(what)+'</p>'
   +'<fieldset class="pick"><legend>Pay with</legend>'+['UPI app','Debit or credit card','Net banking'].map((m,i)=>'<label><input type="radio" name="pgM"'+(i?'':' checked')+'><span><b>'+m+'</b></span></label>').join('')+'</fieldset>'
   +'<button type="button" class="btn y" id="pgGo">Pay '+rupee(amt)+'</button><p class="hint" id="pgOk" role="status">Demo: no money moves. The real payment page opens here at launch.</p>';
  d.onclose=()=>res(paid);
  $('pgGo').onclick=e=>{const b=e.currentTarget;b.disabled=true;b.textContent='Paying…';setTimeout(()=>{paid=true;$('pgOk').textContent='Paid ✓';setTimeout(()=>d.close(),700)},900)};
  openD(d)});

/* ---------- small pieces of page ---------- */
const rpill=k=>'<span class="rk" style="--rc:'+RANK_COL[k]+'">'+LEVEL[k]+'</span>';
/* a member-only button: free members see a lock and get the upgrade popup */
const btn=(cls,attrs,label,icon)=>'<button type="button" class="btn '+cls+'" '+(FREE?'data-member':attrs)+'>'+ic(FREE?'lock':icon)+' '+label+'</button>';
