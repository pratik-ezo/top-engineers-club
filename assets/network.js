/* Grow network page (network.html)
   Home: your numbers (Connections, Requested, Received), search with filters, and recommended members.
   Tapping a number opens that list (#connections, #requested, #received). Tapping a member opens their profile
   with Connect and Ask for 1-to-1 meet; their LinkedIn link shows only once you are connected both ways.
   1-to-1 sessions are saved under tec-learn-<account>, the same place the dashboard's Home reads them.
   Free members can see everyone; connecting, accepting and 1-to-1 meets come with Member, so those buttons carry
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

/* ---------- more about each sample member ----------
   member ID, LinkedIn link, numbers and an About line. On the real site these come from each member's profile. */
const H=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
PEOPLE.forEach(p=>{const h=H(p.id+p.name);p.h=h;
  p.ind=p.org==='Engineering college'?'Student':p.org;
  p.mid=p.name.split(' ').map(w=>w[0]).join('').toUpperCase()+[0,1,2,3,4,5,6].map(i=>AL[(h>>>(i*4))%32]).join('');
  /* sample links; a real member's link is the one saved on their profile */
  p.li='https://www.linkedin.com/in/tec-sample-'+p.name.toLowerCase().replace(/[^a-z]+/g,'-');
  p.conns={1:140,2:60,3:24,4:8}[p.rank]+h%40;p.given=p.open?{1:30,2:12,3:4,4:0}[p.rank]+h%9:0;p.common=h%5;
  p.about=(p.yrs?p.yrs+(p.yrs>1?' years':' year')+' in '+p.org.toLowerCase()+'. ':'Studying at an engineering college. ')+p.why+'.'});
const myCity=(()=>{try{const pf=JSON.parse(localStorage.getItem('tec-profile-'+ACCT))||{},l=(pf.profile||{}).location||{};return (l.parsed&&l.parsed.city)||''}catch(e){return ''}})()||(isMe?'':{1:'Mulund',2:'Thane',3:'Mulund',4:'Thane'}[r]);

/* ---------- saved state for this account ----------
   sent: {id:{t,note}} requests you sent · conn: {id:time} connected both ways · inc: {id:'yes'|'no'} your answer to a request · taken: booked hours */
const NKEY='tec-net-'+ACCT,DAY=864e5,NOW=Date.now();
const N=(()=>{let n=null;try{n=JSON.parse(localStorage.getItem(NKEY))}catch(e){}
  if(!n){n={sent:{},conn:{},inc:{},taken:{}};
    /* sample previews start with a few connections and requests, so the pages look lived-in */
    if(!isMe){PEOPLE.filter(p=>Math.abs(p.rank-r)<=1).slice(0,4).forEach((p,i)=>n.conn[p.id]=NOW-(i+2)*7*DAY);
      PEOPLE.filter(p=>p.rank<r&&!n.conn[p.id]).slice(0,2).forEach((p,i)=>n.sent[p.id]={t:NOW-(i*3+1)*DAY,note:i?'':'Hi '+p.name.split(' ')[0]+', I would value your advice on growing in '+p.org.toLowerCase()+'.'})}}
  ['sent','conn','inc','taken'].forEach(k=>n[k]=n[k]||{});
  for(const k in n.sent)if(typeof n.sent[k]!=='object')n.sent[k]={t:NOW-2*DAY,note:''};
  for(const k in n.conn)if(typeof n.conn[k]!=='number'||n.conn[k]<1e9)n.conn[k]=NOW-7*DAY;
  return n})();
const saveN=()=>{try{localStorage.setItem(NKEY,JSON.stringify(N))}catch(e){}};

/* ---------- helpers ---------- */
const byId=id=>PEOPLE.find(p=>p.id===id);
const first=p=>p.name.split(' ')[0];
const relTxt=p=>p.rank===r-1?'one above you':p.rank<r?'above you':p.rank===r?'same as you':'below you';
const photo=(p,size,dot)=>'<span class="nw-ph" style="--rc:'+COL[p.rank]+';width:'+size+'px;height:'+size+'px">'
  +(window.TECF?'<svg viewBox="0 0 100 100" aria-hidden="true">'+TECF.face(50,50,50,p.rank,p.fi)+'</svg>':'<b>'+esc(p.name[0])+'</b>')
  +(dot?'<i class="nw-dot" title="Free this week"></i>':'')+'</span>';
const rpill=k=>'<span class="nw-rk" style="--rc:'+COL[k]+'">Rank '+k+'</span>';
const tile=k=>'<span class="nw-rt" style="--rc:'+COL[k]+'">Rank<b>'+k+'</b></span>';
const ic=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const lockI=ic('lock');
const LI='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2"/><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 0 1 4 0v4M11 10v7" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/></svg>';
const ago=t=>{const m=Math.round((Date.now()-t)/6e4);if(m<60)return m<=1?'just now':m+' min ago';const h=Math.round(m/60);if(h<24)return h+' h ago';const d=Math.round(h/24);return d===1?'yesterday':d<7?d+' days ago':d<14?'1 week ago':Math.round(d/7)+' weeks ago'};
const shared=p=>{const a=[];if(myCity&&p.city===myCity)a.push('Both from '+p.city);if(p.common)a.push(p.common+' in common');return a.join(' · ')||p.ind+' · '+p.city};

/* 1-to-1 mentors for you: ranks above you (Rank 1 meets other Rank 1 experts) */
const mentorFor=p=>p.open&&p.rank<=3;/* any member can book anyone open to 1-to-1s (Rank 1, 2 and 3 give them) */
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

/* requests to you: one from a junior (one rank below) and one from your own rank; Rank 4 gets two from Rank 4 */
const INC=(()=>{const below=r===4?[]:PEOPLE.filter(p=>p.rank===r+1).slice(0,1),same=PEOPLE.filter(p=>p.rank===r).slice(0,below.length?1:2);
  return [...same,...below].map((p,i)=>({p,t:NOW-[3,26][i]*36e5,
    msg:p.rank===r?'We are both Rank '+r+(myCity&&p.city===myCity?' and from '+p.city:'')+'. Would be good to connect and share job leads.'
     :'Hi! I am '+(p.yrs?'early in my career':'still studying')+' and want to grow in your field. Would love your tips.'}))})();
const pend=()=>INC.filter(o=>!N.inc[o.p.id]&&!N.conn[o.p.id]);
const incOf=id=>pend().find(o=>o.p.id===id);

/* buttons: free members get the upgrade popup instead */
const connBtn=p=>{if(N.conn[p.id])return '<span class="nw-state ok">'+ic('checkc')+' Connected</span>';
  if(N.sent[p.id])return '<button type="button" class="btn nw-sent" data-unsend="'+p.id+'">'+ic('clock')+' Request sent · Withdraw</button>';
  if(incOf(p.id))return FREE?'<button type="button" class="btn k" data-member>'+lockI+' Accept request</button>':'<button type="button" class="btn k" data-acc="'+p.id+'">'+ic('check')+' Accept request</button>';
  return FREE?'<button type="button" class="btn" data-member>'+lockI+' Connect</button>':'<button type="button" class="btn" data-conn="'+p.id+'">'+ic('plus')+' Connect</button>'};
const canBook=p=>mentorFor(p)&&!!slots(p)[0];
const bookBtn=(p,lbl)=>!canBook(p)?'':FREE?'<button type="button" class="btn k" data-member>'+lockI+' '+(lbl||'Ask for 1-to-1 meet')+'</button>'
  :'<button type="button" class="btn k" data-book="'+p.id+'">'+ic('calendar')+' '+(lbl||'Ask for 1-to-1 meet')+'</button>';

/* ---------- search and filters ---------- */
let q='';const F={by:'all',rank:new Set(),ind:new Set(),city:new Set(),open:false};
const BY=[['all','Everything'],['name','Name'],['id','Member ID'],['company','Company'],['skill','Skill']];
const hay=p=>({name:p.name,id:p.mid,company:p.org+' '+p.ind+' '+p.role,skill:p.skills.join(' ')}[F.by]||[p.name,p.mid,p.role,p.org,p.ind,p.city,'rank '+p.rank,p.skills.join(' ')].join(' ')).toLowerCase();
const match=p=>(!q||hay(p).includes(q))&&(!F.rank.size||F.rank.has(p.rank))&&(!F.ind.size||F.ind.has(p.ind))&&(!F.city.size||F.city.has(p.city))&&(!F.open||canBook(p));
const nFilt=()=>F.rank.size+F.ind.size+F.city.size+(F.open?1:0)+(F.by!=='all'?1:0);
const ord=p=>p.rank===r-1?0:p.rank===r?1:p.rank<r?2:3;
const recs=()=>PEOPLE.filter(match).sort((a,b)=>(!!N.conn[a.id]-!!N.conn[b.id])||(ord(a)-ord(b))||(canBook(b)-canBook(a)));
const IND=[...new Set(PEOPLE.map(p=>p.ind))],CITY=[...new Set(PEOPLE.map(p=>p.city))];

/* ---------- home ---------- */
const ring=(n,c,f)=>'<svg viewBox="0 0 62 62" aria-hidden="true"><circle cx="31" cy="31" r="26" class="nw-trk"/><circle cx="31" cy="31" r="26" fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="round" stroke-dasharray="'+(n?Math.max(f*163,10):0).toFixed(0)+' 163" transform="rotate(-90 31 31)"/><text x="31" y="38" text-anchor="middle">'+n+'</text></svg>';
const drawTiles=()=>{const c=Object.keys(N.conn).length,s=Object.keys(N.sent).length,p=pend().length;
  $('nwTiles').innerHTML=[['connections','Connections',c,'#7C3AED',c/20],['requested','Requested',s,'#FFC233',s/10],['received','Received',p,'#FF6B4A',p/4]]
   .map(t=>'<a class="nw-tile" href="#'+t[0]+'" data-go aria-label="'+t[1]+': '+t[2]+(t[0]==='received'&&p?', new':'')+'">'+ring(t[2],t[3],Math.min(1,t[4]))+'<span>'+t[1]+'</span>'+(t[0]==='received'&&p?'<i class="nw-new"></i>':'')+'</a>').join('')};

/* the free-member upgrade banner is removed; locked buttons still open the upgrade popup */
const drawFree=()=>{const el=$('nwFree');el.hidden=true;if(true)return;
  el.innerHTML='<span class="nw-fi">'+ic('star')+'</span><div><b>You can see everyone in the club.</b><p>Connecting and 1-to-1 meets come with Member'+(typeof myPriceNote==='function'?', '+esc(myPriceNote('member')):'')+'.</p></div><button type="button" class="btn b sm" data-member>'+lockI+' Unlock with Member</button>'};

const state=p=>N.conn[p.id]?'<em class="ok">'+ic('checkc')+' Connected</em>':N.sent[p.id]?'<em>'+ic('clock')+' Request sent</em>':incOf(p.id)?'<em class="hot">Wants to connect with you</em>':canBook(p)&&thisWeek(slots(p)[0].d)?'<em class="ok"><i class="nw-gd"></i> Free for a 1-to-1 this week</em>':'';
const card=p=>'<button type="button" class="nw-card" style="--rc:'+COL[p.rank]+'" data-prof="'+p.id+'">'+photo(p,52)
  +'<span class="nw-ct"><b>'+esc(p.name)+'</b><span>'+esc(p.role)+'</span><small>'+esc(p.ind)+' · '+esc(p.city)+'</small>'+state(p)+'</span>'+tile(p.rank)+'</button>';
const drawRecs=()=>{const ps=recs(),act=q||nFilt();
  $('nwRecH').textContent=act?'Results':'Recommended for you';$('nwCount').textContent=ps.length+(ps.length===1?' member':' members');
  $('nwRecs').innerHTML=ps.length?ps.map(card).join(''):'<p class="nw-empty">No one matches'+(q?' “'+esc(q)+'”':' these filters')+'. <button type="button" class="nw-link" data-clear>Clear search and filters</button></p>';
  const n=nFilt();$('nwFn').hidden=!n;$('nwFn').textContent=n;
  const chips=[...(F.by!=='all'?[['by','',BY.find(b=>b[0]===F.by)[1]+' only']]:[]),...[...F.rank].map(k=>['rank',k,'Rank '+k]),...[...F.ind].map(v=>['ind',v,v]),...[...F.city].map(v=>['city',v,v]),...(F.open?[['open','','Open to 1-to-1']]:[])];
  $('nwAct').hidden=!chips.length;$('nwAct').innerHTML=chips.map(c=>'<button type="button" class="nw-chip on" data-rm="'+c[0]+'|'+esc(c[1])+'" aria-label="Remove filter '+esc(c[2])+'">'+esc(c[2])+' ×</button>').join('')+(chips.length?'<button type="button" class="nw-link" data-clear>Clear all</button>':'')};

const drawSessions=()=>{const up=L.sessions.map((x,i)=>({x,i})).filter(o=>!o.x.done),past=L.sessions.filter(x=>x.done);
  $('nwSeS').textContent=FREE?'1-to-1 meets come with Member: 2 free sessions a year.':up.length?'Your mentor confirms the time on WhatsApp.':freeLeft()+' of your 2 free sessions left this year. Tap someone above you who is free this week.';
  $('nwSessions').innerHTML=(up.map(({x,i})=>{const p=byId(x.pid);return '<li class="nw-li">'+(p?photo(p,40):'<span class="nw-ph sm">'+ic('users')+'</span>')
     +'<div><b>'+esc(x.who)+'</b><span>'+dayF(new Date(x.date+'T12:00'))+', '+esc(x.time)+(x.mode?' · '+esc(x.mode):'')+'</span><small>'+esc(x.topic)+'</small></div>'
     +'<button type="button" class="nw-x" data-cancel="'+i+'" aria-label="Cancel session with '+esc(x.who)+'">Cancel</button></li>'}).join('')
   +past.map(x=>'<li class="nw-li past"><span class="nw-ph sm">'+ic('checkc')+'</span><div><b>'+esc(x.who)+'</b><span>Done · '+dayF(new Date(x.date+'T12:00'))+'</span><small>'+esc(x.topic)+'</small></div></li>').join(''))};

/* ---------- Connections · Requested · Received ---------- */
const empty=(t,m)=>'<div class="nw-empty">'+'<b>'+t+'</b><p>'+m+'</p><button type="button" class="btn k" data-home>Find people to connect with</button></div>';
const drawConn=()=>{const cs=PEOPLE.filter(p=>N.conn[p.id]).sort((a,b)=>N.conn[b.id]-N.conn[a.id]);
  if(!cs.length)return empty('No connections yet','Start with people one rank above you. They have been where you want to go.');
  const ab=cs.filter(p=>p.rank<r),sa=cs.filter(p=>p.rank===r),be=cs.filter(p=>p.rank>r);
  const ban=!ab.length?'':FREE?'<div class="nw-ban"><div><b>Learn from '+ab.length+(ab.length>1?' people':' person')+' above you</b><small>1-to-1 meets come with Member</small></div><button type="button" class="btn y" data-member>'+lockI+' Unlock</button></div>'
   :'<div class="nw-ban"><div><b>Learn from '+ab.length+(ab.length>1?' people':' person')+' above you</b><small>'+(freeLeft()?freeLeft()+' of your 2 free 1-to-1 sessions left this year':'₹500 a session, from your wallet or UPI')+'</small></div><button type="button" class="btn y" data-bookany>'+ic('calendar')+' Book</button></div>';
  const strip=(t,ps,k)=>!ps.length?'':'<section class="nw-strip"><div class="nw-sh"><h3>'+t+' · '+ps.length+'</h3>'+(ps.length>4?'<button type="button" class="nw-link" data-all="'+k+'" aria-expanded="false">See all</button>':'')+'</div>'
   +'<div class="nw-row" id="nwRow-'+k+'">'+ps.map(p=>'<button type="button" class="nw-ab" data-prof="'+p.id+'">'+photo(p,58,canBook(p)&&thisWeek(slots(p)[0].d))+'<b>'+esc(first(p))+'</b><small>Rank '+p.rank+'</small></button>').join('')+'</div></section>';
  return ban+strip('Above you',ab,'ab')+strip('Same rank',sa,'sa')+strip('Below you',be,'be')
   +'<p class="mute nw-foot">Tap someone to see their profile and LinkedIn.</p>'};
const drawReq=()=>{const ss=Object.keys(N.sent).map(id=>({p:byId(id),x:N.sent[id]})).filter(o=>o.p).sort((a,b)=>b.x.t-a.x.t);
  if(!ss.length)return empty('No requests waiting','Requests you send show here until the other person replies.');
  return ss.map(({p,x})=>'<article class="nw-rq" style="--rc:'+COL[p.rank]+'"><div class="nw-rq-h"><button type="button" class="nw-pbtn" data-prof="'+p.id+'" aria-label="See '+esc(p.name)+'’s profile">'+photo(p,46)+'</button><div><div class="nw-nm"><button type="button" class="nw-name" data-prof="'+p.id+'">'+esc(p.name)+'</button>'+rpill(p.rank)+'</div><small class="mute">Sent '+ago(x.t)+'</small></div></div>'
   +(x.note?'<div class="nw-mynote"><b>Your note</b>'+esc(x.note)+'</div>':'<p class="nw-nonote">Sent without a note</p>')
   +'<div class="nw-acts">'+bookBtn(p,'Book 1-to-1')+'<button type="button" class="btn g" data-unsend="'+p.id+'">Withdraw</button></div></article>').join('')
   +'<p class="mute nw-foot">Requests expire after 14 days with no reply.</p>'};
const drawRec=()=>{const ps=pend();
  if(!ps.length)return '<div class="nw-empty"><b>You’re all caught up</b><p>When someone asks to connect with you, it shows here and in your notifications.</p><button type="button" class="btn k" data-home>Find people to connect with</button></div>';
  return ps.map(({p,t,msg})=>'<article class="nw-rc" style="--rc:'+COL[p.rank]+'"><div class="nw-rq-h"><button type="button" class="nw-pbtn" data-prof="'+p.id+'" aria-label="See '+esc(p.name)+'’s profile">'+photo(p,50)+'</button><div><button type="button" class="nw-name" data-prof="'+p.id+'">'+esc(p.name)+'</button><span>'+esc(p.role)+'</span><small class="mute">'+ago(t)+'</small></div>'+tile(p.rank)+'</div>'
   +'<p class="nw-note">'+esc(msg)+'</p><p class="nw-shared">'+ic('users')+' '+esc(shared(p))+'</p>'
   +'<div class="nw-acts"><button type="button" class="btn" data-dec="'+p.id+'">Ignore</button>'+(FREE?'<button type="button" class="btn k" data-member>'+lockI+' Accept</button>':'<button type="button" class="btn k" data-acc="'+p.id+'">'+ic('check')+' Accept</button>')+'</div></article>').join('')
   +'<p class="mute nw-foot">If you ignore a request, the sender is not told.</p>'};
const SUB={connections:['Connections',drawConn],requested:['Requested',drawReq],received:['Received',drawRec]};
const view=()=>{const v=location.hash.slice(1);return SUB[v]?v:''};
let fromHome=false;
const draw=()=>{const v=view();$('nwHome').hidden=!!v;$('nwSub').hidden=!v;
  if(v){const n={connections:Object.keys(N.conn).length,requested:Object.keys(N.sent).length,received:pend().length}[v];
    $('nwSubT').innerHTML=SUB[v][0]+' <span class="mute">'+n+'</span>';$('nwSubB').innerHTML=SUB[v][1]();document.title=SUB[v][0]+' · Grow network · Top Engineers Club'}
  else{drawFree();drawTiles();drawRecs();drawSessions();document.title='Grow network · Top Engineers Club'}};
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});
$('nwBack').addEventListener('click',()=>{if(fromHome)history.back();else{history.replaceState(null,'',location.pathname+location.search);draw()}});

/* ---------- profile ---------- */
const npD=$('npD'),nbD=$('nbD'),ncD=$('ncD'),nfD=$('nfD');
const openD=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
const openProf=id=>{const p=byId(id);if(!p)return;const s=canBook(p)?slots(p):[],c=!!N.conn[p.id];
  $('npBody').innerHTML='<div class="nw-prof" style="--rc:'+COL[p.rank]+'">'
   +'<div class="nw-hero">'+photo(p,88)+'<div><h3 id="npT">'+esc(p.name)+'</h3><p>'+esc(p.role)+'</p><span class="nw-relp">Rank '+p.rank+' · '+relTxt(p)+'</span></div></div>'
   +'<p class="nw-loc">'+ic('pin')+' '+esc(p.city)+' · '+esc(p.ind)+(p.yrs?' · '+p.yrs+(p.yrs>1?' yrs':' yr'):'')+'</p>'
   +'<button type="button" class="nw-id" data-copy="'+p.mid+'" aria-label="Copy member ID '+p.mid+'">'+ic('idcard')+' ID '+p.mid+' '+ic('clip')+'</button>'
   +'<div class="nw-nums"><div><b>'+p.conns+'</b><span>connections</span></div><div><b>'+p.given+'</b><span>1-to-1s given</span></div><div><b>'+p.common+'</b><span>in common</span></div></div>'
   +'<div class="nw-box"><b>About</b><p>'+esc(p.about)+'</p><ul class="nw-tags">'+p.skills.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ul></div>'
   +(s.length?'<div class="nw-box nw-av"><span class="nw-live" aria-hidden="true"></span><div><b>Open to 1-to-1 meets</b><small>Next free: '+s.map(x=>dayF(x.d)+', '+x.time).join(' · ')+' · video or in person</small></div></div>':'')
   +(c?'<a class="nw-lin" href="'+esc(p.li)+'" target="_blank" rel="noopener">'+LI+' <span><b>LinkedIn profile</b><small>You’re connected, so you can see it</small></span>'+ic('ext')+'</a>'
      :'<p class="nw-lin off">'+lockI+' <span><b>LinkedIn profile</b><small>'+(N.sent[p.id]?'Shows once '+esc(first(p))+' accepts your request':'Shows once you’re both connected')+'</small></span></p>')
   +'<div class="nw-acts">'+connBtn(p)+bookBtn(p)+'</div></div>';
  if(!npD.open)openD(npD)};

/* ---------- connect, with an optional note ---------- */
let connFor=null;
const openConn=id=>{const p=byId(id);if(!p)return;connFor=p;
  $('ncWho').innerHTML=photo(p,52)+'<div><b>'+esc(p.name)+'</b>'+rpill(p.rank)+'<span>'+esc(p.role)+'</span></div>';
  $('ncT').textContent='Send a request to '+first(p);$('ncNote').value='';if(npD.open)npD.close();openD(ncD);setTimeout(()=>$('ncNote').focus(),50)};
$('ncF').addEventListener('submit',e=>{e.preventDefault();const p=connFor;if(!p)return;
  N.sent[p.id]={t:Date.now(),note:$('ncNote').value.trim()};saveN();ncD.close();draw();
  toast('Request sent to '+first(p)+'. We’ll tell you when they accept.');note('users','Request sent to '+p.name,'We’ll tell you when they accept.')});
$('ncX').addEventListener('click',()=>ncD.close());

/* ---------- filter sheet ---------- */
const chipG=(t,k,list,lbl,multi)=>'<fieldset><legend>'+t+'</legend><div class="nw-chips">'+list.map(v=>{const on=multi?F[k].has(v):F[k]===v;return '<button type="button" class="nw-chip'+(on?' on':'')+'" aria-pressed="'+on+'" data-fk="'+k+'" data-fv="'+esc(v)+'">'+lbl(v)+'</button>'}).join('')+'</div></fieldset>';
const drawSheet=()=>{$('nfBody').innerHTML='<label class="nw-search in">'+ic('search')+'<span class="sr">Search members</span><input id="nfQ" type="search" placeholder="Type a name, ID, company or skill" value="'+esc(q)+'" autocomplete="off"></label>'
   +chipG('Search by','by',BY.map(b=>b[0]),v=>BY.find(b=>b[0]===v)[1],false)
   +chipG('Rank','rank',[1,2,3,4],k=>'<i class="nw-cd" style="--rc:'+COL[k]+'"></i>Rank '+k+(k===r?' · you':k===r-1?' · above you':''),true)
   +chipG('Industry','ind',IND,v=>esc(v),true)+chipG('City','city',CITY,v=>esc(v),true)
   +'<label class="nw-tog"><input type="checkbox" id="nfOpen"'+(F.open?' checked':'')+'> <span><b>Open to 1-to-1 meets</b><small>Only people you can book now</small></span></label>';
  const n=PEOPLE.filter(match).length;$('nfGo').textContent='Show '+n+(n===1?' member':' members');
  $('nfQ').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();$('nwQ').value=e.target.value;const n=PEOPLE.filter(match).length;$('nfGo').textContent='Show '+n+(n===1?' member':' members');drawRecs()});
  $('nfOpen').addEventListener('change',e=>{F.open=e.target.checked;drawSheet();drawRecs()})};
$('nwFb').addEventListener('click',()=>{drawSheet();openD(nfD)});
$('nfGo').addEventListener('click',()=>nfD.close());
const clearAll=()=>{q='';$('nwQ').value='';F.by='all';F.open=false;['rank','ind','city'].forEach(k=>F[k].clear());if(nfD.open)drawSheet();drawRecs()};
nfD.addEventListener('click',e=>{if(e.target===nfD)return nfD.close();const b=e.target.closest('button');if(!b)return;
  if(b.hasAttribute('data-clear'))return clearAll();
  const k=b.dataset.fk;if(!k)return;let v=b.dataset.fv;if(k==='rank')v=+v;
  if(k==='by')F.by=v;else F[k].has(v)?F[k].delete(v):F[k].add(v);drawSheet();drawRecs()});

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
  if(nbD.open)nbD.close();draw();
  note('calendar','1-to-1 requested with '+p.name,dayF(new Date(iso+'T12:00'))+', '+time+' · '+mode+(paidBy==='wallet'?' · ₹500 paid from your wallet':paidBy==='gateway'?' · ₹500 paid':' · free session'));
  done('Session requested','Your request has gone to '+p.name+' for '+dayF(new Date(iso+'T12:00'))+', '+time+'.',[p.name.split(' ')[0]+' confirms the time with you on WhatsApp','We remind you one day before',wasFree?'This uses 1 of your 2 free sessions':paidBy==='wallet'?'₹500 was paid from your wallet. Balance now '+rupee(walletBalance(wallet(ACCT))):'₹500 was paid. If they can’t make it, you get it back in your wallet'])});
$('nbX').addEventListener('click',()=>nbD.close());$('npX').addEventListener('click',()=>npD.close());
[nbD,npD].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

$('nbX').addEventListener('click',()=>nbD.close());$('npX').addEventListener('click',()=>npD.close());
[nbD,npD,ncD].forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));

/* ---------- clicks ---------- */
document.getElementById('v-network').addEventListener('click',handle);npD.addEventListener('click',handle);
function handle(e){if(e.target.closest('[data-go]')){fromHome=true;return}
  const b=e.target.closest('button');if(!b||b.hasAttribute('data-member'))return;const d=b.dataset;
  if(d.prof)return openProf(d.prof);
  if(d.book)return openBooking(d.book);
  if(d.conn)return openConn(d.conn);
  if(d.copy){try{navigator.clipboard.writeText(d.copy)}catch(x){}return toast('Member ID '+d.copy+' copied.')}
  if('home' in d){if(fromHome)history.back();else{history.replaceState(null,'',location.pathname+location.search);draw()}return}
  if('clear' in d)return clearAll();
  if(d.rm){const [k,v]=d.rm.split('|');if(k==='by')F.by='all';else if(k==='open')F.open=false;else F[k].delete(k==='rank'?+v:v);return drawRecs()}
  if(d.all){const row=$('nwRow-'+d.all),on=row.classList.toggle('all');b.textContent=on?'Show less':'See all';b.setAttribute('aria-expanded',on);return}
  if('bookany' in d){const p=PEOPLE.filter(x=>N.conn[x.id]&&x.rank<r&&canBook(x)).sort((a,b)=>slots(a)[0].d-slots(b)[0].d)[0];
    return p?openBooking(p.id):toast('No one above you has a free hour this month. Try again next week.')}
  if(d.unsend){const p=byId(d.unsend);delete N.sent[p.id];saveN();draw();if(npD.open)openProf(p.id);toast('Request to '+first(p)+' withdrawn.');return}
  if(d.cancel){const x=L.sessions[+d.cancel];if(!x)return;L.sessions.splice(+d.cancel,1);saveL();
    const p=byId(x.pid);if(p&&N.taken[p.id]){const k=slotIdx(p,x.date,x.time);N.taken[p.id]=N.taken[p.id].filter(v=>v!==k);saveN()}
    draw();if(x.paid)walletAdd(ACCT,'in',500,'Refund: 1-to-1 with '+x.who);toast('Session with '+x.who.split(' ')[0]+' cancelled. '+(x.paid?'₹500 is back in your wallet.':'Your free session is back.'));return}
  if(d.acc){const p=byId(d.acc);N.inc[p.id]='yes';N.conn[p.id]=Date.now();saveN();draw();if(npD.open)openProf(p.id);
    toast('You and '+first(p)+' are connected. Their LinkedIn is on their profile now.');note('checkc','You’re connected with '+p.name,'You can now see each other’s LinkedIn. Say hello!');return}
  if(d.dec){const p=byId(d.dec);N.inc[p.id]='no';saveN();draw();if(npD.open)npD.close();toast('Request ignored. '+first(p)+' isn’t told.');return}}
$('nwQ').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();drawRecs()});

draw();
}
}
