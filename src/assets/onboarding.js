/* Dashboard (onboarding.html): Home (#home) and Seminars (#events). Jobs, Grow network, Earn and Courses have
   their own pages; old links to them here are sent on. What Home shows is drawn by tasks.js, which uses HUB below. */
const HUB={refresh(){}};
{
const OLD={'#jobs':'jobs.html','#learn':'network.html','#network':'network.html','#earn':'earn.html','#wallet':'earn.html'};
const r=KNOWN_RANK,d=x=>asDate(x).toLocaleDateString('en-IN',{day:'numeric',month:'short'});

/* ---------- 4 rank meetups a year: third Saturday of the 1st, 4th, 7th and 10th month after joining ---------- */
const START=isMe?asDate((planOf('me').paidOn||TODAY).slice(0,10)):new Date(2026,2,10);
const MEET=[1,4,7,10].map((k,i)=>{const f=new Date(START.getFullYear(),START.getMonth()+k,1);return{d:isoOf(new Date(f.getFullYear(),f.getMonth(),15+(6-f.getDay()+7)%7)),place:['Mulund West','Online','Thane West','Mulund West'][i],n:i+1,went:!isMe&&i<2}});
const next=MEET.find(m=>m.d>=TODAY);
const EVENTS=SAMPLE.events.filter(e=>(!r||e.ranks.includes(r))&&e.d>=TODAY).sort((a,b)=>a.d<b.d?-1:1);
const EKEY='tec-events-'+ACCT;let going=load(EKEY,[]);

/* ---------- Home ---------- */
const hr=new Date().getHours();
$('hubH').textContent=(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening')+(MY.first?', '+MY.first:'');
$('hubSub').innerHTML=rpill(r)+' '+(FREE?'Free plan':MENTOR?'Mentor plan':'Member plan')+(r?'':' · <a href="index.html#find">Find your level</a>');
/* paid plans: a gold badge in the right corner, a star medal for Member and a crown for Mentor */
if(!FREE){const nm=MENTOR?'Mentor':'Member';document.querySelector('.hubtop').insertAdjacentHTML('beforeend','<span class="hubbd" role="img" aria-label="'+nm+' badge"><img src="assets/badges/'+nm.toLowerCase()+'.svg" alt="" width="84" height="84"></span>')}
/* what Member and Mentor add, shown to free members: icon, colour, title, text */
const rank=r?levels(r):'your level',nJobs=SAMPLE.jobs.concat(load('tec-jobs',[])).filter(j=>!r||j.ranks.includes(r)).length;
const MEM=[['handshake','#FFE9B8','1-to-1 meetup','An hour with someone who has done the job you want. '+coins(CLUB.ONE)+' each.','member','Find a mentor','meetup.html'+QS],
 ['network','#EAE4FF','See your connections','Sending requests is free. See who you’re connected with, and their LinkedIn.','member','Meet members','network.html'+QS],
 ['pin','#FFE3DB','Level meetups','4 a year with engineers at your level.'+(next?' Next: '+d(next.d)+' · '+next.place:''),'member','See meetups','#events'],
 ['chat','#D2F3E5','Level WhatsApp group','The private group of '+rank+' for jobs, referrals and help.','member','Open group','grp']];
const MEN=[['cap','#FFE9B8','Teach a course','Run paid classes and courses. Earnings go to your wallet.','mentor','Offer a course','earn.html'+QS+'#teach'],
 ['mic','#EAE4FF','Speaker slots','Speak at club seminars and meetups.','mentor','See seminars','#events'],
 ['star','#D2F3E5','Priority introductions','Get introduced first to companies and senior engineers.','mentor','Meet members','network.html'+QS],
 ['rupee','#FFE3DB','Withdraw to UPI','Take out the TEC coins you earn.','mentor','Open my wallet','earn.html'+QS+'#wallet']];

/* ---------- Seminars ---------- */
const drawEvents=()=>{
  $('meet').innerHTML='<div class="sh"><h2>4 '+(r?LEVEL[r]:'level')+' meetups a year</h2></div><p class="mute">Meet engineers at your level every three months, in person or online.'+(FREE?' Included with Member.':'')+'</p>'
   +(next?'<div class="nx"><span class="dt"><b>'+asDate(next.d).getDate()+'</b>'+asDate(next.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>Meetup '+next.n+' of 4</b><small>'+next.place+' · 6 pm</small></div><button type="button" class="btn '+(LEARN.rsvp?'':'b')+'" '+(FREE?'data-member':'data-ev="meet" aria-pressed="'+LEARN.rsvp+'"')+'>'+(FREE?ic('lock')+' Unlock with Member':LEARN.rsvp?'Going ✓':'Save my seat')+'</button></div>':'<p>All 4 meetups for this year are done. New dates come with your renewal.</p>')
   +MEET.filter(m=>m.d<TODAY).map(m=>'<p class="hint">'+ic(m.went?'checkc':'minus')+' Meetup '+m.n+' · '+dateF(m.d)+' · '+m.place+(m.went?' · attended':' · missed')+'</p>').join('');
  const row=e=>{const on=going.includes(e.id),lock=FREE&&!e.open;return '<li><span class="dt"><b>'+asDate(e.d).getDate()+'</b>'+asDate(e.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>'+esc(e.t)+'</b><small>'+esc(e.place)+' · '+esc(e.who)+'</small></div><button type="button" class="btn sm'+(on||lock?'':' b')+'" '+(lock?'data-member':'data-ev="'+e.id+'" aria-pressed="'+on+'"')+'>'+(lock?ic('lock')+' Unlock':on?'Going ✓':'Save my seat')+'</button></li>'},
   list=(t,p,l)=>'<h3>'+t+'</h3>'+(p?'<p class="mute">'+p+'</p>':'')+'<ul class="list">'+(l.map(row).join('')||'<li class="empty">Nothing for your level right now. New dates come every month.</li>')+'</ul>';
  $('evs').innerHTML='<div class="sh"><h2>Upcoming seminars</h2></div>'+list('Free for everyone','',EVENTS.filter(e=>e.open))+list('For members',FREE?'Unlock these with Member.':'',EVENTS.filter(e=>!e.open))};
const seat=id=>{const ev=id==='meet'?{t:'Meetup '+next.n,d:next.d,place:next.place+' · 6 pm'}:EVENTS.find(x=>x.id===id);let on;
  if(id==='meet'){on=LEARN.rsvp=!LEARN.rsvp;saveLearn()}else{on=!going.includes(id);going=on?going.concat(id):going.filter(x=>x!==id);save(EKEY,going)}
  drawEvents();HUB.refresh();if(!on)return toast('Seat cancelled.');
  noteAdd('calendar','Seat saved: '+ev.t,dayF(ev.d)+' · '+ev.place,'onboarding.html'+QS+'#events');toast('Seat saved. It’s marked “Going” here, and we remind you a day before.')};
$('v-events').addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(b)seat(b.dataset.ev)});
drawEvents();
Object.assign(HUB,{start:isoOf(START),events:EVENTS,going:()=>going,seat,jobs:nJobs,mem:MEM,men:MEN});

const show=()=>{const old=OLD[location.hash];if(old)return location.replace(old+QS+(location.hash==='#wallet'?'#wallet':''));const ev=location.hash==='#events';$('v-home').hidden=ev;$('v-events').hidden=!ev;document.title=(ev?'Seminars':'My dashboard')+' · Top Engineers Club';if(!ev)HUB.refresh();scrollTo(0,0)};
addEventListener('hashchange',show);show();
}
