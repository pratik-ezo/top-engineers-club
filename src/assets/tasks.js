/* Home (onboarding.html, after onboarding.js and mentor.js): "use what you paid for".
   Page 1: a completion dashboard and the bill, with 9 tasks to finish. Each task ticks itself from what the member did.
   Page 2, once all 9 are done: what they got, and picks for them (jobs, a 1-to-1, seminars, their referral code).
   Free members get the same page with 7 free tasks, then what waits for them in Member and Mentor (tec-tasks-free-<acct>).
   Mentors get 9 tasks that help them earn, what they have earned so far, and their mentor tools (tec-tasks-mentor-<acct>).
   Saved per account in tec-tasks-<acct>: {start,group,seen,allOn}. */
{
/* a Member who moves to Mentor keeps the two tasks that are the same */
const was=MENTOR?load('tec-tasks-'+ACCT,{}):{};
const KEY=(FREE?'tec-tasks-free-':MENTOR?'tec-tasks-mentor-':'tec-tasks-')+ACCT,S=Object.assign({start:HUB.start,group:!!was.group,review:!!was.review,seen:null,allOn:''},load(KEY,{})),keep=()=>save(KEY,S);
/* the team can look at page 2 with a sample member: onboarding.html?rank=3&tasks=done */
const PEEK=!isMe&&PQ.get('tasks')==='done';
/* joining the rank group uses CLUB.GROUP TEC coins, once. It never touches money the member earned */
const groupFee=()=>S.group||PEEK||MENTOR?0:Math.min(CLUB.GROUP,walletCoins());
const rk=KNOWN_RANK,mine=rk?LEVEL[rk]:'level',PAID=sum(planTx(),()=>true),GOT=sum(wallet().tx,isClubCoin),own=()=>[...new Set([...LEARN.opened,...LEARN.bought,...LEARN.unlocked,...LEARN.completed])];
/* a 1-to-1 for this member: in coins while they have enough, then in rupees */
const onePrice=()=>walletBalance()>=CLUB.ONE?coinH(CLUB.ONE):rupee(CLUB.ONE);
/* people you connected with, or asked to connect: the asking is the member's part */
const reach=f=>PEOPLE.filter(p=>f(p)&&(NET.conn[p.id]||NET.sent[p.id]));
const people=(f,t,why,icon,short,go,see)=>{const need=Math.min(3,PEOPLE.filter(f).length),got=reach(f),n=got.length,all=got.filter(p=>NET.conn[p.id]).length;
  
  return{t:'Connect with '+need+' '+t,why,cost:'Included',icon,short,go,href:'network.html'+QS+'&see='+see,ok:n>=need,part:n&&n<need?n+' of '+need+' done':'',how:all>=need?all+' connected':n+' requests sent'}};
const INVITE='https://wa.me/?text='+encodeURIComponent('Join me in Top Engineers Club: engineers helping each other grow. Joining is free. Use my code '+refCode+' to get '+coins(CLUB.REF_FRIEND)+' when you join: '+new URL('index.html?ref='+refCode,location.href).href);
/* the last task on every plan. It ticks when the member opens the link: Google does not tell us who left a review */
const rateTask=()=>({t:'Rate us on Google Maps',why:'Your honest review helps other engineers find the club.',cost:'1 min',icon:'star',short:'Rate us',go:'Open Google Maps',act:'review',ok:!!S.review,how:'Link opened'});
/* free members: 7 tasks that cost nothing */
const applied=()=>load('tec-applied-'+ACCT,[]).length;
const freeTasks=()=>{const pct=profilePct(),a=applied(),g=HUB.going().length;return [
  {t:'Find your level',why:'You see the jobs and seminars meant for you.',cost:'5 sec',icon:'target',short:'Level',go:'Take the quiz',href:'index.html#find',ok:rk>0,how:mine},
  {t:'Complete your profile',why:'You can’t apply for a job until it is 100%.',cost:'3 min',icon:'user',short:'Profile',go:'Finish my profile',href:'profile.html'+QS,ok:pct>=100,part:pct&&pct<100?pct+'% done':'',how:'100% complete'},
  {t:'Join the WhatsApp channel',why:'New jobs, tips and seminar news reach you first.',cost:'Free',icon:'chat',short:'Channel',go:'Open the channel',act:'channel',ok:!!S.channel,how:'Joined'},
  {t:'Save a seat at a free seminar',why:'Ask senior engineers your questions live.',cost:'Free',icon:'mic',short:'Seminar',go:'See seminars',href:'seminars.html'+QS,ok:g>0,how:g>1?g+' seats saved':'Seat saved'},
  {t:'Apply for your first job',why:'Members share openings for your level every week.',cost:'Free',icon:'briefcase',short:'Job',go:'See jobs for me',href:'jobs.html'+QS,ok:a>0,how:a>1?a+' jobs':'1 job'},
  {t:'Invite a friend',why:'You get '+coinT(coins(CLUB.REF_REWARD))+' when they pick a paid plan. They get '+coinT(coins(CLUB.REF_FRIEND))+' for joining.',cost:'Earn '+coinH(CLUB.REF_REWARD),icon:'users',short:'Friend',go:'Share on WhatsApp',act:'invite',ok:!!S.invite,how:'Invite shared'},
  rateTask()]};
/* mentors: 9 tasks that open their mentor plan and help them earn */
const mentorTasks=()=>{const pct=profilePct(),G=DESK.give(),w=DESK.waiting().length,up=(G.up||[]).length+DESK.given(),off=DESK.offers(),c=DESK.courses(),k=DESK.talks(),n=DESK.intros(),set=G.open&&G.slots.length>0,one=rupee(CLUB.ONE);return [
  {t:'Complete your profile',why:'Members read it before they book you.',cost:'3 min',icon:'user',short:'Profile',go:'Finish my profile',href:'profile.html'+QS,ok:pct>=100,part:pct&&pct<100?pct+'% done':'',how:'100% complete'},
  {t:'Open your 1-to-1 hours',why:'Turn it on and pick when you are free. You keep the full '+one+' each time.',cost:'Earn '+one+' each',icon:'clock',short:'Hours',go:'Set my hours',href:'meetup.html'+QS+'#mentees',ok:set,part:G.open&&!set?'Pick your hours':'',how:'Open'},
  {t:'Guide your first member',why:w?w+(w>1?' members are':' member is')+' waiting for your reply.':RANK===4?'Offer to help another Fresher.':'Offer to help someone below your level.',cost:'Earn '+one,icon:'handshake',short:'Guide',go:w?'See who is waiting':'See members',href:'meetup.html'+QS+'#mentees',ok:up+off>0,how:up?up+(up>1?' members':' member'):'Offer sent'},
  {t:'Offer a course',why:'Run a live class or share a recorded one. Every student’s fee goes to your wallet.',cost:'You set the fee',icon:'cap',short:'Course',go:'Offer a course',href:'earn.html'+QS+'#teach',ok:c.length>0,how:c.length>1?c.length+' courses':'1 course'},
  {t:'Take a speaker slot',why:'Speak once, and many members get to know you.',cost:'Included',icon:'mic',short:'Speak',go:'See open slots',href:'seminars.html'+QS+'#speak',ok:k.length>0,how:k.length>1?k.length+' slots asked':'Slot asked'},
  {t:'Ask for an introduction',why:'Mentors go first when we introduce people to companies and senior engineers.',cost:'Included',icon:'star',short:'Intro',go:'Tell us who to meet',act:'intro',ok:n.length>0,how:'Asked'},
  RANK>1?people(p=>p.rank<RANK,'seniors','They can send bigger work your way. Let them know you first.','network','Seniors','Find seniors','up')
        :people(p=>p.rank===2,'Seniors','They are the ones you will guide and work with next.','network','Seniors','Find members','down'),
  {t:'Join your '+mine+' group',why:'Hear what engineers at your level are working on.',cost:'Included',icon:'chat',short:'Group',go:'Open the group',act:'group',ok:!!S.group,how:'Joined'},
  rateTask()]};
const tasks=()=>{if(FREE)return freeTasks();if(MENTOR)return mentorTasks();const pct=profilePct(),s=LEARN.sessions[0],c=own().length;return [
  {t:'Complete your profile',why:'You can’t apply for a job or ask for a referral until it is 100%.',cost:'3 min',icon:'user',short:'Profile',go:'Finish my profile',href:'profile.html'+QS,ok:pct>=100,part:pct&&pct<100?pct+'% done':'',how:'100% complete'},
  {t:'Join your '+mine+' group',why:'Hear about jobs and get answers from engineers at your level.',cost:groupFee()?coinH(groupFee()):'Included',icon:'chat',short:'Group',go:'Open the group',act:'group',ok:!!S.group,how:S.groupFee?coinH(S.groupFee)+' used':'Joined'},
  RANK>1?people(p=>p.rank<RANK,'seniors','People refer people they know. Let them know you first.','network','Seniors','Find seniors','up')
        :people(p=>p.rank===2,'Seniors','They are the ones you will hire, guide and work with next.','network','Seniors','Find members','down'),
  people(p=>p.rank===RANK,'members at your level','They face the same problems as you, and hear about the same jobs.','users','Same level','Find members','same'),
  {t:'Book a 1-to-1',why:RANK>1?'One hour with someone already doing the job you want.':'One hour with another expert who has solved what you are facing.',cost:onePrice()+' each',icon:'handshake',short:'1-to-1',go:RANK>1?'Pick a senior':'Pick an expert',href:'meetup.html'+QS+'#mentors',ok:!!s,how:s?'With '+s.who.split(' ')[0]:''},
  {t:'Pick a course to upskill',why:'Learn a skill for your branch from the basics, at your own speed.',cost:'Upskill now',icon:'cap',short:'Course',go:'See courses for me',href:'courses.html'+QS,ok:c>0,how:c>1?c+' courses':'1 course'},
  {t:'Attend upcoming seminar',why:'Ask experts your questions live, and meet other engineers.',cost:'Included',icon:'mic',short:'Seminar',go:'See seminars',href:'seminars.html'+QS,ok:HUB.going().length>0||LEARN.rsvp,how:'Seat saved'},
  {t:'Ask for a job referral',why:'Your CV reaches the team with a name they trust.',cost:'Included',icon:'briefcase',short:'Job referral',go:'See jobs with a referral',href:'jobs.html'+QS+'&refer=1',ok:LEARN.refs>0,how:'Asked'},
  rateTask()]};
/* the "Click here" hand from the home page quiz: it taps the next task's button (.tk-tap in member.css) */
const TAP='<span class="tk-tap" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="4" r="5" fill="none" stroke="#FFC233" stroke-width="1.8"/><g fill="#FFC233" stroke="#1B1140" stroke-width="1.6"><path d="M6 14V4a2 2 0 0 1 4 0v5a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82z"/><path d="M10 9v3M14 10v2M18 11v1.5"/></g></svg><b>Click here</b></span>';
const goBtn=(t,cls)=>t.act?'<button type="button" class="btn '+cls+'" data-task="'+t.act+'">'+t.go+TAP+'</button>':'<a class="btn '+cls+'" href="'+t.href+'">'+t.go+TAP+'</a>';
const monthOver=()=>(asDate(TODAY)-asDate(S.start))/864e5>=30;

/* what they ticked when they joined: the first card on Home, one row each. Change opens the same checkboxes.
   People who joined before the question existed get a link to tick theirs */
const NKEY='tec-need-'+ACCT,needCard=()=>{const l=needGet(ACCT).map(k=>NEEDS[k]);if(PEEK)return '';
  if(!l.length)return '<button type="button" class="lnk tk-nl" data-task="need">Tell us what you need</button>';
  return '<section class="box tk-need" aria-labelledby="ndT"><div class="sh"><h2 id="ndT">What you need</h2><button type="button" class="lnk" data-task="need">Change</button></div><ul>'+l.map(n=>'<li><span class="ndi">'+ic(n[0])+'</span><div><h3>'+n[1]+'</h3><p>'+n[FREE?2:3]+'</p></div><a class="btn b" href="'+n[5]+QS+n[6]+'">'+n[4]+'</a></li>').join('')+'</ul></section>'};
document.body.insertAdjacentHTML('beforeend','<dialog id="ndD" aria-labelledby="ndH"><form class="dlg" id="ndF" novalidate><button type="button" class="x" data-close aria-label="Close">×</button><h2 id="ndH">Home starts with this</h2><div id="ndB"></div><p class="err" id="ndE" role="status"></p><button class="btn b" type="submit">Save</button></form></dialog>');
$('ndF').addEventListener('submit',e=>{e.preventDefault();const l=needRead($('ndB'));if(!l.length){$('ndE').textContent='Tick at least one.';return}save(NKEY,l);$('ndD').close();draw();toast('Saved. Home now starts with this.')});

/* ---------- page 1: dashboard and bill ---------- */
const board=(T,n)=>{const all=T.length,next=T.findIndex(t=>!t.ok),C=2*Math.PI*38;
  return '<section class="tk-db" aria-label="Your tasks: '+n+' of '+all+' done"><div class="tk-top"><svg viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="38"/>'+(n?'<circle class="on" cx="46" cy="46" r="38" stroke-dasharray="'+(C*n/all).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 46 46)"/>':'')+'<text x="46" y="55" text-anchor="middle">'+n+'/'+all+'</text></svg>'
   +'<div><h2>'+(n?n+(n>1?' tasks':' task')+' done, '+(all-n)+' to go':'Let’s get started')+'</h2><p>'+(FREE?(n?'Good going! Finish the rest to get the most from your free plan.':'Finish '+all+' tasks to get the most from your free plan. They all cost ₹0.'):MENTOR?(n?'Good going! Each task helps members find you and book you.':'Finish '+all+' tasks to open your mentor plan and start earning.'):monthOver()?'Finish your remaining tasks to get the most from your year.':n?'Good going! Finish the rest in your first month.':'Finish '+all+' tasks in your first month, then enjoy the rest of your year.')+'</p></div></div>'
   +'<ul class="tk-gr'+(FREE?' free':'')+'">'+T.map((t,i)=>'<li class="'+(t.ok?'ok':i===next?'nx':'')+'"><span>'+ic(t.icon)+'</span>'+t.short+(t.ok?'<em class="sr">, done</em>':i===next?'<em class="sr">, next</em>':'')+'</li>').join('')+'</ul></section>'};
/* under TEC coins used: what it was spent on, the rank group first */
const usedFor=used=>{const g=Math.min(used,S.groupFee||0),a=Math.min(used-g,LEARN.refFee||0),c=Math.min(used-g-a,sum(wallet().tx,t=>/^Connected with /.test(t.label))),f=Math.min(used-g-a-c,sum(wallet().tx,t=>/^Job search/.test(t.label))),rest=used-g-a-c-f,other=wallet().tx.some(t=>t.dir==='out'&&!/UPI|1-to-1|WhatsApp group|Asked for a referral|^Job search|^Connected with /.test(t.label));
  const rows=[[(rk?mine:'Your level')+' WhatsApp group',g],['Job referral',a],['Connections',c],['Job searches',f],[other?'1-to-1s and other':'1-to-1s',rest]].filter(x=>x[1]>0);
  return rows.length?'<ul class="tk-use">'+rows.map(x=>'<li><span>'+x[0]+'</span><span>'+coinH(x[1])+'</span></li>').join('')+'</ul>':''};
const bill=T=>{const todo=T.filter(t=>!t.ok),ok=T.filter(t=>t.ok),left=walletCoins();
  const made=MENTOR?walletMade():0,more=Math.ceil((PAID-made)/CLUB.ONE);
  return '<section class="tk-bill" aria-label="'+(MENTOR?'What you earned':'Your bill')+'"><div class="tk-in"><div class="tk-hd">'+(MENTOR?'<span>You’ve earned</span><b>'+rupee(made)+'</b><span>'+(made>=PAID?'more than the '+rupee(PAID)+' you paid':'of the '+rupee(PAID)+' you paid')+'</span><i class="tk-pb" aria-hidden="true"><i style="width:'+Math.min(100,made/PAID*100).toFixed(1)+'%"></i></i><span class="tk-nx">'+(made>=PAID?'You have covered your plan price. Well done!':more+' more 1-to-1'+(more>1?'s':'')+' would cover your plan price.')+'</span>':'<span>'+(FREE?'Free plan, you pay':'Your TEC coins')+'</span><b>'+(FREE?rupee(0):coinH(walletBalance()))+'</b><span>'+(FREE?'for everything on this list':coinUse)+'</span>')+'<em class="tk-st">'+todo.length+(todo.length>1?' tasks':' task')+'<br>pending</em></div>'
   +'<ul>'+todo.map((t,i)=>'<li class="tk'+(i?'':' first')+'"><i aria-hidden="true"></i><h3>'+(!i?t.t:t.act?'<button type="button" data-task="'+t.act+'">'+t.t+'</button>':'<a href="'+t.href+'">'+t.t+'</a>')+'</h3><em>'+(t.part||t.cost)+(i?ic('arrow'):'')+'</em><p><strong>Why?</strong> '+t.why+'</p>'+(i?'':goBtn(t,'b'))+'</li>').join('')+'</ul>'
   +(ok.length?'<div class="tk-ok"><h3>Done</h3><ul>'+ok.map(t=>'<li>'+ic('check')+'<b>'+t.t+'</b><span>'+t.how+'</span></li>').join('')+'</ul></div>':'')
   +'<p class="tk-ft">'+(FREE?'<span>Total to pay</span><span>'+rupee(0)+'</span>':MENTOR?'<span>TEC coins left</span><span>'+coinH(walletBalance())+'</span>':'<span>TEC coins used</span><span>'+coinH(GOT-left)+' of '+coinN(GOT)+'</span>')+'</p>'+(FREE?'':MENTOR?'<p class="tk-use">'+coinUse+', to book 1-to-1s with seniors. Job searches and your group use none.</p>':usedFor(GOT-left))+'</div></section>'};

/* ---------- page 2: all done, and picks ---------- */
const words=[...((PROFILE.profile||{}).skills||[]),(PROFILE.prefs||{}).role].filter(Boolean).map(x=>String(x.name||x).trim()).filter(x=>x.length>1);
const has=(txt,w)=>(' '+txt.toLowerCase().replace(/[^a-z0-9+#]+/g,' ')+' ').includes(' '+w.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()+' ');
const jobPicks=()=>{const applied=load('tec-applied-'+ACCT,[]).concat(load('tec-refasked-'+ACCT,[])),pre=PROFILE.prefs||{},want=parseFloat(pre.expected)||0;
  return sharedJobs().concat(SAMPLE.jobs).filter(j=>j.ranks.includes(RANK)&&!applied.includes(j.id)).map(j=>{const why=words.filter(w=>has(j.title+' '+(j.desc||''),w)).slice(0,2);
    if(pre.locations&&String(pre.locations).toLowerCase().includes(j.loc.toLowerCase()))why.push(j.loc);const top=Math.max(...(String(j.sal||'').match(/[\d.]+/g)||[0]).map(Number));if(want&&!/month/i.test(j.sal||'')&&top>=want)why.push('your salary');
    return{j,why,score:why.length*2+(j.ref?1:0)}}).sort((a,b)=>b.score-a.score)};
const pay=s=>{const n=String(s||'').match(/[\d.]+/g)||[];return !n.length?'':/month/i.test(s)?rupee(n[0]*1e5)+' a month':'₹'+n.join(' to ')+' LPA'};
const TINT=['#DCE6FF','#FFE9B8'],dt=e=>'<span class="dt"><b>'+asDate(e.d).getDate()+'</b>'+asDate(e.d).toLocaleDateString('en-IN',{month:'short'})+'</span>';
const doneBill=()=>{const days=Math.max(1,Math.round((asDate(S.allOn||TODAY)-asDate(S.start))/864e5)+1),end=asDate(S.start);end.setFullYear(end.getFullYear()+1);const mon=Math.floor((end-asDate(TODAY))/(864e5*30.4)),left=walletBalance();
  const n=PEEK?[6,1,1,1]:MENTOR?[rupee(walletMade()),DESK.given()+(DESK.give().up||[]).length,DESK.courses().length,DESK.talks().length]:FREE?[profilePct()+'%',applied(),HUB.going().length,rupee(0)]:[reach(()=>true).length,LEARN.sessions.length,own().length,LEARN.refs||1],lab=MENTOR?['earned','member'+(n[1]===1?'':'s')+' guided','course'+(n[2]===1?'':'s')+' offered','talk'+(n[3]===1?'':'s')+' asked']:FREE?['profile complete','job'+(n[1]===1?'':'s')+' applied for','seat'+(n[2]===1?'':'s')+' saved','spent']:['people reached','1-to-1'+(n[1]>1?'s':'')+' booked','course'+(n[2]>1?'s':'')+' picked','referral'+(n[3]>1?'s':'')+' asked'];
  return '<section class="tk-bill" aria-label="All tasks done"><div class="tk-in tk-dn"><h2>All '+tasks().length+' tasks done!</h2><p class="mute">'+(PEEK?'It took you 29 days. You have 11 more months to enjoy.':'It took you '+days+(days>1?' days':' day')+'. '+(FREE?'Your Free plan has no end date.':mon>0?'You have '+mon+' more month'+(mon>1?'s':'')+' to enjoy.':'Your plan runs until '+dateF(end)+'.'))+'</p>'
   +'<svg class="tk-seal" viewBox="0 0 104 104" aria-hidden="true"><g><circle cx="52" cy="52" r="48" stroke-width="4"/><circle cx="52" cy="52" r="40" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M36 41l11 11 21-22" stroke-width="7"/></g><text x="52" y="76" text-anchor="middle">All done</text></svg>'
   +'<div class="tk-got">'+n.map((v,i)=>'<div><b>'+v+'</b><span>'+lab[i]+'</span></div>').join('')+'</div>'
   +'<div class="tk-cl"><div><small>'+(FREE?'Next step: Member plan':'TEC coins left')+'</small><b>'+(FREE?rupee(CLUB.FEE)+' a year':coinH(left))+'</b></div><a class="btn sm y" href="'+(FREE?'plans.html">See the plan':walletBalance()>=CLUB.ONE?'meetup.html'+QS+'#mentors">Book a 1-to-1':'earn.html'+QS+'">Earn more')+'</a></div></div></section>'};
const picks=()=>{const jobs=jobPicks(),booked=LEARN.sessions.filter(x=>!x.done).map(x=>x.pid),up=RANK>1?RANK-1:1;
  const sen=PEOPLE.filter(p=>p.rank<=up&&slots(p).length&&!booked.includes(p.id)).map(p=>({p,s:p.skills.filter(k=>words.some(w=>w.toLowerCase()===k.toLowerCase())).length*2+(p.rank===up?1:0)})).sort((a,b)=>b.s-a.s)[0];
  const ev=HUB.events.filter(e=>!FREE||e.open).slice(0,2);
  const help=MENTOR?DESK.mentees().slice(0,2):[];
  return '<h2 class="tk-pk">Picked for you</h2><div class="tk-cards">'
   +(help.length?'<section class="box tk-c"><div class="sh"><h3>Members you can guide</h3><a href="meetup.html'+QS+'#mentees">See all '+DESK.mentees().length+'</a></div>'+waitRows(help,'Help')+'</section>':'')
   +(jobs.length?'<section class="box tk-c"><div class="sh"><h3>Jobs that match you</h3><a href="jobs.html'+QS+'">See all '+jobs.length+'</a></div><ul class="list">'+jobs.slice(0,2).map(({j,why},i)=>'<li><span class="ic" style="--c:'+TINT[i]+'">'+esc(j.title.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())+'</span><div class="tx"><b>'+esc(j.title)+'</b><small>'+esc([j.no,j.loc,pay(j.sal)].filter(Boolean).join(' · '))+'</small><small>Match: '+esc(why.join(', ')||LEVEL[RANK])+'</small></div>'+(j.ref?'<span class="tk-rf">Referral</span>':'')+'</li>').join('')+'</ul><a class="btn b" href="jobs.html'+QS+'">See my matches</a></section>':'')
   +(sen?'<section class="box tk-c"><h3>Book your next 1-to-1</h3><div class="who">'+photo(sen.p,62)+'<div><b>'+esc(sen.p.name)+'</b> '+rpill(sen.p.rank)+'<span>'+esc(sen.p.role)+', '+sen.p.yrs+' years</span><small>'+esc(sen.p.why)+'</small></div></div>'+(FREE?btn('','','Unlock with Member','lock'):'<button type="button" class="btn" data-book="'+sen.p.id+'">Book '+esc(sen.p.first)+' · '+onePrice()+'</button>')+'</section>':'')
   +(ev.length?'<section class="box tk-c"><div class="sh"><h3>Upcoming seminars</h3><a href="seminars.html'+QS+'">See all</a></div><ul class="list">'+ev.map(e=>{const on=HUB.going().includes(e.id);return '<li>'+dt(e)+'<div class="tx"><b>'+esc(e.t)+'</b><small>'+esc(e.place)+'</small></div><button type="button" class="btn sm" data-seat="'+e.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Going to ':'Save a seat at ')+esc(e.t)+'">'+(on?'Going ✓':'Save seat')+'</button></li>'}).join('')+'</ul></section>':'')
   +'<section class="tk-ref"><div><h3>Bring a friend, get '+coinT(coins(CLUB.REF_REWARD))+'</h3><p>They go to your wallet when they pick a paid plan. Your friend gets '+coinT(coins(CLUB.REF_FRIEND))+' for joining.</p></div><div class="tk-code"><b>'+refCode+'</b><button type="button" class="lnk" data-task="copy">Copy</button></div>'
   +'<a class="btn y" target="_blank" rel="noopener" href="'+INVITE+'">Share on WhatsApp</a></section></div>'};

/* mentors: members who want help, then the tools of the Mentor plan and what comes along from Member */
const waitRows=(l,go)=>'<ul class="list">'+l.map(p=>'<li>'+photo(p,44)+'<div class="tx"><b>'+esc(p.name)+'</b><small>'+LEVEL[p.rank]+(sameBranch(p)?' · your branch':'')+'</small><small>'+esc(p.ask)+'</small></div><a class="btn sm" href="meetup.html'+QS+'#mentees" aria-label="'+go+' '+esc(p.name)+'">'+go+'</a></li>').join('')+'</ul>';
const desk=()=>{const G=DESK.give(),w=DESK.waiting(),c=DESK.courses(),k=DESK.talks().length,i=DESK.intros().length,up=(G.up||[]).length,rev=c.filter(x=>x.status==='review').length;
  const q=(icon,t,m,href,act)=>'<li>'+(act?'<button type="button" data-task="'+act+'"':'<a href="'+href+'"')+' class="tk-q">'+ic(icon)+'<span>'+t+'</span><small>'+m+'</small>'+ic('arrow')+(act?'</button>':'</a>')+'</li>';
  return (w.length&&!(S.allOn&&S.review)?'<section class="box tk-c"><div class="sh"><h2>Waiting for your reply</h2><span>'+w.length+' new</span></div>'+waitRows(w,'Reply to').replace(/>Reply to</g,'>Reply<')+'</section>':'')
   +'<section class="box tk-ql" aria-labelledby="mdT"><h2 id="mdT">Your mentor tools</h2><ul>'
   +q('clock','1-to-1 hours',G.open?(G.slots.length?'Open':'Pick your hours'):'Off','meetup.html'+QS+'#mentees')
   +q('handshake','1-to-1s you give',up?up+' coming up':DESK.given()?DESK.given()+' done':'None yet','meetup.html'+QS+'#mentees')
   +q('cap','Your courses',rev?rev+' in review':c.length||'None yet','earn.html'+QS+'#teach')
   +q('mic','Speaker slots',k?k+' asked':DESK.openSlots()+' open','seminars.html'+QS+'#speak')
   +q('star','Priority introductions',i?i+' asked':'Ask us','','intro')
   +q('coin','My wallet',coinH(walletBalance()),'earn.html'+QS+'#wallet')+'</ul></section>'
   +'<section class="box tk-ql" aria-labelledby="mmT"><h2 id="mmT">Also in your plan</h2><ul>'
   +q('calendar','Book a 1-to-1 for yourself',onePrice(),'meetup.html'+QS+'#mentors')
   +q('network','Grow network','No coins used','network.html'+QS)
   +q('briefcase','Jobs and referrals','No coins used','jobs.html'+QS)
   +q('chat',mine[0].toUpperCase()+mine.slice(1)+' WhatsApp group',S.group?'Joined':'','','group')
   +q('pin','Level meetups','4 a year','seminars.html'+QS+'#meet')
   +q('user','My profile',profilePct()+'%','profile.html'+QS)+'</ul></section>'};
/* links that are not in the menu */
const quick=()=>{const p=profilePct(),q=(i,t,m,tag)=>'<li>'+tag[0]+' class="tk-q">'+ic(i)+'<span>'+t+'</span><small>'+m+'</small>'+ic('arrow')+tag[1]+'</li>',a=h=>['<a href="'+h+'"','</a>'],b=k=>['<button type="button" data-task="'+k+'"','</button>'];
  return '<section class="box tk-ql" aria-label="Quick links"><ul>'+q('user','My profile',p+'%',a('profile.html'+QS))+(FREE?q('briefcase','Jobs for '+(rk?mine:'you'),HUB.jobs+' openings',a('jobs.html'+QS))+q('chat','Club WhatsApp channel','',b('channel'))+q('users','My referral code',refCode,a('earn.html'+QS+'#refer'))+'<li><div class="tk-q">'+ic('bot')+'<span>AI career tools</span><small>Soon</small></div></li>'
    :q('chat','My '+mine+' WhatsApp group',groupFee()?coinH(groupFee()):'',b('group'))+q('mic','Club WhatsApp channel','',b('channel'))+q('pin','Level meetups','4 a year',a('seminars.html'+QS+'#meet')))+'</ul></section>'};
/* free members: the Member plan coupon, with the time left. It goes away when the time is up */
if(FREE&&!S.offer){S.offer=Date.now();keep()}
const timeLeft=()=>{const s=Math.max(0,Math.floor((couponEnds()-Date.now())/1000)),p=n=>String(n).padStart(2,'0');return [[p(Math.floor(s/86400)),'days'],[p(Math.floor(s/3600)%24),'hours'],[p(Math.floor(s/60)%60),'min'],[p(s%60),'sec']]};
const coupon=()=>{if(!couponOn())return '';const now=rupee(CLUB.FEE-COUPON.OFF),end=dayF(new Date(couponEnds()));
  return '<section class="tk-ref tk-cp" aria-labelledby="cpT"><div class="tk-cph"><div><h2 id="cpT">'+rupee(COUPON.OFF)+' off the Member plan</h2><p>Pay '+now+' for the year instead of '+rupee(CLUB.FEE)+'. Your code ends on '+end+'.</p></div>'
   +'<div class="tk-cd" id="cpCd" role="timer" aria-label="Time left to use your code">'+timeLeft().map(x=>'<div><b>'+x[0]+'</b><small>'+x[1]+'</small></div>').join('')+'</div></div>'
   +'<div class="tk-cpa"><div class="tk-code"><b>'+COUPON.CODE+'</b><button type="button" class="lnk" data-task="coupon" aria-label="Copy the coupon code">Copy</button></div><a class="btn y" target="_blank" rel="noopener" href="'+couponLink()+'">Buy now for '+now+'</a></div></section>'};
if(FREE)setInterval(()=>{const el=$('cpCd');if(!el)return;if(!couponOn())return draw();const t=timeLeft();el.querySelectorAll('b').forEach((b,i)=>{if(b.textContent!==t[i][0])b.textContent=t[i][0]})},1000);
/* free members: what the paid plans add. Each row opens the upgrade popup (member.js) */
const unlock=()=>{const rows=(l,need)=>'<ul>'+l.map(([icon,bg,t,m])=>'<li><button type="button" class="tk-q" data-'+need+'><i class="ic" style="--c:'+bg+'">'+ic(icon)+'</i><span>'+t+'<small>'+coinT(esc(m))+'</small></span>'+ic('lock')+'</button></li>').join('')+'</ul>';
  return '<section class="box tk-up"><div><h2>Waiting for you in Member</h2><p class="mute">A senior to guide you. You also get '+coinT(coins(memberCoins()))+' to use inside the club.</p></div>'+rows(HUB.mem,'member')+'<a class="btn y" href="plans.html">See the Member plan</a></section>'
   +'<section class="box tk-up"><div><h2>Teach and earn with Mentor</h2><p class="mute">For members who want to teach.</p></div>'+rows(HUB.men,'mentor')+'</section>'};

/* the progress ring fills and its number counts up: from 0 when the page opens, from the last count when a task is done */
let shown=0,ringId=0;
const ringIn=(from,to,all)=>{cancelAnimationFrame(ringId);const c=document.querySelector('.tk-top .on');if(!c||from===to||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const t=c.parentNode.querySelector('text'),C=2*Math.PI*38,t0=performance.now()+250;
  const step=()=>{const k=Math.min(1,Math.max(0,(performance.now()-t0)/1300)),v=from+(to-from)*(1-Math.pow(1-k,3));
    c.setAttribute('stroke-dasharray',(C*v/all).toFixed(1)+' '+C.toFixed(1));c.style.opacity=v?1:0;t.textContent=Math.round(v)+'/'+all;if(k<1)ringId=requestAnimationFrame(step)};
  step()};
const draw=()=>{const T=tasks(),n=T.filter(t=>t.ok).length;
  if(n===T.length&&!S.allOn&&!PEEK){S.allOn=TODAY;keep();noteAdd('checkc','All '+T.length+' tasks done!','See the jobs, seminars and seniors picked for you.','onboarding.html'+QS+'#home')}
  /* members who finished before the rating task was added see it once, then page 2 again */
  const fin=PEEK||!!(S.allOn&&S.review);
  $('hub').className='tk-pg'+(fin?' fin':'');$('hub').innerHTML=needCard()+(fin?doneBill()+picks():board(T,n)+bill(T))+(FREE?coupon()+unlock():'')+(MENTOR?desk():quick());
  ringIn(shown,n,T.length);shown=n;
  /* say well done when a task was finished since the last visit */
  const ids=T.map((t,i)=>t.ok?i:-1).filter(i=>i>=0),fresh=S.seen?ids.filter(i=>!S.seen.includes(i)):[];
  if(!S.seen||fresh.length||S.seen.length!==ids.length){S.seen=ids;keep()}
  if(fresh.length&&!$('v-home').hidden)setTimeout(()=>toast(fin?'All '+T.length+' tasks done. Well done!':'Task done: '+T[fresh[fresh.length-1]].t+'. '+(T.length-n)+' to go.'),400)};
HUB.refresh=draw;afterBook=draw;afterConn=draw;
$('hub').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.book)return openBooking(d.book);
  if(d.task==='need'){$('ndB').innerHTML=needBoxes(needGet(ACCT));$('ndE').textContent='';return openD($('ndD'))}
  if(d.seat)return HUB.seat(d.seat);
  if(d.task==='intro')return DESK.askIntro();
  if(d.task==='invite'){window.open(INVITE,'_blank','noopener');S.invite=true;S.seen=null;keep();draw();return toast('Task done: Invite a friend.')}
  if(d.task==='review'){window.open(SITE.GOOGLE_REVIEW,'_blank','noopener');S.review=true;S.seen=null;keep();draw();return toast('Task done: Rate us on Google Maps. Thank you!')}
  if(d.task==='channel'&&FREE&&!S.channel){const url=SITE.WHATSAPP_CHANNEL;if(url)window.open(url,'_blank','noopener');S.channel=true;S.seen=null;keep();draw();
    return toast(url?'Task done: Join the WhatsApp channel.':'Task ticked for this demo. The real channel opens when the club launches.')}
  if(d.task==='channel')return openSoon(SITE.WHATSAPP_CHANNEL,'The WhatsApp channel');
  if(d.task==='copy'){try{await navigator.clipboard.writeText(refCode);toast('Code '+refCode+' copied.')}catch(x){toast('Your code is '+refCode)}return}
  if(d.task==='coupon'){try{await navigator.clipboard.writeText(COUPON.CODE);toast('Code '+COUPON.CODE+' copied.')}catch(x){toast('Your code is '+COUPON.CODE)}return}
  if(d.task==='group'){const url=SITE.WHATSAPP_GROUP[rk],first=!S.group,fee=groupFee(),used=fee?coins(fee)+' used. ':'',see=fee?{href:'earn.html'+QS+'#wallet',label:'See wallet'}:null;if(url)window.open(url,'_blank','noopener');
    /* until the real group link is in config.js, the demo ticks the task and says so */
    if(first){S.group=true;S.groupFee=fee;S.seen=null;keep();if(fee)walletAdd('out',fee,'Joined your '+mine+' WhatsApp group');draw()}
    if(!url)toast(first?used+'Task ticked for this demo. The real group opens when the club launches.':'Your WhatsApp group opens when the club launches.',see);else if(first)toast(used+'Task done: Join your '+mine+' group.',see)}});
/* back on Home from Seminars: the ring fills again */
addEventListener('hashchange',()=>{if(!$('v-home').hidden)ringIn(0,shown,tasks().length)});
/* coming back with the phone's Back button shows the new state */
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
draw();
}
