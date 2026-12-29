/* Dashboard (onboarding.html): Home (#home) and Seminars (#events). Jobs, Grow network, Earn and Courses have
   their own pages; old links to them here are sent on. Free and Member plans get their tasks and bill on Home instead of the
   cards: tasks.js, which uses HUB below. */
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
const hr=new Date().getHours(),pct=profilePct(),ini=((MY.first[0]||'E')+(MY.last[0]||'')).toUpperCase();
$('hubH').textContent=(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening')+(MY.first?', '+MY.first:'');
$('hubSub').innerHTML=rpill(r)+' '+(FREE?'Free plan':MENTOR?'Mentor plan':'Member plan')+(r?'':' · <a href="index.html#find">Find your rank</a>');
/* paid plans: a gold badge in the right corner, a star medal for Member and a crown for Mentor */
if(!FREE){const nm=MENTOR?'Mentor':'Member';$('hubMe').insertAdjacentHTML('beforebegin','<span class="hubbd'+(MENTOR?' men':'')+'" role="img" aria-label="'+nm+' badge"><img src="assets/badges/'+nm.toLowerCase()+'.svg" alt="" width="84" height="84"><b>'+nm+'</b></span>')}
$('hubMe').href='profile.html'+QS;
$('hubMe').innerHTML='<span class="ini" style="--rc:'+RANK_COL[r]+';--p:'+pct+'"><i>'+(MY.photo?'<img src="'+MY.photo+'" alt="">':esc(ini))+'</i></span><span><b>'+(pct<100?'Complete your profile':'My profile')+'</b><small>'+pct+'% complete</small></span>'+ic('arrow');
/* one card for each thing the club offers. need: '' everyone, 'member', 'mentor' or 'soon' */
const rank=r?'Rank '+r:'your rank',nJobs=SAMPLE.jobs.concat(load('tec-jobs',[])).filter(j=>!r||j.ranks.includes(r)).length;
const ALL=[['briefcase','#DCE6FF','Jobs',nJobs+' openings for '+rank+', shared by members.','','See jobs','jobs.html'+QS],
 ['mic','#FFE3DB','Seminars',EVENTS.length?'Next: '+EVENTS[0].t+' · '+d(EVENTS[0].d):'Talks and Q&As with senior engineers.','','See seminars','#events'],
 ['chat','#D2F3E5','WhatsApp channel','Jobs, tips and seminar news for every engineer.','','Open channel','wa'],
 ['cap','#EAE4FF','Courses','The 10 most rated Udemy courses for each engineering branch.','','See courses','courses.html'+QS],
 ['users','#FFE9B8','Refer friends','Your friend gets '+rupee(CLUB.REF_DISCOUNT)+' off a paid plan. You get '+rupee(CLUB.REF_REWARD)+' in your wallet.','','Get your code','earn.html'+QS+'#refer'],
 ['bot','#EAE4FF','AI career tools','Resume check, career roadmap and mock interviews.','soon']];
const MEM=[['handshake','#FFE9B8','1-to-1 meetup','An hour with someone who has done the job you want. '+rupee(CLUB.ONE)+' each, covered by your plan credit.','member','Find a mentor','meetup.html'+QS],
 ['network','#EAE4FF','Grow network','Connect with engineers above, beside and below your rank.','member','Meet members','network.html'+QS],
 ['pin','#FFE3DB','Rank meetups','4 a year with engineers at your rank.'+(next?' Next: '+d(next.d)+' · '+next.place:''),'member','See meetups','#events'],
 ['chat','#D2F3E5','Rank WhatsApp group','The private group of '+rank+' for jobs, referrals and help.','member','Open group','grp']];
const MEN=[['cap','#FFE9B8','Teach a course','Run paid classes and courses. Earnings go to your wallet.','mentor','Offer a course','earn.html'+QS+'#teach'],
 ['mic','#EAE4FF','Speaker slots','Speak at club seminars and meetups.','mentor','See seminars','#events'],
 ['star','#D2F3E5','Priority introductions','Get introduced first to companies and senior engineers.','mentor','Meet members','network.html'+QS]];
const card=([icon,bg,t,m,need,go,to])=>{const lock=need==='member'&&FREE||need==='mentor'&&!MENTOR,soon=need==='soon',act=to==='wa'||to==='grp',
  inner='<span class="oi" style="background:'+bg+'">'+ic(icon)+'</span>'+(soon?'<span class="ot">Soon</span>':lock?'<span class="ot">'+ic('lock')+(need==='mentor'?'Mentor':'Member')+'</span>':'')+'<h3>'+t+'</h3><p>'+esc(m)+'</p>'+(soon?'':'<span class="og">'+(lock?'Unlock':go)+' →</span>');
  return soon?'<div class="box oc soon">'+inner+'</div>':lock?'<button type="button" class="box oc" data-'+need+'>'+inner+'</button>':act?'<button type="button" class="box oc" data-act="'+to+'">'+inner+'</button>':'<a class="box oc" href="'+to+'">'+inner+'</a>'};
const group=(t,p,l)=>'<section><div class="sh"><h2>'+t+'</h2></div>'+(p?'<p class="mute">'+p+'</p>':'')+'<div class="hubgrid">'+l.map(card).join('')+'</div></section>';
/* paying members see what they paid for first */
const G={all:group(FREE?'Free for you':'Free for everyone','',ALL),mem:group(FREE?'With the Member plan':'Your member benefits',FREE?'A senior to guide you. Unlock all of these with Member.':'',MEM),men:group(MENTOR?'Your mentor benefits':'With the Mentor plan',MENTOR?'':'For Rank 1 to 3 who want to teach and earn.',MEN)};
if(MENTOR)$('hub').innerHTML=[G.men,G.mem,G.all].join('');
$('hub').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(b)b.dataset.act==='wa'?openSoon(SITE.WHATSAPP_CHANNEL,'The WhatsApp channel'):openSoon(SITE.WHATSAPP_GROUP[r],'Your WhatsApp group')});

/* ---------- Seminars ---------- */
const drawEvents=()=>{
  $('meet').innerHTML='<div class="sh"><h2>4 '+(r?'Rank '+r:'rank')+' meetups a year</h2></div><p class="mute">Meet engineers at your rank every three months, in person or online.'+(FREE?' Included with Member.':'')+'</p>'
   +(next?'<div class="nx"><span class="dt"><b>'+asDate(next.d).getDate()+'</b>'+asDate(next.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>Meetup '+next.n+' of 4</b><small>'+next.place+' · 6 pm</small></div><button type="button" class="btn '+(LEARN.rsvp?'':'b')+'" '+(FREE?'data-member':'data-ev="meet" aria-pressed="'+LEARN.rsvp+'"')+'>'+(FREE?ic('lock')+' Unlock with Member':LEARN.rsvp?'Going ✓':'Save my seat')+'</button></div>':'<p>All 4 meetups for this year are done. New dates come with your renewal.</p>')
   +MEET.filter(m=>m.d<TODAY).map(m=>'<p class="hint">'+ic(m.went?'checkc':'minus')+' Meetup '+m.n+' · '+dateF(m.d)+' · '+m.place+(m.went?' · attended':' · missed')+'</p>').join('');
  const row=e=>{const on=going.includes(e.id),lock=FREE&&!e.open;return '<li><span class="dt"><b>'+asDate(e.d).getDate()+'</b>'+asDate(e.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>'+esc(e.t)+'</b><small>'+esc(e.place)+' · '+esc(e.who)+'</small></div><button type="button" class="btn sm'+(on||lock?'':' b')+'" '+(lock?'data-member':'data-ev="'+e.id+'" aria-pressed="'+on+'"')+'>'+(lock?ic('lock')+' Unlock':on?'Going ✓':'Save my seat')+'</button></li>'},
   list=(t,p,l)=>'<h3>'+t+'</h3>'+(p?'<p class="mute">'+p+'</p>':'')+'<ul class="list">'+(l.map(row).join('')||'<li class="empty">Nothing for your rank right now. New dates come every month.</li>')+'</ul>';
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
