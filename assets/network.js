/* Grow network page (network.html)
   Who is free for a 1-to-1, people to connect with, your sessions and requests.
   Your 1-to-1 sessions are saved under tec-learn-<account>, the same place the dashboard's Home reads them.
   Free members can see everyone; connecting and 1-to-1 sessions come with Member, so those buttons carry
   data-member and open the upgrade popup (site.js).
   The people are sample members. On the real site they come from the server, with real photos. */
{
const {$,esc,toast,done,r,ACCT,isMe,FREE,L,saveL,me,COL}=(()=>{
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
  /* your rank: a team sample (?rank=N), else the same rules as the dashboard */
  const q=new URLSearchParams(location.search);let r=+q.get('rank');const isMe=!!q.get('me')||!(r>=1&&r<=4);
  const FREE=isFree();
  if(isMe){r=NaN;try{r=+localStorage.getItem('tec-rank')}catch(e){}if(FREE){const qr=quizRankGet();if(qr)r=qr}if(!(r>=1&&r<=4))r=FREE?4:3}
  const ACCT=isMe?'me':String(r),LKEY='tec-learn-'+ACCT;
  let L=null;try{L=JSON.parse(localStorage.getItem(LKEY))}catch(e){}
  if(!L){L={completed:[],claimed:[],bought:[],rsvp:false,sessions:isMe?[]:[{who:'Senior member',date:'2026-08-09',time:'6:00 pm',topic:'Planning my next career move',done:true}]};try{localStorage.setItem(LKEY,JSON.stringify(L))}catch(e){}}
  L.sessions=L.sessions||[];
  const saveL=()=>{try{localStorage.setItem(LKEY,JSON.stringify(L))}catch(e){}};
  const me={name:isMe?((typeof exGet==='function'&&exGet()||{}).first||''):{1:'Rajesh',2:'Anita',3:'Priya',4:'Rohan'}[r]};
  const toast=t=>{const el=$('toast');if(!el)return;el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)};
  const okD=$('okD');if(okD){$('okX').addEventListener('click',()=>okD.close());okD.addEventListener('click',e=>{if(e.target===okD)okD.close()})}
  const done=(t,m,list)=>{$('okT').textContent=t;$('okM').textContent=m;$('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');try{okD.showModal()}catch(e){okD.setAttribute('open','')}};
  return {$,esc,toast,done,r,ACCT,isMe,FREE,L,saveL,me,COL}})();
const QS=isMe?'?me=1':'?rank='+r;
const note=(ic,t,m)=>{try{noteAdd(ic,t,m,'network.html'+QS,ACCT==='me'?'me':ACCT);if(window.tecNotesRefresh)window.tecNotesRefresh()}catch(e){}};
if($('v-network')){
const drawEvents=()=>{};
/* ---------- sample people ----------
   [id, name, rank, role, company / field, years, city, skills, why-connect line, face index (odd = woman), open for 1-to-1] */
const PEOPLE=[
 ['rk',  'Rajesh Kulkarni','1','Plant operations head','Manufacturing',22,'Mulund','Plant operations,Leadership,Hiring','Has hired 200+ engineers for plant roles',0,1],
 ['sm',  'Sunil Mehta',    '1','SAP consultant','Independent',18,'Thane','SAP,ERP,Consulting','Moved from plant work into consulting',2,1],
 ['vk',  'Vandana Kapoor', '1','Plant director','Chemicals',25,'Navi Mumbai','Process safety,Process design,Hiring','Mentors women engineers in plants',3,1],
 ['ap',  'Anita Patil',    '2','Project manager, PMP','IT services',9,'Thane','PMP,Delivery,Job referrals','Can refer you at IT services companies',1,1],
 ['nj',  'Neha Joshi',     '2','Senior data engineer','Fintech',7,'Mulund','Data engineering,SQL,Interviews','Runs mock interviews for data roles',5,1],
 ['vd',  'Vinod Desai',    '2','ERP lead','Manufacturing',11,'Dombivli','ERP,SAP MM,Certification','Helps with SAP certification',4,1],
 ['si',  'Suresh Iyer',    '2','Design manager','Automotive',12,'Kalyan','CAD,Product design,Team lead','Hires design engineers every year',0,0],
 ['ps',  'Priya Shah',     '3','Data analyst','E-commerce',3,'Mulund','SQL,Power BI,Excel','Switched from mechanical to data',1,1],
 ['kt',  'Kunal Thakur',   '3','Site engineer','Construction',2,'Thane','Site planning,AutoCAD,Billing','Knows site jobs around Thane',2,1],
 ['hm',  'Harsh Mehta',    '3','QA engineer','Software',4,'Navi Mumbai','Testing,Selenium,Interview practice','Helps freshers crack QA interviews',4,1],
 ['kn',  'Kavya Nair',     '3','Junior design engineer','Automotive',1,'Kalyan','SolidWorks,GD&T','Got her first job through a referral',3,0],
 ['rm',  'Rohan More',     '4','Final-year mechanical student','Engineering college',0,'Mulund','CAD,Internships','Looking for a design internship',0,0],
 ['sn',  'Sneha Naik',     '4','Final-year computer engineering','Engineering college',0,'Thane','Python,SQL','Preparing for data analyst roles',1,0],
 ['ar',  'Aditya Rao',     '4','Third-year civil engineering','Engineering college',0,'Dombivli','AutoCAD,Surveying','Wants site experience this summer',2,0],
 ['pw',  'Pooja Sawant',   '4','Final-year electrical engineering','Engineering college',0,'Navi Mumbai','PLC,Automation','Looking for automation jobs',5,0]
].map(p=>({id:p[0],name:p[1],rank:+p[2],role:p[3],org:p[4],yrs:p[5],city:p[6],skills:p[7].split(','),why:p[8],fi:p[9],open:!!p[10]}))
 /* the sample member you are viewing as is not shown to themselves */
 .filter(p=>!(p.rank===r&&me&&me.name&&p.name.split(' ')[0]===String(me.name).split(' ')[0]));

/* ---------- saved state for this account ---------- */
const NKEY='tec-net-'+ACCT;
const N=(()=>{let n=null;try{n=JSON.parse(localStorage.getItem(NKEY))}catch(e){}
  if(!n){n={sent:{},conn:{},inc:{},taken:{}};
    /* sample previews start with a few connections, so the page looks lived-in */
    if(!isMe)PEOPLE.filter(p=>Math.abs(p.rank-r)<=1).slice(0,3).forEach(p=>n.conn[p.id]=1)}
  ['sent','conn','inc','taken'].forEach(k=>n[k]=n[k]||{});return n})();
const saveN=()=>{try{localStorage.setItem(NKEY,JSON.stringify(N))}catch(e){}};

/* ---------- helpers ---------- */
const byId=id=>PEOPLE.find(p=>p.id===id);
const rel=p=>p.rank<r?'senior':p.rank>r?'junior':'peer';
const REL={senior:'Senior',peer:'Same rank',junior:'Junior'};
/* a portrait: the club's illustrated face for that rank, in a ring of the rank colour */
const photo=(p,size,dot)=>'<span class="nw-ph" style="--rc:'+COL[p.rank]+';width:'+size+'px;height:'+size+'px">'
  +(window.TECF?'<svg viewBox="0 0 100 100" aria-hidden="true">'+TECF.face(50,50,50,p.rank,p.fi)+'</svg>':'<b>'+esc(p.name[0])+'</b>')
  +(dot?'<i class="nw-dot" title="Free this week"></i>':'')+'</span>';
const rpill=k=>'<span class="nw-rk" style="--rc:'+COL[k]+'">Rank '+k+'</span>';
const lockI='<svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg>';
const ic=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const sub=p=>p.yrs?p.org+' · '+p.yrs+(p.yrs>1?' yrs':' yr'):p.org;

/* 1-to-1 mentors for you: ranks above you (Rank 1 meets other Rank 1 experts) */
const mentorFor=p=>p.open&&(r===1?p.rank===1:p.rank<r&&p.rank<=3);
/* each mentor's next three free hours, counted from today */
/* dates as local YYYY-MM-DD (toISOString would shift to the day before in India) */
const isoOf=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const SLOT_T=['7:00 pm','11:00 am','6:30 pm','8:00 pm','10:30 am','5:00 pm'];
const slots=p=>{const h=[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0),t=new Date();t.setHours(0,0,0,0);
  return [0,1,2].map(i=>{const d=new Date(t);d.setDate(t.getDate()+1+((h+i*2+i)%3)+i*2);return{d,iso:isoOf(d),time:SLOT_T[(h+i)%SLOT_T.length]}})
   .filter((s,i)=>!(N.taken[p.id]||[]).includes(i)).map((s,i)=>s)};
const slotIdx=(p,iso,time)=>{const h=[...p.id].reduce((a,c)=>a+c.charCodeAt(0),0),t=new Date();t.setHours(0,0,0,0);
  return [0,1,2].findIndex(i=>{const d=new Date(t);d.setDate(t.getDate()+1+((h+i*2+i)%3)+i*2);return isoOf(d)===iso&&SLOT_T[(h+i)%SLOT_T.length]===time})};
const dayF=d=>d.toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
const thisWeek=d=>(d-new Date())/864e5<7;
const freeLeft=()=>Math.max(0,2-L.sessions.length);

/* buttons: free members get the upgrade popup instead */
const connBtn=(p,small)=>{const cls='btn '+(small?'sm ':'');
  if(N.conn[p.id])return '<span class="nw-state ok">'+ic('checkc')+' Connected</span>';
  if(N.sent[p.id])return '<button type="button" class="'+cls+'nw-sent" data-unsend="'+p.id+'" title="Cancel request">'+ic('clock')+' Request sent</button>';
  return FREE?'<button type="button" class="'+cls+'" data-member>'+lockI+' Connect</button>'
   :'<button type="button" class="'+cls+'" data-conn="'+p.id+'">'+ic('plus')+' '+(rel(p)==='senior'?'Ask to connect':'Connect')+'</button>'};
const bookBtn=(p,small)=>FREE?'<button type="button" class="btn b '+(small?'sm':'')+'" data-member>'+lockI+' Book 1-to-1</button>'
  :'<button type="button" class="btn b '+(small?'sm':'')+'" data-book="'+p.id+'">'+ic('calendar')+' Book 1-to-1</button>';

/* ---------- draw ---------- */
let filt='all',q='';
const match=p=>!q||(p.name+' '+p.role+' '+p.org+' '+p.city+' '+p.skills.join(' ')).toLowerCase().includes(q);

const drawFree=()=>{const el=$('nwFree');if(!FREE){el.hidden=true;return}el.hidden=false;
  el.innerHTML='<span class="nw-fi">'+ic('star')+'</span><div><b>You can see everyone in the club.</b><p>Connecting and 1-to-1 sessions come with Member'+(typeof myPriceNote==='function'?', '+esc(myPriceNote('member')):'')+'.</p></div><button type="button" class="btn b sm" data-member>'+lockI+' Unlock with Member</button>'};

const drawMentors=()=>{const ms=PEOPLE.filter(mentorFor).filter(match).map(p=>({p,s:slots(p)})).sort((a,b)=>(a.s[0]?a.s[0].d:9e15)-(b.s[0]?b.s[0].d:9e15));
  const free=ms.filter(x=>x.s[0]&&thisWeek(x.s[0].d)).length;
  $('nwAvS').textContent=r===1?'Other Rank 1 experts who give 1-to-1 time.':'Mentors above your rank with free hours. '+(FREE?'Members get 2 free sessions a year.':freeLeft()+' of your 2 free sessions left this year.');
  $('nwAvN').innerHTML=free?'<i></i>'+free+' free this week':'';
  $('nwMentors').innerHTML=ms.length?ms.map(({p,s})=>'<article class="nw-mc" style="--rc:'+COL[p.rank]+'">'
    +'<button type="button" class="nw-pbtn" data-prof="'+p.id+'" aria-label="See '+esc(p.name)+'’s profile">'+photo(p,64,s[0]&&thisWeek(s[0].d))+'</button>'
    +'<div class="nw-mt"><button type="button" class="nw-name" data-prof="'+p.id+'">'+esc(p.name)+'</button>'+rpill(p.rank)
    +'<p>'+esc(p.role)+'</p><small>'+esc(sub(p))+' · '+esc(p.city)+'</small></div>'
    +'<ul class="nw-tags">'+p.skills.slice(0,3).map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'
    +'<p class="nw-next">'+(s[0]?ic('clock')+' Next free: <b>'+dayF(s[0].d)+', '+s[0].time+'</b>'+(s.length>1?' <span>+'+(s.length-1)+' more</span>':''):'No free hours this month')+'</p>'
    +'<div class="nw-acts">'+(s[0]?bookBtn(p):'')+connBtn(p)+'</div></article>').join('')
   :'<p class="nw-empty">No mentors match “'+esc(q)+'”.</p>'};

const drawChips=()=>{const n=k=>PEOPLE.filter(p=>(k==='all'||rel(p)===k)&&match(p)).length;
  const cs=[['all','Everyone'],['senior',r===1?'—':'Seniors'],['peer','Same rank'],['junior',r===4?'—':'Juniors']].filter(c=>c[1]!=='—');
  $('nwChips').innerHTML=cs.map(c=>'<button type="button" class="nw-chip'+(filt===c[0]?' on':'')+'" aria-pressed="'+(filt===c[0])+'" data-f="'+c[0]+'">'+c[1]+' <span>'+n(c[0])+'</span></button>').join('')};

const drawPeople=()=>{const ps=PEOPLE.filter(p=>(filt==='all'||rel(p)===filt)&&match(p))
   .sort((a,b)=>(!!N.conn[a.id]-!!N.conn[b.id])||(Math.abs(a.rank-r)-Math.abs(b.rank-r))||(a.rank-b.rank));
  $('nwPeople').innerHTML=ps.length?ps.map(p=>'<article class="nw-pc">'
    +'<button type="button" class="nw-pbtn" data-prof="'+p.id+'" aria-label="See '+esc(p.name)+'’s profile">'+photo(p,52)+'</button>'
    +'<div class="nw-pt"><button type="button" class="nw-name" data-prof="'+p.id+'">'+esc(p.name)+'</button><div class="nw-meta">'+rpill(p.rank)+'<span class="nw-rel">'+REL[rel(p)]+'</span></div>'
    +'<p>'+esc(p.role)+'</p><small>'+esc(p.org)+' · '+esc(p.city)+'</small></div>'
    +'<p class="nw-why">'+ic('sparkle')+' '+esc(p.why)+'</p>'
    +'<div class="nw-acts">'+connBtn(p,true)+(mentorFor(p)&&slots(p)[0]?bookBtn(p,true):'')+'</div></article>').join('')
   :'<p class="nw-empty">No one matches '+(q?'“'+esc(q)+'”':'this filter')+'.</p>'};

const drawStats=()=>{const c=Object.keys(N.conn).length,s=Object.keys(N.sent).length;
  $('nwStats').innerHTML='<div><b>'+c+'</b><span>Connections</span></div><div><b>'+s+'</b><span>Requests sent</span></div>'
   +'<div><b>'+(FREE?'—':freeLeft()+'<small>/2</small>')+'</b><span>'+(FREE?'Free 1-to-1s with Member':'Free 1-to-1s left')+'</span></div>'};

const drawSessions=()=>{const up=L.sessions.map((x,i)=>({x,i})).filter(o=>!o.x.done),past=L.sessions.filter(x=>x.done);
  $('nwSeS').textContent=FREE?'Book with Member: 2 free sessions a year.':up.length?'Your mentor confirms the time on WhatsApp.':'Pick a mentor who is free this week.';
  const who=x=>byId(x.pid)||null;
  $('nwSessions').innerHTML=(up.map(({x,i})=>{const p=who(x);return '<li class="nw-li">'+(p?photo(p,40):'<span class="nw-ph sm">'+ic('users')+'</span>')
     +'<div><b>'+esc(x.who)+'</b><span>'+dayF(new Date(x.date+'T12:00'))+', '+esc(x.time)+(x.mode?' · '+esc(x.mode):'')+'</span><small>'+esc(x.topic)+'</small></div>'
     +'<button type="button" class="nw-x" data-cancel="'+i+'" aria-label="Cancel session with '+esc(x.who)+'">Cancel</button></li>'}).join('')
   +past.map(x=>'<li class="nw-li past"><span class="nw-ph sm">'+ic('checkc')+'</span><div><b>'+esc(x.who)+'</b><span>Done · '+dayF(new Date(x.date+'T12:00'))+'</span><small>'+esc(x.topic)+'</small></div></li>').join(''))
   ||'<li class="nw-none">No sessions yet.</li>'};

/* requests for you: juniors (one rank below) who asked to connect; Rank 4 has no juniors */
const INC=r===4?[]:PEOPLE.filter(p=>p.rank===r+1).slice(0,2).map((p,i)=>({p,msg:['Would love your advice on my first job search.','Can we talk about moving into your field?'][i]}));
const drawIn=()=>{const box=$('nwInBox'),open=INC.filter(o=>!N.inc[o.p.id]);box.hidden=!INC.length;if(!INC.length)return;
  $('nwIn').innerHTML=open.length?open.map(o=>'<li class="nw-li">'+photo(o.p,40)+'<div><b>'+esc(o.p.name)+'</b><span>Rank '+o.p.rank+' · '+esc(o.p.role)+'</span><small>“'+esc(o.msg)+'”</small>'
    +'<div class="nw-acts">'+(FREE?'<button type="button" class="btn sm b" data-member>'+lockI+' Accept</button>':'<button type="button" class="btn sm b" data-acc="'+o.p.id+'">Accept</button>')+'<button type="button" class="btn sm" data-dec="'+o.p.id+'">Not now</button></div></div></li>').join('')
   :'<li class="nw-none">You’re all caught up.</li>'};

const draw=()=>{drawFree();drawMentors();drawChips();drawPeople();drawStats();drawSessions();drawIn()};

/* ---------- profile card ---------- */
const npD=$('npD'),nbD=$('nbD');
const openD=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
const openProf=id=>{const p=byId(id);if(!p)return;const s=mentorFor(p)?slots(p):[];
  $('npBody').innerHTML='<div class="nw-prof" style="--rc:'+COL[p.rank]+'">'+photo(p,96,s[0]&&thisWeek(s[0].d))
   +'<h3 id="npT">'+esc(p.name)+'</h3><div class="nw-meta">'+rpill(p.rank)+'<span class="nw-rel">'+REL[rel(p)]+'</span></div>'
   +'<p>'+esc(p.role)+'</p><small>'+esc(sub(p))+' · '+esc(p.city)+'</small>'
   +'<ul class="nw-tags">'+p.skills.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul>'
   +'<p class="nw-why">'+ic('sparkle')+' '+esc(p.why)+'</p>'
   +(s.length?'<p class="nw-next">'+ic('clock')+' Free for 1-to-1: '+s.map(x=>'<b>'+dayF(x.d)+', '+x.time+'</b>').join(' · ')+'</p>':'')
   +'<div class="nw-acts">'+(s.length?bookBtn(p):'')+connBtn(p)+'</div></div>';
  openD(npD)};

/* ---------- booking ---------- */
let bookFor=null;
const openBooking=id=>{const p=byId(id);if(!p)return;bookFor=p;const s=slots(p);
  $('nbWho').innerHTML=photo(p,56)+'<div><b>'+esc(p.name)+'</b>'+rpill(p.rank)+'<span>'+esc(p.role)+' · '+esc(p.org)+'</span></div>';
  $('nbSlots').innerHTML=s.map((x,i)=>'<label class="nw-slot"><input type="radio" name="nbSlot" value="'+x.iso+'|'+x.time+'"'+(i===0?' checked':'')+'><span>'+dayF(x.d)+'<b>'+x.time+'</b></span></label>').join('');
  $('nbCity').textContent='In person, '+p.city;
  $('nbTopic').value='';$('e-nbTopic').textContent='';$('e-nbSlot').textContent='';
  const left=freeLeft();$('nbCost').innerHTML=left?ic('checkc')+' Free: this uses 1 of your 2 free sessions ('+left+' left).':ic('rupee')+' Paid session: ₹500. You’ve used your 2 free sessions this year.';
  $('nbGo').textContent=left?'Request free session':'Request paid session · ₹500';
  /* paid session: pay from the wallet (plan credit or earnings) or through the payment gateway */
  const bal=walletBalance(wallet(ACCT)),can=bal>=500;$('nbPay').hidden=!!left;$('nbPmW').disabled=!can;
  $('nbPmWs').textContent='· balance '+rupee(bal)+(can?'':', not enough');$(can?'nbPmW':'nbPmG').checked=true;
  npD.open&&npD.close();openD(nbD);setTimeout(()=>$('nbTopic').focus(),50)};
$('nbF').addEventListener('submit',async e=>{e.preventDefault();const p=bookFor;if(!p)return;let ok=true;
  const sl=(document.querySelector('input[name=nbSlot]:checked')||{}).value;if(!sl){$('e-nbSlot').textContent='Pick a time';ok=false}
  const t=$('nbTopic').value.trim();if(t.length<3){$('e-nbTopic').textContent='Add a short topic, so your mentor can prepare';ok=false}else $('e-nbTopic').textContent='';
  if(!ok)return;const [iso,time]=sl.split('|'),mode=(document.querySelector('input[name=nbMode]:checked')||{}).value||'Video call',wasFree=freeLeft()>0;
  let paidBy='';
  if(!wasFree){const viaW=$('nbPmW').checked&&walletBalance(wallet(ACCT))>=500;
    if(viaW){walletAdd(ACCT,'out',500,'1-to-1 with '+p.name);paidBy='wallet'}
    else{nbD.close();const okPay=await payGateway(500,'1-to-1 session with '+p.name);if(!okPay){toast('Payment not completed. Your session was not booked.');return}paidBy='gateway'}}
  L.sessions.push({who:p.name,pid:p.id,date:iso,time,mode,topic:t,done:false,paid:!wasFree});saveL();
  const k=slotIdx(p,iso,time);if(k>=0){(N.taken[p.id]=N.taken[p.id]||[]).push(k);saveN()}
  if(nbD.open)nbD.close();draw();drawEvents();
  note('calendar','1-to-1 requested with '+p.name,dayF(new Date(iso+'T12:00'))+', '+time+' · '+mode+(paidBy==='wallet'?' · ₹500 paid from your wallet':paidBy==='gateway'?' · ₹500 paid':' · free session'));
  done('Session requested','Your request has gone to '+p.name+' for '+dayF(new Date(iso+'T12:00'))+', '+time+'.',[p.name.split(' ')[0]+' confirms the time with you on WhatsApp','We remind you one day before',wasFree?'This uses 1 of your 2 free sessions':paidBy==='wallet'?'₹500 was paid from your wallet. Balance now '+rupee(walletBalance(wallet(ACCT))):'₹500 was paid. If they can’t make it, you get it back in your wallet'])});
$('nbX').addEventListener('click',()=>nbD.close());$('npX').addEventListener('click',()=>npD.close());
[nbD,npD].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

/* ---------- clicks ---------- */
document.getElementById('v-network').addEventListener('click',handle);npD.addEventListener('click',handle);
function handle(e){const b=e.target.closest('button');if(!b||b.hasAttribute('data-member'))return;const d=b.dataset;
  if(d.prof)return openProf(d.prof);
  if(d.book)return openBooking(d.book);
  if(d.f){filt=d.f;drawChips();drawPeople();return}
  if(d.conn){const p=byId(d.conn);N.sent[p.id]=1;saveN();draw();if(npD.open)openProf(p.id);toast('Request sent to '+p.name.split(' ')[0]+'. We’ll tell you when they accept.');note('users','Request sent to '+p.name,'We’ll tell you when they accept.');return}
  if(d.unsend){const p=byId(d.unsend);delete N.sent[p.id];saveN();draw();if(npD.open)openProf(p.id);toast('Request to '+p.name.split(' ')[0]+' cancelled.');return}
  if(d.cancel){const x=L.sessions[+d.cancel];if(!x)return;L.sessions.splice(+d.cancel,1);saveL();
    const p=byId(x.pid);if(p&&N.taken[p.id]){const k=slotIdx(p,x.date,x.time);N.taken[p.id]=N.taken[p.id].filter(v=>v!==k);saveN()}
    draw();drawEvents();if(x.paid)walletAdd(ACCT,'in',500,'Refund: 1-to-1 with '+x.who);toast('Session with '+x.who.split(' ')[0]+' cancelled. '+(x.paid?'₹500 is back in your wallet.':'Your free session is back.'));return}
  if(d.acc){const p=byId(d.acc);N.inc[p.id]='yes';N.conn[p.id]=1;saveN();draw();toast('You’re now connected with '+p.name.split(' ')[0]+'.');note('checkc','You’re connected with '+p.name,'Say hello and ask how you can help.');return}
  if(d.dec){const p=byId(d.dec);N.inc[p.id]='no';saveN();draw();toast('Okay. We’ll let '+p.name.split(' ')[0]+' know you’re busy right now.');return}}
$('nwQ').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();drawMentors();drawChips();drawPeople()});

draw();
}
}
