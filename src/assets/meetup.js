/* 1-to-1 meetup (meetup.html): everything about 1-to-1s in one place.
   #mentors  mentors to book, with your upcoming 1-to-1s on top
   #mentees  (Rank 1 to 3) your booking switch and free times, requests, sessions you give, and members to guide
   #done     finished 1-to-1s, as a mentee and as a mentor
   Saved per account: booked 1-to-1s with people.js; giving tec-give-<acct>; offers, ratings and history tec-meet-<acct>. */
{
const GIVE=r<=3||MENTOR,EARN={href:'earn.html'+QS+'#wallet',label:'See wallet'};
const G=Object.assign({open:!isMe,slots:isMe?[]:['Weekday evenings','Saturday morning'],req:{},up:[]},load('tec-give-'+ACCT,{})),saveG=()=>save('tec-give-'+ACCT,G);
const above=PEOPLE.find(p=>p.rank<r||(r===1&&p.rank===1)),below=PEOPLE.find(p=>p.rank===r+1);
const MT=Object.assign({offers:{},rate:{},/* sample previews start with some history */
  mentored:isMe||!below?[]:[{who:below.name,pid:below.id,date:'2026-11-22',topic:'Career advice and CV review',paid:true}],
  learned:isMe||!above?[]:[{who:above.name,pid:above.id,date:'2026-10-18',topic:'Planning my next career move'}]},load('tec-meet-'+ACCT,{})),saveMT=()=>save('tec-meet-'+ACCT,MT);
const av=(pid,s)=>byId(pid)?photo(byId(pid),s):'<span class="ic">'+ic('users')+'</span>';
const row=(pid,b,small,acts,extra)=>'<li>'+av(pid,44)+'<div class="tx"><b>'+b+'</b><small>'+small+'</small>'+(extra||'')+'</div>'+(acts?'<div class="acts">'+acts+'</div>':'')+'</li>';
const sect=(t,n,items)=>'<section class="box mu-s"><div class="sh"><h2>'+t+'</h2><span>'+n+'</span></div><ul class="list">'+items+'</ul></section>';
const card=(p,mid,foot,rec)=>'<article class="box mu-card" style="--rc:'+RANK_COL[p.rank]+'"><div class="who">'+photo(p,56,rec!==undefined&&soon(p))+'<div><b>'+esc(p.name)+'</b>'+(rec?' <span class="rec">Recommended</span>':'')+'<span>'+esc(p.role)+' · '+esc(p.org)+'</span><small>'+(sameBranch(p)?'Your branch · ':'')+(p.rank===r-1?'One level above you · ':'')+esc(p.city)+'</small>'+rpill(p.rank)+'</div></div>'+mid+'<div class="foot">'+foot+'</div></article>';

/* ---------- mentors ---------- */
const mentors=()=>{const o=p=>p.rank<r?r-1-p.rank:p.rank===r?4:5;return PEOPLE.filter(p=>slots(p).length).sort((a,b)=>(a.rank>r)-(b.rank>r)||sameBranch(b)-sameBranch(a)||o(a)-o(b)||slots(a)[0].d-slots(b)[0].d)};
const drawMentors=()=>{const up=LEARN.sessions.map((x,i)=>[x,i]).filter(o=>!o[0].done),ms=mentors();
  return (up.length?sect('Your upcoming 1-to-1s',up.length,up.map(([x,i])=>row(x.pid,esc(x.who),dayF(x.date)+', '+esc(x.time)+(x.mode?' · '+esc(x.mode):''),(passed(x)?'':'<button type="button" class="btn sm" data-cancel="'+i+'">Cancel</button>')+'<button type="button" class="btn b sm" data-fin="'+i+'">'+ic('check')+' Mark as done</button>','<small>'+esc(x.topic)+'</small>'+(passed(x)?'<small>The time has passed. If it didn’t happen, <a href="'+waLink('Hi, my 1-to-1 with '+x.who+' on '+dayF(x.date)+' did not happen. My member ID: '+memberId(ACCT)+'.')+'" target="_blank" rel="noopener">tell us on WhatsApp</a>.</small>':''))).join('')):'')
   +'<p class="hint">'+(FREE?ic('lock')+' Booking comes with the Member plan. Each 1-to-1 is '+coinT(coins(FEE))+' or '+rupee(FEE)+'.':'One hour costs '+coinT(coins(FEE))+' or '+rupee(FEE)+'.')+'</p>'
   +('<div class="mu-g">'+ms.map((p,k)=>{const s=slots(p);return card(p,'<p class="why">'+ic('sparkle')+' '+esc(p.why)+'</p><ul class="tags">'+p.skills.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>','<span>'+ic('clock')+' Next free: <b>'+dayF(s[0].d)+', '+s[0].time+'</b></span>'+btn('b','data-book="'+p.id+'"','Book a 1-to-1','calendar'),k<3)}).join('')+'</div>'+(ms.length?'':'<div class="box empty"><b>No mentors free right now</b><p>New free hours open every week. Check back soon.</p></div>'))};

/* ---------- mentees ---------- */
const TIMES=['Weekday evenings','Saturday morning','Saturday evening','Sunday morning','Sunday evening'];
const mentees=()=>PEOPLE.filter(p=>canGuide(p)&&p.ask).sort((a,b)=>sameBranch(b)-sameBranch(a)||a.rank-b.rank||a.name.localeCompare(b.name));
const asks=()=>(SAMPLE.asks[r]||[]).filter(id=>!G.req[id]&&byId(id)).map(byId);
const drawMentees=()=>{if(!GIVE)return '<div class="box empty">'+ic('lock')+'<b>Mentoring unlocks when you’re a Professional</b><p>After 1 year of full-time work you become a Professional and can guide students 1-to-1, and earn '+coinT(coins(FEE))+' each time. With the Mentor plan you can start now.</p><a class="btn b" href="#mentors">Find a mentor</a></div>';
  const rq=asks();
  return '<section class="box mu-s"><label class="sw-row"><span><b>Open to 1-to-1s</b><small>'+(G.open&&!FREE?'Any':'Turn on, and any')+' member can book you. You get '+coinT(coins(FEE))+' each time.'+'</small></span>'+(FREE?'<button type="button" class="btn sm" data-member>'+ic('lock')+' Unlock</button>':'<input type="checkbox" role="switch" class="sw" id="gOpen"'+(G.open?' checked':'')+'>')+'</label>'
   +(G.open&&!FREE?'<fieldset><legend>When are you usually free?</legend><div class="chips">'+TIMES.map(s=>{const on=G.slots.includes(s);return '<button type="button" class="chip'+(on?' on':'')+'" aria-pressed="'+on+'" data-slot="'+s+'">'+s+'</button>'}).join('')+'</div></fieldset>':'')+'</section>'
   +(rq.length?sect('Requests for you',rq.length+' new',rq.map(p=>row(p.id,esc(p.name)+' '+rpill(p.rank),esc(p.ask),'<button type="button" class="btn sm" data-dec="'+p.id+'">Not now</button>'+btn('b sm','data-acc="'+p.id+'"','Accept','check'))).join('')):'')
   +(G.up.length?sect('1-to-1s you’re giving',G.up.length,G.up.map((u,i)=>row(u.pid,esc(u.who),esc(u.topic)+' · you earn '+coinT(coins(FEE)),'<button type="button" class="btn b sm" data-given="'+i+'">'+ic('check')+' Mark as done</button>')).join('')):'')
   +'<div class="sh"><h2>Members looking for guidance</h2></div><p class="hint">Offer to help. For each 1-to-1 you earn '+coinT(coins(FEE))+'.</p>'
   +'<div class="mu-g">'+mentees().map(p=>card(p,'<p class="why"><small>Looking for help with</small><b>'+esc(p.ask)+'</b></p>','<span>'+esc(p.skills.join(' · '))+'</span>'+(MT.offers[p.id]?'<button type="button" class="btn" data-unoffer="'+p.id+'">'+ic('clock')+' Offer sent · Withdraw</button>':btn('b','data-offer="'+p.id+'"','Offer to help','handshake')))).join('')+'</div>'};

/* ---------- done ---------- */
const doneList=()=>{const out=[],add=(role,l,k)=>l.forEach((x,i)=>out.push(Object.assign({key:k+i+x.date,role},x)));
  add('learned',LEARN.sessions.filter(x=>x.done),'l');add('learned',MT.learned,'ml');add('mentored',MT.mentored,'mm');
  /* paid 1-to-1s already in the wallet from before this page kept its own list */
  wallet().tx.forEach(t=>{const who=t.dir==='in'&&(t.label.match(/^Paid 1-to-1(?: session)?: (.+)/)||[])[1];if(who&&!out.some(o=>o.role==='mentored'&&o.who===who&&o.date===t.date))out.push({key:'w'+t.id,role:'mentored',who,pid:(PEOPLE.find(p=>p.name===who)||{}).id,date:t.date,topic:'Paid 1-to-1',paid:true,amt:t.amt})});
  return out.sort((a,b)=>b.date.localeCompare(a.date))};
let show='';
const drawDone=()=>{const all=doneList(),L=all.filter(o=>o.role==='learned').length,ls=all.filter(o=>!show||o.role===show);
  if(!all.length)return '<div class="box empty"><b>No 1-to-1s yet</b><p>They show here once they’re done, with a quick rating.</p><a class="btn b" href="#mentors">Book your first 1-to-1</a></div>';
  return '<div class="nums box"><div><b>'+all.length+'</b><span>1-to-1s done</span></div><div><b>'+L+'</b><span>as a mentee</span></div><div><b>'+(all.length-L)+'</b><span>as a mentor</span></div></div>'
   +'<div class="chips" role="group" aria-label="Show">'+[['','All'],['learned','I learned'],['mentored','I mentored']].map(c=>'<button type="button" class="chip'+(show===c[0]?' on':'')+'" aria-pressed="'+(show===c[0])+'" data-show="'+c[0]+'">'+c[1]+'</button>').join('')+'</div>'
   +'<section class="box mu-s"><ul class="list">'+ls.map(o=>{const n=MT.rate[o.key]||0,p=byId(o.pid),lr=o.role==='learned';
     return row(o.pid,esc(o.who),(lr?'You learned':'You mentored')+' · '+dateF(o.date)+' · '+esc(o.topic)+(!lr&&o.paid?' · <b class="in">+'+coinH(o.amt||FEE)+'</b>':''),lr&&p&&slots(p).length?btn('sm','data-book="'+p.id+'"','Book again','calendar'):'',
      lr?'<span class="stars" role="group" aria-label="Rate this 1-to-1">'+[1,2,3,4,5].map(k=>'<button type="button" data-rate="'+o.key+'|'+k+'" aria-label="'+k+(k>1?' stars':' star')+'" aria-pressed="'+(k<=n)+'">★</button>').join('')+'<small>'+(n?'Thanks for rating':'Rate it')+'</small></span>':'')}).join('')+'</ul></section>'};

/* ---------- tabs ---------- */
const TABS={mentors:['Mentors',drawMentors,()=>mentors().length],mentees:['Mentees',drawMentees,()=>GIVE?asks().length+mentees().length:''],done:['Done',drawDone,()=>doneList().length]};
const draw=()=>{const h=location.hash.slice(1),v=TABS[h]?h:'mentors';
  $('muTabs').innerHTML=Object.keys(TABS).map(k=>'<a href="#'+k+'"'+(k===v?' class="on" aria-current="true"':'')+'>'+TABS[k][0]+' <span>'+(TABS[k][2]()===''?ic('lock'):TABS[k][2]())+'</span></a>').join('');$('muBody').innerHTML=TABS[v][1]()};
addEventListener('hashchange',()=>{draw();if($('muTabs').getBoundingClientRect().top<0)scrollTo(0,0)});afterBook=()=>{if(location.hash==='#mentors'||!location.hash)draw();else location.hash='mentors'};

/* ---------- clicks ---------- */
$('muBody').addEventListener('change',e=>{if(e.target.id!=='gOpen')return;G.open=e.target.checked;saveG();draw();toast(G.open?'You’re open to 1-to-1s. Any member can book you.':'You’re hidden from the booking list.')});
$('muBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.book)return openBooking(d.book);
  if(d.cancel)cancelBooking(+d.cancel);
  else if(d.fin){LEARN.sessions[+d.fin].done=true;saveLearn();toast('Marked as done.',{href:'#done',label:'Rate it'})}
  else if(d.slot){const i=G.slots.indexOf(d.slot);i<0?G.slots.push(d.slot):G.slots.splice(i,1);saveG()}
  else if(d.acc){const p=byId(d.acc);G.req[p.id]='yes';G.up.push({who:p.name,pid:p.id,topic:p.ask});saveG();noteAdd('calendar','1-to-1 with '+p.name,'We’ve shared your WhatsApp number so you can fix a time.','meetup.html'+QS+'#mentees');toast('Accepted. '+p.first+' will message you on WhatsApp to fix a time.')}
  else if(d.dec){G.req[d.dec]='no';saveG();toast('Okay. '+byId(d.dec).first+' isn’t told you said no.')}
  else if(d.given){const u=G.up.splice(+d.given,1)[0],who=u.who.replace(/ \((Rank \d|Expert|Senior|Professional|Fresher)\)/,'');saveG();MT.mentored.unshift({who,pid:u.pid||(PEOPLE.find(p=>p.name===who)||{}).id,date:TODAY,topic:u.topic,paid:true});saveMT();walletAdd('in',FEE,'Paid 1-to-1: '+who);
    noteAdd('coin',coins(FEE)+' added to your wallet','For your 1-to-1 with '+who+'.','earn.html'+QS+'#wallet');toast(coins(FEE)+' added to your wallet.',EARN)}
  else if(d.offer){const p=byId(d.offer);MT.offers[p.id]={t:Date.now()};saveMT();noteAdd('handshake','You offered to help '+p.name,'We’ll tell you when '+p.first+' accepts.','meetup.html'+QS+'#mentees');toast('Offer sent to '+p.first+'. We’ll tell you when they accept.')}
  else if(d.unoffer){delete MT.offers[d.unoffer];saveMT();toast('Offer withdrawn.')}
  else if('show' in d)show=d.show;
  else if(d.rate){const [k,n]=d.rate.split('|');MT.rate[k]=+n;saveMT();toast('Thanks! Your rating helps other members pick a mentor.')}
  else return;draw()});
draw();
}
