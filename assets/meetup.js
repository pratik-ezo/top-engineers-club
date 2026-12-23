/* 1-to-1 meetup page (meetup.html)
   Three tabs: #mentors  available mentors, recommended for you (book a session; your upcoming sessions on top)
               #mentees  members looking for guidance whom you can mentor (Rank 1, 2 and 3)
               #done     sessions you've had, as a mentee and as a mentor (rate them, book again)
   Sessions you book are saved under tec-learn-<account> (same place as Grow network and the dashboard's Home);
   booked hours under tec-net-<account>.taken; offers, ratings and sample mentoring under tec-meet-<account>.
   Free members see Book and Offer locked (data-member opens the upgrade popup, site.js).
   The people are sample members; on the real site they come from the server. Demo: no money moves. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const q=new URLSearchParams(location.search);let r=+q.get('rank');const isMe=!!q.get('me')||!(r>=1&&r<=4);
const FREE=isFree();
if(isMe){r=NaN;try{r=+localStorage.getItem('tec-rank')}catch(e){}if(FREE){const qr=quizRankGet();if(qr)r=qr}if(!(r>=1&&r<=4))r=FREE?4:3}
const ACCT=isMe?'me':String(r),QS=isMe?'?me=1':'?rank='+r;
const GIVE=r<=3,FEE=500;
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ic=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const lockI=ic('lock');
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2800)};
const openD=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
const done=(t,m,list)=>{$('okT').textContent=t;$('okM').textContent=m;$('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');openD($('okD'))};
$('okX').addEventListener('click',()=>$('okD').close());
const note=(icn,t,m)=>{try{noteAdd(icn,t,m,'meetup.html'+QS,ACCT);if(window.tecNotesRefresh)window.tecNotesRefresh()}catch(e){}};
const me=isMe?((typeof exGet==='function'&&exGet()||{}).first||''):{1:'Rajesh',2:'Anita',3:'Priya',4:'Rohan'}[r];

/* ---------- sample members (same people and ids as Grow network) ----------
   [id, name, rank, role, field, years, city, skills, what they help with / ask for, face, open for 1-to-1] */
const PEOPLE=[
 ['rk','Rajesh Kulkarni',1,'Plant operations head','Manufacturing',22,'Mulund','Plant operations,Leadership,Hiring','Has hired 200+ engineers for plant roles',0,1],
 ['sm','Sunil Mehta',1,'SAP consultant','Independent',18,'Thane','SAP,ERP,Consulting','Moved from plant work into consulting',2,1],
 ['vk','Vandana Kapoor',1,'Plant director','Chemicals',25,'Navi Mumbai','Process safety,Process design,Hiring','Mentors women engineers in plants',3,1],
 ['ap','Anita Patil',2,'Project manager, PMP','IT services',9,'Thane','PMP,Delivery,Job referrals','Can refer you at IT services companies',1,1],
 ['nj','Neha Joshi',2,'Senior data engineer','Fintech',7,'Mulund','Data engineering,SQL,Interviews','Runs mock interviews for data roles',5,1],
 ['vd','Vinod Desai',2,'ERP lead','Manufacturing',11,'Dombivli','ERP,SAP MM,Certification','Helps with SAP certification',4,1],
 ['si','Suresh Iyer',2,'Design manager','Automotive',12,'Kalyan','CAD,Product design,Team lead','Hires design engineers every year',0,0],
 ['ps','Priya Shah',3,'Data analyst','E-commerce',3,'Mulund','SQL,Power BI,Excel','Switched from mechanical to data',1,1],
 ['kt','Kunal Thakur',3,'Site engineer','Construction',2,'Thane','Site planning,AutoCAD,Billing','Knows site jobs around Thane',2,1],
 ['hm','Harsh Mehta',3,'QA engineer','Software',4,'Navi Mumbai','Testing,Selenium,Interview practice','Helps freshers crack QA interviews',4,1],
 ['kn','Kavya Nair',3,'Junior design engineer','Automotive',1,'Kalyan','SolidWorks,GD&T','Got her first job through a referral',3,0],
 ['rm','Rohan More',4,'Final-year mechanical student','Engineering college',0,'Mulund','CAD,Internships','Looking for a design internship',0,0],
 ['sn','Sneha Naik',4,'Final-year computer engineering','Engineering college',0,'Thane','Python,SQL','Preparing for data analyst roles',1,0],
 ['ar','Aditya Rao',4,'Third-year civil engineering','Engineering college',0,'Dombivli','AutoCAD,Surveying','Wants site experience this summer',2,0],
 ['pw','Pooja Sawant',4,'Final-year electrical engineering','Engineering college',0,'Navi Mumbai','PLC,Automation','Looking for automation jobs',5,0]
].map(p=>({id:p[0],name:p[1],rank:p[2],role:p[3],org:p[4],yrs:p[5],city:p[6],skills:p[7].split(','),why:p[8],fi:p[9],open:!!p[10]}))
 .filter(p=>!(p.rank===r&&me&&p.name.split(' ')[0]===String(me).split(' ')[0]));
/* what members looking for a mentor want help with */
const ASK={kt:'Moving from site work into planning',hm:'Growing from QA into a test lead role',kn:'Getting better at GD&T and design reviews',ps:'Preparing for a senior analyst interview',
 rm:'A mock interview for a design internship',sn:'SQL basics and a data analyst CV',ar:'Finding site work for the summer',pw:'Breaking into automation jobs',
 ap:'Moving into a delivery head role',nj:'Hiring and growing a data team',vd:'Moving from ERP lead to consulting',si:'Building a design team'};
const byId=id=>PEOPLE.find(p=>p.id===id);
const first=p=>p.name.split(' ')[0];
const photo=(p,s,dot)=>'<span class="nw-ph" style="--rc:'+COL[p.rank]+';width:'+s+'px;height:'+s+'px">'+(window.TECF?'<svg viewBox="0 0 100 100" aria-hidden="true">'+TECF.face(50,50,50,p.rank,p.fi)+'</svg>':'<b>'+esc(p.name[0])+'</b>')+(dot?'<i class="nw-dot" title="Free this week"></i>':'')+'</span>';
const tile=k=>'<span class="mu-rt" style="--rc:'+COL[k]+'">Rank<b>'+k+'</b></span>';
const rpill=k=>'<span class="nw-rk" style="--rc:'+COL[k]+'">Rank '+k+'</span>';

/* ---------- saved state ---------- */
const LKEY='tec-learn-'+ACCT;
const L=load(LKEY,null)||{completed:[],claimed:[],bought:[],rsvp:false,sessions:[]};L.sessions=L.sessions||[];
const saveL=()=>save(LKEY,L);
const NKEY='tec-net-'+ACCT,N=load(NKEY,{});N.taken=N.taken||{};const saveN=()=>save(NKEY,N);
const MKEY='tec-meet-'+ACCT;
const MT=load(MKEY,null)||{offers:{},rate:{},
  /* sample previews start with some history, so the Done tab isn't empty */
  mentored:isMe||r===4?[]:[{who:(PEOPLE.find(p=>p.rank===r+1)||{}).name||'Junior member',pid:(PEOPLE.find(p=>p.rank===r+1)||{}).id,date:'2026-11-22',topic:'Career advice and CV review',paid:true}],
  learned:isMe?[]:[{who:(PEOPLE.find(p=>p.rank<r||(r===1&&p.rank===1))||{}).name||'Senior member',pid:(PEOPLE.find(p=>p.rank<r||(r===1&&p.rank===1))||{}).id,date:'2026-10-18',topic:'Planning my next career move'}]};
MT.offers=MT.offers||{};MT.rate=MT.rate||{};MT.mentored=MT.mentored||[];MT.learned=MT.learned||[];
const saveMT=()=>save(MKEY,MT);
if(!load(MKEY,null))saveMT();

/* ---------- each mentor's free hours (same rules as Grow network) ---------- */
const isoOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const SLOT_T=['7:00 pm','11:00 am','6:30 pm','8:00 pm','10:30 am','5:00 pm'];
const hashOf=p=>[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0);
const allSlots=p=>{const h=hashOf(p),t=new Date();t.setHours(0,0,0,0);return [0,1,2].map(i=>{const d=new Date(t);d.setDate(t.getDate()+1+((h+i*2+i)%3)+i*2);return{d,iso:isoOf(d),time:SLOT_T[(h+i)%SLOT_T.length],i}})};
const slots=p=>allSlots(p).filter(s=>!(N.taken[p.id]||[]).includes(s.i));
const dayF=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const fd=iso=>new Date(iso+'T12:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const thisWeek=d=>(d-new Date())/864e5<7;
const freeLeft=()=>Math.max(0,2-L.sessions.length);
const btn=(cls,attrs,label,icn)=>FREE?'<button type="button" class="btn '+cls+'" data-member>'+lockI+' '+label+'</button>':'<button type="button" class="btn '+cls+'" '+attrs+'>'+(icn?ic(icn)+' ':'')+label+'</button>';

/* ---------- tab 1: mentors for you ---------- */
const mentors=()=>PEOPLE.filter(p=>p.open&&slots(p).length).sort((a,b)=>{const o=p=>p.rank===r-1?0:p.rank<r?1:p.rank===r?2:3;return o(a)-o(b)||slots(a)[0].d-slots(b)[0].d});
const reason=p=>p.rank===r-1?'One rank above you':p.rank<r?'Rank '+p.rank+' expert':p.rank===r?'Same rank as you':'Rank '+p.rank;
const drawMentors=()=>{const up=L.sessions.map((x,i)=>({x,i})).filter(o=>!o.x.done),ms=mentors();
  return (up.length?'<section class="mu-up"><div class="mu-sh"><h3>Your upcoming sessions</h3><span>'+up.length+'</span></div><ul class="mu-list">'+up.map(({x,i})=>{const p=byId(x.pid);
      return '<li>'+(p?photo(p,44):'<span class="mu-av">'+ic('users')+'</span>')+'<div><b>'+esc(x.who)+'</b><small>'+dayF(new Date(x.date+'T12:00'))+', '+esc(x.time)+(x.mode?' · '+esc(x.mode):'')+'</small><small>'+esc(x.topic)+'</small></div><div class="mu-acts"><button type="button" class="btn k sm" data-fin="'+i+'">'+ic('check')+' Mark as done</button><button type="button" class="mu-x" data-cancel="'+i+'">Cancel</button></div></li>'}).join('')+'</ul></section>':'')
   +'<p class="mu-note">'+(FREE?lockI+' 1-to-1 sessions come with Member: 2 free sessions a year, then ₹500 each.':ic('checkc')+' '+(freeLeft()?freeLeft()+' of your 2 free sessions left this year.':'You’ve used your 2 free sessions. Next ones are ₹500, from your wallet or UPI.'))+'</p>'
   +(ms.length?ms.map((p,k)=>{const s=slots(p);return '<article class="mu-card" style="--rc:'+COL[p.rank]+'">'
      +'<div class="mu-ch">'+photo(p,56,thisWeek(s[0].d))+'<div class="mu-ct"><b>'+esc(p.name)+(k<3?' <span class="mu-rec">Recommended</span>':'')+'</b><span>'+esc(p.role)+' · '+esc(p.org)+'</span><small>'+reason(p)+' · '+esc(p.city)+'</small></div>'+tile(p.rank)+'</div>'
      +'<p class="mu-why">'+ic('sparkle')+' '+esc(p.why)+'</p>'
      +'<ul class="mu-tags">'+p.skills.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'
      +'<div class="mu-foot"><span class="mu-next">'+ic('clock')+' Next free: <b>'+dayF(s[0].d)+', '+s[0].time+'</b>'+(s.length>1?' <em>+'+(s.length-1)+' more</em>':'')+'</span>'+btn('k','data-book="'+p.id+'"','Book 1-to-1','calendar')+'</div></article>'}).join('')
    :'<div class="mu-empty"><b>No mentors free right now</b><p>New free hours open every week. Check back soon.</p></div>')};

/* ---------- tab 2: mentees you can guide ---------- */
const mentees=()=>PEOPLE.filter(p=>p.rank>r&&ASK[p.id]).sort((a,b)=>(a.rank-b.rank)||a.name.localeCompare(b.name));
const drawMentees=()=>{
  if(!GIVE)return '<div class="mu-empty mu-lock">'+lockI+'<b>Mentoring unlocks at Rank 3</b><p>After 1 year of full-time work you move to Rank 3 and can guide students 1-to-1, and earn ₹500 a session. For now, book a mentor in the first tab.</p><a class="btn k" href="#mentors">Find a mentor</a></div>';
  const ms=mentees();
  return '<p class="mu-note">'+ic('rupee')+' Members below your rank who are looking for guidance. Offer a session: when they accept, you earn ₹500 in your <a href="earn.html'+QS+'">wallet</a>.</p>'
   +ms.map(p=>{const o=MT.offers[p.id];return '<article class="mu-card" style="--rc:'+COL[p.rank]+'">'
     +'<div class="mu-ch">'+photo(p,56)+'<div class="mu-ct"><b>'+esc(p.name)+'</b><span>'+esc(p.role)+'</span><small>'+esc(p.org)+' · '+esc(p.city)+'</small></div>'+tile(p.rank)+'</div>'
     +'<div class="mu-ask"><small>Looking for help with</small><b>'+esc(ASK[p.id])+'</b></div>'
     +'<div class="mu-foot"><span class="mu-next">'+ic('users')+' '+esc(p.skills.join(' · '))+'</span>'
     +(o?'<span class="mu-sent">'+ic('clock')+' Offer sent '+(o.t>Date.now()-864e5?'today':'')+'<button type="button" class="mu-x" data-unoffer="'+p.id+'">Withdraw</button></span>':btn('k','data-offer="'+p.id+'"','Offer to mentor','handshake'))+'</div></article>'}).join('')};

/* ---------- tab 3: done sessions ---------- */
const doneList=()=>{const out=[];
  L.sessions.forEach((x,i)=>{if(x.done)out.push({key:'l'+i+x.date,role:'learned',who:x.who,pid:x.pid,date:x.date,topic:x.topic,paid:x.paid})});
  MT.learned.forEach((x,i)=>out.push({key:'ml'+i+x.date,role:'learned',...x}));
  MT.mentored.forEach((x,i)=>out.push({key:'mm'+i+x.date,role:'mentored',...x}));
  /* sessions you gave and marked done on the Earn page land in the wallet */
  wallet(ACCT).tx.filter(t=>t.dir==='in'&&/^Paid 1-to-1 session: /.test(t.label)).forEach(t=>{const nm=t.label.replace(/^Paid 1-to-1 session: /,'');if(!out.some(o=>o.role==='mentored'&&o.who===nm&&o.date===t.date))out.push({key:'w'+t.id,role:'mentored',who:nm,pid:(PEOPLE.find(p=>p.name===nm)||{}).id,date:t.date,topic:'Paid 1-to-1 session',paid:true,earn:t.amt})});
  return out.sort((a,b)=>b.date.localeCompare(a.date))};
let dFilt='';
const drawDone=()=>{const all=doneList(),ls=all.filter(o=>!dFilt||o.role===dFilt),nl=all.filter(o=>o.role==='learned').length,nm=all.length-nl;
  const hrsL=nl,hrsM=nm;
  return '<div class="mu-stats"><div><b>'+all.length+'</b><span>Sessions done</span></div><div><b>'+hrsL+'</b><span>As a mentee</span></div><div><b>'+hrsM+'</b><span>As a mentor</span></div></div>'
   +'<div class="mu-chips" role="group" aria-label="Show"><button type="button" class="mu-chip" data-df="" aria-pressed="'+(!dFilt)+'">All</button><button type="button" class="mu-chip" data-df="learned" aria-pressed="'+(dFilt==='learned')+'">I learned</button><button type="button" class="mu-chip" data-df="mentored" aria-pressed="'+(dFilt==='mentored')+'">I mentored</button></div>'
   +(ls.length?'<ul class="mu-list mu-done">'+ls.map(o=>{const p=o.pid&&byId(o.pid),rt=MT.rate[o.key]||0;
      return '<li>'+(p?photo(p,44):'<span class="mu-av">'+ic('users')+'</span>')+'<div><b>'+esc(o.who)+' <span class="mu-role '+o.role+'">'+(o.role==='learned'?'You learned':'You mentored')+'</span></b><small>'+fd(o.date)+' · '+esc(o.topic)+(o.role==='mentored'&&o.paid?' · <b class="mu-earn">+'+rupee(o.earn||FEE)+'</b>':'')+'</small>'
       +(o.role==='learned'?'<span class="mu-stars" role="group" aria-label="Rate this session">'+[1,2,3,4,5].map(n=>'<button type="button" data-rate="'+o.key+'|'+n+'" aria-label="'+n+' star'+(n>1?'s':'')+'" aria-pressed="'+(n<=rt)+'">★</button>').join('')+'<small>'+(rt?'Thanks for rating':'Rate this session')+'</small></span>':'')+'</div>'
       +(o.role==='learned'&&p&&p.open&&slots(p).length?'<div class="mu-acts">'+btn('sm','data-book="'+p.id+'"','Book again','calendar')+'</div>':'')+'</li>'}).join('')+'</ul>'
     :'<div class="mu-empty"><b>No sessions yet</b><p>Sessions show here once they’re done, with a quick rating.</p><a class="btn k" href="#mentors">Book your first 1-to-1</a></div>')};

/* ---------- tabs ---------- */
const TABS=[['mentors','Mentors for you',()=>mentors().length],['mentees','Mentees for you',()=>GIVE?mentees().length:0],['done','Done sessions',()=>doneList().length]];
const tab=()=>{const h=location.hash.slice(1);return TABS.some(t=>t[0]===h)?h:'mentors'};
const draw=()=>{const v=tab();
  $('muTabs').innerHTML=TABS.map(t=>'<a href="#'+t[0]+'" role="tab" aria-selected="'+(t[0]===v)+'"'+(t[0]===v?' class="on"':'')+'>'+t[1]+' <span>'+(t[0]==='mentees'&&!GIVE?lockI:t[2]())+'</span></a>').join('');
  $('muBody').innerHTML=v==='mentees'?drawMentees():v==='done'?drawDone():drawMentors()};
addEventListener('hashchange',()=>{draw();const t=$('muTabs');if(t.getBoundingClientRect().top<0)t.scrollIntoView({block:'start'})});

/* ---------- booking (same flow as Grow network) ---------- */
const nbD=$('nbD');let bookFor=null;
const openBooking=id=>{const p=byId(id);if(!p)return;bookFor=p;const s=slots(p);if(!s.length){toast(first(p)+' has no free hours left this month.');return}
  $('nbWho').innerHTML=photo(p,56)+'<div><b>'+esc(p.name)+'</b>'+rpill(p.rank)+'<span>'+esc(p.role)+' · '+esc(p.org)+'</span></div>';
  $('nbSlots').innerHTML=s.map((x,i)=>'<label class="nw-slot"><input type="radio" name="nbSlot" value="'+x.iso+'|'+x.time+'|'+x.i+'"'+(i===0?' checked':'')+'><span>'+dayF(x.d)+'<b>'+x.time+'</b></span></label>').join('');
  $('nbCity').textContent='In person, '+p.city;$('nbTopic').value='';$('e-nbTopic').textContent='';
  const left=freeLeft();$('nbCost').innerHTML=left?ic('checkc')+' Free: this uses 1 of your 2 free sessions ('+left+' left).':ic('rupee')+' Paid session: ₹500. You’ve used your 2 free sessions this year.';
  $('nbGo').textContent=left?'Request free session':'Request paid session · ₹500';
  const bal=walletBalance(wallet(ACCT)),can=bal>=FEE;$('nbPay').hidden=!!left;$('nbPmW').disabled=!can;$('nbPmWs').textContent='· balance '+rupee(bal)+(can?'':', not enough');$(can?'nbPmW':'nbPmG').checked=true;
  openD(nbD);setTimeout(()=>$('nbTopic').focus(),50)};
$('nbX').addEventListener('click',()=>nbD.close());
$('nbF').addEventListener('submit',async e=>{e.preventDefault();const p=bookFor;if(!p)return;
  const sl=(document.querySelector('input[name=nbSlot]:checked')||{}).value,t=$('nbTopic').value.trim();
  if(t.length<3){$('e-nbTopic').textContent='Add a short topic, so your mentor can prepare';return}
  const [iso,time,si]=sl.split('|'),mode=(document.querySelector('input[name=nbMode]:checked')||{}).value||'Video call',wasFree=freeLeft()>0;let paidBy='';
  if(!wasFree){if($('nbPmW').checked&&walletBalance(wallet(ACCT))>=FEE){walletAdd(ACCT,'out',FEE,'1-to-1 with '+p.name);paidBy='wallet'}
    else{nbD.close();const ok=await payGateway(FEE,'1-to-1 session with '+p.name);if(!ok){toast('Payment not completed. Your session was not booked.');return}paidBy='gateway'}}
  L.sessions.push({who:p.name,pid:p.id,date:iso,time,mode,topic:t,done:false,paid:!wasFree});saveL();
  (N.taken[p.id]=N.taken[p.id]||[]).push(+si);saveN();if(nbD.open)nbD.close();
  if(location.hash!=='#mentors')location.hash='mentors';draw();
  note('calendar','1-to-1 requested with '+p.name,dayF(new Date(iso+'T12:00'))+', '+time+' · '+mode);
  done('Session requested','Your request has gone to '+p.name+' for '+dayF(new Date(iso+'T12:00'))+', '+time+'.',[first(p)+' confirms the time with you on WhatsApp','We remind you one day before',wasFree?'This uses 1 of your 2 free sessions':paidBy==='wallet'?'₹500 was paid from your wallet':'₹500 was paid. If they can’t make it, you get it back in your wallet'])});

/* ---------- clicks ---------- */
$('muBody').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.hasAttribute('data-member'))return;const d=b.dataset;
  if(d.book)return openBooking(d.book);
  if(d.fin){const x=L.sessions[+d.fin];if(!x)return;x.done=true;saveL();draw();toast('Marked as done. Rate it in Done sessions.');return}
  if(d.cancel){const x=L.sessions[+d.cancel];if(!x)return;L.sessions.splice(+d.cancel,1);saveL();
    const p=byId(x.pid);if(p&&N.taken[p.id]){const k=allSlots(p).findIndex(s=>s.iso===x.date&&s.time===x.time);N.taken[p.id]=N.taken[p.id].filter(v=>v!==k);saveN()}
    if(x.paid)walletAdd(ACCT,'in',FEE,'Refund: 1-to-1 with '+x.who);draw();toast('Session with '+x.who.split(' ')[0]+' cancelled. '+(x.paid?'₹500 is back in your wallet.':'Your free session is back.'));return}
  if(d.offer){const p=byId(d.offer);MT.offers[p.id]={t:Date.now()};saveMT();draw();
    note('handshake','You offered to mentor '+p.name,'We’ll tell you when '+first(p)+' accepts.');toast('Offer sent to '+first(p)+'. We’ll tell you when they accept.');return}
  if(d.unoffer){delete MT.offers[d.unoffer];saveMT();draw();toast('Offer withdrawn.');return}
  if(d.df!==undefined){dFilt=d.df;draw();return}
  if(d.rate){const [k,n]=d.rate.split('|');MT.rate[k]=+n;saveMT();draw();toast('Thanks! Your rating helps other members pick a mentor.');return}});

draw();
}
