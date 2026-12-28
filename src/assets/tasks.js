/* Home for Member plans (onboarding.html, after onboarding.js): "use what you paid for".
   Page 1: a completion dashboard and the bill, with 8 tasks to finish. Each task ticks itself from what the member did.
   Page 2, once all 8 are done: what they got, and picks for them (jobs, a 1-to-1, seminars, their referral code).
   Free and Mentor plans keep the cards in onboarding.js. Saved per account in tec-tasks-<acct>: {start,group,seen,allOn}. */
if(!FREE&&!MENTOR){
const KEY='tec-tasks-'+ACCT,S=Object.assign({start:HUB.start,group:false,seen:null,allOn:''},load(KEY,{})),keep=()=>save(KEY,S);
/* the team can look at page 2 with a sample member: onboarding.html?rank=3&tasks=done */
const PEEK=!isMe&&PQ.get('tasks')==='done';
const rk=KNOWN_RANK,mine=rk?'Rank '+rk:'rank',PAID=sum(wallet().tx,t=>t.kind==='plan'),own=()=>[...new Set([...LEARN.bought,...LEARN.unlocked,...LEARN.completed])];
/* people you connected with, or asked to connect: the asking is the member's part */
const reach=f=>PEOPLE.filter(p=>f(p)&&(NET.conn[p.id]||NET.sent[p.id]));
const people=(f,t,why,icon,short,go,see)=>{const need=Math.min(3,PEOPLE.filter(f).length),got=reach(f),n=got.length,all=got.filter(p=>NET.conn[p.id]).length;
  return{t:'Connect with '+need+' '+t,why,cost:'Included',icon,short,go,href:'network.html'+QS+'&see='+see,ok:n>=need,part:n&&n<need?n+' of '+need+' done':'',how:all>=need?all+' connected':n+' requests sent'}};
const minFee=Math.min(...SAMPLE.courses.map(c=>c[4]));
const tasks=()=>{const pct=profilePct(),s=LEARN.sessions[0],c=own().length;return [
  {t:'Complete your profile',why:'You can’t apply for a job or ask for a referral until it is 100%.',cost:'3 min',icon:'user',short:'Profile',go:'Finish my profile',href:'profile.html'+QS,ok:pct>=100,part:pct&&pct<100?pct+'% done':'',how:'100% complete'},
  {t:'Join your '+mine+' group',why:'Hear about jobs and get answers from engineers at your level.',cost:'Included',icon:'chat',short:'Group',go:'Open the group',act:'group',ok:!!S.group,how:'Joined'},
  RANK>1?people(p=>p.rank<RANK,'seniors','People refer people they know. Let them know you first.','network','Seniors','Find seniors','up')
        :people(p=>p.rank===2,'Rank 2 members','They are the ones you will hire, guide and work with next.','network','Rank 2','Find members','down'),
  people(p=>p.rank===RANK,'co-rank members','They face the same problems as you, and hear about the same jobs.','users','Co-rank','Find members','same'),
  {t:'Book a 1-to-1',why:RANK>1?'One hour with someone already doing the job you want.':'One hour with another expert who has solved what you are facing.',cost:rupee(CLUB.ONE),icon:'handshake',short:'1-to-1',go:RANK>1?'Pick a senior':'Pick an expert',href:'meetup.html'+QS+'#mentors',ok:!!s,how:s?'With '+s.who.split(' ')[0]:''},
  {t:'Pick a course to upskill',why:'You finish with a certificate you can show employers.',cost:'From '+rupee(minFee),icon:'cap',short:'Course',go:'See all courses',href:'courses.html'+QS,ok:c>0,how:c>1?c+' courses':'1 course'},
  {t:'Attend upcoming seminar',why:'Ask experts your questions live, and meet other engineers.',cost:'Included',icon:'mic',short:'Seminar',go:'See seminars',href:'#events',ok:HUB.going().length>0||LEARN.rsvp,how:'Seat saved'},
  {t:'Ask for a referral',why:'Your CV reaches the team with a name they trust.',cost:'Included',icon:'briefcase',short:'Referral',go:'See jobs with a referral',href:'jobs.html'+QS+'&refer=1',ok:LEARN.refs>0,how:'Asked'}]};
const goBtn=(t,cls)=>t.act?'<button type="button" class="btn '+cls+'" data-task="'+t.act+'">'+t.go+'</button>':'<a class="btn '+cls+'" href="'+t.href+'">'+t.go+'</a>';
const monthOver=()=>(asDate(TODAY)-asDate(S.start))/864e5>=30;

/* ---------- page 1: dashboard and bill ---------- */
const board=(T,n)=>{const all=T.length,next=T.findIndex(t=>!t.ok),C=2*Math.PI*38;
  return '<section class="tk-db" aria-label="Your tasks: '+n+' of '+all+' done"><div class="tk-top"><svg viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="38"/>'+(n?'<circle class="on" cx="46" cy="46" r="38" stroke-dasharray="'+(C*n/all).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 46 46)"/>':'')+'<text x="46" y="55" text-anchor="middle">'+n+'/'+all+'</text></svg>'
   +'<div><h2>'+(n?n+(n>1?' tasks':' task')+' done, '+(all-n)+' to go':'Let’s get started')+'</h2><p>'+(monthOver()?'Finish your remaining tasks to get the most from your year.':n?'Good going! Finish the rest in your first month.':'Finish '+all+' tasks in your first month, then enjoy the rest of your year.')+'</p></div></div>'
   +'<ul class="tk-gr">'+T.map((t,i)=>'<li class="'+(t.ok?'ok':i===next?'nx':'')+'"><span>'+ic(t.icon)+'</span>'+t.short+(t.ok?'<em class="sr">, done</em>':i===next?'<em class="sr">, next</em>':'')+'</li>').join('')+'</ul></section>'};
const bill=T=>{const todo=T.filter(t=>!t.ok),ok=T.filter(t=>t.ok),left=walletCredit();
  return '<section class="tk-bill" aria-label="Your bill"><div class="tk-in"><div class="tk-hd"><span>Unused credit</span><b>'+rupee(left)+'</b><span>of the '+rupee(PAID)+' you paid</span><em class="tk-st">'+todo.length+(todo.length>1?' tasks':' task')+'<br>pending</em></div>'
   +'<ul>'+todo.map((t,i)=>'<li class="tk'+(i?'':' first')+'"><i aria-hidden="true"></i><h3>'+(t.act||!i?t.t:'<a href="'+t.href+'">'+t.t+'</a>')+'</h3><em>'+(t.part||t.cost)+'</em><p><strong>Why?</strong> '+t.why+'</p>'+(i?t.act?'<button type="button" class="lnk" data-task="'+t.act+'">'+t.go+'</button>':'':goBtn(t,'b'))+'</li>').join('')+'</ul>'
   +(ok.length?'<div class="tk-ok"><h3>Done</h3><ul>'+ok.map(t=>'<li>'+ic('check')+'<b>'+t.t+'</b><span>'+t.how+'</span></li>').join('')+'</ul></div>':'')
   +'<p class="tk-ft"><span>Credit used</span><span>'+rupee(PAID-left)+' of '+rupee(PAID)+'</span></p></div></section>'};

/* ---------- page 2: all done, and picks ---------- */
const words=[...((PROFILE.profile||{}).skills||[]),(PROFILE.prefs||{}).role].filter(Boolean).map(x=>String(x.name||x).trim()).filter(x=>x.length>1);
const has=(txt,w)=>(' '+txt.toLowerCase().replace(/[^a-z0-9+#]+/g,' ')+' ').includes(' '+w.toLowerCase().replace(/[^a-z0-9+#]+/g,' ').trim()+' ');
const jobPicks=()=>{const applied=load('tec-applied-'+ACCT,[]),pre=PROFILE.prefs||{},want=parseFloat(pre.expected)||0;
  return load('tec-jobs',[]).concat(SAMPLE.jobs).filter(j=>j.ranks.includes(RANK)&&!applied.includes(j.id)).map(j=>{const why=words.filter(w=>has(j.title+' '+(j.desc||''),w)).slice(0,2);
    if(pre.locations&&String(pre.locations).toLowerCase().includes(j.loc.toLowerCase()))why.push(j.loc);const top=Math.max(...(String(j.sal||'').match(/[\d.]+/g)||[0]).map(Number));if(want&&!/month/i.test(j.sal||'')&&top>=want)why.push('your salary');
    return{j,why,score:why.length*2+(j.ref?1:0)}}).sort((a,b)=>b.score-a.score)};
const pay=s=>{const n=String(s||'').match(/[\d.]+/g)||[];return !n.length?'':/month/i.test(s)?rupee(n[0]*1e5)+' a month':'₹'+n.join(' to ')+' LPA'};
const TINT=['#DCE6FF','#FFE9B8'],dt=e=>'<span class="dt"><b>'+asDate(e.d).getDate()+'</b>'+asDate(e.d).toLocaleDateString('en-IN',{month:'short'})+'</span>';
const doneBill=()=>{const days=Math.max(1,Math.round((asDate(S.allOn||TODAY)-asDate(S.start))/864e5)+1),end=asDate(S.start);end.setFullYear(end.getFullYear()+1);const mon=Math.floor((end-asDate(TODAY))/(864e5*30.4)),left=walletCredit();
  const n=PEEK?[6,1,1,1]:[reach(()=>true).length,LEARN.sessions.length,own().length,LEARN.refs||1],lab=['people reached','1-to-1'+(n[1]>1?'s':'')+' booked',LEARN.claimed.length?'course certificate':'course'+(n[2]>1?'s':'')+' picked','referral'+(n[3]>1?'s':'')+' asked'];
  return '<section class="tk-bill" aria-label="All tasks done"><div class="tk-in tk-dn"><h2>All 8 tasks done!</h2><p class="mute">'+(PEEK?'It took you 29 days. You have 11 more months to enjoy.':'It took you '+days+(days>1?' days':' day')+'. '+(mon>0?'You have '+mon+' more month'+(mon>1?'s':'')+' to enjoy.':'Your plan runs until '+dateF(end)+'.'))+'</p>'
   +'<svg class="tk-seal" viewBox="0 0 104 104" aria-hidden="true"><g><circle cx="52" cy="52" r="48" stroke-width="4"/><circle cx="52" cy="52" r="40" stroke-width="1.5" stroke-dasharray="3 4"/><path d="M36 41l11 11 21-22" stroke-width="7"/></g><text x="52" y="76" text-anchor="middle">All done</text></svg>'
   +'<div class="tk-got">'+n.map((v,i)=>'<div><b>'+v+'</b><span>'+lab[i]+'</span></div>').join('')+'</div>'
   +'<div class="tk-cl"><div><small>'+(left?'Credit still left':'Credit all used. Wallet balance')+'</small><b>'+rupee(left||walletBalance())+'</b></div><a class="btn sm y" href="'+(walletBalance()>=minFee?'courses.html'+QS+'">Pick a course':'earn.html'+QS+'">Earn more')+'</a></div></div></section>'};
const picks=()=>{const jobs=jobPicks(),booked=LEARN.sessions.filter(x=>!x.done).map(x=>x.pid),up=RANK>1?RANK-1:1;
  const sen=PEOPLE.filter(p=>p.rank<=up&&slots(p).length&&!booked.includes(p.id)).map(p=>({p,s:p.skills.filter(k=>words.some(w=>w.toLowerCase()===k.toLowerCase())).length*2+(p.rank===up?1:0)})).sort((a,b)=>b.s-a.s)[0];
  const ev=HUB.events.slice(0,2),link=new URL('index.html?ref='+refCode,location.href).href;
  return '<h2 class="tk-pk">Picked for you</h2><div class="tk-cards">'
   +(jobs.length?'<section class="box tk-c"><div class="sh"><h3>Jobs that match you</h3><a href="jobs.html'+QS+'">See all '+jobs.length+'</a></div><ul class="list">'+jobs.slice(0,2).map(({j,why},i)=>'<li><span class="ic" style="--c:'+TINT[i]+'">'+esc(j.title.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase())+'</span><div class="tx"><b>'+esc(j.title)+'</b><small>'+esc([j.loc,pay(j.sal)].filter(Boolean).join(' · '))+'</small><small>Match: '+esc(why.join(', ')||'Rank '+RANK)+'</small></div>'+(j.ref?'<span class="tk-rf">Referral</span>':'')+'</li>').join('')+'</ul><a class="btn b" href="jobs.html'+QS+'">See my matches</a></section>':'')
   +(sen?'<section class="box tk-c"><h3>Book your next 1-to-1</h3><div class="who">'+photo(sen.p,62)+'<div><b>'+esc(sen.p.name)+'</b> '+rpill(sen.p.rank)+'<span>'+esc(sen.p.role)+', '+sen.p.yrs+' years</span><small>'+esc(sen.p.why)+'</small></div></div><button type="button" class="btn" data-book="'+sen.p.id+'">Book '+esc(sen.p.first)+', '+rupee(CLUB.ONE)+'</button></section>':'')
   +(ev.length?'<section class="box tk-c"><div class="sh"><h3>Upcoming seminars</h3><a href="#events">See all</a></div><ul class="list">'+ev.map(e=>{const on=HUB.going().includes(e.id);return '<li>'+dt(e)+'<div class="tx"><b>'+esc(e.t)+'</b><small>'+esc(e.place)+'</small></div><button type="button" class="btn sm" data-seat="'+e.id+'" aria-pressed="'+on+'" aria-label="'+(on?'Going to ':'Save a seat at ')+esc(e.t)+'">'+(on?'Going ✓':'Save seat')+'</button></li>'}).join('')+'</ul></section>':'')
   +'<section class="tk-ref"><div><h3>Bring a friend, get '+rupee(CLUB.REF_REWARD)+'</h3><p>It goes to your wallet when they join a paid plan. They get '+rupee(CLUB.REF_DISCOUNT)+' off.</p></div><div class="tk-code"><b>'+refCode+'</b><button type="button" class="lnk" data-task="copy">Copy</button></div>'
   +'<a class="btn y" target="_blank" rel="noopener" href="https://wa.me/?text='+encodeURIComponent('Join me in Top Engineers Club: engineers helping each other grow. Joining is free. Use my code '+refCode+' to get '+rupee(CLUB.REF_DISCOUNT)+' off a paid plan: '+link)+'">Share on WhatsApp</a></section></div>'};

/* links that are not in the menu */
const quick=()=>{const p=profilePct(),q=(i,t,m,tag)=>'<li>'+tag[0]+' class="tk-q">'+ic(i)+'<span>'+t+'</span><small>'+m+'</small>'+ic('arrow')+tag[1]+'</li>',a=h=>['<a href="'+h+'"','</a>'],b=k=>['<button type="button" data-task="'+k+'"','</button>'];
  return '<section class="box tk-ql" aria-label="Quick links"><ul>'+q('user','My profile',p+'%',a('profile.html'+QS))+q('chat','My '+mine+' WhatsApp group','',b('group'))+q('mic','Club WhatsApp channel','',b('channel'))+q('pin','Rank meetups','4 a year',a('#events'))+'</ul></section>'};

const draw=()=>{const T=tasks(),n=T.filter(t=>t.ok).length;
  if(n===T.length&&!S.allOn&&!PEEK){S.allOn=TODAY;keep();noteAdd('checkc','All 8 tasks done!','See the jobs, seminars and seniors picked for you.','onboarding.html'+QS+'#home')}
  const fin=PEEK||!!S.allOn;
  $('hub').className='tk-pg'+(fin?' fin':'');$('hub').innerHTML=(fin?doneBill()+picks():'<div class="tk-side">'+board(T,n)+'</div>'+bill(T))+quick();
  /* say well done when a task was finished since the last visit */
  const ids=T.map((t,i)=>t.ok?i:-1).filter(i=>i>=0),fresh=S.seen?ids.filter(i=>!S.seen.includes(i)):[];
  if(!S.seen||fresh.length||S.seen.length!==ids.length){S.seen=ids;keep()}
  if(fresh.length&&!$('v-home').hidden)setTimeout(()=>toast(fin?'All 8 tasks done. Well done!':'Task done: '+T[fresh[fresh.length-1]].t+'. '+(T.length-n)+' to go.'),400)};
$('hubMe').hidden=true;HUB.refresh=draw;afterBook=draw;
$('hub').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.book)return openBooking(d.book);
  if(d.seat)return HUB.seat(d.seat);
  if(d.task==='channel')return openSoon(SITE.WHATSAPP_CHANNEL,'The WhatsApp channel');
  if(d.task==='copy'){try{await navigator.clipboard.writeText(refCode);toast('Code '+refCode+' copied.')}catch(x){toast('Your code is '+refCode)}return}
  if(d.task==='group'){const url=SITE.WHATSAPP_GROUP[rk],first=!S.group;if(url)window.open(url,'_blank','noopener');
    /* until the real group link is in config.js, the demo ticks the task and says so */
    if(first){S.group=true;S.seen=null;keep();draw()}
    if(!url)toast(first?'Task ticked for this demo. The real group opens when the club launches.':'Your WhatsApp group opens when the club launches.');else if(first)toast('Task done: Join your '+mine+' group.')}});
/* coming back with the phone's Back button shows the new state */
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
draw();
}
