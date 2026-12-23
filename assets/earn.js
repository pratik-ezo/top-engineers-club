/* Earn page (earn.html)
   1. Wallet at the top: balance, plan credit vs. money you can withdraw, actions, and recent activity.
   2. Earning opportunities: refer friends (everyone), give paid 1-to-1 sessions (Rank 1, 2 and 3 only)
      and teach courses (members). Free members see the 1-to-1 and teaching actions locked (data-member,
      upgrade popup from site.js).
   Saved per account: wallet (site.js), 1-to-1 settings tec-give-<acct>, courses you teach tec-teach-<acct>,
   Mentor badge hours tec-mentor-<acct> (same shape the dashboard used). Demo: no money moves. */
{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const COL={1:'#FF6B4A',2:'#FFC233',3:'#B9A8FF',4:'#35C78E'};
const q=new URLSearchParams(location.search);let r=+q.get('rank');const isMe=!!q.get('me')||!(r>=1&&r<=4);
const FREE=isFree();
if(isMe){r=NaN;try{r=+localStorage.getItem('tec-rank')}catch(e){}if(FREE){const qr=quizRankGet();if(qr)r=qr}if(!(r>=1&&r<=4))r=FREE?4:3}
const ACCT=isMe?'me':String(r),QS=isMe?'?me=1':'?rank='+r;
const GIVE=r<=3;/* paid 1-to-1s: Rank 1, 2 and 3 only */
const down=r===1?2:r+1;/* who you help: one rank below (Rank 1 helps Rank 2) */
const FEE_1TO1=500;

/* ---------- small helpers ---------- */
const ic=n=>'<svg class="i" aria-hidden="true"><use href="assets/icons.svg#'+n+'"/></svg>';
const lockI=ic('lock');
const toast=t=>{const el=$('toast');el.textContent=t;el.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('on'),2800)};
const openD=d=>{try{d.showModal()}catch(e){d.setAttribute('open','')}};
const done=(t,m,list)=>{$('okT').textContent=t;$('okM').textContent=m;$('okL').innerHTML=(list||[]).map(x=>'<li>'+x+'</li>').join('');openD($('okD'))};
$('okX').addEventListener('click',()=>$('okD').close());
const note=(icn,t,m)=>{try{noteAdd(icn,t,m,'earn.html'+QS,ACCT);if(window.tecNotesRefresh)window.tecNotesRefresh()}catch(e){}};
const fd=d=>new Date(d+'T12:00').toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
const today=()=>new Date().toISOString().slice(0,10);
const yr=String(new Date().getFullYear());
const load=(k,dflt)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?dflt:v}catch(e){return dflt}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
/* free members: member-only buttons carry data-member and open the upgrade popup */
const btn=(cls,attrs,label,icn)=>FREE?'<button type="button" class="btn '+cls+'" data-member>'+lockI+' '+label+'</button>':'<button type="button" class="btn '+cls+'" '+attrs+'>'+(icn?ic(icn)+' ':'')+label+'</button>';

/* where each wallet entry came from */
const kindOf=t=>t.kind==='plan'?'plan':/Refund/i.test(t.label)?'other':/Referral/i.test(t.label)?'ref':/1-to-1|mentoring/i.test(t.label)?'one':/class|course|talk|teach/i.test(t.label)?'teach':'other';
const KIND={ref:['users','Referrals','#FF6B4A'],one:['calendar','1-to-1 sessions','#FFC233'],teach:['cap','Teaching','#7C3AED'],plan:['star','Plan credit','#35C78E'],other:['rupee','Other','#94A3B8']};

/* =========================================================
   1. WALLET
   ========================================================= */
let wf='',wAll=false;
const W=()=>wallet(ACCT);
const drawWallet=()=>{const w=W(),bal=walletBalance(w),cr=walletCreditLeft(w),wd=walletWithdrawable(w);
  const inY=w.tx.filter(t=>t.dir==='in'&&t.kind!=='plan'&&kindOf(t)!=='other'&&t.date.startsWith(yr)).reduce((a,t)=>a+t.amt,0);
  const outY=w.tx.filter(t=>t.dir==='out'&&t.status!=='failed'&&t.date.startsWith(yr)).reduce((a,t)=>a+t.amt,0);
  $('wBal').textContent=rupee(bal);
  $('wSplit').innerHTML='<div><span>'+ic('star')+' Plan credit</span><b>'+rupee(cr)+'</b><small>For courses and 1-to-1s</small></div>'
   +'<div><span>'+ic('rupee')+' Earnings</span><b>'+rupee(wd)+'</b><small>You can withdraw this</small></div>'
   +'<div><span>'+ic('trend')+' Earned in '+yr+'</span><b>'+rupee(inY)+'</b><small>'+rupee(outY)+' spent or withdrawn</small></div>';
  $('wCourses').href='courses.html'+QS;$('wBook').href='network.html'+QS;
  /* activity: newest first, 4 at a time unless "See all" */
  const tx=w.tx.slice().sort((a,b)=>b.date.localeCompare(a.date)||String(b.id).localeCompare(String(a.id))).filter(t=>!wf||t.dir===wf);
  const show=wAll?tx:tx.slice(0,4);
  $('wTx').innerHTML=show.length?show.map(t=>{const k=KIND[t.dir==='in'?kindOf(t):'other'],icn=t.dir==='out'?(/UPI/.test(t.label)?'arrow':/1-to-1/.test(t.label)?'calendar':'cap'):k[0];
    return '<li><span class="ea-ic" style="--kc:'+(t.dir==='in'?k[2]:'#94A3B8')+'">'+ic(icn)+'</span><div><b>'+esc(t.label)+(t.status==='pending'?' <em class="ea-pend">Pending</em>':'')+'</b><small>'+fd(t.date)+'</small></div><span class="'+(t.dir==='in'?'ea-in':'ea-out')+'">'+(t.dir==='in'?'+':'−')+rupee(t.amt)+'</span></li>'}).join('')
   :'<li class="ea-none">Nothing here yet.</li>';
  const more=tx.length>4;$('wMore').hidden=!more;$('wMore').textContent=wAll?'Show less':'See all '+tx.length;
  $('wCount').textContent=w.tx.length+' transaction'+(w.tx.length===1?'':'s')};
document.querySelectorAll('[data-wf]').forEach(b=>b.addEventListener('click',()=>{wf=b.dataset.wf;document.querySelectorAll('[data-wf]').forEach(x=>x.setAttribute('aria-pressed',x===b));drawWallet()}));
$('wMore').addEventListener('click',()=>{wAll=!wAll;drawWallet()});
/* withdraw to UPI: only earnings, not plan credit */
const wD=$('wD');
$('wOutBtn').addEventListener('click',()=>{const can=walletWithdrawable(W());
  $('wAvail').textContent=can>=CLUB.WITHDRAW_MIN?'You can withdraw up to '+rupee(can)+'. Plan credit stays for courses and 1-to-1s.':'You have '+rupee(can)+' of earnings. You can withdraw once it reaches '+rupee(CLUB.WITHDRAW_MIN)+'.';
  $('wUpi').value='';$('wAmt').value=can>=CLUB.WITHDRAW_MIN?String(can):'';$('e-wUpi').textContent='';$('e-wAmt').textContent='';openD(wD);setTimeout(()=>$('wUpi').focus(),50)});
$('wX').addEventListener('click',()=>wD.close());
$('wF').addEventListener('submit',e=>{e.preventDefault();const upi=$('wUpi').value.trim(),amt=+$('wAmt').value.replace(/[^\d]/g,''),can=walletWithdrawable(W());let ok=true;
  $('e-wUpi').textContent='';$('e-wAmt').textContent='';
  if(!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upi)){$('e-wUpi').textContent='Enter a UPI ID like yourname@okbank';ok=false}
  if(!amt||amt<CLUB.WITHDRAW_MIN){$('e-wAmt').textContent='The smallest withdrawal is '+rupee(CLUB.WITHDRAW_MIN);ok=false}
  else if(amt>can){$('e-wAmt').textContent='You can withdraw up to '+rupee(can);ok=false}
  if(!ok)return;walletAdd(ACCT,'out',amt,'Withdrawn to UPI '+upi,'pending');wD.close();drawAll();
  note('arrow',rupee(amt)+' on its way to your UPI','It reaches '+upi+' within 2 working days.');
  done('Withdrawal requested',rupee(amt)+' is on its way to '+upi+'.',['It reaches your UPI within 2 working days','You get a WhatsApp message when it’s sent','Demo website: no money moves'])});

/* =========================================================
   2. EARNING OPPORTUNITIES
   ========================================================= */
const earnedBy=k=>W().tx.filter(t=>t.dir==='in'&&kindOf(t)===k).reduce((a,t)=>a+t.amt,0);
const drawSummary=()=>{const ks=['ref','one','teach'],v=ks.map(earnedBy),tot=v.reduce((a,b)=>a+b,0);
  $('eoTotal').innerHTML='You’ve earned <b>'+rupee(tot)+'</b> in the club so far';
  $('eoBar').innerHTML=tot?ks.map((k,i)=>v[i]?'<i style="flex:'+v[i]+';background:'+KIND[k][2]+'" title="'+KIND[k][1]+': '+rupee(v[i])+'"></i>':'').join(''):'<i style="flex:1;background:var(--edge)"></i>';
  $('eoKey').innerHTML=ks.map((k,i)=>'<span><i style="background:'+KIND[k][2]+'"></i>'+KIND[k][1]+' <b>'+rupee(v[i])+'</b></span>').join('')};

/* ---------- A. refer friends (everyone) ---------- */
const code=refCode(ACCT),link=new URL('index.html?ref='+code,location.href).href;
$('rCode').textContent=code;$('rLink').textContent=link;
$('rWa').href='https://wa.me/?text='+encodeURIComponent('Join me in Top Engineers Club: engineers helping each other grow. In the AI era, your network is your net worth. Use my code '+code+' to get '+rupee(CLUB.REF_DISCOUNT)+' off your first year: '+link);
const cp=async(t,b)=>{let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){}const o=b.textContent;b.textContent=ok?'Copied ✓':'Select it';setTimeout(()=>b.textContent=o,1500)};
$('rCopy').addEventListener('click',e=>cp(code,e.currentTarget));$('rCopyL').addEventListener('click',e=>cp(link,e.currentTarget));
const drawRef=()=>{const fr=W().friends.slice().sort((a,b)=>b.date.localeCompare(a.date)),j=fr.filter(f=>f.status==='joined').length;
  $('rStats').innerHTML='<div><b>'+fr.length+'</b><span>Invited</span></div><div><b>'+j+'</b><span>Joined</span></div><div><b>'+rupee(earnedBy('ref'))+'</b><span>Earned</span></div>';
  $('rList').innerHTML=fr.length?fr.map(f=>'<li><span class="ea-av">'+esc(f.name.split(' ').map(x=>x[0]).join('').slice(0,2))+'</span><div><b>'+esc(f.name)+'</b><small>Invited '+fd(f.date)+'</small></div>'
     +(f.status==='joined'?'<span class="ea-tag ok">'+ic('checkc')+' Joined · +'+rupee(CLUB.REF_REWARD)+'</span>':'<span class="ea-tag">'+ic('clock')+' Not joined yet</span>')+'</li>').join('')
   :'<li class="ea-none">No one yet. Share your code with engineers you know.</li>'};

/* ---------- B. give 1-to-1 sessions (Rank 1, 2, 3) ---------- */
const GKEY='tec-give-'+ACCT;
const REQ={1:[['ap','Anita Patil',2,'Wants guidance on moving into a delivery head role'],['nj','Neha Joshi',2,'Asks how to hire and grow a data team']],
 2:[['ps','Priya Shah',3,'Wants help preparing for PMP'],['kt','Kunal Thakur',3,'Asks how to move from site work into planning']],
 3:[['rm','Rohan More',4,'Wants a mock interview for a data analyst internship'],['sn','Sneha Naik',4,'Asks for help with SQL basics']]};
const SLOTS=['Weekday evenings','Saturday morning','Saturday evening','Sunday morning','Sunday evening'];
const G=(()=>{const g=load(GKEY,null)||{open:!isMe,slots:isMe?[]:['Weekday evenings','Saturday morning'],mode:'Both',req:{},up:[]};g.req=g.req||{};g.up=g.up||[];return g})();
const saveG=()=>save(GKEY,G);
/* Mentor badge: 10 hours of recorded 1-to-1 mentoring, reviewed by a Rank 1 expert (Rank 2 and 3) */
const MKEY='tec-mentor-'+ACCT,NEED=10;
const M=(()=>{const m=load(MKEY,null);if(m)return m;const s=isMe?{sessions:[],status:'none'}:{sessions:[{who:'Junior member (Rank '+down+')',date:'2026-10-11',hrs:2,rec:'https://example.com/rec/1'},{who:'Junior member (Rank '+down+')',date:'2026-11-08',hrs:1.5,rec:'https://example.com/rec/2'}],status:'none'};save(MKEY,s);return s})();
const hrs=()=>M.sessions.reduce((a,b)=>a+(+b.hrs||0),0);
const drawGive=()=>{const box=$('oneBody');
  if(!GIVE){box.innerHTML='<div class="ea-lock">'+lockI+'<div><b>Unlocks at Rank 3</b><p>After 1 year of full-time work you move to Rank 3 and can give paid 1-to-1 sessions to students. For now, book a 1-to-1 with someone above you.</p><a class="btn k" href="network.html'+QS+'">'+ic('network')+' Find a mentor</a></div></div>';
    $('oneCard').classList.add('locked');return}
  const pend=(REQ[r]||[]).filter(x=>!G.req[x[0]]);
  box.innerHTML=
   /* open for sessions */
   '<label class="ea-sw"><input type="checkbox" id="gOpen"'+(G.open?' checked':'')+(FREE?' disabled':'')+'><span class="ea-tr" aria-hidden="true"></span><span><b>Open to 1-to-1 meets</b><small>'+(G.open?'Rank '+down+' members can book you on Grow network':'You’re hidden from the booking list')+'</small></span></label>'
   +'<fieldset class="ea-slots"'+(G.open&&!FREE?'':' disabled')+'><legend>When are you usually free?</legend><div class="ea-chips">'+SLOTS.map(s=>'<button type="button" class="ea-chip'+(G.slots.includes(s)?' on':'')+'" aria-pressed="'+G.slots.includes(s)+'" data-slot="'+s+'">'+s+'</button>').join('')+'</div></fieldset>'
   /* requests */
   +'<div class="ea-sub"><h4>Requests from Rank '+down+'</h4><span>'+pend.length+' new</span></div>'
   +(pend.length?'<ul class="ea-list">'+pend.map(x=>'<li><span class="ea-av" style="background:'+COL[x[2]]+'">'+x[1].split(' ').map(w=>w[0]).join('')+'</span><div><b>'+esc(x[1])+' · Rank '+x[2]+'</b><small>'+esc(x[3])+'</small></div><div class="ea-acts">'+btn('k sm','data-acc="'+x[0]+'"','Accept')+'<button type="button" class="btn sm" data-dec="'+x[0]+'">Not now</button></div></li>').join('')+'</ul>':'<p class="ea-none">No new requests. '+(G.open?'Members can find you on Grow network.':'Turn on “Open to 1-to-1 meets” to get requests.')+'</p>')
   /* upcoming */
   +(G.up.length?'<div class="ea-sub"><h4>Upcoming sessions</h4><span>'+G.up.length+'</span></div><ul class="ea-list">'+G.up.map((u,i)=>'<li><span class="ea-ic" style="--kc:#FFC233">'+ic('calendar')+'</span><div><b>'+esc(u.who)+'</b><small>'+esc(u.topic)+' · you earn '+rupee(FEE_1TO1)+'</small></div><div class="ea-acts"><button type="button" class="btn k sm" data-done="'+i+'">'+ic('check')+' Mark done</button></div></li>').join('')+'</ul>':'')
   /* Mentor badge (Rank 2 and 3; Rank 1 experts review the badges) */
   +(r===1?'<div class="ea-badge"><span>'+ic('medal')+'</span><div><b>You review Mentor badges</b><small>As a Rank 1 expert you check members’ recorded sessions. We’ll send you the ones waiting on WhatsApp.</small></div></div>'
     :(()=>{const h=hrs(),pct=Math.min(100,h/NEED*100);
       return '<div class="ea-badge"><span>'+ic('medal')+'</span><div><b>Mentor badge: '+h.toFixed(1)+' of '+NEED+' hours</b><small>'+(M.status==='approved'?'You’re a certified Mentor. The badge shows on your photo.':M.status==='review'?'A Rank 1 expert is reviewing your recordings.':h>=NEED?'10 hours done. Send your recordings for review.':'Record each 1-to-1 (with the junior’s OK). A Rank 1 expert reviews 10 hours.')+'</small>'
        +'<span class="ea-bar"><i style="width:'+pct+'%"></i></span></div>'
        +(M.status==='none'||M.status==='changes'?(h>=NEED?btn('sm','data-mreview','Send for review','up'):btn('sm','data-mlog','Log a session','plus')):'')+'</div>'})())};
$('oneBody').addEventListener('change',e=>{if(e.target.id==='gOpen'){G.open=e.target.checked;saveG();drawGive();toast(G.open?'You’re open to 1-to-1 meets. Rank '+down+' members can book you.':'You’re hidden from the booking list.')}});

/* ---------- C. teach courses ---------- */
const TKEY='tec-teach-'+ACCT;
const TSEED={1:[{t:'Masterclass: leading a plant team',fmt:'Live class',date:'2027-01-10',fee:1200,seats:12,cap:20,status:'listed'}],
 2:[{t:'PMP prep: weekend batch',fmt:'Live class',date:'2027-01-11',fee:1200,seats:8,cap:15,status:'listed'}],
 3:[{t:'SQL for beginners',fmt:'Live class',date:'2027-01-18',fee:600,seats:5,cap:20,status:'listed'}],
 4:[{t:'AutoCAD basics for first-years',fmt:'Recorded course',date:'',fee:300,seats:3,cap:0,status:'listed'}]};
const T=load(TKEY,null)||(isMe?[]:(TSEED[r]||[]));
const saveT=()=>save(TKEY,T);
const drawTeach=()=>{
  $('teachBody').innerHTML=(T.length?'<ul class="ea-list">'+T.map(c=>'<li><span class="ea-ic" style="--kc:#7C3AED">'+ic(c.fmt==='Recorded course'?'play':'cap')+'</span><div><b>'+esc(c.t)+'</b><small>'+esc(c.fmt)+(c.date?' · '+fd(c.date):'')+' · '+rupee(c.fee)+' per student · for Rank '+esc(c.for||down)+'</small>'
     +(c.status==='review'?'<em class="ea-pend">In review: we reply within 2 working days</em>':'<small class="ea-seats"><b>'+c.seats+(c.cap?' of '+c.cap:'')+'</b> students joined · you’ve earned <b>'+rupee(c.seats*c.fee)+'</b></small>')+'</div></li>').join('')+'</ul>'
     :'<p class="ea-none">You haven’t offered a course yet. Share what you know: a tool, a skill or how you got your job.</p>')};
const cD=$('cD');
const openOffer=()=>{$('cF').reset();['cT','cDt','cFee'].forEach(i=>$('e-'+i).textContent='');$('cFor').value=String(down);$('cDt').min=today();openD(cD);setTimeout(()=>$('cT').focus(),50)};
$('cX').addEventListener('click',()=>cD.close());
$('cFmt').addEventListener('change',()=>{$('cDtW').hidden=$('cFmt').value==='Recorded course'});
$('cF').addEventListener('submit',e=>{e.preventDefault();let ok=true;const bad=(i,m)=>{$('e-'+i).textContent=m;ok=false};['cT','cDt','cFee'].forEach(i=>$('e-'+i).textContent='');
  const t=$('cT').value.trim(),fmt=$('cFmt').value,dt=$('cDt').value,fee=$('cFee').value,cap=+$('cCap').value||0;
  if(t.length<4)bad('cT','Add a short title, like “SQL for beginners”');
  if(fmt==='Live class'){if(!dt)bad('cDt','Pick the date of the first class');else if(dt<today())bad('cDt','Pick a date in the future')}
  if(fee===''||+fee<0)bad('cFee','Enter a fee (0 if free)');
  if(!ok)return;
  T.unshift({t,fmt,date:fmt==='Live class'?dt:'',fee:+fee,seats:0,cap,for:$('cFor').value,status:'review'});saveT();cD.close();drawTeach();
  note('cap','Course sent for review: '+t,'We check it and reply within 2 working days.');
  done('Course sent for review','“'+t+'” goes to the club team first.',['We check it and reply on WhatsApp within 2 working days','Then members of Rank '+$('cFor').value+' can join from the Courses page','You get '+rupee(+fee)+' in your wallet for each student'])});

/* ---------- log a mentoring session (Mentor badge) ---------- */
const lgD=$('lgD');
$('lgX').addEventListener('click',()=>lgD.close());
$('lgF').addEventListener('submit',e=>{e.preventDefault();let ok=true;const bad=(i,m)=>{$('e-'+i).textContent=m;ok=false};['lgWho','lgDate','lgRec'].forEach(i=>$('e-'+i).textContent='');
  if($('lgWho').value.trim().length<2)bad('lgWho','Add the junior’s name');
  const d=$('lgDate').value;if(!d)bad('lgDate','Pick the date');else if(d>today())bad('lgDate','Can’t be in the future');
  if(!/^https?:\/\/\S+\.\S+/.test($('lgRec').value.trim()))bad('lgRec','Paste the full recording link, starting with https://');
  if(!ok)return;
  M.sessions.push({who:$('lgWho').value.trim()+' (Rank '+down+')',date:d,hrs:+$('lgHrs').value,rec:$('lgRec').value.trim()});if(M.status==='changes')M.status='none';
  save(MKEY,M);lgD.close();drawGive();toast('Session added. '+Math.max(0,NEED-hrs()).toFixed(1)+' hours to go for the Mentor badge.')});

/* ---------- clicks on the opportunity cards ---------- */
$('eo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.hasAttribute('data-member'))return;const d=b.dataset;
  if(d.slot){const i=G.slots.indexOf(d.slot);i<0?G.slots.push(d.slot):G.slots.splice(i,1);saveG();drawGive();return}
  if(d.acc){const x=(REQ[r]||[]).find(y=>y[0]===d.acc);G.req[x[0]]='yes';G.up.push({who:x[1]+' (Rank '+x[2]+')',topic:x[3]});saveG();drawGive();
    note('calendar','1-to-1 with '+x[1],'We’ve shared your WhatsApp number so you can fix a time.');toast('Accepted. We’ll connect you with '+x[1].split(' ')[0]+' on WhatsApp to fix a time.');return}
  if(d.dec){const x=(REQ[r]||[]).find(y=>y[0]===d.dec);G.req[x[0]]='no';saveG();drawGive();toast('Okay. '+x[1].split(' ')[0]+' isn’t told you said no.');return}
  if(d.done){const u=G.up[+d.done];G.up.splice(+d.done,1);saveG();walletAdd(ACCT,'in',FEE_1TO1,'Paid 1-to-1 session: '+u.who.replace(/ \(Rank \d\)/,''));drawAll();
    note('rupee',rupee(FEE_1TO1)+' added to your wallet','For your 1-to-1 with '+u.who+'.');toast(rupee(FEE_1TO1)+' added to your wallet. Log it for your Mentor badge too.');return}
  if('mlog' in d){$('lgF').reset();['lgWho','lgDate','lgRec'].forEach(i=>$('e-'+i).textContent='');$('lgDate').max=today();openD(lgD);return}
  if('mreview' in d){M.status='review';M.submittedAt=today();save(MKEY,M);drawGive();toast('Sent! A Rank 1 expert will review your recordings.');return}
  if('offer' in d)return openOffer()});

/* ---------- draw ---------- */
const drawAll=()=>{drawWallet();drawSummary();drawRef();drawGive();drawTeach()};
drawAll();
/* lock badges on the cards free members can't use yet */
if(FREE){$('teachBtnW').innerHTML=btn('k','','Offer a course');$('oneCard').classList.add('free')}
else $('teachBtnW').innerHTML='<button type="button" class="btn k" data-offer>'+ic('plus')+' Offer a course</button>';
/* #wallet (from notifications and old links) */
if(location.hash==='#wallet'){const go=()=>$('wallet').scrollIntoView({block:'start'});addEventListener('load',go);setTimeout(go,60)}
}
