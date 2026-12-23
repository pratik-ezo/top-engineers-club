/* Earn page (earn.html): your plan's end date, requests from juniors, your classes, the Mentor badge,
   shared jobs, and the wallet with invites and history (#wallet scrolls to it).
   Moved out of the dashboard (onboarding.js); the dashboard's old #earn and #wallet links forward here. Needs site.js first. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const REQUESTS={
 1:[['AP','Anita, Rank 2','Wants guidance on moving into a delivery head role'],['NJ','Neha, Rank 2','Asks for a talk on hiring data teams']],
 2:[['PS','Priya, Rank 3','Wants help preparing for PMP'],['KT','Kunal, Rank 3','Asks for a referral at an IT services company']],
 3:[['RM','Rohan, Rank 4','Wants a mock interview for a data analyst internship'],['SN','Sneha, Rank 4','Asks for help with SQL basics']]
};
const CLASSES={1:[['Masterclass: leading a plant team','10 Jan · Online','12 seats booked']],2:[['PMP prep: weekend batch','11 Jan · Mulund West','8 seats booked']],3:[['SQL for beginners','18 Jan · Online','5 seats booked']]};
let r=+new URLSearchParams(location.search).get('rank');
if(!(r>=1&&r<=4)){try{r=+localStorage.getItem('tec-rank')}catch(e){}}
const FREE=isFree();
if(FREE){const qr=quizRankGet();if(qr)r=qr}
if(!(r>=1&&r<=4))r=FREE?4:3;
try{localStorage.setItem('tec-rank',r)}catch(e){}
const down=r+1;
const okD=document.getElementById('okD');
const done=(t,m,list)=>{document.getElementById('okT').textContent=t;document.getElementById('okM').textContent=m;document.getElementById('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');try{okD.showModal()}catch(e){okD.setAttribute('open','')}document.getElementById('okX').focus()};
document.getElementById('okX').addEventListener('click',()=>okD.close());
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2600)};
const avatar=(ini,col)=>'<span class="av" style="background:'+col+'">'+esc(ini)+'</span>';

const isMe=!!new URLSearchParams(location.search).get('me');const ACCT=isMe?'me':String(r);
const pfAll=(()=>{try{return JSON.parse(localStorage.getItem('tec-profile-'+ACCT))||{}}catch(e){return{}}})();
/* membership year: sample members joined in March; a new member's year starts when they finished setup */
const START=isMe&&pfAll.profile&&pfAll.profile.club&&pfAll.profile.club.approvedAt?new Date(pfAll.profile.club.approvedAt):isMe?new Date():new Date(2026,2,10);
const nx=new Date(START);nx.setFullYear(nx.getFullYear()+1);
/* your name, for reviews you sign as a Rank 1 expert */
const me={name:(()=>{try{const pf=JSON.parse(localStorage.getItem('tec-profile-'+ACCT))||{};if(pf.name)return [pf.name,pf.last].filter(Boolean).join(' ')}catch(e){}
  const ex=isMe&&typeof exGet==='function'?exGet():null;return (ex&&ex.name)||(isMe?'':{1:'Rajesh Kulkarni',2:'Anita Patil',3:'Priya Shah',4:'Rohan More'}[r])})()};
/* membership end date, shown at the top of Earn */
{const el=$('memExp');if(el){let plan='member';try{plan=(JSON.parse(localStorage.getItem(ACCT==='me'?'tec-onboard':'tec-onboard-'+ACCT))||{}).plan||'member'}catch(e){}
 const ic=n=>'<span class="mic" aria-hidden="true"><svg class="i"><use href="assets/icons.svg#'+n+'"/></svg></span>';
 if(FREE)el.innerHTML=ic('star')+'<div class="mtx"><b>Free plan · no expiry</b><p>With Member you can earn and mentor, and the plan price goes into your wallet to spend on courses and 1-to-1s.</p></div><a class="btn b sm" href="plans.html">See plans</a>';
 else{const days=Math.ceil((nx-new Date())/864e5),used=Math.min(100,Math.max(0,Math.round((new Date()-START)/(nx-START)*100))),nm=plan==='mentor'?'Mentor':'Member';
  el.classList.toggle('soon',days<=30);
  el.innerHTML=ic('calendar')+'<div class="mtx"><b>'+nm+' plan · valid till '+nx.toLocaleDateString('en-IN',{day:'numeric',month:'long',year:'numeric'})+'</b><p>'+(days>0?days+' day'+(days===1?'':'s')+' left. ':'Your plan has ended. ')+(days<=30?'Renew now to keep your rank group and 1-to-1s.':'We’ll remind you on WhatsApp a month before it ends.')+'</p><div class="mbar" aria-hidden="true"><i style="width:'+used+'%"></i></div></div>'
   +'<a class="btn sm" href="https://wa.me/'+SUPPORT_WA+'?text='+encodeURIComponent('Hi, I would like to renew my '+nm+' plan.')+'" target="_blank" rel="noopener">Renew</a>'}}}
/* earn */
let classes=(CLASSES[r]||[]).slice();
const drawEarn=()=>{
  if(r===4){$('eT').textContent='Earn by helping juniors';$('eS').textContent='Unlocks at Rank 3.';$('offerBtn').hidden=true;
    $('eBody').innerHTML='<div class="lock"><b><svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg> Earning starts at Rank 3</b><p>After 1 year of full-time work, you can teach paid classes and give paid 1-to-1 guidance to students.</p><p class="mute" style="font-size:14px">For now: connect with Rank 3 seniors, practise interviews and apply for jobs below.</p></div>';return}
  $('eT').textContent=r===1?'Help Rank 2 and earn':'Help Rank '+down+' and earn';
  $('eS').textContent='Requests from juniors one rank below you.';
  const req=REQUESTS[r].filter(q=>!q.done);
  $('eBody').innerHTML='<ul class="list" id="rq">'+(req.length?req.map((q,i)=>'<li class="item">'+avatar(q[0],COL[r===1?2:down])+'<div class="tx"><b>'+esc(q[1])+'</b><span>'+esc(q[2])+'</span></div><div class="acts"><button type="button" class="btn b sm" data-acc="'+REQUESTS[r].indexOf(q)+'">Accept</button><button type="button" class="btn sm" data-dec="'+REQUESTS[r].indexOf(q)+'">Not now</button></div></li>').join(''):'<li class="empty">No new requests right now.</li>')+'</ul>'
   +'<h3 style="font-size:17px;margin-top:22px">Your classes</h3><ul class="list">'+(classes.length?classes.map(c=>'<li class="item"><span class="dt" style="background:var(--blue-soft);color:var(--blue)"><b>₹</b><span>paid</span></span><div class="tx"><b>'+esc(c[0])+'</b><span>'+esc(c[1])+' · '+esc(c[2])+'</span></div></li>').join(''):'<li class="empty">No classes yet. Tap “Offer a class” to add one.</li>')+'</ul>'};
drawEarn();
$('eBody').addEventListener('click',e=>{const a=e.target.closest('[data-acc]'),d=e.target.closest('[data-dec]');
  if(a){const q=REQUESTS[r][+a.dataset.acc];q.done=1;drawEarn();toast('Accepted. We’ll connect you with '+q[1].split(',')[0]+' on WhatsApp.')}
  if(d){const q=REQUESTS[r][+d.dataset.dec];q.done=1;drawEarn();toast('Okay. We’ll let '+q[1].split(',')[0]+' know you’re busy right now.')}});

/* offer a class */
const dlg=$('dlg');
$('offerBtn').addEventListener('click',()=>{$('dS').textContent='Teach members at Rank '+(r===1?2:down)+'. They book and pay through the club.';$('of').reset();['cT','cD','cF'].forEach(i=>$('e-'+i).textContent='');try{dlg.showModal()}catch(e){dlg.setAttribute('open','')}});
$('dX').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
$('of').addEventListener('submit',e=>{e.preventDefault();let ok=true;const bad=(i,m)=>{$('e-'+i).textContent=m;ok=false};
  const t=$('cT').value.trim(),dv=$('cD').value,f=$('cF').value;
  if(t.length<3)bad('cT','Add a short title');
  if(!dv)bad('cD','Pick a date');else if(new Date(dv+'T23:59')<new Date())bad('cD','Pick a date in the future');
  if(f===''||+f<0)bad('cF','Enter a fee (0 if free)');
  if(!ok)return;
  const dd=new Date(dv+'T12:00').toLocaleDateString('en-IN',{day:'numeric',month:'short'});
  classes.unshift([t,dd+' · ₹'+(+f).toLocaleString('en-IN')+' per student','0 seats booked']);dlg.close();drawEarn();done('Class added','“'+t+'” is now listed for Rank '+(r===1?2:down)+' members.',['Members book seats from their dashboard','You see bookings under Your classes','You get paid after the class']);});

/* jobs you shared */
{const p=isMe?'me=1':'rank='+r;$('shareLink').href='jobs.html?'+p+'&share=1';
 let sj=[];try{sj=JSON.parse(localStorage.getItem('tec-jobs'))||[]}catch(e){}
 const mine=sj.filter(j=>j.acct===ACCT);
 $('myJobs').innerHTML=mine.length?mine.map(j=>'<li class="item"><div class="tx"><b>'+esc(j.title)+'</b><span>'+esc(j.company)+' · '+esc(j.loc)+' · for Rank '+j.ranks.join(', ')+(j.ref?' · you can refer':'')+'</span></div><div class="acts"><a class="btn sm" href="jobs.html?'+p+'">View</a></div></li>').join('')
   :'<li class="empty">You haven’t shared a job yet. Members at every rank can share openings.</li>'}

const MKEY=k=>'tec-mentor-'+k;
const getM=k=>{try{return JSON.parse(localStorage.getItem(MKEY(k)))}catch(e){return null}};
const putM=(k,v)=>{try{localStorage.setItem(MKEY(k),JSON.stringify(v))}catch(e){}};
/* ---------- earn: Mentor badge (10 hours of recorded 1-to-1 mentoring, reviewed by a Rank 1 expert) ---------- */
const NEED=10;
const SEEDM={
 2:{sessions:[{who:'Priya Shah (Rank 3)',date:'2026-05-14',hrs:2,rec:'https://example.com/rec/1'},{who:'Kunal Thakur (Rank 3)',date:'2026-06-22',hrs:1.5,rec:'https://example.com/rec/2'},{who:'Heena Mistry (Rank 3)',date:'2026-07-30',hrs:2,rec:'https://example.com/rec/3'},{who:'Priya Shah (Rank 3)',date:'2026-09-03',hrs:2,rec:'https://example.com/rec/4'},{who:'Kunal Thakur (Rank 3)',date:'2026-10-18',hrs:1.5,rec:'https://example.com/rec/5'},{who:'Heena Mistry (Rank 3)',date:'2026-11-20',hrs:1.5,rec:'https://example.com/rec/6'}],status:'review',submittedAt:'2026-12-02'},
 3:{sessions:[{who:'Rohan More (Rank 4)',date:'2026-06-11',hrs:2,rec:'https://example.com/rec/7'},{who:'Sneha Nair (Rank 4)',date:'2026-08-02',hrs:1.5,rec:'https://example.com/rec/8'},{who:'Aditya Rao (Rank 4)',date:'2026-09-27',hrs:1,rec:'https://example.com/rec/9'},{who:'Rohan More (Rank 4)',date:'2026-11-15',hrs:2,rec:'https://example.com/rec/10'}],status:'none'}};
let M=getM(ACCT);if(!M){M=!isMe&&SEEDM[r]?JSON.parse(JSON.stringify(SEEDM[r])):{sessions:[],status:'none'};putM(ACCT,M)}
const hrs=x=>x.sessions.reduce((a,b)=>a+(+b.hrs||0),0);
const fd=d=>new Date(d+'T12:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const ring=(v,max)=>{const p=Math.min(1,v/max),C=2*Math.PI*34;return '<svg class="mb-ring" viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="34" fill="none" stroke="#EEE9DD" stroke-width="10"/><circle cx="42" cy="42" r="34" fill="none" stroke="#2457D6" stroke-width="10" stroke-dasharray="'+(C*p)+' '+C+'" transform="rotate(-90 42 42)" stroke-linecap="round"/><text x="42" y="42" text-anchor="middle" dominant-baseline="central" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="17">'+Math.round(p*100)+'%</text></svg>'};
/* Rank 1 experts review other members' recordings */
const SAMPLE_REVIEWS=[{acct:'s1',name:'Vikram Desai',rank:2,sessions:[{who:'Kunal Thakur (Rank 3)',date:'2026-04-10',hrs:2,rec:'https://example.com/rec/11'},{who:'Pooja Shetty (Rank 3)',date:'2026-06-05',hrs:2,rec:'https://example.com/rec/12'},{who:'Kunal Thakur (Rank 3)',date:'2026-08-14',hrs:2,rec:'https://example.com/rec/13'},{who:'Pooja Shetty (Rank 3)',date:'2026-10-01',hrs:2.5,rec:'https://example.com/rec/14'},{who:'Heena Mistry (Rank 3)',date:'2026-11-12',hrs:1.5,rec:'https://example.com/rec/15'}],submittedAt:'2026-11-28',sample:true}];
const NAMES={2:'Anita Patil',3:'Priya Shah',4:'Rohan More',me:'New member'};
const reviews=()=>{const out=[];['2','3','4','me'].forEach(a=>{let m=getM(a);if(!m&&SEEDM[a]){m=JSON.parse(JSON.stringify(SEEDM[a]));putM(a,m)}if(m&&m.status==='review'){let nm=NAMES[a];try{const p=JSON.parse(localStorage.getItem('tec-profile-'+a));if(p&&p.name)nm=[p.name,p.last].filter(Boolean).join(' ')}catch(e){}out.push({acct:a,name:nm,rank:a==='me'?'—':+a,sessions:m.sessions,submittedAt:m.submittedAt})}});
  let done=[];try{done=JSON.parse(localStorage.getItem('tec-reviewed-samples'))||[]}catch(e){}
  return out.concat(SAMPLE_REVIEWS.filter(x=>!done.includes(x.acct)))};
const drawMentor=()=>{const box=$('mentor');
  if(r===4){box.innerHTML='<div class="ph"><div><h2><svg class="i" aria-hidden="true"><use href="assets/icons.svg#medal"/></svg> Mentor badge</h2><p class="mute">Unlocks at Rank 3.</p></div></div><div class="lock"><b><svg class="i" aria-hidden="true"><use href="assets/icons.svg#lock"/></svg> Mentor after your first year of work</b><p>From Rank 3, give 10 hours of recorded 1-to-1 mentoring to juniors. A Rank 1 expert reviews them, and you get the Mentor badge on your profile photo.</p></div>';return}
  if(r===1){const R=reviews();
    box.innerHTML='<div class="ph"><div><h2><svg class="i" aria-hidden="true"><use href="assets/icons.svg#medal"/></svg> Review Mentor badges</h2><p class="mute">As a Rank 1 expert, you check members’ 10 hours of recorded mentoring.</p></div></div>'
     +(R.length?R.map(x=>'<div class="rev"><p><b>'+esc(x.name)+'</b> · Rank '+x.rank+' · '+hrs(x).toFixed(1)+' hours in '+x.sessions.length+' sessions'+(x.sample?' · <span class="status-chip" style="background:#EEE9DD">sample</span>':'')+'</p>'
        +'<ul class="sess">'+x.sessions.map(z=>'<li><span class="h">'+z.hrs+'h</span><span class="t">'+fd(z.date)+' · '+esc(z.who)+'</span><a href="'+esc(z.rec)+'" target="_blank" rel="noopener"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#play"/></svg> Recording</a></li>').join('')+'</ul>'
        +'<div class="acts"><button type="button" class="btn b sm" data-appr="'+x.acct+'">✓ Give Mentor badge</button><button type="button" class="btn sm" data-chg="'+x.acct+'">Ask for changes</button></div></div>').join('')
      :'<p class="empty">No Mentor badge reviews waiting.</p>');
    return}
  const h=hrs(M),left=Math.max(0,NEED-h);
  const st=M.status==='approved'?'<div class="badge-on"><span class="medal"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#medal"/></svg></span><div><p style="font:700 20px Space Grotesk,sans-serif">You’re a certified Mentor</p><p style="font-size:14px">A Rank 1 expert approved your '+h.toFixed(1)+' hours. The Mentor badge now shows on your profile photo.</p></div></div>'
    :M.status==='review'?'<div class="next"><p class="k"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#clock"/></svg> Under review</p><p>A Rank 1 expert is watching your recordings. Sent on '+fd(M.submittedAt)+'.</p></div>'
    :M.status==='changes'?'<div class="next" style="background:#FFE3DD"><p class="k"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#edit"/></svg> Changes asked</p><p>'+esc(M.note||'Please add clearer recordings and send again.')+'</p></div>'
    :h>=NEED?'<div class="next"><p class="k"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#checkc"/></svg> 10 hours done</p><p>Send your recordings to a Rank 1 expert for review.</p><button type="button" class="btn sm b" id="mSend">Send for review</button></div>'
    :'<div class="next"><p class="k"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#clock"/></svg> '+left.toFixed(1)+' hours to go</p><p>Keep mentoring Rank '+down+' members. Log each session with its recording.</p></div>';
  $('mentor').innerHTML='<div class="ph"><div><h2><svg class="i" aria-hidden="true"><use href="assets/icons.svg#medal"/></svg> Mentor badge</h2><p class="mute">Give 10 hours of 1-to-1 mentoring. A Rank 1 expert reviews the recordings, then the badge shows on your profile photo.</p></div>'+(M.status==='approved'||M.status==='review'?'':'<button type="button" class="btn b sm" id="mLog">+ Log a session</button>')+'</div>'
   +'<div class="mb-prog">'+ring(h,NEED)+'<div><b>'+h.toFixed(1)+' of '+NEED+' hours</b><br><span style="font-size:13px;font-weight:600">of recorded 1-to-1 mentoring</span></div></div>'
   +'<ol class="mb-steps"><li><span class="n '+(h>=NEED?'ok':'')+'">1</span>Mentor juniors 1-to-1 for 10 hours, recording each session</li><li><span class="n '+(M.status==='review'||M.status==='approved'?'ok':'')+'">2</span>Send the recordings for review</li><li><span class="n '+(M.status==='approved'?'ok':'')+'">3</span>A Rank 1 expert approves, and you get the Mentor badge</li></ol>'
   +st+(M.sessions.length?'<ul class="sess">'+M.sessions.map(z=>'<li><span class="h">'+z.hrs+'h</span><span class="t">'+fd(z.date)+' · '+esc(z.who)+'</span><a href="'+esc(z.rec)+'" target="_blank" rel="noopener"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#play"/></svg> Recording</a></li>').join('')+'</ul>':'<p class="empty">No sessions logged yet.</p>')};
drawMentor();
$('mentor').addEventListener('click',e=>{const t=e.target;
  if(t.id==='mLog'){$('lgF').reset();['lgWho','lgDate','lgRec'].forEach(i=>$('e-'+i).textContent='');$('lgDate').max=new Date().toISOString().slice(0,10);try{$('logD').showModal()}catch(x){$('logD').setAttribute('open','')}}
  if(t.id==='mSend'){M.status='review';M.submittedAt=new Date().toISOString().slice(0,10);putM(ACCT,M);drawMentor();toast('Sent! A Rank 1 expert will review your recordings.')}
  const ap=t.closest('[data-appr]'),ch=t.closest('[data-chg]');
  const finish=(a,status,msg)=>{if(/^s\d/.test(a)){let d=[];try{d=JSON.parse(localStorage.getItem('tec-reviewed-samples'))||[]}catch(x){}d.push(a);try{localStorage.setItem('tec-reviewed-samples',JSON.stringify(d))}catch(x){}}
    else{const m=getM(a);m.status=status;m.reviewedAt=new Date().toISOString().slice(0,10);m.reviewer=me.name;if(status==='changes')m.note='Please add a recording where the junior’s goal and your advice are clear, then send again.';putM(a,m)}
    drawMentor();toast(msg)};
  if(ap)finish(ap.dataset.appr,'approved','Mentor badge given. It now shows on their profile photo.');
  if(ch)finish(ch.dataset.chg,'changes','We’ve asked them to improve their recordings.')});
$('lgX').addEventListener('click',()=>$('logD').close());$('logD').addEventListener('click',e=>{if(e.target===$('logD'))$('logD').close()});
$('lgF').addEventListener('submit',e=>{e.preventDefault();let ok=true;const bad=(i,m)=>{$('e-'+i).textContent=m;ok=false};['lgWho','lgDate','lgRec'].forEach(i=>$('e-'+i).textContent='');
  if($('lgWho').value.trim().length<2)bad('lgWho','Add the junior’s name');
  const d=$('lgDate').value;if(!d)bad('lgDate','Pick the date');else if(new Date(d+'T00:00')>new Date())bad('lgDate','Can’t be in the future');
  if(!/^https?:\/\/\S+\.\S+/.test($('lgRec').value.trim()))bad('lgRec','Paste the full recording link, starting with https://');
  if(!ok)return;
  M.sessions.push({who:$('lgWho').value.trim()+' (Rank '+down+')',date:d,hrs:+$('lgHrs').value,rec:$('lgRec').value.trim()});if(M.status==='changes')M.status='none';
  putM(ACCT,M);$('logD').close();drawMentor();toast('Session added. '+Math.max(0,NEED-hrs(M)).toFixed(1)+' hours to go.')});

const fmt=d=>d.toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
/* ---------- wallet and referrals ---------- */
{let wf='';const W=()=>wallet(ACCT);
 const code=refCode(ACCT),link=new URL('index.html?ref='+code,location.href).href;
 $('rCode').textContent=code;$('rLink').textContent=link;
 $('rWa').href='https://wa.me/?text='+encodeURIComponent('Join me in Top Engineers Club: engineers helping each other grow. In the AI era, your network is your net worth. Use my code '+code+' to get '+rupee(CLUB.REF_DISCOUNT)+' off your first year: '+link);
 const cp=async(t,b)=>{let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){}const o=b.textContent;b.textContent=ok?'Copied ✓':'Select it';setTimeout(()=>b.textContent=o,1500)};
 $('rCopy').addEventListener('click',e=>cp(code,e.currentTarget));$('rCopyL').addEventListener('click',e=>cp(link,e.currentTarget));
 const drawW=()=>{const w=W(),bal=walletBalance(w),yr=String(new Date().getFullYear());
  const inY=w.tx.filter(t=>t.dir==='in'&&t.date.startsWith(yr)).reduce((a,t)=>a+t.amt,0),outY=w.tx.filter(t=>t.dir==='out'&&t.status!=='failed'&&t.date.startsWith(yr)).reduce((a,t)=>a+t.amt,0);
  const cr=walletCreditLeft(w);
  $('wBal').textContent=rupee(bal);$('wSub').textContent=(cr?'Includes '+rupee(cr)+' plan credit for courses and 1-to-1s. ':'')+'In '+yr+': '+rupee(inY)+' in · '+rupee(outY)+' out';
  $('wSpend').href='courses.html?'+(isMe?'me=1':'rank='+r);
  const tx=w.tx.slice().sort((a,b)=>b.date.localeCompare(a.date)).filter(t=>!wf||t.dir===wf);
  $('wTx').innerHTML=tx.map(t=>{const ic=t.dir==='in'?(t.kind==='plan'?'star':/Referral/.test(t.label)?'users':/Refund|1-to-1/.test(t.label)?'calendar':'rupee'):(/UPI/.test(t.label)?'arrow':/1-to-1/.test(t.label)?'calendar':'cap');
    return '<li class="item"><span class="wic"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+ic+'"/></svg></span><div class="tx"><b>'+esc(t.label)+(t.status==='pending'?'<span class="st-chip">Pending</span>':'')+'</b><span>'+fmt(new Date(t.date+'T12:00'))+'</span></div><span class="'+(t.dir==='in'?'amt-in':'amt-out')+'">'+(t.dir==='in'?'+':'−')+rupee(t.amt)+'</span></li>'}).join('')||'<li class="empty">Nothing here yet. Teach a class, give a paid session or invite a friend to start earning.</li>';
  $('wHistS').textContent=w.tx.length+' transaction'+(w.tx.length===1?'':'s');
  const fr=w.friends.slice().sort((a,b)=>b.date.localeCompare(a.date));
  $('rList').innerHTML=fr.map(f=>'<li class="item"><span class="wic"><svg class="i" aria-hidden="true"><use href="assets/icons.svg#user"/></svg></span><div class="tx"><b>'+esc(f.name)+'</b><span>Invited · '+fmt(new Date(f.date+'T12:00'))+'</span></div><span class="'+(f.status==='joined'?'amt-in':'amt-out')+'" style="font-size:15px">'+(f.status==='joined'?'Joined · +'+rupee(CLUB.REF_REWARD):'Applied · waiting to pay')+'</span></li>').join('')||'<li class="empty">No one yet. Share your code to invite engineers you know.</li>'};
 drawW();
 document.querySelectorAll('[data-wf]').forEach(b=>b.addEventListener('click',()=>{wf=b.dataset.wf;document.querySelectorAll('[data-wf]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawW()}));
 const wD=$('wD');
 $('wOut').addEventListener('click',()=>{const bal=walletWithdrawable(W());$('wAvail').textContent='You can withdraw '+rupee(bal)+' (plan credit is for courses and 1-to-1s only). You can withdraw from '+rupee(CLUB.WITHDRAW_MIN)+'.';$('wUpi').value='';$('wAmt').value='';$('e-wUpi').textContent='';$('e-wAmt').textContent='';try{wD.showModal()}catch(e){wD.setAttribute('open','')}$('wUpi').focus()});
 $('wX').addEventListener('click',()=>wD.close());
 $('wF').addEventListener('submit',e=>{e.preventDefault();const upi=$('wUpi').value.trim(),amt=+$('wAmt').value.replace(/[^\d]/g,''),bal=walletWithdrawable(W());let ok=true;
  $('e-wUpi').textContent='';$('e-wAmt').textContent='';
  if(!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upi)){$('e-wUpi').textContent='Enter a UPI ID like yourname@okbank';ok=false}
  if(!amt||amt<CLUB.WITHDRAW_MIN){$('e-wAmt').textContent='The smallest withdrawal is '+rupee(CLUB.WITHDRAW_MIN);ok=false}
  else if(amt>bal){$('e-wAmt').textContent='You can withdraw up to '+rupee(bal);ok=false}
  if(!ok)return;walletAdd(ACCT,'out',amt,'Withdrawn to UPI '+upi,'pending');wD.close();drawW();
  done('Withdrawal requested',rupee(amt)+' is on its way to '+upi+'.',['It reaches your UPI within 2 working days','You get a WhatsApp message when it’s sent','Demo website: no money moves'])});
}


/* #wallet (from the menu, notifications and old dashboard links) opens at the wallet */
const toWallet=()=>{if(location.hash==='#wallet'){const el=$('v-wallet');if(el)el.scrollIntoView({block:'start'})}};
addEventListener('hashchange',toWallet);if(location.hash==='#wallet'){addEventListener('load',toWallet);setTimeout(toWallet,60)}
}
