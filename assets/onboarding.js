/* onboarding.html page script */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const WHO={1:'Industry experts, consultants',2:'5+ years of experience',3:'1 to 4 years of experience',4:'Students, freshers, interns'};

/* sample members */
const ME={
 1:{name:'Rajesh',ini:'RK',role:'Plant operations head · Manufacturing · 22 years',progT:'You’re at the top rank',pct:100,progS:'Rank 1 is for industry experts and consultants. Thank you for lifting everyone below.',stats:[['5','Rank 2 seniors guided','this month'],['2','Paid talks given','this year'],['₹18,000','Earned','this month'],['3','People hired','through the club']]},
 2:{name:'Anita',ini:'AP',role:'Project manager, PMP · IT services · 9 years',progT:'Rank 1 is for experts and consultants',pct:72,progS:'Keep guiding Rank 3. Experts and consultants can apply for Rank 1.',stats:[['2','Experts connected','so far'],['6','Sessions taught','this month'],['₹9,600','Earned','this month'],['4','Referrals given','this year']]},
 3:{name:'Priya',ini:'PS',role:'Data analyst · E-commerce · 3 years',progT:'3 of 5 years to Rank 2',pct:60,bar:true,progS:'You’ll move to Rank 2 in about 2 years.',stats:[['3','Seniors connected','so far'],['4','Sessions taught','this month'],['₹2,400','Earned','this month'],['1','Referral asked','this month']]},
 4:{name:'Rohan',ini:'RM',role:'Final-year mechanical engineering student',progT:'Your first job moves you up',pct:25,progS:'After 1 year of full-time work you move to Rank 3 and can start earning.',stats:[['2','Seniors connected','so far'],['1','Mock interview','this month'],['—','Earning','starts at Rank 3'],['3','Jobs saved','this week']]}
};
const SENIORS={
 1:[['SM','SAP consultant','Independent · 18 years','Consulting · Talks'],['VK','Plant director','Chemicals · 25 years','Hiring · Talks']],
 2:[['RK','Plant operations head','Manufacturing · 22 years','Leadership tips · Hiring'],['SM','SAP consultant','Independent · 18 years','Paid talks · Consulting']],
 3:[['AP','Project manager, PMP','IT services · 9 years','Guidance · Job referrals'],['NJ','Senior data engineer','Fintech · 7 years','Interview practice · Referrals'],['VD','ERP lead','Manufacturing · 11 years','Certification help']],
 4:[['PS','Data analyst','E-commerce · 3 years','SQL classes · Guidance'],['KT','Site engineer','Construction · 2 years','Career advice · Quick chat'],['HM','QA engineer','Software · 4 years','Interview practice · CV check']]
};
const REQUESTS={
 1:[['AP','Anita, Rank 2','Wants guidance on moving into a delivery head role'],['NJ','Neha, Rank 2','Asks for a talk on hiring data teams']],
 2:[['PS','Priya, Rank 3','Wants help preparing for PMP'],['KT','Kunal, Rank 3','Asks for a referral at an IT services company']],
 3:[['RM','Rohan, Rank 4','Wants a mock interview for a data analyst internship'],['SN','Sneha, Rank 4','Asks for help with SQL basics']]
};
/* events and jobs come from the meetup dates below and assets/jobs-data.js */

let r=+new URLSearchParams(location.search).get('rank');
if(!(r>=1&&r<=4)){try{r=+localStorage.getItem('tec-rank')}catch(e){}}
const FREE=isFree();
if(FREE){const qr=quizRankGet();if(qr)r=qr}
if(!(r>=1&&r<=4))r=FREE?4:3;
try{localStorage.setItem('tec-rank',r)}catch(e){}
const me=ME[r],up=r-1,down=r+1;
/* member ID: 9 letters and numbers, made once at first log in.
   Letters and numbers that look alike (0/O, 1/I) are left out. On the real site the
   server should make the ID and check it isn't already used. */
const MID=memberId(new URLSearchParams(location.search).get('me')?'me':r);
/* details saved in profile.html replace the sample name and role */
try{const pf=JSON.parse(localStorage.getItem('tec-profile-'+(new URLSearchParams(location.search).get('me')?'me':r)));
  if(pf&&pf.name){me.name=pf.name;me.ini=(pf.name[0]+((pf.last||'')[0]||'')).toUpperCase();if(pf.role)me.role=pf.role+(pf.years?' · '+pf.years+' years':'')}
  if(pf&&pf.photo&&/^data:image\//.test(pf.photo))me.photo=pf.photo;
  if(pf&&pf.claim)me.claim=pf.claim;
  if(pf&&pf.prefs)me.prefs=pf.prefs}catch(e){}

const okD=document.getElementById('okD');
const done=(t,m,list)=>{document.getElementById('okT').textContent=t;document.getElementById('okM').textContent=m;document.getElementById('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');try{okD.showModal()}catch(e){okD.setAttribute('open','')}document.getElementById('okX').focus()};
document.getElementById('okX').addEventListener('click',()=>okD.close());
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)};
const avatar=(ini,col)=>'<span class="av" style="background:'+col+'">'+esc(ini)+'</span>';

/* a real account without a filled profile yet shows the name it joined with, never the sample name */
if(new URLSearchParams(location.search).get('me')){let pn='';try{pn=(JSON.parse(localStorage.getItem('tec-profile-me'))||{}).name||''}catch(e){}const ex=exGet();if(!pn){if(ex&&ex.name){me.name=ex.name;me.ini=ex.name[0].toUpperCase()}else{me.name='';me.ini='E'}}}
/* header + welcome */
$('hAv').textContent=me.ini;$('avBtn').style.background=COL[r];
if(me.photo){const im=new Image();im.alt='';im.src=me.photo;$('hAv').textContent='';$('hAv').appendChild(im)}
{const isMe=new URLSearchParams(location.search).get('me');const base='profile.html?'+(isMe?'me=1&':'rank='+r+'&');
 $('mEdit').href=base+'step=1';$('mPrefs').href=base+'step=2';
 $('avWho').innerHTML='<b>'+esc(me.name)+'</b>ID '+MID+' · Rank '+r+'<br>Edit your details any time';
 const menu=$('avMenu'),mb=$('avBtn');const setMenu=o=>{menu.hidden=!o;mb.setAttribute('aria-expanded',o)};
 mb.addEventListener('click',e=>{e.stopPropagation();setMenu(menu.hidden)});
 document.addEventListener('click',e=>{if(!menu.hidden&&!e.target.closest('#avMenu'))setMenu(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){setMenu(false);mb.focus()}})}
const h=new Date().getHours();
$('today').textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
$('hi').textContent=(h<12?'Good morning':h<17?'Good afternoon':'Good evening')+(me.name?', '+me.name:'');
$('who').textContent=me.role;$('mid').textContent=MID;
$('rankBig').innerHTML='Rank '+r+' · '+WHO[r];$('rankBig').style.background=COL[r];
if(me.claim){const c=document.createElement('p');c.className='claimnote';c.textContent='Your claim for Rank '+me.claim.rank+' is under review. We’ll message you within 2 working days.';$('rankBig').parentNode.after(c)}
$('progT').textContent=me.progT;$('progS').textContent=me.progS;
$('progBar').setAttribute('aria-label',me.pct+'% of the way to the next rank');if(!me.bar)$('progBar').hidden=true;
requestAnimationFrame(()=>requestAnimationFrame(()=>{$('progFill').style.width=me.pct+'%'}));
const isMe=!!new URLSearchParams(location.search).get('me');const ACCT=isMe?'me':String(r);
const pfAll=(()=>{try{return JSON.parse(localStorage.getItem('tec-profile-'+ACCT))||{}}catch(e){return{}}})();
/* membership year: sample members joined in March; a new member's year starts when they finished setup */
const START=isMe&&pfAll.profile&&pfAll.profile.club&&pfAll.profile.club.approvedAt?new Date(pfAll.profile.club.approvedAt):isMe?new Date():new Date(2026,2,10);
const nx=new Date(START);nx.setFullYear(nx.getFullYear()+1);
$('renew').textContent='Renews on '+nx.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})+'. We’ll remind you on WhatsApp.';
$('grpT').textContent='Your Rank '+r+' WhatsApp group';
/* WhatsApp: the club channel is for everyone (free and paid); each rank's group is for paid members */
$('chanBtn').addEventListener('click',()=>toast('This sample doesn’t open WhatsApp yet.'));
if(FREE){document.querySelector('.status').innerHTML='<span class="dot"></span>Free plan';$('renew').textContent='Upgrade to Member ('+myPriceNote('member')+') to unlock member features.';
 $('grpT').textContent='Club WhatsApp channel';$('grpS').textContent='Jobs, tips and seminar news for every engineer. Free for everyone.';
 const gb=$('grpBtn');gb.id='chanMain';gb.innerHTML='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#chat"/></svg> Open WhatsApp channel';gb.addEventListener('click',()=>toast('This sample doesn’t open WhatsApp yet.'));
 const row=$('chanRow');row.innerHTML='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg><span><b>Your Rank '+r+' WhatsApp group</b> · for paid members</span><button type="button" class="lnk2" data-member>Unlock</button>'}
if($('grpBtn'))$('grpBtn').addEventListener('click',()=>toast('This sample doesn’t open WhatsApp yet.'));

/* stats */
{const W0=wallet(ACCT),yr=String(new Date().getFullYear()),earned=W0.tx.filter(t=>t.dir==='in'&&t.date.startsWith(yr)).reduce((a,t)=>a+t.amt,0);
 me.stats=me.stats.map(s=>s[1]==='Earned'?[rupee(earned),'Earned','in '+yr+', paid to your wallet']:s);
 /* a real account shows its own numbers; the sample numbers are only for the team's sample members */
 if(isMe){let saved=0;try{saved=(JSON.parse(localStorage.getItem('tec-applied-me'))||[]).length}catch(e){}
  me.stats=me.stats.map(s=>s[1]==='Earned'||s[0]==='—'?s:/^Jobs/.test(s[1])?[String(saved),'Jobs applied','so far']:['0',s[1],'so far'])}}
$('stats').innerHTML=me.stats.map((s,i)=>'<div class="box stat rv" style="animation-delay:'+(i*.06)+'s"><b>'+s[0]+'</b><span>'+s[1]+'</span><small>'+s[2]+'</small></div>').join('');


/* events */

/* jobs board links, shared jobs */
{const p=isMe?'me=1':'rank='+r;['jobsShort','jobsAll'].forEach(id=>$(id).href='jobs.html?'+p);$('coursesShort').href='courses.html?'+p;
 $('jobsN').textContent=tecJobsFor(r,ACCT).length}
/* jobs */
if(me.prefs&&me.prefs.role)document.querySelector('#v-jobs .ph p').textContent='Shared by seniors. You’re looking for '+me.prefs.role+' roles in '+me.prefs.locations+'.';
{const AKEY='tec-applied-'+ACCT;let ap=[];try{ap=JSON.parse(localStorage.getItem(AKEY))||[]}catch(e){}
 const JL=tecJobsFor(r,ACCT),top=JL.slice(0,3);
 const drawJ=()=>{$('jobList').innerHTML=top.map(j=>'<li class="item"><div class="tx"><b>'+esc(j.title)+'</b><span>'+esc(j.company)+' · '+esc(j.loc)+' · shared by '+esc(j.by)+' (Rank '+j.byRank+')</span><span style="margin-top:4px">'+j.ranks.map(k=>'<span class="tag" style="background:'+['','#FF6B4A','#FFC233','#B9A8FF','#35C78E'][k]+';margin-right:4px">Rank '+k+'</span>').join('')+(j.ref?'<span class="tag" style="background:var(--blue-soft)"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#handshake"/></svg> Referral</span>':'')+'</span></div><div class="acts">'
   +(ap.includes(j.id)?'<button type="button" class="btn sm done" disabled>Applied ✓</button>':(j.link?'<button type="button" class="btn b sm" data-apply="'+esc(j.id)+'">Apply ↗</button>':'<button type="button" class="btn b sm" data-refer="'+esc(j.id)+'">Apply via '+esc(j.by.split(' ')[0])+'</button>')+(j.ref&&j.link?'<button type="button" class="btn sm" data-refer="'+esc(j.id)+'">Ask for referral</button>':''))+'</div></li>').join('')||'<li class="empty">No jobs for your rank yet. Check back soon.</li>';
  $('jobsCount').textContent=JL.length>top.length?'Showing '+top.length+' of '+JL.length+' jobs for your rank.':JL.length+' job'+(JL.length===1?'':'s')+' for your rank.'};
 drawJ();
 $('jobList').addEventListener('click',e=>{const a=e.target.closest('[data-apply]'),f=e.target.closest('[data-refer]');if(!a&&!f)return;
  const j=JL.find(x=>x.id===(a||f).dataset[a?'apply':'refer']);if(!j)return;
  if(a)window.open(j.link,'_blank','noopener');
  if(!ap.includes(j.id)){ap.push(j.id);try{localStorage.setItem(AKEY,JSON.stringify(ap))}catch(e){}}
  drawJ();toast(a?'Opened the job page. We’ve marked it as applied.':(j.link?'Referral request':'Your application')+' sent to '+j.by+'.')})}


/* ---------- home: photo with rank ribbon ---------- */
const RIB=COL;
const MKEY=k=>'tec-mentor-'+k;
const getM=k=>{try{return JSON.parse(localStorage.getItem(MKEY(k)))}catch(e){return null}};
const putM=(k,v)=>{try{localStorage.setItem(MKEY(k),JSON.stringify(v))}catch(e){}};
const frame=()=>{const pic=me.photo;
  const isMentor=(getM(ACCT)||{}).status==='approved';
  $('frame').setAttribute('aria-label',me.name+', Rank '+r+' member'+(isMentor?', certified Mentor':''));
  $('frame').innerHTML='<svg viewBox="0 0 140 140" aria-hidden="true"><defs><clipPath id="pc"><circle cx="70" cy="70" r="51"/></clipPath>'
   +'<path id="rib" d="M 9 70 A 61 61 0 0 0 131 70"/></defs>'
   +'<circle cx="70" cy="70" r="69" fill="#fff" stroke="#16181F" stroke-width="2"/>'
   +(pic?'<image href="'+esc(pic)+'" x="19" y="19" width="102" height="102" clip-path="url(#pc)" preserveAspectRatio="xMidYMid slice"/>'
        :'<circle cx="70" cy="70" r="51" fill="'+COL[r]+'"/><text x="70" y="70" text-anchor="middle" dominant-baseline="central" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="34" fill="#16181F">'+esc(me.ini)+'</text>')
   +'<path d="M 9 70 A 61 61 0 0 0 131 70" fill="none" stroke="'+RIB[r]+'" stroke-width="18"/>'
   +'<text font-family="system-ui,sans-serif" font-weight="700" font-size="11" fill="#16181F" letter-spacing="1"><textPath href="#rib" startOffset="50%" text-anchor="middle" dominant-baseline="central">#RANK'+r+' · '+(isMentor?'MENTOR':'TOP ENGINEERS')+'</textPath></text>'+(isMentor?'<circle cx="117" cy="23" r="19" fill="#2457D6" stroke="#16181F" stroke-width="2.5"/><use href="assets/icons.svg#medal" x="106" y="12" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>'};
frame();

/* ---------- home: profile completion ---------- */
{const secs=profileSections(ACCT),pct=secs.filter(s=>s.done).length*25,miss=secs.filter(s=>!s.done).map(s=>s.title);
 $('compPct').textContent=pct+'%';requestAnimationFrame(()=>requestAnimationFrame(()=>{$('compFill').style.width=pct+'%'}));
 $('compMiss').textContent=miss.length?'To finish: '+miss.join(', '):'Your profile is complete.';
 const href='profile.html?'+(isMe?'me=1':'rank='+r);
 $('compBtn').href=href;$('compBtn').hidden=!miss.length;
 self.COMP={pct,miss,href}}

/* ---------- learn: membership benefits ---------- */
const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const LKEY='tec-learn-'+ACCT;
let L=(()=>{try{return JSON.parse(localStorage.getItem(LKEY))}catch(e){return null}})();
if(!L){L=isMe?{completed:[],claimed:[],bought:[],sessions:[],rsvp:false}
  :{completed:['excel','sql'],claimed:['excel'],bought:[],rsvp:false,sessions:[{who:(SENIORS[r][0]||[])[1]||'Senior member',date:'2026-08-09',time:'6:00 pm',topic:'Planning my next career move',done:true}]};
  try{localStorage.setItem(LKEY,JSON.stringify(L))}catch(e){}}
const saveL=()=>{try{localStorage.setItem(LKEY,JSON.stringify(L))}catch(e){}};
/* 4 meetups a year: third Saturday of the 1st, 4th, 7th and 10th month after joining */
const satur=(y,m)=>{const d=new Date(y,m,1);const add=(6-d.getDay()+7)%7;return new Date(y,m,1+add+14)};
const MEET=[1,4,7,10].map((k,i)=>{const d=satur(START.getFullYear(),START.getMonth()+k);return{d,place:['Mulund West','Online','Thane West','Mulund West'][i]}});
const today=new Date();today.setHours(0,0,0,0);
const ATT=isMe?[]:[0,1];
const COURSES=[['excel','Excel for engineers'],['sql','SQL basics'],['powerbi','Power BI dashboards'],['ai','AI tools for engineers'],['pm','Project management basics']];
const drawOffers=()=>{
  const past=MEET.filter(m=>m.d<today),up=MEET.find(m=>m.d>=today);
  const mDots=MEET.map((m,i)=>'<i class="'+(ATT.includes(i)?'on':m.d<today?'miss':'up')+'" title="'+fmt(m.d)+'"></i>').join('');
  const used=L.sessions.length,doneS=L.sessions.filter(x=>x.done),nextS=L.sessions.find(x=>!x.done);
  const comp=COURSES.filter(c=>L.completed.includes(c[0])),nextC=COURSES.find(c=>!L.completed.includes(c[0]));
  const cLink='courses.html?'+(isMe?'me=1':'rank='+r);
  $('v-meet').innerHTML=
  '<div class="ph"><div><h2 id="meetH"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#pin"/></svg> 4 rank meetups a year</h2><p class="mute">Meet engineers at your rank once every three months, in person or online.'+(FREE?' Included with Member.':'')+'</p></div></div><div class="meetg">'
   +'<div class="ocount"><div><b>'+ATT.length+' of 4</b><br><span>attended</span></div><div class="dots" aria-hidden="true">'+mDots+'</div></div>'
   +(up?'<div class="next"><p class="k"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#clock"/></svg> Coming up</p><p><b>Meetup '+(MEET.indexOf(up)+1)+'</b> · '+fmt(up.d)+' · '+up.place+'</p><button type="button" class="btn sm '+(L.rsvp?'done':'b')+'" id="rsvp">'+(L.rsvp?'Going ✓':'I’m going')+'</button></div>':'<div class="next"><p>All 4 meetups for this year are done. New dates come with your renewal.</p></div>')+'</div>'
   +'<ul class="done-list">'+MEET.map((m,i)=>m.d<today?'<li><span class="ic">'+(ATT.includes(i)?'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#checkc"/></svg>':'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#minus"/></svg>')+'</span><span>Meetup '+(i+1)+' · '+fmt(m.d)+' · '+m.place+(ATT.includes(i)?' · attended':' · missed')+'</span></li>':'').join('')+'</ul>'
  +'';
  const rs=$('rsvp');if(rs)rs.addEventListener('click',()=>{L.rsvp=!L.rsvp;saveL();drawOffers();toast(L.rsvp?'Seat saved for the next meetup.':'Seat cancelled.')});
  /* free members: meetups come with Member, so the seat button becomes an unlock button */
  if(FREE){const r0=$('rsvp');if(r0)r0.outerHTML='<button type="button" class="btn sm b" id="meetUp"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg> Unlock with Member</button>'}
  const mu=$('meetUp');if(mu)mu.addEventListener('click',()=>{if(window.tecAskUpgrade)window.tecAskUpgrade('member')});
  drawEvents()};
/* upcoming events: your own rank meetup (same date as Offering 1) plus events open to your rank */
/* open:true = free for everyone; the rest are for members and mentors */
const EV_ALL=[{d:new Date(2027,0,23),t:'Expert panel: hiring engineers in 2027',p:'Online · 7 pm',ranks:[1]},
 {d:new Date(2027,0,24),t:'Ask an expert: becoming a manager',p:'Online · 7 pm',ranks:[2,3],open:true},
 {d:new Date(2027,0,30),t:'Interview practice evening',p:'Thane West · 5 pm',ranks:[2,3,4]},
 {d:new Date(2027,1,6),t:'PMP study group kickoff',p:'Online · 8 pm',ranks:[2,3],open:true},
 {d:new Date(2027,1,6),t:'Mentor badge review circle',p:'Online · 6 pm',ranks:[1]},
 {d:new Date(2027,1,7),t:'Campus to first job: Q&A',p:'Mulund West · 11 am',ranks:[4],open:true}];
const EVGO='tec-events-'+ACCT;let evGo=[];try{evGo=JSON.parse(localStorage.getItem(EVGO))||[]}catch(e){}
const drawSide=()=>{const up=MEET.find(m=>m.d>=today),left=Math.max(0,2-L.sessions.length),ready=L.completed.filter(c=>!L.claimed.includes(c)).length;
  $('sideList').innerHTML=[['calendar','Next meetup',up?fmt(up.d)+' · '+up.place:'All 4 done this year'],['users','Free 1-to-1 sessions',left+' of 2 left'],['cert','Certificates',ready?ready+' ready to claim':L.claimed.length+' claimed'],['rupee','Wallet',rupee(walletBalance(wallet(ACCT)))+' balance']]
   .map(x=>'<li><span class="si"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+x[0]+'"/></svg></span><span><b>'+x[1]+'</b><small>'+x[2]+'</small></span></li>').join('')};
const C2={excel:'Excel for engineers',sql:'SQL basics',powerbi:'Power BI dashboards',ai:'AI tools for engineers',pm:'Project management basics'};
const drawNext=()=>{const up=MEET.find(m=>m.d>=today),left=Math.max(0,2-L.sessions.length),ready=L.completed.filter(c=>!L.claimed.includes(c)),cp=(self.COMP||{pct:100,miss:[]});
  const cl='courses.html?'+(isMe?'me=1':'rank='+r);
  const all=[];
  if(cp.pct<100)all.push({ic:'user',t:'Complete your profile',m:'You’re at '+cp.pct+'%. Add '+cp.miss.slice(0,3).join(', ').toLowerCase()+' so seniors know how to help you.',b:'Complete my profile',href:cp.href});
  if(left&&!L.sessions.some(s=>!s.done))all.push({ic:'users',t:'Book your free 1-to-1 session',m:'You have '+left+' free hour'+(left>1?'s':'')+' with any mentor this year.',b:'Book a session',act:'book'});
  if(up&&!L.rsvp)all.push({ic:'calendar',t:'Save your seat for Meetup '+(MEET.indexOf(up)+1),m:fmt(up.d)+' · '+up.place+' · 6 pm, with your rank.',b:'I’m going',act:'rsvp'});
  if(ready.length)all.push({ic:'cert',t:'Claim your '+C2[ready[0]]+' certificate',m:'You finished the course. Your certificate is ready.',b:'Claim certificate',href:cl});
  if(!wallet(ACCT).friends.length)all.push({ic:'users',t:'Invite a friend',m:'They get '+rupee(CLUB.REF_DISCOUNT)+' off their first year. You get '+rupee(CLUB.REF_REWARD)+' in your wallet.',b:'Invite friends',href:'#wallet'});
  all.push({ic:'briefcase',t:'See jobs for your rank',m:tecJobsFor(r,ACCT).length+' openings shared by members.',b:'See jobs',href:'#jobs'});
  const n=all[0],nx=all[1];
  $('nextStep').innerHTML='<span class="ns-ic"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n.ic+'"/></svg></span><div class="ns-tx"><p class="k">Your next step</p><h2>'+esc(n.t)+'</h2><p>'+esc(n.m)+'</p>'+(nx?'<p class="then">Then: '+esc(nx.t.charAt(0).toLowerCase()+nx.t.slice(1))+'</p>':'')+'</div>'
   +(n.href?'<a class="btn b" href="'+n.href+'">'+esc(n.b)+' →</a>':'<button type="button" class="btn b" data-next="'+n.act+'">'+esc(n.b)+'</button>')};
$('nextStep').addEventListener('click',e=>{const b=e.target.closest('[data-next]');if(!b)return;
  if(b.dataset.next==='book')openBook();
  if(b.dataset.next==='rsvp'){L.rsvp=true;saveL();drawOffers();done('Seat saved','You’re going to the next meetup.',['We send the address and time on WhatsApp','We remind you one day before','You can cancel from Seminars'])}});
const drawSum=()=>{const up=MEET.find(m=>m.d>=today),req=r===4?0:(REQUESTS[r]||[]).filter(q=>!q.done).length,J=tecJobsFor(r,ACCT).length;
  const ev=document.querySelector('#evList .tx b');
  $('sum').innerHTML=[['network','network','Grow network',ATT.length+' of 4 meetups · '+L.sessions.length+' of 2 sessions · '+L.completed.length+' of 5 courses','Open Learn'],
   ['events','calendar','Events',ev?'Next: '+ev.textContent:'No events right now','See events'],
   ['jobs','briefcase','Jobs',J+' job'+(J===1?'':'s')+' for your rank','See jobs'],
   ['earn','rupee','Earn',r===4?'Starts at Rank 3, after your first job':req+' new request'+(req===1?'':'s')+' from juniors','Open Earn']]
   .map(x=>'<a class="box" href="'+(x[0]==='earn'?'earn.html'+location.search:'#'+x[0])+'"><span class="h"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+x[1]+'"/></svg>'+x[2]+'</span><p>'+esc(x[3])+'</p><span class="go">'+x[4]+' →</span></a>').join('')};
const drawEvents=()=>{drawSide();setTimeout(()=>{drawNext();drawSum()});const up=MEET.find(m=>m.d>=today);
  const list=(up?[{id:'meet',d:up.d,t:'Rank '+r+' meetup (Meetup '+(MEET.indexOf(up)+1)+' of 4)',p:up.place+' · 6 pm'}]:[])
   .concat(EV_ALL.map((v,i)=>Object.assign({id:'e'+i},v)).filter(v=>v.ranks.includes(r)&&v.d>=today)).sort((a,b)=>a.d-b.d);
  const row=v=>{const lk=FREE&&!v.open,on=!lk&&(v.id==='meet'?!!L.rsvp:evGo.includes(v.id));
   return '<li class="item"><span class="dt"><b>'+v.d.getDate()+'</b><span>'+v.d.toLocaleDateString('en-IN',{month:'short'})+'</span></span><div class="tx"><b>'+esc(v.t)+'</b><span>'+esc(v.p)+'</span></div><div class="acts">'+(lk?'<button type="button" class="btn sm" data-evlock><svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg> Unlock</button>':'<button type="button" class="btn sm'+(on?' g':'')+'" data-ev="'+v.id+'" data-t="'+esc(v.t)+'" aria-pressed="'+on+'">'+(on?'Going ✓':'I’m going')+'</button>')+'</div></li>'};
  /* the rank meetup has its own panel above the list (#v-meet), so it isn't repeated here */
  const fr=list.filter(v=>v.open).slice(0,3),mm=list.filter(v=>!v.open&&v.id!=='meet').slice(0,3);
  $('evList').innerHTML='<li class="evh"><h3>Free for everyone</h3></li>'+(fr.map(row).join('')||'<li class="empty">No free events for your rank right now.</li>')
   +'<li class="evh" role="presentation"><hr class="hubline"></li><li class="evh"><h3>Members &amp; mentors</h3>'+(FREE?'<p>Unlock these with Member.</p>':'')+'</li>'+(mm.map(row).join('')||'<li class="empty">No member events for your rank right now.</li>')};
$('evList').addEventListener('click',e=>{if(e.target.closest('[data-evlock]')&&window.tecAskUpgrade){window.tecAskUpgrade('member');return}const b=e.target.closest('[data-ev]');if(!b)return;const id=b.dataset.ev;let on;
  if(id==='meet'){L.rsvp=!L.rsvp;on=L.rsvp;saveL();drawOffers()}
  else{on=!evGo.includes(id);evGo=on?evGo.concat(id):evGo.filter(x=>x!==id);try{localStorage.setItem(EVGO,JSON.stringify(evGo))}catch(e){};drawEvents()}
  toast(on?'Seat saved for '+b.dataset.t+'.':'Seat cancelled.')});
/* 1-to-1 booking lives on Grow network (assets/network.js); Home's "Book a session" goes there */
const openBook=()=>{location.href='network.html'+location.search};
drawOffers();

/* ---------- one view at a time: Home, Learn, Events, Jobs, Earn, Wallet ---------- */
const links=[...document.querySelectorAll('nav a')],VIEWS=['home','events','jobs'];
const show=(v,first)=>{if(v==='learn'||v==='network'){location.replace('network.html'+location.search);return}/* Grow network has its own page; old links go there */
  if(v==='earn'||v==='wallet'){location.replace('earn.html'+location.search+(v==='wallet'?'#wallet':''));return}/* so do Earn and Wallet */
  const sub='';
  if(!VIEWS.includes(v))v='home';
  document.querySelectorAll('[data-view]').forEach(el=>{el.hidden=el.dataset.view!==v});
  links.forEach(a=>{const on=a.getAttribute('href')==='#'+v;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=(v==='home'?'My dashboard':v==='network'?'Grow network':v.charAt(0).toUpperCase()+v.slice(1))+' · Top Engineers Club';
  /* always start at the top: the browser would otherwise jump to the section's anchor and hide the cards above it */
  const top=()=>{const el=sub&&document.getElementById(sub);if(el)el.scrollIntoView({block:'start'});else scrollTo(0,0)};
  top();if(first){addEventListener('load',top);setTimeout(top,60)}};
addEventListener('hashchange',()=>show(location.hash.slice(1)));
show(location.hash.slice(1),true);
/* log out: forget the demo login on this browser */
document.getElementById('mOut').addEventListener('click',()=>{signOut();location.href='login.html'});

/* ---------- Home: explore the club's offerings ----------
   One card per offering. Free members see what is free and what needs Member (🔒, opens the
   upgrade pop-up); paid members see everything unlocked. */
{const hub=document.getElementById('hubGrid');if(hub){
 const h=new Date().getHours(),nm=(me.name||'').split(' ')[0];
 $('hubH').textContent=(h<12?'Good morning':h<17?'Good afternoon':'Good evening')+(nm?', '+nm:'');
 $('hubDate').textContent=today.toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long'});
 /* rank shown to the member: 0 until we know it (the cards still use Rank 4 content as a starting point) */
 const DR=isMe?(myRank()||(FREE?0:r)):r,RK=DR?'Rank '+DR:'your rank';
 $('hubSub').innerHTML='<b style="background:'+RANK_COL[DR]+'">Rank '+DR+'</b> '+(FREE?'Free plan':'Member')+' · ID '+esc(MID)+(DR?'':' · <a href="index.html#find">Find your rank</a>');
 const nextMeet=MEET.find(m=>m.d>=today),evs=EV_ALL.filter(e=>(!DR||e.ranks.includes(DR))&&e.d>=today).sort((a,b)=>a.d-b.d);
 const jobs=DR?tecJobsFor(DR,ACCT).length:[1,2,3,4].reduce((n,k)=>n+tecJobsFor(k,ACCT).filter(j=>Math.min(...j.ranks)===k).length,0);
 const d=x=>x.toLocaleDateString('en-IN',{day:'numeric',month:'short'});
 const LOCK='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg>';
 const tag=t=>t==='free'?'<span class="ot free">'+(FREE?'FREE':'INCLUDED')+'</span>':t==='mem'?(FREE?'<span class="ot mem">'+LOCK+'MEMBER</span>':'<span class="ot free">INCLUDED</span>'):t==='soon'?'<span class="ot soon">SOON</span>':t==='menl'?'<span class="ot men">'+LOCK+'MENTOR</span>':t==='inc'?'<span class="ot free">INCLUDED</span>':'<span class="ot rk">'+t+'</span>';
 const jl='jobs.html?'+(isMe?'me=1':'rank='+r);
 const FREE_C=[
  ['briefcase','#E3EBFF','Jobs for you',DR?jobs+' openings for Rank '+DR+', shared by seniors in the club.':jobs+' openings shared by seniors in the club.','free','See jobs',jl],
  ['mic','#FFE3DB','Seminars & events',evs.length?'Next: '+evs[0].t+' · '+d(evs[0].d):'Talks and Q&As with senior engineers.','free','See events','#events'],
  ['chat','#DDF6EA','WhatsApp channel','Jobs, tips and seminar news for every engineer.','free','Open channel','wa'],
  ['star','#FFE3DB','Refer & earn','Your friend gets ₹100 off. You get ₹200 in your wallet.','free','Invite friends','earn.html'+location.search+'#wallet'],
  ['bot','#F1ECFF','AI career tools','Resume check, career roadmap and mock interviews.','soon','','']];
 const MEM_C=[
  ['cert','#E3EBFF','Courses with certificates','Unlock any 5 industry-demand courses free, each with a certificate.','mem','See courses','courses.html?'+(isMe?'me=1':'rank='+r)],
  ['handshake','#FFF1CC','1-to-1 with mentors','Unlock any 2 free one-hour sessions a year with mentors above your rank.','mem','Book a session','network.html'+location.search],
  ['users','#F1ECFF',DR?'Rank '+DR+' meetups':'Rank meetups','4 meetups a year with engineers at your rank.'+(nextMeet?' Next: '+d(nextMeet.d)+' · '+nextMeet.place:''),'mem','See meetups','#events'],
  ['chat','#DDF6EA',DR?'Rank '+DR+' WhatsApp group':'Your rank’s WhatsApp group','Your rank’s private group for jobs, referrals and help.','mem','Open group','grp'],
  ['sparkle','#F1ECFF','AI community builder','A personal AI that suggests you to the right peers, and them to you.','soon','',''],
];
 /* mentors use this page too: mentor-plan cards, locked for Free and Member, open for the Mentor plan */
 let MENTOR=false;try{MENTOR=(JSON.parse(localStorage.getItem(ACCT==='me'?'tec-onboard':'tec-onboard-'+ACCT))||{}).plan==='mentor'}catch(e){}
 const MEN_C=[
  ['rupee','#FFF1CC','Teach & earn','Teach paid classes and give paid 1-to-1s to juniors. Earnings go to your wallet.','men','Open Earn','earn.html'+location.search],
  ['medal','#FFE3DB','Mentor badge','Get the Mentor badge and a place on the club’s mentor list.','men','See how','earn.html'+location.search],
  ['mic','#F1ECFF','Speaker slots','Speak at club seminars and meetups.','men','See events','#events'],
  ['star','#DDF6EA','Priority introductions','Get introduced first to companies and senior engineers.','men','Learn more','network.html'+location.search],
  ['trend','#F1ECFF','AI mentor builder','A personal AI that helps you build mentoring into a career: your topics, sessions and next steps.','soon','','']];
 const card=c=>{const mlock=c[4]==='men'&&!MENTOR;if(c[4]==='men')c=c.slice(),c[4]=mlock?'menl':'inc';const locked=FREE&&c[4]==='mem',soon=c[4]==='soon',act=c[6]==='wa'||c[6]==='grp';
   const inner='<span class="oi" style="background:'+c[1]+'"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+c[0]+'"/></svg></span>'+tag(c[4])+'<h3>'+esc(c[2])+'</h3><p>'+esc(c[3])+'</p>'+(soon?'':'<span class="og">'+(locked?'Unlock with Member':c[5])+' →</span>');
   if(mlock){const mi=inner.replace(/<span class="og">.*?<\/span>$/,'<span class="og">Unlock with Mentor →</span>');return '<button type="button" class="oc" data-mentor>'+mi+'</button>'}
   if(soon)return '<div class="oc soon">'+inner+'</div>';
   if(locked||act)return '<button type="button" class="oc"'+(locked?' data-member':' data-act="'+c[6]+'"')+'>'+inner+'</button>';
   return '<a class="oc" href="'+c[6]+'">'+inner+'</a>'};
 hub.innerHTML='<h2 class="hubh2">'+(FREE?'Free for you':'Free for everyone')+'</h2><div class="hubgrid">'+FREE_C.map(card).join('')+'</div>'
  +'<hr class="hubline">'
  +'<div class="hubmh"><h2 class="hubh2">'+(FREE?'Members only':'Your member benefits')+'</h2>'+(FREE?'<p>Unlock all of these with Member.</p>':'')+'</div><div class="hubgrid">'+MEM_C.map(card).join('')+'</div>'
  +'<hr class="hubline">'
  +'<div class="hubmh"><h2 class="hubh2">'+(MENTOR?'Your mentor benefits':'Mentors only')+'</h2>'+(MENTOR?'':'<p>For Rank 1 to 3. Unlock with the Mentor plan.</p>')+'</div><div class="hubgrid">'+MEN_C.map(card).join('')+'</div>';
 hub.addEventListener('click',e=>{const b=e.target.closest('[data-mentor]');if(b&&window.tecAskUpgrade)window.tecAskUpgrade('mentor')});
 hub.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)toast('This sample doesn’t open WhatsApp yet.')});
}}
}
