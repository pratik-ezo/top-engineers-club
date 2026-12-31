/* Seminars (seminars.html): the year's 4 level meetups, upcoming seminars, and saving a seat.
   Also loaded on Home, before onboarding.js: tasks.js reads the dates and saved seats from HUB. Nothing is drawn there.
   Speaker slots for mentors are in mentor.js. Links can open one part: #meet, #speak or #evs.
   Saved per account in tec-events-<acct>; the meetup seat is LEARN.rsvp. */
const HUB={refresh(){}};
{
const r=KNOWN_RANK,HERE=!!$('v-events');

/* ---------- 4 rank meetups a year: third Saturday of the 1st, 4th, 7th and 10th month after joining ---------- */
const START=isMe?asDate((planOf('me').paidOn||TODAY).slice(0,10)):new Date(2026,2,10);
const MEET=[1,4,7,10].map((k,i)=>{const f=new Date(START.getFullYear(),START.getMonth()+k,1);return{d:isoOf(new Date(f.getFullYear(),f.getMonth(),15+(6-f.getDay()+7)%7)),place:['Mulund West','Online','Thane West','Mulund West'][i],n:i+1,went:!isMe&&i<2}});
const next=MEET.find(m=>m.d>=TODAY);
const EVENTS=SAMPLE.events.filter(e=>(!r||e.ranks.includes(r))&&e.d>=TODAY).sort((a,b)=>a.d<b.d?-1:1);
const EKEY='tec-events-'+ACCT;let going=load(EKEY,[]);

const drawEvents=()=>{
  $('meet').innerHTML='<div class="sh"><h2>4 '+(r?LEVEL[r]:'level')+' meetups a year</h2></div><p class="mute">Meet engineers at your level every three months, in person or online.'+(FREE?' Included with Member.':'')+'</p>'
   +(next?'<div class="nx"><span class="dt"><b>'+asDate(next.d).getDate()+'</b>'+asDate(next.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>Meetup '+next.n+' of 4</b><small>'+next.place+' · 6 pm</small></div><button type="button" class="btn '+(LEARN.rsvp?'':'b')+'" '+(FREE?'data-member':'data-ev="meet" aria-pressed="'+LEARN.rsvp+'"')+'>'+(FREE?ic('lock')+' Unlock with Member':LEARN.rsvp?'Going ✓':'Save my seat')+'</button></div>':'<p>All 4 meetups for this year are done. New dates come with your renewal.</p>')
   +MEET.filter(m=>m.d<TODAY).map(m=>'<p class="hint">'+ic(m.went?'checkc':'minus')+' Meetup '+m.n+' · '+dateF(m.d)+' · '+m.place+(m.went?' · attended':' · missed')+'</p>').join('');
  const row=e=>{const on=going.includes(e.id),lock=FREE&&!e.open;return '<li><span class="dt"><b>'+asDate(e.d).getDate()+'</b>'+asDate(e.d).toLocaleDateString('en-IN',{month:'short'})+'</span><div class="tx"><b>'+esc(e.t)+'</b><small>'+esc(e.place)+' · '+esc(e.who)+'</small></div><button type="button" class="btn sm'+(on||lock?'':' b')+'" '+(lock?'data-member':'data-ev="'+e.id+'" aria-pressed="'+on+'"')+'>'+(lock?ic('lock')+' Unlock':on?'Going ✓':'Save my seat')+'</button></li>'},
   list=(t,p,l)=>'<h3>'+t+'</h3>'+(p?'<p class="mute">'+p+'</p>':'')+'<ul class="list">'+(l.map(row).join('')||'<li class="empty">Nothing for your level right now. New dates come every month.</li>')+'</ul>';
  $('evs').innerHTML='<div class="sh"><h2>Upcoming seminars</h2></div>'+list('Free for everyone','',EVENTS.filter(e=>e.open))+list('For members',FREE?'Unlock these with Member.':'',EVENTS.filter(e=>!e.open))};
const seat=id=>{const ev=id==='meet'?{t:'Meetup '+next.n,d:next.d,place:next.place+' · 6 pm'}:EVENTS.find(x=>x.id===id);let on;
  if(id==='meet'){on=LEARN.rsvp=!LEARN.rsvp;saveLearn()}else{on=!going.includes(id);going=on?going.concat(id):going.filter(x=>x!==id);save(EKEY,going)}
  if(HERE)drawEvents();HUB.refresh();if(!on)return toast('Seat cancelled.');
  noteAdd('calendar','Seat saved: '+ev.t,dayF(ev.d)+' · '+ev.place,'seminars.html'+QS);toast('Seat saved. It’s marked “Going” here, and we remind you a day before.')};
if(HERE)$('v-events').addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(b)seat(b.dataset.ev)});
Object.assign(HUB,{start:isoOf(START),next,events:EVENTS,going:()=>going,seat});
if(HERE){drawEvents();
  addEventListener('DOMContentLoaded',()=>{const el=/^#(meet|speak|evs)$/.test(location.hash)&&$(location.hash.slice(1));if(el&&!el.hidden)el.scrollIntoView()})}
}
